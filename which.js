/* Which Interval? (Katie, 2026-12-08): two notes on the staff, and Tom names the jump: "an ascending 3rd", "a descending 5th".
   Only the number for now, not major or minor; Katie will add the quality later.
   - A size is only asked once Tom has 2 stars in a Stepping Stones level that teaches it (or the grown-ups page opens all levels).
   - Ten questions a round, six choices at most: three neighbouring sizes, each going up and going down.
   - He hears the interval before answering (it plays by itself, and again on "Hear it"), and again after.
   - A miss comes straight back with the same notes, then 3 and 6 questions later with new notes. Those extras don't count for stars.
   - Between rounds, each jump has a box: a miss puts it back in the very next round (even if it's right later in the same round); right answers send it back after 1, 2, 4, 8, 16 days.
   - "I Helped With This One": he still gets the praise, but it counts as a miss for levels and for the spacing. Saved only on Next. */

// n: letters moved (1 = a 2nd ... 7 = an octave)
const WHICH = [
  { name: '2nds and 3rds', sizes: [1, 2] },
  { name: '2nds, 3rds and 4ths', sizes: [1, 2, 3] },
  { name: '3rds, 4ths and 5ths', sizes: [2, 3, 4] },
  { name: '2nds to 5ths', sizes: [1, 2, 3, 4] },
  { name: '4ths, 5ths and 6ths', sizes: [3, 4, 5] },
  { name: '2nds to 6ths', sizes: [1, 2, 3, 4, 5] },
  { name: '5ths, 6ths and 7ths', sizes: [4, 5, 6] },
  { name: '6ths, 7ths and octaves', sizes: [5, 6, 7] },
  { name: 'Everything up to the octave', sizes: [1, 2, 3, 4, 5, 6, 7] },
];
IV_LEVELS.which = WHICH; IV_TITLE.which = 'Which Interval?';
const WH_RANGE = { t: ['B3', 'A5'], b: ['D2', 'D4'] }, WH_GAP_DAYS = [0, 1, 2, 4, 8, 16], WH_MAX_EXTRA = 12;
const whKey = (n, dir) => `${n} ${dir}`;
const whLabel = (n, dir) => `${dir > 0 ? 'Ascending' : 'Descending'} ${IV_SIZE[n]}`;
const whThe = (n, dir) => `${dir > 0 ? 'an ascending' : 'a descending'} ${IV_SIZE[n]}`;
const whLetters = q => Array.from({ length: q.n + 1 }, (_, k) => letterOf(stepOf(q.a) + q.dir * k)).join(', ');

/* ---------- which sizes Stepping Stones has opened ---------- */
const stoneTeaches = n => STONES.map((lv, L) => [lv, L]).filter(([lv]) => lv.ids.some(id => IVS[id][0] === n)).map(([, L]) => L);
const whSizeReady = n => stoneTeaches(n).some(L => ivStars('stones', L) >= 2);
const whMissing = L => WHICH[L].sizes.filter(n => !whSizeReady(n));
const whReady = L => ivState().openAll || !whMissing(L).length;
// e.g. "Get 2 stars in Stepping Stones level 9, 4ths and 5ths"
function whNeeds(L, short) {
  const n = whMissing(L)[0]; if (n == null) return '';
  const S = stoneTeaches(n)[0];
  return short ? `After Stepping Stones ${S + 1}` : `Get 2 stars in Stepping Stones level ${S + 1}, ${STONES[S].name},`;
}

