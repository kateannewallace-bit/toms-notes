/* Note Beast Flies on Pegasus, made again (Katie, 2026-12-17: "add incident and interest, as you did with Note Beast Dives Down
   to Poseidon"). The old flight was a quiet ride over sheep and temples; now things happen on the way, each from the old stories:
   - Pegasus strikes Mount Helicon with his hoof and the Hippocrene spring bubbles up (Pausanias 9.31.3; Ovid, Metamorphoses 5.256–264)
   - cranes fly south for the winter (Iliad 3.3–6)
   - Daedalus and Icarus on wings of feathers and wax; here Pegasus nudges Icarus back down before the wax melts (Ovid, Met. 8.183–235)
   - Athens with the Parthenon on the Acropolis
   - Zeus throws a thunderbolt: Pegasus carries Zeus's thunder and lightning (Hesiod, Theogony 285–286), so Note Beast catches it
   - Boreas, the North Wind, bearded and winged, in a cloak and boots and blowing a twisted shell, as he is carved on the Tower of the
     Winds in Athens; his gust tumbles them, then carries them on
   - the fires that still burn out of the rocks of Mount Chimaera in Lycia (Pliny, Natural History 2.236; today's Yanartaş)
   Then the party with the Chimera, which stays hidden until he gets there. Everybody is whole, at true size, and named. */

