/* A Little Note Beast Adventure: five Labors for Little Note Beast and Uncle Cretan Bull (Katie, 2026-12-27: Tom loves Little Note Beast;
   five adventures from ancient Greek country life, "pack them with incident to keep Tom interested").
   They live near Marathon, where the Cretan Bull settled after Herakles let him go (Apollodorus 2.5.7; Pausanias 1.27.9–10), so everything
   here is the farm country of Attica. Same rules as every Labor: bodies whole, everybody named, nobody hurt, and like the octopus at
   Poseidon's, the scares happen to Little Note Beast himself: a hint of trouble, a scare, a funny escape. */

/* ---------- Little Note Beast, a real minotaur calf ---------- */
// Katie, 2026-12-27: "obviously a little minotaur calf and not just a smaller model of adult Note Beast", but the first try was "a little too
// kawaii (e.g. giant dewy eyes)", so he is drawn like the grown-up Note Beast (same head, small plain eyes, spiky forelock, same browns)
// with a calf's parts: horn buds, floppy ears, a shorter muzzle, knobbly legs with pale socks, and a bronze bell on a red cord (Greek
// herds wore them). No blush, no shiny eyes, no pink nose. Feet at (0, 0), facing right, about 125 tall at s = 1.
// o.pose: 'walk', 'up' (arms high), 'reach' (one arm out), 'hug' (arms round something in front), 'cover' (hands on his head)
// o.mood: 'happy', 'scared', 'sleepy', 'oh'; o.hold is drawn at his front hand; o.feet colors his hooves and socks; o.extra goes on top
const CALF = { fur: '#96623f', dark: '#673f26', cream: '#e6c9a2', horn: '#f1e6c8', pink: '#d99a8a' };
function calf(x, y, s = 1, o = {}) {
  const C = CALF, sock = o.feet || C.cream, hoof = o.feet ? '#4a1f5a' : '#2a1a10', mood = o.mood || 'happy';
  const leg = (cls, hx, fill, kx = 5) => `<g class="${cls}">${elimb(`M${hx} -54 L${hx + kx} -29 L${hx} -8`, 10, fill)}<path d="M${hx + kx * .45} -17 L${hx} -8" stroke="${sock}" stroke-width="10"/><path d="M${hx - 7} -7 C${hx - 9} -3 ${hx - 9} 0 ${hx - 7} 1 H${hx + 10} C${hx + 11} -3 ${hx + 9} -7 ${hx + 6} -8 Z" fill="${hoof}"/><path d="M${hx + 3} -6 L${hx + 4} 1" stroke="#8a6a50" stroke-width="1.6"/></g>`;
  const HANDS = { walk: [27, -48], up: [66, -112], reach: [44, -68], hug: [40, -62], cover: [44, -80], hold: [36, -58] };
  const h = HANDS[o.pose] || HANDS.walk, armA = { walk: 'M8 -74 L16 -60 L27 -48', up: 'M8 -74 L46 -72 L66 -112', reach: 'M8 -74 L26 -66 L44 -68', hug: 'M8 -74 L22 -58 L40 -62', cover: 'M8 -74 L26 -60 L44 -80', hold: 'M8 -74 L20 -56 L36 -58' }[o.pose || 'walk'];
  const armB = { up: 'M-10 -76 L-34 -92 L-36 -120', cover: 'M-10 -76 L-34 -104 L-14 -130', hug: 'M-6 -74 L10 -54 L38 -50', hold: 'M-6 -74 L12 -50 L34 -48' }[o.pose] || 'M-10 -74 L-14 -60 L-6 -47';
  const hb = armB.match(/-?[\d.]+/g).slice(-2);
  // his face, in the same space as beastProfileHead (walk.js)
  const eye = mood === 'sleepy' ? '<path d="M335 89 Q342 94 350 88" fill="none" stroke-width="3.5"/>'
    : `<circle cx="342" cy="88" r="${mood === 'scared' || mood === 'oh' ? 8.5 : 7}" fill="#fff"/><circle cx="${mood === 'scared' ? 343 : 344.5}" cy="88" r="${mood === 'scared' ? 2.8 : 3.6}" fill="${BEAST_INK}" stroke="none"/>`;
  const brow = mood === 'scared' ? '<path d="M332 78 L346 72" stroke-width="3.5"/>' : mood === 'oh' ? '<path d="M333 74 Q342 67 351 73" fill="none" stroke-width="3.5"/>' : '<path d="M334 77 Q342 73 350 77" fill="none" stroke-width="3.5"/>';
  const mouth = mood === 'scared' ? '<path d="M354 120 q4 -5 8 0 t9 -1" fill="none" stroke-width="3"/>' : mood === 'oh' ? '<ellipse cx="364" cy="119" rx="4" ry="5" fill="#6a2430" stroke-width="2.4"/>' : `<path d="M353 117 Q362 ${mood === 'sleepy' ? 121 : 126} 373 118" fill="none" stroke-width="3"/>`;
  return jg(x, y, s, `<g class="calf-tail" transform="translate(0 -9)"><path d="M-19 -50 C-34 -54 -40 -70 -34 -84" fill="none" stroke-width="7"/><path d="M-19 -50 C-34 -54 -40 -70 -34 -84" fill="none" stroke="${C.fur}" stroke-width="3"/><path d="M-37 -80 C-46 -88 -44 -100 -34 -106 C-28 -98 -26 -88 -31 -80 Z" fill="${C.dark}"/></g>
    ${leg('calf-b', -8, C.dark, 3)}<g class="calf-armb" transform="translate(0 -9)">${elimb(armB, 9, C.dark)}<circle cx="${hb[0]}" cy="${hb[1]}" r="6" fill="${C.dark}"/></g>${leg('calf-a', 8, C.fur)}<g transform="translate(0 -9)">
    <g transform="scale(.9 1)"><path d="M-14 -82 C-26 -70 -28 -50 -18 -40 H20 C30 -50 28 -70 14 -82 Z" fill="${C.fur}"/>
    <path d="M-14 -80 C-26 -70 -28 -52 -21 -42 L-25 -27 C-8 -22 14 -22 29 -28 L23 -42 C29 -54 26 -70 17 -78 L4 -66 Z" fill="#e3d3ad"/><path d="M-14 -80 L4 -66 L17 -78" fill="none" stroke="#b8322a" stroke-width="3.500"/><path d="M-25 -30 C-8 -25 14 -25 28 -31" fill="none" stroke="#b8322a" stroke-width="4"/><path d="M-22 -43 C-8 -38 10 -38 24 -43" fill="none" stroke="#8a5a2b" stroke-width="5"/><path d="M-10 -36 l-1 8 M6 -36 l1 8" stroke="#c4b087" stroke-width="2"/>
    <path d="M-10 -84 C0 -76 14 -76 20 -82" fill="none" stroke-width="7"/><path d="M-10 -84 C0 -76 14 -76 20 -82" fill="none" stroke="#c8382e" stroke-width="4"/><g class="calf-bell"><path d="M4 -78 C4 -70 0 -66 0 -62 H14 C14 -66 11 -70 11 -78 Z" fill="#e0a83a" stroke-width="2.4"/><circle cx="7" cy="-60" r="2.4" fill="#8a5a1a" stroke-width="1.6"/></g></g>
    <g class="calf-head" ${o.tilt ? `transform="rotate(${o.tilt} 4 -84)"` : ''}>
      <g transform="translate(5 -82) scale(.76) translate(-324 -130)" stroke-width="3.4">
        <path d="M347 68 C347 56 352 50 357 54 C360 60 358 67 355 72 Z" fill="${C.horn}"/>
        <path d="M306 104 C298 80 316 62 336 64 C352 66 360 78 360 92 L367 96 C380 100 382 118 373 123 L358 126 C350 134 334 138 322 132 C312 128 306 118 306 104 Z" fill="${C.fur}"/>
        <path d="M358 94 C370 95 381 101 379 114 C377 124 367 127 355 126 C349 116 350 104 358 94 Z" fill="${C.cream}"/><ellipse cx="371" cy="106" rx="3" ry="2.5" fill="${BEAST_INK}" stroke="none"/>
        ${eye}${brow}${mouth}
        <path d="M330 68 C326 54 332 45 340 48 C345 54 344 63 342 69 Z" fill="${C.horn}"/>
        <path d="M309 75 L312 61 L319 68 L325 56 L330 67 L338 60 L337 74 Z" fill="${C.dark}"/>
        <g class="calf-ear"><path d="M320 84 C306 76 286 84 278 106 C290 116 308 110 321 96 Z" fill="${C.fur}"/><path d="M313 88 C302 84 291 92 286 104 C294 107 304 103 313 95 Z" fill="${C.pink}" stroke="none"/></g>
      </g>
      ${o.hat ? `<g transform="translate(17 -104) scale(.86) translate(-14 104)">${o.hat}</g>` : ''}
    </g>
    ${o.hold ? `<g transform="translate(${h.join(' ')})">${o.hold}</g>` : ''}<g class="calf-arma">${elimb(armA, 9, C.fur)}<circle cx="${h[0]}" cy="${h[1]}" r="6.500" fill="${C.fur}"/></g>${o.extra || ''}</g>`, `calf ${o.cls || ''}`);
}
// Uncle, facing right, so the two of them can walk together. o.feet: purple from the grape tub; o.over is drawn on him (in his own space, facing left)
const uncleRight = (x, y, s, o = {}) => `<g class="uncle-walk">${uncleBull(x, y, [-s, s], { bell: true, ...o })}${o.over ? jg(x, y, [-s, s], o.over) : ''}</g>`;
JOURNEYS.cretanbull.sub = 'A Little Note Beast Adventure';

/* ---------- shared by the five adventures ---------- */
const lnbTag = (x, y, t, light) => tag(x, y + 28, t, light);
// the two of them together: Uncle behind, Little Note Beast in front
const duo = (c = {}, u = {}, cx = 350) => `${uncleRight(165, GROUND, .74, { mood: 'kind', ...u })}${calf(cx, GROUND, .92, c)}`;
const bleat = (when = 0, f = 420) => { for (let k = 0; k < 7; k++) eTone(f + (k % 2) * 34, when + k * .07, .08, .13, 'sawtooth'); };
const buzzSnd = (when = 0) => { for (let k = 0; k < 10; k++) eTone(205 + (k % 3) * 18, when + k * .11, .13, .11, 'sawtooth'); };
const boing = (when = 0) => [0, .07, .14, .21].forEach((t, k) => eTone(240 + k * 130, when + t, .1, .2, 'sine'));
const crashSnd = (when = 0) => { const a = audioReady(); if (a) { noiseBurst(a.currentTime + when, .4, 2600, 700, .6, .6); [1900, 1400, 2300, 1650].forEach((f, k) => eTone(f, when + .1 + k * .09, .12, .12, 'triangle')); } };
const fireSnd = (when = 0) => { giantRoar(when); const a = audioReady(); if (a) noiseBurst(a.currentTime + when + .2, 1.1, 900, 200, .5, .8); };
const satyrAt = (x, s, o) => `<g transform="translate(0 ${GROUND - EGROUND})">${satyr(x, s, o)}</g>`;
const wasp = (x, y, s, k) => `<g class="gf-buzz" style="animation-delay:-${k * .11}s">${jg(x, y, s, '<path d="M2 -8 C-6 -28 14 -34 18 -20 C18 -14 10 -8 4 -8 Z M8 -8 C12 -26 32 -24 30 -12 C26 -6 14 -6 8 -8 Z" fill="#eaf4fb" fill-opacity=".9" stroke-width="2"/><path d="M-14 -4 C-6 -14 18 -12 26 0 C18 10 -6 10 -14 4 Z" fill="#f3c22a"/><path d="M0 -9 V9 M8 -10 V9 M16 -7 V7" stroke-width="4"/><path d="M26 0 l9 2" stroke-width="3"/><circle cx="-16" cy="0" r="7" fill="#f3c22a"/><circle cx="-18" cy="-2" r="2" fill="#2a1a10" stroke="none"/><path d="M-22 -8 L-14 -5" stroke-width="2.5"/>')}</g>`;
const waspSwarm = (x, y, w = 120, n = 8) => Array.from({ length: n }, (_, k) => wasp(x - w / 2 + (k * 47) % w, y - 30 + (k * 29) % 76, .62, k)).join('');
const speedLines = (x, y) => `<path d="M${x} ${y} h-60 M${x - 14} ${y + 26} h-76 M${x} ${y + 52} h-54" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`;
const lnbDust = (x, y = GROUND) => `<g class="lnb-dust">${[[0, 0, 11], [-22, -4, 15], [-46, 0, 10], [-34, -18, 9]].map(([a, b, r]) => `<circle cx="${x + a}" cy="${y - 6 + b}" r="${r}" fill="#efe3c4" stroke="#b8a47c" stroke-width="2.5"/>`).join('')}</g>`;
const hillsFar = (c = '#a9bf86', e = '#86a060') => `<path d="M-200 230 C40 130 260 120 480 200 C700 110 900 100 1140 190 C1400 100 1640 120 1900 210 V520 H-200 Z" fill="${c}" stroke="${e}" stroke-width="3"/>`;
const farmhouse = (x, y, s = 1) => jg(x, y, s, `<path d="M-90 0 V-86 H70 V0 Z" fill="#f0e2c4"/><path d="M70 0 V-62 H140 V0 Z" fill="#e6d4b0"/><path d="M-104 -84 L-10 -122 L84 -84 Z M62 -60 L106 -82 L152 -60 Z" fill="#c8693a"/><path d="M-84 -88 q9 -9 18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0" fill="none" stroke="#9a4a26" stroke-width="3"/><path d="M-26 0 V-46 H4 V0 Z" fill="#6b4a2a"/><path d="M-68 -62 h22 v18 h-22 Z M28 -62 h22 v18 h-22 Z M94 -44 h20 v16 h-20 Z" fill="#4a3a30"/>`);
const stoneWall = (x0, x1, y = GROUND) => Array.from({ length: Math.floor((x1 - x0) / 34) }, (_, k) => `<path d="M${x0 + k * 34} ${y + 2} v-14 q2 -6 10 -6 h14 q10 0 10 6 v14 Z M${x0 + 16 + k * 34} ${y - 18} v-9 q2 -6 9 -6 h12 q9 0 9 6 v9 Z" fill="${k % 2 ? '#b8ae9c' : '#a89e8c'}" stroke="${BEAST_INK}" stroke-width="2"/>`).join('');
// Build an adventure from its stages: o.stages = [[x, key, draw], ...], each lasting until the next, and o.home for the arrival
function lnbLabor(id, o) {
  const at = x => o.stages.filter(s => x >= s[0]).pop() || o.stages[0];
  JOURNEYS[id] = { sub: 'A Little Note Beast Adventure', mood: 'happy', sky: ['#86c8ee', '#fbf0d0'], step: () => footsteps(.25), ...o,
    travelerKey: p => p >= 1 && o.home ? 'home' : at(travelerX(p))[1],
    traveler: p => p >= 1 && o.home ? o.home() : at(travelerX(p))[2]() };
}

