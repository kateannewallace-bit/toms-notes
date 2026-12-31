/* Seven more Little Note Beast adventures (Katie, 2026-12-31): a wedding, a festival, funeral games, a sacred grove, a well, a dark road and
   the swallow song. Same rules as journeys12.js and 13. Katie: "please try to use authentic ancient art sources". */

const croak = (ms, when = 0, f = 160) => ms.forEach((t, k) => eTone(f + (k % 2) * 40, when + t, .16, .2, 'sawtooth'));
const GRASS = ['#b4c67e', '#8a9c54'];
// a village house front with a door; o.open shows the dark inside, o.big makes a giant's door
const houseFront = (x, s = 1, o = {}) => jg(x, GROUND, s, `<path d="M-110 0 V-150 H110 V0 Z" fill="${o.wall || '#f3e6c8'}"/><path d="M-128 -146 L-104 -186 H104 L128 -146 Z" fill="${o.roof || '#c9603a'}"/><path d="M-116 -160 H116 M-108 -173 H108" stroke="#9a4426" stroke-width="3"/><path d="M-110 0 V-22 H110 V0 Z" fill="#c9b48a"/><path d="M-84 -112 h30 v-26 h-30 Z M54 -112 h30 v-26 h-30 Z" fill="#4a3524"/><path d="M-69 -138 v26 M69 -138 v26" stroke="#a87b4a" stroke-width="4"/>
  <path d="M-34 0 V-116 H34 V0 Z" fill="${o.open ? '#3a2618' : '#8a5a2b'}"/>${o.open ? '' : '<path d="M0 0 V-116" stroke-width="3"/><path d="M-28 -84 H-6 M6 -84 H28 M-28 -34 H-6 M6 -34 H28" stroke="#5b3922" stroke-width="5"/><circle cx="8" cy="-58" r="5" fill="#d9a43a"/>'}<path d="M-42 -114 H42 V-124 H-42 Z" fill="#a87b4a"/>`);