// a person flying on strapped-on wings, lying along the air and facing right; about 175 long at s = 1, feet at the left
const wingFlyer = (x, y, s, o = {}) => {
  const skin = o.skin || '#e8b98c', hair = o.hair || '#5b3922', tunic = o.tunic || '#e9dcc0', wing = o.wing || '#f6ecd2', far = o.far || '#e3d3ad';
  const foot = (fx, fy) => `<path d="M${fx + 4} ${fy - 7} L${fx - 10} ${fy - 4} C${fx - 14} ${fy} ${fx - 12} ${fy + 6} ${fx - 6} ${fy + 7} L${fx + 4} ${fy + 6} Z" fill="#7a4a2a"/>`;
  const feathers = (d, c) => `<path d="${d}" fill="${c}"/>`;
  const face = o.mood === 'oh'
    ? '<path d="M70 -24 q4 -3 8 0" fill="none" stroke-width="2"/><ellipse cx="80" cy="-1" rx="2.6" ry="3.4" fill="#7a1a1a" stroke-width="1.5"/>'
    : '<path d="M70 -22 q4 -2 8 0" fill="none" stroke-width="2"/><path d="M75 -2 q4 3 8 -1" fill="none" stroke-width="2"/>';
  return jg(x, y, s, `
    ${feathers('M30 -14 C14 -62 -30 -92 -84 -92 C-66 -84 -70 -76 -58 -70 C-76 -64 -66 -54 -50 -52 C-62 -42 -46 -34 -26 -34 Z', far)}
    ${elimb('M-26 2 L-58 4 L-90 -2', 11, skin)}${foot(-94, -2)}
    <path d="M-36 -12 L-58 -6 L-54 16 L-30 18 Z" fill="${tunic}"/>
    <path d="M44 -18 C18 -24 -18 -20 -36 -10 C-44 -2 -40 14 -28 18 C0 14 28 14 46 8 Z" fill="${tunic}"/>
    <path d="M-20 16 C0 10 28 10 44 6" fill="none" stroke="${o.trim || '#b8322a'}" stroke-width="3"/>
    ${elimb('M-28 10 L-58 18 L-92 14', 12, skin)}${foot(-96, 14)}
    <path d="M42 -10 L56 -12 L58 -2 L44 2 Z" fill="${skin}"/>
    <circle cx="68" cy="-12" r="15" fill="${skin}"/>
    <path d="M80 -14 l7 5 l-6 2" fill="${skin}"/>
    ${o.beard ? `<path d="M58 -4 C58 12 76 16 84 4 C78 6 70 4 64 -4 Z" fill="${o.beard}"/>` : ''}
    <path d="M53 -10 C50 -28 66 -34 80 -26 C74 -24 70 -22 68 -18 C64 -12 60 -6 56 -2 Z" fill="${hair}"/>${o.curls ? `<circle cx="56" cy="-24" r="5" fill="${hair}"/><circle cx="64" cy="-30" r="5" fill="${hair}"/><circle cx="73" cy="-30" r="4.5" fill="${hair}"/>` : ''}
    <circle cx="63" cy="-9" r="3" fill="${skin}"/><circle cx="75" cy="-15" r="2" fill="${BEAST_INK}" stroke="none"/>${face}
    ${feathers('M42 -10 L22 -44 L4 -78 C-28 -100 -70 -104 -112 -96 C-94 -88 -98 -80 -86 -74 C-104 -68 -94 -58 -78 -54 C-90 -46 -74 -36 -52 -34 C-60 -26 -42 -18 -20 -16 Z', wing)}
    <path d="M-6 -74 C-30 -76 -60 -78 -88 -82 M-6 -62 C-30 -62 -58 -64 -82 -66 M-4 -48 C-26 -48 -50 -50 -70 -52 M-2 -36 C-18 -34 -36 -34 -50 -36" fill="none" stroke="#c9b98e" stroke-width="2"/>
    ${o.melting ? '<path d="M-40 -34 q-2 10 2 14 q4 -4 2 -14 M-8 -26 q-2 9 2 12 q3 -4 1 -12" fill="#f3d36a" stroke-width="1.5"/>' : ''}
    ${elimb('M40 -10 L22 -42 L4 -74', 9, skin)}<circle cx="4" cy="-75" r="6" fill="${skin}"/>
    <path d="M30 -24 l8 -5 M16 -50 l8 -5" stroke="#7a4a2a" stroke-width="4"/><path d="M24 -36 l7 -4 M10 -62 l7 -4" stroke="#f3d36a" stroke-width="5"/>`, o.cls || 'bob-slow');
};
const looseFeather = (x, y, q, k) => `<g class="ic-feather" style="animation-delay:${k * .7}s"><path transform="translate(${x} ${y}) rotate(${q})" d="M0 0 C6 -8 18 -10 26 -6 C18 0 8 4 0 0 Z M0 0 L26 -6" fill="#f6ecd2" stroke="${BEAST_INK}" stroke-width="2"/></g>`;
// a common crane flying left: long neck stretched out, red crown, legs trailing behind
const crane = (x, y, s, k) => jg(x, y, s, `<path d="M14 2 L44 6" stroke-width="2.5"/><path d="M12 -2 l14 -6 l-2 8 Z" fill="#2a2a2a"/>
  <ellipse cx="0" cy="0" rx="20" ry="7.5" fill="#b8bcc4"/><path d="M-16 -3 L-48 -8" stroke-width="7"/><path d="M-16 -3 L-48 -8" stroke="#2a2a2a" stroke-width="3.5"/>
  <circle cx="-50" cy="-8" r="4.5" fill="#2a2a2a"/><circle cx="-51" cy="-11" r="2" fill="#d9302a" stroke="none"/><path d="M-50 -5 l2 -1" stroke="#fff" stroke-width="2"/><path d="M-54 -8 l-12 2 l12 1" fill="#c9a060"/>
  <g class="flap-slow" style="animation-delay:${k * .11}s"><path d="M-6 -4 C-14 -26 0 -42 14 -48 C8 -32 10 -16 8 -4 Z" fill="#9ea4ae"/><path d="M14 -48 C10 -40 8 -36 8 -30 L2 -34 Z" fill="#2a2a2a"/></g>`);
// Zeus standing on his storm cloud, about 166 tall: winding up a throw, or laughing with his arms open
const zeusOnCloud = (x, y, threw) => `${jcloud(x - 150, y - 26, 3.6, '#8d93a6')}${brute(x, y, {
  s: .95, skin: '#d9a17a', tunic: '#f3ecd9', trim: '#f3c94a', belt: '#b8863f', hair: '#e8eef0', beard: '#e8eef0', face: 'happy',
  arms: threw ? ['M-25 -119 L-52 -138 L-64 -166', 'M25 -119 L52 -138 L64 -166'] : ['M-25 -119 L-38 -92 L-22 -72', 'M25 -119 L50 -136 L60 -158'],
  hold: [null, threw ? null : '<path transform="scale(.75)" d="M10 2 L-14 -38 L4 -38 L-8 -76 L26 -26 L8 -26 L20 4 Z" fill="#f7d14a" stroke-width="3"/>'],
  hat: '<path d="M-19 -168 C-10 -180 10 -180 19 -168 M-19 -168 l-4 -4 M-12 -175 l-3 -6 M0 -178 v-7 M12 -175 l3 -6 M19 -168 l4 -4" fill="none" stroke="#4f8a3a" stroke-width="4"/>' })}
  <path d="M${x - 70} ${y + 4} C${x - 40} ${y - 6} ${x + 40} ${y - 6} ${x + 70} ${y + 4}" fill="none" stroke="#5f6578" stroke-width="3"/>`;