/* ========== The Runaway Cheese ========== */
// Goat and sheep cheese was made in mountain huts, set in baskets and pressed (Odyssey 9.219–249), and Attica's Mount Parnes was known for
// its bears (Pausanias 1.32.1).
const cheeseWheel = (x, y, r, cls = '', bite) => `<g class="${cls}"><g transform="translate(${x} ${y}) scale(${r / 60})" stroke="${BEAST_INK}" stroke-width="${180 / r}" stroke-linejoin="round" stroke-linecap="round"><path d="${bite ? 'M0 0 L52 -30 A60 60 0 1 1 20 -57 Z' : 'M-60 0 A60 60 0 1 0 60 0 A60 60 0 1 0 -60 0 Z'}" fill="#f3c65a"/><path d="M-46 0 A46 46 0 0 0 0 46 M46 0 A46 46 0 0 1 32 33 M-46 0 A46 46 0 0 1 -32 -33 M0 -46 A46 46 0 0 1 12 -44" fill="none" stroke="#d99a34" stroke-width="5"/>
  ${[[-22, -16, 9], [16, -20, 6], [24, 14, 10], [-10, 22, 7], [-32, 12, 5], [2, 0, 5]].filter(h => !bite || h[0] < 14).map(([a, b, q]) => `<ellipse cx="${a}" cy="${b}" rx="${q}" ry="${q * .8}" fill="#d99a34" stroke-width="2"/>`).join('')}<path d="M-52 -18 l10 4 M-30 -46 l6 9 M46 -30 l-8 6 M52 18 l-10 -3 M-40 42 l7 -8 M14 55 l-3 -10" stroke="#b87a24" stroke-width="3"/></g></g>`;
const cheeseSlice = '<path d="M-26 8 L18 -22 L26 6 L-22 22 Z" fill="#f7d67a"/><path d="M18 -22 L26 6" stroke="#b87a24" stroke-width="4"/><circle cx="4" cy="0" r="4" fill="#d99a34" stroke-width="1.5"/>';
// a brown bear, standing up, facing left, about 215 tall. mood 'roar', 'happy'; arms: 'up' (claws out), 'hug' (round something in front)
function bearFig(x, y, s, o = {}) {
  const c = '#8a5a34', d = '#6b4226', m = '#d9b184';
  const paw = (a, b, q) => `<g transform="translate(${a} ${b}) rotate(${q})"><path d="M-18 -10 C-20 -26 18 -26 18 -8 C18 12 -16 14 -18 -10 Z" fill="${d}"/><path d="M-14 -18 l-4 -11 M-5 -22 l-2 -12 M5 -22 l3 -12 M14 -18 l6 -10" stroke="#f3ecd9" stroke-width="4"/></g>`;
  const arm = (d1, a, b, q) => `${elimb(d1, 26, c)}${paw(a, b, q)}`;
  return jg(x, y, s, `<path d="M58 -40 q18 -4 16 12 q-10 8 -20 0 Z" fill="${d}"/>${o.sit ? `${elimb('M20 -34 L-30 -14 L-66 -12', 34, c)}<ellipse cx="-78" cy="-18" rx="12" ry="19" fill="${m}"/>` : `${elimb('M-22 -46 L-26 -14', 36, d)}${elimb('M28 -46 L28 -14', 36, c)}<path d="M-56 2 C-56 -14 -10 -16 -8 2 Z M-2 2 C-2 -14 46 -16 48 2 Z" fill="${d}"/>`}
    ${o.arms === 'hug' ? '' : arm(o.arms === 'up' ? 'M-30 -132 L-64 -150 L-74 -186' : 'M-30 -124 L-56 -98 L-70 -104', o.arms === 'up' ? -76 : -74, o.arms === 'up' ? -194 : -106, o.arms === 'up' ? -14 : -60)}
    <path d="M-44 -24 C-68 -84 -58 -140 -24 -160 C24 -172 62 -130 62 -66 C62 -30 50 -12 36 -8 H-30 Z" fill="${c}"/><path d="M-44 -34 C-58 -80 -52 -118 -32 -134 C-6 -116 0 -60 -14 -24 Z" fill="${m}" fill-opacity=".75" stroke="none"/>
    <path d="M-40 -204 C-50 -224 -26 -232 -20 -214 Z M10 -210 C10 -232 36 -226 28 -204 Z" fill="${d}"/><path d="M-46 -176 C-50 -212 -20 -220 2 -218 C30 -214 40 -186 26 -162 C10 -146 -28 -146 -42 -160 Z" fill="${c}"/>
    <path d="M-30 -186 C-56 -194 -82 -184 -80 -170 C-78 -158 -50 -152 -30 -160 Z" fill="${m}"/><ellipse cx="-76" cy="-180" rx="9" ry="7" fill="${BEAST_INK}"/>
    ${o.mood === 'roar' ? '<path d="M-72 -164 C-58 -170 -44 -168 -30 -164 C-32 -142 -60 -138 -68 -150 Z" fill="#8a1a2a"/><path d="M-66 -166 l4 9 l5 -10 M-46 -168 l4 9 l5 -8 M-60 -145 l4 -7 l5 6" fill="#fff" stroke-width="2"/><circle cx="-34" cy="-192" r="6" fill="#fff"/><circle cx="-36" cy="-192" r="3" fill="#2a1a10" stroke="none"/><path d="M-48 -206 L-24 -200" stroke-width="6"/>' : '<path d="M-72 -166 C-62 -156 -46 -156 -38 -166" fill="none" stroke-width="3.500"/><path d="M-42 -192 q8 -10 16 0" fill="none" stroke-width="4"/><ellipse cx="-22" cy="-174" rx="8" ry="5" fill="#e8907a" stroke="none"/>'}
    ${o.front || ''}${o.arms === 'hug' ? `${arm('M-20 -128 L-60 -104 L-96 -84', -100, -82, -70)}${arm('M24 -128 L4 -86 L-70 -62', -76, -60, -76)}` : arm(o.arms === 'up' ? 'M30 -128 L50 -156 L40 -196' : 'M26 -120 L10 -84 L-44 -84', o.arms === 'up' ? 40 : -50, o.arms === 'up' ? -204 : -84, o.arms === 'up' ? 6 : -70)}`, o.cls || '');
}
const mitato = (x, y) => jg(x, y, 1, `<path d="M-100 2 C-104 -90 -60 -140 0 -144 C60 -140 104 -90 100 2 Z" fill="#b3a893"/><path d="M-96 -30 H-34 M34 -30 H96 M-90 -62 H-30 M30 -62 H90 M-74 -96 H74 M-50 -122 H50 M-70 -30 V0 M66 -30 V0 M-60 -62 V-30 M56 -62 V-30 M-40 -96 V-62 M0 -96 V-82 M44 -96 V-62 M-20 -122 V-96 M24 -122 V-96" fill="none" stroke="#7a705e" stroke-width="3"/><path d="M-26 2 V-56 C-22 -80 22 -80 26 -56 V2 Z" fill="#3a2a20"/><path d="M-34 -60 H34 V-72 H-34 Z" fill="#8a5a2b"/>`);
const cheeseRack = (x, y) => jg(x, y, 1, `<path d="M-54 0 V-96 M54 0 V-96 M-60 -36 H60 M-60 -76 H60" stroke-width="9"/><path d="M-54 0 V-96 M54 0 V-96 M-60 -36 H60 M-60 -76 H60" stroke="#a87b4a" stroke-width="4"/>${[[-34, -41], [2, -41], [36, -41], [-30, -81], [8, -81], [40, -81]].map(([a, b], k) => `<path d="M${a - 16} ${b} v-14 q16 -7 32 0 v14 Z" fill="${k % 2 ? '#fbf1d4' : '#f3c65a'}"/>`).join('')}`);
const CH = -260, chOn = (x, dy = 0) => on(CH, x, dy), slope = body => `<g transform="rotate(4.6 350 ${GROUND})">${body}</g>`;
const rollingCheese = (x = 640, r = 50) => `<g class="lnb-bounce">${cheeseWheel(x, GROUND - r + 4, r, 'lnb-roll')}</g>${lnbDust(x - 60)}`;
const LAUNDRY = '<path d="M-196 -182 C-176 -196 -140 -198 -118 -186 C-104 -160 -100 -120 -108 -96 C-124 -104 -132 -90 -146 -98 C-160 -88 -172 -98 -186 -90 C-196 -120 -200 -160 -196 -182 Z" fill="#fbf6e6"/><path d="M-192 -112 C-170 -104 -130 -108 -106 -114" fill="none" stroke="#b8322a" stroke-width="6"/><path d="M-170 -188 C-172 -160 -170 -130 -174 -102 M-140 -192 C-138 -160 -140 -130 -136 -102" fill="none" stroke="#d8cdb0" stroke-width="3"/>';
lnbLabor('cheese', {
  intro: 'Little Note Beast and Uncle Cretan Bull are up in the mountains, helping a shepherd make cheese. They’ve made the biggest cheese in all of Greece. Don’t let go of it!',
  title: 'The Runaway Cheese', aria: 'Little Note Beast and his uncle chasing a giant wheel of cheese down a mountain, past goats, a village and a bear',
  sight: 'The village is in sight!', done: 'Little Note Beast caught the runaway cheese!', rise: CH,
  stages: [
    [0, 'walk', () => duo()],
    [720, 'chase', () => slope(`${duo({ pose: 'up', mood: 'oh', cls: 'calf-run' })}${rollingCheese()}`)],
    [1210, 'ontop', () => slope(`${uncleRight(165, GROUND, .74, { mood: 'kind' })}${cheeseWheel(400, GROUND - 48, 52, 'lnb-roll')}<g class="lnb-wobble">${calf(396, GROUND - 100, .84, { pose: 'up', mood: 'scared', cls: 'calf-run' })}</g>${lnbDust(330)}`)],
    [1460, 'wash', () => slope(`${duo({ pose: 'up', mood: 'oh', cls: 'calf-run' }, { over: LAUNDRY })}${rollingCheese()}`)],
    [1900, 'tired', () => slope(duo({ pose: 'walk', mood: 'happy' }, { over: LAUNDRY }))],
    [2120, 'eek', () => slope(duo({ pose: 'cover', mood: 'scared' }))],
    [2300, 'bear', () => slope(`${uncleRight(90, GROUND, .74, { mood: 'fierce', smoke: true })}<g class="squeezed">${bearFig(440, GROUND, .98, { mood: 'roar', arms: 'hug', front: `${cheeseWheel(-66, -28, 34, '', true)}${calf(-74, -42, .82, { pose: 'cover', mood: 'scared' })}` })}</g>${tag(440, GROUND + 28, 'A big brown bear')}`)],
    [2520, 'walk2', () => slope(duo({ pose: 'reach' }))],
    [2760, 'chase2', () => slope(`${duo({ pose: 'up', mood: 'oh', cls: 'calf-run' })}${rollingCheese(620, 44)}`)],
    [2990, 'caught', () => slope(`${uncleRight(480, GROUND, .74, { mood: 'kind' })}${cheeseWheel(618, 116, 42)}${calf(250, GROUND, .92, { pose: 'up' })}`)]],
  home: () => `${uncleRight(120, GROUND, .74, { mood: 'kind' })}${calf(310, GROUND, .92, { pose: 'up' })}`,
  beats: [
    [400, 'ch1', 'Milk, a big pot, a basket to press it in… it’s CHEESE!', () => bleat(.1)],
    [560, 'ch2', 'The biggest cheese in Greece! Careful. Don’t bump it…'],
    [720, 'hit1', 'Uh-oh. It’s rolling. It’s ROLLING! STOP THAT CHEESE!', () => boomSound(.1, 1.6, .7)],
    [960, 'ch4', 'BOING! Right through the middle of the goats! MAAAA!', () => { bleat(.1); bleat(.5, 520); bleat(.9, 380); boing(.2); }],
    [1210, 'ch5', 'Got it! Oh no… now he’s ON TOP of it! WHOOOA!', () => { grunt('sad', .1); boing(.4); }],
    [1460, 'ch6', 'It smashes through the washing. Uncle can’t see a thing!', () => whoosh(.1)],
    [1680, 'ch7', 'SPLASH! Straight through the stream!', () => { splash(.1); splash(.35); }],
    [1900, 'ch8', 'It stops outside a cave. Phew! …What’s that sniffing?', () => { const a = audioReady(); if (a) [0, .4, .8].forEach(t => noiseBurst(a.currentTime + .1 + t, .2, 900, 1500, .35, 2)); }],
    [2120, 'ch9', 'ROAAAR! A BEAR! A big, hungry BEAR!', () => giantRoar(.05)],
    [2300, 'ch10', 'She grabs the cheese… AND Little Note Beast!', () => grunt('sad', .1)],
    [2520, 'hit2', '“Would you like a slice?” Yes! She was only hungry.', () => chord([60, 64, 67], .1)],
    [2760, 'ch12', 'Oh no. It’s rolling AGAIN!', () => { boing(.1); boomSound(.3, 1.2, .5); }],
    [2990, 'hit3', 'Uncle jumps in front… and catches it on his HORNS!', () => { boing(.1); grunt('happy', .4); }]],
  far: () => hillsFar('#a9b8a0', '#7f927a'),
  world: () => { const t = (x, s) => tag(x, chOn(x, 28), s), g = (x, k, s = .8) => `<g class="goat-hop" style="transition-delay:${k * .12}s"><g class="goat-spin" style="animation-delay:-${k * .2}s">${goatPic(x, chOn(x), s, true)}</g></g>`;
    return `${groundSvg(CH, '#a8c07a', '#7f9a55')}${jcloud(200, 20)}${jcloud(900, 40, .9)}
      ${mitato(520, GROUND)}${drumShepherd(690, chOn(690), .9, { drum: 'back' })}${tag(690, chOn(690, 28), 'A shepherd')}${jg(400, GROUND, .62, '<path d="M-46 -12 L-20 -34 M46 -12 L20 -34 M0 0 V-24" stroke="#5b3922" stroke-width="8"/>')}${cauldron(400, GROUND - 8, .9)}
      <g class="ch-first"><g transform="rotate(5 830 ${chOn(830)})"><path d="M784 ${chOn(830)} L876 ${chOn(830)} L868 ${chOn(830) - 14} H792 Z" fill="#8a5a2b" stroke="${BEAST_INK}" stroke-width="3"/></g>${cheeseWheel(830, chOn(830) - 66, 54)}</g>${cheeseRack(950, chOn(950, 2))}
      ${foe(1, '', '', POW(840, chOn(840) - 110, 'WHOOPS!', '#ffd060'))}
      ${[[1190, 0], [1260, 1], [1330, 2], [1400, 3]].map(([x, k]) => g(x, k)).join('')}${t(1290, 'The goats')}
      ${pine(1080, chOn(1080), 130)}${pine(1500, chOn(1500), 120)}${rock(1580, chOn(1580), 1.4)}
      ${farmhouse(1660, chOn(1660, 4), .9)}<g class="ch-wash"><g transform="rotate(5 1800 ${chOn(1800)}) translate(0 ${chOn(1800) - GROUND})">${clothLine(1700, 220).replace(/#7a2a8a|#8a3a9a|#9a3a9a|#6a2a7a/g, '#fbf6e6')}</g></g>${dame(1880, chOn(1880), .88, { gown: '#7fa8c8', trim: '#f3ecd9', arms: ARMS.up, eyes: '' })}
      <path d="M1990 ${chOn(1990, -2)} C2020 ${chOn(2020, 18)} 2100 ${chOn(2100, 18)} 2140 ${chOn(2140, -2)} L2170 ${chOn(2170, 130)} H1960 Z" fill="#5aa8dc" stroke="#2f6f9a" stroke-width="3"/><g class="ch-splash">${splashUp(2040, chOn(2040))}${splashUp(2090, chOn(2090))}</g>
      ${pine(2230, chOn(2230), 140)}<g transform="translate(0 ${chOn(2560) - GROUND})">${diktiCave(2560).replace(/#9a8a7a/, '#8f8878')}</g>${pine(2790, chOn(2790), 130)}
      <g class="ch-stopped">${cheeseWheel(2380, chOn(2380) - 42, 44)}</g><g class="ch-bear">${bearFig(2540, chOn(2540), .98, { mood: 'roar', arms: 'up' })}</g>
      ${foe(2, '', `${bearFig(2860, chOn(2860), .9, { mood: 'happy', sit: true, front: `<g transform="translate(-54 -92)">${cheeseSlice}</g>` })}${t(2860, 'A happy bear')}`)}<g class="ch-half">${cheeseWheel(2730, chOn(2730) - 40, 42, '', true)}</g>
      ${olive(3080, chOn(3080), 1.1)}${sheep(3170, chOn(3170), 1)}${sheep(3230, chOn(3230), .9, true)}
      ${farmhouse(3480, GROUND + 260 + 2, 1)}${farmhouse(3900, GROUND + 260 + 2, 1)}${olive(3680, GROUND + 260, 1.1)}${foe(3, '', '', POW(3240, chOn(3240) - 170, 'BOING!', '#ffd060'))}`; },
  arrival: () => `${feastTable(700, GROUND, 190)}${cheeseWheel(700, GROUND - 92, 38, '', true)}${drumShepherd(560, GROUND, .86, {})}${greekFolk(840, GROUND, { s: 1.5, k: 2, arms: 'up', cls: 'athenian a2' })}${greekFolk(960, GROUND, { s: 1.5, k: 3, arms: 'up', cls: 'athenian a3' })}${goatPic(900, GROUND + 6, .7, true)}${petalsSvg()}${bubbleSvg('Cheese for everybody!', 740, 260)}`,
  arrive: () => { if (!hearing()) { cheerSnd(.1); bleat(1); } },
});