/* ========== The Country Wedding ========== */
// The bride rides to her new home in a mule cart by torchlight, as on the oil flask by the Amasis Painter (Metropolitan Museum 56.11.1). A boy
// crowned with thistles and acorns hands round bread (Zenobius 3.98), there is a sesame cake (Aristophanes, Peace 869), and guests throw figs
// and nuts. Centaurs behaved very badly at a famous wedding (Odyssey 21.295–304; the west pediment at Olympia; drawn as on the Parthenon).
const sesameCake = '<path d="M-34 4 C-34 -14 34 -14 34 4 L30 18 H-30 Z" fill="#d9a55a"/><path d="M-26 -8 C-26 -24 26 -24 26 -8 C14 -2 -14 -2 -26 -8 Z" fill="#e6bd72"/><path d="M-36 2 C-26 10 -20 -2 -10 6 C0 14 8 -2 18 6 C26 10 30 2 36 2 C34 -6 -34 -6 -36 2 Z" fill="#f7c23a"/><path d="M-14 -14 h3 M-4 -17 h3 M8 -15 h3 M16 -11 h3 M-20 -10 h3 M0 -11 h3" stroke="#fff6dc" stroke-width="3"/><path d="M-4 -20 C-10 -30 -2 -38 0 -40 C4 -34 10 -30 4 -20 Z" fill="#7a3a7a"/>';
const thistleCrown = '<g transform="translate(16 -108)"><path d="M-22 6 C-14 -6 14 -8 22 2" fill="none" stroke-width="7"/><path d="M-22 6 C-14 -6 14 -8 22 2" fill="none" stroke="#6f9a4a" stroke-width="3.500"/><path d="M-18 2 l-6 -10 M-8 -3 l-3 -12 M4 -4 l2 -12 M14 -2 l6 -11" stroke="#5a8a3a" stroke-width="3"/><circle cx="-12" cy="-4" r="5" fill="#a86ab8"/><circle cx="10" cy="-5" r="5" fill="#a86ab8"/><path d="M-3 -9 h7 l-1 8 h-5 Z" fill="#b8844a"/></g>';
const cent = (x, s = .72, o = {}, flip) => `<g transform="translate(${x} ${GROUND}) scale(${flip ? -s : s} ${s}) translate(0 ${-EGROUND})">${centaur(0, 1, o)}</g>`;
const washUp = x => `${cent(x + 160, .68)}${jg(x, GROUND, 1.05, '<path d="M-44 -34 H44 L34 0 H-34 Z" fill="#a87b4a"/><path d="M-40 -34 C-50 -52 -24 -56 -18 -46 C-14 -62 12 -60 14 -48 C24 -60 48 -50 40 -34 Z" fill="#fff"/>')}${Array.from({ length: 9 }, (_, k) => `<ellipse cx="${x + 82}" cy="${GROUND - 5 - k * 9}" rx="32" ry="7" fill="${k % 2 ? '#d9793e' : '#efe2c4'}" stroke="${BEAST_INK}" stroke-width="2.500"/>`).join('')}`;
const creamFace = (x, y, s = 1) => jg(x, y, s, '<path d="M-26 -14 C-22 -32 22 -34 28 -12 C36 -4 26 14 14 10 C8 22 -6 20 -8 10 C-20 16 -34 2 -26 -14 Z" fill="#f7d98a"/><path d="M-20 -4 C-12 -12 -2 -2 6 -8 C14 -14 20 -4 24 -2" fill="none" stroke="#f7a83a" stroke-width="4"/><circle cx="-9" cy="-10" r="4" fill="#2a1a10" stroke="none"/><circle cx="9" cy="-11" r="4" fill="#2a1a10" stroke="none"/><path d="M-6 2 q6 6 12 0" fill="none" stroke-width="2.500"/>');
const duck = (x, y, s = 1, f = 1) => jg(x, y, [s * f, s], '<path d="M-26 -10 C-34 -14 -36 -22 -34 -26 C-22 -20 -8 -22 2 -18 C6 -26 4 -36 12 -40 C22 -44 32 -34 26 -26 C22 -20 26 -8 14 -2 H-14 C-22 -2 -26 -6 -26 -10 Z" fill="#fff"/><path d="M26 -34 L42 -30 L26 -26 Z" fill="#f3a33a"/><circle cx="19" cy="-33" r="2.500" fill="#2a1a10" stroke="none"/><path d="M-18 -14 C-10 -4 4 -6 8 -14" fill="none"/>');
const washing = (x0, x1) => `<path d="M${x0} ${GROUND} V${GROUND - 128} M${x1} ${GROUND} V${GROUND - 128}" stroke="#7a5232" stroke-width="8" stroke-linecap="round"/><path d="M${x0} ${GROUND - 124} Q${(x0 + x1) / 2} ${GROUND - 104} ${x1} ${GROUND - 124}" fill="none" stroke="${BEAST_INK}" stroke-width="3"/>${['#fff', '#e0a83a', '#7a9ac0', '#fff'].map((c, k) => { const x = x0 + 26 + k * (x1 - x0 - 50) / 4; return `<path d="M${x} ${GROUND - 116} h44 l4 62 q-26 10 -50 0 Z" fill="${c}" stroke="${BEAST_INK}" stroke-width="3"/>`; }).join('')}`;
const pond = (x, y, w) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="17" fill="#6fb0d8" stroke="${BEAST_INK}" stroke-width="3"/><path class="waves" d="M${x - w * .6} ${y} q10 -6 20 0 t20 0 M${x + w * .1} ${y + 5} q10 -6 20 0 t20 0" fill="none" stroke="#cfe6f5" stroke-width="3"/>`;
const couple = (x, y, s = .75) => `${elder(x - 34 * s / .75, y, s, { robe: '#fff', cloak: '#3f6ab0', trim: '#f3c94a', hair: '#3b2a1d', beard: '#3b2a1d', hat: wreathBig('#5f9a4a'), arms: ARMS.up })}${dame(x + 36 * s / .75, y, s, { gown: '#e08a2a', trim: '#f7d14a', arms: ARMS.up, hat: '<path d="M-20 -164 C-24 -190 -12 -200 0 -200 C12 -200 24 -190 20 -164 C16 -180 8 -186 0 -186 C-8 -186 -16 -180 -20 -164 Z" fill="#f3a33a"/>' })}`;
const centRide = (c = {}, o = {}) => `<g class="lnb-bounce">${calf(384, GROUND - 92, .72, { pose: 'hold', mood: 'scared', hold: `<g transform="translate(14 -8) scale(.8)">${sesameCake}</g>`, hat: '', ...c })}${cent(410, .72, {}, true)}${o.over || ''}</g>${lnbDust(300)}`;
lnbLabor('wedding', {
  intro: 'There’s a wedding in the village, and everybody’s invited! Well, nearly everybody. Little Note Beast has a very important job: he’s looking after the cake.',
  title: 'The Country Wedding', aria: 'Little Note Beast carrying the cake at a village wedding, and a centaur who was not invited',
  sight: 'I can hear the wedding music!', done: 'Little Note Beast saved the wedding!', sky: ['#7cc0ea', '#fbeccb'],
  stages: [
    [0, 'bread', () => duo({ pose: 'reach', hat: '', extra: thistleCrown, hold: '<path d="M-20 0 H26 L20 18 H-14 Z" fill="#c99a5a"/><path d="M-16 0 C-14 -14 0 -14 2 -4 C6 -16 22 -14 22 0 Z" fill="#d9a55a"/>' })],
    [780, 'sing', () => duo({ pose: 'up', extra: thistleCrown })],
    [960, 'huh', () => duo({ mood: 'oh', extra: thistleCrown })],
    [1140, 'cake', () => duo({ pose: 'reach', mood: 'scared', extra: thistleCrown, hold: `<g transform="translate(20 -8)">${sesameCake}</g>` })],
    [1690, 'snort', () => `${uncleRight(110, GROUND, .74, { mood: 'fierce' })}${calf(300, GROUND, .92, { pose: 'reach', mood: 'scared', tilt: -12, hold: `<g transform="translate(20 -8)">${sesameCake}</g>` })}<g class="lnb-rattle">${cent(520, .74)}</g><path d="M446 104 c-20 -8 -34 6 -54 0 M446 118 c-18 -4 -30 10 -48 6" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`],
    [1870, 'ride', () => `${uncleRight(70, GROUND, .74, { mood: 'fierce' })}${centRide()}${speedLines(290, 90)}`],
    [2060, 'wash', () => `${uncleRight(70, GROUND, .74, { mood: 'fierce' })}${centRide({}, { over: `<path d="M412 50 C424 36 464 36 476 54 L486 118 L470 110 L456 122 L440 110 L424 120 L406 112 Z" fill="#fff" stroke="${BEAST_INK}" stroke-width="3" stroke-linejoin="round"/>` })}`],
    [2240, 'pond', () => `${uncleRight(70, GROUND, .74, { mood: 'fierce' })}${centRide()}${splashUp(360, 250)}${splashUp(450, 254)}${duck(540, 120, 1)}${duck(250, 90, .9, -1)}${duck(610, 70, .8)}${duck(660, 170, .9)}`],
    [2420, 'block', () => `<g transform="translate(-60 0)">${centRide()}</g>${uncleBull(770, GROUND, .8, { bell: true })}`],
    [2600, 'fly', () => `<g transform="rotate(-14 400 ${GROUND})">${cent(400, .72, {}, true)}</g>${lnbDust(480)}<g class="lnb-fly">${calf(600, 170, .8, { pose: 'up', mood: 'scared' })}</g><g class="lnb-fly"><g transform="translate(500 90) rotate(24)" stroke="${BEAST_INK}" stroke-width="3">${sesameCake}</g></g>${uncleBull(800, GROUND, .8, { bell: true, mood: 'kind' })}${POW(300, 60, 'SKREEE!', '#f3e08a')}`],
    [2790, 'splat', () => `${cent(400, .72, {}, true)}${creamFace(432, 84, 1)}${uncleBull(720, GROUND, .8, { bell: true, mood: 'kind' })}${calf(740, GROUND - 124, .62, { pose: 'up', mood: 'oh' })}${POW(560, 70, 'SPLAT!', '#f7d98a')}`],
    [2980, 'yum', () => `${duo({ pose: 'up' })}${cent(640, .72)}${creamFace(608, 84, .8)}${dame(880, GROUND, 1, { gown: '#e08a2a', trim: '#f7d14a', arms: ARMS.point })}`],
    [3170, 'dish', () => duo({ pose: 'reach' })]],
  home: () => `${uncleRight(120, GROUND, .74, { mood: 'kind' })}<g class="lnb-stomp">${calf(310, GROUND, .92, { pose: 'up', extra: thistleCrown })}</g>`,
  beats: [
    [400, 'wd1', 'He’s the bread boy, so he gets a crown of thistles. Ow. Prickly.', () => tingSound(.1, 3)],
    [590, 'wd2', 'Here comes the bride, in a cart pulled by a mule! Hooray!', () => { cheerSnd(.05, 1.2); hooves(.2, 6); }],
    [780, 'fx-dusk', 'Light the torches! Everybody sings! Everybody’s very LOUD!', () => chord([60, 64, 67, 72], .1)],
    [960, 'wd4', 'CLIP. CLOP. CLIP. CLOP. Who’s that? Nobody invited a HORSE.', () => [0, .35, .7, 1.05].forEach(t => footsteps(.1 + t))],
    [1140, 'hit1', 'That’s not a horse. It’s a CENTAUR! And he’s NOT on the list!', () => boomSound(.05, .9, .7)],
    [1330, 'wd6', 'He eats the flowers. He eats the flute. He eats the bride’s SHOE!', () => { gulp(.1); gulp(.6); gulp(1.1); }],
    [1510, 'wd7', 'Now he’s looking at the CAKE. Guess who’s holding it?', () => { eTone(110, .1, 1, .2, 'sine'); eTone(116, .7, .8, .2, 'sine'); }],
    [1690, 'wd8', 'SNORT! Right in his face! His knees go knock, knock, knock.', () => { grunt('angry', .05); [.6, .75, .9].forEach(t => pop(t)); }],
    [1870, 'wd9', 'Scooped up, cake and all! GALLOPITY GALLOPITY! STOP, THIEF!', () => { whoosh(.05); hooves(.3, 14); }],
    [2060, 'wd10', 'Right through the washing! Now the centaur can’t SEE!', () => { whoosh(.05); hooves(.3, 8); }],
    [2240, 'wd11', 'Right through the duck pond! QUACK QUACK QUACK QUACK!', () => { splash(.05); [.3, .5, .7, .9, 1.1].forEach((t, k) => eTone(430 + (k % 2) * 60, t, .13, .2, 'sawtooth')); }],
    [2420, 'wd12', 'And who’s that, standing in the road? It’s UNCLE.', () => { hooves(.05, 6); grunt('angry', .9); }],
    [2600, 'wd13', 'SKREEEEE! Up goes the cake! Up goes Little Note Beast!', () => { whoosh(.05); fallWhistle(.3); }],
    [2790, 'wd14', 'He lands on Uncle. The cake lands… SPLAT. On the centaur.', () => { boing(.05); boomSound(.4, .3, .7); }],
    [2980, 'wd15', '“Mmm. DELICIOUS,” says the centaur. “Er… sorry.” The bride points.', () => gulp(.1)],
    [3170, 'wd16', 'At the washing-up. Two hundred plates! Scrub, scrub, scrub!', () => { crashSnd(.1); const a = audioReady(); if (a) [.5, .8, 1.1].forEach(t => noiseBurst(a.currentTime + t, .16, 2400, 3000, .3)); }]],
  back: () => fxBack({ sun: [850, 74] }), far: () => hillsFar('#a8c080', '#86a05c'),
  world: () => `${groundSvg(0, ...GRASS)}${houseFront(80, .95)}${olive(420, GROUND, 1.1)}<g class="wd-cart">${couple(1010, GROUND - 50, .72)}${cartPic(1000, GROUND)}${mulePic(1270, GROUND, .92)}${lnbTag(1010, GROUND, 'The bride and groom')}</g>
    ${[1080, 1330, 1900].map(x => torch(x, GROUND)).join('')}<g class="wd-party">${feastTable(1420, GROUND, 170)}${greekFolk(1500, GROUND, { s: 1.6, k: 3, arms: 'up' })}</g><g class="wd-cent">${foe(1, '', `${cent(1640, .74)}${lnbTag(1660, GROUND, 'The centaur')}<g class="wd-shoe"><g transform="translate(1602 ${GROUND - 158}) scale(.5)" stroke="${BEAST_INK}" stroke-width="4">${sandalPic}</g></g>`)}</g>
    ${washing(2040, 2250)}${pond(2430, GROUND + 14, 135)}${houseFront(3080, .9, { wall: '#efdcc0' })}${torch(3230, GROUND)}
    <g class="wd-dish">${washUp(3490)}</g>`,
  front: () => fxFront(),
  arrival: () => `${couple(556, GROUND, .95)}${washUp(722)}${petalsSvg(['#8a4a7a', '#c9a06a', '#a87b4a', '#f3c94a'])}${bubbleSvg('Throw the figs! Throw the nuts! HOORAY!', 720, 350)}`,
  arrive: () => { if (!hearing()) { cheerSnd(.1); panTune(1); } },
});

/* ========== The Runaway Snake ========== */
// Tame snakes really lived in the temples of Asklepios, the god of healing (Pausanias 2.28.1), and at Athens the holy snake of the Acropolis was
// given a honey cake every month (Herodotus 8.41). Greek sculptors carved such snakes huge, with a beard and a crest (the reliefs of Zeus
// Meilichios from Piraeus, in Berlin and Athens). Holy things were carried in processions in a round basket with a lid, the kiste.
const kiste = (o = {}) => `<path d="M-32 -14 H32 L28 34 H-28 Z" fill="#c99a5a"/><path d="M-31 -2 H31 M-30 10 H30 M-29 22 H29 M-18 -14 V34 M-4 -14 V34 M10 -14 V34 M23 -14 V34" stroke="#8a6232" stroke-width="2.500"/>${o.open ? '' : '<path d="M-36 -14 C-34 -30 34 -30 36 -14 Z" fill="#b8843e"/><circle cy="-29" r="5" fill="#8a5a2b"/>'}`;
const SNK = { c: '#c9a04a', d: '#7a5a22', b: '#f3e2ac' };
const snakeBody = (d, w = 20) => `<path d="${d}" fill="none" stroke="${BEAST_INK}" stroke-width="${w + 6}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${SNK.c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${SNK.d}" stroke-width="${w * .42}" stroke-dasharray="${w * .5} ${w * .55}"/>`;
// the head, facing right from its neck at (0, 0); o.open, o.sleep, o.cake
const snakeHead = (x, y, s = 1, q = 0, o = {}) => `<g transform="translate(${x} ${y}) rotate(${q}) scale(${Array.isArray(s) ? s.join(' ') : s})" stroke="${BEAST_INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M-6 -12 L-10 -30 L4 -18 L8 -34 L18 -18 L28 -28 L30 -12 Z" fill="#b8432c"/>${o.open ? `<path d="M4 6 L58 34 C48 42 20 34 0 20 Z" fill="${SNK.b}"/><path d="M8 4 L60 -14 L56 30 L14 14 Z" fill="#8a1f2a"/><path d="M30 10 C44 12 52 8 64 14 l8 -5 M64 14 l8 5" fill="none" stroke="#e0503a" stroke-width="4"/><path d="M50 -10 l-3 13 l-6 -10 M50 28 l-4 -11 l-5 8" fill="#fff" stroke-width="2"/>` : ''}
  <path d="M-10 ${o.open ? 6 : 12} C-16 -8 -4 -20 14 -20 C36 -22 56 -14 64 ${o.open ? -10 : 0} C64 ${o.open ? -4 : 10} 40 ${o.open ? 2 : 14} -10 ${o.open ? 8 : 12} Z" fill="${SNK.c}"/>${o.open ? '' : `<path d="M22 9 C36 9 50 7 62 2" fill="none" stroke-width="2.500"/>${o.sleep ? '' : '<path d="M62 4 h12 l6 -5 M74 4 l6 5" fill="none" stroke="#e0503a" stroke-width="3"/>'}`}<path d="M0 ${o.open ? 20 : 11} L6 ${o.open ? 40 : 34} L12 ${o.open ? 24 : 13} L18 ${o.open ? 42 : 36} L24 ${o.open ? 28 : 13} Z" fill="#7a5a22"/>${o.sleep ? '<path d="M18 -8 q8 6 15 0" fill="none"/>' : '<ellipse cx="26" cy="-8" rx="8" ry="7" fill="#ffe24a"/><path d="M26 -14 V-2" stroke-width="4"/><path d="M15 -18 L36 -13" stroke-width="4"/>'}</g>`;
const auletes = (x, s = 1.05, o = {}) => `${worker(x, GROUND, .92, { tunic: '#e0a83a', arms: ['M-18 -126 L-44 -112 L-24 -140', 'M18 -126 L2 -108 L-10 -134'] })}${jg(x, GROUND, .92, '<path d="M-2 -152 L-62 -118 M-2 -150 L-46 -104" stroke-width="8"/><path d="M-2 -152 L-62 -118 M-2 -150 L-46 -104" stroke="#d9b06a" stroke-width="4"/>')}`;
const lumpCloth = (x, y, w = 130, h = 74) => `<path d="M${x - w * .7} ${y} C${x - w * .5} ${y - 10} ${x - w * .5} ${y - h} ${x} ${y - h} C${x + w * .5} ${y - h} ${x + w * .5} ${y - 10} ${x + w * .7} ${y} Z" fill="#fff" stroke="${BEAST_INK}" stroke-width="3"/><path d="M${x - w * .36} ${y - 14} C${x - w * .2} ${y - 40} ${x - w * .2} ${y - 50} ${x - 8} ${y - h + 10} M${x + w * .34} ${y - 14} C${x + w * .2} ${y - 36} ${x + w * .16} ${y - 50} ${x + 14} ${y - h + 12}" fill="none" stroke="#c9c0b0" stroke-width="3"/><path d="M${x - w * .7} ${y - 3} H${x + w * .7}" stroke="#c8382e" stroke-width="4"/>`;
lnbLabor('snake', {
  intro: 'Today is the healing god’s festival. There’s music, and cake, and a grand parade. And Little Note Beast has been given the holy basket to carry. He must not look inside!',
  title: 'The Runaway Snake', aria: 'Little Note Beast letting the holy snake out of its basket at the festival of Asklepios',
  sight: 'The temple is in sight!', done: 'Little Note Beast caught the holy snake!', sky: ['#8accf0', '#fdf0cc'],
  stages: [
    [0, 'carry', () => duo({ pose: 'hug', hold: `<g transform="translate(12 -14)">${kiste()}</g>` })],
    [770, 'hiss', () => duo({ pose: 'hug', mood: 'oh', hold: `<g class="lnb-rattle"><g transform="translate(12 -14)">${kiste()}</g></g>` })],
    [950, 'pop', () => `${uncleRight(165, GROUND, .74, { mood: 'kind' })}${snakeBody('M404 190 C400 150 440 150 430 110', 18)}${calf(350, GROUND, .92, { pose: 'hug', mood: 'scared', tilt: -10, hold: `<g transform="translate(12 -14)">${kiste({ open: true })}</g>` })}${snakeHead(430, 104, [-.8, .8], 0)}<g class="lnb-fly"><g transform="translate(500 80) rotate(30)" stroke="${BEAST_INK}" stroke-width="3"><path d="M-36 -14 C-34 -30 34 -30 36 -14 Z" fill="#b8843e"/></g></g>${POW(560, 120, 'POP!', '#f3e08a')}`],
    [1130, 'long', () => `${uncleRight(110, GROUND, .74, { mood: 'fierce' })}${jg(500, GROUND - 32, .95, kiste({ open: true }))}${snakeBody('M500 200 C492 120 560 110 580 160 C600 220 650 240 690 190 C730 140 700 110 660 100', 20)}${snakeHead(656, 100, [-1, 1], 0)}${calf(330, GROUND, .92, { pose: 'cover', mood: 'scared' })}`],
    [1310, 'squeeze', () => `${uncleRight(110, GROUND, .74, { mood: 'fierce' })}${snakeBody(`M500 ${GROUND - 6} C450 ${GROUND + 4} 400 ${GROUND} 390 ${GROUND - 14}`, 18)}<g class="lnb-rattle">${calf(350, GROUND, .92, { pose: 'cover', mood: 'scared' })}${[20, 44, 68].map(d => snakeBody(`M316 ${GROUND - d - 8} C326 ${GROUND - d + 8} 378 ${GROUND - d + 8} 388 ${GROUND - d - 8}`, 17)).join('')}</g>${snakeBody(`M388 ${GROUND - 76} C430 ${GROUND - 96} 440 ${GROUND - 140} 428 ${GROUND - 166}`, 17)}${snakeHead(430, GROUND - 168, [-.85, .85], 0)}`],
    [1490, 'tickle', () => `${uncleRight(110, GROUND, .74, { mood: 'kind' })}${calf(340, GROUND, .92, { pose: 'reach' })}${snakeBody(`M660 ${GROUND - 4} C600 ${GROUND + 6} 560 ${GROUND - 30} 520 ${GROUND - 8} C470 ${GROUND + 8} 470 ${GROUND - 80} 446 ${GROUND - 82}`, 19)}<g class="lnb-wobble">${snakeHead(446, GROUND - 84, [-.9, .9], 14, { sleep: true })}</g>`],
    [1680, 'chase', () => duo({ pose: 'reach', mood: 'oh', cls: 'calf-run' })],
    [2220, 'jump', () => `${uncleRight(165, GROUND, .74, { mood: 'kind' })}<g class="lnb-bounce">${calf(330, GROUND - 20, .92, { pose: 'up', mood: 'scared' })}</g>`],
    [2410, 'where', () => duo({ mood: 'oh' })],
    [2600, 'over', () => `${uncleRight(110, GROUND, .74, { mood: 'fierce' })}${calf(330, GROUND, .92, { pose: 'cover', mood: 'scared' })}${snakeBody('M470 34 C520 60 540 120 500 128', 20)}<g class="bob-slow">${snakeHead(498, 124, [-1.15, 1.15], 6, { open: true })}</g>`],
    [2790, 'cake', () => `${uncleRight(110, GROUND, .74, { mood: 'kind' })}${calf(330, GROUND, .92, { pose: 'reach', mood: 'oh' })}${snakeBody('M500 30 C550 60 560 130 510 150', 20)}${snakeHead(508, 148, [-1.15, 1.15], 6, { open: true })}<g transform="translate(420 156) scale(.8)" stroke="${BEAST_INK}" stroke-width="3">${sesameCake}</g>`],
    [2980, 'lump', () => `${duo({ pose: 'up' })}${snakeBody(`M780 ${GROUND - 6} C720 ${GROUND + 6} 700 ${GROUND - 34} 640 ${GROUND - 12} C600 ${GROUND} 560 ${GROUND - 6} 520 ${GROUND - 34}`, 19)}<ellipse cx="640" cy="${GROUND - 16}" rx="36" ry="22" fill="${SNK.c}" stroke="${BEAST_INK}" stroke-width="3"/><path d="M618 ${GROUND - 18} h44" stroke="${SNK.d}" stroke-width="8" stroke-dasharray="9 9"/>${snakeHead(520, GROUND - 34, [-.95, .95], 0)}`],
    [3160, 'home2', () => `${duo({ pose: 'reach' })}${snakeBody('M470 214 C460 188 500 186 512 202', 17)}${snakeHead(508, 198, .8, 8, { sleep: true })}${jg(486, GROUND - 34, 1, kiste({ open: true }))}${zzz(560, 150)}`]],
  home: () => `${uncleRight(120, GROUND, .74, { mood: 'kind' })}${calf(310, GROUND, .92, { pose: 'hug', hold: `<g transform="translate(12 -14)">${kiste()}</g>` })}`,
  beats: [
    [400, 'sk1', 'It’s the healing god’s festival! He gets to carry the holy basket.', () => chord([60, 64, 67], .1)],
    [590, 'sk2', 'Rule one: don’t drop it. Rule two: DON’T look inside.', () => tingSound(.1, 2)],
    [770, 'sk3', 'Tsssss. The basket is HISSING. Just one tiny little look…', () => { const a = audioReady(); if (a) noiseBurst(a.currentTime + .1, 1.1, 5200, 6400, .3, 1.5); }],
    [950, 'sk4', 'POP! Off comes the lid! Two yellow eyes look back at him.', () => { pop(.05); boing(.1); }],
    [1130, 'sk5', 'It’s the god’s own SNAKE! It keeps coming… and coming…', () => { const a = audioReady(); if (a) noiseBurst(a.currentTime + .05, 1.6, 4200, 6400, .35, 1.2); }],
    [1310, 'sk6', 'Round his legs! Round his tummy! Round his neck! SQUEEEEEZE!', () => { eTone(300, .1, .9, .2, 'sine'); eTone(420, .6, .7, .2, 'sine'); }],
    [1490, 'sk7', 'Quick, tickle its chin! It giggles, it lets go… and it’s OFF!', () => { [0, .12, .24, .36, .48].forEach((t, k) => eTone(700 + (k % 2) * 140, .1 + t, .09, .14, 'sine')); whoosh(.8); }],
    [1680, 'sk8', 'Up the priest’s robe! “EEEEK! OOOH! It’s in my SLEEVE!”', () => [0, .2, .5].forEach((t, k) => eTone(620 + k * 120, .1 + t, .22, .18, 'triangle'))],
    [1860, 'sk9', 'Down the flute player’s pipes! The tune comes out “PHHHBBBT!”', () => { tone(72, .05, .3, .3); tone(74, .3, .3, .3); croak([0, .1, .2, .3, .4], .7, 90); }],
    [2040, 'sk10', 'Under the tablecloth! That big lump is coming THIS way…', () => { eTone(98, .1, 1.2, .2, 'sine'); eTone(104, .9, .8, .2, 'sine'); }],
    [2220, 'hit1', '“MAAAAA!” Oh. It’s only a goat.', () => { bleat(.05); boing(.6); }],
    [2410, 'sk12', 'Then where’s the snake? …Why is everybody looking UP?', () => eTone(392, .2, .4, .14, 'sine')],
    [2600, 'sk13', 'It’s in the TREE. And it’s opening its enormous MOUTH…', () => { boomSound(.05, 1.2, .6); const a = audioReady(); if (a) noiseBurst(a.currentTime + .4, 1.1, 5200, 6400, .4, 1.5); }],
    [2790, 'sk14', 'Wait! CAKE! The holy snake’s favorite is HONEY CAKE!', () => { tingSound(.1, 3); gulp(1); }],
    [2980, 'sk15', 'GULP! It swallowed it whole. Look at that lump!', () => { gulp(.05); boing(.5); }],
    [3160, 'sk16', 'And it curls up in its basket, all by itself. “Burp.”', () => croak([0, .1], .5, 80)]],
  far: () => hillsFar('#a8c080', '#86a05c'),
  world: () => `${groundSvg(0, '#d9c890', '#a8935a')}${jcloud(200, 26)}${houseFront(60, .9)}${cypress(560, GROUND, 130)}${greekFolk(690, GROUND, { s: 1.6, k: 2 })}${greekFolk(790, GROUND, { s: 1.6, k: 3, arms: 'up' })}${lnbTag(740, GROUND, 'The parade')}
    ${olive(1240, GROUND, 1.1)}<g class="sk-priest">${priest(2010, GROUND, 1, { arms: ARMS.out })}<g class="sk-in1">${snakeBody(`M2060 ${GROUND - 4} C2090 ${GROUND + 6} 2110 ${GROUND - 20} 2130 ${GROUND - 6}`, 14)}${snakeHead(2076, GROUND - 128, .75, 6)}</g></g>${lnbTag(2010, GROUND, 'The priest')}
    ${auletes(2230)}<g class="sk-in2">${snakeBody(`M2200 ${GROUND - 128} C2180 ${GROUND - 100} 2150 ${GROUND - 128} 2150 ${GROUND - 90} C2150 ${GROUND - 60} 2180 ${GROUND - 60} 2176 ${GROUND - 30}`, 12)}${snakeHead(2176, GROUND - 28, [-.5, .5], -70)}</g>${lnbTag(2230, GROUND, 'The flute player')}
    <g class="sk-lump">${foe(1, lumpCloth(2700, GROUND), `${goatPic(2660, GROUND, 1)}<path d="M2606 ${GROUND - 60} C2620 ${GROUND - 92} 2690 ${GROUND - 84} 2710 ${GROUND - 60} L2716 ${GROUND - 30} C2690 ${GROUND - 46} 2650 ${GROUND - 40} 2636 ${GROUND - 34} Z" fill="#fff" stroke="${BEAST_INK}" stroke-width="3"/>`)}</g>
    ${jg(2820, GROUND, 1.9, `<path d="M-14 0 C-8 -30 -10 -60 -12 -84 H14 C10 -60 12 -30 18 0 Z" fill="#6b4a2a"/>`)}<path d="M2560 60 C2540 10 2600 -30 2660 -24 C2700 -60 2900 -60 2940 -20 C3010 -30 3060 20 3030 62 C2990 104 2900 96 2860 84 C2800 104 2600 110 2560 60 Z" fill="#4f7a3a" stroke="${BEAST_INK}" stroke-width="3"/>
    <g class="sk-folk">${greekFolk(3010, GROUND, { s: 1.6, k: 0 })}${greekFolk(3100, GROUND, { s: 1.6, k: 1, arms: 'up' })}</g>`,
  arrival: () => `${jg(870, GROUND, 1, `<g transform="scale(1.9)">${templePic(0, 0, 1).replace(/<\/?g[^>]*>/g, '')}</g>`)}${priest(560, GROUND, 1)}${greekFolk(690, GROUND, { s: 1.6, k: 2, arms: 'up', cls: 'athenian a2' })}${petalsSvg()}${bubbleSvg('You didn’t look inside… did you?', 740, 320)}`,
  arrive: () => { if (!hearing()) { cheerSnd(.1); panTune(1); } },
});

/* ========== The Great Chariot Race ========== */
// Greeks honored a great man who had died with games. In the Iliad (book 23) chariots race round a turning post, a dry tree stump with two
// white stones; one driver loses his chariot, another cheats on the narrow stretch, and a runner slips in the cow dung (23.774–781). Prizes
// were tripods and cauldrons. The light car with four-spoked wheels, and the stepped stand full of shouting people, are as Sophilos painted
// them about 580 BC (his Games for Patroklos, Athens 15499). The grave is a high round mound with a stone on top.
const raceCar = (x, y, o = {}) => jg(x, y, .9, `${o.pole === false ? '' : '<path d="M20 -44 C70 -44 90 -80 170 -92" fill="none" stroke-width="10"/><path d="M20 -44 C70 -44 90 -80 170 -92" fill="none" stroke="#a87b4a" stroke-width="5"/>'}${o.who || ''}<path d="M-46 -36 H42 V-46 H-46 Z" fill="${o.c || '#b8432c'}"/><path d="M36 -44 C44 -70 44 -92 30 -100 C14 -108 -6 -88 -20 -92 C-34 -94 -40 -70 -44 -46" fill="none" stroke-width="10"/><path d="M36 -44 C44 -70 44 -92 30 -100 C14 -108 -6 -88 -20 -92 C-34 -94 -40 -70 -44 -46" fill="none" stroke="${o.c || '#b8432c'}" stroke-width="5"/><path d="M32 -46 C38 -66 38 -84 28 -94 L10 -88 V-46 Z" fill="${o.c || '#b8432c'}"/>
  ${o.wheel === false ? '' : `<g class="${o.still ? '' : 'lnb-roll fast'}"><circle cx="-4" cy="-32" r="30" fill="none" stroke-width="12"/><circle cx="-4" cy="-32" r="30" fill="none" stroke="#c98a3a" stroke-width="6"/><path d="M-32 -32 H24 M-4 -60 V-4" stroke-width="9"/><path d="M-32 -32 H24 M-4 -60 V-4" stroke="#c98a3a" stroke-width="4"/><circle cx="-4" cy="-32" r="7" fill="#f3c94a"/></g>`}`);
const wheelOff = (x, y, s = 1) => `<g class="lnb-bounce"><g transform="translate(${x} ${y}) scale(${s})" stroke="${BEAST_INK}"><circle r="30" fill="none" stroke-width="12"/><circle r="30" fill="none" stroke="#c98a3a" stroke-width="6"/><path d="M-28 0 H28 M0 -28 V28" stroke-width="9"/><path d="M-28 0 H28 M0 -28 V28" stroke="#c98a3a" stroke-width="4"/></g></g>`;
// the two of them racing: his car on the left, Uncle pulling in front
const racing = (c = {}, u = {}, o = {}) => `<g class="${o.cls ?? 'lnb-rattle'}"><g ${o.tilt ? `transform="rotate(${o.tilt} 160 ${GROUND})"` : ''}>${raceCar(150, GROUND + (o.sink || 0), { wheel: o.wheel, c: '#3f6ab0', who: `<g transform="translate(-4 -40)">${calf(0, 0, .86, { pose: 'reach', mood: 'scared', ...c })}</g>` })}</g><path d="M190 ${GROUND - 98} Q300 ${GROUND - 120} 420 ${GROUND - 118}" fill="none" stroke="${BEAST_INK}" stroke-width="3"/>${uncleRight(405, GROUND, .74, { mood: 'fierce', ...u })}</g>${o.dust === false ? '' : `${lnbDust(110)}${lnbDust(330)}`}`;
const kreon = (x, y, mood = 'happy') => brute(x, y, { s: .8, tunic: '#7a2a5a', trim: '#f3c94a', face: mood, hair: '#1d1712', beard: '#1d1712', arms: ['M-25 -119 L-46 -140 L-30 -166', 'M25 -119 L52 -106 L74 -112'] });
const rival = (x, y = GROUND) => `<g class="lnb-rattle">${raceCar(x, y, { c: '#7a2a5a', who: `<g transform="scale(1.1)">${kreon(-6, -36)}</g>` })}${warHorse(x + 236, y - 2, .6, '#3a302c', '#1d1712', '')}${warHorse(x + 216, y + 8, .6, '#7a5236', '#3b2a1d', '')}</g>`;
const stand = (x) => `<g transform="translate(${x * .2} ${GROUND * .2 - 26}) scale(.8)">${[2, 1, 0].map(r => `${[0, 1, 2].map(k => greekFolk(x - 80 + k * 80 + r * 18, GROUND - 8 - r * 38, { s: 1.15, k: k + r * 2, arms: (k + r) % 2 ? 'up' : 'side', cls: `athenian a${1 + (k + r) % 3}` })).join('')}<path d="M${x - 130} ${GROUND - r * 38} V${GROUND - r * 38 - 10} H${x + 130} V${GROUND - r * 38} Z" fill="#e6d2a4" stroke="${BEAST_INK}" stroke-width="3"/>${r ? '' : ''}`).join('')}<path d="M${x - 130} ${GROUND} V${GROUND - 86} M${x + 130} ${GROUND} V${GROUND - 86}" stroke="${BEAST_INK}" stroke-width="4"/></g>`;
const flowersAt = (x, y, n = 5) => Array.from({ length: n }, (_, k) => `<g stroke="${BEAST_INK}" stroke-width="2">${blossom(x + k * 18, y - (k % 2) * 6, ['#f7a0c0', '#fff', '#f7d14a', '#b07ae0'][k % 4], 5)}</g>`).join('');
lnbLabor('games', {
  intro: 'The old chief has died, after a very long and happy life. Everyone will miss him. The best way to say goodbye is with the thing he loved most: a great big chariot race.',
  title: 'The Great Chariot Race', aria: 'Little Note Beast and his uncle racing chariots at the funeral games of an old chief',
  sight: 'The finish line is in sight!', done: 'Little Note Beast won the great race!', sky: ['#86c4ea', '#fbe9c0'],
  stages: [
    [0, 'flowers', () => duo({ pose: 'reach', hold: `<g stroke-width="2">${blossom(0, -8, '#f7a0c0', 6)}${blossom(14, -14, '#fff', 6)}${blossom(10, 2, '#f7d14a', 6)}</g>` })],
    [780, 'hear', () => duo({ pose: 'up' })],
    [960, 'gulp', () => duo({ mood: 'oh' })],
    [1140, 'line', () => racing({ mood: 'oh' }, { mood: 'kind' }, { cls: '', dust: false })],
    [1320, 'go', () => racing({ mood: 'scared' })],
    [1500, 'dust', () => `${racing()}<g class="lnb-dust">${[[640, 210, 44], [710, 180, 54], [800, 206, 60], [900, 190, 52], [560, 226, 30]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="#e6d3a4" stroke="#b89a5a" stroke-width="3"/>`).join('')}</g>`],
    [1680, 'cheat', () => `${racing()}${rival(640)}${tag(660, GROUND + 30, 'Kreon the Cheat')}`],
    [1860, 'crunch', () => `${racing({ pose: 'up' }, {}, { tilt: -8, wheel: false })}${rival(620)}${wheelOff(150, 90)}${POW(330, 60, 'CRUNCH!', '#ffb060')}${tag(640, GROUND + 30, 'Kreon the Cheat')}`],
    [2050, 'post', () => racing({ pose: 'cover' }, {}, { tilt: -5 })],
    [2230, 'turn', () => `<g transform="rotate(-10 300 ${GROUND})">${racing({ pose: 'up' }, {}, { tilt: -12 })}</g><path d="M60 ${GROUND + 16} C200 ${GROUND + 34} 400 ${GROUND + 34} 560 ${GROUND + 10}" fill="none" stroke="#a3824e" stroke-width="7" stroke-linecap="round"/>`],
    [2410, 'snap', () => `${racing({ pose: 'up' }, {}, { wheel: false, sink: 26 })}${wheelOff(40, 110)}<path d="M100 ${GROUND - 2} l-40 -16 M96 ${GROUND + 6} l-50 -2 M110 ${GROUND - 10} l-28 -26" stroke="#ffb03a" stroke-width="6" stroke-linecap="round"/>${POW(250, 60, 'SNAP!', '#f3e08a')}`],
    [2590, 'ridebull', () => `<g class="lnb-rattle">${uncleRight(330, GROUND, .78, { mood: 'fierce', smoke: true })}${calf(330, GROUND - 118, .6, { pose: 'reach', mood: 'happy' })}</g>${speedLines(160, 110)}${lnbDust(250)}`],
    [2770, 'muck', () => `<g class="lnb-rattle">${uncleRight(300, GROUND, .78, { mood: 'kind' })}${calf(300, GROUND - 118, .6, { pose: 'up' })}</g>${lnbDust(220)}<g class="lnb-wobble">${jg(700, GROUND - 84, 1, `${elimb('M-16 0 L-26 -40 L-12 -74', 15, '#d9a17a')}${elimb('M16 0 L30 -38 L22 -76', 15, '#d9a17a')}<path d="M-26 -78 h26 v10 h-24 Z M10 -80 h26 v10 h-24 Z" fill="#8a5a2b"/><path d="M-26 6 L-20 -18 H22 L28 6 Z" fill="#7a2a5a"/>`)}</g>${muckHeap(700, GROUND, 2)}${POW(880, 90, 'SPLAT!', '#c9b46a')}${tag(700, GROUND + 30, 'Kreon the Cheat')}`],
    [2950, 'neck', () => `${warHorse(362, GROUND - 40, .8, '#fff', '#e0d8c8', '')}<g class="lnb-rattle">${uncleRight(330, GROUND + 6, .8, { mood: 'fierce', smoke: true })}${calf(330, GROUND - 116, .6, { pose: 'reach' })}</g>${speedLines(140, 110)}${lnbDust(230)}`],
    [3140, 'won', () => `${uncleRight(200, GROUND, .78, { mood: 'kind' })}${calf(200, GROUND - 118, .6, { pose: 'up' })}`]],
  home: () => `${uncleRight(120, GROUND, .74, { mood: 'kind' })}${calf(310, GROUND, .92, { pose: 'up', extra: '<g transform="translate(16 -106)"><path d="M-22 6 C-14 -6 14 -8 22 2" fill="none" stroke="#5f9a4a" stroke-width="6"/><path d="M-18 2 l-8 -8 M-8 -3 l-4 -11 M4 -4 l3 -11 M14 -2 l8 -9" stroke="#5f9a4a" stroke-width="5"/></g>' })}`,
  beats: [
    [400, 'gm1', 'The old chief lived for ninety-nine years. Goodbye, old chief.', () => { tone(60, .1, 1, .3); tone(64, .6, 1, .3); }],
    [590, 'gm2', 'They built him a hill, and everybody brings him flowers.', () => tone(67, .1, 1.2, .3)],
    [780, 'gm3', 'And what did he love best? RACING! So today there’s a RACE!', () => trumpet([[60, .15], [64, .15], [67, .5]], .1)],
    [960, 'gm4', 'One chariot has no driver. Why is everyone looking at HIM?', () => gulp(.4)],
    [1140, 'gm5', 'Four horses. Four horses. Four horses… and one UNCLE.', () => { hooves(.1, 4); grunt('happy', .9); }],
    [1320, 'gm6', 'And they’re OFF! WHOOOOOAAAA! Hold on TIGHT!', () => { trumpet([[72, .3]], .05); hooves(.3, 14); }],
    [1500, 'gm7', 'Dust! Dust! He can’t see a thing! Who’s that LAUGHING?', () => { hooves(.05, 8); croak([0, .2, .4, .6], .5, 130); }],
    [1680, 'gm8', 'It’s Kreon the Cheat! And he’s steering right INTO us!', () => { croak([0, .18, .36], .05, 130); hooves(.4, 8); }],
    [1860, 'gm9', 'CRUNCH! There goes a wheel! Now they’re bouncing on ONE!', () => { crashSnd(.05); boing(.4); boing(.8); }],
    [2050, 'gm10', 'Here comes the turning post! TOO FAST! TOO FAAAAAST!', () => { hooves(.05, 14); fallWhistle(.4); }],
    [2230, 'gm11', 'SCREEEEECH! Round they go, with one wheel in the air!', () => { const a = audioReady(); if (a) noiseBurst(a.currentTime + .05, 1.2, 1800, 3200, .4, 6); }],
    [2410, 'gm12', 'Rattle… rattle… SNAP! There goes the OTHER wheel!', () => { [0, .12, .24, .36].forEach(t => pop(.05 + t)); crashSnd(.6); }],
    [2590, 'gm13', 'Never mind the chariot! He’ll ride on UNCLE! FASTER!', () => { grunt('happy', .05); hooves(.3, 14); }],
    [2770, 'gm14', 'Kreon looks back to laugh… and drives into the COW POO. SPLAT.', () => { croak([0, .18], .05, 130); boomSound(.6, .4, .9); }],
    [2950, 'gm15', 'Neck and neck with the fastest horse in Greece! PUUUUUSH!', () => { hooves(.05, 16); cheerSnd(.4); }],
    [3140, 'gm16', 'They win! They WIN! By the tip of Uncle’s NOSE!', () => { cheerSnd(.05); chord([60, 64, 67, 72], .3); }]],
  far: () => hillsFar('#b4bc84', '#8f9a5e'),
  world: () => `${groundSvg(0, '#dcc48e', '#a8875a')}${jcloud(200, 26)}${cypress(500, GROUND, 130)}<path d="M600 ${GROUND + 2} C660 ${GROUND - 110} 780 ${GROUND - 150} 860 ${GROUND - 150} C940 ${GROUND - 150} 1060 ${GROUND - 110} 1120 ${GROUND + 2} Z" fill="#9ab46a" stroke="${BEAST_INK}" stroke-width="3"/><path d="M842 ${GROUND - 146} V${GROUND - 200} C846 ${GROUND - 212} 874 ${GROUND - 212} 878 ${GROUND - 200} V${GROUND - 146} Z" fill="#f3ecd9" stroke="${BEAST_INK}" stroke-width="3"/><path d="M842 ${GROUND - 176} H878" stroke="#b8322a" stroke-width="7"/>${flowersAt(690, GROUND - 6)}${flowersAt(900, GROUND - 4, 6)}${flowersAt(790, GROUND - 60, 4)}${lnbTag(860, GROUND, 'The old chief’s hill')}<g class="gm-sad">${dame(1150, GROUND, .98, { gown: '#4a4a6a', trim: '#c9c0dc', arms: ['M-18 -128 L-38 -142 L-14 -172', 'M18 -128 L32 -100 L20 -78'] })}</g>
    <path d="M1240 ${GROUND + 34} H3560" stroke="#b89a5e" stroke-width="5" stroke-dasharray="60 26"/>${stand(1600)}${stand(2160)}${jg(2600, GROUND, 1.2, '<path d="M-14 0 C-10 -40 -16 -80 -12 -108 L-4 -96 L2 -114 L8 -98 L14 -110 C12 -70 10 -40 18 0 Z" fill="#7a5a3a"/><path d="M-12 -60 L-34 -84 M10 -70 L30 -92" stroke-width="7"/><path d="M-46 2 C-50 -26 -24 -32 -16 -14 C-12 -2 -20 4 -28 4 Z M16 4 C10 -24 44 -30 46 -8 C48 2 36 6 28 4 Z" fill="#fff"/>')}${lnbTag(2600, GROUND, 'The turning post')}${stand(3060)}
    <path class="gm-flag" d="M3250 ${GROUND + 44} V${GROUND - 170} M3250 ${GROUND - 168} h60 l-14 16 l14 16 h-60" fill="#e0503a" stroke="${BEAST_INK}" stroke-width="5"/>`,
  arrival: () => `${bigTripod(560, GROUND, 1.35)}${tag(560, GROUND + 30, 'First prize')}${elder(700, GROUND, 1, { robe: '#fff', cloak: '#7a4a9a', trim: '#f3c94a', hair: '#8a8478', beard: '#8a8478', arms: ARMS.up })}${greekFolk(820, GROUND, { s: 1.6, k: 1, arms: 'up', cls: 'athenian a2' })}${greekFolk(920, GROUND, { s: 1.6, k: 3, arms: 'up', cls: 'athenian a3' })}${petalsSvg()}${bubbleSvg('The old chief would have LOVED that!', 750, 330)}`,
  arrive: () => { if (!hearing()) { cheerSnd(.1); trumpet([[67, .15], [67, .15], [72, .6]], .8); } },
});

