/* Five trade Labors from the classical world (Katie, 2026-12-08): copper from Cyprus to Crete, olive oil from Athens to the Black Sea,
   purple cloth from Tyre to the king of Persia, tin from Britain with Pytheas, and Egypt's grain to Rome.
   Same rules as the others: whole bodies, true sizes, everybody and every place named, the ending hidden until it's reached.
   Big sky moments (Tom loves Iris's rainbow and Medusa's twilight): a storm that ends in a rainbow, sunsets, starry nights with the
   Great Bear, fog, a sandstorm, a volcano glowing in the dark. They're driven by beat classes: fx-dusk, fx-night, fx-dawn, fx-day,
   fx-storm, fx-calm, fx-fog, fx-sand, fx-clear (each stays on once passed, so a later class turns an earlier effect off). */

/* ---------- the skies ---------- */
const fxStars = (n = 60) => Array.from({ length: n }, (_, k) => `<path transform="translate(${(k * 173) % 1000} ${8 + (k * 61) % 170}) scale(${.3 + (k % 4) * .15})" d="M0 -8 L2 -2 L8 -2 L3 2 L5 8 L0 4 L-5 8 L-3 2 L-8 -2 L-2 -2 Z" fill="#fff6d4"/>`).join('');
const GREAT_BEAR = [[600, 40], [650, 50], [696, 44], [736, 58], [752, 100], [812, 108], [822, 68]];
// everything behind the world: the sun (which can set), a dusk sky, a night sky with stars and the Great Bear, storm clouds,
// a dawn glow, a rainbow and a sandy haze. o.sun = [x, y]
function fxBack(o = {}) {
  const [sx, sy] = o.sun || [860, 62];
  return `<defs><linearGradient id="fx-dusk-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3a8a"/><stop offset=".55" stop-color="#d9708a"/><stop offset="1" stop-color="#ffc070"/></linearGradient>
    <linearGradient id="fx-night-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1440"/><stop offset="1" stop-color="#2a3f80"/></linearGradient>
    <linearGradient id="fx-dawn-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ab8e8"/><stop offset=".6" stop-color="#f7b8c8"/><stop offset="1" stop-color="#ffe0a0"/></linearGradient>
    <linearGradient id="fx-storm-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4250"/><stop offset="1" stop-color="#7a8494"/></linearGradient>
    <linearGradient id="fx-sand-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9884a"/><stop offset="1" stop-color="#f0c080"/></linearGradient></defs>
    <rect class="j6-fx j6-dawn" width="1000" height="300" fill="url(#fx-dawn-g)"/><rect class="j6-fx j6-dusk" width="1000" height="300" fill="url(#fx-dusk-g)"/>
    <g class="j6-sun"><circle cx="${sx}" cy="${sy}" r="40" fill="#fff6c4"/><circle cx="${sx}" cy="${sy}" r="30" fill="#f7d14a" stroke="#e0a82a" stroke-width="3"/></g>
    <g class="j6-fx j6-night"><rect width="1000" height="300" fill="url(#fx-night-g)"/>${fxStars()}<path d="M${GREAT_BEAR.map(p => p.join(' ')).join(' L')} L${GREAT_BEAR[3].join(' ')}" fill="none" stroke="#b8cdf5" stroke-width="2" stroke-dasharray="5 5"/>${GREAT_BEAR.map(([a, b]) => `<path transform="translate(${a} ${b})" d="M0 -9 L2.5 -2.5 L9 -2.5 L3.5 2 L5.5 9 L0 4.5 L-5.5 9 L-3.5 2 L-9 -2.5 L-2.5 -2.5 Z" fill="#fffbe0"/>`).join('')}<text x="720" y="136" text-anchor="middle" class="place-name sky-name">The Great Bear</text><path d="M180 50 C160 56 154 82 172 94 C150 98 130 80 138 60 C144 46 164 42 180 50 Z" fill="#fff6c4"/></g>
    <g class="j6-fx j6-storm"><rect width="1000" height="300" fill="url(#fx-storm-g)"/>${[[60, 20], [300, 10], [560, 26], [800, 6]].map(([a, b]) => jcloud(a, b, 2.2, '#5a6270')).join('')}</g>
    <g class="j6-fx j6-rainbow">${['#e0404a', '#f0902a', '#f7d14a', '#5fb84a', '#3f8fd9', '#4a4aa8', '#8a4ab8'].map((c, k) => `<path pathLength="1" d="M${120 + k * 16} 260 C${160 + k * 16} ${-60 + k * 18} ${840 - k * 16} ${-60 + k * 18} ${880 - k * 16} 260" fill="none" stroke="${c}" stroke-width="17" stroke-opacity=".85" style="transition-delay:${k * .12}s"/>`).join('')}</g>
    <rect class="j6-fx j6-sandsky" width="1000" height="300" fill="url(#fx-sand-g)"/>`;
}
// everything in front: a dark-blue night over the world, rain and lightning, fog, blowing sand
const fxFront = () => `<rect class="j6-fx j6-dim" width="1000" height="300" fill="#0b1440"/>
  <g class="j6-fx j6-rain">${Array.from({ length: 70 }, (_, k) => `<path d="M${(k * 149) % 1060 - 40} ${-20 - (k * 37) % 120} l-10 30" stroke="#cfe0f0" stroke-width="2.5" stroke-linecap="round" style="animation-delay:-${(k % 9) * .1}s"/>`).join('')}</g>
  <g class="j6-fx j6-flash"><rect width="1000" height="300" fill="#fff" class="flash-sky"/><path d="M640 0 L600 70 L630 70 L580 160 L660 60 L628 60 L670 0 Z" fill="#fff6a0" stroke="#e0c040" stroke-width="3"/></g>
  <g class="j6-fx j6-fog">${[[-100, 60, 700], [300, 120, 800], [-200, 170, 900], [400, 220, 700], [0, 260, 1100]].map(([a, b, w], k) => `<ellipse class="fog-band f${k % 3}" cx="${a + w / 2}" cy="${b}" rx="${w / 2}" ry="46" fill="#eef2f6" fill-opacity=".85"/>`).join('')}</g>
  <g class="j6-fx j6-sand"><rect width="1000" height="300" fill="#d99a50" fill-opacity=".45"/>${Array.from({ length: 40 }, (_, k) => `<path class="sand-streak" d="M${(k * 211) % 1100 - 50} ${10 + (k * 53) % 280} h${30 + (k % 4) * 16}" stroke="#f3d8a0" stroke-width="${2 + k % 3}" stroke-linecap="round" style="animation-delay:-${(k % 7) * .15}s"/>`).join('')}</g>`;

/* ---------- shared bits ---------- */
// land that ends at a harbour on its right (x0 = where the water starts), and land that starts at a shore on its left
const landTo = (x0, c = '#b8c47a', e = '#8a9a52') => `<path d="M-300 ${GROUND} H${x0} C${x0 + 60} ${GROUND} ${x0 + 90} 300 ${x0 + 104} 340 H-300 Z" fill="${c}" stroke="${e}" stroke-width="3"/>`;
const landFrom = (x0, c = '#b8c47a', e = '#8a9a52', to = 4400) => `<path d="M${x0 - 110} 336 C${x0 - 90} 290 ${x0 - 60} ${GROUND + 4} ${x0 + 10} ${GROUND} H${to} V336 Z" fill="${c}" stroke="${e}" stroke-width="3"/>`;
const pier = (x, w = 150) => jg(x, GROUND, 1, `<path d="M0 0 H${w} V10 H0 Z" fill="#a87b4a"/>${Array.from({ length: Math.floor(w / 30) + 1 }, (_, k) => `<path d="M${k * 30 + 4} 10 V60" stroke-width="7"/><path d="M${k * 30 + 4} 10 V60" stroke="#7a5232" stroke-width="3"/>`).join('')}`);
const amphora = (x, y, s = 1, c = '#c96a3a') => jg(x, y, s, `<path d="M-6 -60 C-8 -52 -16 -48 -16 -36 C-16 -16 -6 -6 0 0 C6 -6 16 -16 16 -36 C16 -48 8 -52 6 -60 Z" fill="${c}"/><path d="M-6 -62 H6 V-58 H-6 Z" fill="#8a4a2a"/><path d="M-6 -58 C-14 -58 -14 -48 -10 -46 M6 -58 C14 -58 14 -48 10 -46" fill="none" stroke-width="2.5"/><path d="M-13 -36 C-6 -32 6 -32 13 -36" fill="none" stroke="#f3d9a0" stroke-width="2"/>`);
const sack = (x, y, s = 1, c = '#e0cfa0') => jg(x, y, s, `<path d="M-18 0 C-22 -14 -18 -28 -10 -32 L-12 -40 L0 -36 L12 -40 L10 -32 C18 -28 22 -14 18 0 Z" fill="${c}"/><path d="M-10 -32 C-4 -30 4 -30 10 -32" fill="none" stroke="#8a6a3a" stroke-width="2.5"/>`);
const bale = (x, y, s = 1, c = '#7a2a8a') => jg(x, y, s, `<path d="M-22 0 V-26 H22 V0 Z" fill="${c}"/><path d="M-22 -13 H22 M-8 -26 V0 M8 -26 V0" stroke="#f3c94a" stroke-width="2.5"/>`);
const goldCoins = '<circle cx="-6" cy="0" r="6" fill="#f3c94a"/><circle cx="5" cy="-3" r="6" fill="#f7d14a"/><circle cx="2" cy="6" r="6" fill="#e0b030"/>';
// a dolphin leaping, facing right
const dolLeap = (x, y, s = 1, q = -20) => `<g class="dolphin-leap" transform="translate(${x} ${y}) scale(${s}) rotate(${q})">${dolphinPic}</g>`;

