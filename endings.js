/* Winning endings for the Note Beast Challenge (Katie, 2026-11-28: Tom loves the ending, so there are several).
   One is picked at random each win, and none comes back until every one has been used (state.endingBag).
   'Theseus and the Hydra' mode uses all six: the Hydra, the satyrs, the centaurs, Daedalus and Icarus, Pan, Amalthea.
   Standard mode keeps to the gentle ones with no Theseus mishaps: the laurel wreath, Pan, Amalthea.
   Each ending draws its cast in one picture laid over the stage (#ending, 1000 × 400, ground at y 392),
   then steps through a little timeline of classes and speech. */

const EGROUND = 392;
const eg = (x, y, s, body, cls = '') => `<g class="${cls}" transform="translate(${x} ${y}) scale(${Array.isArray(s) ? s.join(' ') : s})" stroke="${BEAST_INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${body}</g>`;
const elimb = (d, w, fill) => `<path d="${d}" fill="none" stroke="${BEAST_INK}" stroke-width="${w + 6}"/><path d="${d}" fill="none" stroke="${fill}" stroke-width="${w}"/>`;
// an <svg> drawing placed inside the scene at x, y (top left) with this height
const nest = (svg, x, y, h, extra = '') => svg.replace(/^<svg /, `<svg x="${x}" y="${y}" height="${h}" width="${h * 2}" preserveAspectRatio="xMinYMax meet" ${extra} `);
const kylixCup = `<path d="M-18 0 L18 0 C16 10 8 14 0 14 C-8 14 -16 10 -18 0 Z" fill="#1d1712"/><ellipse cx="0" cy="0" rx="18" ry="3" fill="#7a1f2b"/><path d="M0 14 V20 M-6 21 H6" stroke-width="2.5"/>`;