/* ========== Don't Break a Twig ========== */
// Holy groves were never to be cut. When Erysichthon took an axe to Demeter's trees, the goddess came as her own priestess, with poppies in her
// hand, to warn him, then made him so hungry he ate the cattle, the horses and the cat (Callimachus, Hymn 6). A dryad lived in each tree.
const oldOak = (x, s = 1, o = {}) => jg(x, GROUND + 4, s, `<path d="M-86 0 C-62 -14 -54 -50 -56 -100 C-58 -150 -80 -200 -120 -260 H120 C84 -200 60 -150 58 -100 C56 -50 66 -14 92 0 C60 -4 40 4 20 0 C0 6 -20 4 -40 0 C-60 4 -70 0 -86 0 Z" fill="#7a5a3a"/><path d="M-40 -40 C-36 -90 -44 -130 -60 -180 M38 -30 C34 -90 44 -150 66 -200 M-10 -20 V-50 M14 -10 V-40" fill="none" stroke="#5b4028" stroke-width="4"/>
  ${o.face ? `<path d="M-38 -128 C-34 -148 -10 -140 -8 -124 C-16 -114 -32 -114 -38 -128 Z M38 -128 C34 -148 10 -140 8 -124 C16 -114 32 -114 38 -128 Z" fill="${o.face === 'kind' ? '#f3e2ac' : '#c9f06a'}"/><circle cx="-20" cy="-126" r="4.500" fill="#2a1a10"/><circle cx="20" cy="-126" r="4.500" fill="#2a1a10"/><path d="${o.face === 'kind' ? 'M-40 -146 Q-24 -158 -8 -146 M8 -146 Q24 -158 40 -146' : 'M-44 -156 L-4 -134 M44 -156 L4 -134'}" stroke="#4a3018" stroke-width="9"/><path d="M-8 -116 C-16 -94 -10 -88 0 -88 C10 -88 16 -94 8 -116" fill="#8a6a46"/><path d="${o.face === 'kind' ? 'M-30 -74 C-14 -54 14 -54 30 -74 C14 -66 -14 -66 -30 -74 Z' : 'M-34 -46 C-30 -84 30 -84 34 -46 L22 -56 L12 -44 L0 -56 L-12 -44 L-22 -56 Z'}" fill="#2a1a10"/>` : ''}`) + `<g stroke="${BEAST_INK}" stroke-width="3"><path d="M${x - 190 * s} -20 C${x - 220 * s} 30 ${x - 150 * s} 66 ${x - 110 * s} 42 C${x - 80 * s} 76 ${x - 10 * s} 70 ${x + 10 * s} 44 C${x + 40 * s} 76 ${x + 110 * s} 70 ${x + 120 * s} 40 C${x + 170 * s} 62 ${x + 220 * s} 20 ${x + 190 * s} -20 Z" fill="${o.leaf || '#4f7a3a'}"/><path d="M${x - 130 * s} 24 q8 -8 16 0 M${x - 40 * s} 34 q8 -8 16 0 M${x + 60 * s} 30 q8 -8 16 0 M${x + 130 * s} 14 q8 -8 16 0" fill="none" stroke="#2f5a26"/></g>`;