/* ---------- making a round ---------- */
function whQuestion(n, dir, clef, avoid) {
  const [lo, hi] = WH_RANGE[clef].map(stepOf), starts = [];
  for (let s = lo; s <= hi; s++) if (s + dir * n >= lo && s + dir * n <= hi && pitchOf(s) !== avoid) starts.push(s);
  const s = pickOne(starts);
  return { n, dir, a: pitchOf(s), b: pitchOf(s + dir * n) };
}
const whLog = () => ivState().whLog = ivState().whLog || {};
function makeWhich(L, clef) {
  const lv = WHICH[L], combos = lv.sizes.flatMap(n => [1, -1].map(dir => ({ n, dir })));
  const bag = []; while (bag.length < IV_N) bag.push(...[...combos].sort(() => Math.random() - .5));
  bag.length = IV_N;
  // up to three of the ten are jumps that are due again: missed last time first, then the ones waiting longest
  const now = Date.now(), log = whLog();
  const due = Object.entries(log).filter(([, e]) => e.due <= now).sort((a, b) => a[1].box - b[1].box || a[1].due - b[1].due).slice(0, 3)
    .map(([k]) => { const [n, d] = k.split(' ').map(Number); return { n, dir: d, due: true }; });
  const slots = [1, 2, 3, 4, 5, 6, 7, 8, 9].sort(() => Math.random() - .5);
  due.forEach((c, k) => { bag[slots[k]] = c; });
  // never the same jump three times running
  for (let k = 2; k < IV_N; k++) if (whKey(bag[k].n, bag[k].dir) === whKey(bag[k - 1].n, bag[k - 1].dir) && whKey(bag[k].n, bag[k].dir) === whKey(bag[k - 2].n, bag[k - 2].dir)) {
    const j = bag.findIndex((c, m) => m > k && whKey(c.n, c.dir) !== whKey(bag[k].n, bag[k].dir)); if (j > 0) [bag[k], bag[j]] = [bag[j], bag[k]];
  }
  const list = []; let last = null;
  bag.forEach((c, k) => { const q = { ...whQuestion(c.n, c.dir, clef, last), main: k, pool: [...new Set([...lv.sizes, c.n])].sort((x, y) => x - y) }; last = q.a; list.push(q); });
  return list;
}
// Six choices at most: three neighbouring sizes around the answer (not always with it in the middle), each going up and going down
function whChoices(q) {
  const p = q.pool, at = p.indexOf(q.n);
  if (p.length <= 3) return p;
  const starts = [at - 2, at - 1, at].filter(s => s >= 0 && s + 3 <= p.length);
  const s = q.win ?? (q.win = pickOne(starts));
  return p.slice(s, s + 3);
}

/* ---------- playing ---------- */
function startWhich(L) {
  const s = ivState(), want = s.whClef || 'both', clef = want === 'both' ? (s.whLast === 't' ? 'b' : 't') : want;
  s.whLast = clef; save();
  iv = { game: 'which', level: L, phase: 'play', clef, list: makeWhich(L, clef), i: 0, first: [], extra: 0, missed: [], pos: 0, face: 1, leaves: 0 };
  whBegin();
}
function whBegin() {
  const q = iv.q = iv.list[iv.i];
  q.tries = 0; q.out = []; q.done = false; q.shown = false; q.helped = false; q.firstOk = null; iv.msg = null;
  render(); window.scrollTo?.({ top: 0 });
  ivHush(); clearTimeout(ivTimer);
  if (state.autoSpeak) say('Which interval is this?');
  ivTimer = setTimeout(() => iv?.game === 'which' && iv.phase === 'play' && whPlay(), state.autoSpeak ? 1700 : 450);
}
function whPlay(q = iv.q) {
  ivHush(); tone(midiOf(q.a), 0, .9); tone(midiOf(q.b), .9, 1.4);
  const glow = (k, at) => ivCalls.push(setTimeout(() => document.querySelectorAll(`.wh-staff .wh-n${k}`).forEach(e => e.classList.add('now')), at), setTimeout(() => document.querySelectorAll(`.wh-staff .wh-n${k}`).forEach(e => e.classList.remove('now')), at + 850));
  glow(0, 0); glow(1, 900);
}
function whGuess(v) {
  const q = iv?.q; if (!q || q.done || q.out.includes(v)) return;
  const [n, dir] = v.split(' ').map(Number);
  ivHush();
  if (n === q.n && dir === q.dir) {
    q.done = true; if (q.firstOk == null) { q.firstOk = true; if (q.main != null) { iv.leaves++; iv.newLeaf = true; } }
    iv.msg = { good: true, text: `Yes! ${prettySym(q.a)} ${q.dir > 0 ? 'up' : 'down'} to ${prettySym(q.b)} is ${whThe(q.n, q.dir)}: ${whLetters(q)}.` };
    grunt('happy', .1); whHop(q, 700);
    return;
  }
  q.tries++; q.out.push(v); if (q.firstOk == null) q.firstOk = false;
  const wrongWay = dir !== q.dir;
  if (q.tries >= 2) {
    q.done = true; q.shown = true;
    iv.msg = { text: `It’s ${whThe(q.n, q.dir)}. Count the letters from the first note: ${whLetters(q)}. Watch Note Beast count the steps!` };
    whHop(q, 500);
    return;
  }
  // hear the one he picked, from the same first note, and then the real one
  const mine = stepOf(q.a) + dir * n;
  iv.msg = { text: wrongWay
    ? `Look again: the second note is ${q.dir > 0 ? 'higher' : 'lower'} than the first, so it goes ${q.dir > 0 ? 'UP' : 'DOWN'}. ${whLabel(n, dir)} sounds like this… and this one sounds like this.`
    : `Not quite. Count every line and space, starting with the first note as 1. ${whLabel(n, dir)} sounds like this… and this one sounds like this.` };
  render();
  ivCalls.push(setTimeout(() => { if (iv?.q !== q) return; tone(midiOf(q.a), 0, .8); tone(whiteMidi(mine), .8, 1.1); document.getElementById(`wh-${v.replace(' ', '_')}`)?.classList.add('sounding'); }, 500),
    setTimeout(() => { document.getElementById(`wh-${v.replace(' ', '_')}`)?.classList.remove('sounding'); iv?.q === q && whPlay(q); }, 2900));
}
// On Next: save how it went (a helped answer counts as a miss), and bring a miss back
function whNext() {
  const q = iv?.q; if (!q?.done) return;
  const ok = q.firstOk && !q.helped, now = Date.now(), k = whKey(q.n, q.dir);
  if (q.main != null) {
    iv.first[q.main] = ok;
    const r = ivState().rec, e = r[`which-${k}`] = r[`which-${k}`] || [0, 0]; e[0]++; if (ok) e[1]++;
  }
  const g = whLog()[k] = whLog()[k] || { box: 0, due: 0 };
  if (!ok) { g.box = 0; g.due = now; if (!iv.missed.includes(k)) iv.missed.push(k); }
  else if (q.main != null && !iv.missed.includes(k)) { g.box = Math.min(g.box + 1, WH_GAP_DAYS.length - 1); g.due = now + WH_GAP_DAYS[g.box] * 864e5; }
  if (!ok && iv.extra < WH_MAX_EXTRA) {
    // missing it again starts the repeats over
    iv.list = iv.list.filter((x, j) => j <= iv.i || !(x.again && whKey(x.n, x.dir) === k));
    const base = { pool: q.pool, win: q.win, main: null, again: true };
    const later = d => ({ ...whQuestion(q.n, q.dir, iv.clef, q.a), ...base, win: undefined });
    const put = (at, x) => { iv.list.splice(Math.min(at, iv.list.length), 0, x); iv.extra++; };
    put(iv.i + 1, { n: q.n, dir: q.dir, a: q.a, b: q.b, ...base });
    if (iv.extra < WH_MAX_EXTRA) put(iv.i + 5, later());
    if (iv.extra < WH_MAX_EXTRA) put(iv.i + 9, later());
  }
  save();
  iv.i++;
  iv.hop = null;
  if (iv.i >= iv.list.length) { ivHush(); startStoneEnd(); return; }
  whBegin();
}