/* ---------- the cast ---------- */
// A satyr: goat legs, horns, pointy ears, an ivy wreath, rosy cheeks and sleepy, merry eyes; feet at (0, 0), about 190 tall.
function satyr(x, s = 1, o = {}) {
  const fur = '#7a5232', skin = '#e2a98a';
  return eg(x, EGROUND, s, `
    ${elimb('M-10 -86 L-22 -50 L-8 -26 L-14 -4', 13, fur)}${elimb('M10 -86 L4 -50 L18 -26 L12 -4', 13, fur)}
    <path d="M-24 -6 L-6 -6 L-8 2 L-24 2 Z M4 -6 L22 -6 L20 2 L4 2 Z" fill="#2a1a10"/>
    <path d="M-20 -96 C-22 -80 22 -80 20 -96 L16 -150 L-16 -150 Z" fill="${skin}"/>
    <path d="M-20 -92 C-6 -84 6 -84 20 -92 L22 -78 C6 -70 -8 -70 -22 -78 Z" fill="${fur}"/>
    ${elimb(`M-14 -142 L-36 ${o.armUp ? -190 : -110}`, 9, skin)}
    ${elimb(`M14 -142 L40 ${o.cup ? -176 : -112}`, 9, skin)}
    ${o.cup ? `<g transform="translate(46 -184)">${kylixCup}</g>` : ''}
    <path d="M-16 -178 L-28 -190 L-16 -170 Z M16 -178 L28 -190 L16 -170 Z" fill="${skin}"/>
    <circle cx="0" cy="-170" r="20" fill="${skin}"/>
    <path d="M-12 -158 C-10 -136 10 -136 12 -158 C6 -152 -6 -152 -12 -158 Z" fill="#5b3922"/>
    <path d="M-10 -186 C-18 -206 -6 -212 -4 -196 M10 -186 C18 -206 6 -212 4 -196" fill="none" stroke-width="5"/>
    <path d="M-18 -184 C-8 -194 8 -194 18 -184" fill="none" stroke="#3f7a3a" stroke-width="6"/><circle cx="-12" cy="-188" r="4" fill="#4f8a3a"/><circle cx="12" cy="-188" r="4" fill="#4f8a3a"/><circle cx="0" cy="-193" r="4" fill="#6b4a8a"/>
    <path d="M-10 -172 Q-6 -168 -2 -172 M4 -172 Q8 -168 12 -172" fill="none" stroke-width="2.5"/>
    <circle cx="-12" cy="-164" r="4" fill="#e07a7a" stroke="none"/><circle cx="14" cy="-164" r="4" fill="#e07a7a" stroke="none"/>
    <path d="M-4 -160 Q2 -154 8 -160" fill="none" stroke-width="2.5"/>`, `satyr ${o.cls || ''}`);
}
// A centaur: a horse's body with a man's chest, arms and head; a laurel wreath. Feet at (0, 0), facing left.
function centaur(x, s = 1, o = {}) {
  const coat = o.coat || '#a8764a', skin = '#e2a98a', hair = o.hair || '#4a3020';
  return eg(x, EGROUND, s, `
    <path d="M70 -118 C100 -120 110 -90 104 -64 C96 -80 88 -92 74 -96" fill="${hair}"/>
    ${elimb('M-36 -70 L-40 -4', 11, coat)}${elimb('M50 -70 L56 -4', 11, coat)}
    <path d="M-50 -118 C-50 -140 70 -142 78 -112 C82 -84 66 -66 40 -66 L-30 -66 C-46 -70 -52 -96 -50 -118 Z" fill="${coat}"/>
    ${elimb('M-24 -70 L-30 -4', 11, coat)}${elimb('M36 -70 L40 -4', 11, coat)}
    <path d="M-44 -4 h12 v6 h-12 Z M-36 -4 h12 v6 h-12 Z M28 -4 h12 v6 h-12 Z M44 -4 h12 v6 h-12 Z" fill="#2a1a10"/>
    <path d="M-60 -118 C-62 -150 -54 -170 -46 -180 L-20 -180 C-14 -168 -16 -140 -24 -120 Z" fill="${skin}"/>
    ${elimb(`M-54 -172 L-80 ${o.armUp ? -216 : -140}`, 9, skin)}${elimb('M-24 -172 L-6 -136', 9, skin)}
    ${o.cup ? `<g transform="translate(-84 -224)">${kylixCup}</g>` : ''}
    <circle cx="-38" cy="-198" r="19" fill="${skin}"/>
    <path d="M-56 -200 C-56 -222 -18 -224 -20 -200 C-26 -210 -48 -212 -56 -200 Z" fill="${hair}"/>
    <path d="M-52 -194 C-50 -176 -28 -176 -24 -192 C-30 -186 -46 -186 -52 -194 Z" fill="${hair}"/>
    <path d="M-56 -208 C-48 -220 -28 -220 -20 -208" fill="none" stroke="#4f8a3a" stroke-width="5"/>
    <circle cx="-46" cy="-200" r="2.4" fill="${BEAST_INK}" stroke="none"/><path d="M-50 -188 Q-44 -184 -38 -188" fill="none" stroke-width="2.5"/>`, `centaur ${o.cls || ''}`);
}
// Pan: big, shaggy and wild (Katie, 2026-11-28): goat legs thick with fur, curling horns, a wild mane and a long ragged beard,
// playing his pipes. Feet at (0, 0), about 215 tall before scaling.
function panSvg(x, s = 1) {
  const fur = '#6b4a2a', furLt = '#8a6238', skin = '#d99a74', hair = '#4a3020';
  // a ragged fringe of fur along a leg: zigzags out from the line between two points
  const tufts = (x0, y0, x1, y1, n, side) => { let d = `M${x0} ${y0}`; for (let k = 1; k <= n; k++) { const t = k / n, px = x0 + (x1 - x0) * t, py = y0 + (y1 - y0) * t, mid = (k - .5) / n; d += ` L${(x0 + (x1 - x0) * mid + side * 12).toFixed(1)} ${(y0 + (y1 - y0) * mid + 3).toFixed(1)} L${px.toFixed(1)} ${py.toFixed(1)}`; } return `<path d="${d}" fill="${fur}"/>`; };
  return eg(x, EGROUND, s, `
    ${elimb('M-12 -86 L-24 -50 L-10 -26 L-16 -4', 15, fur)}${elimb('M12 -86 L4 -50 L18 -26 L12 -4', 15, fur)}
    ${tufts(-34, -90, -26, -40, 5, -1)}${tufts(22, -90, 16, -40, 5, 1)}${tufts(-24, -48, -14, -14, 3, -1)}${tufts(16, -48, 24, -14, 3, 1)}
    <path d="M-26 -6 L-6 -6 L-8 2 L-26 2 Z M4 -6 L24 -6 L22 2 L4 2 Z" fill="#2a1a10"/>
    <path d="M-36 -78 L-30 -98 L-20 -84 L-12 -100 L-2 -84 L8 -100 L16 -84 L26 -98 L34 -78 C20 -70 -22 -70 -36 -78 Z" fill="${fur}"/>
    <path d="M-20 -96 L16 -96 L18 -150 L-18 -150 Z" fill="${skin}"/>
    <path d="M-10 -140 l4 8 l4 -8 l4 8 l4 -8 M-12 -124 l4 8 l4 -8 l4 8 l4 -8 l4 8" fill="none" stroke="${hair}" stroke-width="2.5"/>
    ${elimb('M-16 -142 L-34 -152', 10, skin)}${elimb('M16 -142 L-24 -160', 10, skin)}
    <path d="M-22 -184 L-40 -196 L-30 -178 L-50 -180 L-34 -166 L-52 -156 L-32 -152 L-44 -136 L-24 -144 L-18 -130 L-8 -150 Z" fill="${hair}"/>
    <path d="M22 -184 L40 -198 L32 -178 L52 -182 L36 -166 L54 -158 L34 -152 L46 -136 L26 -144 L20 -130 L10 -150 Z" fill="${hair}"/>
    <path d="M-14 -192 C-30 -222 -52 -222 -50 -200 C-48 -188 -36 -190 -38 -200 M14 -192 C30 -222 52 -222 50 -200 C48 -188 36 -190 38 -200" fill="none" stroke="#e8dcc0" stroke-width="7"/>
    <path d="M-14 -192 C-30 -222 -52 -222 -50 -200 C-48 -188 -36 -190 -38 -200 M14 -192 C30 -222 52 -222 50 -200 C48 -188 36 -190 38 -200" fill="none" stroke="${BEAST_INK}" stroke-width="2" opacity=".5"/>
    <circle cx="0" cy="-174" r="21" fill="${skin}"/>
    <path d="M-22 -180 L-26 -196 L-14 -188 L-10 -204 L-2 -190 L6 -206 L10 -190 L20 -200 L20 -184 L28 -186 L22 -174 C14 -190 -14 -192 -22 -180 Z" fill="${hair}"/>
    <path d="M-17 -166 C-20 -144 -14 -126 -10 -112 L-6 -122 L-2 -108 L2 -120 L6 -106 L10 -120 L14 -112 C18 -128 20 -146 17 -166 C8 -158 -8 -158 -17 -166 Z" fill="${hair}"/>
    <path d="M-12 -184 L-3 -180 M14 -184 L5 -180" stroke-width="3.5"/>
    <path d="M-9 -177 Q-5 -173 -1 -177 M5 -177 Q9 -173 13 -177" fill="none" stroke-width="2.5"/>
    <g class="pipes" transform="translate(-54 -172)">${[0, 1, 2, 3, 4, 5].map(k => `<rect x="${k * 7}" y="0" width="7" height="${36 - k * 4}" fill="#c9a14a"/>`).join('')}<path d="M0 10 H42" stroke-width="2"/></g>`, 'pan');
}
const musicNotes = (x, y) => `<g class="notes-float">${['♪', '♫', '♪', '♬'].map((n, k) => `<text x="${x + k * 34}" y="${y - (k % 2) * 30}" style="animation-delay:${k * .45}s">${n}</text>`).join('')}</g>`;
// Amalthea, the goat who nursed baby Zeus: a big, kind white goat with one horn, in a party hat.
function amaltheaSvg(x, s = 1) {
  return eg(x, EGROUND, s, `
    ${elimb('M-50 -60 L-52 -4', 12, '#f3ecd9')}${elimb('M40 -60 L42 -4', 12, '#f3ecd9')}${elimb('M-30 -60 L-34 -4', 12, '#f3ecd9')}${elimb('M58 -60 L60 -4', 12, '#f3ecd9')}
    <path d="M-60 -2 h14 v6 h-14 Z M-42 -2 h14 v6 h-14 Z M34 -2 h14 v6 h-14 Z M52 -2 h14 v6 h-14 Z" fill="#2a1a10"/>
    <path d="M-70 -100 C-74 -140 80 -144 84 -100 C86 -70 70 -56 40 -56 L-40 -56 C-64 -58 -70 -76 -70 -100 Z" fill="#fbf8f0"/>
    <path d="M80 -112 C100 -120 104 -104 92 -96" fill="#fbf8f0"/>
    <path d="M-60 -110 C-80 -140 -100 -150 -112 -144 C-124 -138 -126 -118 -112 -104 C-100 -92 -76 -94 -60 -96 Z" fill="#fbf8f0"/>
    <path d="M-112 -104 C-118 -90 -112 -80 -104 -84" fill="#e8e0cc"/>
    <path d="M-92 -152 C-88 -170 -76 -170 -80 -150" fill="#e8e0cc"/>
    <circle cx="-108" cy="-130" r="5" fill="#fff"/><circle cx="-109" cy="-130" r="2.6" fill="${BEAST_INK}" stroke="none"/>
    <path d="M-122 -114 Q-116 -110 -110 -114" fill="none" stroke-width="2.5"/>
    <path d="M-100 -150 L-96 -186 L-82 -152 Z" fill="#e0517a"/><circle cx="-96" cy="-188" r="5" fill="#fff"/>
    <g class="horn"><path d="M-82 -146 C-70 -176 -48 -190 -30 -186 C-48 -176 -62 -160 -70 -142 Z" fill="#e9c25a"/><path d="M-60 -170 l6 6 M-48 -178 l4 7" stroke-width="2"/></g>`, 'amalthea');
}
// food pouring out of the horn of plenty
function cornucopiaFood() {
  const items = [
    '<circle r="8" fill="#6b4a8a"/><circle cx="9" cy="4" r="8" fill="#6b4a8a"/><circle cx="4" cy="12" r="8" fill="#6b4a8a"/>',   // grapes
    '<circle r="12" fill="#d9534f"/><path d="M0 -12 l3 -6" stroke-width="2.5"/>',   // apple
    '<circle r="11" fill="#b3261e"/><path d="M-4 -11 l4 -4 l4 4" fill="#b3261e"/>',   // pomegranate
    '<path d="M-12 6 C-14 -10 14 -10 12 6 Z" fill="#7a5a8a"/>',   // fig
    '<ellipse rx="22" ry="11" fill="#d9a75a"/><path d="M-10 -6 l4 8 M0 -8 l4 8 M10 -6 l4 8" stroke-width="2"/>',   // bread
    '<path d="M-14 6 L14 6 L10 -10 L-10 -10 Z" fill="#f6f0dc"/>',   // cheese
    '<ellipse rx="5" ry="7" fill="#3f5a2a"/>',   // olive
    '<path d="M-8 14 C-14 0 -10 -14 0 -16 C10 -14 14 0 8 14 Z" fill="#c8743c"/><path d="M-4 -16 L-4 -22 L4 -22 L4 -16" fill="#c8743c"/>',   // amphora of wine
    '<path d="M-10 0 C-10 -12 10 -12 10 0 C10 8 -10 8 -10 0 Z" fill="#f3c94a"/><path d="M-6 -4 h12" stroke="#c9a14a" stroke-width="2"/>',   // honey cake
    '<path d="M-16 0 C-8 -10 8 -10 16 0 C8 8 -8 8 -16 0 Z M16 0 L24 -6 L24 6 Z" fill="#8fb0c8"/>',   // fish
  ];
  // they tumble out of the horn's mouth (which lands near x 610, y 352) into a growing heap
  return `<g class="food">${Array.from({ length: 40 }, (_, k) => {
    const it = items[k % items.length], tx = 640 + (k % 9) * 26 + (k * 7) % 13, ty = EGROUND - 10 - Math.floor(k / 9) * 18;
    return `<g class="morsel" style="--tx:${tx - 610}px;--ty:${ty - 352}px;animation-delay:${(k * .12).toFixed(2)}s" transform="translate(610 352)"><g stroke="${BEAST_INK}" stroke-width="2.5" transform="rotate(${(k * 47) % 360})">${it}</g></g>`;
  }).join('')}</g>`;
}
// Daedalus's tower on Crete, where he made the wings
const towerSvg = (x) => eg(x, EGROUND, 1, `<path d="M-60 0 L-50 -300 L50 -300 L60 0 Z" fill="#d9c9a6"/>${Array.from({ length: 9 }, (_, k) => `<path d="M-56 -${30 + k * 30} H56" stroke="#b9a882" stroke-width="2"/>`).join('')}
  <path d="M-62 -300 h20 v-20 h20 v20 h20 v-20 h20 v20 h20 v-20 h20 v20 h4" fill="#d9c9a6"/><path d="M-22 -260 C-22 -290 22 -290 22 -260 L22 -220 L-22 -220 Z" fill="#3b2a1d"/>`);