const groveHat = '<g transform="translate(0 -4)"><path d="M-19 -170 C-10 -184 10 -184 19 -170" fill="none" stroke="#5f9a4a" stroke-width="5"/><circle cx="-14" cy="-178" r="6" fill="#d9382e"/><circle cx="0" cy="-184" r="6" fill="#d9382e"/><circle cx="14" cy="-178" r="6" fill="#d9382e"/><path d="M-7 -184 v-14 M7 -184 v-14" stroke="#e0b34a" stroke-width="5"/></g>';
const nikippe = (x, o = {}) => dame(x, GROUND, .98, { gown: '#fffaf0', trim: '#c8382e', arms: o.arms || ['M-18 -128 L-40 -122 L-52 -150', 'M18 -128 L34 -104 L28 -78'], hat: o.bare ? '' : groveHat });
const hungry = (u = {}, munch = '', x = 165) => `${uncleRight(x, GROUND, .78, { mood: 'fierce', ...u })}<g class="lnb-wobble">${munch}</g>`;
const crumbs = (x, y, c = '#a87b4a') => [[0, 0], [18, 12], [-12, 20], [26, -8], [8, 30]].map(([a, b]) => `<path d="M${x + a} ${y + b} l8 -4 l3 7 l-8 4 Z" fill="${c}" stroke="${BEAST_INK}" stroke-width="2"/>`).join('');
const cabbage = (x, y, s = 1) => jg(x, y, s, '<circle r="17" fill="#8fc05a"/><path d="M0 -16 C-14 -8 -14 10 0 16 C14 10 14 -8 0 -16 M-16 -4 C-6 -4 -4 4 0 16 M16 -4 C6 -4 4 4 0 16" fill="none" stroke="#5f8a3a" stroke-width="3"/>');
const sausageThought = (x, y) => `<circle cx="${x - 86}" cy="${y + 52}" r="6" fill="#fff" stroke="${BEAST_INK}" stroke-width="3"/><circle cx="${x - 70}" cy="${y + 40}" r="10" fill="#fff" stroke="${BEAST_INK}" stroke-width="3"/><ellipse cx="${x}" cy="${y}" rx="82" ry="42" fill="#fff" stroke="${BEAST_INK}" stroke-width="3"/>${[-44, 0, 44].map((d, k) => `<path d="M${x + d - 16} ${y + (k % 2 ? 8 : -2)} q16 14 32 0" fill="none" stroke="${BEAST_INK}" stroke-width="24" stroke-linecap="round"/><path d="M${x + d - 16} ${y + (k % 2 ? 8 : -2)} q16 14 32 0" fill="none" stroke="#b8583a" stroke-width="18" stroke-linecap="round"/>`).join('')}`;
const roots = `<path d="M270 ${GROUND + 8} C300 ${GROUND - 34} 320 ${GROUND + 4} 340 ${GROUND - 24} C356 ${GROUND - 44} 384 ${GROUND - 10} 420 ${GROUND + 8} M300 ${GROUND + 10} C330 ${GROUND - 12} 370 ${GROUND - 26} 396 ${GROUND + 8}" fill="none" stroke="${BEAST_INK}" stroke-width="16" stroke-linecap="round"/><path d="M270 ${GROUND + 8} C300 ${GROUND - 34} 320 ${GROUND + 4} 340 ${GROUND - 24} C356 ${GROUND - 44} 384 ${GROUND - 10} 420 ${GROUND + 8} M300 ${GROUND + 10} C330 ${GROUND - 12} 370 ${GROUND - 26} 396 ${GROUND + 8}" fill="none" stroke="#7a5a3a" stroke-width="10" stroke-linecap="round"/>`;
const branchArm = `<path d="M640 40 C560 60 520 110 440 128 C420 132 404 128 396 140 M440 128 C424 142 416 150 414 164 M470 116 C460 134 452 142 446 156" fill="none" stroke="${BEAST_INK}" stroke-width="16" stroke-linecap="round"/><path d="M640 40 C560 60 520 110 440 128 C420 132 404 128 396 140 M440 128 C424 142 416 150 414 164 M470 116 C460 134 452 142 446 156" fill="none" stroke="#7a5a3a" stroke-width="10" stroke-linecap="round"/>`;
lnbLabor('grove', {
  intro: 'The shortest way home goes through Demeter’s holy grove. The trees there are hundreds of years old. The priestess will let you pass, but you must be very, very careful.',
  title: 'Don’t Break a Twig!', aria: 'Little Note Beast and his uncle in Demeter’s holy grove, where Uncle breaks a twig',
  sight: 'The edge of the grove is in sight!', done: 'Little Note Beast planted a new tree!', sky: ['#a8d8b8', '#f3f0c8'], mood: 'nervous',
  stages: [
    [0, 'shh', () => duo()],
    [590, 'told', () => duo({ mood: 'oh' })],
    [780, 'tip', () => `<g class="lnb-stomp">${duo({ pose: 'reach', mood: 'oh' })}</g>`],
    [960, 'snap', () => `${duo({ mood: 'scared' })}<path d="M250 46 l26 22 M282 74 l24 20 M262 60 l4 -18" stroke="${BEAST_INK}" stroke-width="12" stroke-linecap="round"/><path d="M250 46 l26 22 M282 74 l24 20 M262 60 l4 -18" stroke="#7a5a3a" stroke-width="6" stroke-linecap="round"/><path d="M306 92 c10 -8 20 -4 22 6 c-10 6 -18 4 -22 -6 Z" fill="#6f9a4a" stroke="${BEAST_INK}" stroke-width="2.500"/>`],
    [1140, 'uhoh', () => duo({ mood: 'scared', pose: 'cover' })],
    [1680, 'grab', () => `${uncleRight(110, GROUND, .74, { mood: 'fierce' })}<g class="lnb-rattle">${calf(350, GROUND, .92, { pose: 'up', mood: 'scared' })}</g>${roots}${branchArm}`],
    [1870, 'rumble', () => `<g class="lnb-rattle">${uncleRight(165, GROUND, .78, { mood: 'kind' })}</g>${calf(360, GROUND, .92, { mood: 'oh' })}${POW(150, 66, 'GRRRUMBLE!', '#f3e08a')}`],
    [2050, 'eats', () => `${hungry({}, `<path d="M284 150 l40 -14 M286 160 l44 4 M282 170 l36 20" stroke="${BEAST_INK}" stroke-width="12" stroke-linecap="round"/><path d="M284 150 l40 -14 M286 160 l44 4 M282 170 l36 20" stroke="#a87b4a" stroke-width="6" stroke-linecap="round"/>`)}${crumbs(300, 200)}${calf(430, GROUND, .92, { pose: 'cover', mood: 'oh' })}`],
    [2230, 'cart', () => `${hungry({}, `${cabbage(300, 158)}${cabbage(326, 140, .9)}`)}${cartWheel(330, GROUND - 24, 24)}${crumbs(290, 196, '#8fc05a')}${calf(450, GROUND, .92, { pose: 'cover', mood: 'scared' })}`],
    [2410, 'sausage', () => `${uncleRight(165, GROUND, .8, { mood: 'fierce' })}<path d="M286 168 C284 184 292 190 290 206 M298 168 C298 178 302 184 301 194" fill="none" stroke="#9fd0ee" stroke-width="6" stroke-linecap="round"/>${sausageThought(330, 66)}${calf(480, GROUND, .92, { pose: 'cover', mood: 'scared' })}`],
    [2600, 'think', () => `${uncleRight(120, GROUND, .8, { mood: 'fierce' })}<g class="lnb-bounce">${calf(400, GROUND, .92, { pose: 'up', mood: 'scared' })}</g>`],
    [2780, 'plant', () => `${uncleRight(110, GROUND, .78, { mood: 'fierce' })}${calf(330, GROUND, .92, { pose: 'reach', hold: '<path d="M-10 -10 h22 l-3 20 h-16 Z" fill="#c96a3a"/><path d="M14 6 l8 12 M10 10 l4 14 M20 4 l12 10" stroke="#6fb0d8" stroke-width="4"/>' })}`],
    [2970, 'grow', () => duo({ pose: 'up', mood: 'oh' })],
    [3160, 'burp', () => `${duo({ pose: 'up' })}${POW(330, 66, 'BUUURP!', '#cfe8a0')}`]],
  home: () => `${uncleRight(120, GROUND, .74, { mood: 'kind' })}${calf(310, GROUND, .92, { pose: 'up' })}`,
  beats: [
    [400, 'gv1', 'Shhh. This is Demeter’s holy grove. The trees are VERY old.', () => windSound(.05, .3)],
    [590, 'gv2', '“Don’t break a twig,” says the priestess. “Not ONE. Not EVER.”', () => tone(57, .1, 1.2, .3)],
    [780, 'gv3', 'Tiptoe… tiptoe… Elbows in. And Uncle, mind your HORNS…', () => [0, .4, .8].forEach(t => footsteps(.1 + t))],
    [960, 'gv4', '…snap.', () => pop(.15)],
    [1140, 'gv5', 'The birds stop singing. The wind stops blowing. Oh, UNCLE.', () => tone(48, .3, 1.6, .3)],
    [1320, 'fx-storm', 'The sky goes black. And the trees begin to GROAN…', () => { boomSound(.05, 1.8, .7); croak([0, .3, .6, .9], .3, 70); }],
    [1500, 'hit1', '“WHO… BROKE… MY… TWIG?” The trees have FACES!', () => { giantRoar(.05); croak([0, .35, .7, 1.05], .2, 62); }],
    [1680, 'gv8', 'Roots grab his feet! Branches grab his shirt! LET GO!', () => { [0, .15, .3, .45].forEach(t => pop(.05 + t)); boomSound(.4, .8, .6); }],
    [1870, 'gv9', 'GRRRRUMBLE! It’s Uncle’s TUMMY! He’s under a HUNGRY spell!', () => croak([0, .12, .24, .36, .48, .6, .72], .05, 58)],
    [2050, 'gv10', 'He eats the grass. He eats the gate. He eats the priestess’s HAT!', () => { crashSnd(.05); gulp(.6); gulp(1.1); }],
    [2230, 'gv11', 'He eats a whole cart of cabbages. And then he eats the CART.', () => { gulp(.05); gulp(.4); crashSnd(.8); }],
    [2410, 'gv12', 'Now he’s looking at Little Note Beast. “Ooh. A SAUSAGE.”', () => { eTone(98, .1, 1.2, .2, 'sine'); eTone(104, .9, .8, .2, 'sine'); }],
    [2600, 'gv13', '“UNCLE! It’s ME!” Quick, think! How do you mend a tree?', () => { boing(.05); boing(.5); }],
    [2780, 'gv14', 'You say sorry. And you plant a new one. Dig, dig, dig! Splash!', () => { const a = audioReady(); if (a) [0, .25, .5].forEach(t => noiseBurst(a.currentTime + .05 + t, .14, 500, 300, .5)); splash(.9); }],
    [2970, 'fx-calm', 'Up it comes! Taller! TALLER! And the old trees… smile.', () => [60, 62, 64, 65, 67, 69, 71, 72].forEach((m, k) => tone(m, .05 + k * .1, .5, .3))],
    [3160, 'gv16', '“BUUUUURP,” says Uncle. “I’m full, thank you.”', () => croak([0, .1, .2, .3, .4, .5], .05, 74)]],
  back: () => fxBack({ sun: [850, 74] }), far: () => hillsFar('#8fb48a', '#6a9262'),
  world: () => `${groundSvg(0, '#a4c07a', '#76924e')}${oldOak(560, .8)}<g class="gv-gate"><path d="M700 ${GROUND} V${GROUND - 90} M790 ${GROUND} V${GROUND - 90} M694 ${GROUND - 66} H796 M694 ${GROUND - 30} H796 M722 ${GROUND - 14} V${GROUND - 78} M745 ${GROUND - 14} V${GROUND - 78} M768 ${GROUND - 14} V${GROUND - 78}" stroke="${BEAST_INK}" stroke-width="11" stroke-linecap="round"/><path d="M700 ${GROUND} V${GROUND - 90} M790 ${GROUND} V${GROUND - 90} M694 ${GROUND - 66} H796 M694 ${GROUND - 30} H796 M722 ${GROUND - 14} V${GROUND - 78} M745 ${GROUND - 14} V${GROUND - 78} M768 ${GROUND - 14} V${GROUND - 78}" stroke="#a87b4a" stroke-width="5" stroke-linecap="round"/></g><g class="gv-her">${nikippe(1150)}${lnbTag(1150, GROUND, 'The priestess')}</g>
    ${oldOak(1360, .95)}${foe(1, `${oldOak(1700, 1)}${oldOak(2080, .95, { leaf: '#5f8a3a' })}`, `<g class="gv-angry">${oldOak(1700, 1, { face: 'angry' })}${oldOak(2080, .95, { face: 'angry', leaf: '#5f8a3a' })}</g>`)}<g class="gv-bare">${nikippe(2620, { bare: true, arms: ['M-18 -128 L-38 -142 L-14 -172', 'M18 -128 L38 -142 L14 -172'] })}</g>
    <g class="gv-dig"><path d="M3140 ${GROUND + 4} C3150 ${GROUND - 14} 3210 ${GROUND - 14} 3220 ${GROUND + 4} Z" fill="#7a5232" stroke="${BEAST_INK}" stroke-width="3"/><g class="gv-tree">${oak(3180, GROUND - 4, 1.5, '#7ab84a')}</g></g>${oldOak(3560, .95, { face: 'kind' })}`,
  front: () => fxFront(),
  arrival: () => `${nikippe(740, { arms: ARMS.up })}${dryadAt(900, .95)}${petalsSvg(['#8fc05a', '#d9382e', '#f3c94a', '#fff'])}${bubbleSvg('Come back soon! But mind your HORNS!', 760, 340)}`,
  arrive: () => { if (!hearing()) { chord([60, 64, 67, 72], .1); panTune(1); } },
});
function dryadAt(x, s) { return `<g transform="translate(0 ${GROUND - EGROUND})">${dryad(x, s, ['#3f6a3a', '#5f8a4a', '#8fbf6a', '#f7d14a'], '')}</g>`; }