/* ---------- the temple steps (Katie, 2026-12-08) ----------
   A marble stairway going up to the right. When the answer is found, Note Beast hops up or down one step per letter, each step
   numbered from 1 on the step he starts on, with its letter, and each hop plays that letter's note. Then the interval itself plays. */
const WH_SW = 74, WH_SH = 15, WH_HOP = 430;
// the view centres on the middle of the jump, so every counted step shows, even for an octave
const whCam = i => [520 - (i + .5) * WH_SW, 158 + i * WH_SH];
const whMid = h => h ? (h.from + h.to) / 2 : (iv.camFrom ?? iv.pos);
function whHop(q, wait) {
  const from = iv.pos, to = from + q.dir * q.n;
  iv.hop = { from, to, q, fresh: true }; iv.pos = to; iv.face = q.dir;
  render();
  // one note per step, as he lands on it
  for (let k = 0; k <= q.n; k++) ivCalls.push(setTimeout(() => iv?.q === q && tone(whiteMidi(stepOf(q.a) + q.dir * k), 0, .45, .45), wait + k * WH_HOP));
  ivCalls.push(setTimeout(() => iv?.q === q && whPlay(q), wait + (q.n + 1) * WH_HOP + 500));
  iv.hopWait = wait;
}
function whSteps() {
  const h = iv.hop, lo = Math.min(iv.pos, h?.from ?? iv.pos) - 10, hi = Math.max(iv.pos, h?.from ?? iv.pos) + 10, [cx, cy] = whCam(whMid(h));
  let steps = '';
  for (let i = lo; i <= hi; i++) {
    const x = i * WH_SW, y = -i * WH_SH;
    steps += `<path d="M${x} ${y} H${x + WH_SW} V${y + 420} H${x} Z" fill="${i % 2 ? '#efe3c8' : '#f6ecd6'}"/><path d="M${x} ${y} H${x + WH_SW} V${y + 7} H${x} Z" fill="#fffaf0"/><path d="M${x} ${y} V${y + 420}" stroke="#cdbb92" stroke-width="2"/>`;
    if (((i % 7) + 7) % 7 === 3) steps += `<g transform="translate(${x + WH_SW / 2} ${y})">${'<path d="M-9 0 L-7 -60 H7 L9 0 Z" fill="#fbf3e0"/><path d="M-3 -4 V-56 M3 -4 V-56" stroke="#c9b48a" stroke-width="2"/><path d="M-13 -60 H13 V-68 H-13 Z" fill="#efe4cc"/><path d="M-10 -68 C-10 -76 10 -76 10 -68" fill="#f7d14a"/>'}</g>`;
  }
  // the counted steps: 1 on the step he starts from, and the letter of each
  const nums = h ? Array.from({ length: h.q.n + 1 }, (_, k) => { const i = h.from + h.q.dir * k, x = (i + .5) * WH_SW, y = -i * WH_SH;
    return `<g class="wh-num" style="animation-delay:${(iv.hopWait || 0) + k * WH_HOP}ms"><circle cx="${x - 13}" cy="${y + 20}" r="13" fill="#fff" stroke="${BEAST_INK}" stroke-width="2.500"/><text x="${x - 13}" y="${y + 26}" text-anchor="middle" class="wh-num-t">${k + 1}</text><text x="${x + 15}" y="${y + 27}" text-anchor="middle" class="wh-let">${letterOf(stepOf(h.q.a) + h.q.dir * k)}</text></g>`; }).join('') : '';
  const bx = (iv.pos + .5) * WH_SW, by = -iv.pos * WH_SH;
  return `<svg class="voyage wh-scene" viewBox="0 0 1000 244" role="img" aria-label="Note Beast on the marble steps of a temple">
    <defs><linearGradient id="whSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc0ee"/><stop offset="1" stop-color="#fdf3dc"/></linearGradient><clipPath id="whClip"><rect width="1000" height="244" rx="10"/></clipPath></defs>
    <g clip-path="url(#whClip)"><rect width="1000" height="244" fill="url(#whSky)"/><circle cx="330" cy="40" r="24" fill="#f7d14a" stroke="#d9a43a" stroke-width="3"/>${jcloud(170, 18, .9)}${jcloud(470, 10, .7)}${whLand()}
      <g id="wh-world" style="transform:translate(${cx}px,${cy}px)"><g stroke="${BEAST_INK}" stroke-width="2.500" stroke-linejoin="round">${steps}</g>${nums}
        <g id="wh-hopper" class="${!iv.q.done && iv.q.tries ? 'no-no' : ''}" style="transform:translate(${bx}px,${by}px)"><g transform="scale(${iv.face < 0 ? -1 : 1} 1)">${sideBeast(0, 0, .6)}</g></g></g>
      ${whWreath()}</g></svg>`;
}
// Behind the stairs: the hillside they climb, with the sea, olive trees, cypresses and a temple at the top (Katie: no stairs floating in the sky)
const whLand = () => `<g stroke="${BEAST_INK}" stroke-width="2.500" stroke-linejoin="round"><path d="M-10 132 H1010 V254 H-10 Z" fill="#5c9fd0" stroke="none"/>${[60, 200, 330].map((x, k) => `<path d="M${x} ${142 + k * 12} q10 -5 20 0" fill="none" stroke="#cfe6f5" stroke-width="2.500"/>`).join('')}<path d="M-10 232 V150 C80 128 160 132 240 146 C340 120 420 84 520 60 C640 34 760 30 880 40 C940 46 980 52 1010 56 V254 Z" fill="#a9c07a"/><path d="M-10 232 V178 C100 160 220 164 330 150 C440 136 560 120 700 118 C820 118 920 124 1010 132 V254 Z" fill="#94b268"/>${templePic(820, 46, .7)}${cypress(700, 60, 46)}${cypress(730, 58, 38)}${cypress(930, 50, 44)}${olive(140, 150, .7)}${olive(420, 128, .6)}${olive(600, 124, .55)}${sheep(250, 158, .6)}${sheep(290, 160, .55, true)}</g>`;
// The laurel wreath in the corner: a leaf for every question right on the first try; ten leaves finish it
function whWreath() {
  const n = Math.min(iv.leaves || 0, IV_N), fresh = iv.newLeaf;
  const slot = k => { const side = k % 2 ? 1 : -1, j = Math.floor(k / 2), t = 25 + j * 33, a = t * Math.PI / 180, x = side * Math.sin(a) * 36, y = Math.cos(a) * 36, r = side * (90 - t);  // two branches climbing up from the bottom
    return `<path class="${k === n - 1 && fresh ? 'wh-leaf-new' : ''}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r})" d="M0 -14 C8 -6 8 6 0 14 C-8 6 -8 -6 0 -14 Z" fill="${k < n ? (n >= IV_N ? '#e0b040' : '#5f9a45') : 'none'}" stroke="${k < n ? BEAST_INK : '#9aa59a'}" stroke-width="${k < n ? 2 : 1.5}" stroke-dasharray="${k < n ? '' : '3 3'}"/>`; };
  return `<g transform="translate(70 66)" class="${n >= IV_N ? 'wh-wreath-done' : ''}"><circle r="50" fill="#fff" fill-opacity=".55"/>${Array.from({ length: IV_N }, (_, k) => slot(k)).join('')}<text y="8" text-anchor="middle" class="wh-wreath-n">${n}</text></g>`;
}
// After the page is drawn: the hops, one step at a time, and the camera following him
function whAfter() {
  const h = iv.hop, el = document.getElementById('wh-hopper'), world = document.getElementById('wh-world');
  iv.newLeaf = false;
  if (!h?.fresh || !el?.animate) return;
  h.fresh = false;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const n = h.q.n, d = h.q.dir, wait = iv.hopWait || 0, total = wait + (n + 1) * WH_HOP, at = i => [(i + .5) * WH_SW, -i * WH_SH];
  const frames = [{ transform: `translate(${at(h.from).join('px,')}px)`, offset: 0 }, { transform: `translate(${at(h.from).join('px,')}px)`, offset: (wait + WH_HOP * .5) / total }];
  for (let k = 1; k <= n; k++) {
    const [x0, y0] = at(h.from + d * (k - 1)), [x1, y1] = at(h.from + d * k), t0 = (wait + WH_HOP * (k - .5)) / total, t1 = (wait + WH_HOP * (k + .5)) / total;
    frames.push({ transform: `translate(${(x0 + x1) / 2}px,${Math.min(y0, y1) - 30}px)`, offset: (t0 + t1) / 2 }, { transform: `translate(${x1}px,${y1}px)`, offset: t1 });
  }
  frames.push({ transform: `translate(${at(h.to).join('px,')}px)`, offset: 1 });
  el.animate(frames, { duration: total, easing: 'linear' });
  const [ax, ay] = whCam(iv.camFrom ?? h.from), [bx, by] = whCam(whMid(h)); iv.camFrom = whMid(h);
  world.animate([{ transform: `translate(${ax}px,${ay}px)` }, { transform: `translate(${ax}px,${ay}px)`, offset: wait / total }, { transform: `translate(${bx}px,${by}px)` }], { duration: total, easing: 'ease-in-out' });
}