// feathered wings, spread, centered on (0, 0)
const wingsPair = (s = 1, cls = '') => eg(0, 0, s, `<g class="wl"><path d="M0 0 C-30 -40 -80 -50 -120 -30 C-100 -20 -96 -10 -80 -6 C-96 2 -88 12 -70 12 C-80 20 -60 28 -30 18 Z" fill="#fbf8f0"/><path d="M-30 -10 l-40 -14 M-36 4 l-40 -6" stroke="#c9bda4" stroke-width="2"/></g>
  <g class="wr"><path d="M0 0 C30 -40 80 -50 120 -30 C100 -20 96 -10 80 -6 C96 2 88 12 70 12 C80 20 60 28 30 18 Z" fill="#fbf8f0"/><path d="M30 -10 l40 -14 M36 4 l40 -6" stroke="#c9bda4" stroke-width="2"/></g>`, cls);
// a flier: wings, and a person (or the Note Beast's face) between them
function flier(id, body, s = 1) {
  return `<g id="${id}" class="flier"><g class="flap">${wingsPair(.9 * s)}</g>${body}</g>`;
}
// a flier's body between the wings (Katie, 2026-11-28: the first ones looked like salt shakers): head, short tunic and belt,
// arms stretched out along the wings, bare legs with sandals hanging below
const smallPerson = (o) => eg(0, 0, 1, `
  ${elimb('M-6 26 L-12 64', 7, '#e2a98a')}${elimb('M6 26 L12 62', 7, '#e2a98a')}
  <path d="M-18 64 h12 v5 h-12 Z M8 62 h12 v5 h-12 Z" fill="#8a5a2b"/>
  ${elimb('M-10 -12 L-44 -22 L-72 -18', 6, '#e2a98a')}${elimb('M10 -12 L44 -22 L72 -18', 6, '#e2a98a')}
  <path d="M-14 -16 L14 -16 L18 30 L-18 30 Z" fill="${o.robe}"/><path d="M-16 8 H16" stroke="#8a5a2b" stroke-width="4"/>
  <circle cx="0" cy="-30" r="13" fill="#e2a98a"/>
  <path d="M-13 -32 C-12 -48 12 -48 13 -32 C7 -38 -7 -38 -13 -32 Z" fill="${o.hair}"/>${o.beard ? `<path d="M-10 -26 C-9 -12 9 -12 10 -26 C5 -21 -5 -21 -10 -26 Z" fill="${o.hair}"/>` : ''}
  <circle cx="-4.5" cy="-31" r="1.8" fill="${BEAST_INK}" stroke="none"/><circle cx="4.5" cy="-31" r="1.8" fill="${BEAST_INK}" stroke="none"/>${o.beard ? '' : '<path d="M-4 -24 Q0 -21 4 -24" fill="none" stroke-width="1.8"/>'}`);