/* ========== The Thing in the Well ========== */
// Water nymphs lived in springs and wells, and they were not safe: they pulled the boy Hylas down into theirs because he was lovely, and
// kept him (Apollonius, Argonautica 1.1207–1239; Theocritus 13, where three of them take his hand). They are drawn as on vases, as young
// women with long hair. The well-head is a round stone ring worn by the rope, with a beam and a pulley.
const wellHead = (x, o = {}) => jg(x, GROUND, 1.05, `<path d="M-62 0 V-150 M62 0 V-150 M-76 -148 H76" stroke-width="12"/><path d="M-62 0 V-150 M62 0 V-150 M-76 -148 H76" stroke="#8a5a2b" stroke-width="6"/><circle cy="-134" r="12" fill="#a87b4a"/>${o.rope === false ? '' : `<path d="M-4 -132 V-60" stroke-width="7"/><path d="M-4 -132 V-60" stroke="#d9c08a" stroke-width="3.500"/>`}${o.hold || ''}<path d="M-52 0 L-48 -58 H48 L52 0 Z" fill="#c9beac"/><path d="M-50 -20 H50 M-49 -40 H49 M-24 0 V-20 M10 0 V-20 M34 -20 V-40 M-36 -20 V-40 M0 -20 V-40 M-20 -40 V-58 M20 -40 V-58" stroke="#948a78" stroke-width="3"/><path d="M-54 -58 H54 V-68 H-54 Z" fill="#dcd2be"/>`);
const bucketPic = (x, y, s = 1, q = 0) => `<g transform="translate(${x} ${y}) rotate(${q}) scale(${s})" stroke="${BEAST_INK}" stroke-width="3" stroke-linejoin="round"><path d="M-20 -34 C-18 -60 18 -60 20 -34" fill="none" stroke-width="4"/><path d="M-22 -36 H22 L17 0 H-17 Z" fill="#a87b4a"/><path d="M-20 -26 H20 M-18 -10 H18" stroke="#5b5048" stroke-width="4"/></g>`;
const nymphW = (x, y, s, o = {}) => dame(x, y, s, { skin: '#bfe6da', gown: o.gown || '#5fb8b8', trim: '#e8f7f0', hair: o.hair || '#2f7a5a', long: 80, eyes: '#1f6a5a', arms: o.arms || ARMS.out, hold: o.hold, hat: o.bucket ? '<g transform="translate(0 -172) scale(1 -1)"><path d="M-23 34 L-19 0 H19 L23 34 Z" fill="#a87b4a" transform="scale(1 -1) translate(0 -34)"/><path d="M-21 9 H21 M-20 24 H20" stroke="#5b5048" stroke-width="4" transform="scale(1 -1) translate(0 -34)"/></g>' : '<path d="M-19 -172 C-10 -186 10 -186 19 -172" fill="none" stroke="#e0f0a0" stroke-width="5"/><circle cx="0" cy="-184" r="6" fill="#fff"/><circle cx="-12" cy="-180" r="5" fill="#f7b8d0"/><circle cx="12" cy="-180" r="5" fill="#f7b8d0"/>' });
// inside the well, over the whole picture: stones, water up to y = level, and a small round window of sky far above
const wellIn = (level, o = {}) => `<rect x="-20" y="-20" width="1040" height="360" fill="#3a4650"/>${Array.from({ length: 48 }, (_, k) => { const r = Math.floor(k / 8), a = (k % 8) * 140 - 40 + (r % 2) * 70; return `<path d="M${a} ${r * 56 - 14} h132 v48 h-132 Z" fill="${(k * 7) % 3 ? '#4a5864' : '#53626e'}" stroke="#2a343c" stroke-width="3"/>`; }).join('')}${level < 320 ? `<path d="M-20 ${level} q14 -10 28 0 ${Array.from({ length: 38 }, () => 't28 0').join(' ')} V340 H-20 Z" fill="#1f6a7a" fill-opacity=".72" stroke="#8fd0d8" stroke-width="4"/>` : ''}${o.sky === false ? '' : `<path d="M790 92 L560 320 H900 L930 92 Z" fill="#d8f0fa" opacity=".14"/><ellipse cx="860" cy="86" rx="82" ry="34" fill="#bfe6fa" stroke="${BEAST_INK}" stroke-width="4"/>${o.face ? `<g transform="translate(850 118) scale(.32) translate(-190 ${-GROUND})">${uncleRight(120, GROUND, .74, { mood: 'fierce' })}</g>` : ''}`}`;
const wellFloor = '<path d="M-20 262 C200 250 700 252 1020 264 V340 H-20 Z" fill="#6a6456" stroke="#2a1a10" stroke-width="3"/>';
const bubbles2 = Array.from({ length: 12 }, (_, k) => `<circle cx="${120 + (k * 137) % 780}" cy="${120 + (k * 61) % 150}" r="${4 + k % 4 * 2}" fill="none" stroke="#bfe6f0" stroke-width="2.500"/>`).join('');
const longArm = (d, x, y, q) => `<path d="${d}" fill="none" stroke="${BEAST_INK}" stroke-width="18" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#bfe6da" stroke-width="12" stroke-linecap="round"/><g transform="translate(${x} ${y}) rotate(${q})">${[-34, -14, 6, 26, 62].map((a, k) => `<path d="M0 0 L0 ${k === 4 ? -28 : -42}" transform="rotate(${a})" stroke="${BEAST_INK}" stroke-width="11" stroke-linecap="round"/><path d="M0 0 L0 ${k === 4 ? -28 : -42}" transform="rotate(${a})" stroke="#bfe6da" stroke-width="6" stroke-linecap="round"/>`).join('')}<circle r="12" fill="#bfe6da"/></g>`;
const frogPic = (x, y, s) => jg(x, y, s, '<path d="M-22 0 C-30 -8 -24 -18 -16 -16 C-14 -28 14 -28 16 -16 C24 -18 30 -8 22 0 Z" fill="#6fae4a"/><circle cx="-9" cy="-26" r="7" fill="#6fae4a"/><circle cx="9" cy="-26" r="7" fill="#6fae4a"/><circle cx="-9" cy="-27" r="3" fill="#2a1a10"/><circle cx="9" cy="-27" r="3" fill="#2a1a10"/><path d="M-10 -12 Q0 -5 10 -12" fill="none" stroke-width="2.500"/>');
const wellDuo = (c, w = {}, over = '') => `${uncleRight(120, GROUND, .74, { mood: 'kind', ...(w.u || {}) })}${calf(320, GROUND, .92, c)}${wellHead(480, w)}${over}`;
const pearls = '<path d="M-12 -76 C-4 -62 20 -62 26 -76" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="1 8" stroke-linecap="round"/><g transform="translate(-34 -100)"><circle r="6" fill="#f7a0c0"/></g><g transform="translate(18 -112)"><circle cx="-14" r="5" fill="#f7b8d0"/><circle r="6" fill="#fff"/><circle cx="14" r="5" fill="#f7b8d0"/></g>';
lnbLabor('well', {
  intro: 'Something is wrong with the village well. Every bucket that goes down comes up empty. Or it doesn’t come up at all. Somebody had better take a look.',
  title: 'The Thing in the Well', aria: 'Little Note Beast pulled down the village well by water nymphs who want to keep him',
  sight: 'I can see daylight!', done: 'Little Note Beast got the buckets back!', sky: ['#86c8ee', '#fbf0d0'], mood: 'nervous',
  stages: [
    [0, 'down', () => wellDuo({ pose: 'reach' })],
    [590, 'empty', () => wellDuo({ mood: 'oh', pose: 'reach', hold: `<g transform="translate(18 40)">${bucketPic(0, 0, .9, 20)}</g>` })],
    [770, 'gone', () => wellDuo({ mood: 'oh', pose: 'cover' })],
    [950, 'hello', () => wellDuo({ mood: 'oh', pose: 'reach' })],
    [1130, 'tug', () => wellDuo({ mood: 'scared', pose: 'up' }, { u: { mood: 'fierce' }, rope: false }, `<path d="M384 146 Q440 118 476 130 V188" fill="none" stroke="${BEAST_INK}" stroke-width="8"/><path d="M384 146 Q440 118 476 130 V188" fill="none" stroke="#d9c08a" stroke-width="4"/>${POW(620, 80, 'YANK!', '#a8e0f0')}`)],
    [1310, 'fall', () => `${wellIn(250)}<g class="lnb-rattle"><g transform="rotate(150 480 130)">${calf(480, 190, .92, { pose: 'up', mood: 'scared' })}</g></g><path d="M420 40 V-10 M480 24 V-20 M540 40 V-10" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`],
    [1500, 'dark', () => `${wellIn(170)}${calf(430, 270, .92, { pose: 'cover', mood: 'oh' })}<path d="M-20 214 H1020 V340 H-20 Z" fill="#1f6a7a" fill-opacity=".45"/>${bubbles2}`],
    [1680, 'fingers', () => `${wellIn(40)}${bubbles2}${calf(480, 250, .92, { pose: 'cover', mood: 'scared' })}${longArm('M-20 260 C120 260 240 220 340 200', 346, 198, 76)}${longArm('M1020 120 C900 130 760 140 640 160', 632, 162, -82)}${longArm('M1020 300 C880 300 720 290 620 262', 612, 258, -70)}`],
    [1860, 'eyes', () => `${wellIn(-30, { sky: false })}<rect x="-20" y="-20" width="1040" height="360" fill="#061a24" opacity=".5"/>${bubbles2}${calf(480, 250, .92, { pose: 'cover', mood: 'scared' })}${[[180, 110, 1.6, 0], [800, 90, 1.7, 1], [690, 200, 1.3, 2]].map(([a, b, s, k]) => `<g class="wo-blink" style="animation-delay:-${k}s"><g transform="translate(${a} ${b}) scale(${s})" stroke="${BEAST_INK}" stroke-width="2.500">${[-14, 14].map(d => `<ellipse cx="${d}" rx="10" ry="8" fill="#a8ffe0"/><ellipse cx="${d}" rx="3" ry="7" fill="#0f4a40" stroke="none"/>`).join('')}</g></g>`).join('')}`],
    [2040, 'nymphs', () => `${wellIn(-30)}${bubbles2}<g class="lnb-float">${nymphW(220, 268, 1.02)}${nymphW(700, 262, 1.02, { hair: '#4a6ab0', gown: '#8fa0e0' })}${nymphW(860, 276, 1.02, { hair: '#7a4a9a', gown: '#c98ad0' })}</g>${calf(470, 262, .92, { pose: 'cover', mood: 'scared' })}${tag(780, 288, 'The water nymphs', true)}`],
    [2220, 'pretty', () => `${wellIn(-30)}${bubbles2}${nymphW(370, 268, 1.02, { arms: ['M-18 -126 L-36 -102 L-28 -78', 'M18 -126 L44 -118 L66 -112'] })}${nymphW(610, 266, 1.02, { hair: '#4a6ab0', gown: '#8fa0e0', arms: ['M-18 -126 L-46 -120 L-74 -124', 'M18 -126 L36 -102 L30 -78'] })}${calf(490, 266, .92, { mood: 'oh', extra: pearls })}${frogPic(496, 138, .75)}${nymphW(800, 274, 1.02, { hair: '#7a4a9a', gown: '#c98ad0' })}`],
    [2410, 'uncle', () => `${wellIn(-30, { face: true })}${bubbles2}${nymphW(220, 268, 1.02)}${calf(480, 262, .92, { pose: 'up', mood: 'scared', extra: pearls })}${nymphW(660, 266, 1.02, { hair: '#4a6ab0', gown: '#8fa0e0' })}`],
    [2600, 'slurp', () => `${wellIn(150, { face: true })}<g class="lnb-rattle"><path d="M866 104 C846 126 862 136 850 162 H894 C882 136 898 126 878 104 Z" fill="#6fc0d0" stroke="#d8f4fa" stroke-width="4"/></g>${nymphW(220, 268, 1.02, { arms: ARMS.up })}${calf(480, 262, .92, { pose: 'up', extra: pearls })}${nymphW(660, 266, 1.02, { hair: '#4a6ab0', gown: '#8fa0e0', arms: ARMS.up })}<path d="M-20 200 H1020 V340 H-20 Z" fill="#1f6a7a" fill-opacity=".35"/>${POW(640, 60, 'SLUUURP!', '#a8e0f0')}`],
    [2790, 'puddle', () => `${wellIn(400)}${wellFloor}${pond(520, 282, 330)}${nymphW(250, 276, 1.02, { arms: ARMS.point })}${nymphW(680, 276, 1.02, { hair: '#4a6ab0', gown: '#8fa0e0', arms: ARMS.up })}${nymphW(810, 280, 1.02, { hair: '#7a4a9a', gown: '#c98ad0', arms: ARMS.point })}${calf(470, 274, .92, { pose: 'up', extra: pearls })}`],
    [2970, 'hats', () => `${wellIn(400)}${wellFloor}${[[60, 0], [110, 10], [84, -34], [330, 4], [560, 6], [606, -4], [584, -36], [930, 2], [970, -10], [948, -44]].map(([a, b], k) => bucketPic(a, 268 + b, 1, (k % 3 - 1) * 8)).join('')}${nymphW(220, 276, 1.02, { bucket: true })}${calf(440, 274, .92, { pose: 'reach' })}${nymphW(720, 276, 1.02, { hair: '#4a6ab0', gown: '#8fa0e0', bucket: true })}${nymphW(850, 280, 1.02, { hair: '#7a4a9a', gown: '#c98ad0', bucket: true })}`],
    [3160, 'out', () => `${uncleRight(110, GROUND, .88, { mood: 'kind' })}${calf(330, GROUND, .92, { pose: 'up', extra: pearls })}`]],
  home: () => `${uncleRight(120, GROUND, .84, { mood: 'kind' })}${calf(330, GROUND, .92, { pose: 'up', extra: pearls })}`,
  beats: [
    [400, 'wl1', 'Down, down, down goes the bucket. Splosh.', () => { fallWhistle(.05); splash(.9); }],
    [590, 'wl2', 'Up comes the bucket. Empty! Well, that’s funny. Try again.', () => [0, .3, .6].forEach(t => pop(.1 + t))],
    [770, 'wl3', 'Down it goes. Up comes the rope. Somebody’s stolen the BUCKET!', () => { splash(.05); eTone(300, .8, .4, .16, 'triangle'); }],
    [950, 'wl4', '“HELLO?” he shouts. “Hello,” says the well. “…What’s YOUR name?”', () => { eTone(440, .1, .2, .18); eTone(330, .3, .2, .18); eTone(392, .9, .3, .1, 'sine'); eTone(440, 1.2, .5, .1, 'sine'); }],
    [1130, 'wl5', 'Something grabs the rope. And it PULLS!', () => { boomSound(.05, .5, .7); boing(.3); }],
    [1310, 'wl6', 'WHOOOOAAAAA! Down! Down! DOWN! SPLOOOOSH!', () => { fallWhistle(.05); splash(1); }],
    [1500, 'wl7', 'It’s dark. It’s cold. It’s very wet. …Something touched his TAIL.', () => { blub(.1); blub(.7); eTone(1200, 1.2, .1, .14, 'sine'); }],
    [1680, 'wl8', 'Long, cold, wiggly FINGERS. Ten of them. Twenty. THIRTY!', () => [0, .1, .2, .3, .5, .6, .7, .8].forEach((t, k) => eTone(300 + k * 60, .05 + t, .1, .13, 'sine'))],
    [1860, 'wl9', '“We’ve caught one,” whispers the dark. “Let’s KEEP it. For EVER.”', () => { const a = audioReady(); if (a) [.1, .5, .9, 1.4].forEach(t => noiseBurst(a.currentTime + t, .28, 3200, 2400, .22, 2)); }],
    [2040, 'wl10', 'It’s the WATER NYMPHS! And they want a new TOY!', () => chord([68, 71, 74], .1)],
    [2220, 'wl11', 'They comb his fur. They give him pearls. There’s a FROG on his head.', () => { tingSound(.1, 5); croak([0, .14], .9, 120); }],
    [2410, 'wl12', '“UNCLE! UNCLLLLE!” Far, far up, a tiny face looks in.', () => { eTone(440, .1, .3, .2); eTone(520, .5, .5, .2); }],
    [2600, 'wl13', 'Uncle can’t fit down the well. So he DRINKS it. SLUUUUUURP!', () => { const a = audioReady(); if (a) noiseBurst(a.currentTime + .05, 1.7, 300, 1600, .6, 3); }],
    [2790, 'wl14', 'Down goes the water… all of it! “OI!” say the nymphs. “Our HOUSE!”', () => { blub(.05); blub(.4); eTone(500, .9, .3, .2, 'sawtooth'); }],
    [2970, 'wl15', 'And here are the missing buckets! They’ve been wearing them as HATS.', () => [0, .2, .4].forEach(t => pop(.1 + t))],
    [3160, 'wl16', 'Up they go! Uncle gives the water back. (Don’t ask how.)', () => { splash(.1); splash(.6); }]],
  far: () => hillsFar('#a8c080', '#86a05c'),
  world: () => `${groundSvg(0, '#c9c084', '#988c52')}${jcloud(240, 26)}${houseFront(-40, .9)}${olive(3180, GROUND, 1.1)}${houseFront(3960, .95)}`,
  arrival: () => `${nymphW(560, GROUND - 40, .82, { arms: ARMS.up })}${wellHead(560, { rope: false })}${[[690, 0], [735, 4], [712, -36]].map(([a, b], k) => bucketPic(a, GROUND + b, 1, (k - 1) * 6)).join('')}${greekFolk(810, GROUND, { s: 1.6, k: 1, arms: 'up', cls: 'athenian a2' })}${petalsSvg(['#6fc0d8', '#fff', '#bfe6f0', '#f7b8d0'])}${bubbleSvg('You can borrow him on Tuesdays!', 740, 310)}`,
  arrive: () => { if (!hearing()) { splash(.1); cheerSnd(.5); } },
});

