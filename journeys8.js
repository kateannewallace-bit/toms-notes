/* Note Beast Brings Wine to the Centaurs (Katie, 2026-12-17; renamed the same day; she wants it plainly in the woods the whole way): a huge jar of wine, carried through the woods of Arcadia to a party
   of centaurs and satyrs. It follows the old story of the jar that Dionysus left with the centaurs of Mount Pholoe: when it was opened,
   the smell drew every centaur in the woods (Apollodorus, Library 2.5.4; Diodorus 4.12). On the way:
   - Dionysus and old Silenus, his teacher, at the vineyard (Katie, 2026-12-17)
   - a dryad by her oak, her face always clear of the leaves; Pan jumping out with a shout, the "panic" he was famous for, then a tune on his pipes
   - the Erymanthian Boar, which got stuck in deep snow on Mount Erymanthos when Herakles chased it (Apollodorus 2.5.4)
   - a wobbly log over the river Ladon, which flows through Arcadia
   - a satyr who smells the wine and runs ahead
   The party stays hidden until he gets there. Everybody is whole, at true size, and named; nobody gets hurt. */

const WJ_GROUND = GROUND;  // flat woods: the path stays level
const onWJ = (y = 0) => WJ_GROUND + y;
// an ending figure (feet at EGROUND) stood on the path of this world
const wjStand = (body, flip = false, x = 0) => `<g transform="translate(${flip ? 2 * x : 0} ${WJ_GROUND - EGROUND})${flip ? ' scale(-1 1)' : ''}">${body}</g>`;
// the jar: a big black-figure amphora with Dionysus's grapes and ivy, held by its left handle; about 145 tall
const wineJar = s => `<g transform="scale(${s})" stroke="${BEAST_INK}" stroke-width="3" stroke-linejoin="round">
  <path d="M-14 8 C-40 4 -46 30 -34 40 M14 8 C40 4 46 30 34 40" fill="none" stroke-width="11"/><path d="M-14 8 C-40 4 -46 30 -34 40 M14 8 C40 4 46 30 34 40" fill="none" stroke="#c8743c" stroke-width="5"/>
  <path d="M-16 0 H16 V30 H-16 Z" fill="#c8743c"/><ellipse cx="0" cy="0" rx="20" ry="6" fill="#d98a4e"/><ellipse cx="0" cy="0" rx="12" ry="3" fill="#5b2a1a"/>
  <path d="M-16 28 C-62 38 -70 96 -42 124 L-14 140 H14 L42 124 C70 96 62 38 16 28 Z" fill="#c8743c"/>
  <path d="M-50 52 C-20 62 20 62 50 52 L52 64 C22 74 -22 74 -52 64 Z M-56 102 C-24 112 24 112 56 102 L50 114 C22 122 -22 122 -50 114 Z" fill="#2a1a10"/>
  <path d="M-34 72 C-20 80 -6 76 4 84 M10 78 C20 70 30 76 40 72" fill="none" stroke="#2a1a10" stroke-width="3"/>
  ${[[-18, 86], [-10, 86], [-14, 93], [-6, 93], [-22, 93], [-14, 100], [-10, 107]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="4.6" fill="#2a1a10" stroke="none"/>`).join('')}
  ${[[20, 84, -30], [32, 92, 20], [24, 100, 60]].map(([a, b, q]) => `<path transform="translate(${a} ${b}) rotate(${q})" d="M0 4 C-5 3 -9 -1 -8 -6 C-4 -6 -2 -7 0 -12 C2 -7 4 -6 8 -6 C9 -1 5 3 0 4 Z" fill="#2a1a10" stroke="none"/>`).join('')}
  <path d="M-12 140 L-16 150 H16 L12 140 Z" fill="#c8743c"/><path d="M-30 46 C-26 60 -26 74 -30 86" fill="none" stroke="#f0b27a" stroke-width="5" stroke-linecap="round"/></g>`;
// Dionysus, who sends the jar: young and beardless, an ivy wreath, a purple robe, and his thyrsus, a fennel staff with a pine cone on top
const DIO_THYRSUS = '<path d="M0 30 V-120" stroke-width="7"/><path d="M0 30 V-120" stroke="#b8963f" stroke-width="3"/><path d="M-9 -118 C-12 -136 -4 -150 0 -152 C4 -150 12 -136 9 -118 Z" fill="#a8763a"/><path d="M-7 -128 L7 -136 M-8 -122 L8 -128 M-5 -140 L6 -144" stroke-width="1.5"/><path d="M-6 -112 C-14 -104 -8 -96 0 -104 C8 -96 14 -104 6 -112" fill="#4f9a45" stroke-width="2"/>';
const dionysus = (x, y, s) => brute(x, y, { s, skin: '#e2b08a', tunic: '#8a3a8a', trim: '#f3c94a', belt: '#5a2a5a', hair: '#3b2a1d', beard: false, face: 'happy',
  arms: ['M-25 -119 L-46 -96 L-40 -70', 'M25 -119 L50 -136 L62 -160'], hold: [DIO_THYRSUS, null],
  hat: [-18, -11, -4, 4, 11, 18].map((k, i) => `<path transform="translate(${k} ${-170 - (9 - Math.abs(i - 2.5) * 3.2)}) rotate(${(i - 2.5) * 16})" d="M0 5 C-6 4 -10 -1 -9 -7 C-5 -7 -3 -8 0 -14 C3 -8 5 -7 9 -7 C10 -1 6 4 0 5 Z" fill="#4f9a45" stroke-width="2"/>`).join('') });
// grapevines on a trellis
const vines = (x, y) => jg(x, y, 1, `<path d="M-90 0 V-90 M90 0 V-90 M-100 -90 H100" stroke-width="7"/><path d="M-90 0 V-90 M90 0 V-90 M-100 -90 H100" stroke="#8a6240" stroke-width="3"/>
  <path d="M-96 -88 C-60 -110 -30 -80 0 -96 C30 -112 60 -80 96 -96" fill="none" stroke="#5f8a3a" stroke-width="5"/>
  ${[-70, -30, 10, 50].map((k, i) => `<g transform="translate(${k} -84)">${[[0, 0], [8, 0], [4, 7], [-4, 7], [12, 7], [0, 14], [8, 14], [4, 21]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="5" fill="${i % 2 ? '#6a3a8a' : '#8a4aa0'}" stroke-width="2"/>`).join('')}</g>`).join('')}
  ${[-84, -50, -10, 30, 70].map((k, i) => `<path transform="translate(${k} ${-100 - (i % 2) * 6}) rotate(${i * 30})" d="M0 6 C-10 4 -14 -4 -12 -10 C-6 -8 -4 -12 0 -16 C4 -12 6 -8 12 -10 C14 -4 10 4 0 6 Z" fill="#5f9a45"/>`).join('')}`);