/* ========== Stomp the Grapes ========== */
// Grapes were trodden in vats by foot, and satyrs do the treading to a piper's tune on the Amasis Painter's amphora (Würzburg L 265).
const PURPLE = '#7a3a9a';
const vatBack = (x, y, s = 1) => jg(x, y, s, `<path d="M-92 -56 C-92 -74 92 -74 92 -56 C92 -40 -92 -40 -92 -56 Z" fill="#5a2a72"/>`);
const vatFront = (x, y, s = 1) => jg(x, y, s, `<path d="M-92 -56 C-88 -38 88 -38 92 -56 L82 2 C70 12 -70 12 -82 2 Z" fill="#a87b4a"/><path d="M-60 -44 L-54 6 M-28 -40 L-26 9 M4 -40 V9 M34 -41 L32 8 M64 -45 L58 5" stroke="#7a5232" stroke-width="3"/><path d="M-90 -40 C-60 -26 60 -26 90 -40 M-84 -10 C-60 2 60 2 84 -10" fill="none" stroke="#5b3922" stroke-width="7"/><path d="M-10 -8 h20 v9 h-20 Z" fill="#5b3922"/>`);
const grapeSplash = (x, y) => `<g class="gr-splash">${[[-60, -20], [-40, -46], [-14, -30], [16, -52], [40, -26], [62, -40]].map(([a, b], k) => `<path transform="translate(${x + a} ${y + b}) rotate(${a})" d="M0 8 C-8 2 -5 -5 0 -12 C5 -5 8 2 0 8 Z" fill="${k % 2 ? PURPLE : '#b06ad0'}" stroke="${BEAST_INK}" stroke-width="2"/>`).join('')}</g>`;
const grapeBunch = (x, y, s = 1) => jg(x, y, s, `${[[-12, -26], [0, -28], [12, -26], [-7, -16], [6, -16], [-1, -6]].map(([a, b], k) => `<circle cx="${a}" cy="${b}" r="8" fill="${k % 2 ? '#6a3a8a' : '#8a4aa0'}" stroke-width="2.4"/>`).join('')}<path d="M0 -34 C-12 -36 -16 -46 -12 -52 C-4 -50 0 -52 2 -58 C6 -50 14 -50 16 -46 C14 -38 8 -34 0 -34 Z" fill="#5f9a45" stroke-width="2.4"/>`);
const grapeBasket = (x, y, s = 1) => jg(x, y, s, `${[[-26, -36], [-6, -44], [16, -40], [32, -34]].map(([a, b]) => `<g transform="translate(${a} ${b + 16}) scale(.8)">${grapeBunch(0, 0)}</g>`).join('')}<path d="M-44 -34 H44 L34 0 H-34 Z" fill="#c99a5a"/><path d="M-42 -24 H42 M-38 -12 H38 M-24 -34 L-20 0 M0 -34 V0 M24 -34 L20 0" stroke="#8a5a2b" stroke-width="3"/>`);
const grSkins = (x0, x1) => Array.from({ length: Math.floor((x1 - x0) / 26) }, (_, k) => `<ellipse cx="${x0 + k * 26}" cy="${GROUND + 6 + (k * 7) % 14}" rx="11" ry="5" fill="${k % 2 ? '#8a4aa0' : '#6a3a8a'}" stroke="${BEAST_INK}" stroke-width="2"/>`).join('');
// upside down in a giant jar, legs kicking (the rest of him is inside)
const inJar = () => `<g class="lnb-wobble"><g transform="translate(400 ${GROUND - 92})"><g class="jar-kick">${jg(0, 0, .95, `<path d="M-28 -34 L-22 -52 C-6 -58 14 -58 30 -50 L28 -34 Z" fill="#e3d3ad"/><path d="M-22 -50 C-6 -57 14 -57 29 -49" fill="none" stroke="#b8322a" stroke-width="5"/>${elimb('M-8 -52 L-14 -76 L-22 -98', 11, CALF.fur)}${elimb('M12 -52 L22 -74 L18 -98', 11, CALF.fur)}<path d="M-19 -88 L-22 -98 M20 -86 L18 -98" stroke="${PURPLE}" stroke-width="10"/><path d="M-32 -98 H-12 L-14 -110 H-30 Z M8 -98 H28 L26 -110 H10 Z" fill="#2a1a10"/><path d="M-26 -42 C-46 -50 -50 -66 -42 -78" fill="none" stroke-width="7"/><path d="M-26 -42 C-46 -50 -50 -66 -42 -78" fill="none" stroke="${CALF.fur}" stroke-width="3"/><path d="M-44 -74 C-54 -82 -50 -94 -42 -98 C-36 -92 -36 -82 -40 -74 Z" fill="${CALF.dark}"/>`)}</g></g>${jg(400, GROUND, .88, pithos)}</g>`;
const jarShards = (x, y) => jg(x, y, 1, [[-70, 0, 20], [-34, 0, -10], [6, 0, 34], [44, 0, -24], [80, 0, 12]].map(([a, b, q], k) => `<path transform="translate(${a} ${b}) rotate(${q})" d="${k % 2 ? 'M-16 0 L-8 -26 L12 -20 L18 0 Z' : 'M-20 0 L-14 -16 L4 -30 L20 -8 L14 0 Z'}" fill="#c8693a"/><path transform="translate(${a} ${b}) rotate(${q})" d="M-10 -8 H10" stroke-width="3"/>`).join(''));
const sneakySatyr = (x, s, o) => satyrAt(x, s, o);
const juiceJar = (x, y, s = 1) => corPot(x, y, s);
const satyrJar = (x) => `${satyrAt(x, .84, { armUp: true })}${corPot(x + 40, GROUND - 74, .9)}`;
lnbLabor('grapes', {
  intro: 'It’s time to pick the grapes and squash them into juice, and the best way to do that is with your FEET! But who keeps stealing the juice?',
  title: 'Stomp the Grapes', aria: 'Little Note Beast treading grapes with his uncle, and chasing the satyrs who steal the juice',
  sight: 'I can hear the harvest party!', done: 'Little Note Beast stomped the grapes!',
  stages: [
    [0, 'walk', () => duo()],
    [600, 'stomp', () => `${uncleRight(110, GROUND, .74, { mood: 'kind' })}${vatBack(380, GROUND)}<g class="lnb-stomp">${calf(380, GROUND - 34, .92, { pose: 'up', feet: PURPLE })}</g>${vatFront(380, GROUND)}${grapeSplash(380, GROUND - 60)}`],
    [820, 'purple', () => duo({ feet: PURPLE }, { feet: PURPLE })],
    [1190, 'gasp', () => duo({ feet: PURPLE, mood: 'oh', pose: 'reach' }, { feet: PURPLE })],
    [1360, 'run', () => `${duo({ feet: PURPLE, mood: 'happy', pose: 'reach', cls: 'calf-run' }, { feet: PURPLE })}${lnbDust(310)}`],
    [1560, 'slip', () => `${uncleRight(110, GROUND, .74, { mood: 'kind', feet: PURPLE })}<g class="lnb-slide"><g transform="rotate(-62 370 ${GROUND - 20})">${calf(370, GROUND, .92, { feet: PURPLE, pose: 'up', mood: 'scared' })}</g></g>${speedLines(262, 190)}`],
    [1740, 'jar', () => `${uncleRight(140, GROUND, .74, { mood: 'kind', feet: PURPLE })}${inJar()}`],
    [1960, 'free', () => duo({ feet: PURPLE, pose: 'up' }, { feet: PURPLE })],
    [2140, 'wasps', () => `${duo({ feet: PURPLE, pose: 'cover', mood: 'scared', cls: 'calf-run' }, { feet: PURPLE })}${waspSwarm(330, 116, 260, 11)}${lnbDust(310)}`],
    [2360, 'pool', () => `${uncleRight(110, GROUND, .74, { mood: 'kind', feet: PURPLE })}${calf(360, GROUND + 26, .92, { pose: 'up', mood: 'oh' })}<path d="M236 262 q14 -10 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 C490 274 480 288 452 292 H262 C236 288 224 274 236 262 Z" fill="#6ab8e8" stroke="none"/><path d="M236 262 q14 -10 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0" fill="none" stroke="#2f6f9a" stroke-width="3"/>${splashUp(300, 256)}${splashUp(420, 256)}`],
    [2560, 'stern', () => `${calf(150, GROUND, .92, { pose: 'reach' })}${uncleRight(360, GROUND, .74, { mood: 'fierce', smoke: true })}`],
    [2860, 'pals', () => duo({ pose: 'up' })]],
  home: () => `${uncleRight(120, GROUND, .74, { mood: 'kind' })}${calf(310, GROUND, .92, { pose: 'up', feet: PURPLE })}`,
  beats: [
    [400, 'gr1', 'Pick the grapes! One for the basket, one for me…', () => pop(.1)],
    [600, 'gr2', 'Into the tub! SQUISH! SQUASH! SQUELCH!', () => [0, .3, .6, .9].forEach(t => blub(.1 + t))],
    [820, 'gr3', 'Uncle has a go too. Now he has four PURPLE feet!', () => grunt('happy', .1)],
    [1010, 'gr4', 'That’s funny. That bush has horns… and it’s slurping.', () => { blub(.1); blub(.5); blub(.9); }],
    [1190, 'hit1', 'SATYRS! They’re stealing all the juice!', () => panTune(.1)],
    [1360, 'gr6', 'They grab the jar and run away! AFTER THEM!', () => hooves(.1, 8)],
    [1560, 'gr7', 'WHOOPS! Slippery grape skins! WHEEEEEEE…', () => { whoosh(.05); [0, .1, .2, .3, .4, .5].forEach((t, k) => eTone(900 - k * 90, .1 + t, .12, .12, 'sine')); }],
    [1740, 'gr8', '…BONK! Head first into a giant jar! “It’s dark in here!”', () => { boomSound(.05, .4, .9); boing(.3); }],
    [1960, 'hit2', 'Uncle gives it a little tap. CRASH! Out he pops!', () => crashSnd(.1)],
    [2140, 'gr10', 'Bzzzz! WASPS! They love sticky little calves. RUN!', () => buzzSnd(.1)],
    [2360, 'gr11', 'SPLOOSH! Into the spring! Bye-bye, wasps.', () => { splash(.1); splash(.3); }],
    [2560, 'gr12', 'There are the thieves! Uncle has a word with them.', () => fireSnd(.1)],
    [2720, 'hit3', '“S-s-sorry!” They give the juice back. Very politely.', () => [0, .15, .3].forEach((t, k) => eTone(620 - k * 60, .1 + t, .14, .14, 'triangle'))],
    [2900, 'gr14', '“We’ll help you stomp, if there’s MUSIC!” It’s a deal!', () => panTune(.1)]],
  far: () => hillsFar('#b9c08a', '#929a5c'),
  world: () => `${groundSvg(0, '#c4b878', '#96894e')}${jcloud(300, 24)}${jcloud(1500, 30, .9)}${jcloud(2600, 20)}
    ${farmhouse(80, GROUND + 2, .9)}${vines(560, GROUND)}${vines(780, GROUND)}${worker(660, GROUND, .88, { tunic: '#b8c87a', arms: ARMS.up })}${lnbTag(660, GROUND, 'A grape picker')}${grapeBasket(470, GROUND + 6, .9)}${grapeBasket(880, GROUND + 6, .9)}
    ${vines(1010, GROUND)}${corPot(1130, GROUND, 1.2)}${foe(1, `<g class="gr-bush">${bushPic(1300, GROUND, 1.15, true)}</g><path d="M1290 176 C1240 130 1180 130 1136 190" fill="none" stroke="${BEAST_INK}" stroke-width="7"/><path d="M1290 176 C1240 130 1180 130 1136 190" fill="none" stroke="#d9b86a" stroke-width="3.500"/>`,
      `${bushPic(1300, GROUND, 1.15, false)}<g class="gr-run">${satyrAt(1360, .84, { armUp: true })}${satyrJar(1480)}</g>${lnbTag(1420, GROUND, 'Satyrs')}`, POW(1230, 100, 'SLUUURP!', '#d9a8f0'))}
    ${grSkins(1620, 1960)}${grapeBasket(1600, GROUND + 6, 1)}${vines(1700, GROUND)}${foe(2, '', jarShards(2010, GROUND + 8), POW(2010, 110, 'CRASH!', '#ffb060'))}${jg(2130, GROUND, .8, pithos)}${jg(2230, GROUND, .8, pithos)}
    <path d="M2150 ${GROUND + 6} C2230 ${GROUND - 1} 2550 ${GROUND - 1} 2630 ${GROUND + 6} C2670 ${GROUND + 14} 2660 ${GROUND + 36} 2600 ${GROUND + 40} C2480 ${GROUND + 46} 2300 ${GROUND + 46} 2180 ${GROUND + 40} C2120 ${GROUND + 36} 2110 ${GROUND + 14} 2150 ${GROUND + 6} Z" fill="#6ab8e8" stroke="#2f6f9a" stroke-width="3"/>${lnbTag(2500, GROUND, 'The spring', true)}${olive(2660, GROUND, 1.2)}
    ${foe(3, `${bushPic(2990, GROUND, 1.1, false)}${satyrAt(2960, .84, {})}${satyrJar(3070)}`, `${satyrAt(2960, .84, { armUp: true })}${satyrAt(3070, .84, { armUp: true })}`)}<g class="gr-back">${corPot(2870, GROUND, 1.2)}</g>${lnbTag(3015, GROUND, 'The juice thieves')}
    ${vines(3270, GROUND)}${vines(3480, GROUND)}${vines(3900, GROUND)}${farmhouse(4200, GROUND, 1)}`,
  arrival: () => `${vatBack(690, GROUND, 1.25)}<g class="lnb-stomp">${satyrAt(650, .8, { armUp: true })}</g><g class="lnb-stomp late">${satyrAt(735, .8, { armUp: true, cup: true })}</g>${vatFront(690, GROUND, 1.25)}${grapeSplash(690, GROUND - 80)}${dionysus(890, GROUND, .98)}${tag(872, GROUND + 26, 'Dionysus, god of grapes')}${tag(690, GROUND + 26, 'The satyrs')}${grapeBasket(975, GROUND + 4, .7)}
    ${noteFloat(590, 90, 0)}${noteFloat(800, 80, 1)}${petalsSvg(['#8a4aa0', '#b06ad0', '#5f9a45', '#f3c94a'])}${bubbleSvg('The best grape juice ever!', 760, 300)}`,
  arrive: () => { if (!hearing()) { panTune(.2); cheerSnd(1.2); } },
});

