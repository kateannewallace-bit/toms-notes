/* Walking Up and Down (Katie's spec, 2026-11-14; a grown-up can also make the notes jump around, state.walkMode = 'jump'): a long line of notes moving up or down by step, over the whole range from
   the C above the treble staff (C6) to the C below the bass staff (C2), on the grand staff. Fifty notes a round; name each one.
   A wrong letter gets two more tries, then the right one is shown. Answered letters stay under the staff for reference.
   Above it, Note Beast rows a boat from Crete to Athens; the sea and the sights go by as the round goes on, Athens comes into
   view for the last five, and at the end the Athenians cheer and offer a celebratory cup (a kylix) of wine. */

const WALK_LO = stepOf('C2'), WALK_HI = stepOf('C6'), WALK_TRIES = 3, WALK_SHOW = 11;
// How many notes a round has: a grown-up setting from 10 to 100 (state.walkCount), 50 to start. Fixed when a round starts.
const walkCount = () => testMode?.short ? 20 : Math.max(10, Math.min(100, Math.round((state.walkCount || 50) / 10) * 10));
let WALK_LEN = 50;
const WORLD_W = 4000, VIEW_W = 1000;
// The range to walk, set on the grown-ups page (state.walkLo / state.walkHi); the whole range from C2 to C6 unless narrowed.
const walkRange = () => {
  const lo = stepOf(state.walkLo || 'C2'), hi = stepOf(state.walkHi || 'C6');
  return lo < hi ? [Math.max(WALK_LO, lo), Math.min(WALK_HI, hi)] : [WALK_LO, WALK_HI];
};
let walk = null;  // { steps, clefs, i, tries, results, wrong, msg, phase }

// A walk that reaches both ends of the range: one way to the top C (or bottom C), the other way all the way across,
// then back toward the middle; a few short turns along the way so it isn't just a scale.
// Leaps (Katie, 2026-12-03): a grown-up setting for the stepping line. Every few notes it leaps two or three times the same way
// (C E G B, or D B G), then comes back by step. state.walkLeap is the size of each leap in steps (2 = a 3rd ... 7 = an octave), or 'mix'.
const LEAPS = [[2, '3rds', 'a 3rd'], [3, '4ths', 'a 4th'], [4, '5ths', 'a 5th'], [5, '6ths', 'a 6th'], [6, '7ths', 'a 7th'], [7, 'Octaves', 'an octave']];
const leapSizes = () => !state.walkLeaps ? [] : state.walkLeap === 'mix' ? LEAPS.map(l => l[0]) : [LEAPS.some(l => l[0] === +state.walkLeap) ? +state.walkLeap : 2];
// The next run of leaps from this note, as { size, dir, n }: n is how many fit, at most 3. Two or more if possible; a single leap only
// when `settle` is set (the line has waited a while, or the range is too narrow for two). null if nothing fits yet.
function pickLeaps(at, LO, HI, settle) {
  const room = (size, dir) => Math.floor((dir > 0 ? HI - at : at - LO) / size);
  const all = leapSizes().flatMap(size => [1, -1].map(dir => ({ size, dir, n: Math.min(room(size, dir), 2 + Math.floor(Math.random() * 2)) })));
  const good = all.filter(l => l.n >= 2), ok = good.length ? good : settle ? all.filter(l => l.n === 1) : [];
  if (!ok.length) return null;
  // the size first, so a mix is an even mix even when the big ones fit only one way
  const any = list => list[Math.floor(Math.random() * list.length)], size = any([...new Set(ok.map(l => l.size))]);
  return any(ok.filter(l => l.size === size));
}
function makeWalk() {
  const [LO, HI] = walkRange(), mid = Math.min(HI, Math.max(LO, stepOf('C4')));
  // a familiar song's melody (melodies.js): the round is as long as the song
  if (state.walkMode === 'song') return songWalk();
  // Just my notes (Katie, 2026-11-28): only the notes he knows, plus one new one once he's quick, jumping around
  if (state.walkMode === 'mine') {
    const mine = myNotes(['t', 'b']), steps = [], clefs = [];
    while (steps.length < WALK_LEN) {
      let n; do n = mine[Math.floor(Math.random() * mine.length)]; while (mine.length > 1 && steps.length && stepOf(n[1]) === steps.at(-1) && n[0] === clefs.at(-1));
      steps.push(stepOf(n[1])); clefs.push(n[0]);
    }
    return { steps, clefs };
  }
  // a grown-up setting: notes that jump around anywhere in the range instead of stepping (never the same note twice in a row)
  if (state.walkMode === 'jump') {
    // 8–12 notes at a time jump around within a stretch of up to 12 white keys, then the stretch moves: over a round the
    // jumps still reach the whole range, and a keyboard on screen can stay put for each stretch
    const steps = [], SPAN = Math.min(HI - LO + 1, 12);
    while (steps.length < WALK_LEN) {
      const a = LO + Math.floor(Math.random() * (HI - LO + 2 - SPAN)), n = 8 + Math.floor(Math.random() * 5);
      for (let k = 0; k < n && steps.length < WALK_LEN; k++) { let s; do s = a + Math.floor(Math.random() * SPAN); while (SPAN > 1 && s === steps.at(-1)); steps.push(s); }
    }
    const clefs = steps.map(s => state.walkCross && s >= CROSS_T && s <= CROSS_B ? (Math.random() < .5 ? 't' : 'b') : s > stepOf('C4') ? 't' : s < stepOf('C4') ? 'b' : Math.random() < .5 ? 't' : 'b');
    return { steps, clefs };
  }
  // Short runs that change direction often (Katie: so the player keeps noticing whether the line went up or down,
  // rather than covering the whole range): each run is 1 to 4 steps, then it usually turns around; it bounces off the ends.
  const steps = [mid];
  let dir = Math.random() < .5 ? 1 : -1, run = 1 + Math.floor(Math.random() * 4), same = 0;
  let wait = 2 + Math.floor(Math.random() * 3);  // steps to go before the next run of leaps
  while (steps.length < WALK_LEN) {
    const at = steps.at(-1);
    if (state.walkLeaps && wait <= 0) {
      const l = pickLeaps(at, LO, HI, wait < -5);
      if (l) {
        for (let k = 1; k <= l.n && steps.length < WALK_LEN; k++) steps.push(at + l.dir * l.size * k);
        // then back the other way by step, at least three of them
        dir = -l.dir; same = 0; run = 3 + Math.floor(Math.random() * 3); wait = 4 + Math.floor(Math.random() * 4);
        continue;
      }
    }
    wait--;
    // never more than 6 steps the same way in a row
    if (run <= 0) { if (Math.random() < .75 || same >= 5) { dir = -dir; same = 0; } run = 1 + Math.floor(Math.random() * 4); }
    if (same >= 6) { dir = -dir; same = 0; run = 1 + Math.floor(Math.random() * 4); }
    if (at + dir > HI || at + dir < LO) { dir = -dir; same = 0; run = 1 + Math.floor(Math.random() * 4); }
    if (at + dir > HI || at + dir < LO) break;  // a one-note range can't step
    steps.push(at + dir); run--; same++;
  }
  while (steps.length < WALK_LEN) steps.push(steps.at(-1));
  // Middle C goes on whichever staff the line is already on; everything else on its own staff
  const clefs = [];
  steps.forEach((s, i) => clefs.push(state.walkCross ? crossClef(s, clefs[i - 1] || 't') : s > stepOf('C4') ? 't' : s < stepOf('C4') ? 'b' : i ? clefs[i - 1] : 't'));
  return { steps, clefs };
}