const bigBolt = (x, y, s, cls = '') => `<g class="${cls}" transform="translate(${x} ${y}) scale(${s})"><path d="M10 2 L-14 -38 L4 -38 L-8 -76 L26 -26 L8 -26 L20 4 Z" fill="#f7d14a" stroke="${BEAST_INK}" stroke-width="2.5" stroke-linejoin="round"/></g>`;
const stormCloud = (x, y) => `<g class="storm">${jcloud(x - 260, y, 3.2, '#5f6578')}${jcloud(x - 60, y - 20, 3.8, '#6b7186')}${jcloud(x + 140, y + 4, 3, '#5f6578')}
  <g class="storm-flash"><path d="M${x - 180} ${y + 104} l-14 30 h12 l-10 30" fill="none" stroke="#f7d14a" stroke-width="5"/><path d="M${x + 250} ${y + 104} l12 28 h-12 l12 28" fill="none" stroke="#f7d14a" stroke-width="5"/></g></g>`;
// Boreas, the North Wind, as on the Tower of the Winds: a winged, bearded old man in a cloak and high boots, blowing a twisted shell
FACES.puff = '<path d="M-12 -165 L-3 -161 M12 -165 L3 -161" stroke-width="3"/><circle cx="-11" cy="-141" r="8" fill="#e8a888"/><circle cx="11" cy="-141" r="8" fill="#e8a888"/><circle cx="0" cy="-140" r="3.5" fill="#7a1a1a"/>';
const BOREAS_WINGS = [1, -1].map(m => `<path transform="scale(${m} 1)" d="M14 -118 C40 -168 86 -186 128 -176 C114 -168 116 -160 106 -154 C124 -150 116 -138 102 -136 C114 -126 102 -116 86 -118 C70 -108 46 -104 22 -100 Z" fill="#b9c6dc"/><path transform="scale(${m} 1)" d="M40 -140 C64 -156 88 -164 110 -166 M44 -124 C66 -134 84 -140 98 -142" fill="none" stroke="#8a9abb" stroke-width="2"/>`).join('');
const BOREAS_LEGS = `${elimb('M-12 -66 L-20 -38 L-24 -12', 14, '#d9a17a')}${elimb('M12 -66 L22 -40 L30 -16', 14, '#d9a17a')}
  <path d="M-32 -40 L-14 -38 L-14 -4 L-4 4 L-34 4 Z" fill="#8a5a2b"/><path d="M20 -42 L36 -38 L36 -6 L46 2 L20 2 Z" fill="#8a5a2b"/><path d="M-32 -36 H-14 M20 -38 H36" stroke="#f3ecd9" stroke-width="3"/>`;
const twistShell = `<path d="M-4 2 C-20 -6 -44 -10 -62 -6 C-58 2 -58 10 -62 18 C-44 18 -20 14 -4 8 Z" fill="#f2d2b0"/><path d="M-20 -4 L-18 12 M-34 -7 L-32 15 M-48 -8 L-47 17" stroke-width="2"/>`;
const boreas = (x, y, s, laughing) => brute(x, y, {
  s, skin: '#d9a17a', tunic: '#7f9cc0', trim: '#e9e2cc', belt: '#3f5a7a', hair: '#9aa4b0', beard: '#9aa4b0', face: laughing ? 'happy' : 'puff',
  back: `${BOREAS_WINGS}<path d="M-30 -124 C-50 -90 -56 -50 -62 -26 L-36 -40 L-26 -60 Z M30 -124 C50 -90 56 -50 62 -26 L36 -40 L26 -60 Z" fill="#b8322a"/>`,
  legs: BOREAS_LEGS,
  arms: laughing ? ['M-25 -119 L-46 -100 L-50 -74', 'M25 -119 L48 -138 L60 -160'] : ['M-25 -119 L-30 -136 L-8 -142', 'M25 -119 L38 -90 L28 -66'],
  hold: [laughing ? `<g transform="rotate(70)">${twistShell}</g>` : `<g transform="translate(4 -2)">${twistShell}</g>`, null], cls: 'bob-slow' });