// a bush: still, rustling, or with Pan's horns and eyes peeping out
const bushPic = (x, y, s, peek) => jg(x, y, s, `${peek ? '<path d="M-14 -96 C-24 -116 -16 -130 -8 -126 C-12 -116 -8 -106 -4 -98 Z M14 -96 C24 -116 16 -130 8 -126 C12 -116 8 -106 4 -98 Z" fill="#8a6a4a"/>' : ''}
  <path d="M-80 0 C-100 -20 -90 -60 -60 -64 C-60 -94 -20 -104 0 -88 C20 -108 64 -96 62 -64 C92 -60 100 -20 80 0 Z" fill="#4f8a3a"/>
  <path d="M-60 -40 c6 -6 12 -6 16 0 M20 -60 c6 -6 12 -6 16 0 M-10 -24 c6 -6 12 -6 16 0 M40 -28 c6 -6 12 -6 16 0" fill="none" stroke="#2f6a2a" stroke-width="2.5"/>
  ${peek ? '<circle cx="-10" cy="-78" r="6" fill="#fff"/><circle cx="10" cy="-78" r="6" fill="#fff"/><circle cx="-8" cy="-78" r="3" fill="#2a1a10" stroke="none"/><circle cx="12" cy="-78" r="3" fill="#2a1a10" stroke="none"/>' : ''}`, peek ? 'wj-rustle' : '');