/* ========== The Bronze-Footed Stranger ========== */
// The Empousa haunted dark roads. She had one leg of bronze and one of a donkey, a face of blazing fire, and she could be a cow, a mule or a
// lovely woman (Aristophanes, Frogs 288–295). Philostratus gives the cure: travelers shouted insults, and she ran off shrieking (Apollonius 2.4).
// No sure ancient picture of her survives, so her fire hair and tusks follow Gorgons and Furies on vases, and the rest the poets' words.
const empousa = (x, s = 1, o = {}) => `<g ${o.flip ? `transform="translate(${2 * x} 0) scale(-1 1)"` : ''}>${dame(x, GROUND, s, { skin: o.wild ? '#e0c9b0' : '#f0d0b0', gown: '#7a1f4a', trim: '#f3c94a', hair: '#1d1216', long: 60, eyes: o.wild ? '#d92a1a' : '#5a2a6a', arms: o.wild ? ['M-18 -128 L-48 -146 L-58 -178', 'M18 -128 L48 -146 L58 -178'] : ['M-18 -128 L-40 -112 L-56 -128', 'M18 -128 L32 -102 L22 -80'],
  snakes: o.wild ? '<path class="flame" d="M-22 -150 C-52 -160 -46 -186 -60 -200 C-40 -198 -38 -206 -44 -226 C-26 -214 -22 -218 -20 -240 C-6 -222 -2 -224 6 -244 C12 -224 18 -222 32 -234 C28 -212 36 -206 54 -210 C42 -194 50 -170 22 -150 Z" fill="#f0642a"/><path class="flame" d="M-18 -156 C-36 -170 -32 -186 -38 -196 C-22 -192 -22 -204 -20 -216 C-8 -204 0 -208 4 -222 C10 -206 18 -206 28 -210 C26 -194 36 -180 18 -156 Z" fill="#ffd040"/>' : '',
  face: o.wild ? '<path d="M-14 -178 L-3 -171 M14 -178 L3 -171" stroke-width="4"/><path d="M-10 -156 C-4 -151 4 -151 10 -156 C9 -143 -9 -143 -10 -156 Z" fill="#3a0c12"/><path d="M-8 -154 l2 8 l3 -6 M8 -154 l-2 8 l-3 -6" fill="#fff" stroke-width="1.500"/>' : o.sad ? '<path d="M-10 -160 q-6 14 -2 24 M10 -160 q6 14 2 24" fill="none" stroke="#7fc0ee" stroke-width="5"/>' : goldBand })}
  ${jg(x, GROUND, s, `<path d="M-32 -10 L-20 -40 L-4 -40 L-6 -8 Z" fill="#7a1f4a" stroke="none"/><path d="M6 -8 L4 -44 H26 L32 -8 Z" fill="#e8b98c" fill-opacity="0" stroke="none"/><path d="M8 -46 C6 -28 8 -16 6 -10 C4 -2 8 2 16 2 H46 C48 -8 34 -12 26 -14 C24 -26 28 -36 26 -46 Z" fill="#c9862e"/><path d="M10 -36 H25 M9 -26 H24 M30 -4 h12" stroke="#f3c94a" stroke-width="3"/>`)}</g>`;