// the gust: long curling lines streaming left from his shell
const gust = (x, y, cls) => `<g class="gust ${cls}" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round">${[[-10, 0, 330], [0, 24, 280], [-6, -24, 250], [8, 46, 220]].map(([dx, dy, L]) => `<path d="M${x + dx} ${y + dy} C${x - L * .3} ${y + dy - 14} ${x - L * .6} ${y + dy + 14} ${x - L} ${y + dy} c-16 -2 -20 -18 -8 -22"/>`).join('')}</g>`;
// the rocks of Mount Chimaera, with fire coming straight out of the ground
const chimaeraFires = (x, y) => jg(x, y, 1, `<path d="M-130 4 C-110 -30 -70 -52 -20 -56 C30 -58 90 -40 130 4 Z" fill="#a39a8a"/><path d="M-80 -30 l16 10 l-6 12 M30 -44 l10 16 l18 2 M70 -20 l-12 10" fill="none" stroke="#6f675a"/>
  ${[[-60, -36, 1], [-10, -52, 1.3], [44, -40, 1.1], [86, -18, .8]].map(([a, b, k], i) => `<g class="flame" style="animation-delay:${i * .13}s"><path d="M${a} ${b} C${a - 14 * k} ${b - 14 * k} ${a - 8 * k} ${b - 34 * k} ${a} ${b - 46 * k} C${a + 4 * k} ${b - 30 * k} ${a + 14 * k} ${b - 24 * k} ${a + 10 * k} ${b - 8 * k} C${a + 8 * k} ${b - 2 * k} ${a + 4 * k} ${b} ${a} ${b} Z" fill="#f3a33a"/><path d="M${a} ${b} C${a - 6 * k} ${b - 8 * k} ${a - 2 * k} ${b - 20 * k} ${a + 2 * k} ${b - 26 * k} C${a + 6 * k} ${b - 16 * k} ${a + 6 * k} ${b - 6 * k} ${a} ${b} Z" fill="#f7e05a" stroke="none"/></g>`).join('')}`);
const helicon = () => `<path d="M330 300 C400 268 470 222 540 212 C560 209 580 210 600 216 C660 232 720 270 800 300 Z" fill="#8fa86a" stroke="#6f8f4a" stroke-width="2.5"/>
  <path d="M470 240 l14 -6 l6 10 M610 236 l14 4 l2 12 M520 262 l10 -4" fill="none" stroke="#6f8f4a" stroke-width="2.5"/>${olive(430, 272, .5)}${olive(700, 276, .5)}
  <g class="hc-spring"><ellipse cx="556" cy="226" rx="30" ry="7" fill="#8fd0ee" stroke="#4f8fc0" stroke-width="2.5"/><g class="hc-spurt"><path d="M548 222 C540 206 544 190 556 182 C568 190 572 206 564 222 Z" fill="#bfe6f7" stroke="#4f8fc0" stroke-width="2.5"/><path d="M556 190 v24" stroke="#fff" stroke-width="3"/></g>
    <path d="M586 228 C620 236 640 252 660 280" fill="none" stroke="#5aa0e0" stroke-width="6" stroke-linecap="round"/><text class="pg-sfx" x="610" y="196">CLOP!</text>${tag(510, 262, 'The Hippocrene spring')}</g>
  ${tag(660, 296, 'Mount Helicon')}`;