/* ========== The Olive Thief ========== */
// Olives were shaken and beaten down with poles, as on the Antimenes Painter's amphora (British Museum B226), and pressed under a long
// beam. Griffins were said to nest in the far north (Herodotus 4.13), so this chick is a very long way from home.
const oliveBit = (x, y, k, c = k % 3 ? '#5a6a2a' : '#4a2a4a') => `<ellipse cx="${x}" cy="${y}" rx="8" ry="6" fill="${c}" stroke="${BEAST_INK}" stroke-width="2.2"/><path d="M${x - 3} ${y - 2} q2 -2 4 -1" stroke="#cfdc9a" stroke-width="1.8" fill="none"/>`;
const olivePelt = () => Array.from({ length: 9 }, (_, k) => `<g class="ol-shot" style="animation-delay:-${k * .17}s"><g transform="translate(${360 + (k * 31) % 90} ${120 + (k * 23) % 90}) scale(1.25)">${oliveBit(0, 0, k)}<path d="M14 -7 l20 -10 M14 1 l24 -8" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g></g>`).join('');
const helmetBasket = `<g class="ol-basket"><path d="M-22 -98 C-26 -140 -10 -150 12 -150 C36 -150 46 -136 44 -100 Z" fill="#c99a5a"/><path d="M-22 -104 H44 M-23 -118 H44 M-18 -134 H40 M-10 -146 L-14 -99 M12 -150 V-99 M32 -146 L36 -99" fill="none" stroke="#8a5a2b" stroke-width="3"/><path d="M-26 -100 H48" stroke="#8a5a2b" stroke-width="7"/></g>`;
// the oldest olive tree: a vast twisted trunk with a dark hollow, as very old olives in Attica have
const oldOlive = (x, y, eyes) => jg(x, y, 1, `<path d="M-74 4 C-60 -14 -66 -40 -56 -64 C-66 -96 -92 -108 -112 -132 L-96 -142 C-72 -126 -56 -118 -40 -124 C-44 -146 -40 -162 -30 -178 L-14 -174 C-20 -154 -14 -138 0 -126 C16 -138 22 -154 20 -176 L36 -178 C42 -156 40 -138 38 -122 C58 -118 78 -130 98 -146 L110 -134 C92 -108 68 -94 58 -66 C66 -40 58 -14 78 4 Z" fill="#9a8a74"/>
  <path d="M-50 -10 C-40 -40 -54 -70 -36 -100 M48 -8 C38 -36 52 -66 34 -98 M-20 -112 C-10 -104 8 -104 18 -112 M60 -4 C52 -20 54 -34 52 -44" fill="none" stroke="#6f614e" stroke-width="4"/><path d="M-28 2 C-34 -40 -24 -84 2 -84 C28 -84 34 -40 26 2 Z" fill="#241c16"/>${eyes ? `<ellipse cx="-9" cy="-50" rx="8" ry="9" fill="#f7d14a"/><ellipse cx="11" cy="-50" rx="8" ry="9" fill="#f7d14a"/><circle cx="-9" cy="-50" r="3.500" fill="#2a1a10"/><circle cx="11" cy="-50" r="3.500" fill="#2a1a10"/>` : ''}
  ${[[-110, -150, 1.1], [-34, -196, 1.3], [44, -196, 1.25], [112, -152, 1.1]].map(([a, b, s]) => `<path transform="translate(${a} ${b}) scale(${s})" d="M-52 18 C-66 0 -50 -24 -30 -22 C-22 -42 10 -44 20 -26 C42 -32 60 -8 46 12 C40 30 14 30 4 22 C-10 34 -40 34 -52 18 Z" fill="#8fa86a"/><path transform="translate(${a} ${b}) scale(${s})" d="M-34 4 l10 -8 M-10 -10 l10 -8 M12 4 l10 -8 M-14 14 l10 -8 M28 -10 l8 -6" stroke="#5f7a45" stroke-width="3"/>${[[-20, 20], [6, 14], [30, 16]].map(([c, d], k) => oliveBit(a + c * s, b + d * s, k)).join('')}`).join('')}`);