const clankPot = `<g class="lnb-roll">${cauldron(0, 24, .85)}</g>`;
const fieryMule = (x) => `<g class="em-mule">${mulePic(x, GROUND, .95)}<path class="flame" d="M${x + 30} ${GROUND - 120} C${x + 8} ${GROUND - 134} ${x + 24} ${GROUND - 156} ${x + 14} ${GROUND - 172} C${x + 34} ${GROUND - 164} ${x + 40} ${GROUND - 176} ${x + 44} ${GROUND - 186} C${x + 54} ${GROUND - 168} ${x + 60} ${GROUND - 150} ${x + 56} ${GROUND - 130} Z" fill="#f0642a" stroke="${BEAST_INK}" stroke-width="3"/><path d="M${x + 26} ${GROUND - 40} H${x + 48} L${x + 52} ${GROUND + 1} H${x + 24} Z" fill="#c9862e" stroke="${BEAST_INK}" stroke-width="3"/></g>`;
const fieryCow = (x) => `<g class="em-cow">${cowPic(x, GROUND, 1.1, { coat: '#4a2a34', patch: '#7a1f4a', dark: '#2e1a22', flip: true })}<path class="flame" d="M${x + 54} ${GROUND - 134} C${x + 40} ${GROUND - 150} ${x + 54} ${GROUND - 160} ${x + 50} ${GROUND - 178} C${x + 66} ${GROUND - 166} ${x + 72} ${GROUND - 176} ${x + 76} ${GROUND - 184} C${x + 86} ${GROUND - 164} ${x + 90} ${GROUND - 150} ${x + 82} ${GROUND - 136} Z" fill="#f0642a" stroke="${BEAST_INK}" stroke-width="3"/><path d="M${x + 36} ${GROUND - 40} H${x + 58} L${x + 62} ${GROUND + 1} H${x + 34} Z" fill="#c9862e" stroke="${BEAST_INK}" stroke-width="3"/></g>`;
const roadside = x => jg(x, GROUND, 1, '<path d="M-16 0 V-130 H16 V0 Z" fill="#d9cfbc"/><path d="M-20 -128 H20 V-140 H-20 Z" fill="#e6ddca"/><path d="M-15 -140 C-18 -176 18 -176 15 -140 Z" fill="#d9cfbc"/><path d="M-15 -152 C-16 -132 -8 -122 0 -122 C8 -122 16 -132 15 -152 C8 -146 -8 -146 -15 -152 Z" fill="#b8ad98"/><path d="M-9 -158 h6 M3 -158 h6 M-1 -156 v6" stroke-width="2.500"/><path d="M-16 -168 C-6 -178 6 -178 16 -168" fill="none" stroke-width="4"/>');
lnbLabor('empousa', {
  intro: 'Market day is over, and it’s a long walk home in the dark. Uncle’s feet go step, step, step, step. Little Note Beast’s feet go step, step. So who is going CLANK?',
  title: 'The Bronze-Footed Stranger', aria: 'Little Note Beast and his uncle followed on a dark road by the Empousa, who has one bronze foot',
  sight: 'I can see the light at home!', done: 'Little Note Beast chased the monster away!', sky: ['#f0a070', '#fbe0b0'], mood: 'nervous',
  stages: [
    [0, 'walk', () => duo({ pose: 'reach', hold: torchHeld })],
    [770, 'listen', () => duo({ pose: 'reach', mood: 'oh', hold: torchHeld })],
    [1310, 'meet', () => duo({ pose: 'reach', mood: 'oh', hold: torchHeld })],
    [1680, 'legs', () => `${uncleRight(110, GROUND, .74, { mood: 'fierce' })}${calf(290, GROUND, .92, { mood: 'scared' })}${empousa(440, .98)}`],
    [1860, 'wild', () => `${uncleRight(110, GROUND, .74, { mood: 'fierce' })}${calf(300, GROUND, .92, { pose: 'cover', mood: 'scared' })}<g class="lnb-rattle">${empousa(560, .9, { wild: true })}</g>${tag(560, GROUND + 30, 'The Empousa', true)}`],
    [2050, 'run', () => `<g class="lnb-bounce">${empousa(120, .9, { wild: true, flip: true })}</g><g class="lnb-rattle">${uncleRight(400, GROUND, .74, { mood: 'fierce' })}${calf(590, GROUND, .92, { pose: 'up', mood: 'scared', cls: 'calf-run' })}</g>${lnbDust(300)}${lnbDust(540)}${POW(150, 26, '', '#fff').replace(/<text.*?<\/text>/g, '') && ''}`],
    [2230, 'shapes', () => `${fieryCow(150)}${fieryMule(150)}<g class="lnb-rattle">${uncleRight(440, GROUND, .74, { mood: 'fierce' })}${calf(630, GROUND, .92, { pose: 'up', mood: 'scared', cls: 'calf-run' })}</g>${lnbDust(340)}`],
    [2410, 'corner', () => `${empousa(130, .9, { wild: true, flip: true })}${uncleRight(420, GROUND, .74, { mood: 'fierce' })}${calf(600, GROUND, .92, { pose: 'cover', mood: 'scared' })}`],
    [2600, 'smelly', () => `${uncleRight(110, GROUND, .74, { mood: 'kind' })}${calf(300, GROUND, .92, { pose: 'reach', mood: 'oh' })}${empousa(560, .98)}`],
    [2780, 'toast', () => `${uncleRight(110, GROUND, .74, { mood: 'kind' })}<g class="lnb-bounce">${calf(300, GROUND, .92, { pose: 'up' })}</g><g class="lnb-rattle">${empousa(580, .98, { sad: true })}</g>`],
    [2970, 'flee', () => `${duo({ pose: 'up' })}<g class="em-flee">${empousa(660, .98, { sad: true, flip: true })}</g>${lnbDust(600)}`],
    [3160, 'home2', () => duo()]],
  home: () => `${uncleRight(120, GROUND, .74, { mood: 'kind' })}${calf(310, GROUND, .92, { pose: 'up' })}`,
  beats: [
    [400, 'fx-dusk', 'Home time! It’s a long, long road, and it’s getting dark.', () => [0, .35, .7].forEach(t => footsteps(.1 + t))],
    [590, 'fx-night', 'Step, step, step, step. Step, step, step… CLANK.', () => { [0, .25, .5, .75, 1].forEach(t => footsteps(.05 + t)); clang(1.4); }],
    [770, 'em3', 'Did you hear that? Stop. Listen… Nothing. Keep walking.', () => { const a = audioReady(); if (a) [.3, .5, .7, .9].forEach(t => noiseBurst(a.currentTime + t, .08, 4200, 4400, .12, 8)); }],
    [950, 'em4', 'CLANK, CLONK, CLANK! …It’s only an old pan, rolling down the road.', () => { clang(.05); clang(.4); clang(.8); }],
    [1130, 'em5', 'Phew. So if THAT was the pan… what’s going CLANK now?', () => { clang(.6); clang(1.2); }],
    [1310, 'em6', '“Good evening,” says a lovely lady. “May I walk with you?”', () => { tone(69, .1, .5, .3); tone(73, .4, .7, .3); }],
    [1490, 'em7', 'Lovely smile. Lovely hair. Lovely… wait. Her foot is made of BRONZE.', () => { clang(.1); eTone(110, .8, .9, .2, 'sine'); }],
    [1680, 'em8', '“What nice plump little LEGS you’ve got,” she says. “Yum.”', () => { eTone(98, .1, 1.2, .2, 'sine'); gulp(1); }],
    [1860, 'em9', 'FWOOSH! Her hair’s on FIRE! It’s the EMPOUSA! RUUUUUN!', () => { whoosh(.05); giantRoar(.2); }],
    [2050, 'em10', 'Step step step step CLANK! Step step step step CLANK!', () => { hooves(.05, 4); clang(.6); hooves(.75, 4); clang(1.3); }],
    [2230, 'em11', 'Now she’s a COW! Now she’s a MULE! And she’s catching UP!', () => { croak([0, .1, .2], .05, 130); whoosh(.5); croak([0, .2, .4], .7, 380); }],
    [2410, 'em12', 'Nowhere left to run. But Uncle knows a secret. Psst psst psst…', () => { const a = audioReady(); if (a) [.1, .3, .5].forEach(t => noiseBurst(a.currentTime + t, .14, 4000, 3000, .25, 2)); }],
    [2600, 'em13', '“Um… your feet are SMELLY!” What? She stops. Her lip wobbles.', () => { boing(.1); eTone(300, .9, .5, .16, 'triangle'); }],
    [2780, 'em14', '“You CLANK like a SAUCEPAN! Your hair looks like BURNT TOAST!”', () => { boing(.05); clang(.5); boing(.9); }],
    [2970, 'em15', 'She can’t STAND it! “WAAAAAAH!” Clank clank clank clank clank…', () => { eTone(620, .05, .8, .2, 'triangle'); eTone(520, .6, .8, .18, 'triangle'); [.7, .95, 1.2, 1.45].forEach(t => clang(t)); }],
    [3160, 'fx-dawn', 'It only works on monsters, though. Not on your sister.', () => chord([60, 64, 67], .1)]],
  back: () => fxBack({ sun: [850, 74] }), far: () => hillsFar('#a4a87c', '#7f8458'),
  world: () => `${groundSvg(0, '#c9b083', '#94794a')}${marketCart(120, GROUND, 0, 0, { pole: false })}${cypress(560, GROUND, 150)}${roadside(760)}${lnbTag(760, GROUND, 'A road stone')}${bushPic(1010, GROUND, .8)}
    <g class="em-pot"><g transform="translate(1290 ${GROUND - 26})">${clankPot}</g></g><g class="em-lady">${empousa(1880, .98)}${lnbTag(1880, GROUND, 'A lovely lady', true)}</g>${pine(2140, GROUND, 170)}${pine(2230, GROUND, 140)}${bushPic(2400, GROUND, .9)}
    <g class="em-rock">${jg(2830, GROUND, 1.5, '<path d="M-90 0 C-86 -60 -60 -120 -20 -136 C30 -150 80 -100 96 0 Z" fill="#8f8474"/><path d="M-50 -30 l20 -30 l-6 -30 M30 -20 l-10 -40 l16 -30" fill="none" stroke="#6b6254" stroke-width="4"/>')}</g>${farmhouse(3780, GROUND + 2, 1.25)}`,
  front: () => fxFront(),
  arrival: () => `${greekFolk(560, GROUND, { s: 1.6, k: 1, arms: 'up', cls: 'athenian a2' })}${argosDog(700, GROUND, .8)}${feastTable(900, GROUND, 150)}${petalsSvg()}${bubbleSvg('You two are late! Did you meet anyone?', 720, 330)}`,
  arrive: () => { if (!hearing()) { cheerSnd(.1); chord([60, 64, 67, 72], .6); } },
});