/* Crossing Middle C (Katie, 2026-12-08): a grown-up setting, state.walkCross. Treble notes go down to the E below Middle C and bass
   notes up to the G above it, as they do in piano music. Stepping, a note stays on the staff the line is on while it fits there,
   so the line crosses Middle C on one staff and switches only when it has to; jumping, a note in the overlap picks a staff at random. */
const CROSS_T = stepOf('E3'), CROSS_B = stepOf('G4');
const crossClef = (s, was) => was === 't' ? (s >= CROSS_T ? 't' : 'b') : (s <= CROSS_B ? 'b' : 't');

/* Sharps and flats (Katie, 2026-12-08), the same choices as the Challenge (state.walkKey): 'acc' puts a sharp or flat in front of
   about two notes in five, always on a black key; a number is one key signature for the whole round (3 = three sharps, -2 = two
   flats); 'mix5' / 'mix7' give each page of 11 notes its own key signature. Songs stay in C major. w.ks = each note's key
   signature, w.acc = the sharp or flat it's played with, w.mark = the one drawn in front of it ('acc' only). */
const walkKeySetting = () => { const k = state.walkKey; return k === 'mix5' || k === 'mix7' || k === 'acc' ? k : Number.isInteger(k) && Math.abs(k) <= 7 ? k : 0; };
const ACC_SYM = { '#': '♯', b: '♭', '': '' }, ACC_SHIFT = { '#': 1, b: -1, '': 0 };
function walkSharps(w) {
  const k = w.song ? 0 : walkKeySetting();
  w.ks = []; w.acc = []; w.mark = [];
  let page = 0; const seen = {};
  w.steps.forEach((s, i) => {
    if (typeof k !== 'number' && k !== 'acc' && i % WALK_SHOW === 0) { const top = k === 'mix7' ? 7 : 5, all = []; for (let n = 1; n <= top; n++) all.push(n, -n); const from = all.filter(n => n !== page); page = from[Math.floor(Math.random() * from.length)]; }
    w.ks[i] = typeof k === 'number' ? k : k === 'acc' ? 0 : page;
    const L = letterOf(s);
    // picked sharps and flats; a plain note after the same letter with a sharp or flat gets a courtesy natural ('n')
    const a = k === 'acc' ? pickPickedAcc('walk', L) : '';
    w.mark[i] = k === 'acc' ? (a || (seen[L] ? 'n' : '')) : '';
    if (k === 'acc') seen[L] = a;
    w.acc[i] = k === 'acc' ? a : keyAcc(w.ks[i], L);
  });
}
const walkMidi = (i, w = walk) => whiteMidi(w.steps[i]) + ACC_SHIFT[w.acc?.[i] || ''];
const walkName = (i, w = walk) => letterOf(w.steps[i]) + ACC_SYM[w.acc?.[i] || ''];
const walkHasSharps = () => !!walk?.acc?.some(a => a);

function startWalk() {
  hush();
  WALK_LEN = walkCount();
  walk = { ...makeWalk(), i: 0, tries: 0, results: [], wrong: [], msg: '', phase: 'intro', j: pickJourney(), shownAt: performance.now(), back: new Set(), jumps: new Set(), pickAcc: '' };
  walkSharps(walk); walk.sharps = !walk.song && walkKeySetting() !== 0;
  screen = 'walk';
  render();
  window.scrollTo?.({ top: 0 });
}

/* ---------- the staff: a window of the line, the current note in blue, answered letters underneath ---------- */
// The notes come in pages of 11 that stay still while they're answered (Katie: don't slide the row along every answer);
// after the 11th, the next page appears. A bouncing blue arrow points down at the note to name.
function walkStaffSvg() {
  const w = walk, start = Math.floor(Math.min(w.i, WALK_LEN - 1) / WALK_SHOW) * WALK_SHOW, idx = Array.from({ length: WALK_SHOW }, (_, k) => start + k);
  const has = n => n < WALK_LEN, current = n => n === w.i && w.phase === 'play';
  const item = (c, n) => has(n) && w.clefs[n] === c ? { p: pitchOf(w.steps[n]), d: 'w', acc: w.mark?.[n] || undefined, cls: current(n) ? 'now' : n < w.i ? 'walk-done' : '' } : { skip: 1, d: 'w' };
  const ks = w.ks?.[start] || 0, S0 = 13, lead = ks ? S0 * (1.05 * Math.abs(ks) + .6) : w.mark?.some(a => a) ? S0 * .9 : 0, sig = c => ({ Y, S }) => sigMarks(c, ks, S * 3.6, S, Y);
  const col = r => r === 'ok' ? 'w-ok' : r === 'late' ? 'w-late' : 'w-shown';
  const arrow = c => ({ x, Y, S }) => idx.map((n, k) => !has(n) || !current(n) || w.clefs[n] !== c ? '' : (() => {
    const tip = Y(w.steps[n]) - S * 1.25, cx = x[k];
    const hw = S * 1.7, hh = S * 1.8, sw = S * .62, top = tip - S * 4.4;
    return `<g class="walk-arrow"><path d="M${cx} ${tip} L${cx - hw} ${tip - hh} Q${cx - hw - S * .2} ${tip - hh - S * .45} ${cx - hw + S * .45} ${tip - hh - S * .4} L${cx - sw} ${tip - hh - S * .4} L${cx - sw} ${top + sw} Q${cx - sw} ${top} ${cx} ${top} Q${cx + sw} ${top} ${cx + sw} ${top + sw} L${cx + sw} ${tip - hh - S * .4} L${cx + hw - S * .45} ${tip - hh - S * .4} Q${cx + hw + S * .2} ${tip - hh - S * .45} ${cx + hw} ${tip - hh} Z"/><path class="shine" d="M${cx - sw * .35} ${top + sw * .9} L${cx - sw * .35} ${tip - hh - S * .9}"/></g>`;
  })()).join('');
  const letters = ({ x, Y, S }) => idx.map((n, k) => has(n) && (n < w.i || (w.phase !== 'play' && n <= w.i)) ? `<text class="w-letter ${col(w.results[n])}" x="${x[k]}" y="${Y(WALK_LO) + S * 2.2}" text-anchor="middle" font-size="${S * 1.5}">${walkName(n)}</text>` : '').join('');
  return grandSvg({ S: S0, width: 760, even: true, lead, tHi: WALK_HI, bLo: WALK_LO, tLo: state.walkCross ? CROSS_T : undefined, bHi: state.walkCross ? CROSS_B : undefined, t: idx.map(n => item('t', n)), b: idx.map(n => item('b', n)), cl: 'walk-staff',
    extraT: o => sig('t')(o) + arrow('t')(o), extraB: o => sig('b')(o) + arrow('b')(o) + letters(o) });
}