// the Erymanthian Boar: a huge, bristly wild boar with tusks, facing left, about 160 long; charging, or stuck nose-first in the snow
const boarBody = (dark = '#3a281c', coat = '#5a3f2e') => `
  ${elimb('M44 -22 L50 -2', 11, coat)}${elimb('M-30 -22 L-38 -2', 11, coat)}
  <path d="M70 -54 C84 -60 90 -48 84 -40" fill="none" stroke-width="3"/>
  <path d="M-60 -40 C-70 -80 -20 -98 30 -92 C72 -88 88 -62 82 -32 C78 -16 62 -12 40 -14 L-40 -16 C-56 -18 -62 -28 -60 -40 Z" fill="${coat}"/>
  <path d="M-50 -74 L-44 -90 L-36 -78 L-28 -96 L-20 -82 L-10 -100 L0 -86 L10 -100 L18 -86 L30 -98 L36 -84 L50 -92 L52 -78 L64 -84 L62 -70 C30 -84 -20 -88 -50 -74 Z" fill="${dark}"/>
  ${elimb('M30 -22 L24 0', 11, coat)}${elimb('M-44 -22 L-52 0', 11, coat)}
  <path d="M18 2 h14 M-60 2 h14 M42 2 h14 M-46 2 h14" stroke-width="5"/>
  <path d="M-54 -66 C-80 -72 -102 -54 -106 -36 L-114 -28 C-118 -20 -112 -12 -104 -14 L-80 -20 C-64 -22 -54 -32 -52 -42 Z" fill="${coat}"/>
  <ellipse cx="-112" cy="-22" rx="5" ry="8" fill="#c9907a"/><path d="M-114 -24 v4 M-110 -24 v4" stroke-width="2"/>
  <path d="M-96 -20 C-104 -34 -100 -44 -92 -46 C-94 -38 -92 -30 -88 -24 Z" fill="#f3ecd9"/>
  <path d="M-66 -64 L-58 -84 L-50 -66 Z" fill="${dark}"/><circle cx="-80" cy="-46" r="3.4" fill="#f3c94a"/><circle cx="-80" cy="-46" r="1.6" fill="${BEAST_INK}" stroke="none"/><path d="M-88 -54 L-72 -50" stroke-width="3"/>`;
const boar = (x, y, s, stuck) => stuck
  ? jg(x, y, s, `<g class="wj-kick"><g transform="rotate(-32 -40 -10)">${boarBody()}</g></g>
    <path d="M-160 4 C-170 -30 -150 -66 -110 -70 C-90 -90 -50 -80 -44 -56 C-30 -50 -28 -20 -30 4 Z" fill="#fbfdff"/><path d="M-140 -40 c8 -6 16 -6 22 0 M-90 -60 c8 -6 14 -6 20 0" fill="none" stroke="#b8cde0" stroke-width="2.5"/>`)
  : jg(x, y, s, `<g class="wj-charge">${boarBody()}<path d="M100 -70 h40 M104 -50 h52 M100 -30 h40" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>`);
const snowDrift = (x, w) => `<path d="M${x - w} ${onWJ(4)} C${x - w * .6} ${onWJ(-10)} ${x - w * .2} ${onWJ(-4)} ${x} ${onWJ(-12)} C${x + w * .4} ${onWJ(-16)} ${x + w * .7} ${onWJ(-4)} ${x + w} ${onWJ(4)} Z" fill="#fbfdff" stroke="#b8cde0" stroke-width="2.5"/>`;
const hoofPrints = (x0, n) => Array.from({ length: n }, (_, k) => `<path d="M${x0 + k * 46} ${onWJ(-3 + (k % 2) * 4)} c2 -5 6 -5 6 0 M${x0 + k * 46 + 8} ${onWJ(-3 + (k % 2) * 4)} c2 -5 6 -5 6 0" fill="none" stroke="#8aa0b8" stroke-width="3"/>`).join('');
// a snowy pine: the plain pine with snow along its boughs
const snowPine = (x, h) => `${pine(x, onWJ(), h)}${[0, 1, 2].map(k => `<path d="M${x - 30 + k * 7} ${onWJ(-h * (.36 + k * .2))} q${30 - k * 7} -10 ${60 - k * 14} 0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`).join('')}`;
const RIV_A = 2470, RIV_B = 2690;
const wjOak = (x, s = 1) => oak(x, onWJ(), s, '#3f6a3a');
const noteFloat = (x, y, k) => `<g class="wj-note" style="animation-delay:${k * .4}s"><path transform="translate(${x} ${y})" d="M0 0 V-30 L16 -24 V-18 L4 -22 V2 C4 10 -10 12 -12 4 C-12 -2 -4 -4 0 0 Z" fill="#2a1a10"/></g>`;