/* ========== Copper from Cyprus ========== */
const CU = { sail: 1200, land: 3080 };
// an ingot shaped like a stretched-out ox hide, lying flat (copper was traded in these all over the Bronze Age sea)
const oxhide = (x, y, s = 1, hot) => jg(x, y, s, `<path d="M-40 -14 L-28 -10 C-10 -7 10 -7 28 -10 L40 -14 L35 -4 C33 -1 33 2 35 5 L40 13 L28 10 C10 7 -10 7 -28 10 L-40 13 L-35 5 C-33 2 -33 -1 -35 -4 Z" fill="${hot ? '#f06a2a' : '#c8733a'}"/><path d="M-24 -4 C-8 -2 8 -2 24 -4" fill="none" stroke="${hot ? '#ffd060' : '#e8a070'}" stroke-width="3"/>`);
const oxStack = (x, y, n = 4) => Array.from({ length: n }, (_, k) => oxhide(x + (k % 2) * 6, y - k * 9, 1)).join('');
const malachite = '<path d="M-16 0 C-18 -10 -10 -16 -4 -12 C0 -20 12 -18 14 -10 C20 -8 20 0 16 2 Z" fill="#3fa86a"/><path d="M-8 -6 q4 -3 8 0 M4 -10 q3 -2 6 1" fill="none" stroke="#1f6a3a" stroke-width="2"/>';
const pickaxe = '<path d="M-4 30 L4 -30" stroke-width="7"/><path d="M-4 30 L4 -30" stroke="#a87b4a" stroke-width="3.500"/><path d="M-22 -26 C-8 -38 16 -38 28 -24 C14 -30 -6 -30 -22 -26 Z" fill="#8a8f98"/>';
const copperMine = (x) => jg(x, GROUND, 1, `<path d="M-150 0 C-130 -120 70 -150 160 0 Z" fill="#a8926a"/><path d="M-100 -40 l20 -10 M40 -70 l24 -6 M80 -30 l18 -8" stroke="#3fa86a" stroke-width="7"/><path d="M-30 0 V-60 C-30 -86 30 -86 30 -60 V0 Z" fill="#2a1e18"/><path d="M-36 0 V-66 H36 V0 M-40 -66 H40" fill="none" stroke-width="9"/><path d="M-36 0 V-66 H36 V0 M-40 -66 H40" fill="none" stroke="#a87b4a" stroke-width="5"/><path d="M-20 0 C-22 -10 -12 -16 -4 -12 C2 -20 14 -16 14 -6 V0 Z" fill="#3fa86a"/>`);
const furnace = (x, hot) => jg(x, GROUND, 1, `<path d="M-44 0 C-48 -70 48 -70 44 0 Z" fill="#b8703a"/><path d="M-10 -70 H10 V-60 H-10 Z" fill="#8a4a24"/><path d="M-16 0 V-20 C-16 -32 16 -32 16 -20 V0 Z" fill="#3a1a10"/><g class="flame"><path d="M0 -2 C-14 -6 -12 -18 -4 -26 C-2 -18 2 -18 4 -24 C14 -16 12 -4 0 -2 Z" fill="#f7a030"/></g><g class="smoke"><circle cx="2" cy="-86" r="9" fill="#c9c4bc" stroke-width="2"/><circle cx="10" cy="-104" r="12" fill="#d9d5cc" stroke-width="2"/><circle cx="4" cy="-126" r="14" fill="#e8e4dc" stroke-width="2"/></g>${hot ? '' : ''}`);
// Minoan Cretans: men in kilts with long black curls, women in tiered skirts
const minoanMan = (x, y, s, arms, hold) => worker(x, y, s, { tunic: '#f3e2b4', trim: '#3f6fa8', belt: '#b8322a', skin: '#b8704a', hair: '#1d1712', arms, hold,
  back: '<path d="M-18 -170 C-30 -150 -26 -120 -30 -104 M18 -170 C30 -150 26 -120 30 -104 M-12 -172 C-22 -146 -18 -120 -20 -108" fill="none" stroke="#1d1712" stroke-width="8"/>' });
const minoanLady = (x, y, s, arms, hold) => dame(x, y, s, { hair: '#1d1712', long: 60, skin: '#e8b98c', arms, hold, trim: '#3f6fa8',
  over: '<path d="M-17 -84 C-6 -80 6 -80 17 -84 L20 -66 C8 -62 -8 -62 -20 -66 Z" fill="#3f6fa8"/><path d="M-20 -66 C-8 -62 8 -62 20 -66 L24 -46 C8 -42 -8 -42 -24 -46 Z" fill="#f3c94a"/><path d="M-24 -46 C-8 -42 8 -42 24 -46 L29 -26 C10 -22 -10 -22 -29 -26 Z" fill="#b8322a"/><path d="M-29 -26 C-10 -22 10 -22 29 -26 L32 -8 C12 -2 -12 -2 -32 -8 Z" fill="#3f6fa8"/>', gown: '#f3e2b4' });
const labrys = '<path d="M0 34 V-44" stroke-width="7"/><path d="M0 34 V-44" stroke="#8a5a2b" stroke-width="3.500"/><path d="M0 -36 C-14 -46 -30 -40 -32 -24 C-30 -12 -14 -8 0 -18 C14 -8 30 -12 32 -24 C30 -40 14 -46 0 -36 Z" fill="#d9a43a"/>';
const cauldron = (x, y, s = 1) => jg(x, y, s, `<path d="M-40 -50 C-44 -10 -20 6 0 6 C20 6 44 -10 40 -50 Z" fill="#c9883a"/><path d="M-44 -54 H44 V-46 H-44 Z" fill="#d9a04a"/><path d="M-40 -54 C-56 -66 -56 -40 -42 -40 M40 -54 C56 -66 56 -40 42 -40" fill="none" stroke-width="4"/><path d="M-30 -28 C-10 -22 10 -22 30 -28" fill="none" stroke="#f3c94a" stroke-width="3"/>`);
// the palace of Knossos: red columns wider at the top, black capitals, painted walls and the stone horns along the roof
const knossosPal = (x, y) => jg(x, y, 1, `<path d="M-260 0 V-150 H260 V0 Z" fill="#f3e2c0"/><path d="M-260 -150 H260 V-164 H-260 Z" fill="#b8322a"/><path d="M-120 -164 V-230 H200 V-164 Z" fill="#f7ead0"/><path d="M-120 -230 H200 V-242 H-120 Z" fill="#b8322a"/>
  ${[-230, -150, -70, 10, 90, 170, 240].map(a => `<path d="M${a - 9} 0 L${a - 13} -96 H${a + 13} L${a + 9} 0 Z" fill="#b8322a"/><ellipse cx="${a}" cy="-102" rx="18" ry="7" fill="#1d1712"/><path d="M${a - 20} -108 H${a + 20} V-116 H${a - 20} Z" fill="#1d1712"/>`).join('')}
  <path d="M-250 -146 H250 V-122 H-250 Z" fill="#3f8fbf"/><path d="M-250 -134 ${Array.from({ length: 25 }, () => 'q10 -10 20 0').join(' ')}" fill="none" stroke="#f3e2c0" stroke-width="3"/>
  <g transform="translate(40 -196)"><path d="M-60 -20 C-40 -34 20 -34 40 -22 C54 -22 62 -14 60 -6 L44 -2 L40 14 H30 L28 2 L-30 2 L-34 14 H-44 L-46 0 C-58 -4 -64 -12 -60 -20 Z" fill="#b8322a" stroke-width="2"/><path d="M48 -24 C56 -34 66 -34 70 -28 M52 -22 C60 -28 66 -26 68 -22" fill="none" stroke="#f3e2c0" stroke-width="2.5"/><path d="M-30 -36 C-24 -52 -10 -54 -4 -40" fill="none" stroke="#e8b98c" stroke-width="4"/></g>
  ${[-240, -170, -100, -30, 40, 110, 180, 250].map(a => `<path d="M${a - 14} -164 V-180 C${a - 8} -176 ${a - 4} -172 ${a} -172 C${a + 4} -172 ${a + 8} -176 ${a + 14} -180 V-164 Z" fill="#f3ecd9"/>`).join('')}`);
// pirates: three whole, properly drawn sailors with headscarves (no crowd of tiny people), shaking fists, in a dark ship
const pirateMan = (x, k) => worker(x, -60, .66, { tunic: ['#5a2a2a', '#2a3a5a', '#4a4a2a'][k], trim: '#f3c94a', belt: '#1d1712', skin: ['#c98a5a', '#e0a882', '#b8704a'][k], hair: '#1d1712', beard: k === 1 ? '' : '#1d1712',
  hat: `<path d="M-21 -166 C-22 -188 22 -188 21 -166 Z" fill="${['#b8322a', '#1d1712', '#3f6fa8'][k]}"/><path d="M20 -172 L34 -160 L26 -156 Z" fill="${['#b8322a', '#1d1712', '#3f6fa8'][k]}"/>`,
  arms: k === 1 ? ['M-18 -126 L-36 -150 L-30 -178', 'M18 -126 L36 -150 L30 -178'] : ['M-18 -126 L-36 -104 L-30 -84', 'M18 -126 L38 -150 L34 -180'] });
const pirates = (cls) => trireme(0, 0, 1, { hull: '#2b2b2f', dark: '#151515', trim: '#b8322a', eye: '#b3261e', crew: [-110, 0, 110].map((k, i) => pirateMan(k, i)).join(''), cls });
const tinRow = (n, x0, y, f) => Array.from({ length: n }, (_, k) => f(x0 + k * 34, y)).join('');

