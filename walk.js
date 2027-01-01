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
// The two ends of the High Seas voyage; everything in between is in journeys11.js.
// Crete: Knossos palace with its red columns, on the island where the labyrinth was
const cretePic = () => { const ink = BEAST_INK; return `<g stroke="${ink}" stroke-width="2.5"><path d="M-40 ${SEA_Y} C40 ${SEA_Y - 120} 260 ${SEA_Y - 130} 380 ${SEA_Y} Z" fill="#d9c79a"/>
    <g transform="translate(70 ${SEA_Y - 112})"><rect x="0" y="0" width="150" height="10" fill="#e9dfc8"/><rect x="0" y="36" width="150" height="8" fill="#e9dfc8"/>${Array.from({ length: 6 }, (_, k) => `<path d="M${10 + k * 26} 10 L${14 + k * 26} 36 L${22 + k * 26} 36 L${26 + k * 26} 10 Z" fill="#b8322a"/>`).join('')}
    <path d="M0 -8 L10 0 M20 -8 L30 0 M120 -8 L130 0 M140 -8 L150 0" stroke-width="3"/></g>
    <text x="140" y="${SEA_Y - 16}" text-anchor="middle" class="place-name">Crete</text></g>`; };
// Athens: the Acropolis with the Parthenon on its hill, the city below, and the harbor with its dock
const athensPic = () => { const ink = BEAST_INK; return `<g stroke="${ink}" stroke-width="2.5">
    <path d="M3330 ${SEA_Y} C3380 ${SEA_Y - 50} 3420 ${SEA_Y - 92} 3520 ${SEA_Y - 96} C3620 ${SEA_Y - 96} 3680 ${SEA_Y - 60} 3760 ${SEA_Y} Z" fill="#d9c79a"/>
    <g transform="translate(3460 ${SEA_Y - 162})"><path d="M0 26 L60 4 L120 26 Z" fill="#f3ecd9"/><rect x="2" y="26" width="116" height="7" fill="#f3ecd9"/>${Array.from({ length: 8 }, (_, k) => `<path d="M${8 + k * 15} 33 V62" stroke-width="4"/>`).join('')}<rect x="0" y="62" width="120" height="7" fill="#f3ecd9"/></g>
    ${[3360, 3600, 3660].map((x, k) => `<g transform="translate(${x} ${SEA_Y - 44 + k * 6})"><rect x="0" y="10" width="40" height="30" fill="#efe6d2"/><path d="M-4 12 L20 0 L44 12 Z" fill="#c8743c"/></g>`).join('')}
    <rect x="3640" y="${SEA_Y - 14}" width="360" height="22" fill="#a87b3a"/>${Array.from({ length: 8 }, (_, k) => `<path d="M${3650 + k * 45} ${SEA_Y + 8} V${SEA_Y + 30}" stroke="#5b3922" stroke-width="6"/>`).join('')}
    <text x="3420" y="${SEA_Y - 22}" text-anchor="middle" class="place-name">Athens</text></g>`; };
// The Athenians on the quay, as big as Note Beast: a woman holds out a kylix of wine, and her neighbors cheer.
const athensCrowdSvg = () => { const q = SEA_Y + 52, ink = BEAST_INK;  // the quay's top, where they stand
  const kylix = `<g transform="translate(-26 -10)"><path d="M-30 -14 H30 C26 4 12 10 0 10 C-12 10 -26 4 -30 -14 Z" fill="#1d1712"/><path d="M-27 -6 H27" stroke="#c8743c" stroke-width="4"/><ellipse cx="0" cy="-14" rx="30" ry="5" fill="#7a1f2b"/><path d="M-30 -12 C-44 -12 -42 0 -28 -4 M30 -12 C44 -12 42 0 28 -4" fill="none"/><path d="M0 10 V18 M-11 20 H11" stroke-width="4"/></g>`;
  return `<g stroke="${ink}" stroke-width="3" stroke-linejoin="round"><path d="M610 ${q - 8} H1040 V320 H624 Z" fill="#c9b894"/><path d="M604 ${q - 12} H1040 V${q + 4} H604 Z" fill="#e6d9b8"/><path d="M${[660, 740, 830, 920].map(a => `${a} ${q + 4} v22`).join(' M')} M620 ${q + 26} H1040 M${[700, 785, 880, 965].map(a => `${a} ${q + 26} v22`).join(' M')}" stroke-opacity=".45" stroke-width="2"/></g>
    <g class="crowd"><g class="kylix-lady">${dame(690, q, .82, { gown: '#3f6fa8', trim: '#f3c94a', hair: '#3b2a1d', long: 46, arms: ['M-18 -128 L-42 -122 L-62 -128', 'M18 -128 L-4 -112 L-42 -118'], hold: [kylix, null] })}</g>${[[780, 0], [870, 3], [955, 2]].map(([x, k], i) => greekFolk(x, q, { s: 1.58, k, arms: 'up', cls: `athenian a${i + 2}` })).join('')}</g>`; };