// a griffin chick: a fluffy eagle's front, a lion cub's back, and a beak too big for it. Facing left, about 70 tall
const griffinChick = (x, y, s, sad) => jg(x, y, s, `<path d="M34 -16 C54 -18 58 -36 50 -46" fill="none" stroke-width="8"/><path d="M34 -16 C54 -18 58 -36 50 -46" fill="none" stroke="#d99a4a" stroke-width="4"/><circle cx="49" cy="-49" r="7" fill="#8a5a2a"/>
  <path d="M-12 -30 C10 -44 42 -36 40 -12 C38 0 28 2 16 2 H-6 Z" fill="#d99a4a"/><path d="M14 2 C14 -8 34 -8 34 2 Z" fill="#ecc184"/><path d="M-14 -2 v6 M-4 -2 v6" stroke-width="9"/><path d="M-14 -2 v6 M-4 -2 v6" stroke="#f0b030" stroke-width="4"/><path d="M-24 5 h12 M-10 5 h12" stroke="#f0b030" stroke-width="4"/>
  <path d="M-26 -22 C-30 -46 -14 -54 2 -50 C18 -46 20 -20 10 -6 C-2 4 -24 0 -26 -22 Z" fill="#f3e4bc"/><path d="M-18 -22 l5 5 l5 -5 l5 5 M-14 -10 l5 5 l5 -5" fill="none" stroke="#d9b870" stroke-width="2.4"/><path d="M4 -42 C24 -58 42 -52 46 -40 C36 -40 36 -34 28 -32 C22 -24 10 -26 4 -34 Z" fill="#e0a84a"/>
  <path d="M-36 -62 C-40 -84 -16 -94 0 -86 C16 -78 16 -54 2 -46 C-12 -40 -32 -44 -36 -62 Z" fill="#fbf0d0"/><path d="M-10 -88 L-8 -104 L0 -90 M2 -86 L12 -98 L10 -80" fill="#e0a84a"/><path d="M-34 -70 C-50 -70 -56 -60 -52 -46 C-44 -52 -36 -52 -28 -54 Z" fill="#f3b83a"/>
  <ellipse cx="-16" cy="-69" rx="8.500" ry="9.500" fill="#fff"/><circle cx="-18" cy="-68" r="5.500" fill="${BEAST_INK}" stroke="none"/><circle cx="-20" cy="-71" r="2" fill="#fff" stroke="none"/>${sad ? '<path d="M-26 -84 L-10 -80" stroke-width="3"/><path d="M-24 -56 q-4 8 0 12 q4 -4 0 -12" fill="#7ac0ea" stroke-width="1.6"/>' : '<path d="M-24 -84 q8 -6 14 -2" fill="none" stroke-width="2.6"/>'}`, 'bob-slow');
const boarRide = () => `<g class="lnb-wobble"><g transform="translate(700 0) scale(-1 1)">${jg(340, GROUND, 1.05, boarBody())}</g><g transform="translate(700 0) scale(-1 1)">${calf(330, GROUND - 66, .84, { pose: 'cover', mood: 'scared' })}</g></g>${speedLines(250, 170)}${lnbDust(262)}`;
const oilRiver = (x0, x1) => `<path d="M${x0} ${GROUND + 6} ${Array.from({ length: Math.floor((x1 - x0) / 60) }, (_, k) => `q30 ${k % 2 ? 9 : -7} 60 0`).join(' ')} C${x1 + 40} ${GROUND + 10} ${x1 + 34} ${GROUND + 34} ${x1 - 20} ${GROUND + 34} C${x1 - 120} ${GROUND + 44} ${x0 + 160} ${GROUND + 28} ${x0 + 40} ${GROUND + 36} C${x0 - 30} ${GROUND + 34} ${x0 - 34} ${GROUND + 10} ${x0} ${GROUND + 6} Z" fill="#d9b83a" stroke="#a8862a" stroke-width="3"/><path d="M${x0 + 30} ${GROUND + 18} h70 M${x0 + 180} ${GROUND + 24} h90 M${x0 + 340} ${GROUND + 16} h60" stroke="#f7e48a" stroke-width="4" stroke-linecap="round"/>`;
// the beam press: a long wooden beam bearing down on a stack of baskets, oil running from the stone bed into a jar
const beamPress = (x, going) => jg(x, GROUND, 1, `<path d="M-150 0 V-140 H-122 V0 Z" fill="#a89e8c"/><path d="M-150 -30 h28 M-150 -64 h28 M-150 -98 h28" stroke="#7a705e" stroke-width="3"/><path d="M-70 0 V-26 H40 V0 Z" fill="#cfc4ae"/><path d="M-76 -26 H50 L60 -18 L50 -14 H-76 Z" fill="#b8ac94"/>${[0, 1, 2].map(k => `<path d="M-56 ${-28 - k * (going ? 11 : 17)} v${going ? -9 : -15} h84 v${going ? 9 : 15} Z" fill="${k % 2 ? '#c99a5a' : '#b08040'}"/>`).join('')}
  <g transform="rotate(${going ? 9 : -5} -136 -100)"><path d="M-140 -108 H190 V-88 H-140 Z" fill="#8a5a2b"/><path d="M-120 -98 H176" stroke="#6b4022" stroke-width="3"/><path d="M160 -88 V-76" stroke-width="5"/><path d="M140 -78 H182 L188 -46 H134 Z" fill="#a39a8a"/></g>${going ? '<path d="M56 -18 C72 -16 74 -8 74 0" fill="none" stroke="#e0c03a" stroke-width="8"/>' : ''}<g transform="translate(74 6) scale(.42)">${pithos}</g>`);
lnbLabor('olives', {
  intro: 'The olives are ripe! Little Note Beast and Uncle are going to shake them down and press them into golden oil. But one tree is throwing its olives BACK…',
  title: 'The Olive Thief', aria: 'Little Note Beast picking olives, riding a boar by accident, and finding a lost griffin chick in an old olive tree',
  sight: 'The big oil jars are in sight!', done: 'Little Note Beast found the olive thief!', sky: ['#7cc0ea', '#fdf0cc'],
  stages: [
    [0, 'walk', () => duo()],
    [760, 'pelt', () => `${duo({ pose: 'cover', mood: 'scared' }, { mood: 'fierce' })}${olivePelt()}`],
    [960, 'basket', () => duo({ pose: 'reach', mood: 'oh', hat: helmetBasket })],
    [1190, 'boar', () => `${uncleRight(60, GROUND, .74, { mood: 'fierce' })}${boarRide()}`],
    [1450, 'fly', () => `${uncleRight(110, GROUND, .74, { mood: 'kind' })}<g class="lnb-fly"><g class="gf-spin">${calf(400, 190, .84, { pose: 'up', mood: 'scared' })}</g></g>`],
    [1620, 'dark', () => duo({ pose: 'cover', mood: 'scared' })],
    [1860, 'chick', () => duo({ pose: 'reach', mood: 'happy' })],
    [2240, 'claws', () => `${uncleRight(130, GROUND, .74, { mood: 'fierce', smoke: true })}<g class="ride-bob"><g transform="translate(0 -6)">${calf(396, GROUND - 2, .66, { pose: 'up', mood: 'scared' })}${griffinSvg(350, 166, .54)}</g></g>${tag(560, 210, 'The mother griffin')}`],
    [2480, 'hug', () => duo({ pose: 'up', mood: 'happy' })],
    [2820, 'slide', () => `${uncleRight(110, GROUND, .74, { mood: 'kind' })}<g class="lnb-slide"><g transform="rotate(-62 370 ${GROUND - 20})">${calf(370, GROUND, .92, { pose: 'up', mood: 'oh' })}</g></g>${speedLines(262, 190)}`],
    [3060, 'walk2', () => duo({ pose: 'walk' })]],
  home: () => `${uncleRight(110, GROUND, .74, { mood: 'kind' })}${calf(300, GROUND, .92, { pose: 'up' })}`,
  beats: [
    [400, 'ol1', 'Shake the tree! Down come the olives! Plip, plop, plip!', () => [0, .15, .3, .45, .6].forEach(t => pop(.1 + t))],
    [590, 'ol2', 'THWACK! Ow! Who threw that olive?', () => pop(.1)],
    [760, 'ol3', 'THWACK! THWACK! THWACK! It’s raining olives! TAKE COVER!', () => { for (let k = 0; k < 8; k++) pop(.1 + k * .13); }],
    [960, 'hit1', 'Ha! A basket makes a good helmet! …But now he can’t see.', () => boing(.1)],
    [1190, 'ol5', 'BUMP! That’s not a tree. That’s a BOAR! WAAAAH!', () => { grunt('sad', .05); hooves(.3, 10); }],
    [1450, 'ol6', 'The boar stops. Little Note Beast DOESN’T. Wheeeeee!', () => { whoosh(.05); [0, .1, .2, .3, .4].forEach((t, k) => eTone(500 + k * 120, .1 + t, .12, .12, 'sine')); }],
    [1620, 'ol7', 'PLOP! Right beside the oldest tree of all. It has… EYES.', () => { boomSound(.05, .4); eTone(110, .6, .9, .2, 'sine'); }],
    [1860, 'hit2', 'The olive thief! It’s a baby GRIFFIN! It’s lost and hungry.', () => [0, .18, .36].forEach(t => eTone(1500, .1 + t, .1, .12, 'sine'))],
    [2060, 'ol9', 'SCREEEECH! Uh-oh. Here comes its MOTHER.', () => [0, .4].forEach(t => { eTone(1300, .1 + t, .3, .16, 'sawtooth'); eTone(1100, .25 + t, .25, .14, 'sawtooth'); })],
    [2240, 'ol10', 'She snatches up Little Note Beast! UP, UP, UP!', () => { whoosh(.05); whoosh(.5); grunt('sad', .3); }],
    [2480, 'hit3', '“Cheep! He’s my FRIEND!” So she puts him down. Gently.', () => [0, .18, .36].forEach((t, k) => eTone(1200 + k * 200, .1 + t, .12, .12, 'sine'))],
    [2640, 'ol12', 'Griffins are VERY strong. She pulls the press down. CREEEAK!', () => { const a = audioReady(); if (a) noiseBurst(a.currentTime + .1, 1.2, 300, 900, .4, 4); }],
    [2820, 'ol13', 'SO much golden oil! Whoops… slippery! WHEEEE!', () => { whoosh(.05); blub(.3); }],
    [3060, 'ol14', 'Now to fill up all the big jars.']],
  far: () => hillsFar('#b0bf8a', '#8a9a60'),
  world: () => `${groundSvg(0, '#d0c086', '#a3935a')}${jcloud(260, 24)}${jcloud(1500, 34, .9)}${jcloud(2700, 20)}
    ${farmhouse(60, GROUND + 2, .9)}${ladderPicker(470)}${olivePic(590, GROUND, 1.5)}<g class="ol-drops">${Array.from({ length: 12 }, (_, k) => `<g class="ol-drop" style="animation-delay:-${k * .13}s">${oliveBit(510 + (k * 41) % 160, 170 + (k * 17) % 40, k)}</g>`).join('')}</g>${Array.from({ length: 14 }, (_, k) => oliveBit(480 + k * 17, GROUND + 6 + (k * 7) % 14, k)).join('')}${lnbTag(480, GROUND + 6, 'Picking olives')}
    ${olivePic(860, GROUND, 1.5)}${olivePic(1130, GROUND, 1.5)}
    <g class="ol-boar">${jg(1300, GROUND, 1.05, boarBody())}${zzz(1230, 160)}${lnbTag(1310, GROUND, 'A sleeping boar')}</g>
    <g class="ol-boarstop">${jg(1640, GROUND, [-1.05, 1.05], boarBody())}</g>${olivePic(1440, GROUND, 1.4)}
    <g class="ol-hollow">${oldOlive(1960, GROUND, true)}</g><g class="ol-hollow2">${oldOlive(1960, GROUND, false)}</g>${lnbTag(1960, GROUND, 'The oldest olive tree')}
    <g class="ol-chick">${griffinChick(2085, GROUND, 1, true)}</g><g class="ol-mum"><g transform="translate(4880 0) scale(-1 1)">${griffinSvg(2440, 196, .62)}</g></g>
    <g class="ol-oil">${oilRiver(2800, 3620)}</g><g class="ol-fam"><g transform="translate(5560 0) scale(-1 1)">${griffinSvg(2700, GROUND, .8)}</g>${griffinChick(2690, GROUND, 1)}${lnbTag(2800, GROUND, 'The griffins')}</g>
    <g class="ol-press1">${beamPress(3110, false)}</g><g class="ol-press2">${beamPress(3110, true)}</g>${lnbTag(3040, GROUND, 'The olive press')}
    ${olivePic(3460, GROUND, 1.5)}${olivePic(4100, GROUND, 1.4)}${farmhouse(3900, GROUND + 2, 1)}`,
  arrival: () => `${[560, 640].map(x => jg(x, GROUND, .74, pithos)).join('')}<g transform="translate(1620 0) scale(-1 1)">${griffinSvg(810, GROUND, .82)}</g>${griffinChick(715, GROUND, 1)}${worker(945, GROUND, .92, { tunic: '#d8f0c8', arms: ARMS.up })}${tag(780, GROUND + 26, 'The griffins')}${petalsSvg(['#8fa86a', '#d9b83a', '#5a6a2a', '#fff'])}${bubbleSvg('Olives for everyone! Even the thief.', 740, 360)}`,
  arrive: () => { if (!hearing()) { cheerSnd(.1); [0, .18, .36].forEach(t => eTone(1500, 1 + t, .1, .12, 'sine')); } },
});