// the whole Note Beast (arms up, as if flapping), centered on (0, 0), for flying with wings
const flyingBeast = () => `<svg x="-80" y="-92" width="160" height="194" viewBox="-60 0 360 436" preserveAspectRatio="xMidYMid meet">${beastFigure('happy', 'cheer', '', { laurel: true }).replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')}</svg>`;

/* ---------- sounds ---------- */
function eTone(freq, t, len, vol = .18, type = 'triangle') {
  const a = audioReady(); if (!a) return;
  const t0 = a.currentTime + t, os = a.createOscillator(), g = a.createGain();
  os.type = type; os.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + .04); g.gain.setValueAtTime(vol, t0 + len * .7); g.gain.exponentialRampToValueAtTime(.0001, t0 + len);
  os.connect(g); g.connect(masterGain); os.start(t0); os.stop(t0 + len + .05); liveNodes.push(os);
  soundingUntil = Math.max(soundingUntil, performance.now() + (t + len + .2) * 1000);
}
// Pan's pipes: a breathy little dance tune
function panTune(when = 0) {
  const tune = [74, 76, 79, 76, 74, 71, 74, 76, 79, 81, 79, 76, 74, 76, 74, 71, 69, 71, 74];
  tune.forEach((m, k) => { const f = 440 * Math.pow(2, (m - 69) / 12); eTone(f, when + k * .22, .2, .14, 'sine'); eTone(f * 2, when + k * .22, .12, .03, 'triangle'); });
}
const hic = (when) => { eTone(520, when, .08, .16, 'square'); eTone(780, when + .05, .06, .1, 'square'); };
const pop = (when) => { const a = audioReady(); if (!a) return; eTone(900, when, .06, .3, 'square'); eTone(300, when + .02, .1, .25, 'sine'); };
const fallWhistle = (when) => { const a = audioReady(); if (!a) return; const t0 = a.currentTime + when, os = a.createOscillator(), g = a.createGain(); os.type = 'sine'; os.frequency.setValueAtTime(1400, t0); os.frequency.exponentialRampToValueAtTime(300, t0 + 1.1); g.gain.setValueAtTime(.12, t0); g.gain.exponentialRampToValueAtTime(.0001, t0 + 1.1); os.connect(g); g.connect(masterGain); os.start(t0); os.stop(t0 + 1.2); liveNodes.push(os); };
const hooves = (when, n = 8) => { for (let k = 0; k < n; k++) footsteps(when + k * .14); };