/* ---------- the voyage ---------- */
const SEA_Y = 190;
// Note Beast in profile, facing right, sitting in a Greek boat with an eye painted on the prow, pulling an oar.
// His head in profile, facing right (drawn for the rowing boat; the other journeys reuse it). One ear sticks out behind,
// like a bull's, with a pink inside (Katie, 2026-11-28: the old ears looked like a blob).
function beastProfileHead() {
  const ink = BEAST_INK, fur = BEAST_FUR, dark = BEAST_DARK, tan = BEAST_TAN, horn = BEAST_HORN;
  return `<path d="M330 64 C334 46 352 40 364 46 C352 48 344 56 342 70 Z" fill="${horn}"/>
    <path d="M306 104 C298 80 316 62 336 64 C352 66 360 78 360 92 L378 98 C390 102 392 118 382 124 L360 126 C352 134 334 138 322 132 C312 128 306 118 306 104 Z" fill="${fur}"/>
    <path d="M360 94 C374 96 390 102 388 116 C386 126 372 128 360 126 C354 116 354 104 360 94 Z" fill="${tan}"/>
    <ellipse cx="380" cy="108" rx="3" ry="2.5" fill="${ink}" stroke="none"/>
    <path d="M362 120 Q370 126 380 122" fill="none" stroke-width="2.5"/>
    <circle cx="344" cy="86" r="6" fill="#fff"/><circle cx="346" cy="86" r="3" fill="${ink}" stroke="none"/>
    <path d="M336 76 Q344 72 352 76" fill="none" stroke-width="3"/>
    <path d="M312 70 L318 58 L322 68 L330 56 L332 68 L340 60 L338 72 Z" fill="${dark}"/>
    <path d="M318 84 C304 72 286 74 280 84 C290 94 306 96 318 92 Z" fill="${fur}"/><path d="M312 86 C302 80 292 80 287 85 C295 90 304 91 312 89 Z" fill="#d99a8a" stroke="none"/>`;
}
// Note Beast sitting in a boat, all of him: tail, tunic, both bent legs and hooves (Persephone asked why he was cut in half, 2026-12-04).
// His seat is at (318, 168); his hooves rest at about y 188.
function boatBeast(arm = '') {
  const fur = BEAST_FUR, dark = BEAST_DARK;
  return `<path d="M290 156 C272 158 262 148 264 130" fill="none" stroke-width="8"/><path d="M290 156 C272 158 262 148 264 130" fill="none" stroke="${fur}" stroke-width="4"/><path d="M264 132 C254 126 256 114 264 112 C271 116 273 126 264 132 Z" fill="${dark}"/>
    ${elimb('M326 160 L376 144 L394 178', 14, dark)}<path d="M386 176 H402 L408 188 H384 Z" fill="#2a1a10"/>
    <g transform="translate(0 -14)"><path d="M284 150 C276 120 300 104 322 112 C344 118 350 144 346 180 L290 180 Z" fill="${fur}"/><path d="M288 128 C280 148 284 164 288 180 L348 180 C354 152 350 130 340 120 L322 138 L306 116 Z" fill="#e3d3ad"/><path d="M306 116 L322 138 L340 120" fill="none" stroke="#b8322a" stroke-width="4"/></g>
    ${elimb('M318 162 L362 148 L376 180', 17, fur)}<path d="M366 177 H386 L392 190 H364 Z" fill="#2a1a10"/>
    <path d="M286 160 C300 150 330 144 352 140 L358 162 C340 168 312 174 288 174 Z" fill="#e3d3ad"/><path d="M352 140 L358 162" stroke="#b8322a" stroke-width="5"/><path d="M287 158 C304 160 326 156 344 146" fill="none" stroke="#8a5a2b" stroke-width="6"/>
    <g transform="translate(0 -14)">${beastProfileHead()}</g>${arm}`;
}
// An open boat seen a little from above, so you can look inside: the far side and the floor go behind whoever sits in it, the near side in front.
const boatBack = (wood = '#8a5a2b', inside = '#5b3418') => `<path d="M214 172 C206 160 200 150 204 140 C212 148 216 160 226 168 Z M492 168 C506 156 520 150 530 148 C524 160 512 172 502 182 Z" fill="${wood}"/><path d="M214 172 C260 158 450 158 498 172 C480 200 240 200 214 172 Z" fill="${inside}"/><path d="M286 170 H350 V179 H286 Z" fill="#c99a5a"/>`;
const boatFront = (wood = '#8a5a2b', trim = '#c9a14a') => `<path d="M212 170 C240 194 470 194 500 170 C498 200 472 222 430 224 L262 224 C234 222 216 202 212 170 Z" fill="${wood}"/><path d="M219 186 C260 202 450 202 493 186" fill="none" stroke="${trim}" stroke-width="4"/><ellipse cx="476" cy="200" rx="9" ry="6" fill="#fff"/><circle cx="478" cy="200" r="3.5" fill="${BEAST_INK}" stroke="none"/>`;
function rowerSvg() {
  return `<g class="rower" stroke="${BEAST_INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
    <g class="oar-far"><path d="M300 170 L250 232" stroke="#8a5a2b" stroke-width="6"/><path d="M256 222 L240 244" stroke="#8a5a2b" stroke-width="12"/></g>
    ${boatBack()}${boatBeast()}${boatFront()}
    <g class="oar-near"><path d="M350 132 L412 244" stroke-width="9"/><path d="M350 132 L412 244" stroke="#c99a5a" stroke-width="5"/><path d="M402 226 L420 258" stroke-width="17"/><path d="M402 226 L420 258" stroke="#c99a5a" stroke-width="12"/></g>
    <g class="arm">${elimb('M316 116 L324 142 L352 136', 11, BEAST_FUR)}<circle cx="354" cy="136" r="8" fill="${BEAST_FUR}"/></g>
  </g>`;
}
// The world the boat passes through, Crete on the left and Athens on the right; it slides left as the round goes on.
function worldSvg() {
  const ink = BEAST_INK;
  const cloud = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 30 Q-8 14 10 12 Q16 -4 36 4 Q52 -6 64 10 Q84 8 82 26 Q86 36 72 36 L8 36 Q-4 36 0 30 Z" fill="#fff" stroke="#c9d6e2" stroke-width="2"/></g>`;
  const ship = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round">
    <path d="M0 40 L170 40 C164 56 150 64 130 64 L30 64 C14 62 4 52 0 40 Z" fill="#5b3922"/><path d="M170 40 C180 30 188 22 196 22 C190 34 182 44 172 52 Z" fill="#5b3922"/>
    <path d="M-6 36 C-14 24 -12 14 -6 8 C-4 20 0 28 6 38 Z" fill="#5b3922"/><ellipse cx="158" cy="48" rx="6" ry="4" fill="#fff"/><circle cx="159" cy="48" r="2" fill="${ink}"/>
    <path d="M86 40 L86 -40" stroke-width="4"/><path d="M50 -36 L122 -36 L118 20 L54 20 Z" fill="#f3ecd9"/><path d="M54 -6 L118 -6" stroke="#b8322a" stroke-width="5"/>
    ${Array.from({ length: 7 }, (_, k) => `<path d="M${30 + k * 18} 58 L${22 + k * 18} 78" stroke="#8a5a2b" stroke-width="3"/>`).join('')}</g>`;
  const dolphin = (x, y, s = 1, flip = false) => `<g class="dolphin" transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round">
    <path d="M0 20 C10 0 40 -8 66 2 C74 4 82 8 88 10 C80 12 74 12 70 12 C66 20 54 26 40 26 C30 26 22 24 16 22 L4 32 L6 20 Z" fill="#7d93a8"/><path d="M34 2 L42 -10 L46 4 Z" fill="#7d93a8"/><circle cx="72" cy="7" r="2" fill="${ink}"/></g>`;
  const island = (x, temple) => `<g stroke="${ink}" stroke-width="2.5"><path d="M${x} ${SEA_Y} C${x + 30} ${SEA_Y - 60} ${x + 150} ${SEA_Y - 70} ${x + 200} ${SEA_Y} Z" fill="#cdb98a"/>
    <path d="M${x + 50} ${SEA_Y - 40} q10 -16 20 0 M${x + 120} ${SEA_Y - 44} q12 -18 24 0" fill="#6b8e3a"/>
    ${temple ? `<g transform="translate(${x + 72} ${SEA_Y - 92})"><path d="M0 22 L28 6 L56 22 Z" fill="#f3ecd9"/><rect x="2" y="22" width="52" height="5" fill="#f3ecd9"/><path d="M8 27 V46 M20 27 V46 M36 27 V46 M48 27 V46" stroke-width="3"/><rect x="0" y="46" width="56" height="5" fill="#f3ecd9"/></g>` : ''}</g>`;
  const mermaid = (x, y) => `<g class="mermaid" transform="translate(${x} ${y})" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round">
    <path d="M10 0 C30 4 46 18 52 30 C60 24 70 24 74 28 C66 30 60 36 58 40 C48 36 34 34 20 30 Z" fill="#3fa38f"/><path d="M8 -26 C18 -26 20 -8 12 0 C6 4 2 -6 2 -14 Z" fill="#e8b98c"/>
    <circle cx="8" cy="-34" r="10" fill="#e8b98c"/><path d="M-2 -38 C0 -52 22 -50 20 -34 C26 -20 24 -6 18 2 C14 -10 12 -24 -2 -38 Z" fill="#d9534f"/><circle cx="12" cy="-35" r="1.8" fill="${ink}"/></g>`;
  const nymph = (x, y) => `<g class="nymph" transform="translate(${x} ${y})" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round">
    <circle cx="0" cy="-46" r="10" fill="#e8b98c"/><path d="M-10 -50 C-8 -62 10 -62 10 -50 L12 -36 L-12 -36 Z" fill="#3b2a1d"/><circle cx="4" cy="-47" r="1.8" fill="${ink}"/>
    <path d="M-12 -36 L12 -36 L18 6 L-18 6 Z" fill="#cfe6f5"/><path d="M12 -30 L28 -44" stroke="#e8b98c" stroke-width="6"/><path d="M28 -44 L30 -60" stroke="#c9a14a" stroke-width="3"/>
    <path d="M-30 6 C-20 -4 20 -4 32 6 C20 14 -20 14 -30 6 Z" fill="#7d93a8"/></g>`;
  const gull = (x, y) => `<path d="M${x} ${y} q8 -8 16 0 q8 -8 16 0" fill="none" stroke="${ink}" stroke-width="2.5"/>`;
  const amphora = (x) => `<g transform="translate(${x} ${SEA_Y - 8}) rotate(-25)" stroke="${ink}" stroke-width="2"><path d="M-6 -20 L6 -20 L6 -14 C16 -8 16 10 0 20 C-16 10 -16 -8 -6 -14 Z" fill="#c8743c"/><path d="M-8 -6 L8 -6" stroke="#3b2a1d" stroke-width="3"/></g>`;
  // Crete: Knossos palace with its red columns, on the island where the labyrinth was
  const crete = `<g stroke="${ink}" stroke-width="2.5"><path d="M-40 ${SEA_Y} C40 ${SEA_Y - 120} 260 ${SEA_Y - 130} 380 ${SEA_Y} Z" fill="#d9c79a"/>
    <g transform="translate(70 ${SEA_Y - 112})"><rect x="0" y="0" width="150" height="10" fill="#e9dfc8"/><rect x="0" y="36" width="150" height="8" fill="#e9dfc8"/>${Array.from({ length: 6 }, (_, k) => `<path d="M${10 + k * 26} 10 L${14 + k * 26} 36 L${22 + k * 26} 36 L${26 + k * 26} 10 Z" fill="#b8322a"/>`).join('')}
    <path d="M0 -8 L10 0 M20 -8 L30 0 M120 -8 L130 0 M140 -8 L150 0" stroke-width="3"/></g>
    <text x="140" y="${SEA_Y - 16}" text-anchor="middle" class="place-name">Crete</text></g>`;
  // Athens: the Acropolis with the Parthenon on its hill, the city below, and the harbor with its dock
  const athens = `<g stroke="${ink}" stroke-width="2.5">
    <path d="M3330 ${SEA_Y} C3380 ${SEA_Y - 50} 3420 ${SEA_Y - 92} 3520 ${SEA_Y - 96} C3620 ${SEA_Y - 96} 3680 ${SEA_Y - 60} 3760 ${SEA_Y} Z" fill="#d9c79a"/>
    <g transform="translate(3460 ${SEA_Y - 162})"><path d="M0 26 L60 4 L120 26 Z" fill="#f3ecd9"/><rect x="2" y="26" width="116" height="7" fill="#f3ecd9"/>${Array.from({ length: 8 }, (_, k) => `<path d="M${8 + k * 15} 33 V62" stroke-width="4"/>`).join('')}<rect x="0" y="62" width="120" height="7" fill="#f3ecd9"/></g>
    ${[3360, 3600, 3660].map((x, k) => `<g transform="translate(${x} ${SEA_Y - 44 + k * 6})"><rect x="0" y="10" width="40" height="30" fill="#efe6d2"/><path d="M-4 12 L20 0 L44 12 Z" fill="#c8743c"/></g>`).join('')}
    <rect x="3640" y="${SEA_Y - 14}" width="360" height="22" fill="#a87b3a"/>${Array.from({ length: 8 }, (_, k) => `<path d="M${3650 + k * 45} ${SEA_Y + 8} V${SEA_Y + 30}" stroke="#5b3922" stroke-width="6"/>`).join('')}
    <text x="3420" y="${SEA_Y - 22}" text-anchor="middle" class="place-name">Athens</text></g>`;
  return `<g id="world" class="world">
    ${[[160, 30, 1], [520, 50, .8], [900, 24, 1.1], [1260, 46, .9], [1640, 28, 1], [2020, 52, .8], [2400, 22, 1.2], [2780, 44, .9], [3160, 30, 1], [3820, 40, .9]].map(([x, y, s]) => cloud(x, y, s)).join('')}
    ${gull(620, 70)}${gull(660, 84)}${gull(1720, 64)}${gull(2950, 80)}${gull(3000, 66)}
    ${crete}
    ${island(1320, true)}${island(2560, false)}${island(2980, true)}
    ${ship(600, SEA_Y - 54, .9)}${ship(1880, SEA_Y - 60, 1)}${ship(3080, SEA_Y - 50, .8)}
    ${athens}
    <rect x="-200" y="${SEA_Y}" width="${WORLD_W + 400}" height="120" fill="#4f8fc4"/>
    ${dolphin(1060, SEA_Y - 30)}${dolphin(1140, SEA_Y - 20, .8)}${dolphin(2280, SEA_Y - 28, 1, true)}${dolphin(3260, SEA_Y - 24, .9)}
    ${mermaid(1500, SEA_Y + 4)}${nymph(2160, SEA_Y + 2)}${mermaid(2720, SEA_Y + 4)}${nymph(3360, SEA_Y + 2)}
    ${amphora(840)}${amphora(2440)}
  </g>`;
}
// The Athenians on the dock: cheering, arms up, one holding out a kylix of wine.
function athensCrowdSvg() {
  const ink = BEAST_INK, robes = ['#f3ecd9', '#cfe6f5', '#e7c3c3', '#f3ecd9', '#d6e5c4', '#efe0b8'];
  const person = (x, i) => `<g class="athenian a${i}" transform="translate(${x} 0)" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
    <path d="M-16 ${SEA_Y - 14} L-12 ${SEA_Y - 64} L12 ${SEA_Y - 64} L16 ${SEA_Y - 14} Z" fill="${robes[i % robes.length]}"/>
    ${i === 1 ? '' : `<path class="cheer-arm" d="M-10 ${SEA_Y - 60} L-22 ${SEA_Y - 86}" stroke="#e8b98c" stroke-width="6"/><path class="cheer-arm r" d="M10 ${SEA_Y - 60} L22 ${SEA_Y - 86}" stroke="#e8b98c" stroke-width="6"/>`}
    <circle cx="0" cy="${SEA_Y - 76}" r="11" fill="#e8b98c"/><path d="M-11 ${SEA_Y - 78} C-10 ${SEA_Y - 92} 10 ${SEA_Y - 92} 11 ${SEA_Y - 78} C6 ${SEA_Y - 84} -6 ${SEA_Y - 84} -11 ${SEA_Y - 78} Z" fill="#3b2a1d"/>
    <path d="M-4 ${SEA_Y - 72} Q0 ${SEA_Y - 68} 4 ${SEA_Y - 72}" fill="none" stroke-width="2"/></g>`;
  // the one in front holds out a kylix: a wide, shallow two-handled cup, black with an orange band, full of red wine
  const kylix = `<g class="kylix" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round">
    <path d="M-10 ${SEA_Y - 54} L-44 ${SEA_Y - 70}" stroke="#e8b98c" stroke-width="6" stroke-linecap="round"/>
    <path d="M-80 ${SEA_Y - 80} L-30 ${SEA_Y - 80} C-34 ${SEA_Y - 66} -46 ${SEA_Y - 62} -55 ${SEA_Y - 62} C-64 ${SEA_Y - 62} -76 ${SEA_Y - 66} -80 ${SEA_Y - 80} Z" fill="#1d1712"/>
    <path d="M-78 ${SEA_Y - 74} L-32 ${SEA_Y - 74}" stroke="#c8743c" stroke-width="3"/><ellipse cx="-55" cy="${SEA_Y - 80}" rx="25" ry="4" fill="#7a1f2b"/>
    <path d="M-80 ${SEA_Y - 78} C-90 ${SEA_Y - 78} -90 ${SEA_Y - 70} -80 ${SEA_Y - 72} M-30 ${SEA_Y - 78} C-20 ${SEA_Y - 78} -20 ${SEA_Y - 70} -30 ${SEA_Y - 72}" fill="none"/>
    <path d="M-55 ${SEA_Y - 62} L-55 ${SEA_Y - 54} M-63 ${SEA_Y - 52} L-47 ${SEA_Y - 52}" stroke-width="3"/></g>`;
  return `<g class="crowd">${[730, 780, 830, 880, 930, 975].map((x, i) => person(x, i)).join('')}<g transform="translate(780 0)">${kylix}</g></g>`;
}
/* ---------- the journeys (Katie, 2026-11-28: Tom loves the High Seas, so there are several, taken in turn at random) ---------- */
// Each journey: title, the sky, a world 4000 wide that slides left (and, for climbs and descents, down or up by `rise`),
// the traveler (which may change partway, like leaving the cave for the ship), the welcome at the end, and its sounds.
// More are added in journeys.js.
const JOURNEYS = {
  sea: {
    title: 'Note Beast On The High Seas', aria: 'Note Beast rowing a boat from Crete to Athens',
    sky: ['#bfe0f5', '#eaf5fb'], skyH: SEA_Y, sight: 'Athens is in sight!', done: 'Note Beast made it to Athens!',
    world: worldSvg, traveler: () => rowerSvg(),
    front: () => `<path class="waves" d="${Array.from({ length: 30 }, (_, k) => `M${k * 40 - 40} ${SEA_Y + 14} q10 -8 20 0 t20 0`).join(' ')}" fill="none" stroke="#cfe6f5" stroke-width="3"/>`,
    arrival: () => `${athensCrowdSvg()}${petalsSvg()}${bubbleSvg('Welcome to Athens!')}`,
    step: () => splash(.35),
  },
};
const petalsSvg = (colors = ['#f3c94a', '#e0517a', '#fff', '#8fae55']) => `<g class="petals">${Array.from({ length: 24 }, (_, k) => `<circle cx="${700 + (k * 37) % 290}" cy="${20 + (k * 53) % 90}" r="5" fill="${colors[k % colors.length]}" style="animation-delay:${(k % 8) * .15}s"/>`).join('')}</g>`;
const bubbleSvg = (text, x = 810, w = 240) => `<g class="bubble"><rect x="${x - w / 2}" y="16" width="${w}" height="44" rx="12" fill="#fff" stroke="#2a1a10" stroke-width="2.5"/><text x="${x}" y="45" text-anchor="middle" class="bubble-text">${text}</text></g>`;
// Katie, 2026-12-17: "make sure the word bubbles properly surround text". A bubble's width is only a guess when it's drawn, so once it
// is on the page, measure its words and size the bubble to them, with room on both sides, kept inside the picture.
function fitBubbles() {
  document.querySelectorAll('.bubble:not([data-fit])').forEach(g => {
    const t = g.querySelector('text'), r = g.querySelector('rect'); if (!t || !r) return;
    let len = 0; try { len = t.getComputedTextLength(); } catch { return; } if (!len) return;
    const W = Math.ceil(len) + 40, cx = +t.getAttribute('x'), x = Math.max(8, Math.min(992 - W, cx - W / 2));
    r.setAttribute('x', x); r.setAttribute('width', W); t.setAttribute('x', x + W / 2); g.dataset.fit = '1';
  });
}
new MutationObserver(() => { if (document.querySelector('.bubble:not([data-fit])')) fitBubbles(); }).observe(document.documentElement, { childList: true, subtree: true });
// A different journey each time, never one already taken until all of them have been (state.journeyBag holds the ones left).
function pickJourney() {
  if (testMode?.journey && JOURNEYS[testMode.journey]) return testMode.journey;
  const all = Object.keys(JOURNEYS);
  let bag = (state.journeyBag || []).filter(id => all.includes(id));
  // journeys added since last time join the ones still to come
  const met = state.journeysMet || ['sea', 'delphi', 'olympus', 'polyphemus', 'pegasus', 'poseidon', 'underworld'];
  if (state.lastJourney) bag = [...new Set([...bag, ...all.filter(id => !met.includes(id))])];
  state.journeysMet = all;
  if (!bag.length) bag = all.filter(id => id !== state.lastJourney || all.length === 1);
  const id = bag[Math.floor(Math.random() * bag.length)];
  state.journeyBag = bag.filter(x => x !== id); state.lastJourney = id;
  save();
  return id;
}
const J = () => JOURNEYS[walk?.j] || JOURNEYS.sea;
// How far along the journey is, 0 to 1: the first part covers 90% of the way, so the end comes into view for the last five notes
function walkProgress() {
  const i = Math.min(walk.i, WALK_LEN), near = WALK_LEN - 5;
  const p = Math.min(1, i < near ? (i / near) * .9 : .9 + (i - near) / 5 * .1);
  return J().pace ? J().pace(p) : p;  // a journey can linger where there's most to see
}
// Where the traveler is in the world, and how far the world slides up or down so his feet stay on the path.
const travelerX = p => 350 + p * (WORLD_W - VIEW_W);
const worldY = (j, p) => j.pathAt ? GROUND - j.pathAt(travelerX(p)) : (j.rise || 0) * p;
// Layers, back to front: sky, back (still), far (drifts slowly, like distant mountains), world, the traveler, near (slides with
// the world but in front of him), front (still), the welcome, and a line of words at the top.
function sceneSvg() {
  const j = J(), p = walk ? walkProgress() : 0;
  return `<svg class="voyage journey-${walk?.j || 'sea'}" viewBox="0 0 ${VIEW_W} 300" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${j.aria}">
    <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${j.sky[0]}"/><stop offset="1" stop-color="${j.sky[1]}"/></linearGradient></defs>
    <rect width="${VIEW_W}" height="${j.skyH || 300}" fill="url(#sky)"/>
    ${j.back ? j.back() : ''}
    ${j.far ? `<g id="far" class="world">${j.far()}</g>` : ''}
    <g id="world" class="world">${j.world()}</g>
    <g class="boat-wrap"><g class="boat ${j.walker ? 'walker' : ''}" id="traveler">${j.traveler(p)}</g></g>
    ${j.near ? `<g id="near" class="world">${j.near()}</g>` : ''}
    ${j.front ? j.front() : ''}
    <g class="arrival">${j.arrival()}</g>
    <text id="caption" class="caption" x="500" y="36" text-anchor="middle"></text>
  </svg>`;
}
// Slide the world along: the traveler has come i of WALK_LEN legs of the way.
function placeWorld() {
  const g = document.getElementById('world'), j = J(), p = walkProgress();
  const slide = `translate(${-p * (WORLD_W - VIEW_W)}px, ${worldY(j, p)}px)`, near = document.getElementById('near'), far = document.getElementById('far');
  if (g) g.style.transform = slide;
  if (near) near.style.transform = slide;
  if (far) far.style.transform = `translate(${-p * 800}px, ${worldY(j, p) * .25}px)`;
  // a traveler that changes on the way (out of the cave and into the ship, onto Charon's ferry)
  const t = document.getElementById('traveler');
  if (t && j.travelerKey) {
    const key = j.travelerKey(p);
    if (t.dataset.key !== key) { t.dataset.key = key; t.innerHTML = j.traveler(p); t.classList.toggle('walker', !!j.walkerAt?.(p)); }
  }
  playBeats(j, p);
  j.place?.(p);
}
// Things that happen when the traveler gets far enough: j.beats = [[x, class, words, sound]]. Each class stays on the scene once he's
// past x (so a short round, which takes big strides, never skips one), and the words show once, the first time.
function playBeats(j, p) {
  const v = document.getElementById('world')?.closest('.voyage');
  if (!v || !j.beats) return;
  // beats must be in order along the path (Copper from Cyprus listed one out of place), so sort them once
  if (!j.beatsSorted) { j.beats.sort((a, b) => a[0] - b[0]); j.beatsSorted = true; }
  const x = travelerX(p), past = j.beats.filter(b => x >= b[0]).length;
  j.beats.forEach((b, k) => v.classList.toggle(b[1], k < past));
  if (past > (walk.beat || 0) && walk.phase !== 'done') {
    // several beats can pass in one step (a sky change right beside a caption): show the latest caption and play the latest sound
    const fresh = j.beats.slice(walk.beat || 0, past), said = fresh.filter(b => b[2]).pop(), heard = fresh.filter(b => b[3]).pop();
    if (said) sayIn('caption', said[2], 3200);
    if (heard && !hearing()) heard[3]();
  }
  walk.beat = past;
}
function rowStroke() {
  const b = document.querySelector('.voyage .boat');
  if (!b) return;
  b.classList.remove('rowing'); void b.getBoundingClientRect(); b.classList.add('rowing');
}

/* ---------- screens ---------- */
function renderWalk() {
  const w = walk;
  const head = `<header class="top"><h1>${J().title}</h1><button class="ghost" data-act="home">Home</button></header>`;
  // the title card (Katie, 2026-11-28): what Note Beast is setting out to do, with a picture of him on the way (covers.js), before the first note
  if (w.phase === 'intro') {
    return `${head}<div class="labor-intro"><div class="scene-wrap">${coverSvg(w.j)}</div>
      <p class="lesson">${esc(J().intro || '')}</p><div class="next-row"><button class="start big" data-act="walk-begin">Let’s go!</button></div></div>`;
  }
  if (w.phase === 'done') {
    const first = w.results.filter(r => r === 'ok').length, best = state.walks?.bestBy?.[WALK_LEN] ?? first;
    return `${head}<div class="walk-done"><div class="scene-wrap">${sceneSvg()}</div>
      <h2>${J().done}</h2><p class="note">${first} of ${WALK_LEN} notes right on the first try (only first tries count)${state.walks?.plays > 1 ? ` · best so far: ${best}` : ''}.</p>
      <div class="next-row"><button class="start" data-act="walk">Another journey</button><button class="ghost" data-act="home">Home</button></div></div>`;
  }
  return `${head}<div class="scene-wrap" id="scene">${sceneSvg()}</div>
    <div class="walk-top"><span class="walk-count" id="walk-count"></span><span class="walk-say" id="walk-say"></span></div>
    <div class="staff-wrap walk-wrap" id="walk-staff"></div>
    <div class="choices letters" id="walk-keys"></div>
    <div class="feedback" id="walk-msg"></div>`;
}
// Redraw only the parts that change, so the sea keeps moving smoothly.
function drawWalk() {
  const w = walk, el = id => document.getElementById(id);
  if (!el('walk-staff')) return;
  el('walk-staff').innerHTML = walkStaffSvg();
  el('walk-count').textContent = (w.phase === 'play' ? `Note ${w.i + 1} of ${WALK_LEN}` : `All ${WALK_LEN} notes!`) + (w.song ? ` · ${w.song.title}` : '');
  el('walk-say').textContent = w.phase === 'play' ? (w.i >= WALK_LEN - 5 ? J().sight + ' ' : '') + (w.back.has(w.i) ? 'One you missed! ' : '') + (state.walkAnswer === 'keys' ? 'Play the blue note.' : 'Name the blue note.') : '';
  el('walk-keys').classList.toggle('walk-piano', state.walkAnswer === 'keys');
  el('walk-keys').innerHTML = w.phase !== 'play' ? '' : state.walkAnswer === 'keys' ? walkPiano(el('walk-keys')) : (w.sharps ? `<div class="acc-row">${[['b', '♭', 'Flat'], ['', '♮', 'No sharp or flat'], ['#', '♯', 'Sharp']].map(([v, t, n]) => `<button class="choice acc-pick ${w.pickAcc === v ? 'on' : ''}" data-act="walk-acc" data-v="${v}" aria-label="${n}" aria-pressed="${w.pickAcc === v}">${t}</button>`).join('')}</div>` : '') + ['A', 'B', 'C', 'D', 'E', 'F', 'G'].map(L => `<button class="choice ${w.wrong.includes(L) ? 'no' : ''}" data-act="walk-letter" data-v="${L}" ${w.wrong.includes(L) ? 'disabled' : ''}>${L}</button>`).join('');
  if (el('walk-keys').querySelector('.keys-moved')) el('walk-say').textContent = 'The keyboard moved! Play the blue note.';
  el('walk-msg').innerHTML = w.msg ? `<span class="${w.msgCls || 'how'}">${esc(w.msg)}</span>` : '';
  placeWorld();
  document.getElementById('scene')?.classList.toggle('in-sight', w.i >= WALK_LEN - 5);
}
/* ---------- answering on piano keys (a grown-up setting, state.walkAnswer = 'keys') ---------- */
// The keyboard shows as many keys as fit at a comfortable size (about 46px each). If the whole range fits, it shows all of it
// (padded out to fill the space); if not, a window of keys that holds the note: stepping, it centers on the note before (so
// the window gives nothing away); jumping, the note lands somewhere inside it, never right at the edge.
const WALK_KEY_PX = 46;
// The keyboard stays put for 8 to 12 notes, so a hand can't just rest in one place: each window is placed to hold the
// next stretch of notes, somewhere random around them. When it moves, a little glissando plays and the keys flash.
function walkWindow(width) {
  const w = walk, [LO, HI] = walkRange();
  // two keys spare, since the keyboard widens to whole black-key groups (see wholeGroups)
  const fit = Math.max(8, Math.min(WALK_HI - WALK_LO + 1, Math.floor(width / WALK_KEY_PX) - 2));
  if (HI - LO + 1 <= fit) {
    let from = LO - Math.floor((fit - (HI - LO + 1)) / 2);
    from = Math.max(WALK_LO, Math.min(from, WALK_HI - fit + 1));
    return { from, whites: fit, until: WALK_LEN };
  }
  // as many of the next 8–12 notes as fit on the keys (at least the current one), with a key to spare at each edge when possible
  let k = Math.min(8 + Math.floor(Math.random() * 5), WALK_LEN - w.i), lo, hi;
  for (; k >= 1; k--) { const seg = w.steps.slice(w.i, w.i + k); lo = Math.min(...seg); hi = Math.max(...seg); if (hi - lo + 1 <= fit - 2 || k === 1) break; }
  const a = Math.max(LO, hi - fit + 2), b = Math.min(HI - fit + 1, lo - 1);
  const from = a <= b ? a + Math.floor(Math.random() * (b - a + 1)) : Math.max(LO, Math.min(lo - Math.floor((fit - (hi - lo + 1)) / 2), HI - fit + 1));
  return { from, whites: fit, until: w.i + k };
}
function walkPiano(box) {
  const w = walk;
  // a new window only when this stretch of notes is used up (or the note somehow isn't on the keys)
  const want = walkMidi(w.i);
  const onKeys = win => win && w.steps[w.i] >= win.from && w.steps[w.i] < win.from + win.whites;
  if (!w.win || w.i >= w.win.until || !onKeys(w.win)) {
    const first = !w.win;
    w.win = walkWindow(box.clientWidth || 720);
    w.win = { ...wholeGroups(w.win.from, w.win.whites), until: w.win.until };
    // a B♯ or C♭ (or E♯, F♭) can sit just past the last white key: widen by one
    const ends = () => [whiteMidi(w.win.from), whiteMidi(w.win.from + w.win.whites - 1)];
    if (w.sharps) { if (want < ends()[0]) w.win = { ...wholeGroups(w.win.from - 1, w.win.whites + 1), until: w.win.until }; if (want > ends()[1]) w.win = { ...wholeGroups(w.win.from, w.win.whites + 1), until: w.win.until }; }
    if (!first) { w.moved = true; if (!hearing()) keysMovedSound(w.win); }
  }
  const marks = {};
  w.wrong.forEach(m => { if (typeof m === 'number') marks[m] = 'no'; });
  const moved = w.moved; w.moved = false;
  return `<div class="key-wrap live ${moved ? 'keys-moved' : ''}">${pianoSvg({ from: w.win.from, whites: w.win.whites, letters: 'c', marks })}</div>`;
}
// A quick, soft run up the new keys, so it's clear the keyboard has moved.
function keysMovedSound(win) {
  const run = [0, 2, 4, 6].map(k => ({ midi: whiteMidi(win.from + Math.min(win.whites - 1, k + 1)), beats: .22, vol: .3 }));
  setTimeout(() => tone(run[0].midi, 0, .25, .3), 0);
  run.slice(1).forEach((n, k) => tone(n.midi, .09 * (k + 1), .25, .3));
}
function walkKey(midi) {
  const w = walk;
  if (!w || w.phase !== 'play' || state.walkAnswer !== 'keys' || w.wrong.includes(midi)) return;
  const s = w.steps[w.i], want = walkMidi(w.i), right = walkName(w.i);
  if (midi === want) return walkNext(w.tries === 0 ? 'ok' : 'late', w.tries === 0 ? pick(PRAISE) : `Yes, ${right}.`);
  w.tries++; w.wrong.push(midi);
  if (!hearing()) { tone(midi, 0, .6, .5); (J().wrong || (() => grunt('sad', .4)))(); }
  if (w.tries >= WALK_TRIES) return walkNext('shown', `It is the ${right} ${midi > want ? 'lower down' : 'further up'}.`);
  const sameLetter = (midi - want) % 12 === 0;
  w.msg = `${sameLetter ? `That is ${withA(right)}, but too ${midi > want ? 'high: this one is further left' : 'low: this one is further right'}.` : `That’s ${isBlack(midi) ? 'a black key' : keyName(midi)}.`} ${w.tries === 1 ? 'Two more tries.' : 'One more try.'}`;
  w.msgCls = 'how try-line';
  drawWalk();
  document.getElementById('walk-staff')?.classList.add('shake');
}
// How this note moved from the one before: a step, or a leap to count out (a 3rd counts 3 letters, the first one included).
function fromLastNote(a, b) {
  const size = Math.abs(b - a), way = b > a ? 'up' : 'down', leap = LEAPS.find(l => l[0] === size);
  return `The note before was ${letterOf(a)}; this one is ${leap ? `${leap[2]} ${way}. Count ${size + 1} letters ${way}, starting on ${letterOf(a)}.` : `a step ${way}.`}`;
}
function walkLetter(L) {
  const w = walk;
  if (!w || w.phase !== 'play' || w.wrong.includes(L)) return;
  const s = w.steps[w.i], right = letterOf(s), acc = w.acc?.[w.i] || '', got = w.sharps ? w.pickAcc || '' : acc;
  if (L === right && got === acc) return walkNext(w.tries === 0 ? 'ok' : 'late', w.tries === 0 ? pick(PRAISE) : `Yes, ${walkName(w.i)}.`);
  w.tries++;
  // the right letter with the wrong sharp or flat: say what to look at, and leave the letter to press again
  if (L === right) {
    if (!hearing()) (J().wrong || (() => grunt('sad')))();
    if (w.tries >= WALK_TRIES) return walkNext('shown', `It is ${walkName(w.i)}.`);
    const why = w.mark?.[w.i] === 'n' ? 'the natural sign means no sharp or flat' : w.mark?.[w.i] ? `there’s a ${acc === '#' ? 'sharp' : 'flat'} in front of it` : acc ? `the key signature makes every ${right} ${acc === '#' ? 'sharp' : 'flat'}` : 'it has no sharp or flat';
    w.msg = `${right} is right, but ${why}. ${acc ? `Press ${ACC_SYM[acc]}, then ${right}.` : `Press ♮, then ${right}.`} ${w.tries === 1 ? 'Two more tries.' : 'One more try.'}`;
    w.msgCls = 'how try-line'; w.pickAcc = ''; drawWalk(); document.getElementById('walk-staff')?.classList.add('shake'); return;
  }
  w.wrong.push(L);
  if (!hearing()) (J().wrong || (() => grunt('sad')))();  // an unhappy sound for a wrong answer
  if (w.tries >= WALK_TRIES) return walkNext('shown', `It is ${walkName(w.i)}.`);
  w.pickAcc = '';
  w.msg = `Not ${L}. ${w.tries === 1 ? 'Two more tries.' : 'One more try.'} ${(state.walkMode || 'steps') !== 'steps' || w.jumps.has(w.i) ? hintWords(w.clefs[w.i], s) : w.i ? fromLastNote(w.steps[w.i - 1], s) : ''}`;
  w.msgCls = 'how try-line';
  drawWalk();
  document.getElementById('walk-staff')?.classList.add('shake');
}
function walkNext(result, msg) {
  const w = walk, s = w.steps[w.i];
  w.results[w.i] = result;
  // Only a first-try answer counts as knowing the note (Katie, 2026-11-28); its time is kept, for the slowest notes.
  noteStat(w.clefs[w.i], pitchOf(s), result === 'ok', performance.now() - w.shownAt);
  // A missed note comes back 3 notes later, and again 8 notes later (it replaces the note that was there).
  // (not in a song: that would change the tune)
  if (result !== 'ok' && !w.song) for (const gap of [3, 8]) {
    const at = w.i + gap;
    if (at >= WALK_LEN - 1 || w.back.has(at)) continue;
    w.steps[at] = s; w.clefs[at] = w.clefs[w.i]; if (w.acc) { w.mark[at] = w.mark[w.i]; w.acc[at] = w.mark[at] && w.mark[at] !== 'n' ? w.mark[at] : keyAcc(w.ks[at], letterOf(s)); } w.back.add(at); w.jumps.add(at); w.jumps.add(at + 1);
  }
  // the note itself, then the oar dipping into the water as the boat moves on (Katie's ask)
  if (!hearing()) { tone(walkMidi(w.i), 0, 1, .7); if (result !== 'shown') J().step?.(); }
  w.msg = msg; w.msgCls = result === 'shown' ? 'how try-line' : 'big good';
  w.tries = 0; w.wrong = []; w.pickAcc = '';
  if (w.i === WALK_LEN - 1) return walkArrive();
  w.i++;
  w.shownAt = performance.now();
  rowStroke();
  drawWalk();
  J().onStep?.(walkProgress(), w.i);
}
// The last note: the boat reaches the dock, the Athenians cheer, and one offers a cup of wine.
function walkArrive() {
  const w = walk;
  w.phase = 'arrive'; w.i = WALK_LEN;
  drawWalk();
  rowStroke();
  const scene = document.getElementById('scene');
  setTimeout(() => scene?.classList.add('arrived'), 700);
  J().arrive?.();
  if (w.song && !hearing()) setTimeout(() => playLaborSong(w.song), 1500);
  else if (!hearing()) setTimeout(() => playSeq([{ midi: 60, beats: .3 }, { midi: 64, beats: .3 }, { midi: 67, beats: .3 }, { midi: 72, beats: .6 }, { midi: 67, beats: .3 }, { midi: 72, beats: 1.4 }], 116), 1500);
  grunt('happy', 2.6);
  state.walks = state.walks || { plays: 0 };
  state.walks.plays++;
  // the best score is kept for each round length, so 10-note and 100-note rounds aren't compared
  state.walks.bestBy = state.walks.bestBy || (state.walks.best != null ? { 50: state.walks.best } : {});
  state.walks.bestBy[WALK_LEN] = Math.max(state.walks.bestBy[WALK_LEN] || 0, w.results.filter(r => r === 'ok').length);
  save();
  setTimeout(() => { if (screen === 'walk' && walk === w) { w.phase = 'done'; render(); document.querySelector('.walk-done .scene-wrap')?.classList.add('arrived', 'in-sight', 'finished'); const g = document.getElementById('world'); if (g) { g.style.transition = 'none'; g.style.transform = `translate(${-(WORLD_W - VIEW_W)}px, ${worldY(J(), 1)}px)`; placeWorld(); } } }, 6500);
}

// the sharps-and-flats and crossing settings on the grown-ups page
function walkSharpSettings() {
  return `<div class="row-btns"><label for="wkey">Sharps and flats</label><select id="wkey" class="pick">${keyOptions(walkKeySetting(), 'page of notes')}</select></div>
    <div class="wkey-show ckey-show">${keyPreview(walkKeySetting(), 'page of 11 notes')}${walkKeySetting() ? '<p class="note">With letter buttons, ♭ ♮ ♯ buttons sit above the letters: press ♯ and then F for F♯. With piano keys, play the black or white key the note means. Song melodies stay without sharps or flats.</p>' : ''}</div>
    <div class="row-btns"><label class="check"><input type="checkbox" id="walk-cross" ${state.walkCross ? 'checked' : ''}> Treble notes below Middle C, bass notes above it</label></div>
    <p class="note">${state.walkCross ? 'On: the treble staff goes down to the E below Middle C and the bass staff up to the G above it, the way piano music does. A line of notes stays on its staff as it crosses Middle C.' : 'Off: notes above Middle C are always on the treble staff and notes below it on the bass staff.'}</p>`;
}
// the leaps settings on the grown-ups page: a checkbox, and the menu of sizes once it's ticked
document.addEventListener('change', e => {
  if (e.target.id === 'wkey') { const v = e.target.value; state.walkKey = v === 'acc' || v.startsWith('mix') ? v : +v; save(); render(); }
  if (e.target.id === 'walk-cross') { state.walkCross = e.target.checked; save(); render(); }
  if (e.target.id === 'walk-leaps') { state.walkLeaps = e.target.checked; save(); render(); }
  if (e.target.id === 'walk-leap') { state.walkLeap = e.target.value === 'mix' ? 'mix' : +e.target.value; save(); render(); }
});
function walkLeapSettings() {
  const cur = state.walkLeap || 2, one = LEAPS.find(l => l[0] === +cur);
  const eg = { 2: 'C E G B', 3: 'C F B', 4: 'C G D', 5: 'C A F', 6: 'C B A', 7: 'C C C' }[cur];
  return `<div class="row-btns"><label class="check"><input type="checkbox" id="walk-leaps" ${state.walkLeaps ? 'checked' : ''}> Add leaps</label>${state.walkLeaps ? `<select id="walk-leap" class="pick" aria-label="Size of the leaps">${LEAPS.map(([v, t]) => `<option value="${v}" ${String(cur) === String(v) ? 'selected' : ''}>${t}</option>`).join('')}<option value="mix" ${cur === 'mix' ? 'selected' : ''}>A mix of all of these</option></select>` : ''}</div>
    <p class="note">${!state.walkLeaps ? 'Off: the line only ever moves to the next note up or down.' : `Every few notes the line leaps two or three times in a row, up or down${one ? `, by ${one[2]} each time (like ${eg})` : ', by the same interval each time (a 3rd up to an octave)'}, then comes back by step. ${cur === 'mix' || cur > 4 ? 'Big leaps need a wide range; in a narrow one the line leaps just once, or not at all if it won’t fit.' : ''}`}</p>`;
}

Object.assign(ACTIONS, {
  walk() { audioReady(); startWalk(); },
  'walk-letter'(d) { walkLetter(d.v); },
  'walk-acc'(d) { if (!walk) return; walk.pickAcc = d.v || ''; drawWalk(); },
  'walk-begin'() { if (!walk) return; walk.phase = 'play'; walk.shownAt = performance.now(); render(); window.scrollTo?.({ top: 0 }); },
});