/* ========== The Swallow Song ========== */
// On Rhodes, when the swallows came back, children dressed as swallows sang at every door for figs and cakes, and their song ended: "If you give us
// something, fine. If not, we'll carry off your door, or the lintel!" (Athenaeus 8.360). The first swallow of spring is on a famous Athenian
// jar in the Hermitage. The giant is a Cyclops, who keeps sheep and never has visitors (Odyssey 9), drawn as elsewhere in Note Beast.
const swallowBird = (x, y, s = 1, f = 1, k = 0) => `<g class="pc-bat" style="animation-delay:-${(k * .11).toFixed(2)}s">${jg(x, y, [s * f, s], '<path d="M-24 2 L-62 -12 L-40 4 L-64 16 L-22 10 Z" fill="#2f4470"/><path d="M4 -4 C-8 -34 -36 -46 -58 -44 C-40 -32 -26 -12 -14 4 Z" fill="#3f5a94"/><path d="M-28 4 C-14 -14 18 -16 34 -4 C22 14 -12 18 -28 4 Z" fill="#3f5a94"/><path d="M-22 8 C-6 6 10 8 24 5 C12 16 -10 17 -22 8 Z" fill="#fff"/><path d="M20 4 C26 6 32 2 34 -3 L44 -1 L33 -8 C28 -6 22 -2 20 4 Z" fill="#c8482e"/><circle cx="26" cy="-6" r="2.200" fill="#fff" stroke-width="1"/>')}</g>`;
const swallowCap = '<g transform="translate(2 -122)"><path d="M-14 22 C-20 -4 6 -18 26 -4 C32 2 32 12 26 18 C12 8 0 10 -14 22 Z" fill="#3f5a94"/><path d="M26 0 L50 6 L27 12 Z" fill="#f3c94a"/><circle cx="16" cy="0" r="4" fill="#fff"/><circle cx="17" cy="0" r="2" fill="#2a1a10" stroke="none"/></g>';
const wingsOn = (up) => `<g class="cr-flap"><path d="${up ? 'M-6 -76 C-30 -110 -64 -124 -92 -118 L-76 -106 L-90 -96 L-68 -90 L-78 -76 L-52 -76 C-36 -70 -16 -62 -4 -66 Z' : 'M-6 -78 C-32 -84 -54 -66 -66 -38 L-52 -44 L-54 -26 L-40 -40 L-36 -24 L-26 -42 C-16 -48 -6 -56 -2 -66 Z'}" fill="#3f5a94"/></g>`;
const bird = (c = {}, up = false) => ({ extra: swallowCap + wingsOn(up), ...c });
const swallowKid = (x, k, o = {}) => { const s = .62, top = GROUND - 174 * s; return `${jg(x, GROUND, s, '<path d="M-14 -126 C-50 -130 -74 -96 -84 -52 L-66 -62 L-64 -38 L-48 -58 L-40 -34 L-20 -66 Z M14 -126 C50 -130 74 -96 84 -52 L66 -62 L64 -38 L48 -58 L40 -34 L20 -66 Z" fill="#3f5a94"/>')}${worker(x, GROUND, s, { tunic: ['#e0503a', '#e0a83a', '#6fae6a'][k % 3], hair: ['#3b2a1d', '#7a4a26', '#1d1712'][k % 3], arms: o.up ? ARMS.up : ['M-18 -126 L-40 -112 L-52 -132', 'M18 -126 L40 -112 L52 -132'] })}${jg(x, top, s, '<path d="M-22 8 C-26 -26 26 -26 22 8 C10 -4 -10 -4 -22 8 Z" fill="#3f5a94"/><path d="M-8 -2 L0 16 L8 -2 Z" fill="#f3c94a"/><circle cx="-10" cy="-6" r="4" fill="#fff"/><circle cx="10" cy="-6" r="4" fill="#fff"/><circle cx="-10" cy="-6" r="1.800" fill="#2a1a10" stroke="none"/><circle cx="10" cy="-6" r="1.800" fill="#2a1a10" stroke="none"/>')}`; };
const giantDoor = (x, y, s = 1) => jg(x, y, s, '<path d="M-56 0 V-206 H56 V0 Z" fill="#8a5a2b"/><path d="M-20 0 V-206 M18 0 V-206" stroke="#5b3922" stroke-width="4"/><path d="M-56 -170 H56 M-56 -34 H56" stroke="#5b5048" stroke-width="11"/><circle cx="40" cy="-100" r="10" fill="none" stroke="#d9a43a" stroke-width="6"/>');
const giantHouse = (x, o = {}) => `<g class="ss-house">${jg(x, GROUND, 1, `<path d="M-230 4 C-250 -120 -190 -290 -60 -310 H150 C250 -270 260 -120 240 4 Z" fill="#9a8f80"/><path d="M-190 -60 l40 -30 l-10 -50 M190 -70 l-36 -36 l10 -46 M-150 -200 l40 10 M130 -220 l-20 40" fill="none" stroke="#746a5c" stroke-width="5"/><path d="M-66 0 V-216 H66 V0 Z" fill="#2a1a10"/><path d="M-84 -212 H84 V-232 H-84 Z" fill="#6b4a2a"/>`)}<g class="ss-door">${giantDoor(x, GROUND)}</g></g>`;
const cyc = (x, s = .66) => cyclops(x, GROUND, s, '');
// inside: a great dark cave of a kitchen with a fire
const den = `<rect x="-20" y="-20" width="1040" height="360" fill="#5a4638"/>${Array.from({ length: 21 }, (_, k) => `<path d="M${(k % 7) * 160 - 60 + (Math.floor(k / 7) % 2) * 70} ${Math.floor(k / 7) * 84 - 10} q70 -14 146 4 v70 q-74 12 -146 -2 Z" fill="${k % 2 ? '#65503f' : '#6f5946'}" stroke="#3f3026" stroke-width="3"/>`).join('')}<path d="M-20 ${GROUND} H1020 V340 H-20 Z" fill="#8a7054" stroke="${BEAST_INK}" stroke-width="3"/>`;
const denFire = `${fireAt(900, GROUND, 1.2)}<path d="M850 ${GROUND + 4} l100 -12 M850 ${GROUND - 8} l100 12" stroke="${BEAST_INK}" stroke-width="16" stroke-linecap="round"/><path d="M850 ${GROUND + 4} l100 -12 M850 ${GROUND - 8} l100 12" stroke="#7a5232" stroke-width="10" stroke-linecap="round"/>`;
const pieDish = (x, y, w = 110) => `<path d="M${x - w} ${y - 40} H${x + w} L${x + w * .8} ${y} H${x - w * .8} Z" fill="#c96a3a" stroke="${BEAST_INK}" stroke-width="3"/><path d="M${x - w} ${y - 40} q${w / 8} -16 ${w / 4} 0 ${'t' + w / 4 + ' 0 '.repeat(1)}${Array.from({ length: 6 }, () => `t${w / 4} 0`).join(' ')}" fill="#e6bd72" stroke="${BEAST_INK}" stroke-width="3"/>`;
const onion = (x, y) => jg(x, y, 1, '<path d="M0 -44 C-4 -32 -22 -28 -22 -14 C-22 0 22 0 22 -14 C22 -28 4 -32 0 -44 Z" fill="#e0b08a"/><path d="M0 -40 C-8 -26 -10 -14 -6 -4 M0 -40 C8 -26 10 -14 6 -4" fill="none" stroke="#a8704a" stroke-width="2.500"/>');
const parsley = (x, y) => jg(x, y, 1, '<path d="M0 0 C2 -20 0 -34 -2 -48 M0 -24 L-16 -40 M0 -20 L16 -36" fill="none" stroke="#4f8a3a" stroke-width="5"/><circle cx="-2" cy="-52" r="10" fill="#6fae4a"/><circle cx="-18" cy="-42" r="9" fill="#6fae4a"/><circle cx="18" cy="-38" r="9" fill="#6fae4a"/>');
const kTable = `<path d="M330 ${GROUND - 66} H640 V${GROUND - 54} H330 Z" fill="#a87b4a" stroke="${BEAST_INK}" stroke-width="3"/><path d="M356 ${GROUND - 54} V${GROUND} M614 ${GROUND - 54} V${GROUND}" stroke="${BEAST_INK}" stroke-width="16"/><path d="M356 ${GROUND - 54} V${GROUND - 1} M614 ${GROUND - 54} V${GROUND - 1}" stroke="#a87b4a" stroke-width="10"/>`;
const inPie = (c) => `${kTable}${calf(480, GROUND - 74, .72, bird(c, true))}${onion(400, GROUND - 92)}${parsley(560, GROUND - 90)}${pieDish(480, GROUND - 66, 104)}`;
const doorNeck = (x) => `<g>${uncleRight(x, GROUND, .74, { mood: 'fierce' })}<g transform="translate(${x + 62} ${GROUND - 66}) rotate(12)" stroke="${BEAST_INK}" stroke-width="3" stroke-linejoin="round"><path d="M-22 -96 H22 V66 H-22 Z M-9 -52 V-6 C-9 6 9 6 9 -6 V-52 C9 -64 -9 -64 -9 -52 Z" fill="#8a5a2b" fill-rule="evenodd"/><path d="M-22 -78 H22 M-22 44 H22" stroke="#5b5048" stroke-width="8"/></g></g>`;
const swirl = (x, y, n = 14) => Array.from({ length: n }, (_, k) => { const a = k / n * 6.28; return swallowBird(x + Math.cos(a) * (150 + (k % 3) * 34), y + Math.sin(a) * (52 + (k % 2) * 26), .62 + (k % 3) * .1, Math.sin(a) > 0 ? -1 : 1, k); }).join('');
lnbLabor('swallow', {
  intro: 'The swallows are back, so it’s spring! Today the children put on wings and beaks, and sing at every door until somebody gives them a treat. Every door. Even that big one.',
  title: 'The Swallow Song', aria: 'Little Note Beast dressed as a swallow, singing from door to door until he knocks at a Cyclops’s house',
  sight: 'The village is in sight!', done: 'Little Note Beast sang to a Cyclops!', sky: ['#8ad0f0', '#fdf3d0'],
  stages: [
    [0, 'sing', () => duo(bird({ pose: 'up' }, true), {}, 392)],
    [770, 'figs', () => duo(bird({ pose: 'reach', hold: `<g transform="translate(12 -8) scale(.8)">${sesameCake}</g>` }), {}, 392)],
    [950, 'full', () => `${uncleRight(165, GROUND, .74, { mood: 'kind' })}${calf(392, GROUND, .92, bird({ pose: 'walk', mood: 'sleepy' }))}<ellipse cx="396" cy="${GROUND - 60}" rx="33" ry="27" fill="#e3d3ad" stroke="${BEAST_INK}" stroke-width="3"/><path d="M372 ${GROUND - 44} C384 ${GROUND - 34} 408 ${GROUND - 34} 422 ${GROUND - 44}" fill="none" stroke="#b8322a" stroke-width="4"/>`],
    [1130, 'far', () => duo(bird({ mood: 'oh' }), {}, 392)],
    [1310, 'knock', () => duo(bird({ pose: 'reach', mood: 'scared' }), {}, 392)],
    [1490, 'who', () => duo(bird({ pose: 'cover', mood: 'scared' }), {}, 392)],
    [1680, 'pick', () => `${uncleRight(110, GROUND, .74, { mood: 'fierce' })}${cyc(640, .7)}<g class="lnb-rattle">${calf(520, 214, .72, bird({ pose: 'up', mood: 'scared' }, true))}</g>${tag(640, GROUND + 30, 'A Cyclops')}`],
    [1870, 'flap', () => `${den}${denFire}${cyc(700, .7)}<g class="lnb-rattle">${calf(420, 190, .84, bird({ pose: 'up', mood: 'scared', cls: 'calf-run' }, true))}</g>${speedLines(380, 40)}`],
    [2050, 'pie', () => `${den}${denFire}${cyc(760, .7)}${inPie({ pose: 'cover', mood: 'scared' })}`],
    [2230, 'crack', () => `${den}<path d="M-20 -20 H190 V${GROUND} H-20 Z" fill="#bfe6fa" stroke="${BEAST_INK}" stroke-width="5"/>${doorNeck(90)}${cyc(790, .7)}${inPie({ pose: 'up', mood: 'oh' })}${POW(300, 60, 'CRRRACK!', '#ffb060')}`],
    [2410, 'bellow', () => `${den}<path d="M-20 -20 H190 V${GROUND} H-20 Z" fill="#bfe6fa" stroke="${BEAST_INK}" stroke-width="5"/>${doorNeck(110)}<g class="lnb-rattle">${cyc(720, .7)}</g>${calf(390, GROUND, .92, bird({ pose: 'cover', mood: 'scared' }))}${POW(560, 66, 'MY DOOR!', '#ffb060')}`],
    [2600, 'swoop', () => `${den}<path d="M-20 -20 H190 V${GROUND} H-20 Z" fill="#bfe6fa" stroke="${BEAST_INK}" stroke-width="5"/>${doorNeck(110)}${cyc(720, .7)}${calf(390, GROUND, .92, bird({ pose: 'up' }, true))}${Array.from({ length: 13 }, (_, k) => swallowBird(160 + k * 42, 66 + (k * 53) % 90, .6 + (k % 3) * .12, 1, k)).join('')}`],
    [2790, 'swirl', () => `${den}${doorNeck(110)}<g class="lnb-wobble">${cyc(700, .7)}</g>${swirl(700, 96)}<g class="lnb-stomp">${calf(390, GROUND, .92, bird({ pose: 'up' }, true))}</g>`],
    [2970, 'tear', () => `${den}${doorNeck(110)}${cyc(640, .7)}<path class="ss-tear" d="M640 66 C626 86 630 100 640 100 C650 100 654 86 640 66 Z" fill="#8fd0f7" stroke="${BEAST_INK}" stroke-width="3"/>${calf(390, GROUND, .92, bird({ pose: 'reach', mood: 'oh' }))}${swallowBird(560, 70, .6, 1, 2)}${swallowBird(730, 60, .6, -1, 5)}`],
    [3160, 'friends', () => duo(bird({ pose: 'up' }, true), {}, 392)]],
  home: () => `${uncleRight(120, GROUND, .74, { mood: 'kind' })}<g class="lnb-stomp">${calf(335, GROUND, .92, bird({ pose: 'up' }, true))}</g>`,
  beats: [
    [400, 'ss1', 'It’s spring! On go the wings. On go the beaks. Off we go!', () => [0, .1, .2, .3, .4].forEach((t, k) => eTone(1800 + (k * 330) % 900, .1 + t, .08, .13, 'sine'))],
    [590, 'ss2', '“The swallow’s here! Give us a TREAT! Or we’ll steal your DOOR!”', () => [67, 69, 71, 72, 74].forEach((m, k) => tone(m, .05 + k * .2, .4, .35))],
    [770, 'ss3', 'Knock knock! Figs! Knock knock! Cheese! Knock knock! CAKE!', () => [0, .12, .5, .62, 1, 1.12].forEach(t => pop(.05 + t))],
    [950, 'ss4', 'His tummy’s as round as a melon. Just ONE more house…', () => { gulp(.1); croak([0, .1], .8, 90); }],
    [1130, 'fx-dusk', 'It’s a bit far. It’s a bit dark. And the door’s a bit… BIG.', () => windSound(.05, .5)],
    [1310, 'ss6', 'Knock. Knock. Knock. …BOOM. BOOM. BOOM. Somebody’s coming.', () => { pop(.05); pop(.25); pop(.45); boomSound(.9, .3, .8); boomSound(1.3, .3, .9); boomSound(1.7, .3, 1); }],
    [1490, 'hit1', 'It’s a CYCLOPS! Oh no. It’s the WRONG HOUSE!', () => giantRoar(.05)],
    [1680, 'ss8', '“OOH, A BIRD,” he rumbles. “I LOVE birds. In a PIE.”', () => croak([0, .2, .4, .7, .9, 1.1], .05, 72)],
    [1870, 'ss9', 'Fly, Little Note Beast! FLAP! FLAP! …They’re not real wings.', () => { whoosh(.05); whoosh(.4); fallWhistle(.7); }],
    [2050, 'ss10', 'Now he’s in the pie dish. With an onion. And some PARSLEY.', () => { boomSound(.05, .3, .6); pop(.5); pop(.8); }],
    [2230, 'ss11', 'But what did the song say? “We’ll steal your DOOR!” CRRRRACK!', () => { crashSnd(.4); boomSound(.4, 1, .9); }],
    [2410, 'ss12', '“MY DOOR!” Uncle’s wearing it. Quick! Sing, before he sees you!', () => { giantRoar(.05); }],
    [2600, 'ss13', 'He sings as loud as he can… and in come a hundred REAL swallows!', () => { [67, 71, 74, 79].forEach((m, k) => tone(m, .05 + k * .16, .5, .4)); [.7, .8, .9, 1, 1.1, 1.2].forEach((t, k) => eTone(1900 + (k * 410) % 900, t, .07, .13, 'sine')); }],
    [2790, 'ss14', 'Round and round his head! It TICKLES! He’s… giggling?', () => { whoosh(.05); croak([0, .14, .28, .42, .56], .5, 150); }],
    [2970, 'ss15', '“Nobody ever sings at MY house,” sniffs the Cyclops. Plop.', () => { eTone(180, .1, .6, .2, 'triangle'); splash(1); }],
    [3160, 'fx-day', 'So they put his door back. And they teach him the song.', () => [67, 69, 71, 72, 74].forEach((m, k) => tone(m, .05 + k * .2, .4, .35))]],
  back: () => fxBack({ sun: [850, 74] }), far: () => hillsFar('#a8cc88', '#80a660'),
  world: () => `${groundSvg(0, ...GRASS)}${jcloud(160, 26)}${swallowBird(560, 70, .7, 1, 1)}${swallowBird(700, 96, .6, 1, 3)}${swallowKid(560, 0, { up: true })}${swallowKid(660, 1)}${houseFront(860, 1, { open: true })}${dame(860, GROUND, .62, { gown: '#7a9ac0', trim: '#f3c94a', arms: ARMS.out })}${houseFront(1160, 1, { wall: '#f0d8c0', roof: '#b8583a' })}${flowersAt(1010, GROUND + 14, 5)}
    ${cypress(1420, GROUND, 150)}${foe(1, giantHouse(1880), giantHouse(1880) + `<g class="ss-out">${cyc(1880, .62)}${lnbTag(1880, GROUND, 'A Cyclops')}</g>`)}`,
  front: () => fxFront(),
  arrival: () => `${swallowKid(560, 0, { up: true })}${cyc(700, .66)}${jg(686, 40, 1.5, '<path d="M-24 10 C-28 -22 28 -22 24 10 C12 -2 -12 -2 -24 10 Z" fill="#3f5a94"/>')}${swallowKid(830, 1, { up: true })}${swallowKid(940, 2)}${petalsSvg()}${bubbleSvg('GIVE US A TREAT!', 850, 200)}`,
  arrive: () => { if (!hearing()) { [67, 69, 71, 72, 74, 72, 71, 67].forEach((m, k) => tone(m, .1 + k * .2, .4, .4)); cheerSnd(1.6); } },
});

/* ---------- the opening pictures ---------- */
Object.assign(COVERS, {
  wedding: lnbCover(['#7cc0ea', '#fbeccb'], 'happy', () => `${jcloud(80, 40, 1.5)}${hillBand(320, '#a8c080', '#86a05c')}${at(900, 392, 1.5, houseFront(0, 1).replace(`translate(0 ${GROUND})`, 'translate(0 0)'))}${hillBand(392, '#b4c67e', '#8a9c54', 1)}`, { pose: 'reach', extra: thistleCrown, hold: `<g transform="translate(20 -8)">${sesameCake}</g>` }),
  snake: lnbCover(['#8accf0', '#fdf0cc'], 'happy', () => `${jcloud(80, 40, 1.5)}${hillBand(320, '#a8c080', '#86a05c')}${at(890, 372, 2.4, templePic(0, 0, 1))}${hillBand(384, '#d9c890', '#a8935a', 1)}`, { pose: 'hug', hold: `<g transform="translate(12 -14)">${kiste()}</g>` }),
  games: lnbCover(['#86c4ea', '#fbe9c0'], 'happy', () => `${jcloud(80, 40, 1.5)}${hillBand(320, '#b4bc84', '#8f9a5e')}<rect x="-20" y="390" width="1040" height="60" fill="#dcc48e" stroke="#a8875a" stroke-width="3"/>${at(880, 404, 1.9, raceCar(0, 0, { c: '#3f6ab0', still: true, pole: false }))}`, { pose: 'up' }),
  grove: lnbCover(['#a8d8b8', '#f3f0c8'], 'nervous', () => `${hillBand(320, '#8fb48a', '#6a9262')}<g transform="translate(890 404) scale(1.45) translate(0 ${-GROUND - 4})">${oldOak(0, 1)}</g>${hillBand(394, '#a4c07a', '#76924e', 1)}`, { pose: 'reach', mood: 'oh' }),
  well: lnbCover(['#86c8ee', '#fbf0d0'], 'nervous', () => `${jcloud(80, 40, 1.5)}${hillBand(320, '#a8c080', '#86a05c')}${hillBand(392, '#c9c084', '#988c52', 1)}<g transform="translate(885 412) scale(1.7) translate(0 ${-GROUND})">${wellHead(0)}</g>`, { pose: 'reach', mood: 'oh' }),
  empousa: lnbCover(['#1a1f50', '#5a4a8a'], 'nervous', () => `${Array.from({ length: 36 }, (_, k) => `<circle cx="${(k * 181) % 1000}" cy="${8 + (k * 53) % 200}" r="${1.6 + (k % 3) * .8}" fill="#e8e6ff"/>`).join('')}<circle cx="560" cy="66" r="36" fill="#fbf3cf"/>${hillBand(320, '#4a4a6a', '#34345a')}${hillBand(394, '#8a7a6a', '#5f5248', 1)}${at(900, 404, 1.9, pine(0, 0, 150))}`, { pose: 'reach', mood: 'oh', hold: torchHeld }),
  swallow: lnbCover(['#8ad0f0', '#fdf3d0'], 'happy', () => `${jcloud(80, 40, 1.5)}${hillBand(320, '#a8cc88', '#80a660')}${at(900, 80, 1.2, swallowBird(0, 0, 1, 1, 0))}${at(520, 60, 1, swallowBird(0, 0, 1, 1, 2))}${hillBand(392, '#b4c67e', '#8a9c54', 1)}`, bird({ pose: 'up' })),
});