/* ---------- the endings ---------- */
// a name under each character, so Tom learns who they are (Katie, 2026-11-28)
const etag = (x, y, t) => `<text x="${x}" y="${y}" text-anchor="middle" class="etag">${t}</text>`;
const theseusTag = etag(500, 384, 'Theseus');
const ENDINGS = {
  laurel: { ms: 5600, standard: true, panel: () => beastSvg('happy', { laurel: true }) },
  hydra: {
    ms: 8200, theseus: true,
    scene: () => `${theseusTag}${etag(800, 384, 'The Hydra')}`,
    play(at) {
      const el = id => document.getElementById(id);
      el('bush')?.classList.add('show');
      at(1000, () => el('party')?.classList.add('in'));
      at(2500, () => { el('party')?.classList.add('spot'); el('bush')?.classList.add('scared'); beastSays('Look! Theseus!'); });
      at(3500, () => el('party')?.classList.add('chomp'));
      at(4050, () => { el('bush')?.classList.add('eaten'); beastSays('Gulp!'); if (!hearing()) gulp(); });
      at(5000, () => { beastSays('Yum! Party time!'); balloons(); });
    },
    panel: () => `${beastSvg('happy', { laurel: true })}${hydraSvg()}`,
  },
  satyrs: {
    ms: 10400, theseus: true,
    scene: () => `${theseusTag}<g class="troupe">${satyr(630, 1.55, { cup: true, cls: 's1' })}${satyr(780, 1.45, { armUp: true, cls: 's2' })}${satyr(930, 1.55, { cup: true, cls: 's3' })}${etag(780, 384, 'Satyrs')}
      <g class="carried"><g transform="rotate(-80 790 40)">${nest(theseusSvg(), 700, -55, 190)}</g></g></g>
      <text id="hic" class="hic" x="900" y="110">hic!</text>`,
    play(at) {
      const el = id => document.getElementById(id), sc = el('ending');
      el('bush')?.classList.add('show');
      beastSays('Dance with the satyrs!');
      at(400, () => sc.classList.add('in'));
      if (!hearing()) { panTune(.6); [1.6, 2.9, 4.2].forEach(hic); }
      at(1600, () => sc.classList.add('hic'));
      at(3600, () => { sc.classList.add('spot'); el('bush')?.classList.add('scared'); beastSays('The satyrs spotted Theseus!'); });
      at(4800, () => { el('bush')?.classList.add('eaten'); sc.classList.add('grab'); beastSays('Up he goes!'); });
      at(6600, () => { sc.classList.add('away'); beastSays('Off he goes to their party!'); if (!hearing()) hooves(0, 10); });
      at(8800, () => { beastSays('Hooray!'); balloons(); });
    },
    panel: () => `${beastSvg('happy', { laurel: true })}<svg class="end-pic" viewBox="560 160 400 240">${satyr(640, 1.1, { cup: true })}${satyr(760, 1, { armUp: true })}${satyr(880, 1.1, { cup: true })}</svg>`,
  },
  centaurs: {
    ms: 10400, theseus: true,
    scene: () => `${theseusTag}<g class="troupe">${centaur(660, 1.4, { cup: true, cls: 's1' })}${centaur(880, 1.45, { armUp: true, coat: '#7a5232', hair: '#2a1a10', cls: 's2' })}${etag(770, 384, 'Centaurs')}
      <g class="carried"><g transform="rotate(-80 820 30)">${nest(theseusSvg(), 730, -65, 190)}</g></g></g>`,
    play(at) {
      const el = id => document.getElementById(id), sc = el('ending');
      el('bush')?.classList.add('show');
      beastSays('A party with the centaurs!');
      at(400, () => sc.classList.add('in'));
      if (!hearing()) { hooves(.4, 6); panTune(1.4); }
      at(3400, () => { sc.classList.add('spot'); el('bush')?.classList.add('scared'); beastSays('The centaurs see Theseus!'); });
      at(4600, () => { el('bush')?.classList.add('eaten'); sc.classList.add('grab'); beastSays('Up he goes!'); });
      at(6400, () => { sc.classList.add('away'); beastSays('They gallop off with him!'); if (!hearing()) hooves(0, 12); });
      at(8600, () => { beastSays('Party time!'); balloons(); });
    },
    panel: () => `${beastSvg('happy', { laurel: true })}<svg class="end-pic" viewBox="560 150 420 250">${centaur(660, 1, { cup: true })}${centaur(860, 1, { armUp: true, coat: '#7a5232', hair: '#2a1a10' })}</svg>`,
  },
  icarus: {
    ms: 12000, theseus: true, hideBeast: true,
    scene: () => `<g class="sun-big"><circle cx="760" cy="44" r="40" fill="#f7d14a" stroke="#e0a82a" stroke-width="4"/></g>
      <rect x="0" y="360" width="1000" height="40" fill="#4f8fc4"/>
      ${towerSvg(760)}
      ${flier('fly-beast', flyingBeast(), 1.25)}
      ${flier('fly-daedalus', smallPerson({ robe: '#cfe6f5', hair: '#e6e6e6', beard: true }) + etag(0, 96, 'Daedalus'), .9)}
      ${flier('fly-icarus', smallPerson({ robe: '#f3d98a', hair: '#e0b34a' }) + etag(0, 96, 'Icarus') + `<g class="wax">${[-90, -60, 60, 90].map((wx, k) => `<path d="M${wx} 0 C${wx - 5} 8 ${wx - 5} 14 ${wx} 16 C${wx + 5} 14 ${wx + 5} 8 ${wx} 0 Z" fill="#f6e7a8" stroke="${BEAST_INK}" stroke-width="1.5" style="animation-delay:${k * .2}s"/>`).join('')}</g>`, .9)}
      <g id="feathers">${Array.from({ length: 8 }, (_, k) => `<path class="feather" style="--fx:${(k % 4) * 30 - 45}px;animation-delay:${(k * .12).toFixed(2)}s" d="M0 0 C6 -10 14 -10 16 0 C10 4 4 4 0 0 Z" fill="#fbf8f0" stroke="${BEAST_INK}" stroke-width="1.5" transform="translate(650 70)"/>`).join('')}</g>
      <g id="icarus-splash" class="splash-up"><ellipse cx="690" cy="364" rx="40" ry="10" fill="#fff"/><path d="M664 360 l-10 -36 M690 356 l0 -46 M716 360 l10 -36" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g>`,
    play(at) {
      const sc = document.getElementById('ending');
      beastSays('Fly out of the tower!');
      at(300, () => sc.classList.add('in'));
      if (!hearing()) [.4, 1, 1.6, 2.2].forEach(t => whoosh(t));
      at(2600, () => { sc.classList.add('high'); beastSays('Icarus! Not so close to the sun!'); });
      at(4400, () => { sc.classList.add('melt'); beastSays('Oh no! The wax on his wings is melting!'); });
      at(6400, () => { sc.classList.add('fall'); beastSays('Down he goes!'); if (!hearing()) fallWhistle(0); });
      at(8200, () => { sc.classList.add('splash'); if (!hearing()) splash(0); beastSays('Splash!'); });
      at(9600, () => { beastSays('We flew out of the labyrinth!'); });
    },
    panel: () => `<svg class="end-pic" viewBox="-170 -130 560 280">${flier('', flyingBeast(), 1.25)}<g transform="translate(240 20)">${flier('', smallPerson({ robe: '#cfe6f5', hair: '#e6e6e6', beard: true }), .9)}</g></svg>`,
  },
  pan: {
    ms: 9200, theseus: true, standard: true,
    // Pan stands as tall as the Note Beast; Theseus lays his sword down on the grass before he dances
    scene: () => `${theseusTag}${etag(900, 384, 'Pan')}${panSvg(840, 1.62)}${musicNotes(640, 90)}
      <g class="laid-sword" transform="translate(575 386)" stroke="${BEAST_INK}" stroke-width="2.5" stroke-linejoin="round"><path d="M0 0 L96 -4 L104 0 L96 4 Z" fill="#d9dde2"/><rect x="-8" y="-10" width="8" height="20" rx="2" fill="#c9a14a"/><rect x="-30" y="-4" width="22" height="8" rx="3" fill="#8a5a2b"/></g>
      <g class="dancer unarmed">${nest(theseusSvg(), 470, 150, 240)}</g>`,
    play(at) {
      const el = id => document.getElementById(id), sc = el('ending');
      el('bush')?.classList.add('show');
      beastSays('Pan plays his pipes!');
      at(300, () => sc.classList.add('in'));
      if (!hearing()) { panTune(.5); panTune(4.8); }
      at(3400, () => { el('bush')?.classList.add('scared'); beastSays('Who is in that bush?'); });
      at(4600, () => { el('bush')?.classList.add('gone'); sc.classList.add('dance'); beastSays('Theseus is dancing too!'); });
      at(7000, () => { beastSays('Everybody dance!'); balloons(); });
    },
    panel: () => `${beastSvg('happy', { laurel: true })}<svg class="end-pic" viewBox="690 0 300 400">${panSvg(840, 1.75)}</svg>`,
  },
  amalthea: {
    ms: 9400, theseus: true, standard: true,
    scene: () => `${etag(640, 384, 'Amalthea the goat')}${amaltheaSvg(800, 1.3)}${cornucopiaFood()}<text id="pop" class="hic" x="660" y="150">POP!</text>`,
    play(at) {
      const sc = document.getElementById('ending');
      beastSays('A party with Amalthea!');
      at(300, () => sc.classList.add('in'));
      at(2600, () => { sc.classList.add('pop'); if (!hearing()) pop(0); beastSays('Her horn popped off!'); });
      at(3400, () => { sc.classList.add('pour'); beastSays('The horn of plenty!'); });
      at(6600, () => { beastSays('Grapes! Bread! Figs! Cheese! Yum!'); balloons(); });
    },
    panel: () => `${beastSvg('happy', { laurel: true })}<svg class="end-pic" viewBox="560 150 420 250">${amaltheaSvg(800, 1.1)}</svg>`,
  },
};
// Which endings this mode uses, and the next one: never one already used until all have been (state.endingBag).
function pickEnding() {
  const mode = state.loseEnding === 'theseus' ? 'theseus' : 'standard';
  const all = Object.keys(ENDINGS).filter(k => ENDINGS[k][mode]);
  let bag = (state.endingBag?.[mode] || []).filter(k => all.includes(k));
  if (!bag.length) bag = all.filter(k => k !== state.lastEnding || all.length === 1);
  const pick1 = bag[Math.floor(Math.random() * bag.length)];
  state.endingBag = { ...(state.endingBag || {}), [mode]: bag.filter(k => k !== pick1) };
  state.lastEnding = pick1;
  save();
  return pick1;
}
// Start the chosen ending: its picture goes over the stage and its timeline runs while he celebrates.
function playEnding(key) {
  const e = ENDINGS[key], box = document.getElementById('ending');
  if (box) { box.className = `ending ending-${key}`; box.innerHTML = e.scene ? `<svg viewBox="0 0 1000 400" preserveAspectRatio="xMidYMax meet">${e.scene()}</svg>` : ''; }
  if (e.hideBeast) document.getElementById('runner')?.classList.add('gone');
  const g = game, at = (ms, fn) => setTimeout(() => { if (game === g && game.phase === 'celebrate') fn(); }, ms);
  e.play?.(at);
}