JOURNEYS.copper = {
  intro: 'Cyprus is the island of copper! Note Beast must carry a shipload of copper across the sea to Crete, where the smiths turn it into bronze.',
  title: 'Copper from Cyprus', aria: 'Note Beast visiting a copper mine and furnace on Cyprus, then sailing through a storm and past pirates to the palace of Knossos on Crete',
  sky: ['#7cc4ee', '#fdeecb'], sight: 'Crete is in sight!', done: 'Note Beast brought the copper to Crete!', mood: 'happy', pace: lingerAtEnd(.84, .9),
  walkerAt: p => { const x = travelerX(p); return x < CU.sail || x >= CU.land; },
  travelerKey: p => { const x = travelerX(p); return p >= 1 ? 'home' : x < CU.sail ? 'walk' : x >= CU.land ? 'land' : 'sail'; },
  traveler: p => { const k = JOURNEYS.copper.travelerKey(p);
    if (k === 'walk' || k === 'land') return walkerSvg();
    if (k === 'home') return walkerSvg('', { pose: 'up' });
    return deckShip({ kind: 'bronze', sail: '#fbf3dc', stripe: true, aboard: `${tinRow(5, 150, 196, (a, b) => oxhide(a, b, .8))}${tinRow(4, 166, 188, (a, b) => oxhide(a, b, .8))}${sailorMan(190, 203, .64, { tunic: '#d9a15a', hair: '#1d1712', arms: ['M-18 -126 L-36 -104 L-26 -76', 'M18 -126 L36 -146 L46 -170'] })}${sailorMan(400, 203, .64, { arms: ['M-18 -126 L-40 -100 L-52 -74', 'M18 -126 L34 -104 L20 -80'] })}${onDeck(walkerSvg('', { pose: 'reach' }))}` }); },
  beats: [[400, 'cu1', 'Cyprus! Miners dig green rocks out of the hill. There’s copper inside!', () => [0, .35, .7].forEach(t => eTone(1500, t, .06, .2, 'square'))],
    [600, 'cu2', 'Into the hot furnace! The rocks melt into shiny copper.', () => { const a = audioReady(); if (a) noiseBurst(a.currentTime, 1.2, 300, 900, .3, .6); }],
    [720, 'hit1', 'Pour it into a mold… an ingot shaped like an ox hide!', () => { const a = audioReady(); if (a) noiseBurst(a.currentTime, .6, 2000, 600, .3, .7); }],
    [900, 'cu4', 'Load the ingots onto the ship. Off to Crete!'], [CU.sail, 'cu-sail', 'Hoist the sail!', () => splash(.1)],
    [1420, 'cu6', 'Dolphins! They race alongside the ship.', () => splash(.2)],
    [1640, 'fx-storm', 'Oh no, a STORM! Hold on tight!', () => { const a = audioReady(); if (a) { noiseBurst(a.currentTime, 2.4, 200, 900, .5, 1.2); noiseBurst(a.currentTime + .8, .9, 120, 60, .7, .6, 'lowpass'); } }],
    [2060, 'fx-calm', 'The storm is over… and look! A RAINBOW!', () => [60, 64, 67, 72].forEach((m, k) => tone(m, k * .2, 1.4, .4))], [2900, 'fx-day', ''],
    [2380, 'cu9', 'Pirates! Pull the oars, quick!', () => giantRoar(.1)], [2620, 'hit2', 'Phew! The ship is too fast for them. Bye-bye, pirates!', () => whoosh(.1)],
    [CU.land, 'cu-land', 'Crete! The island of King Minos.'], [3240, 'cu12', 'The palace of Knossos, with a painted bull on the wall!']],
  back: () => fxBack(),
  far: () => `<path d="M-200 240 C-40 140 160 120 300 170 C420 130 560 140 640 206 H-200 Z" fill="#a9b88a" stroke="#8a9a6a" stroke-width="3"/><path d="M640 210 C700 196 760 196 820 210 Z M1000 210 C1060 180 1140 176 1200 210 Z" fill="#b4bcd0" stroke="#98a2ba" stroke-width="2.5"/><path d="M1320 210 C1400 140 1480 100 1560 120 C1640 104 1720 150 1800 210 Z" fill="#a8b0c8" stroke="#8a94b0" stroke-width="3"/><path d="M1500 116 L1560 120 L1600 108 L1576 130 L1536 132 Z" fill="#fff"/>`,
  world: () => { const [s1, s2] = seas(CU.sail - 120, CU.land + 200), t = (x, s, y = GROUND + 28) => tag(x, y, s);
    return `${jcloud(300, 24)}${jcloud(1200, 18, .9)}${jcloud(2500, 26)}${jcloud(3500, 20, .9)}${gullPic(1100, 70)}${gullPic(1150, 90, .8)}${s1}${s2}
      ${landTo(CU.sail - 300)}${olive(40, GROUND, 1.1)}${goat(150, GROUND, 1.1)}
      ${copperMine(500)}${worker(420, GROUND, .82, { tunic: '#b8a070', hair: '#3b2a1d', beard: '#3b2a1d', arms: ['M-18 -126 L-36 -146 L-30 -170', 'M18 -126 L36 -104 L30 -84'], hold: [pickaxe, null] })}${worker(590, GROUND, .8, { tunic: '#c9b48a', hair: '#5b2a14', arms: ['M-18 -126 L-40 -110 L-50 -96', 'M18 -126 L40 -110 L50 -96'], hold: [`<g transform="translate(46 -2)"><path d="M-30 -6 C-30 14 30 14 30 -6 Z" fill="#c9a86a"/><g transform="translate(-10 -6) scale(.8)">${malachite}</g><g transform="translate(12 -8) scale(.7)">${malachite}</g></g>`, null] })}${t(510, 'A copper mine')}
      ${foe(1, `${furnace(720)}${worker(780, GROUND, .8, { tunic: '#e0b07a', hair: '#1d1712', beard: '#1d1712', arms: ['M-18 -126 L-44 -110 L-60 -96', 'M18 -126 L36 -104 L30 -84'] })}`, `${furnace(720)}<g transform="translate(650 ${GROUND})"><path d="M-30 0 H30 V-10 H-30 Z" fill="#7a6a5a" stroke="${BEAST_INK}" stroke-width="2.5"/></g>${oxhide(650, GROUND - 14, .9, true)}${worker(780, GROUND, .8, { tunic: '#e0b07a', hair: '#1d1712', beard: '#1d1712', arms: ['M-18 -126 L-42 -140 L-60 -150', 'M18 -126 L36 -104 L30 -84'], hold: ['<path d="M-24 -6 C-24 10 4 12 8 -4 Z" fill="#5a4a3a" stroke-width="2.5"/><path d="M-22 4 C-40 20 -60 40 -70 80" fill="none" stroke="#f7a030" stroke-width="8"/>', null] })}`, POW(690, 120, 'SIZZLE!', '#ffb070'))}${t(720, 'The furnace')}
      ${oxStack(860, GROUND)}${worker(940, GROUND, .82, { tunic: '#8fb3cf', hair: '#3b2a1d', arms: ['M-18 -126 L-36 -150 L-24 -176', 'M18 -126 L36 -150 L24 -176'], hold: [`<g transform="translate(12 -10) rotate(-6)">${oxhide(0, 0, .9)}</g>`, null] })}${tag(880, GROUND + 50, 'Copper ingots, shaped like ox hides')}
      ${pier(CU.sail - 400)}<g class="moored-start" transform="translate(${CU.sail - 350} 0)">${deckShip({ kind: 'bronze', stripe: true, aboard: tinRow(5, 150, 196, (a, b) => oxhide(a, b, .8)) })}</g>
      ${dolLeap(1560, 190, .7)}${dolLeap(1650, 210, .6, -10)}${at(1740, 220, .6, dolphinPic)}
      ${isle(1900, 300, 70, '#c9b98a')}${isle(2300, 180, 50, '#b8c48a')}<g transform="translate(2900 228)">${foe(2, `<g class="chaser" transform="scale(-.8 .8)">${pirates('')}</g>${tag(0, -150, 'Pirates!')}`, `<g transform="translate(60 -28) scale(.3)">${pirates('')}</g>${tag(60, -92, 'Bye-bye, pirates!')}`, POW(60, -170, 'PHEW!', '#d6f5c0'))}</g>
      
      ${landFrom(CU.land, '#b8c47a', '#8a9a52')}<g class="moored-end" transform="translate(${CU.land - 600} 0)">${deckShip({ kind: 'bronze', stripe: true })}</g>
      ${olive(3160, GROUND, 1.1)}${cypress(3260, GROUND, 110)}${knossosPal(3700, GROUND)}${tag(3700, GROUND + 28, 'The palace of Knossos')}${olive(4050, GROUND, 1.2)}`; },
  near: () => wavesRun(CU.sail - 100, CU.land - 120, 268),
  front: () => fxFront(),
  arrival: () => `${cauldron(580, GROUND, 1)}${minoanMan(660, GROUND, .84, ['M-18 -126 L-36 -150 L-34 -182', 'M18 -126 L36 -150 L34 -182'], [labrys, null])}${tag(640, 280, 'A bronze smith')}${minoanLady(830, GROUND, .82, ['M-18 -128 L-42 -156 L-40 -196', 'M18 -128 L42 -156 L40 -196'])}${minoanMan(930, GROUND, .82, ['M-18 -126 L-36 -150 L-34 -182', 'M18 -126 L36 -150 L34 -182'])}${tag(890, 296, 'The people of Crete')}${petalsSvg()}${bubbleSvg('Copper! Now we can make bronze!', 640, 330)}`,
  arrive: () => { if (!hearing()) { [0, .4, .8].forEach(t => eTone(1600, t, .08, .25, 'square')); grunt('happy', 1); } },
  step: () => { const x = travelerX(walkProgress()); return x >= CU.sail && x < CU.land ? splash(.35) : footsteps(); },
};

/* ========== Olive oil to the Black Sea ========== */
const BS = { sail: 1200, land: 3110 };
const olivePress = (x, down) => jg(x, GROUND, 1, `<path d="M-60 0 V-30 H60 V0 Z" fill="#b8a88a"/><ellipse cx="0" cy="-30" rx="44" ry="8" fill="#8a7a5a"/><path d="M-20 -34 H20 V-44 H-20 Z" fill="#6a8a3a"/><path d="M-80 0 V-110" stroke-width="12"/><path d="M-80 0 V-110" stroke="#8a5a2b" stroke-width="7"/><path d="M-88 ${down ? -50 : -90} L90 ${down ? -46 : -110}" stroke-width="14"/><path d="M-88 ${down ? -50 : -90} L90 ${down ? -46 : -110}" stroke="#a87b4a" stroke-width="9"/><path d="M78 ${down ? -46 : -110} V${down ? -20 : -84}" stroke-width="3"/><path d="M68 ${down ? -20 : -84} H90 V${down ? 0 : -64} H68 Z" fill="#a39a8a"/>${down ? '<path d="M40 -26 C46 -14 48 -6 52 0" stroke="#c9b030" stroke-width="5" fill="none"/>' : ''}`);
const ladderPicker = (x) => `${jg(x, GROUND, 1, '<path d="M-14 0 L-4 -90 M14 0 L4 -90 M-12 -18 H12 M-10 -36 H10 M-8 -54 H8 M-6 -72 H6" stroke="#a87b4a" stroke-width="5"/>')}${worker(x, GROUND - 40, .66, { tunic: '#d6ecc0', hair: '#5b2a14', arms: ['M-18 -126 L-36 -150 L-34 -176', 'M18 -126 L36 -104 L30 -84'] })}`;
const scythian = (x, y, s, o = {}) => worker(x, y, s, { tunic: '#b8322a', trim: '#f3c94a', belt: '#5b3418', skin: '#e0a882', hair: '#c9883a', beard: '#c9883a', arms: o.arms, hold: o.hold,
  legs: ['M-9 -62 L-13 -34 L-12 -6', 'M9 -62 L13 -34 L12 -6'], feet: '<path d="M-24 2 C-24 -10 -2 -10 -2 2 Z M2 2 C2 -10 24 -10 24 2 Z" fill="#5b3418"/>',
  hat: '<path d="M-20 -164 C-22 -190 -6 -214 10 -222 C6 -206 18 -192 20 -164 Z" fill="#c9a06a"/><path d="M-20 -164 C-8 -170 8 -170 20 -164" fill="none" stroke="#7a4a26" stroke-width="3"/>' });