/* ---------- the journeys (Katie, 2026-11-28: Tom loves the High Seas, so there are several, taken in turn at random) ---------- */
// Each journey: title, the sky, a world 4000 wide that slides left (and, for climbs and descents, down or up by `rise`),
// the traveler (which may change partway, like leaving the cave for the ship), the welcome at the end, and its sounds.
// More are added in journeys.js.
const JOURNEYS = {
  sea: {},  // its place in the list; the voyage is in journeys11.js
};
const bubbleSvg = (text, x = 810, w = 240) => `<g class="bubble"><rect x="${x - w / 2}" y="6" width="${w}" height="37" rx="12" fill="#fff" stroke="#2a1a10" stroke-width="2.5"/><text x="${x}" y="31" text-anchor="middle" class="bubble-text">${text}</text></g>`;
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
// Once he has arrived, the world's place names bow out wherever they would touch the welcome, the traveler, each other's figures or the
// edge of the picture (Katie, 2026-12-31: no jumbled labels at the end).
function tidyTags() {
  const v = document.querySelector('.scene-wrap .voyage'); if (!v) return;
  const box = e => e.getBoundingClientRect(), V = box(v), hit = (a, b, m = 4) => a.left < b.right + m && a.right > b.left - m && a.top < b.bottom + m && a.bottom > b.top - m;
  const solid = [...v.querySelectorAll('.arrival > *, .arrival .bubble, #traveler')].map(box).filter(b => b.width && b.width < V.width * .7);
  v.querySelectorAll('#world text, #near text, #far text').forEach(t => {
    const b = box(t); if (!b.width || b.right < V.left || b.left > V.right) return;
    t.classList.toggle('tidied', b.left < V.left + 4 || b.right > V.right - 4 || b.bottom > V.bottom || solid.some(q => hit(b, q)));
  });
}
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
    ${petalFall(false)}
    <g class="boat-wrap"><g class="boat ${j.walker ? 'walker' : ''}" id="traveler">${j.traveler(p)}</g></g>
    ${j.near ? `<g id="near" class="world">${j.near()}</g>` : ''}
    ${j.front ? j.front() : ''}
    ${petalFall(true)}<g class="arrival">${j.arrival()}</g>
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
    if (heard) hearing() ? roarAtPiano(heard[3]) : heard[3]();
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
    return `${head}<div class="labor-intro">${J().sub ? `<p class="labor-sub">${J().sub}</p>` : ''}<div class="scene-wrap">${coverSvg(w.j)}</div>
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
    <div id="walk-mic"></div>
    <div class="choices letters" id="walk-keys"></div>
    <div class="feedback" id="walk-msg"></div>`;
}
// Redraw only the parts that change, so the sea keeps moving smoothly.
function drawWalk() {
  const w = walk, el = id => document.getElementById(id);
  if (!el('walk-staff')) return;
  el('walk-staff').innerHTML = walkStaffSvg();
  el('walk-count').textContent = (w.phase === 'play' ? `Note ${w.i + 1} of ${WALK_LEN}` : `All ${WALK_LEN} notes!`) + (w.song ? ` · ${w.song.title}` : '');
  el('walk-say').textContent = w.phase === 'play' ? (w.i >= WALK_LEN - 5 ? J().sight + ' ' : '') + (w.back.has(w.i) ? 'One you missed! ' : '') + (hearing() || state.walkAnswer === 'keys' ? 'Play the blue note.' : 'Name the blue note.') : '';
  el('walk-keys').classList.toggle('walk-piano', hearing() || state.walkAnswer === 'keys');
  if (el('walk-mic')) el('walk-mic').innerHTML = w.phase === 'play' ? micProblem() : '';
  el('walk-keys').innerHTML = w.phase !== 'play' ? '' : hearing() ? listenPanel('Listening to your piano.') : state.walkAnswer === 'keys' ? walkPiano(el('walk-keys')) : (w.sharps ? `<div class="acc-row">${[['b', '♭', 'Flat'], ['', '♮', 'No sharp or flat'], ['#', '♯', 'Sharp']].map(([v, t, n]) => `<button class="choice acc-pick ${w.pickAcc === v ? 'on' : ''}" data-act="walk-acc" data-v="${v}" aria-label="${n}" aria-pressed="${w.pickAcc === v}">${t}</button>`).join('')}</div>` : '') + ['A', 'B', 'C', 'D', 'E', 'F', 'G'].map(L => `<button class="choice ${w.wrong.includes(L) ? 'no' : ''}" data-act="walk-letter" data-v="${L}" ${w.wrong.includes(L) ? 'disabled' : ''}>${L}</button>`).join('');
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
// At the real piano: the very key that's written, black keys included.
function walkHeard(midi) {
  const w = walk;
  if (!w || w.phase !== 'play') return;
  const want = walkMidi(w.i), pc = midi % 12, right = walkName(w.i), off = octaveOff(midi, want);
  if (midi === want) { heardRight(midi); return walkNext(w.tries === 0 ? 'ok' : 'late', w.tries === 0 ? pick(PRAISE) : `Yes, ${right}.`); }
  if (isTail(midi) || (!off && w.wrong.some(m => m % 12 === pc))) return;  // a note still ringing isn't a new answer
  if (off && firstSlip(w, w.i)) { w.msg = octaveWords(midi, want); w.msgCls = 'how try-line'; return drawWalk(); }
  w.tries++; w.wrong.push(midi);
  roarAtPiano(J().wrong || (() => grunt('sad')));
  if (w.tries >= WALK_TRIES) return walkNext('shown', `It is ${right}.`);
  const s = w.steps[w.i];
  w.msg = `${off ? octaveWords(midi, want) : `You played ${keyName(midi)}.`} ${w.tries === 1 ? 'Two more tries.' : 'One more try.'} ${off ? '' : (state.walkMode || 'steps') !== 'steps' || w.jumps.has(w.i) ? hintWords(w.clefs[w.i], s) : w.i ? fromLastNote(w.steps[w.i - 1], s) : ''}`;
  w.msgCls = 'how try-line';
  drawWalk();
  document.getElementById('walk-staff')?.classList.add('shake');
}
function walkNext(result, msg) {
  const w = walk, s = w.steps[w.i];
  w.results[w.i] = result;
  // Only a first-try answer counts as knowing the note (Katie, 2026-11-28); its time is kept, for the slowest notes.
  noteStat(w.clefs[w.i], pitchOf(s), result === 'ok', hearing() ? 0 : performance.now() - w.shownAt);  // finding a key takes longer than naming a note, so it isn't timed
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
  freeSpeaker();  // the notes are done: the microphone goes off, so the welcome can be heard
  drawWalk();
  rowStroke();
  const scene = document.getElementById('scene');
  setTimeout(() => { scene?.classList.add('arrived'); tidyTags(); }, 700); setTimeout(tidyTags, 2400);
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
  setTimeout(() => { if (screen === 'walk' && walk === w) { w.phase = 'done'; render(); document.querySelector('.walk-done .scene-wrap')?.classList.add('arrived', 'in-sight', 'finished'); const g = document.getElementById('world'); if (g) { g.style.transition = 'none'; g.style.transform = `translate(${-(WORLD_W - VIEW_W)}px, ${worldY(J(), 1)}px)`; placeWorld(); } tidyTags(); setTimeout(tidyTags, 700); } }, 6500);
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
  'walk-begin'() { if (!walk) return; walk.phase = 'play'; walk.shownAt = performance.now(); listenHere(); render(); window.scrollTo?.({ top: 0 }); },
});