/* ========== Market Day ========== */
// Farmers brought their crops to the Agora of Athens past the potters' quarter, the Kerameikos. Attic honey came from Mount Hymettus. The
// rivers were gods with a bull's horns and streaming beards, like Acheloos on Greek vases and coins; Attica's was Kephisos. The silver
// coin with Athena's owl is an Athenian tetradrachm.
const melonPic = (x, y, r = 15) => `<g transform="translate(${x} ${y})" stroke="${BEAST_INK}" stroke-width="2.5"><ellipse rx="${r * 1.15}" ry="${r}" fill="#8fc05a"/><path d="M0 ${-r} V${r} M${-r * .6} ${-r * .8} C${-r * .9} 0 ${-r * .9} 0 ${-r * .6} ${r * .8} M${r * .6} ${-r * .8} C${r * .9} 0 ${r * .9} 0 ${r * .6} ${r * .8}" fill="none" stroke="#4f8a3a" stroke-width="3"/></g>`;
const honeyJar = (x, y, s = 1) => jg(x, y, s, '<path d="M-14 -34 H14 L12 -28 C24 -20 22 -4 12 0 H-12 C-22 -4 -24 -20 -12 -28 Z" fill="#c9733a"/><path d="M-13 -34 C-10 -40 10 -40 13 -34 L10 -26 C8 -18 4 -22 3 -28 C-2 -20 -8 -18 -10 -28 Z" fill="#f7c23a" stroke-width="2"/>');
const cartWheel = (x, y, r, spin) => `<g ${spin ? 'class="lnb-roll fast"' : ''}><g transform="translate(${x} ${y})" stroke="${BEAST_INK}" stroke-width="3"><circle r="${r}" fill="#8a5a2b"/><circle r="${r - 7}" fill="#c99a5a"/><path d="M${-r + 6} 0 H${r - 6} M0 ${-r + 6} V${r - 6}" stroke="#6b4022" stroke-width="7"/><circle r="6" fill="#5b3922"/></g></g>`;
// the loaded cart; (x, y) is the ground under its axle. n melons and h honey jars; o.pole = the pole to Uncle; o.broken = no far wheel
const marketCart = (x, y, n = 5, h = 3, o = {}) => `<g>${o.pole === false ? '' : `<path d="M${x + 80} ${y - 46} L${x + 190} ${y - 70}" stroke="${BEAST_INK}" stroke-width="10" stroke-linecap="round"/><path d="M${x + 80} ${y - 46} L${x + 190} ${y - 70}" stroke="#a87b4a" stroke-width="5" stroke-linecap="round"/>`}
  ${Array.from({ length: h }, (_, k) => honeyJar(x - 66 + k * 27, y - 56, .95)).join('')}${Array.from({ length: n }, (_, k) => melonPic(x + 14 + (k % 3) * 24 - (k > 2 ? -12 : 0), y - 68 - (k > 2 ? 22 : 0), 13)).join('')}
  <path d="M${x - 92} ${y - 62} H${x + 88} L${x + 82} ${y - 36} H${x - 86} Z" fill="#c99a5a" stroke="${BEAST_INK}" stroke-width="3"/><path d="M${x - 88} ${y - 49} H${x + 85} M${x - 50} ${y - 61} V${y - 37} M${x} ${y - 61} V${y - 37} M${x + 46} ${y - 61} V${y - 37}" stroke="#8a5a2b" stroke-width="3"/>${o.wheel === false ? '' : cartWheel(x - 4, y - 28, 28, o.spin)}${o.goat ? `<g transform="translate(${x - 62} ${y - 48})">${goatPic(0, 0, .62, false)}</g>` : ''}</g>`;
const cartDuo = (c = {}, u = {}, o = {}) => `${calf(o.cx ?? 226, GROUND - 56, .8, { pose: 'hold', ...c })}${marketCart(200, GROUND, o.n ?? 5, o.h ?? 3, { spin: true, goat: o.goat })}${uncleRight(480, GROUND, .74, { mood: 'kind', ...u })}`;
// Kephisos rising from his river: a man to the waist, with a bull's horns and ears and a beard of running water
const riverGod = (x, y, s, up) => `<g class="bob-slow">${brute(x, y, { s, skin: '#7fb8a8', tunic: '#7fb8a8', trim: '#7fb8a8', belt: '#3f7a5a', hair: '#2f6f8a', beard: '#4fa0c8', face: 'happy', legs: '',
  arms: up ? ['M-25 -119 L-50 -140 L-58 -176', 'M25 -119 L50 -140 L58 -176'] : ['M-25 -119 L-46 -96 L-40 -70', 'M25 -119 L50 -136 L62 -160'],
  hat: '<path d="M-16 -172 C-34 -178 -40 -194 -30 -206 C-30 -194 -22 -188 -8 -180 Z M16 -172 C34 -178 40 -194 30 -206 C30 -194 22 -188 8 -180 Z" fill="#efe2bc"/><path d="M-18 -158 C-30 -164 -38 -158 -40 -150 C-32 -146 -24 -146 -17 -150 Z M18 -158 C30 -164 38 -158 40 -150 C32 -146 24 -146 17 -150 Z" fill="#7fb8a8"/><path d="M-10 -140 C-14 -124 -8 -112 -12 -96 M0 -138 C-4 -120 4 -108 0 -90 M10 -140 C14 -124 8 -112 12 -96" fill="none" stroke="#dff2fb" stroke-width="3"/><path d="M-18 -170 q6 -10 12 -2 q6 -10 12 0 q6 -8 12 2" fill="none" stroke="#4f9a45" stroke-width="5"/>' })}</g>`;
const robber = (x, k, o = {}) => brute(x, GROUND, { s: .92, skin: ['#c98a5a', '#e0a882'][k], tunic: ['#4a4a5a', '#5a3a2a'][k], trim: '#8a8a8a', hair: '#2a1a10', face: o.face || 'angry', arms: o.arms || ['M-25 -119 L-50 -112 L-74 -126', 'M25 -119 L39 -88 L31 -60'],
  hold: [o.empty ? null : '<path d="M8 24 L-14 -34" stroke-width="15"/><path d="M8 24 L-14 -34" stroke="#8a5a2b" stroke-width="9"/><path d="M-6 -12 l-8 2 M-12 -26 l-8 2 M-2 2 l8 -4" stroke-width="4"/>', null], hat: `<path d="M-19 -160 C-22 -182 22 -182 19 -160 C8 -168 -8 -168 -19 -160 Z" fill="${['#8a2a2a', '#3a5a4a'][k]}"/>${o.hat || ''}` });
const honeyHat = '<path d="M-22 -188 C-26 -160 -18 -150 -14 -162 C-12 -146 -4 -140 -2 -160 C2 -142 10 -146 10 -162 C16 -148 26 -160 22 -188 Z" fill="#f7c23a"/><path d="M-22 -190 C-28 -216 28 -216 22 -190 C10 -182 -10 -182 -22 -190 Z" fill="#c9733a"/>';
const potShelf = (x, broken) => jg(x, GROUND, 1, broken ? '<path d="M-90 0 L-70 -60 M96 0 L60 -40 M-80 -10 L70 -24" stroke-width="9"/><path d="M-90 0 L-70 -60 M96 0 L60 -40 M-80 -10 L70 -24" stroke="#a87b4a" stroke-width="4"/>'
  : `<path d="M-96 0 V-130 M96 0 V-130 M-104 -48 H104 M-104 -96 H104" stroke-width="9"/><path d="M-96 0 V-130 M96 0 V-130 M-104 -48 H104 M-104 -96 H104" stroke="#a87b4a" stroke-width="4"/>${[-72, -24, 24, 72].map((a, k) => `${corPot(a, -52, .62)}${jar(a, -100, 0, .56)}${k % 2 ? corPot(a, 0, .7) : jar(a, 0, 0, .7)}`).join('')}`);
const owlCoin = (x, y, r) => jg(x, y, r / 40, '<circle r="40" fill="#d8dce2"/><circle r="33" fill="none" stroke="#9aa2ae" stroke-width="3"/><path d="M-14 -16 C-14 -28 14 -28 14 -16 C18 2 12 22 0 26 C-12 22 -18 2 -14 -16 Z" fill="#b8bec8"/><circle cx="-6" cy="-13" r="6" fill="#fff"/><circle cx="6" cy="-13" r="6" fill="#fff"/><circle cx="-6" cy="-13" r="2.500" fill="#2a1a10"/><circle cx="6" cy="-13" r="2.500" fill="#2a1a10"/><path d="M-3 -6 L3 -6 L0 0 Z" fill="#8a929e"/><path d="M-6 26 v5 M6 26 v5 M-8 4 l4 4 l4 -4 l4 4 l4 -4" fill="none"/><path d="M-28 -14 q6 -12 12 -8 q-4 8 -12 8" fill="#9aa2ae" stroke-width="2"/>');
const riverWater = (x0, x1) => `<path d="M${x0} ${GROUND + 2} C${x0 + 30} ${GROUND + 30} ${x0 + 60} ${GROUND + 60} ${x0 + 90} 340 H${x1 - 90} C${x1 - 60} ${GROUND + 60} ${x1 - 30} ${GROUND + 30} ${x1} ${GROUND + 2} Z" fill="#4f9fd4" stroke="#2f6f9a" stroke-width="3"/><path d="M${x0 + 22} ${GROUND + 6} H${x1 - 22} L${x1} ${GROUND + 60} H${x0} Z" fill="#4f9fd4"/>${wavesRun(x0 + 40, x1 - 60, GROUND + 14, '#cfe9f8')}${wavesRun(x0 + 70, x1 - 90, GROUND + 32, '#8fc8ea')}`;
lnbLabor('market', {
  intro: 'The cart is full of melons and honey, and today is market day in Athens! It’s only a short trip down the road. What could possibly go wrong?',
  title: 'Market Day', aria: 'Little Note Beast and his uncle taking a cart of melons and honey to Athens, past bees, a river god and robbers',
  sight: 'Athens! The market is in sight!', done: 'Little Note Beast made it to market!', sky: ['#7fc6f0', '#fdf2d4'],
  stages: [
    [0, 'cart', () => cartDuo()],
    [740, 'goat', () => cartDuo({ mood: 'oh', pose: 'up' }, {}, { n: 3, goat: true })],
    [980, 'bees', () => `<g class="lnb-rattle">${cartDuo({ mood: 'scared', pose: 'cover' }, {}, { n: 3 })}</g>${waspSwarm(130, 120, 220, 11)}${lnbDust(90)}${speedLines(70, 176)}`],
    [1240, 'float', () => `<g class="lnb-float"><g transform="translate(110 14)">${calf(226, GROUND - 60, .84, { pose: 'up', mood: 'happy' })}${marketCart(200, GROUND, 3, 3, { pole: false })}</g></g><g transform="translate(20 74)">${uncleRight(520, GROUND, .74, { mood: 'kind' })}</g><path d="M-60 246 q14 -12 28 0 ${Array.from({ length: 40 }, () => 't28 0').join(' ')} V340 H-60 Z" fill="#4f9fd4" fill-opacity=".94" stroke="#cfe9f8" stroke-width="4"/>`],
    [1470, 'lift', () => `<g class="lnb-float"><g transform="translate(150 -46)">${calf(226, GROUND - 56, .72, { pose: 'cover', mood: 'scared' })}${marketCart(200, GROUND, 3, 3, { pole: false })}</g></g>${riverGod(350, 382, 1, true)}<g transform="translate(60 78)">${uncleRight(560, GROUND, .74, { mood: 'fierce' })}</g><path d="M-60 256 q14 -12 28 0 ${Array.from({ length: 40 }, () => 't28 0').join(' ')} V340 H-60 Z" fill="#4f9fd4" fill-opacity=".94" stroke="#cfe9f8" stroke-width="4"/>${tag(350, 288, 'Kephisos, the river god', true)}`],
    [1960, 'cart2', () => cartDuo({ mood: 'happy', pose: 'up' }, {}, { n: 3 })],
    [2010, 'stop', () => cartDuo({ mood: 'scared', pose: 'cover' }, { mood: 'fierce', smoke: true }, { n: 3 })],
    [2220, 'cart3', () => cartDuo({ mood: 'happy', pose: 'up' }, {}, { n: 3, h: 1 })],
    [2430, 'runaway', () => `<g class="lnb-rattle"><g transform="translate(180 0) rotate(5 200 ${GROUND})">${calf(226, GROUND - 56, .84, { pose: 'cover', mood: 'scared' })}${marketCart(200, GROUND, 3, 1, { pole: false, spin: true })}</g></g>${uncleRight(110, GROUND, .74, { mood: 'fierce' })}${lnbDust(270)}${speedLines(256, 150)}`],
    [2660, 'smash', () => `<g class="lnb-rattle"><g transform="translate(180 0)">${calf(226, GROUND - 56, .84, { pose: 'cover', mood: 'scared', hat: '<g transform="translate(12 -128) rotate(168) scale(.9)"><path d="M-14 -34 H14 L12 -28 C24 -20 22 -4 12 0 H-12 C-22 -4 -24 -20 -12 -28 Z" fill="#c9733a"/><path d="M-19 -14 H19" stroke-width="4"/></g>' })}${marketCart(200, GROUND, 1, 0, { pole: false, spin: true })}</g></g>${uncleRight(110, GROUND, .74, { mood: 'kind' })}`],
    [2900, 'last', () => duo({ pose: 'hug', hold: melonPic(10, -8, 22) })]],
  home: () => `${uncleRight(120, GROUND, .74, { mood: 'kind' })}${calf(310, GROUND, .92, { pose: 'up', hold: owlCoin(0, -12, 17) })}`,
  beats: [
    [400, 'mk1', 'Five juicy melons and three pots of honey. Off to Athens!', () => hooves(.1, 4)],
    [590, 'mk2', 'Bump… MUNCH. Bump… MUNCH. What’s that munching sound?', () => { pop(.2); pop(.7); }],
    [740, 'mk3', 'A GOAT! It’s riding in the back and eating the melons! SHOO!', () => { bleat(.1); bleat(.8, 500); }],
    [980, 'mk4', 'Bzzzzz! BEES! They want their honey back! FASTER, UNCLE!', () => { buzzSnd(.1); hooves(.2, 8); }],
    [1240, 'mk5', 'Oh no, no brid— SPLASH! Captain Little Note Beast!', () => { splash(.1); splash(.4); }],
    [1470, 'mk6', 'Something is lifting the cart! Something with HORNS!', () => { blub(.1); boomSound(.3, 1.2); }],
    [1640, 'hit1', '“You’ve got horns? I’VE got horns! Hello, cousins!”', () => grunt('happy', .1)],
    [1800, 'mk8', 'The river god carries them all the way across. How kind!', () => splash(.1)], [1960, 'mk-by'],
    [2010, 'mk9', 'ROBBERS! “Give us your honey, or ELSE!”', () => [0, .3, .6].forEach(t => eTone(120, .1 + t, .25, .22, 'sawtooth'))],
    [2220, 'hit2', 'You want honey? SPLAT! SPLAT! …And here come the bees again.', () => { gulp(.05); buzzSnd(.6); }],
    [2430, 'mk11', 'SNAP! The rope breaks! The cart rolls away downhill! HEEELP!', () => { crashSnd(.05); [0, .2, .4, .6].forEach(t => hooves(.2 + t, 2)); }],
    [2660, 'hit3', 'Right through the potters’ shop! CRASH! TINKLE! SMASH!', () => { crashSnd(.05); crashSnd(.5); crashSnd(.9); }],
    [2900, 'mk13', 'One melon left. Just one. He holds on to it VERY tightly.']],
  far: () => hillsFar('#a8bcc0', '#7f98a0'),
  world: () => `${groundSvg(0, '#d9c890', '#aa9860')}<path d="M-200 ${GROUND + 14} H4300 V${GROUND + 34} H-200 Z" fill="#e8dbb0"/>${jcloud(240, 24)}${jcloud(1700, 30, .9)}${jcloud(2700, 22)}
    ${farmhouse(40, GROUND + 2, .9)}${olive(640, GROUND, 1.1)}${stoneWall(700, 960)}${[1040, 1100, 1160].map((x, k) => jg(x, GROUND, .9, '<path d="M-24 0 V-8 H24 V0 Z" fill="#8a5a2b"/><path d="M-20 -8 C-24 -44 -14 -58 0 -58 C14 -58 24 -44 20 -8 Z" fill="#d9a04a"/><path d="M-21 -22 H21 M-20 -36 H20 M-15 -48 H15" stroke="#a8742a" stroke-width="3"/><path d="M-6 -8 v-8 h12 v8 Z" fill="#2a1a10" stroke="none"/>')).join('')}${lnbTag(1100, GROUND + 6, 'The beehives')}${cypress(1300, GROUND, 110)}${cypress(1360, GROUND, 90)}
    ${riverWater(1480, 1750)}<path d="M1440 ${GROUND} h70 l-10 12 h-60 Z M1790 ${GROUND} h-60 l8 12 h52 Z" fill="#a87b4a" stroke="${BEAST_INK}" stroke-width="3"/><path d="M1504 ${GROUND + 6} l16 20 M1728 ${GROUND + 6} l-14 24" stroke="#7a5232" stroke-width="7"/>
    <g class="mk-wave">${riverGod(1615, 340, .8, false)}</g><path d="M1530 ${GROUND + 16} q14 -12 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 V330 H1530 Z" fill="#4f9fd4"/>
    ${rock(2300, GROUND, 2.4)}${rock(2720, GROUND, 2)}${foe(2, `${robber(2570, 0)}${robber(2680, 1)}`, `<g class="mk-flee">${robber(2570, 0, { face: 'scared', empty: true, arms: ['M-25 -119 L-46 -146 L-40 -184', 'M25 -119 L46 -146 L40 -184'], hat: honeyHat })}${robber(2680, 1, { face: 'scared', empty: true, arms: ['M-25 -119 L-46 -146 L-40 -184', 'M25 -119 L46 -146 L40 -184'], hat: honeyHat })}${waspSwarm(2620, 90, 240, 9)}</g>`, POW(2620, 100, 'SPLAT!', '#f7c23a'))}${lnbTag(2625, GROUND, 'Two robbers')}
    ${farmhouse(2890, GROUND + 2, .95)}${foe(3, potShelf(3130, false), `${potShelf(3130, true)}${jarShards(3080, GROUND + 6)}${jarShards(3200, GROUND + 10)}`, POW(3110, 80, 'CRASH!', '#ffb060'))}${worker(3290, GROUND, .92, { tunic: '#c9b48a', arms: ARMS.up })}${lnbTag(3150, GROUND, 'The potters’ shop')}
    ${farmhouse(3500, GROUND + 2, .95)}<g transform="translate(3900 0)"><path d="M-320 ${GROUND} C-260 170 -200 120 -110 116 H130 C200 124 260 176 320 ${GROUND} Z" fill="#c8b48a" stroke="${BEAST_INK}" stroke-width="3"/>${templePic(0, 118, 1.1)}</g>`,
  arrival: () => `${stall(600, GROUND, .92)}${stall(870, GROUND, .92)}${greekFolk(725, GROUND, { s: 1.6, k: 0, arms: 'up', cls: 'athenian a2' })}${greekFolk(960, GROUND, { s: 1.6, k: 1, arms: 'up', cls: 'athenian a4' })}${melonPic(700, GROUND - 12, 16)}${tag(740, GROUND + 26, 'The Agora, the market of Athens')}${petalsSvg()}${bubbleSvg('One melon, please! Here’s a silver owl!', 720, 390)}`,
  arrive: () => { if (!hearing()) { cheerSnd(.2); [0, .1].forEach((t, k) => eTone(1900 + k * 500, .1 + t, .3, .14, 'triangle')); } },
  step: () => hooves(.2, 3),
});