const SEA_A = 2240, SEA_B = 3080;
const pgLand = (a, b) => Array.from({ length: Math.ceil((b - a) / 380) }, (_, k) => { const x = a + k * 380 - 60; return `<path d="M${x} 300 C${x + 80} ${246 - (k % 3) * 10} ${x + 260} ${246 - (k % 2) * 14} ${x + 420} 300 Z" fill="${k % 2 ? '#a8c47a' : '#93b468'}" stroke="#6f8f4a" stroke-width="2.5"/>`; }).join('');
const PEG_FIRST = JOURNEYS.pegasus;
JOURNEYS.pegasus = {
  intro: 'Note Beast rides Pegasus, the flying horse, across Greece and over the sea to Lycia, to visit the Chimera. Who will they meet up in the sky?',
  title: 'Note Beast Flies on Pegasus', aria: 'Note Beast riding the winged horse Pegasus past Icarus, Zeus and the North Wind, to visit the Chimera',
  sky: ['#86c3ee', '#fdf3df'], sight: 'The Chimera’s hill is in sight!', done: 'Note Beast and the Chimera had a party!',
  travelerKey: p => { const x = travelerX(p); return x >= 2820 && x < 2990 ? 'tumble' : x >= 2100 ? 'bolt' : 'fly'; },
  traveler: p => {
    const k = JOURNEYS.pegasus.travelerKey(p), held = k === 'fly' ? '' : `<g class="pg-fizz">${bigBolt(386, 102, .8)}<path d="M370 40 l-8 -6 M394 34 l2 -10 M412 50 l9 -4" stroke="#f7d14a" stroke-width="3" stroke-linecap="round"/></g>`;
    const horse = `<g transform="translate(-10 -20)">${pegasusSvg()}</g>${held}`;
    return k === 'tumble' ? `<g class="pg-tumble">${horse}</g>${tag(170, 196, 'Pegasus')}` : `${horse}${tag(170, 196, 'Pegasus')}`;
  },
  beats: [
    [600, 'pg1', 'CLOP! Pegasus kicks Mount Helicon, and a spring bubbles up!', () => hooves(.1, 3)],
    [820, 'pg2', 'Cranes, flying south for the winter. HONK, HONK!', () => [0, .35, .8, 1.1].forEach(t => { eTone(330, .1 + t, .12, .16, 'square'); eTone(262, .22 + t, .14, .14, 'square'); })],
    [1100, 'pg3', 'Who’s that? People flying on wings of feathers!', () => whoosh(.1)],
    [1300, 'pg4', 'Icarus, not so close to the sun! The wax is melting!', () => [0, .2, .4].forEach((t, k) => eTone(660 - k * 120, .1 + t, .16, .16, 'sine'))],
    [1500, 'hit1', 'Pegasus gives Icarus a lift back down to his dad. Phew!', () => [0, .12, .24].forEach((t, k) => eTone(520 + k * 130, .15 + t, .14, .16, 'sine'))],
    [1700, 'pg5', 'Down below: Athens, with the Parthenon on its hill!'],
    [1900, 'pg6', 'Dark clouds ahead… RUMBLE, RUMBLE!', () => { const a = audioReady(); if (a) noiseBurst(a.currentTime + .1, 1.6, 140, 60, .7, .8, 'lowpass'); }],
    [2100, 'hit2', 'CRACK! Note Beast caught Zeus’s thunderbolt!', () => { const a = audioReady(); if (a) { noiseBurst(a.currentTime + .05, .25, 3000, 600, .7, .7); noiseBurst(a.currentTime + .2, 1.2, 200, 60, .6, .8, 'lowpass'); } }],
    [2300, 'pg7', 'Zeus laughs: “Keep it for the party!”'],
    [2470, 'pg8', 'Now over the sea! Look, dolphins!', () => blub(.1)],
    [2640, 'pg9', 'Boreas, the North Wind! He’s puffing out his cheeks…'],
    [2820, 'pg10', 'WHOOSH! Hold on tight, Note Beast!', () => windSound(.05, .7)],
    [2990, 'hit3', 'Pegasus rides the wind like a wave. Wheee!', () => whoosh(.1)],
    [3190, 'pg11', 'Fire coming out of the rocks! Who lives here?', () => { const a = audioReady(); if (a) noiseBurst(a.currentTime + .1, 1.4, 900, 300, .35, .6); }]],
  world: () => `${[120, 1300, 2700, 3700].map((x, k) => jcloud(x, 20 + (k % 3) * 18, .9)).join('')}
    <g class="sun-glow"><circle cx="1850" cy="36" r="48" fill="#fff3b0" fill-opacity=".55" stroke="none"/><circle cx="1850" cy="36" r="30" fill="#f7d14a" stroke="#e0a830" stroke-width="3"/></g>
    ${pgLand(-200, SEA_A)}${pgLand(SEA_B, 4300)}
    <path d="M${SEA_A - 40} 300 C${SEA_A - 10} 270 ${SEA_A + 20} 258 ${SEA_A + 60} 256 L${SEA_B - 60} 256 C${SEA_B - 20} 258 ${SEA_B + 10} 270 ${SEA_B + 40} 300 Z" fill="#3f8fc8" stroke="#2f6f9a" stroke-width="2.5"/>
    ${wavesRun(SEA_A + 80, SEA_B - 80, 270, '#bfe3f3')}${wavesRun(SEA_A + 120, SEA_B - 120, 288, '#8fc4e6')}${tag(2900, 296, 'The Aegean Sea', true)}
    <path d="M-200 292 C200 280 300 296 330 292" fill="none" stroke="#5aa0e0" stroke-width="7"/>
    ${olive(220, 270, .6)}${sheep(150, 276, .7)}${drumShepherd(262, 282, .27, { drum: 'back' })}${tag(262, 300, 'A shepherd')}
    ${helicon()}
    <g class="cranes">${[[0, 0], [46, 22], [92, 44], [46, -22], [92, -44], [138, 66], [138, -66]].map(([a, b], k) => crane(1100 + a, 92 + b * .7, .55, k)).join('')}${tag(1180, 160, 'Cranes')}</g>
    ${[1180, 1230, 1280].map((x, k) => `<g transform="translate(${x} ${262 + k * 4})" stroke="${BEAST_INK}" stroke-width="2"><rect x="0" y="0" width="34" height="22" fill="#efe6d2"/><path d="M-4 2 L17 -10 L38 2 Z" fill="#c8743c"/></g>`).join('')}
    ${goat(1460, 278, .8)}${sheep(1520, 276, .7)}
    ${foe(1, `${wingFlyer(1700, 176, 1, { hair: '#cfd4d8', beard: '#cfd4d8', tunic: '#d9c9a0', trim: '#4f6fa0' })}${wingFlyer(1760, 84, .85, { hair: '#6b4022', curls: true, tunic: '#e9dcc0', mood: 'oh', melting: true })}${looseFeather(1730, 110, 20, 0)}${looseFeather(1800, 120, -30, 1)}${looseFeather(1760, 132, 60, 2)}${tag(1676, 118, 'Icarus')}`,
      `${wingFlyer(1700, 176, 1, { hair: '#cfd4d8', beard: '#cfd4d8', tunic: '#d9c9a0', trim: '#4f6fa0' })}${wingFlyer(1880, 170, .85, { hair: '#6b4022', curls: true, tunic: '#e9dcc0' })}${tag(1880, 214, 'Icarus')}`)}${tag(1690, 226, 'Daedalus')}
    <path d="M1900 300 C1910 258 1940 238 1980 234 L2100 234 C2130 238 2150 262 2160 300 Z" fill="#c8b48a" stroke="#8a7a5a" stroke-width="2.5"/>${templePic(2040, 234, .55)}
    ${[1950, 1990].map(x => `<g transform="translate(${x} 270)" stroke="${BEAST_INK}" stroke-width="2"><rect x="0" y="0" width="30" height="20" fill="#efe6d2"/><path d="M-4 2 L15 -9 L34 2 Z" fill="#c8743c"/></g>`).join('')}${tag(2030, 292, 'Athens')}
    ${stormCloud(2520, 96)}
    ${foe(2, zeusOnCloud(2520, 200, false), zeusOnCloud(2520, 200, true), `${POW(2350, 150, 'CRACK!', '#f7d14a')}`)}${tag(2520, 250, 'Zeus', true)}
    ${[[2730, 262, 0], [2830, 270, 1], [2930, 262, 2]].map(([a, b, k]) => `<g class="pg-leap" style="animation-delay:${k * .5}s">${SEA_DOLPHIN(a, b, .3)}</g>`).join('')}
    ${foe(3, `${boreas(3200, 196, .95, false)}${gust(3144, 60, 'g-in')}`, `${gust(3150, 90, 'g-on')}${boreas(3200, 196, .95, true)}`)}${tag(3200, 236, 'Boreas, the North Wind', true)}
    ${cypress(3570, 270, 50)}${chimaeraFires(3420, 262)}${tag(3420, 292, 'Mount Chimaera, in Lycia')}`,
  arrival: PEG_FIRST.arrival,  // the party is the same as before
  step: () => whoosh(),
};