/* ---------- the pictures ---------- */
const whArrow = dir => `<svg class="wh-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="${dir > 0 ? 'M12 20 V5 M5 11 L12 4 L19 11' : 'M12 4 V19 M5 13 L12 20 L19 13'}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function whStaff() {
  const q = iv.q, wide = innerWidth >= 640;
  return `<div class="staff-wrap wh-staff">${staffSvg({ clef: iv.clef, S: wide ? 22 : 18, width: wide ? 460 : 330, even: true,
    items: [q.a, q.b].map((p, k) => ({ p, d: 'w', cls: `wh-n${k}` })),
    extra: q.done ? ({ x, Y, S, yTop, staffH }) => [q.a, q.b].map((p, k) => `<text class="map-l" x="${x[k]}" y="${Math.max(yTop + staffH, Y(stepOf(p))) + S * 2.1}" text-anchor="middle" font-size="${S * 1.2}">${prettySym(p)}</text>`).join('') : undefined })}</div>`;
}
function whTicks() {
  const at = iv.list.slice(0, iv.i + 1).filter(x => x.main != null).length - 1;
  return `<div class="ticks">${Array.from({ length: IV_N }, (_, k) => `<span class="${iv.first[k] === true ? 'done' : iv.first[k] === false ? 'miss' : k === at && iv.q.main != null ? 'now' : ''}"></span>`).join('')}</div>`;
}
function renderWhich() {
  const q = iv.q, sizes = whChoices(q), mood = q.done ? (q.shown ? 'worried' : 'happy') : q.tries ? 'worried' : '';
  if (iv.beastKey !== `${iv.i}:${mood}`) { iv.beastKey = `${iv.i}:${mood}`; iv.beastLine = mood ? pick(BEAST_SAYS[mood]) : ''; iv.beastPop = true; } else iv.beastPop = false;
  const mark = v => `${q.out.includes(v) ? 'no' : ''} ${q.done && v === whKey(q.n, q.dir) ? 'ok' : ''}`;
  const card = (n, dir) => { const v = whKey(n, dir); return `<button id="wh-${v.replace(' ', '_')}" class="iv-card wh-card ${mark(v)}" data-act="wh-guess" data-v="${v}" ${q.done || q.out.includes(v) ? 'disabled' : ''}>${whArrow(dir)}<strong>${whLabel(n, dir)}</strong></button>`; };
  const helped = `<button class="helped-box ${q.helped ? 'on' : ''}" data-act="wh-helped" aria-pressed="${q.helped ? 'true' : 'false'}"><span class="hb-box">${q.helped ? '✓' : ''}</span>I Helped With This One</button>`;
  return `<header class="top"><h1>${IV_TITLE.which}</h1><div class="row-btns">${whTicks()}<button class="ghost" data-act="iv-menu">Stop</button></div></header>
    ${helped}
    ${whSteps()}
    <div class="prompt-row"><span class="prompt">${q.again ? '<b class="wh-again">Again!</b> ' : ''}Which interval is this?</span>${canSpeak ? `<button class="say" data-act="wh-say" aria-label="Read it aloud">${speakerIcon}</button>` : ''}</div>
    ${whStaff()}
    <div class="next-row"><button class="ghost iv-hear" data-act="wh-hear">${speakerIcon} ${q.done ? 'Hear it again' : 'Hear it'}</button>${q.done ? `<button class="start" data-act="wh-next">${iv.i + 1 >= iv.list.length ? 'Finish' : 'Next'}</button>` : ''}</div>
    <div class="iv-cards wh-cards n${sizes.length}">${[1, -1].map(dir => sizes.map(n => card(n, dir)).join('')).join('')}</div>
    <div class="feedback ${mood ? 'with-beast' : ''}"><div class="fb-text"><span class="${iv.msg?.good ? 'good' : 'try'}">${iv.msg ? esc(iv.msg.text) : ''}</span></div>${mood ? `<div class="beast ${mood} ${iv.beastPop ? 'pop' : ''}"><p class="beast-says">${esc(iv.beastLine)}</p>${beastSvg(mood)}</div>` : ''}</div>`;
}
const whMenuPic = () => `<svg class="voyage" viewBox="0 0 400 190"><rect width="400" height="190" rx="10" fill="#fff"/>${staffSvg({ clef: 't', S: 16, width: 250, even: true, items: [{ p: 'F4', d: 'w' }, { p: 'A4', d: 'w' }] }).replace('<svg', '<svg x="8" y="10" width="250" height="170"')}<g transform="translate(262 40) scale(.62)">${beastSvg('happy').replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')}</g></svg>`;
// After a round: the jumps that were tricky
function whNews() {
  if (!iv.missed.length) return 'You named every single jump!';
  const names = iv.missed.map(k => { const [n, d] = k.split(' ').map(Number); return `${d > 0 ? 'ascending' : 'descending'} ${IV_SIZE[n]}s`; });
  return `Still a little tricky: ${names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : names[0]}. They’ll come back next time!`;
}
function whParentLine() {
  const r = ivState().rec, keys = [1, 2, 3, 4, 5, 6, 7].flatMap(n => [1, -1].map(d => whKey(n, d))).filter(k => r[`which-${k}`]);
  return keys.map(k => { const [n, d] = k.split(' ').map(Number), e = r[`which-${k}`]; return `<li><span>${whLabel(n, d)}</span><span>${e[1]} of ${e[0]}</span></li>`; }).join('');
}

window.addEventListener('DOMContentLoaded', () => Object.assign(ACTIONS, {
  'wh-guess'(d) { whGuess(d.v); },
  'wh-hear'() { whPlay(); },
  'wh-next'() { whNext(); },
  'wh-say'() { say(ivSpoken(iv.msg?.text || 'Which interval is this?')); },
  'wh-helped'() { if (!iv?.q) return; iv.q.helped = !iv.q.helped; render(); },
  'wh-clef'(d) { ivState().whClef = d.v; save(); render(); },
}));