/* ========== The Night of the Wolf ========== */
// Shepherds sat up with their flocks at night against wolves (Iliad 10.183–186, 15.323–325).
const wolfBig = (x, y, s, o = {}) => jg(x, y, s, `<path d="M70 -62 C96 -70 116 -50 124 -22 C104 -26 84 -34 64 -44 Z" fill="#5a5f6e"/>${elimb('M50 -44 L62 -24 L54 -4', 13, '#4a4e5c')}${elimb('M-30 -40 L-26 -4', 12, '#4a4e5c')}
  <path d="M-58 -84 L-48 -98 L-40 -88 L-28 -100 L-18 -86 L-4 -94 L4 -80 L20 -86 L30 -74 C60 -78 80 -62 74 -42 C68 -26 44 -26 24 -32 L-30 -28 C-52 -30 -66 -60 -58 -84 Z" fill="#6b7080"/><path d="M-54 -46 l10 10 l6 -10 l8 12 l8 -12 l8 10" fill="none" stroke="#8f95a6" stroke-width="3"/>
  ${elimb('M42 -40 L56 -22 L44 -2', 14, '#6b7080')}${elimb('M-42 -38 L-44 -2', 13, '#6b7080')}<path d="M-56 2 h18 M-34 2 h16 M34 2 h18" stroke-width="6"/>
  <path d="M-52 -98 L-50 -126 L-34 -106 Z M-74 -104 L-80 -128 L-60 -112 Z" fill="#5a5f6e"/><path d="M-40 -96 C-44 -114 -72 -116 -84 -102 L-118 -88 C-124 -82 -122 -76 -114 -74 L-84 -70 C-60 -62 -40 -74 -40 -96 Z" fill="#6b7080"/>
  ${o.scared ? `<path d="M-114 -76 q8 5 14 0 q8 5 14 0" fill="none"/><circle cx="-76" cy="-94" r="7" fill="#fff"/><circle cx="-77" cy="-94" r="2.500" fill="#2a1a10" stroke="none"/>` : `<path d="M-116 -78 L-80 -76 L-86 -58 C-98 -56 -108 -62 -112 -70 Z" fill="#8a1a2a"/><path d="M-112 -78 l3 9 l5 -8 l4 9 l5 -8 l4 7 l4 -7 M-104 -60 l3 -7 l5 6" fill="#fff" stroke-width="1.8"/><ellipse cx="-76" cy="-93" rx="7.500" ry="5.500" fill="#f7e05a"/><circle cx="-78" cy="-93" r="2.500" fill="#2a1a10" stroke="none"/><path d="M-90 -104 L-68 -98" stroke-width="5"/>`}<ellipse cx="-118" cy="-86" rx="6" ry="5" fill="${BEAST_INK}"/>`, o.cls || '');
const wolfPup = (x, y, s, glad) => jg(x, y, s, `<g class="${glad ? 'pup-wag' : ''}"><path d="M30 -22 C48 -30 54 -44 48 -56 C36 -52 26 -38 22 -26 Z" fill="#8f95a6"/></g><path d="M-14 -34 C6 -44 34 -38 34 -14 C34 0 24 2 12 2 H-12 Z" fill="#8f95a6"/><path d="M-12 -14 V2 M-2 -12 V2" stroke-width="13"/><path d="M-12 -14 V2 M-2 -12 V0" stroke="#a8aebc" stroke-width="8"/><path d="M12 3 C12 -8 32 -8 32 3 Z" fill="#a8aebc"/>
  <path d="M-30 -66 L-36 -88 L-18 -76 Z M-2 -72 L4 -92 L12 -70 Z" fill="#6b7080"/><path d="M-40 -48 C-42 -72 -14 -82 4 -74 C20 -64 18 -38 4 -30 C-10 -24 -34 -28 -40 -48 Z" fill="#a8aebc"/><path d="M-36 -50 C-52 -50 -58 -42 -52 -34 C-44 -28 -28 -30 -22 -40 Z" fill="#dfe3ea"/><ellipse cx="-53" cy="-44" rx="5" ry="4" fill="${BEAST_INK}"/><ellipse cx="-22" cy="-57" rx="7" ry="8" fill="#fff"/><circle cx="-24" cy="-56" r="4.600" fill="${BEAST_INK}" stroke="none"/><circle cx="-25" cy="-58" r="1.600" fill="#fff" stroke="none"/>
  ${glad ? '<path d="M-48 -36 C-44 -26 -34 -28 -32 -34 Z" fill="#e88a8a" stroke-width="2"/>' : '<path d="M-32 -70 L-16 -66" stroke-width="3"/><path d="M-46 -34 q6 -4 12 0" fill="none"/><path d="M-14 -4 l-8 -14" stroke="#8a5a2b" stroke-width="4"/>'}`);