// Scythian trousers drawn over the legs: striped, tucked into soft boots
const scythLegs = (x, y, s) => jg(x, y, s, [-12, 12].map(k => `<path d="M${k - 9} -64 L${k - 9} -8 H${k + 9} L${k + 9} -64 Z" fill="#3f6fa8"/><path d="M${k - 9} -48 H${k + 9} M${k - 9} -30 H${k + 9}" stroke="#f3c94a" stroke-width="2.5"/>`).join(''));
const scythRider = `<g transform="translate(0 -6)">${scythLegs(0, 34, .9)}</g>`;
const horseOf = (x, y, s, coat = '#9a6a3a', dark = '#6a4424', mane = '#2a1a10', rider = '') => bucephalus(x, y, s, 'stand', rider).replace(/#34302f/g, coat).replace(/#1f1c1c/g, dark).replace(/#14100f/g, mane).replace(/#6a625e/g, '#c9945a');
const wheatField = (x0, x1, y = GROUND) => `<g stroke="${BEAST_INK}" stroke-width="2" stroke-linecap="round">${Array.from({ length: Math.floor((x1 - x0) / 14) }, (_, k) => { const a = x0 + k * 14 + (k % 3) * 3, h = 50 + (k * 7) % 22; return `<path d="M${a} ${y} V${y - h}" stroke="#c9a040" stroke-width="3"/><ellipse cx="${a}" cy="${y - h - 8}" rx="4" ry="10" fill="#f3c94a"/>`; }).join('')}</g>`;
// the temple stands up on the hill behind the walls, drawn first so the walls pass cleanly in front of it
const byzantium = (x) => jg(x, 206, 1, `<path d="M-160 4 C-120 -80 -60 -114 0 -114 C70 -114 130 -80 170 4 Z" fill="#c9c08a"/>${templePic(0, -108, .6)}${cityWall(-110, -44, 220, 34)}${tower(-120, -44, 30, 60)}${tower(100, -44, 30, 60)}`);
const troyRuins = (x) => jg(x, 206, 1, `<path d="M-120 4 C-90 -40 -40 -60 10 -60 C60 -58 100 -30 120 4 Z" fill="#cdbf8a"/><path d="M-70 -30 V-56 H-50 V-40 H-30 V-60 H-10 V-34 H20 V-52 H40 V-30" fill="none" stroke-width="6"/><path d="M-70 -30 V-56 H-50 V-40 H-30 V-60 H-10 V-34 H20 V-52 H40 V-30" fill="none" stroke="#e3d5b4" stroke-width="3"/>`);

JOURNEYS.blacksea = {
  intro: 'Athens makes the best olive oil! Note Beast sails it all the way to the Black Sea, to trade it for wheat. It’s a long way… day and night!',
  title: 'Olive Oil to the Black Sea', aria: 'Note Beast at the olive press in Athens, then sailing through the Hellespont, past Byzantium and across the Black Sea at night to Olbia',
  sky: ['#7cc4ee', '#fdeecb'], sight: 'Olbia is in sight!', done: 'Note Beast traded the olive oil for wheat!', mood: 'happy', pace: lingerAtEnd(.84, .9),
  walkerAt: p => { const x = travelerX(p); return x < BS.sail || x >= BS.land; },
  travelerKey: p => { const x = travelerX(p); return p >= 1 ? 'home' : x < BS.sail || x >= BS.land ? 'walk' : 'sail'; },
  traveler: p => { const k = JOURNEYS.blacksea.travelerKey(p);
    if (k === 'walk') return walkerSvg();
    if (k === 'home') return walkerSvg('', { pose: 'up' });
    return deckShip({ kind: 'merchant', sail: '#fbf3dc', emblem: owlSail, aboard: `${tinRow(8, 150, 203, (a, b) => amphora(a, b, .6))}${sailorMan(200, 203, .64, { tunic: '#cfe6f5', hair: '#8a5a2b', arms: ['M-18 -126 L-36 -104 L-26 -76', 'M18 -126 L30 -100 L10 -84'] })}${onDeck(walkerSvg('', { pose: 'reach' }))}` }); },
  beats: [[300, 'bs1', 'Athens is full of olive trees. Pick the olives!'], [560, 'bs2', 'Into the olive press…'], [640, 'hit1', 'SQUEEZE! Out comes golden olive oil!', () => splash(.05)],
    [820, 'bs4', 'Fill the tall jars, called amphorae. Off to Piraeus, the harbor!'], [BS.sail, 'bs-sail', 'All aboard! To the Black Sea!', () => splash(.1)],
    [1280, 'bs6', 'Past the ruins of Troy, into the Hellespont: a narrow sea!'], [1700, 'bs7', 'Byzantium, a city on a hill, guards the next narrow strait.'],
    [2000, 'fx-dusk', 'The wide Black Sea. The sun is setting…', () => [67, 64, 60].forEach((m, k) => tone(m, k * .4, 1.6, .3))],
    [2280, 'fx-night', 'At night, sailors steer by the stars. Can you see the Great Bear?', () => [72, 76, 79].forEach((m, k) => tone(m, k * .5, 1.6, .25))],
    [2760, 'fx-dawn', 'Good morning! The sun is coming up.', () => [60, 64, 67, 72].forEach((m, k) => tone(m, k * .2, 1, .35))], [2950, 'fx-day', 'Land ahoy!'],
    [BS.land, 'bs-land', 'Olbia! A Greek town far away on the Black Sea.'], [3300, 'bs12', 'Fields of wheat… and Scythian horsemen!', () => footsteps(.1)]],
  back: () => fxBack({ sun: [880, 60] }),
  far: () => `<path d="M-200 220 C0 150 200 160 380 196 C560 150 700 160 820 206 H-200 Z" fill="#a9c48a" stroke="#86a066" stroke-width="3"/><path d="M820 208 C900 190 980 194 1040 208 Z M1240 208 C1300 190 1380 186 1460 208 Z" fill="#b4bcd0" stroke="#98a2ba" stroke-width="2.5"/>`,
  world: () => { const [s1, s2] = seas(BS.sail - 120, BS.land + 200), t = (x, s, y = GROUND + 28) => tag(x, y, s);
    return `${jcloud(400, 24)}${jcloud(1300, 18, .9)}${jcloud(2100, 26)}${jcloud(3400, 20, .9)}${gullPic(1050, 70)}${gullPic(1100, 90, .8)}${s1}
      ${troyRuins(1360)}${tag(1360, 130, 'Troy')}<path d="M1450 206 C1500 180 1600 172 1660 206 Z" fill="#b8c48a" stroke="${BEAST_INK}" stroke-width="2.5"/>${byzantium(1820)}${tag(1820, 96, 'Byzantium')}
      ${s2}${landTo(BS.sail - 300, '#c9c48a', '#9a9a5a')}${[60, 170].map(x => olive(x, GROUND, 1.5)).join('')}${ladderPicker(260)}${worker(140, GROUND, .8, { tunic: '#f3c0a8', hair: '#3b2a1d', beard: '#3b2a1d', arms: ['M-18 -126 L-40 -110 L-50 -96', 'M18 -126 L40 -110 L50 -96'], hold: ['<g transform="translate(46 -2)"><path d="M-26 -6 C-26 12 26 12 26 -6 Z" fill="#c9a86a"/><circle cx="-8" cy="-6" r="4" fill="#4a5a2a"/><circle cx="2" cy="-8" r="4" fill="#3a4a1a"/><circle cx="10" cy="-5" r="4" fill="#4a5a2a"/></g>', null] })}${t(180, 'Picking olives')}
      ${foe(1, olivePress(600, false), olivePress(600, true), POW(600, 110, 'SQUEEZE!', '#f3e07a'))}${worker(500, GROUND, .82, { tunic: '#e0d0f0', hair: '#1d1712', arms: ['M-18 -126 L-36 -150 L-24 -176', 'M18 -126 L36 -150 L24 -176'] })}${t(600, 'The olive press')}
      ${tinRow(4, 760, GROUND, (a, b) => amphora(a, b, .8))}${worker(900, GROUND, .82, { tunic: '#cfe6f5', hair: '#8a5a2b', beard: '#8a5a2b', arms: ['M-18 -126 L-36 -150 L-24 -176', 'M18 -126 L36 -104 L30 -84'], hold: [`<g transform="translate(6 30) rotate(-20)">${amphora(0, 0, .7)}</g>`, null] })}${t(820, 'Amphorae full of oil')}
      ${pier(BS.sail - 400)}<g class="moored-start" transform="translate(${BS.sail - 350} 0)">${deckShip({ kind: 'merchant', emblem: owlSail, aboard: tinRow(8, 150, 203, (a, b) => amphora(a, b, .6)) })}</g>${tag(BS.sail - 330, GROUND - 120, 'Piraeus, the harbor')}
      ${dolLeap(2140, 200, .6)}${at(2600, 190, .5, shipPic)}
      ${landFrom(BS.land, '#c9c48a', '#9a9a5a')}<g class="moored-end" transform="translate(${BS.land - 600} 0)">${deckShip({ kind: 'merchant', emblem: owlSail })}</g>
      ${wheatField(3150, 3480)}${t(3300, 'Fields of wheat')}${jg(3620, GROUND, 1, `<path d="M-110 0 V-90 H110 V0 Z" fill="#f3e2c0"/><path d="M-120 -90 H120 L100 -112 H-100 Z" fill="#c8643a"/><path d="M-20 0 V-50 C-20 -64 20 -64 20 -50 V0 Z" fill="#5b3418"/>`)}${templePic(3800, GROUND - 20, .9)}${tag(3700, GROUND + 28, 'Olbia')}${horseOf(3960, GROUND, .55)}`; },
  near: () => `${wavesRun(BS.sail - 100, BS.land - 120, 268)}<path d="M1240 330 C1300 276 1400 262 1500 262 C1600 262 1660 290 1700 330 Z" fill="#b8c48a" stroke="${BEAST_INK}" stroke-width="3"/>${tag(1460, 296, 'The Hellespont')}`,
  front: () => fxFront(),
  arrival: () => `${horseOf(720, GROUND, .62, '#9a6a3a', '#6a4424', '#2a1a10', '')}${scythian(840, GROUND, .82, { arms: ['M-18 -126 L-36 -150 L-34 -182', 'M18 -126 L36 -150 L34 -182'] })}${scythLegs(840, GROUND, .82)}${tag(760, 280, 'A Scythian horseman')}
    ${tinRow(3, 560, GROUND, (a, b) => sack(a, b, 1))}${tag(594, 296, 'Sacks of wheat')}${petalsSvg(['#f3c94a', '#e0b030', '#fff', '#8fae55'])}${bubbleSvg('Oil for wheat! A fair trade!', 650, 300)}`,
  arrive: () => { if (!hearing()) { footsteps(.2); grunt('happy', 1); } },
  step: () => { const x = travelerX(walkProgress()); return x >= BS.sail && x < BS.land ? splash(.35) : footsteps(); },
};

/* ========== Purple from Tyre to the king of Persia ========== */
const PU = { go: 1100 };
const puPath = x => GROUND - (x > 1150 && x < 1750 ? 60 * Math.sin(Math.PI * (x - 1150) / 600) : 0) - (x > 2800 ? Math.min(40, (x - 2800) * .2) : 0);
const murex = (x, y, s = 1) => jg(x, y, s, '<path d="M-14 0 C-20 -10 -12 -22 0 -24 C12 -22 18 -12 14 0 Z" fill="#d9b8a0"/><path d="M-12 -8 l-8 -4 M-6 -18 l-4 -8 M4 -20 l2 -9 M12 -10 l8 -5 M0 -24 V-32" stroke-width="2.5"/><path d="M-6 -6 C-2 -14 6 -12 6 -6" fill="none" stroke="#8a4a6a" stroke-width="2"/>');
const dyeVat = (x, steam = true) => jg(x, GROUND, 1, `<path d="M-40 0 C-46 -30 -44 -56 -40 -60 H40 C44 -56 46 -30 40 0 Z" fill="#a8703a"/><ellipse cx="0" cy="-60" rx="40" ry="9" fill="#7a2a8a"/><ellipse cx="-10" cy="-61" rx="8" ry="3" fill="#a84ab8" stroke="none"/>${steam ? '<g class="smoke"><path d="M-12 -74 q-8 -10 0 -20 q8 -10 0 -20" fill="none" stroke="#b8a0c0" stroke-width="4"/><path d="M12 -74 q-8 -10 0 -20 q8 -10 0 -20" fill="none" stroke="#b8a0c0" stroke-width="4"/></g>' : ''}`);
const clothLine = (x, w = 220) => jg(x, GROUND, 1, `<path d="M0 0 V-120 M${w} 0 V-120" stroke-width="7"/><path d="M0 0 V-120 M${w} 0 V-120" stroke="#8a5a2b" stroke-width="3"/><path d="M0 -116 Q${w / 2} -104 ${w} -116" fill="none" stroke-width="2"/>${[0, 1, 2].map(k => `<path d="M${18 + k * 66} -112 L${70 + k * 66} -110 L${72 + k * 66} -50 C${54 + k * 66} -44 ${36 + k * 66} -56 ${20 + k * 66} -48 Z" fill="${['#7a2a8a', '#9a3a9a', '#5a1a6a'][k]}"/>`).join('')}`);
const tyreCity = (x) => jg(x, 206, 1, `<path d="M-170 4 C-150 -10 150 -10 170 4 Z" fill="#c9b98a"/>${templePic(66, -58, .6)}${cityWall(-150, -4, 300, 60, '#e3d5b4')}${tower(-160, -4, 34, 90)}${tower(130, -4, 34, 90)}${tower(-20, -4, 34, 100)}`);
const diver = (x, y) => jg(x, y, 1, `<ellipse cx="0" cy="0" rx="26" ry="7" fill="#fff" fill-opacity=".7"/><circle cx="0" cy="-12" r="10" fill="#b8704a"/><path d="M-10 -16 C-10 -26 10 -26 10 -16 Z" fill="#1d1712"/><path d="M8 -4 L30 -22" stroke-width="7"/><path d="M8 -4 L30 -22" stroke="#b8704a" stroke-width="4"/><path d="M22 -34 C22 -20 42 -20 42 -34 Z" fill="#c9a86a"/>`);
const cedar = (x, y, s = 1) => jg(x, y, s, `<path d="M-7 0 L-5 -70 H5 L7 0 Z" fill="#6b4a2a"/>${[[-70, 60], [-110, 48], [-148, 36], [-180, 22]].map(([b, w]) => `<path d="M${-w} ${b + 6} C${-w * .6} ${b - 10} ${w * .6} ${b - 10} ${w} ${b + 6} C${w * .5} ${b + 12} ${-w * .5} ${b + 12} ${-w} ${b + 6} Z" fill="#3f6a3a"/>`).join('')}`);
// a camel (one hump), facing right like Note Beast; o.load is drawn on its back
const camel = (x, y, s = 1, o = {}) => jg(x, y, s, `<path d="M-72 -128 C-80 -110 -82 -94 -80 -80" fill="none" stroke-width="5"/><path d="M-84 -84 C-88 -74 -78 -70 -76 -80 Z" fill="#7a5232"/>
  ${[[-50, '#b88a54'], [46, '#b88a54']].map(([k]) => `<path d="M${k - 7} -96 L${k - 6} -50 L${k - 9} -40 L${k - 6} -4 H${k + 6} L${k + 7} -40 L${k + 4} -50 L${k + 7} -96 Z" fill="#b88a54"/><ellipse cx="${k}" cy="-2" rx="11" ry="4" fill="#8a6a3a"/>`).join('')}
  <path d="M-76 -120 C-80 -146 -50 -150 -30 -150 C-20 -190 20 -192 28 -150 C48 -150 70 -140 72 -118 C74 -98 50 -92 20 -92 H-40 C-66 -92 -74 -102 -76 -120 Z" fill="#d9a868"/><path d="M-30 -150 C-20 -180 16 -182 26 -150" fill="none" stroke="#b88a54" stroke-width="3"/>
  ${[[-34, '#d9a868'], [60, '#d9a868']].map(([k]) => `<path d="M${k - 8} -100 L${k - 7} -52 L${k - 10} -42 L${k - 7} -4 H${k + 7} L${k + 8} -42 L${k + 5} -52 L${k + 8} -100 Z" fill="#d9a868"/><ellipse cx="${k}" cy="-2" rx="12" ry="4.5" fill="#a8824a"/>`).join('')}
  <path d="M56 -134 C78 -128 92 -112 100 -128 C106 -146 104 -170 114 -184 L132 -176 C124 -160 126 -136 118 -112 C106 -90 74 -96 56 -110 Z" fill="#d9a868"/>
  <path d="M110 -186 C112 -200 132 -204 146 -194 L170 -184 C178 -180 178 -168 168 -166 L140 -164 C124 -164 110 -172 110 -186 Z" fill="#d9a868"/><path d="M116 -196 L110 -210 L124 -200 Z" fill="#d9a868"/><circle cx="130" cy="-186" r="3" fill="${BEAST_INK}"/><path d="M124 -192 q6 -4 12 0" fill="none" stroke-width="2"/><path d="M166 -178 l4 2 M160 -168 q6 2 10 -1" fill="none" stroke-width="2"/>${o.load || ''}`);
const camelLoad = (c1 = '#7a2a8a', c2 = '#9a3a9a') => `<path d="M-40 -150 C-20 -168 40 -168 50 -150" fill="none" stroke="#5b3418" stroke-width="5"/>${bale(-40, -128, 1.1, c1)}${bale(36, -128, 1.1, c2)}`;
const ishtarGate = (x, y) => jg(x, y, 1, `<path d="M-170 0 V-170 H170 V0 Z" fill="#2f5fb0"/>${[-170, -150, -130, -110].map(b => `<path d="M-170 ${b} H170" stroke="#24488a" stroke-width="2"/>`).join('')}<path d="M-180 -170 ${Array.from({ length: 12 }, (_, k) => `h${k ? 10 : 0} v-14 h10 v14`).join(' ')} H180" fill="none" stroke-width="3"/><path d="M-176 -184 H176 V-170 H-176 Z" fill="#2f5fb0"/>
  <path d="M-50 0 V-90 C-50 -130 50 -130 50 -90 V0 Z" fill="#3a2a1a"/><path d="M-56 0 V-90 C-56 -138 56 -138 56 -90 V0" fill="none" stroke="#f3c94a" stroke-width="6"/>
  ${[[-115, -40, 1], [115, -40, -1], [-115, -120, 1], [115, -120, -1]].map(([a, b, f], k) => `<g transform="translate(${a} ${b}) scale(${f * .9} .9)"><path d="M-36 0 C-30 -18 20 -20 30 -8 L40 -18 L46 -10 L36 0 L34 16 H26 L24 4 L-20 4 L-24 16 H-32 L-34 2 Z" fill="${k < 2 ? '#f3c94a' : '#f7e0a0'}" stroke-width="2"/>${k < 2 ? '<path d="M30 -8 C36 -24 40 -30 46 -30 M34 -10 C40 -20 48 -22 52 -18" fill="none" stroke="#f7e0a0" stroke-width="3"/>' : '<path d="M30 -8 L40 -30 L44 -18 Z" fill="#f3c94a" stroke-width="2"/><path d="M-36 0 C-44 -6 -48 -16 -44 -22" fill="none" stroke-width="3"/>'}</g>`).join('')}`);
const ziggurat = (x, y) => jg(x, y, 1, `<path d="M-150 0 V-50 H150 V0 Z M-110 -50 V-96 H110 V-50 Z M-70 -96 V-136 H70 V-96 Z" fill="#d9b880"/><path d="M-40 -136 V-166 H40 V-136 Z" fill="#3f8fd9"/><path d="M-10 0 L-10 -136 M10 0 L10 -136" stroke="#a8884a" stroke-width="3"/>`);
// a lamassu: a winged bull with a bearded man's head and a tall crown, standing guard (faces left, to greet whoever comes)
const lamassu = (x, y, s = 1) => jg(x, y, s, `<path d="M64 -110 C86 -104 92 -80 82 -64" fill="none" stroke-width="6"/>${[[-44, '#c9b892'], [50, '#c9b892'], [-28, '#e3d5b4'], [64, '#e3d5b4']].map(([k, c]) => `<path d="M${k - 11} -70 L${k - 10} -10 H${k + 10} L${k + 11} -70 Z" fill="${c}"/><path d="M${k - 13} 0 L${k - 11} -12 H${k + 11} L${k + 13} 0 Z" fill="#a8987a"/>`).join('')}
  <path d="M-60 -120 C-60 -144 70 -146 76 -112 C80 -86 60 -74 30 -72 H-40 C-60 -76 -62 -96 -60 -120 Z" fill="#e3d5b4"/><path d="M-20 -126 C10 -180 80 -190 120 -176 C96 -168 92 -158 112 -150 C86 -146 82 -138 98 -126 C70 -126 40 -120 20 -112 Z" fill="#e8dcc0"/><path d="M8 -132 C40 -164 80 -172 104 -168 M20 -122 C50 -140 74 -144 90 -140" fill="none" stroke="#b8a884" stroke-width="2.5"/>
  <path d="M-48 -114 C-60 -130 -62 -152 -54 -166 L-24 -160 C-30 -146 -30 -130 -26 -118 Z" fill="#e3d5b4"/><path d="M-80 -186 C-82 -206 -46 -210 -40 -186 L-40 -164 C-44 -150 -76 -150 -80 -164 Z" fill="#e3d5b4"/><path d="M-82 -186 H-38 V-214 H-82 Z" fill="#c9b892"/><path d="M-82 -200 H-38 M-82 -207 H-38" stroke="#a8987a" stroke-width="2"/><path d="M-82 -170 C-84 -146 -72 -132 -60 -132 C-48 -132 -40 -146 -42 -168 C-50 -164 -72 -164 -82 -170 Z" fill="#5b4a3a"/><path d="M-80 -160 h36 M-78 -150 h32 M-74 -140 h24" stroke="#3a2e26" stroke-width="2"/><circle cx="-70" cy="-180" r="2.5" fill="${BEAST_INK}"/><path d="M-82 -180 l-4 6 l5 1" fill="none" stroke-width="2"/>`);
const persepolis = (x, y) => jg(x, y, 1, `<path d="M-300 0 V-40 H300 V0 Z" fill="#d9c8a0"/>${Array.from({ length: 8 }, (_, k) => `<path d="M${-280 + k * 20} -${k * 5} h20 v-5" fill="none" stroke="#a8987a" stroke-width="2"/>`).join('')}${[-200, -120, -40, 40, 120, 200].map(a => `<path d="M${a - 8} -40 L${a - 7} -220 H${a + 7} L${a + 8} -40 Z" fill="#efe2c4"/><path d="M${a - 4} -44 V-216 M${a + 3} -44 V-216" stroke="#cdbd9c" stroke-width="1.5"/><path d="M${a - 26} -232 C${a - 30} -222 ${a - 22} -216 ${a - 14} -220 L${a} -214 L${a + 14} -220 C${a + 22} -216 ${a + 30} -222 ${a + 26} -232 Z" fill="#d9c8a0"/>`).join('')}<path d="M-240 -232 H240 V-246 H-240 Z" fill="#c9a86a"/>`);
const immortal = (x, y, s) => persian(x, y, s, { coat: '#3f5fa8', trousers: '#f3c94a', cap: '#f3e2b4', arms: ['M-18 -126 L-36 -110 L-30 -90', 'M18 -126 L36 -146 L40 -178'], hold: [null, spearUp] });

JOURNEYS.purple = {
  intro: 'In Tyre they make purple cloth, the color of kings! Note Beast leads a camel all the way to Persepolis, to bring it to the king of Persia.',
  title: 'Purple for the King', aria: 'Note Beast at the purple dye works of Tyre, then leading a camel past the cedars of Lebanon, through a sandstorm and the gate of Babylon to Persepolis',
  sky: ['#86c4ee', '#fdecc6'], sight: 'Persepolis is in sight!', done: 'Note Beast brought purple to the king!', mood: 'happy', pace: lingerAtEnd(.84, .9),
  pathAt: puPath, walkerAt: () => true,
  travelerKey: p => { const x = travelerX(p); return p >= 1 ? 'home' : x < PU.go ? 'walk' : 'camel'; },
  traveler: p => { const k = JOURNEYS.purple.travelerKey(p);
    if (k === 'walk') return walkerSvg();
    return `${camel(40, 252, .92, { load: camelLoad() })}${walkerSvg('', k === 'home' ? { pose: 'up' } : {})}`; },
  beats: [[300, 'pu1', 'Tyre, the city of purple! Divers bring up spiky sea snails called murex.', () => splash(.1)],
    [520, 'pu2', 'The snails make a purple dye. Pee-yoo, it smells TERRIBLE!', () => grunt('sad', .1)],
    [760, 'pu3', 'Purple cloth, drying in the sun. Only kings can wear it!'], [PU.go - 60, 'pu-go', 'Load the camel! Off to the king of Persia!', () => footsteps(.1)],
    [1300, 'pu5', 'The cedar forests of Lebanon. Mmm, they smell nice!'],
    [1800, 'fx-sand', 'A SANDSTORM! Cover your eyes!', () => windSound(.1, .8)], [2080, 'fx-clear', 'Phew! An oasis, with palm trees and water.', () => splash(.1)],
    [2330, 'pu8', 'Babylon! The blue Ishtar Gate, covered in bulls and dragons!'], [2620, 'pu9', 'The tall tower is called a ziggurat.'],
    [2780, 'pu10', 'Up the Royal Road to Persepolis…', () => footsteps(.1)], [2960, 'pu11', 'Giant winged bulls guard the Gate of All Nations!']],
  back: () => fxBack({ sun: [160, 60] }),
  far: () => `<path d="M-200 230 C0 170 200 180 360 200 C520 150 700 120 860 170 C1020 200 1200 180 1400 200 L1900 210 V600 H-200 Z" fill="#c9c09a" stroke="#a89f78" stroke-width="3"/><path d="M500 160 L560 120 L620 150 Z" fill="#fff" stroke="#c9c0a8" stroke-width="2"/>`,
  world: () => { const at2 = (x, dy = 0) => puPath(x) + dy, t = (x, s, dy = 28) => tag(x, at2(x, dy), s);
    return `${jcloud(500, 24)}${jcloud(1300, 18, .9)}${jcloud(2600, 26)}${jcloud(3600, 20, .9)}
      <path d="M-300 206 H260 C300 220 310 240 300 340 H-300 Z" fill="#4f8fc4" stroke="${BEAST_INK}" stroke-width="3"/>${glints(-280, 240, 216, 250, '#cfe6f5')}${tyreCity(-120)}${tag(-120, 110, 'Tyre')}${diver(140, 236)}${diver(220, 250)}
      ${groundAt(puPath, '#e3cf9a', '#b8a070', 240)}
      ${murex(330, GROUND)}${murex(356, GROUND, .8)}${murex(380, GROUND)}${murex(344, GROUND - 14, .8)}${t(356, 'Murex shells')}
      ${dyeVat(480)}${dyeVat(570)}${worker(640, GROUND, .82, { tunic: '#e3d5b4', trim: '#7a2a8a', hair: '#1d1712', beard: '#1d1712', skin: '#c98a5a', mood: 'sad', arms: ['M-18 -126 L-36 -150 L-14 -160', 'M18 -126 L40 -110 L64 -120'], hold: [null, '<path d="M0 0 L-30 40" stroke-width="7"/><path d="M0 0 L-30 40" stroke="#a87b4a" stroke-width="3.500"/>'] })}${t(526, 'Purple dye')}
      ${clothLine(700, 200)}${t(800, 'Purple cloth, drying')}
      <g class="pu-camp">${camel(PU.go - 200, GROUND, .92, { load: camelLoad() })}</g>${tag(PU.go - 170, GROUND + 46, 'A camel')}
      ${[1200, 1320, 1460, 1580, 1700].map((x, k) => cedar(x, at2(x), .7 + (k % 2) * .15)).join('')}${t(1460, 'The cedars of Lebanon')}
      ${[1820, 1960, 2200].map(x => `<path d="M${x - 120} ${GROUND} C${x - 60} ${GROUND - 40} ${x + 60} ${GROUND - 40} ${x + 120} ${GROUND} Z" fill="#ead3a0" stroke="#c9a870" stroke-width="2.5"/>`).join('')}
      <ellipse cx="2050" cy="${GROUND - 2}" rx="70" ry="10" fill="#6fc0f0" stroke="${BEAST_INK}" stroke-width="2.5"/>${palm(1990, GROUND, 130)}${palm(2110, GROUND, 110, .9)}${palm(2160, GROUND, 140)}${t(2060, 'An oasis')}
      ${ziggurat(2700, GROUND)}${ishtarGate(2480, GROUND)}${tag(2480, GROUND + 28, 'The Ishtar Gate of Babylon')}${tag(2720, GROUND - 180, 'A ziggurat')}${palm(2280, GROUND, 120)}
      ${[2760, 2850].map(x => cypress(x, at2(x), 90)).join('')}
      ${persepolis(3620, at2(3620))}${lamassu(3020, at2(3020), 1)}${tag(3030, at2(3030, 28), 'A lamassu')}${tag(3620, at2(3620, 28), 'Persepolis')}`; },
  front: () => fxFront(),
  arrival: () => `${immortal(640, GROUND, .84)}${tag(610, 296, 'A Persian guard')}<g transform="translate(0 ${-40})">${xerxes(830, GROUND + 40, .82, false)}</g>${tag(870, 296, 'Darius, the King of Kings')}${immortal(960, GROUND, .84)}${petalsSvg(['#7a2a8a', '#f3c94a', '#fff', '#a84ab8'])}${bubbleSvg('Purple! Fit for a king!', 640, 270)}`,
  arrive: () => { if (!hearing()) { trumpet([[60, .2], [64, .2], [67, .2], [72, .8]], .2); grunt('happy', 1); } },
  step: () => footsteps(),
};

/* ========== Tin from Britain, with Pytheas ========== */
const TI = { sail: 1200, land: 3060 };
const pytheas = (x, y, s, arms, hold) => worker(x, y, s, { tunic: '#f3ecd9', trim: '#3f8f6a', belt: '#5b3418', hair: '#8a5a2b', beard: '#8a5a2b', back: capeBack('#3f8f6a', 30), arms, hold, hat: pilos('#c9a06a') });
const pillar = (x, w, h, c = '#a8a090') => `<path d="M${x - w / 2} 216 C${x - w * .5} ${216 - h * .6} ${x - w * .3} ${216 - h} ${x - w * .1} ${216 - h} C${x + w * .2} ${216 - h * .98} ${x + w * .45} ${216 - h * .6} ${x + w / 2} 216 Z" fill="${c}" stroke="${BEAST_INK}" stroke-width="3"/><path d="M${x - w * .2} ${216 - h * .7} l14 10 M${x + w * .1} ${216 - h * .4} l-12 8" stroke="#7a7268" stroke-width="3"/>`;
const roundhouse = (x, y, s = 1) => jg(x, y, s, `<path d="M-60 0 V-40 H60 V0 Z" fill="#c9a87a"/><path d="M-72 -36 L0 -110 L72 -36 Z" fill="#d9b860"/><path d="M-50 -56 L-30 -50 M-30 -76 L-10 -70 M10 -76 L30 -70 M28 -54 L50 -50" stroke="#a8883a" stroke-width="3"/><path d="M-12 0 V-28 H12 V0 Z" fill="#5b3418"/>`);
const briton = (x, y, s, arms, hold, k = 0) => worker(x, y, s, { tunic: ['#5a8a3a', '#b8322a', '#3f6fa8'][k % 3], trim: '#f3c94a', hair: ['#c9683a', '#e0b050', '#6b3a1a'][k % 3], beard: k === 1 ? '' : ['#c9683a', '', '#6b3a1a'][k % 3], skin: '#f0c8a8', arms, hold,
  back: capeBack(['#8a6a3a', '#3f6a3a', '#7a3a2a'][k % 3], 40) + '<path d="M-30 -110 L30 -60 M-30 -80 L20 -40 M0 -120 L36 -90" stroke="#f3e2b4" stroke-opacity=".5" stroke-width="3"/>' });
const tinIngot = (x, y, s = 1) => jg(x, y, s, '<path d="M-22 0 L-16 -16 H16 L22 0 Z" fill="#b8c0c8"/><path d="M-14 -12 H14" stroke="#e8eef4" stroke-width="3"/>');
const stMichael = (x) => `<path d="M${x - 140} 236 C${x - 100} 160 ${x - 40} 120 ${x} 118 C${x + 50} 120 ${x + 100} 170 ${x + 140} 236 Z" fill="#8fa86a" stroke="${BEAST_INK}" stroke-width="3"/>${jg(x, 128, 1, '<path d="M-30 0 V-40 H30 V0 Z" fill="#c9c0a8"/><path d="M-10 -40 V-62 H10 V-40 Z" fill="#c9c0a8"/>')}`;

JOURNEYS.tin = {
  intro: 'Bronze needs tin, and tin comes from far-away Britain! Note Beast sails with Pytheas the explorer, past the edge of the known world.',
  title: 'Tin from Britain', aria: 'Note Beast sailing with Pytheas from Massalia past the Pillars of Heracles, a whale and the fog, to the tin miners of Britain',
  sky: ['#7cc4ee', '#f4f0e0'], sight: 'Britain is in sight!', done: 'Note Beast and Pytheas brought tin from Britain!', mood: 'nervous', pace: lingerAtEnd(.84, .9),
  walkerAt: p => { const x = travelerX(p); return x < TI.sail || x >= TI.land; },
  travelerKey: p => { const x = travelerX(p); return p >= 1 ? 'home' : x < TI.sail || x >= TI.land ? 'walk' : 'sail'; },
  traveler: p => { const k = JOURNEYS.tin.travelerKey(p);
    if (k === 'walk') return walkerSvg() + (travelerX(p) >= TI.land ? `${pytheas(470, 252, .84)}${tag(470, 294, 'Pytheas')}` : '');
    if (k === 'home') return `${walkerSvg('', { pose: 'up' })}${pytheas(470, 252, .84, ['M-18 -126 L-36 -150 L-34 -182', 'M18 -126 L36 -150 L34 -182'])}${tag(470, 294, 'Pytheas')}`;
    return deckShip({ kind: 'merchant', sail: '#e8e0c8', stripe: true, aboard: `${tinRow(6, 150, 203, (a, b) => amphora(a, b, .6, '#b8703a'))}${pytheas(270, 203, .66, ['M-18 -126 L-36 -104 L-26 -76', 'M18 -126 L40 -150 L64 -164'])}${onDeck(walkerSvg('', { pose: 'reach' }))}` }); },
  beats: [[300, 'ti1', 'Massalia, a Greek city far in the west. Meet Pytheas the explorer!'], [600, 'ti2', 'Bronze needs tin, and the tin is in Britain, far to the north!'],
    [TI.sail, 'ti-sail', 'All aboard! Hoist the sail!', () => splash(.1)],
    [1150, 'fx-dusk', 'The Pillars of Heracles at sunset: the edge of the known world!', () => [67, 64, 60].forEach((m, k) => tone(m, k * .4, 1.6, .3))],
    [1450, 'fx-day', 'Out onto the great Ocean. The waves are HUGE!', () => splash(.1)], [1760, 'ti6', 'A whale! Even bigger than the ship!', () => giantRoar(.1)],
    [2120, 'fx-fog', 'Fog! Where are we? Pytheas checks the sun and the stars…', () => [0, 1.2].forEach(t => eTone(110, t, 1, .3, 'sawtooth'))],
    [2560, 'fx-clear', 'The fog lifts. Britain! Green hills and rocky cliffs!'],
    [TI.land, 'ti-land', 'Cornwall, where the tin miners live.'], [3150, 'ti10', 'They wash the tin out of the streams and melt it into ingots.'],
    [3260, 'ti-tide', 'At low tide, you can walk across to the island!', () => splash(.1)]],
  back: () => fxBack({ sun: [900, 70] }),
  far: () => `<path d="M-200 214 C0 150 200 160 380 200 C520 170 600 180 700 212 H-200 Z" fill="#a9c48a" stroke="#86a066" stroke-width="3"/><path d="M1380 214 C1440 186 1520 186 1580 214 Z" fill="#b4bcd0" stroke="#98a2ba" stroke-width="2.5"/>`,
  world: () => { const [s1, s2] = seas(TI.sail - 120, 4400, '#7fb0d0', '#2f6f9f'), t = (x, s, y = GROUND + 28) => tag(x, y, s);
    return `${jcloud(400, 24)}${jcloud(1300, 18, .9)}${jcloud(2300, 26)}${jcloud(3400, 20, .9)}${gullPic(1050, 70)}${gullPic(3200, 80)}${gullPic(3260, 96, .8)}${s1}
      ${pillar(1280, 220, 150, '#a89a88')}${tag(1340, 56, 'The Pillars of Heracles')}${pillar(1440, 160, 120, '#b8ac98')}
      ${stMichael(3700)}
      ${s2}<g class="ti-cause"><path d="M3380 256 C3440 240 3510 238 3562 230 C3600 224 3790 224 3850 238 C3800 248 3680 246 3630 247 C3580 249 3560 252 3540 256 Z" fill="#dcc99a" stroke="#a8905a" stroke-width="3"/>${[[3450, 247], [3496, 243], [3540, 243], [3588, 238], [3630, 238]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="13" ry="3.500" fill="#b8ac98" stroke="#7a7268" stroke-width="2"/>`).join('')}</g>
      ${landTo(TI.sail - 300, '#c9c48a', '#9a9a5a')}${jg(160, GROUND, 1, `<path d="M-120 0 C-100 -60 -40 -80 20 -80 C80 -80 120 -50 140 0 Z" fill="#c9c48a"/>`)}${templePic(150, GROUND - 70, .9)}${tag(150, GROUND - 160, 'Massalia')}
      ${[300, 400].map((x, k) => jg(x, GROUND, 1, `<path d="M-36 0 V-58 H36 V0 Z" fill="${['#f3e2c0', '#e7c3b3'][k]}"/><path d="M-44 -58 H44 L0 -84 Z" fill="#c8643a"/><path d="M-8 0 V-26 H8 V0 Z" fill="#5b3418"/>`)).join('')}
      ${pytheas(560, GROUND, .84, ['M-18 -126 L-36 -104 L-30 -84', 'M18 -126 L40 -150 L60 -176'], [null, '<path d="M0 0 V-40" stroke-width="5"/><circle cx="0" cy="-44" r="6" fill="#f3c94a"/>'])}${t(560, 'Pytheas the explorer')}
      ${worker(680, GROUND, .8, { tunic: '#cfe6f5', hair: '#3b2a1d', arms: ['M-18 -126 L-36 -150 L-24 -176', 'M18 -126 L36 -150 L24 -176'], hold: [`<g transform="translate(12 2)">${amphora(0, 0, .6)}</g>`, null] })}${olive(770, GROUND, 1)}
      ${pier(TI.sail - 400)}<g class="moored-start" transform="translate(${TI.sail - 350} 0)">${deckShip({ kind: 'merchant', sail: '#e8e0c8', stripe: true })}</g>
      ${dolLeap(1650, 214, .6)}<g class="spout">${whale(1980, 240, .9)}</g>${tag(2020, 160, 'A whale')}
      ${landFrom(TI.land, '#8fae62', '#6a8a42')}<path d="M${TI.land - 60} ${GROUND} C${TI.land} 200 ${TI.land + 60} 186 ${TI.land + 120} 190 H${TI.land + 160} V${GROUND} Z" fill="#a8a090" stroke="${BEAST_INK}" stroke-width="3"/><g class="moored-end" transform="translate(${TI.land - 600} 0)">${deckShip({ kind: 'merchant', sail: '#e8e0c8', stripe: true })}</g>
      ${roundhouse(3240, GROUND)}${roundhouse(3390, GROUND, .9)}${t(3310, 'Round houses')}
      <path d="M3150 ${GROUND} C3170 ${GROUND - 8} 3200 ${GROUND - 4} 3220 ${GROUND}" fill="none" stroke="#6fc0f0" stroke-width="8"/>${briton(3150, GROUND, .8, ['M-18 -126 L-36 -104 L-20 -70', 'M18 -126 L36 -104 L20 -70'], [null, '<path d="M-20 0 C-20 12 20 12 20 0 Z" fill="#a87b4a"/>'], 0)}${tinRow(3, 3470, GROUND, (a, b) => tinIngot(a, b))}${t(3500, 'Tin ingots')}<g class="ti-name">${tag(3700, 200, 'The tin island')}</g>`; },
  near: () => `${wavesRun(TI.sail - 100, TI.land - 120, 268)}<g class="ti-big-waves">${wavesRun(1450, 2100, 250, '#fff')}</g>`,
  front: () => fxFront(),
  arrival: () => `${briton(660, GROUND, .82, ['M-18 -126 L-36 -150 L-34 -182', 'M18 -126 L36 -150 L34 -182'], null, 1)}${briton(760, GROUND, .82, ['M-18 -126 L-40 -110 L-50 -96', 'M18 -126 L40 -110 L50 -96'], [`<g transform="translate(46 -6)">${tinIngot(0, 0, 1.1)}</g>`, null], 2)}${tag(710, 280, 'Britons')}${tinRow(4, 860, GROUND, (a, b) => tinIngot(a, b))}${tag(910, 296, 'Tin for bronze')}${petalsSvg()}${bubbleSvg('We made it to Britain!', 650, 270)}`,
  arrive: () => { if (!hearing()) { footsteps(.2); grunt('happy', 1); } },
  step: () => { const x = travelerX(walkProgress()); return x >= TI.sail && x < TI.land ? splash(.35) : footsteps(); },
};

/* ========== Grain from Egypt to Rome ========== */
const GR = { sail: 1200, land: 3020 };
const reaper = (x, k) => worker(x, GROUND, .8, { tunic: '#f3ecd9', trim: '#3f8fbf', skin: '#b8704a', hair: '#1d1712', arms: ['M-18 -126 L-30 -98 L-10 -76', 'M18 -126 L40 -104 L54 -80'], hold: [null, '<path d="M0 0 V-10 C10 -26 30 -24 34 -10 C24 -18 12 -16 8 -4 Z" fill="#dfe4ea"/>'], hat: k ? '' : '<path d="M-20 -172 C-20 -190 20 -190 20 -172 L26 -150 L14 -152 L14 -168 H-14 L-14 -152 L-26 -150 Z" fill="#f3ecd9"/>' });
const grainShip = (moored) => deckShip({ kind: 'roman', sail: '#f3ecd9', hull: '#6a3a22', cheek: '#b8322a', trim: '#f3c94a', aboard: `${tinRow(8, 176, 203, (a, b) => sack(a, b, .7))}${moored ? '' : `${sailorMan(230, 203, .64, { tunic: '#e0b34a', hair: '#1d1712', arms: ['M-18 -126 L-36 -104 L-26 -76', 'M18 -126 L36 -146 L46 -170'] })}${onDeck(walkerSvg('', { pose: 'reach' }))}`}` });
const etnaGlow = (x) => `<path d="M${x - 300} 210 C${x - 200} 180 ${x - 80} 90 ${x - 30} 70 H${x + 30} C${x + 80} 90 ${x + 200} 180 ${x + 300} 210 Z" fill="#8a8478" stroke="${BEAST_INK}" stroke-width="3"/><g class="etna-glow"><path d="M${x - 30} 72 C${x - 40} 100 ${x - 60} 120 ${x - 80} 150 M${x + 20} 72 C${x + 30} 110 ${x + 50} 130 ${x + 60} 160" fill="none" stroke="#f05a2a" stroke-width="8"/><ellipse cx="${x}" cy="60" rx="60" ry="26" fill="#f0742a" fill-opacity=".5"/><path d="M${x - 20} 66 C${x - 30} 40 ${x - 10} 30 ${x} 14 C${x + 10} 30 ${x + 30} 40 ${x + 20} 66 Z" fill="#ffb040" stroke="#c83a1a" stroke-width="2.5"/></g><g class="smoke">${[[x, 40, 18], [x + 20, 10, 24], [x + 6, -24, 30]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="#7a7470" fill-opacity=".8" stroke="#5a5450" stroke-width="2"/>`).join('')}</g>`;
const romanFig = (x, y, s, arms, k = 0, hold) => worker(x, y, s, { tunic: '#fbf8ee', trim: ['#b8322a', '#5a3a9a', '#3f6fa8'][k % 3], hair: ['#3b2a1d', '#8a5a2b', '#1d1712'][k % 3], arms, hold,
  back: '<path d="M18 -130 C30 -110 30 -80 24 -46 L10 -48 C14 -80 12 -104 6 -128 Z" fill="#fbf8ee"/>' });
const loaf = '<path d="M-14 4 C-18 -10 -6 -18 0 -18 C6 -18 18 -10 14 4 Z" fill="#c9883a"/><path d="M-8 -6 l4 4 M0 -10 l4 4 M8 -6 l-4 4" stroke="#8a5a1a" stroke-width="2"/>';
const bakery = (x) => jg(x, GROUND, 1, `<path d="M-90 0 V-100 H90 V0 Z" fill="#f3e2c0"/><path d="M-100 -100 H100 L84 -122 H-84 Z" fill="#c8643a"/><path d="M-60 0 V-50 C-60 -80 0 -80 0 -50 V0 Z" fill="#a8703a"/><path d="M-46 0 V-40 C-46 -56 -14 -56 -14 -40 V0 Z" fill="#3a1a10"/><g class="flame"><path d="M-30 -4 C-40 -10 -36 -22 -30 -28 C-26 -20 -22 -22 -20 -26 C-16 -16 -20 -6 -30 -4 Z" fill="#f7a030"/></g>${[20, 44, 68].map(a => `<g transform="translate(${a} -60)">${loaf}</g>`).join('')}<path d="M10 -46 H80" stroke-width="4"/>`);

JOURNEYS.grain = {
  intro: 'Rome is so big it needs ships full of wheat from Egypt, or there will be no bread! Note Beast sails on a giant grain ship from Alexandria to Rome.',
  title: 'Bread for Rome', aria: 'Note Beast with wheat farmers in Egypt, then sailing a grain ship past the lighthouse of Alexandria and the volcano Etna at night to Ostia and Rome',
  sky: ['#86c8f0', '#fdecc6'], sight: 'Rome is in sight!', done: 'Note Beast brought bread to Rome!', mood: 'happy', pace: lingerAtEnd(.84, .9),
  walkerAt: p => { const x = travelerX(p); return x < GR.sail || x >= GR.land; },
  travelerKey: p => { const x = travelerX(p); return p >= 1 ? 'home' : x < GR.sail || x >= GR.land ? 'walk' : 'sail'; },
  traveler: p => { const k = JOURNEYS.grain.travelerKey(p);
    if (k === 'walk') return walkerSvg();
    if (k === 'home') return walkerSvg('', { pose: 'up', hold: '' });
    return grainShip(false); },
  beats: [[300, 'gr1', 'Egypt grows so much wheat! Farmers cut it with sickles.'], [560, 'gr2', 'Oxen walk on the wheat to shake out the grain.', () => footsteps(.1)],
    [800, 'gr3', 'Into sacks it goes. A million people in Rome need bread!'], [GR.sail - 40, 'gr4', 'The great Lighthouse of Alexandria! All aboard the grain ship!', () => splash(.1)],
    [1350, 'gr5', 'Dolphins swim beside the giant ship.', () => splash(.2)],
    [1700, 'fx-dusk', 'The sun is setting over the sea…', () => [67, 64, 60].forEach((m, k) => tone(m, k * .4, 1.6, .3))],
    [1960, 'fx-night', 'Night falls. Look! The volcano Etna is glowing!', () => { const a = audioReady(); if (a) noiseBurst(a.currentTime, 1.6, 120, 60, .7, .6, 'lowpass'); }],
    [2400, 'fx-dawn', 'Good morning! There’s Italy.', () => [60, 64, 67, 72].forEach((m, k) => tone(m, k * .2, 1, .35))], [2620, 'fx-day', 'Ostia, the harbor of Rome. Look at its lighthouse!'],
    [GR.land, 'gr-land', 'Unload the grain! Off to Rome!'], [3260, 'gr11', 'Rome, on its seven hills. Smell the bakery!']],
  back: () => fxBack({ sun: [880, 60] }),
  far: () => `<path d="M-200 216 C-40 196 120 196 300 206 C500 196 640 200 760 210 H-200 Z" fill="#d9c890" stroke="#b8a070" stroke-width="3"/><path d="M60 206 L110 150 L160 206 Z M150 206 L190 166 L230 206 Z" fill="#e8c47a" stroke="#c9a050" stroke-width="2.5"/>`,
  world: () => { const [s1, s2] = seas(GR.sail - 120, GR.land + 200), t = (x, s, y = GROUND + 28) => tag(x, y, s);
    return `${jcloud(400, 24)}${jcloud(1300, 18, .9)}${jcloud(2700, 26)}${jcloud(3500, 20, .9)}${gullPic(1080, 70)}${s1}
      ${etnaGlow(2160)}${tag(2160, 230, 'Etna, a volcano on Sicily')}${pharosFar(2700, 206, .55)}${tag(2700, 230, 'The lighthouse of Ostia')}${s2}
      ${landTo(GR.sail - 300, '#d9c890', '#b8a070')}<path d="M-300 ${GROUND - 2} H120" stroke="#5fa4d4" stroke-width="8"/>${tag(-100, GROUND - 14, 'The river Nile')}${wheatField(40, 300)}${reaper(120, 0)}${reaper(240, 1)}${palm(330, GROUND, 120)}${t(180, 'Cutting the wheat')}
      ${cowPic(560, GROUND, [-.75, .75])}${cowPic(470, GROUND, [-.7, .7])}<ellipse cx="510" cy="${GROUND}" rx="100" ry="8" fill="#f3d98a" stroke="${BEAST_INK}" stroke-width="2"/>${t(520, 'Oxen treading the grain')}
      ${tinRow(4, 640, GROUND, (a, b) => sack(a, b, 1))}${worker(760, GROUND, .8, { tunic: '#f3ecd9', skin: '#b8704a', hair: '#1d1712', arms: ['M-18 -126 L-36 -104 L-30 -84', 'M18 -126 L40 -110 L60 -116'], hold: [null, '<path d="M-6 -16 H10 V14 H-6 Z" fill="#f3e2b4"/>'] })}${tag(720, GROUND + 50, 'A scribe counts the sacks')}
      <path d="M${GR.sail - 220} ${GROUND + 12} C${GR.sail - 200} ${GROUND - 14} ${GR.sail - 60} ${GROUND - 14} ${GR.sail - 40} ${GROUND + 12} Z" fill="#c9b98a" stroke="${BEAST_INK}" stroke-width="3"/>${pharosFar(GR.sail - 130, GROUND - 4, 1)}${tag(GR.sail - 130, 40, 'The Lighthouse of Alexandria')}
      ${pier(GR.sail - 400)}<g class="moored-start" transform="translate(${GR.sail - 350} 0)">${grainShip(true)}</g>
      ${dolLeap(1460, 200, .6)}${dolLeap(1530, 214, .5, -10)}
      ${landFrom(GR.land, '#b8c47a', '#8a9a52')}<g class="moored-end" transform="translate(${GR.land - 600} 0)">${grainShip(true)}</g>
      ${jg(3200, GROUND, 1, '<path d="M-90 0 V-80 H90 V0 Z" fill="#e8c8a0"/><path d="M-100 -80 H100 L80 -100 H-80 Z" fill="#b8643a"/>' + [-60, -20, 20, 60].map(a => `<path d="M${a - 12} 0 V-40 C${a - 12} -56 ${a + 12} -56 ${a + 12} -40 V0 Z" fill="#5b3418"/>`).join(''))}${t(3200, 'Warehouses for the grain')}
      <path d="M3400 ${GROUND} C3460 160 3560 150 3640 170 C3700 120 3800 110 3880 150 C3940 140 4020 170 4100 ${GROUND} Z" fill="#a9c48a" stroke="${BEAST_INK}" stroke-width="3"/>${templePic(3640, 172, 1)}${templePic(3880, 152, .8)}${cypress(3540, 180, 80)}${cypress(3760, 160, 70)}${tag(3760, 104, 'Rome')}${bakery(3720)}${t(3720, 'A bakery')}`; },
  near: () => wavesRun(GR.sail - 100, GR.land - 120, 268),
  front: () => fxFront(),
  arrival: () => `${romanFig(640, GROUND, .82, ['M-18 -126 L-36 -104 L-30 -84', 'M18 -126 L40 -136 L64 -150'], 0, [null, `<g transform="translate(0 -4)">${loaf}</g>`])}${tag(640, 280, 'The baker')}${romanFig(760, GROUND, .82, ['M-18 -126 L-36 -150 L-34 -182', 'M18 -126 L36 -150 L34 -182'], 1)}${romanFig(880, GROUND, .8, ['M-18 -126 L-36 -150 L-34 -182', 'M18 -126 L40 -136 L60 -150'], 2, [null, loaf])}${tag(820, 296, 'The people of Rome')}${petalsSvg(['#c9883a', '#f3c94a', '#fff', '#e0a050'])}${bubbleSvg('Bread for Rome! Thank you!', 650, 300)}`,
  arrive: () => { if (!hearing()) { const a = audioReady(); if (a) noiseBurst(a.currentTime + .3, 2, 700, 1500, .3, .5); grunt('happy', 1); } },
  step: () => { const x = travelerX(walkProgress()); return x >= GR.sail && x < GR.land ? splash(.35) : footsteps(); },
};

/* ---------- their opening pictures (covers.js) ---------- */
Object.assign(COVERS, {
  copper: { sky: ['#7cc4ee', '#fdeecb'], mood: 'happy', prop: 'oar',
    back: () => `<path d="M-20 300 H1020 V450 H-20 Z" fill="#4f8fc4"/>${glints(0, 1000, 310, 340, '#cfe6f5')}${hillBand(330, '#b8c47a', '#8a9a52')}${at(120, 400, 1.6, copperMine(0).replace(`translate(0 ${GROUND})`, 'translate(0 0)'))}${tag(120, 422, 'A copper mine')}${at(880, 400, 1.4, oxStack(0, 0))}${tag(880, 422, 'Copper ingots')}`,
    front: () => '' },
  blacksea: { sky: ['#7cc4ee', '#fdeecb'], mood: 'happy', prop: null,
    back: () => `${hillBand(320, '#c9c48a', '#9a9a5a')}${at(110, 400, 1.6, olive(0, 0, 1.6))}${at(880, 400, 1.6, amphora(0, 0, 1) + amphora(-40, 0, .9) + amphora(40, 0, .9))}${tag(110, 422, 'Olive trees of Athens')}${tag(880, 422, 'Olive oil')}`,
    front: () => '' },
  purple: { sky: ['#86c4ee', '#fdecc6'], mood: 'happy', prop: 'staff',
    back: () => `<path d="M-20 300 H300 C320 330 300 360 300 450 H-20 Z" fill="#4f8fc4"/>${hillBand(330, '#e3cf9a', '#b8a070')}${at(140, 380, 1, tyreCity(0).replace('translate(0 206)', 'translate(0 0)'))}${tag(140, 300, 'Tyre')}${at(770, 400, 1.05, camel(0, 0, 1, { load: camelLoad() }))}${tag(800, 422, 'A camel')}`,
    front: () => '' },
  tin: { sky: ['#7cc4ee', '#f4f0e0'], mood: 'nervous', look: 6, prop: 'oar',
    back: () => `<path d="M-20 290 H1020 V450 H-20 Z" fill="#2f6f9f"/>${glints(0, 1000, 300, 340, '#8fc4e6')}${pillar(140, 260, 220).replace(/216/g, '330')}${tag(150, 80, 'The Pillars of Heracles')}<path d="M860 450 C870 400 900 384 950 380 C990 378 1010 382 1020 384 V450 Z" fill="#d9c79a" stroke="#a8905a" stroke-width="3"/>${at(945, 400, 1.2, pytheas(0, 0, 1))}${tag(935, 424, 'Pytheas the explorer')}`,
    front: () => '' },
  grain: { sky: ['#86c8f0', '#fdecc6'], mood: 'happy', prop: null,
    back: () => `${hillBand(330, '#d9c890', '#b8a070')}${at(120, 400, 1.1, pharosFar(0, 0, 1))}${tag(120, 422, 'The Lighthouse of Alexandria')}${at(870, 400, 1.3, sack(0, 0, 1) + sack(-46, 0, 1) + sack(46, 0, 1) + sack(-22, -36, 1) + sack(24, -36, 1))}${tag(870, 422, 'Sacks of wheat')}`,
    front: () => '' },
});