COVERS.wine = { sky: ['#8cc6e6', '#f3f0d8'], mood: 'happy', prop: null, back: () => `${jcloud(60, 30, 1.6)}${jcloud(700, 10, 1.3)}${hillBand(350, '#7fa860', '#55804a')}${oak(80, 410, 1.6)}${oak(920, 404, 1.4)}${pine(840, 408, 190)}${at(160, 404, 1, vines(0, 0))}`, front: () => `${at(640, 262, 1.15, wineJar(1))}${bushPic(930, 436, 1.1, false)}` };
JOURNEYS.wine = {
  intro: 'Dionysus has a present for the centaurs: a huge jar of wine! Note Beast must carry it all the way through the woods of Arcadia. Don’t drop it!',
  title: 'Note Beast Brings Wine to the Centaurs', aria: 'Note Beast carrying a huge jar of wine through the woods of Arcadia, past Pan, the Erymanthian Boar and the river Ladon',
  sky: ['#8fc0e0', '#f8e0aa'], sight: 'Music in the woods ahead!', done: 'Note Beast brought the wine to the centaurs’ party!', mood: 'happy',
  travelerKey: p => { const x = travelerX(p); return x >= RIV_A - 10 && x < RIV_B - 30 ? 'wobble' : 'carry'; },
  traveler: p => { const carry = walkerSvg('', { pose: 'reach', hold: `<g transform="translate(18 -6)">${wineJar(.86)}</g>` });
    return JOURNEYS.wine.travelerKey(p) === 'wobble' ? `<g class="wj-wobble">${carry}</g>` : carry; },
  beats: [
    [520, 'wj1', 'Heavy! Into the woods of Arcadia we go.', () => footsteps(.1)],
    [740, 'wj2', 'Who’s that by the oak tree? A dryad, a tree nymph! Hello!'],
    [1000, 'wj3', 'Shh… something is rustling in that bush…', () => { const a = audioReady(); if (a) noiseBurst(a.currentTime + .1, .8, 2400, 1200, .25, .8); }],
    [1200, 'hit1', 'BOO! It’s Pan! When Pan shouts, everyone panics!', () => grunt('sad', .1)],
    [1400, 'wj5', 'Pan plays a tune on his pipes to say sorry.', () => panTune(.1)],
    [1620, 'wj6', 'Squelch, squelch! Mud! Don’t drop the jar!', () => { const a = audioReady(); if (a) noiseBurst(a.currentTime + .1, .3, 500, 200, .4, .8, 'lowpass'); }],
    [1830, 'wj7', 'Snow on Mount Erymanthos… and GIANT hoofprints…'],
    [2040, 'hit2', 'The Erymanthian Boar charged… right into a snowdrift! Stuck!', () => { const a = audioReady(); if (a) noiseBurst(a.currentTime + .1, .5, 300, 80, .6, .8, 'lowpass'); }],
    [2460, 'wj9', 'A log over the river Ladon. Wobble… wobble…'],
    [2680, 'wj10', 'Made it across! Not one drop spilled.', () => pop(.2)],
    [2880, 'hit3', 'A satyr! Sniff, sniff… he smells the wine, and off he runs!', () => hooves(.1, 4)],
    [3150, 'wj12', 'Music in the woods! Drums and pipes!', () => panTune(.1)]],
  // Katie, 2026-12-17: the light goes from late afternoon to a rosy twilight by the party. place() sets --wjd from 0 to 1 as he
  // walks; the twilight sky, the sinking sun, the first stars and a soft dusky veil all follow it.
  back: () => `<defs><linearGradient id="wj-dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3f86"/><stop offset=".5" stop-color="#c8709a"/><stop offset="1" stop-color="#ffbe86"/></linearGradient></defs>
    <rect width="1000" height="300" fill="url(#wj-dusk)" class="wj-light" style="opacity:var(--wjd,0)"/>
    <g class="wj-light" style="transform:translateY(calc(var(--wjd,0) * 150px))"><circle cx="840" cy="70" r="40" fill="#fff3c4" fill-opacity=".7"/><circle cx="840" cy="70" r="30" fill="#f7c84a" stroke="#e0962a" stroke-width="3"/><circle cx="840" cy="70" r="30" fill="#f2784a" class="wj-light" style="opacity:var(--wjd,0)"/></g>
    <g class="wj-light" style="opacity:calc((var(--wjd,0) - .7) * 3.3)">${[[120, 40], [260, 22], [410, 52], [560, 18], [690, 44], [330, 90], [80, 110]].map(([a, b]) => `<path transform="translate(${a} ${b}) scale(.5)" d="M0 -8 L2 -2 L8 -2 L3 2 L5 8 L0 4 L-5 8 L-3 2 L-8 -2 L-2 -2 Z" fill="#fff6d4"/>`).join('')}</g>
    <path d="M0 130 C120 60 220 90 300 120 C400 50 520 70 600 110 C700 40 820 70 1000 100 V300 H0 Z" fill="#cfe0c4" fill-opacity=".6"/>`,
  far: () => `${Array.from({ length: 30 }, (_, k) => { const x = -200 + k * 72, y = 168 - (k * 37) % 26; return k % 3 === 1 ? `<path d="M${x} ${y + 40} L${x + 22} ${y - 30} L${x + 44} ${y + 40} Z" fill="#4f7a4a"/>` : `<path d="M${x - 6} ${y + 40} C${x - 20} ${y + 10} ${x} ${y - 24} ${x + 26} ${y - 22} C${x + 54} ${y - 26} ${x + 70} ${y + 10} ${x + 58} ${y + 40} Z" fill="#5f8a52"/>`; }).join('')}<path d="M-200 200 C-60 120 60 110 180 170 C300 110 420 100 540 160 C700 60 820 40 980 150 C1100 100 1240 90 1400 160 L1900 200 V300 H-200 Z" fill="#9fbf8a"/>
    <path d="M700 90 C760 70 800 50 830 46 C850 52 900 72 950 96 C900 90 860 84 830 80 C800 86 760 90 700 90 Z" fill="#fbfdff" stroke="#b8cde0" stroke-width="2"/><text x="830" y="76" text-anchor="middle" class="place-name small wj-mtn">Mount Erymanthos</text>`,
  world: () => `${groundSvg(0, '#7fa860', '#55804a')}
    ${Array.from({ length: 44 }, (_, k) => { const x = -250 + k * 100 + (k * 37) % 30; if (x > RIV_A - 40 && x < RIV_B + 40) return ''; const snowy = x > 1950 && x < 2460; return snowy ? snowPine(x, 120 + (k % 3) * 20) : k % 2 ? pine(x, onWJ(), 120 + (k % 3) * 18) : oak(x, onWJ(), .9 + (k % 3) * .15, '#4a7a42'); }).join('')}
    <path d="M-300 ${onWJ(8)} H${WORLD_W + 300}" stroke="#c9b47e" stroke-width="10" stroke-dasharray="40 16" stroke-linecap="round" fill="none"/>
    ${vines(30, onWJ())}${tag(30, onWJ(32), 'Dionysus’s vineyard')}${dionysus(140, onWJ(), .9)}${tag(140, onWJ(46), 'Dionysus')}${jg(232, onWJ(), .8, silenus())}${tag(232, onWJ(32), 'Silenus')}
    ${wjOak(560, 1.3)}${pine(640, onWJ(), 150)}${wjOak(860, 1.5)}${wjOak(1140, 1.5)}${wjStand(dryad(980, .8, ['#3f6a3a', '#5f8a4a', '#8fbf6a', '#f7d14a'], 'bob-slow'))}${tag(980, onWJ(32), 'A dryad')}
    ${pine(1180, onWJ(), 160)}${wjOak(1290, 1.2)}
    ${foe(1, bushPic(1580, onWJ(), 1, true), `${bushPic(1640, onWJ(), 1, false)}${wjStand(panSvg(1540, .78), false)}`, POW(1480, onWJ(-200), 'BOO!', '#f7d14a'))}${tag(1540, onWJ(32), 'Pan')}
    ${wjOak(1720, 1.3)}
    <ellipse cx="1860" cy="${onWJ(6)}" rx="90" ry="12" fill="#6b4a2a"/><path d="M1800 ${onWJ(-2)} c-8 -14 -2 -20 4 -10 M1900 ${onWJ(-4)} c4 -16 10 -14 8 -2 M1940 ${onWJ(2)} c10 -10 14 -4 6 4" fill="#6b4a2a" stroke="${BEAST_INK}" stroke-width="2"/>
    <path d="M1960 ${onWJ(10)} H2460 V${onWJ(-4)} C2400 ${onWJ(-10)} 2300 ${onWJ(-6)} 2200 ${onWJ(-10)} C2100 ${onWJ(-6)} 2020 ${onWJ(-10)} 1960 ${onWJ(-4)} Z" fill="#fbfdff" stroke="#b8cde0" stroke-width="2"/>
    ${snowPine(2000, 150)}${snowPine(2150, 170)}${hoofPrints(2060, 7)}
    ${foe(2, boar(2340, onWJ(), 1), `${boar(2400, onWJ(), 1, true)}${snowDrift(2290, 70)}`, POW(2300, onWJ(-180), 'FLUMP!', '#e8f4ff'))}${tag(2330, onWJ(32), 'The Erymanthian Boar')}
    <path d="M${RIV_A} ${onWJ(-2)} C${RIV_A + 30} ${onWJ(30)} ${RIV_B - 30} ${onWJ(30)} ${RIV_B} ${onWJ(-2)} V340 H${RIV_A} Z" fill="#5aa0e0" stroke="#3f76a8" stroke-width="2.5"/>${wavesRun(RIV_A + 20, RIV_B - 30, onWJ(26), '#cfe6f5')}
    <path d="M${RIV_A - 20} ${onWJ(-4)} H${RIV_B + 20} V${onWJ(10)} H${RIV_A - 20} Z" fill="#8a6240" stroke="${BEAST_INK}" stroke-width="2.5"/><path d="M${RIV_A} ${onWJ(3)} h40 M${RIV_A + 90} ${onWJ(2)} h50" stroke="#5f3a1e" stroke-width="2"/><ellipse cx="${RIV_B + 20}" cy="${onWJ(3)}" rx="6" ry="7" fill="#c9a074" stroke="${BEAST_INK}" stroke-width="2.5"/>
    ${tag((RIV_A + RIV_B) / 2, onWJ(44), 'The river Ladon', true)}
    ${wjOak(2780, 1.4)}
    ${foe(3, `${wjStand(satyr(3110, .74))}${pine(3150, onWJ(), 170)}<text class="wj-sniff" x="3060" y="${onWJ(-150)}">sniff sniff</text>${tag(3110, onWJ(32), 'A satyr')}`, `${pine(3150, onWJ(), 170)}<g class="wj-run">${wjStand(satyr(3110, .74, { armUp: true }))}${tag(3110, onWJ(32), 'A satyr')}</g>`)}
    ${wjOak(3300, 1.5)}${[0, 1, 2, 3].map(k => noteFloat(3420 + k * 40, onWJ(-120 - (k % 2) * 30), k)).join('')}${pine(3460, onWJ(), 150)}`,
  arrival: () => `${torch(500, onWJ())}${torch(985, onWJ())}${wjStand(`<g class="wj-dance">${drumShepherd(440, EGROUND, .8, { drum: 'play', tipsy: true })}</g>`)}${tag(440, onWJ(32), 'A shepherd')}${wjStand(`${satyr(565, .74, { cup: true })}`)}${wjStand(centaur(700, .7, { coat: '#a8764a', cup: true }))}${wjStand(centaur(840, .7, { coat: '#d9c9a8', hair: '#cfc8ba', armUp: true }), true, 840)}${wjStand(satyr(950, .74, { armUp: true }))}
    <g class="wj-dance">${tag(565, onWJ(32), 'Satyrs')}</g>${tag(700, onWJ(32), 'Pholus the centaur')}${tag(840, onWJ(32), 'Chiron')}
    ${petalsSvg(['#8a4aa0', '#4f9a45', '#f3c94a', '#e0517a'])}${bubbleSvg('The wine is here! PARTY!', 760, 250)}`,
  front: () => `<rect width="1000" height="300" fill="#5a2a6a" class="wj-light" style="opacity:calc(var(--wjd,0) * .16)"/><rect width="1000" height="300" fill="#ffb060" class="wj-light" style="opacity:calc(.07 + var(--wjd,0) * .05)"/>`,
  place: p => document.querySelector('.voyage.journey-wine')?.style.setProperty('--wjd', Math.max(0, Math.min(1, (travelerX(p) - 600) / 2750)).toFixed(3)),
  arrive: () => { if (!hearing()) panTune(.2); },
  step: () => footsteps(.3),
};