const nightEyes = (x, y, s = 1, k = 0) => `<g class="wo-blink" style="animation-delay:-${k * .7}s"><g transform="translate(${x} ${y}) scale(${s})">${[-11, 11].map(d => `<ellipse cx="${d}" cy="0" rx="8" ry="6" fill="#f7e05a" stroke="${BEAST_INK}" stroke-width="2.5"/><circle cx="${d}" cy="0" r="2.500" fill="${BEAST_INK}"/>`).join('')}<path d="M-22 -10 L-4 -5 M22 -10 L4 -5" stroke="${BEAST_INK}" stroke-width="4.500" stroke-linecap="round"/></g></g>`;
// a crooked old tree that looks like a giant with claws in the dark (spooky), and just like a tree by moonlight
const clawTree = (x, spooky) => jg(x, GROUND, 1, `<path d="M-30 4 C-20 -30 -26 -70 -20 -110 C-44 -120 -74 -118 -96 -96 L-116 -104 L-100 -112 L-122 -124 L-98 -124 L-108 -144 L-84 -130 C-58 -142 -32 -142 -12 -150 C-14 -176 -24 -196 -40 -208 L-24 -212 L-4 -186 L6 -216 L20 -210 L14 -170 C40 -146 66 -150 92 -138 L112 -154 L106 -130 L130 -130 L110 -116 L122 -100 L100 -108 C74 -120 44 -114 26 -104 C30 -66 22 -30 36 4 Z" fill="${spooky ? '#2f2a3a' : '#7a6552'}"/>${spooky ? '<ellipse cx="-8" cy="-130" rx="9" ry="12" fill="#f7e05a"/><ellipse cx="16" cy="-130" rx="9" ry="12" fill="#f7e05a"/><path d="M-20 -96 C-8 -84 16 -84 28 -98 L20 -78 L10 -88 L2 -74 L-6 -88 L-14 -78 Z" fill="#f7a030"/>' : `<path d="M-6 -130 q4 -8 8 0 M10 -96 C0 -80 6 -50 0 -20" fill="none" stroke="#54432f" stroke-width="4"/>${athOwl(70, -146, 1)}`}`);
// the ground cut away so we can see down the hole; its floor is at y 296
const mudHole = (front) => front ? '<path d="M200 296 C260 286 460 286 520 296 V330 H200 Z" fill="#5a4226" stroke="#2a1a10" stroke-width="3"/>' : `<path d="M196 170 L170 330 H550 L524 170 C500 164 480 176 462 168 C430 178 300 178 262 168 C240 176 214 164 196 170 Z" fill="#3a2a1c" stroke="${BEAST_INK}" stroke-width="3"/><path d="M-20 172 H196 L184 330 H-20 Z M524 172 H1020 V330 H536 Z" fill="#7a6038" stroke="${BEAST_INK}" stroke-width="3"/><path d="M-20 172 H198 l-3 14 H-20 Z M522 172 H1020 v14 H526 Z" fill="#4f7a45"/><path d="M206 200 q12 10 4 26 M510 206 q-14 8 -6 24 M190 240 q10 6 8 20" fill="none" stroke="#a88a5a" stroke-width="4"/>`;
const lambHeld = () => `<g transform="translate(10 -2) scale(.8) translate(0 ${-GROUND + 14})">${lamb(0, .95)}</g>`;
lnbLabor('wolf', {
  intro: 'Tonight, Little Note Beast and Uncle are looking after all the sheep, all by themselves. It’s very dark. Is something out there?',
  title: 'The Night of the Wolf', aria: 'Little Note Beast and his uncle guarding sheep at night, finding a lost lamb and facing three wolves',
  sight: 'It’s getting light! Nearly home!', done: 'Little Note Beast kept all the sheep safe!', mood: 'nervous', sky: ['#8ab8e0', '#fbe6c0'],
  stages: [
    [0, 'walk', () => duo()],
    [600, 'count', () => duo({ mood: 'sleepy' })],
    [790, 'wake', () => duo({ mood: 'oh', pose: 'up' })],
    [960, 'tiptoe', () => duo({ mood: 'scared', pose: 'reach' })],
    [1400, 'relief', () => duo({ mood: 'happy', pose: 'reach' })],
    [1540, 'hole', () => `${mudHole(false)}<g transform="translate(-26 -80)">${uncleRight(110, GROUND, .6, { mood: 'fierce' })}</g>${calf(350, 292, .84, { pose: 'cover', mood: 'scared' })}${mudHole(true)}`],
    [1710, 'lamb', () => `${mudHole(false)}<g transform="translate(-26 -80)">${uncleRight(110, GROUND, .6, { mood: 'kind' })}</g>${calf(330, 292, .84, { pose: 'reach', mood: 'happy' })}<g transform="translate(0 40)">${lamb(430, 1.2)}</g>${tag(436, 200, 'The lost lamb', true)}${mudHole(true)}`],
    [1880, 'carry', () => duo({ pose: 'hug', mood: 'scared', hold: lambHeld() })],
    [2260, 'corner', () => `${calf(75, GROUND, .92, { pose: 'hug', mood: 'scared', hold: lambHeld() })}${uncleRight(250, GROUND, .8, { mood: 'fierce', smoke: true })}`],
    [2440, 'fire', () => `${calf(75, GROUND, .92, { pose: 'hug', mood: 'oh', hold: lambHeld() })}<g class="lnb-rattle">${uncleRight(250, GROUND, .8, { mood: 'fierce', fire: true })}</g>`],
    [2620, 'after', () => duo({ pose: 'hug', mood: 'oh', hold: lambHeld() })],
    [2790, 'help', () => `${uncleRight(165, GROUND, .74, { mood: 'kind' })}${calf(350, GROUND, .92, { pose: 'reach' })}${lamb(240, .9)}`],
    [3000, 'home1', () => `${duo({ pose: 'walk' })}${wolfPup(470, GROUND + 4, .9, true)}`]],
  home: () => `${uncleRight(120, GROUND, .74, { mood: 'kind' })}${calf(310, GROUND, .92, { pose: 'up' })}`,
  beats: [
    [400, 'wo1', 'Goodnight, sheep! We’ll be right here.', () => bleat(.1)], [430, 'fx-dusk'],
    [600, 'fx-night'], [600, 'wo2', 'One sheep… two sheep… three sheep… zzzzz…', () => [0, .8].forEach(t => { const a = audioReady(); if (a) noiseBurst(a.currentTime + .1 + t, .6, 300, 160, .25, 2); })],
    [790, 'wo3', 'WAKE UP! There’s one missing! Where’s the littlest lamb?', () => boing(.1)],
    [960, 'wo4', 'Rustle, rustle… Something is in that bush…', () => { const a = audioReady(); if (a) [0, .3, .5].forEach(t => noiseBurst(a.currentTime + .1 + t, .2, 3000, 2000, .3, 1)); }],
    [1100, 'hit1', '“HOOOOT!” Only an owl. Phew.', () => { eTone(392, .1, .25, .2, 'sine'); eTone(330, .4, .5, .2, 'sine'); }],
    [1230, 'wo6', 'AAAH! A GIANT with great big CLAWS!', () => { boomSound(.05, 1.4, .8); grunt('sad', .3); }],
    [1400, 'hit2', '…Oh. It’s only an old tree.', () => eTone(392, .1, .3, .15, 'sine')],
    [1540, 'wo8', 'WAAAH! Down, down, down into a muddy hole!', () => { [0, .1, .2, .3, .4].forEach((t, k) => eTone(800 - k * 110, .05 + t, .12, .14, 'sine')); splash(.6); }],
    [1710, 'wo9', '“Baa?” It’s the LAMB! It fell in too!', () => bleat(.1, 640)],
    [1880, 'wo10', 'Climb out! …What are those yellow lights? Two… four… SIX.', () => { eTone(98, .1, 1, .22, 'sine'); eTone(92, 1.1, 1, .22, 'sine'); }],
    [2080, 'wo11', 'WOLVES! “AROOOOOO!”', () => [0, .5].forEach(t => { eTone(330, .1 + t, .3, .16, 'sawtooth'); eTone(494, .3 + t, .8, .16, 'triangle'); })],
    [2260, 'wo12', 'They come closer… and closer… and CLOSER…', () => { for (let k = 0; k < 6; k++) boomSound(.1 + k * .35, .2, .5); }],
    [2440, 'hit3', 'FWOOOOSH! Nobody scares Uncle’s little nephew!', () => fireSnd(.05)],
    [2620, 'wo14', 'The wolves run away. But one little pup can’t run…', () => [0, .3].forEach(t => eTone(880, .1 + t, .2, .1, 'sine'))],
    [2790, 'hit4', 'A thorn! Little Note Beast pulls it out. All better!', () => { pop(.1); chord([60, 64, 67], .4); }],
    [3000, 'fx-dawn', 'The sun comes up. Everybody’s safe. Even the pup!', () => bleat(.2)]],
  back: () => fxBack({ sun: [850, 74] }).replace('M180 50 C160 56 154 82 172 94 C150 98 130 80 138 60 C144 46 164 42 180 50 Z', 'M520 60 A34 34 0 1 1 519.9 60 Z'),
  far: () => hillsFar('#7f9a7a', '#5f7a5a'),
  world: () => `${groundSvg(0, '#8fb06a', '#66854a')}${stoneWall(420, 860)}${sheep(480, GROUND + 4, 1.4)}${sheep(570, GROUND + 6, 1.4, true)}${sheep(660, GROUND + 4, 1.4)}${sheep(760, GROUND + 6, 1.3)}${farmhouse(100, GROUND + 2, .95)}
    ${foe(1, `<g class="gr-bush">${bushPic(1230, GROUND, 1.1, false)}${nightEyes(1230, 200, .9)}</g>`, `${bushPic(1230, GROUND, 1.1, false)}<g class="wo-owl">${athOwl(1230, 158, 1.5)}</g>${lnbTag(1230, GROUND, 'An owl')}`, POW(1230, 100, 'HOOOT!', '#f3e08a'))}
    ${foe(2, `<g class="lnb-wobble slow">${clawTree(1530, true)}</g>`, `${clawTree(1530, false)}${lnbTag(1530, GROUND, 'An old tree')}`)}
    ${oak(1860, GROUND, 1.3)}<g class="wo-eyes">${nightEyes(2290, 196, 1.2, 0)}${nightEyes(2390, 176, 1.4, 1)}${nightEyes(2500, 200, 1.2, 2)}</g>
    <g class="wo-pack">${foe(3, `<g class="wo-close">${wolfBig(2520, GROUND, 1.02)}${wolfBig(2680, GROUND + 6, 1.2)}${wolfBig(2860, GROUND, 1.02)}</g>`, `<g class="run-off">${[2580, 2740, 2900].map((x, k) => `<g transform="translate(${x * 2} 0) scale(-1 1)">${wolfBig(x, GROUND, k === 1 ? 1.2 : 1.02, { scared: true })}</g>`).join('')}</g>`)}<g class="wo-wtag">${lnbTag(2690, GROUND, 'The wolves', true)}</g></g>
    <g class="wo-pup">${foe(4, wolfPup(3000, GROUND + 2, 1), '')}<g class="wo-pup2">${wolfPup(3000, GROUND + 2, 1, true)}</g></g>${pine(2200, GROUND, 130)}${pine(3100, GROUND, 140)}${oak(3300, GROUND, 1.2)}
    ${stoneWall(3520, 4100)}${farmhouse(3860, GROUND + 2, 1)}`,
  front: () => `<g class="wo-fireglow"><rect width="1000" height="300" fill="#ff8a2a"/></g>${fxFront()}`,
  arrival: () => `${sheep(560, GROUND + 6, 1.5)}${sheep(650, GROUND + 4, 1.4, true)}${wolfPup(745, GROUND + 4, 1, true)}${lamb(690, 1.1)}${drumShepherd(860, GROUND, .96, { drum: 'back' })}${tag(700, GROUND + 26, 'The new sheepdog')}${tag(890, GROUND + 26, 'The shepherd')}${petalsSvg(['#fff', '#f3c94a', '#e0517a', '#fff'])}${bubbleSvg('The bravest shepherds in all of Greece!', 730, 390)}`,
  arrive: () => { if (!hearing()) { bleat(.1); bleat(.7, 640); grunt('happy', 1.2); } },
});

/* ---------- the opening pictures: Little Note Beast up close with Uncle behind him, and nothing given away ---------- */
const lnbCover = (sky, mood, back, c = {}, u = {}, front = '') => ({ sky, mood, prop: null, back,
  hero: () => `${uncleRight(285, 424, 1.65, { mood: 'kind', ...u })}${calf(660, 426, 2.15, { mood: mood === 'happy' ? 'happy' : 'scared', ...c })}`, front: () => (typeof front === 'function' ? front() : front) });
Object.assign(COVERS, {
  cretanbull: lnbCover(['#7cc4ee', '#fbecc8'], 'happy', () => `${jcloud(60, 30, 1.5)}${hillBand(330, '#c9c08a', '#a8a070')}${at(850, 384, .62, knossosPal(0, 0))}${tag(880, 412, 'Knossos')}`, { pose: 'reach' }),
  cheese: lnbCover(['#7cc0ea', '#f8f0cf'], 'happy', () => `${jcloud(90, 20, 1.6)}${jcloud(560, 14, 1.3)}${hillBand(300, '#b4cc86', '#8aa65e')}${hillBand(380, '#9cc06a', '#7a9a4a', 2)}${mitato(880, 392)}`, { pose: 'reach' }, {}, () => cheeseWheel(872, 372, 50)),
  grapes: lnbCover(['#7cb8ea', '#fbe6c4'], 'happy', () => `${jcloud(90, 20, 1.6)}${jcloud(700, 24, 1.5)}${hillBand(310, '#b8c47a', '#8f9a50')}${hillBand(384, '#a4b866', '#7f9248', 1)}`, { pose: 'up' }, {}, () => `${grapeBasket(880, 422, 1.6)}`),
  olives: lnbCover(['#7cc0ea', '#fdf0cc'], 'happy', () => `${jcloud(90, 20, 1.6)}${hillBand(320, '#b0bf8a', '#8a9a60')}${olivePic(880, 404, 2.5)}${olivePic(120, 380, 1.7)}<rect x="-20" y="392" width="1040" height="60" fill="#d0c086" stroke="#a3935a" stroke-width="3"/>`, { pose: 'reach' }, {}, () => Array.from({ length: 9 }, (_, k) => `<g transform="translate(${770 + k * 25} ${412 + (k * 7) % 13}) scale(1.7)">${oliveBit(0, 0, k)}</g>`).join('')),
  market: lnbCover(['#7fc6f0', '#fdf2d4'], 'happy', () => `${jcloud(90, 20, 1.6)}${jcloud(620, 16, 1.3)}${hillBand(330, '#a8bcc0', '#7f98a0')}<rect x="-20" y="384" width="1040" height="60" fill="#d9c890" stroke="#aa9860" stroke-width="3"/>`, { pose: 'up' }, {}, () => at(880, 424, 1.1, marketCart(0, 0, 5, 3, { pole: false }))),
  wolf: lnbCover(['#0b1440', '#3a4a80'], 'nervous', () => `${Array.from({ length: 40 }, (_, k) => `<circle cx="${(k * 181) % 1000}" cy="${8 + (k * 53) % 230}" r="${1.6 + (k % 3) * .8}" fill="#e8e6ff"/>`).join('')}<circle cx="560" cy="70" r="42" fill="#fbf3cf"/>${hillBand(320, '#3f5a5a', '#2a4244')}${hillBand(384, '#4a6a48', '#345034', 1)}${at(890, 392, 1.15, bushPic(0, 0, 1.1, false))}${nightEyes(890, 330, 1.7)}`, { pose: 'cover' }, { mood: 'fierce' }),
});
