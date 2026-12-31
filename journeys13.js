/* More Little Note Beast adventures (Katie, 2026-12-31: Tom adores them; "rural Greek life in ancient times with Uncle Cretan Bull").
   Same rules as journeys12.js: a hint of trouble, a scare that happens to Little Note Beast himself, a funny escape, nobody hurt. */

/* ========== The Kiln Goblins ========== */
// The old Greek poem "Kiln" (Life of Homer 32) threatens potters with five demons who wreck kilns: Syntrips the smasher, Smaragos the
// crasher, Asbetos the scorcher, Sabaktes the shatterer and Omodamos, who spoils soft clay. Potters hung ugly faces on their kilns to
// scare off harm (Pollux 7.108; the mask on the kiln of the hydria Munich 1717). The kiln, its long fire tunnel, the flames on top and the
// potter's peaked cap are from a painted clay plaque made by a Corinthian potter about 575 BC (Penteskouphia; Berlin, Altes Museum).
const kilnPic = (x, y, s = 1, o = {}) => jg(x, y, s, `<path d="M-190 0 V-40 C-186 -54 -120 -56 -84 -52 L-70 0 Z" fill="#a85a38"/><path d="M-182 0 V-24 C-178 -36 -150 -36 -146 -24 V0 Z" fill="#2a1410"/>${o.cold ? '' : '<path class="flame" d="M-180 0 C-190 -18 -174 -24 -170 -38 C-160 -28 -160 -20 -154 -30 C-144 -18 -146 -8 -150 0 Z" fill="#f7a02a"/><path class="flame" d="M-172 0 C-176 -10 -168 -14 -164 -22 C-156 -12 -154 -6 -158 0 Z" fill="#ffe27a" stroke="none"/>'}
  <path d="M-92 0 C-100 -76 -50 -116 4 -118 C62 -116 104 -74 96 0 Z" fill="${o.hot ? '#e0663a' : '#c2744a'}"/><path d="M-78 -66 C-30 -54 34 -54 84 -66 M-92 -30 C-40 -20 40 -20 96 -30" fill="none" stroke="#8a4a2c" stroke-width="3"/><path d="M-52 -84 l12 4 M40 -92 l12 6 M-20 -100 l14 2 M58 -46 l14 -4 M-70 -14 l14 2 M58 -12 l16 -2" stroke="#8a4a2c" stroke-width="3"/>
  ${o.open ? '<path d="M-32 0 V-46 C-30 -72 34 -72 36 -46 V0 Z" fill="#2a1410"/>' : '<path d="M-32 0 V-46 C-30 -72 34 -72 36 -46 V0 Z" fill="#a8603c"/><path d="M-32 -24 H36 M-30 -46 H34 M-10 0 V-24 M16 0 V-24 M2 -24 V-46 M-16 -46 V-60 M20 -46 V-60" stroke="#7a3e26" stroke-width="3"/>'}
  <path d="M-26 -112 L-22 -130 H30 L34 -112 Z" fill="#a8603c"/><ellipse cx="4" cy="-130" rx="26" ry="6" fill="${o.cold ? '#2a1410' : '#ffb03a'}"/>${o.cold ? '' : `<path class="flame" d="M-16 -130 C-24 -150 -10 -156 -10 -172 C0 -156 0 -148 4 -166 C12 -152 12 -146 18 -160 C28 -148 24 -138 22 -130 Z" fill="${o.hot ? '#ffd040' : '#f7a02a'}"/>`}${o.on || ''}`);
// Nobody ever painted the five demons themselves, so they are living pots, put together from what Greek potters did paint: the round-bellied
// bodies of Corinth's "padded dancers" (oil flask by the New York Comast Painter, Metropolitan Museum), covered in real pot patterns, and a
// Gorgon mask for a face: ringed eyes as on Athenian eye-cups, snail-shell curls, tusks, a beard and a lolling tongue.
// About 105 tall, feet at (0, 0), facing left. o.arms 'up' or 'grab', o.mood 'scared', o.hold in one hand
const GOB = [['#d9793e', 'key'], ['#e6bd68', 'rays'], ['#c4523a', 'waves'], ['#efe2c4', 'checks'], ['#a3b09a', 'tongues']];
function kilnGoblin(x, y, s, k = 0, o = {}) {
  const [c, pat] = GOB[k % 5], ink = '#33241c', fat = [1, 1.05, .9, 1, 1.25][k % 5], up = o.arms !== 'grab', shy = o.mood === 'scared', face = '#f0cf94';
  const A = up ? ['M-18 -56 L-40 -60 L-46 -84', 'M16 -56 L38 -58 L48 -80'] : ['M-18 -54 L-42 -48 L-62 -58', 'M12 -54 L-24 -40 L-52 -38'], ends = A.map(a => a.match(/-?[\d.]+/g).slice(-2).map(Number));
  const hand = ([a, b], q) => `<g transform="translate(${a} ${b}) rotate(${q})"><path d="M-6 4 L-9 -11 L-3 -3 L-1 -15 L3 -4 L9 -13 L7 4 Z" fill="${c}"/></g>`;
  const P = { key: '<path d="M-28 -36 h8 v-8 h-5 v4 M-14 -36 h8 v-8 h-5 v4 M0 -36 h8 v-8 h-5 v4 M14 -36 h8 v-8 h-5 v4 M27 -36 h6" fill="none"/>', rays: [-24, -12, 0, 12, 24].map(a => `<path d="M${a - 5} -26 L${a} -46 L${a + 5} -26 Z" stroke="none" fill="${ink}"/>`).join(''), waves: '<path d="M-28 -36 q4 -8 8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0" fill="none"/>',
    checks: [-26, -14, -2, 10, 22].map((a, n) => `<path d="M${a} ${n % 2 ? -44 : -38} h7 v6 h-7 Z" stroke="none" fill="${ink}"/><path d="M${a + 7} ${n % 2 ? -38 : -44} h5 v6 h-5 Z" stroke="none" fill="${ink}"/>`).join(''), tongues: [-24, -14, -4, 6, 16, 26].map(a => `<path d="M${a - 3} -46 V-34 q3 5 6 0 V-46" fill="${ink}" stroke="none"/>`).join('') }[pat];
  const eye = a => `<circle cx="${a}" cy="-84" r="${shy ? 11 : 9.500}" fill="#fff"/><circle cx="${a}" cy="-84" r="${shy ? 4.500 : 6.200}" fill="#b8432c" stroke-width="1.500"/><circle cx="${a}" cy="-84" r="${shy ? 2 : 3.200}" fill="#1a100c" stroke="none"/>`;
  const curl = ([a, b]) => `<circle cx="${a}" cy="${b}" r="7" fill="${c}"/><path d="M${a - 3} ${b} a3 3 0 1 1 3 3" fill="none" stroke-width="2"/>`;
  return jg(x, y, s, `<g transform="scale(${fat} 1)">${elimb('M-8 -26 L-24 -20 L-16 -4', 11, c)}${elimb('M10 -26 L22 -14 L14 -4', 11, c)}<path d="M-34 1 C-32 -8 -18 -9 -10 -6 V1 Z M-2 1 C0 -8 12 -9 22 -6 V1 Z" fill="${c}"/>
      <path d="M-14 -66 C-26 -58 -36 -44 -32 -32 C-28 -20 -12 -18 -2 -20 C10 -16 36 -18 38 -34 C38 -48 22 -52 18 -66 Z" fill="${c}"/><g stroke="${ink}" stroke-width="2.500">${P}<path d="M-29 -29 C-14 -22 18 -20 36 -28 M-30 -47 C-14 -52 16 -52 32 -47" fill="none" stroke-width="2"/></g></g>
    ${elimb(A[0], 9, c)}${elimb(A[1], 9, c)}${o.hold ? `<g transform="translate(${ends[1].join(' ')})">${o.hold}</g>` : ''}${hand(ends[0], up ? 0 : -80)}${hand(ends[1], up ? 0 : -80)}
    ${[[-29, -78], [29, -78], [-29, -92], [29, -92], [-21, -104], [21, -104], [-8, -110], [8, -110]].map(curl).join('')}<path d="M-26 -74 L-20 -52 L-14 -58 L-8 -46 L0 -54 L8 -46 L14 -58 L20 -52 L26 -74 Z" fill="${ink}"/><path d="M-27 -82 C-28 -112 28 -112 27 -82 C26 -58 -26 -58 -27 -82 Z" fill="${face}"/>
    ${eye(-11.500)}${eye(11.500)}${shy ? '<path d="M-22 -99 L-6 -102 M22 -99 L6 -102" stroke-width="3.500"/>' : '<path d="M-23 -99 L-2 -90 M23 -99 L2 -90" stroke-width="4"/>'}<path d="M-6 -74 C-8 -80 8 -80 6 -74 C3 -71 -3 -71 -6 -74 Z" fill="${c}" stroke-width="2"/>
    ${shy ? '<ellipse cy="-63" rx="9" ry="6" fill="#3a0c12"/>' : '<path d="M-19 -70 C-8 -65 8 -65 19 -70 C18 -56 -18 -56 -19 -70 Z" fill="#3a0c12"/><path d="M-16 -67 l2 -10 l4 11 M16 -67 l-2 -10 l-4 11" fill="#fff" stroke-width="1.600"/><path d="M-9 -67 h18 l-1 4 h-16 Z" fill="#fff" stroke-width="1.400"/><path d="M-5 -62 C-6 -46 6 -46 5 -62 Z" fill="#e0503a" stroke-width="2"/>'}`, o.cls || '');
}
const pilosCap = '<path d="M-19 -174 C-16 -196 -6 -210 1 -212 C8 -208 17 -194 19 -174 Z" fill="#c9a878"/><path d="M-19 -176 H19" stroke="#8a6a42" stroke-width="3"/>';
const potterMan = (x) => `${worker(x, GROUND, .92, { tunic: '#c9b48a', beard: '#3b2a1d', arms: ARMS.up })}${jg(x, GROUND, .92, pilosCap)}`;
const uglyMask = '<path d="M-34 -30 C-40 -66 40 -66 34 -30 C36 6 18 26 0 28 C-18 26 -36 6 -34 -30 Z" fill="#b8683e"/><path d="M-34 -40 L-52 -56 L-34 -56 L-38 -74 L-20 -60 L-12 -80 L0 -62 L12 -80 L20 -60 L38 -74 L34 -56 L52 -56 L34 -40" fill="#8a4a2c"/><circle cx="-15" cy="-30" r="13" fill="#fff"/><circle cx="17" cy="-32" r="9" fill="#fff"/><circle cx="-10" cy="-28" r="4.500" fill="#2a1a10"/><circle cx="14" cy="-34" r="3.500" fill="#2a1a10"/><path d="M-4 -26 C-14 -8 14 -8 4 -26" fill="#8a4a2c"/><path d="M-24 -4 C-10 -12 12 -12 25 -4 C20 16 -20 16 -24 -4 Z" fill="#3a0c12"/><path d="M-20 -5 l4 9 l6 -11 M8 -9 l5 12 l6 -10" fill="#fff" stroke-width="2"/><path d="M-7 4 C-9 34 10 34 8 4 Z" fill="#d94a4a"/><path d="M0 8 V24" stroke-width="2"/>';
const wobblyPot = (x, y, s = 1) => jg(x, y, s, '<path d="M-16 -36 C-10 -42 12 -44 18 -34 L14 -28 C32 -20 24 -2 12 0 H-14 C-30 -4 -26 -22 -12 -27 Z" fill="#d98a4a"/><path d="M16 -30 C34 -34 34 -12 20 -12 M-22 -16 q8 6 14 0 t14 0 t14 0" fill="none" stroke-width="3"/><circle cx="-6" cy="-22" r="2" fill="#2a1a10" stroke="none"/><circle cx="7" cy="-23" r="2" fill="#2a1a10" stroke="none"/>');
const calfBell = '<path d="M-5 -16 C-5 -6 -11 -2 -11 4 H11 C11 -2 5 -6 5 -16 Z" fill="#e0a83a"/><circle cy="7" r="3.500" fill="#8a5a1a"/>';
const potFeet = (x, y) => `<g class="lnb-stomp">${jg(x, y, 1, `${elimb('M-10 -14 L-14 -2', 6, '#b8502c')}${elimb('M10 -14 L16 -2', 6, '#b8502c')}<path d="M-26 2 h16 M8 2 h18" stroke-width="7"/>`)}${corPot(x, y - 10, .95)}</g>`;
const goblinGang = (x, o = {}) => [[-150, 0], [-75, 1], [0, 2], [75, 3], [152, 4]].map(([d, k]) => `<g class="lnb-stomp ${k % 2 ? 'late' : ''}">${kilnGoblin(x + d, GROUND + (k % 2 ? 8 : 0), .98, k, typeof o === 'function' ? o(k) : o)}</g>`).join('');
const SOOT = '<g fill="#2a2226" fill-opacity=".72" stroke="none">';
lnbLabor('goblins', {
  intro: 'It’s firing night at the pottery! Every cup, bowl and jar in the village is going into the kiln. The potter has only one rule: don’t let the goblins in.',
  title: 'The Kiln Goblins', aria: 'Little Note Beast and his uncle guarding a potter’s kiln from five goblins who smash pots',
  sight: 'The sun is coming up!', done: 'Little Note Beast saved all the pots!', sky: ['#8ac4e8', '#fbe8c4'], mood: 'nervous',
  stages: [
    [0, 'pot', () => duo({ pose: 'hug', hold: wobblyPot(8, 6, .9) })],
    [600, 'watch', () => duo({ pose: 'reach' })],
    [790, 'huh', () => duo({ mood: 'oh' })],
    [1150, 'eek', () => duo({ mood: 'scared', pose: 'cover' })],
    [1520, 'bell', () => `${uncleRight(110, GROUND, .74, { mood: 'fierce' })}<g class="calf-run">${calf(330, GROUND, .92, { pose: 'reach', mood: 'oh', cls: 'calf-run' })}</g><g class="lnb-bounce">${kilnGoblin(500, GROUND, .98, 0, { hold: `<g class="lnb-wobble">${calfBell}</g>` })}</g>`],
    [1700, 'roof', () => `${kilnPic(440, GROUND, .82)}<g class="lnb-stomp">${calf(443, GROUND - 100, .74, { pose: 'up', mood: 'scared', cls: 'calf-run' })}</g>${uncleRight(120, GROUND, .74, { mood: 'fierce' })}${kilnGoblin(620, GROUND, .9, 0, { hold: calfBell })}`],
    [1890, 'shake', () => `<g class="lnb-rattle">${kilnPic(500, GROUND, .95, { hot: true })}</g><g class="lnb-stomp">${kilnGoblin(262, GROUND, .8, 3, {})}</g>${uncleRight(50, GROUND, .74, { mood: 'fierce' })}${calf(660, GROUND, .92, { pose: 'cover', mood: 'scared' })}`],
    [2080, 'soot', () => `${uncleRight(165, GROUND, .74, { mood: 'fierce', smoke: true })}${calf(370, GROUND, .92, { mood: 'oh', extra: `${SOOT}<path d="M-16 -96 C-8 -122 38 -118 44 -92 C38 -72 4 -68 -10 -78 Z M-16 -58 C-6 -66 20 -62 24 -46 C12 -38 -14 -40 -16 -58 Z"/></g><circle cx="26" cy="-104" r="6" fill="#fff" stroke-width="2"/><circle cx="27" cy="-104" r="2.500" fill="#2a1a10" stroke="none"/>` })}<g class="lnb-dust">${[[300, 90, 22], [340, 60, 30], [260, 64, 24], [420, 74, 20]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="#4a4048" stroke="${BEAST_INK}" stroke-width="2"/>`).join('')}</g>`],
    [2270, 'back', () => `${uncleRight(90, GROUND, .74, { mood: 'fierce' })}${calf(265, GROUND, .92, { pose: 'cover', mood: 'scared' })}`],
    [2450, 'clay', () => `${uncleRight(90, GROUND, .74, { mood: 'kind' })}${calf(275, GROUND, .92, { pose: 'reach', mood: 'oh', hold: '<path d="M-14 4 C-20 -18 20 -24 24 -2 C26 14 -8 16 -14 4 Z" fill="#b8683e"/>' })}`],
    [2640, 'boo', () => `${uncleRight(90, GROUND, .74, { mood: 'kind' })}<g class="lnb-wobble">${calf(300, GROUND, .92, { pose: 'hold' })}${jg(338, GROUND - 74, .84, uglyMask)}</g>`],
    [3000, 'open', () => duo({ pose: 'walk', mood: 'oh' })]],
  home: () => `${uncleRight(120, GROUND, .74, { mood: 'kind' })}${calf(310, GROUND, .92, { pose: 'up', hold: wobblyPot(0, -2, .9) })}`,
  beats: [
    [400, 'kg1', 'Cups, bowls, jars… and a wobbly little pot he made himself.', () => tingSound(.1, 3)],
    [600, 'fx-dusk', 'Into the kiln they go! Light the fire! Now we wait…', () => { const a = audioReady(); if (a) noiseBurst(a.currentTime + .1, 1, 900, 300, .4, .8); }],
    [790, 'fx-night'], [791, 'kg3', '“Hee hee hee…” Who said that?', () => [0, .16, .32].forEach((t, k) => eTone(900 + (k % 2) * 160, .1 + t, .1, .13, 'square'))],
    [970, 'kg4', 'A jar goes tiptoeing past. Wait… jars don’t have FEET!', () => [0, .22, .44, .66].forEach(t => pop(.1 + t))],
    [1150, 'hit1', 'CRASH! It’s the KILN GOBLINS!', () => { crashSnd(.05); [.5, .66, .82].forEach((t, k) => eTone(820 + (k % 2) * 200, t, .1, .14, 'square')); }],
    [1330, 'kg6', 'Smasher, Basher, Crasher, Scorcher… and Squashy!', () => [0, .25, .5, .75, 1].forEach((t, k) => eTone([300, 240, 360, 420, 150][k], .1 + t, .18, .2, 'sawtooth'))],
    [1520, 'kg7', 'They’ve pinched his BELL! Ding-a-ling-a-ling! Give it BACK!', () => tingSound(.05, 8)],
    [1700, 'kg8', 'Up on top of the kiln! OOH! AAH! OW! HOT FEET! HOT FEET!', () => { boing(.05); boing(.5); boing(.9); }],
    [1890, 'kg9', 'Scorcher blows on the fire. The whole kiln is SHAKING!', () => { boomSound(.05, 1.6, .7); whoosh(.4); }],
    [2080, 'kg10', 'Uncle blows it out. POOF! Now everyone’s black with soot.', () => { whoosh(.05); boomSound(.4, .6, .5); }],
    [2270, 'kg11', 'The goblins creep closer. They’ve got very sharp teeth…', () => { eTone(98, .1, 1.2, .2, 'sine'); eTone(104, .8, 1, .2, 'sine'); }],
    [2450, 'kg12', 'Quick! He squishes some clay into the UGLIEST face he can…', () => { gulp(.1); pop(.6); }],
    [2640, 'hit2', '“BLEAAARGH!” “EEEEK!” scream the goblins. “It’s UGLIER than US!”', () => { giantRoar(.05); [.6, .7, .8, .9].forEach((t, k) => eTone(1100 + k * 120, t, .14, .12, 'square')); }],
    [2830, 'kg14', 'Away they run! And they’ve dropped the bell. Ding!', () => { hooves(.05, 8); tingSound(.9, 2); }],
    [3000, 'fx-dawn', 'Morning! Open the kiln, very slowly. Is anything broken?', () => { const a = audioReady(); if (a) noiseBurst(a.currentTime + .1, .6, 300, 160, .3, 2); }]],
  back: () => fxBack({ sun: [850, 74] }), far: () => hillsFar('#a9b08a', '#88905e'),
  world: () => `${groundSvg(0, '#cfae7a', '#a3824e')}${farmhouse(60, GROUND + 2, .95)}${potShelf(480, false)}${potterMan(640)}${lnbTag(640, GROUND, 'The potter')}
    <g class="kg-shut">${kilnPic(900, GROUND, 1.02)}</g>${lnbTag(900, GROUND, 'The kiln')}${[1050, 1090, 1128].map((x, k) => jar(x, GROUND, 0, .7 + (k % 2) * .16)).join('')}
    <g class="kg-tiptoe">${potFeet(1290, GROUND)}</g>${foe(1, potShelf(1500, false), `${jarShards(1430, GROUND + 6)}${jarShards(1570, GROUND + 8)}<g class="kg-gang">${goblinGang(1700)}${lnbTag(1700, GROUND + 8, 'The kiln goblins', true)}</g>`, POW(1520, 80, 'CRASH!', '#ffb060'))}
    ${olive(2080, GROUND, 1.2)}${stoneWall(2180, 2420)}${corPot(2500, GROUND, 1)}${jar(2560, GROUND, 0, .9)}
    <g class="kg-creep">${foe(2, goblinGang(2860, { arms: 'grab' }), `<g class="run-off">${goblinGang(2900, { mood: 'scared' })}</g>`)}</g><g class="kg-bell">${jg(3130, GROUND - 8, 1.2, calfBell)}</g>${foe(2, '', '', POW(2790, 70, 'EEEEK!', '#f3e08a'))}
    ${cypress(3240, GROUND, 120)}${cypress(3310, GROUND, 96)}`,
  front: () => fxFront(),
  arrival: () => `${kilnPic(580, GROUND, 1, { cold: true, open: true, on: jg(2, -88, .46, uglyMask) })}${potterMan(720)}${potShelf(840, false)}${petalsSvg()}${bubbleSvg('Not one crack! But who made THIS lovely one?', 740, 400)}`,
  arrive: () => { if (!hearing()) { cheerSnd(.1); tingSound(.8, 6); } },
});

/* ========== Pan's Cave ========== */
// Pan's cave is a real one, near Marathon, where Uncle lives: Pausanias (1.32.7) saw rocks in it shaped like goats, "Pan's herd". Pan is
// dangerous to wake from his noon nap (Theocritus 1.15–18), and the sudden terror he causes is where the word "panic" comes from.
const stoneGoat = (x, y, s = 1, flip) => jg(x, y, flip ? [-s, s] : s, `<path d="M-46 0 C-52 -16 -40 -28 -42 -46 C-40 -66 -10 -70 14 -64 C24 -76 24 -92 36 -98 C38 -112 28 -122 14 -120 C26 -132 48 -126 50 -104 C62 -100 72 -90 70 -82 C62 -76 52 -80 46 -74 C50 -54 40 -34 44 0 Z" fill="#a39a92"/><path d="M-24 0 C-22 -16 -12 -26 0 -26 C14 -26 22 -14 22 0 Z" fill="#6f6764"/><path d="M-30 -48 q20 10 44 2 M40 -92 q8 4 8 12 M-38 -20 q6 4 12 0" fill="none" stroke="#7c726c" stroke-width="3"/><circle cx="52" cy="-92" r="3" fill="#4a4240" stroke="none"/><path d="M58 -78 l-2 14 l-6 -12" fill="#a39a92"/>`);
const batPic = (x, y, s, k = 0) => `<g class="pc-bat" style="animation-delay:-${k * .13}s">${jg(x, y, s, `<path d="M0 -4 C-14 -26 -40 -24 -56 -10 C-46 -10 -44 0 -42 6 C-34 -2 -28 2 -24 10 C-16 0 -8 4 0 12 C8 4 16 0 24 10 C28 2 34 -2 42 6 C44 0 46 -10 56 -10 C40 -24 14 -26 0 -4 Z" fill="#4a3a52"/><path d="M-9 -8 L-10 -24 L-2 -14 L2 -14 L10 -24 L9 -8 C12 6 6 14 0 14 C-6 14 -12 6 -9 -8 Z" fill="#6a5470"/><circle cx="-4" cy="-5" r="2.600" fill="#ffe24a" stroke-width="1"/><circle cx="4" cy="-5" r="2.600" fill="#ffe24a" stroke-width="1"/><path d="M-4 3 l2 5 l2 -5 l2 5 l2 -5" fill="#fff" stroke-width="1.200"/>`)}</g>`;
const batCloud = (x, y, w = 520, n = 13) => Array.from({ length: n }, (_, k) => batPic(x - w / 2 + (k * 163) % w, y + (k * 47) % 110, .62 + (k % 3) * .16, k)).join('');
const torchHeld = '<path d="M0 14 L6 -34" stroke-width="9"/><path d="M0 14 L6 -34" stroke="#8a5a2b" stroke-width="5"/><circle cx="8" cy="-46" r="34" fill="#ffd060" fill-opacity=".28" stroke="none"/><path class="flame" d="M6 -34 C-8 -44 0 -58 4 -72 C12 -60 22 -50 8 -34 Z" fill="#f7a02a"/>';
const goatEyes = (x, y, s = 1) => `<g class="pc-breathe"><g transform="translate(${x} ${y}) scale(${s})" stroke="${BEAST_INK}" stroke-width="3">${[-24, 24].map(d => `<path d="M${d - 19} ${d < 0 ? -8 : 2} C${d - 8} -16 ${d + 8} -16 ${d + 19} ${d < 0 ? 2 : -8} C${d + 8} 12 ${d - 8} 12 ${d - 19} ${d < 0 ? -8 : 2} Z" fill="#ffd83a"/><path d="M${d - 9} -2 H${d + 9}" stroke-width="6"/>`).join('')}</g></g>`;
const breath = (x, y) => `<g class="vapor"><path d="M${x} ${y} c-24 -10 -40 10 -64 0 s-40 8 -62 -2 M${x} ${y + 20} c-20 -8 -36 8 -56 0" fill="none" stroke="#c9c0dc" stroke-width="7" stroke-linecap="round" opacity=".7"/></g>`;
const syrinx = '<g transform="rotate(-8)"><path d="M-24 -10 H24 V6 L16 6 V12 H8 V18 H0 V24 H-8 V30 H-16 V36 H-24 Z" fill="#d9b06a"/><path d="M-16 -10 V34 M-8 -10 V28 M0 -10 V22 M8 -10 V16 M16 -10 V10" stroke-width="2.500"/><path d="M-26 0 H26" stroke="#b8322a" stroke-width="5"/></g>';
const panAt = (x, s) => `<g transform="translate(0 ${GROUND - EGROUND * 1})">${panSvg(x, s)}</g>`;
const panBed = (x, goat) => `<path d="M${x - 130} ${GROUND + 4} C${x - 120} ${GROUND - 40} ${x + 120} ${GROUND - 44} ${x + 134} ${GROUND + 4} Z" fill="#7a8a4a" stroke="${BEAST_INK}" stroke-width="3"/><path d="M${x - 110} ${GROUND - 8} l16 -18 M${x - 70} ${GROUND - 10} l10 -22 M${x - 10} ${GROUND - 12} l-6 -22 M${x + 40} ${GROUND - 10} l12 -20 M${x + 90} ${GROUND - 8} l-8 -20" stroke="#4f6a2a" stroke-width="4"/>${goat ? goatPic(x + 10, GROUND - 22, .82) : ''}`;
lnbLabor('pancave', {
  intro: 'Uncle’s favorite goat has wandered off, and its hoofprints go up the hill to a cave. Everybody in Marathon knows whose cave that is. Shhh. He might be asleep.',
  title: 'Pan’s Cave', aria: 'Little Note Beast and his uncle looking for a lost goat in the dark cave of the god Pan',
  sight: 'Daylight! The way out is in sight!', done: 'Little Note Beast brought the goat home!', sky: ['#7cc0ea', '#f6efcf'], mood: 'nervous',
  stages: [
    [0, 'walk', () => duo()],
    [600, 'torch', () => duo({ pose: 'reach', mood: 'oh', hold: torchHeld })],
    [1140, 'call', () => duo({ pose: 'reach', mood: 'happy', hold: torchHeld })],
    [1320, 'bats', () => duo({ pose: 'cover', mood: 'scared' })],
    [1500, 'dark', () => duo({ pose: 'reach', mood: 'scared' })],
    [2040, 'pan', () => `${uncleRight(110, GROUND, .74, { mood: 'fierce' })}${calf(285, GROUND, .92, { pose: 'cover', mood: 'scared' })}`],
    [2230, 'panic', () => `<g class="pc-circles">${calf(400, GROUND, .92, { pose: 'up', mood: 'scared', cls: 'calf-run' })}</g><g class="pc-circles late">${uncleRight(190, GROUND, .74, { mood: 'fierce' })}</g>${lnbDust(300)}${lnbDust(120)}`],
    [2420, 'bonk', () => `${uncleRight(150, GROUND, .74, { mood: 'kind' })}<g transform="rotate(-64 356 ${GROUND - 20})">${calf(356, GROUND, .92, { pose: 'up', mood: 'oh' })}</g>${dizzy(286, 128)}${POW(330, 66, 'BONK!', '#f3e08a')}`],
    [2600, 'found', () => duo({ pose: 'reach' })],
    [2780, 'play', () => `${uncleRight(110, GROUND, .74, { mood: 'kind' })}${calf(300, GROUND, .92, { pose: 'hold', hold: `<g transform="translate(8 -26)">${syrinx}</g>` })}<g class="bob-slow">${musicNotes(400, 90)}</g>`],
    [2960, 'tiptoe', () => `<g class="lnb-stomp"><g transform="translate(-60 0)">${duo({ pose: 'reach', mood: 'oh' })}${goatPic(140, GROUND - 126, .6)}</g></g>`],
    [3200, 'out', () => `${duo({ pose: 'up' })}${goatPic(140, GROUND - 126, .6)}${batPic(300, 84, .6, 2)}`]],
  home: () => `${uncleRight(120, GROUND, .74, { mood: 'kind' })}${calf(310, GROUND, .92, { pose: 'up' })}${batPic(236, 96, .6, 2)}`,
  beats: [
    [400, 'pc1', 'One goat is missing. Its hoofprints go… in THERE.', () => bleat(.1)],
    [600, 'pc2', 'It’s only a cave. A big, black, drippy, spooky cave.', () => [0, .5, 1].forEach((t, k) => eTone(1300 - k * 160, .1 + t, .09, .16, 'sine'))],
    [780, 'pc3', 'There’s the goat! Here, goat! …Why are you so COLD?', () => tingSound(.1, 1)],
    [960, 'pc4', 'It’s made of STONE! They’re ALL made of stone!', () => boomSound(.1, .8, .6)],
    [1140, 'pc5', '“HELLO!” Hello… hello… hello… Who keeps copying him?', () => [0, .4, .8, 1.2].forEach((t, k) => { eTone(440, .1 + t, .14, .2 / (k + 1), 'triangle'); eTone(330, .24 + t, .16, .2 / (k + 1), 'triangle'); })],
    [1320, 'pc6', 'FLAP FLAP FLAP FLAP! BATS! HUNDREDS OF BATS!', () => { const a = audioReady(); if (a) for (let k = 0; k < 9; k++) noiseBurst(a.currentTime + .05 + k * .14, .1, 1400, 500, .4, 1); }],
    [1500, 'pc7', 'Pfffft. The torch goes out. Now it’s REALLY dark.', () => { const a = audioReady(); if (a) noiseBurst(a.currentTime + .1, .7, 3000, 400, .35, .8); }],
    [1680, 'pc8', 'Huuuuuuh… hawwwwww… Something in here is BREATHING.', () => { const a = audioReady(); if (a) { noiseBurst(a.currentTime + .1, .8, 200, 420, .7, 1.5); noiseBurst(a.currentTime + 1, .9, 420, 150, .7, 1.5); } }],
    [1860, 'pc9', 'He feels something hairy. A goat? No… it’s a great big hairy LEG!', () => { boomSound(.1, .3, .5); boomSound(.5, .3, .5); }],
    [2040, 'hit1', '“WHO WOKE ME UP?” It’s PAN, the wild god! He’s FURIOUS!', () => { giantRoar(.05); boomSound(.1, 1.2, .7); }],
    [2230, 'pc11', 'Pan SHOUTS! And when Pan shouts, everyone PANICS! AAAAAH!', () => { giantRoar(.05); hooves(.3, 12); }],
    [2420, 'pc12', 'Round and round and round and… BONK.', () => { hooves(.05, 4); pop(.5); boing(.55); }],
    [2600, 'pc13', '“Maaa?” It’s the goat! It was sleeping in Pan’s cozy bed!', () => bleat(.1)],
    [2780, 'pc14', 'Shhhh. He plays Pan’s own pipes: a very sleepy song…', () => [67, 64, 62, 60].forEach((m, k) => tone(m, .1 + k * .42, .5, .35))],
    [2960, 'pc15', 'Zzzzzzz… Tiptoe… tiptoe… Do NOT ring that bell.', () => { const a = audioReady(); if (a) noiseBurst(a.currentTime + .1, 1, 160, 300, .45, 2); }],
    [3200, 'pc16', 'Sunshine! With the goat! And one very friendly bat.', () => { bleat(.1); chord([60, 64, 67], .5); }]],
  far: () => hillsFar('#a4bc84', '#7f9a5e'),
  world: () => { const wall = caveWall(900, 3300, '#4a4258', '#332c42');
    return `${groundSvg(0, '#a4bf78', '#7a9654')}${jcloud(200, 24)}${olive(60, GROUND, 1.2)}${rock(460, GROUND, 1.4)}${hoofPrints(480, 5)}${wall}<path d="M900 ${GROUND} H3300 V340 H900 Z" fill="#6a5f70" stroke="${BEAST_INK}" stroke-width="3"/>${caveMouth(860)}${tag(720, GROUND + 28, 'Pan’s cave')}
    ${stalagmite(1080, GROUND, 40)}${stoneGoat(1180, GROUND, 1.1)}${stoneGoat(1330, GROUND, .9, true)}${stoneGoat(1430, GROUND, 1.2)}${stoneGoat(1550, GROUND, .8, true)}${lnbTag(1330, GROUND, 'The stone goats', true)}
    <g class="pc-bats">${batCloud(1640, 44, 640, 16)}</g>${stalagmite(1680, GROUND, 60)}${stalagmite(1900, GROUND, 46)}
    <g class="pc-eyes">${goatEyes(2340, 98, 1.25)}${breath(2300, 146)}</g>
    ${foe(1, `<g class="pc-foot">${elimb(`M2330 ${GROUND - 60} L2290 ${GROUND - 34} L2300 ${GROUND - 12}`, 26, '#5e3f24')}<path d="M2262 ${GROUND} L2272 ${GROUND - 22} H2318 L2326 ${GROUND} Z" fill="#2e1d10" stroke="${BEAST_INK}" stroke-width="3"/><path d="M2296 ${GROUND - 20} V${GROUND}" stroke="#8a7460" stroke-width="3"/></g>`, `<g class="pc-pan">${panAt(2590, .84)}${lnbTag(2590, GROUND, 'Pan', true)}</g>`)}
    ${stalagmite(2560, GROUND, 40)}${foe(2, '', '')}<g class="pc-bed">${panBed(2860, true)}${panAt(3080, .84)}${lnbTag(3080, GROUND, 'Pan', true)}</g><g class="pc-asleep">${panBed(3110, false)}<g transform="translate(3010 ${GROUND - 44}) rotate(90) translate(0 ${-GROUND})">${panAt(0, .8)}</g>${zzz(3200, 130)}</g>
    <path d="M3300 -60 C3240 20 3290 60 3250 120 C3270 170 3230 210 3240 ${GROUND} H3360 C3380 160 3450 60 3540 -60 Z" fill="#8a7a6a" stroke="${BEAST_INK}" stroke-width="3"/>${olive(3560, GROUND, 1.1)}${farmhouse(3900, GROUND + 2, 1)}`; },
  front: () => '<rect class="pc-dim" x="-20" y="-20" width="1040" height="340" fill="#0a0818"/>',
  arrival: () => `${stoneWall(520, 700)}${goatPic(600, GROUND, .9, true)}${goatPic(690, GROUND, .8)}${goatPic(770, GROUND, .7, true)}${greekFolk(880, GROUND, { s: 1.6, k: 4, arms: 'up', cls: 'athenian a2' })}${petalsSvg()}${bubbleSvg('You went in THERE? And came OUT?', 730, 340)}`,
  arrive: () => { if (!hearing()) { bleat(.1); bleat(.6, 520); panTune(1.1); } },
});

/* ========== Torches on the Water ========== */
// Greek fishermen went out at night with a fire at the bow to draw the fish (Plato, Sophist 220d). Tuna were the great catch, and swordfish
// really do run their swords through boats (Strabo 1.2.16). Herakles was once swallowed by a sea monster and got out again (Lycophron 33–37).
const fireBasket = '<path d="M500 160 L560 122" stroke-width="8"/><path d="M500 160 L560 122" stroke="#5b5048" stroke-width="4"/><circle cx="566" cy="96" r="58" fill="#ffd060" fill-opacity=".25" stroke="none"/><path class="flame" d="M548 108 C536 90 552 78 554 58 C566 72 572 64 574 50 C590 74 594 92 584 108 Z" fill="#f7a02a"/><path class="flame" d="M556 108 C552 94 562 88 564 76 C574 88 578 98 574 108 Z" fill="#ffe27a" stroke="none"/><path d="M542 106 H590 L580 126 H552 Z" fill="#5b5048"/><path d="M552 106 L558 126 M566 106 V126 M580 106 L574 126" stroke-width="2.500"/>';
// the boat, with Little Note Beast whole inside it, and Uncle swimming behind (he swam all the way from Crete, so this is easy)
const seaFront = (y = 236, c = '#2f5f9a', l = '#8fb8dc') => `<path d="M-60 ${y} q14 -12 28 0 ${Array.from({ length: 40 }, () => 't28 0').join(' ')} V340 H-60 Z" fill="${c}" fill-opacity=".9" stroke="${l}" stroke-width="4"/>`;
const fishBoat = (c = {}, o = {}) => `<g class="${o.cls || 'lnb-float'}"><g transform="translate(${o.dx || 0} ${o.dy ?? 22}) ${o.tilt ? `rotate(${o.tilt} 356 200)` : ''}"><g stroke="${BEAST_INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${boatBack()}${o.fire === false ? '' : fireBasket}</g>${calf(350, 186, .88, c)}${o.inside || ''}<g stroke="${BEAST_INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${boatFront()}</g>${o.over || ''}</g></g>`;
const swimUncle = (mood = 'kind', x = 70) => `<g class="lnb-float"><g transform="translate(0 84)">${uncleRight(x, GROUND, .74, { mood })}</g></g>`;
const lineTo = (x, y) => `<path d="M388 124 L452 74" stroke="${BEAST_INK}" stroke-width="7" stroke-linecap="round"/><path d="M388 124 L452 74" stroke="#a87b4a" stroke-width="3.500" stroke-linecap="round"/><path d="M452 74 Q${(452 + x) / 2 + 20} 90 ${x} ${y}" fill="none" stroke="#f3ecd9" stroke-width="2.500"/>`;
const sandalPic = '<path d="M-34 6 C-38 -6 -14 -8 0 -4 C16 -2 34 -10 38 2 C36 12 -30 14 -34 6 Z" fill="#a8713a"/><path d="M-20 -4 C-14 -24 0 -22 2 -4 M10 -4 C16 -26 30 -22 30 -6 M2 -18 L16 -20" fill="none" stroke-width="4"/><path d="M-26 10 v14 M-10 12 v20 M8 12 v12" stroke="#4f8a5a" stroke-width="4"/>';
const tunaPic = (x, y, s, q = 0) => `<g transform="translate(${x} ${y}) rotate(${q}) scale(${s})" stroke="${BEAST_INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M-128 -4 L-172 -56 C-160 -20 -160 16 -176 52 L-126 8 Z" fill="#2f4a78"/><path d="M-10 -48 C0 -76 16 -84 34 -86 C26 -70 28 -58 36 -46 Z M-34 44 C-30 66 -14 78 4 80 C-4 64 0 54 6 44 Z" fill="#e0b23a"/><path d="M-132 0 C-90 -50 30 -76 124 -10 C130 -4 130 4 122 10 C40 66 -80 48 -132 0 Z" fill="#3f629a"/><path d="M-128 4 C-70 14 60 20 122 8 C40 66 -80 48 -128 4 Z" fill="#dfe8f2"/><path d="M-60 -44 l4 -9 l7 7 M-82 -34 l4 -9 l7 6 M-104 -22 l3 -8 l7 5 M-70 38 l4 9 l6 -8 M-92 28 l4 9 l6 -7" fill="#f3d04a" stroke-width="2"/><path d="M62 -36 C50 -14 52 14 64 34" fill="none"/><path d="M40 6 C10 14 -10 26 -20 36 C4 34 30 26 46 16 Z" fill="#2f4a78"/><circle cx="90" cy="-12" r="10" fill="#fff"/><circle cx="92" cy="-12" r="5" fill="#2a1a10" stroke="none"/><path d="M122 10 C108 14 98 14 90 10" fill="none"/></g>`;
const swordThrough = (up = 0) => `<g transform="translate(0 ${-up})"><path d="M432 196 L438 78 L448 196 Z" fill="#8fa0b4" stroke="${BEAST_INK}" stroke-width="3" stroke-linejoin="round"/><path d="M438 100 V190" stroke="#cfd8e4" stroke-width="2.500"/></g>`;
const swordfishUnder = (x, y, s = 1) => jg(x, y, s, `<g transform="rotate(-78)"><path d="M58 0 L176 -5 L58 12 Z" fill="#8fa0b4"/><path d="M-110 0 L-146 -36 C-138 -10 -138 14 -148 40 L-108 10 Z M10 -26 C8 -60 22 -70 36 -74 C32 -54 38 -36 44 -24 Z" fill="#33486a"/><path d="M-116 4 C-70 -36 20 -40 64 -8 L66 12 C20 40 -70 36 -116 4 Z" fill="#4f6a94"/><circle cx="42" cy="-6" r="10" fill="#fff"/><circle cx="46" cy="-6" r="4.500" fill="#2a1a10" stroke="none"/><path d="M50 14 C40 18 32 16 26 12" fill="none"/></g>`);
const leakSpray = (x, y) => `<g class="ch-spray"><path d="M${x} ${y} C${x - 8} ${y - 50} ${x - 40} ${y - 60} ${x - 50} ${y - 30} M${x} ${y} V${y - 70} M${x} ${y} C${x + 8} ${y - 50} ${x + 40} ${y - 60} ${x + 50} ${y - 30}" fill="none" stroke="#bfe0f5" stroke-width="9" stroke-linecap="round"/></g>`;
// inside the monster: ribs, a long red tongue, and the teeth at the front with a little light coming in
const bellyBack = `<rect x="-20" y="-20" width="1040" height="340" fill="#7a2438"/>${Array.from({ length: 8 }, (_, k) => `<path d="M${k * 116 - 30} 320 C${k * 116 - 70} 180 ${k * 116 - 40} 60 ${k * 116 + 30} -30" fill="none" stroke="${BEAST_INK}" stroke-width="30"/><path d="M${k * 116 - 30} 320 C${k * 116 - 70} 180 ${k * 116 - 40} 60 ${k * 116 + 30} -30" fill="none" stroke="#a84058" stroke-width="24"/>`).join('')}<path d="M880 -20 C800 60 800 220 880 320 H1020 V-20 Z" fill="#1a2c58" stroke="${BEAST_INK}" stroke-width="4"/>${[[862, 10, 1], [900, -10, 1.2], [950, -14, 1.3], [1000, -14, 1.3]].map(([x, y, s]) => `<path d="M${x - 24} ${y} L${x} ${y + 74 * s} L${x + 24} ${y} Z" fill="#fbf6e6" stroke="${BEAST_INK}" stroke-width="3"/>`).join('')}${[[862, 296, 1], [906, 306, 1.2], [958, 310, 1.3]].map(([x, y, s]) => `<path d="M${x - 24} ${y} L${x} ${y - 64 * s} L${x + 24} ${y} Z" fill="#fbf6e6" stroke="${BEAST_INK}" stroke-width="3"/>`).join('')}`;
const bellyFront = `<path d="M-20 252 C200 226 420 262 640 244 C760 234 840 250 860 270 C840 300 700 296 640 320 H-20 Z" fill="#d95a78" stroke="${BEAST_INK}" stroke-width="3"/><path d="M40 276 C260 254 460 286 760 266" fill="none" stroke="#b03a5a" stroke-width="5"/>`;
const flyingFish = (n = 12) => Array.from({ length: n }, (_, k) => `<g class="tw-fly" style="animation-delay:-${k * .17}s">${fishPic(120 + (k * 173) % 800, 30 + (k * 61) % 170, .7 + (k % 3) * .16, ['#f3a33a', '#e0607a', '#6fb0d8', '#8fc05a'][k % 4], ['#c97a1a', '#a8385a', '#3f7aa8', '#5a8a2a'][k % 4], k % 2)}</g>`).join('');
const fishHeap = (x, y) => [[-70, 0], [-34, 4], [4, 0], [40, 4], [-50, -20], [-12, -22], [26, -20], [-20, -42], [12, -40]].map(([a, b], k) => fishPic(x + a, y + b, .72, ['#f3a33a', '#6fb0d8', '#e0607a'][k % 3], ['#c97a1a', '#3f7aa8', '#a8385a'][k % 3], k % 2)).join('');
lnbLabor('nightfish', {
  intro: 'The best time to catch fish is at night, with a fire burning at the front of your boat. The fish swim up to see the light. But so does everything ELSE down there.',
  title: 'Torches on the Water', aria: 'Little Note Beast fishing at night by firelight, pulled out to sea by a giant tuna and swallowed by a sea monster',
  sight: 'The harbor is in sight!', done: 'Little Note Beast caught the biggest catch ever!', sky: ['#7ab0e0', '#fbdcb0'], mood: 'nervous',
  stages: [
    [0, 'boat', () => `${swimUncle()}${fishBoat({ pose: 'reach' })}${seaFront()}`],
    [580, 'fish', () => `${swimUncle()}${fishBoat({ pose: 'reach' }, { over: lineTo(610, 220) })}${seaFront()}${[[560, 262], [640, 274], [700, 256]].map(([x, y], k) => fishPic(x, y, .6, '#f3a33a', '#c97a1a', k < 2)).join('')}`],
    [770, 'sandal', () => `${swimUncle()}${fishBoat({ pose: 'reach', mood: 'oh' }, { over: `${lineTo(540, 96)}<g transform="translate(544 114)" stroke="${BEAST_INK}" stroke-width="3">${sandalPic}</g>` })}${seaFront()}`],
    [950, 'pull', () => `${swimUncle('fierce')}${fishBoat({ pose: 'reach', mood: 'scared' }, { over: lineTo(700, 214), tilt: 7 })}${seaFront()}`],
    [1130, 'zoom', () => `${swimUncle('fierce', 10)}<g class="lnb-rattle">${fishBoat({ pose: 'up', mood: 'scared' }, { over: lineTo(760, 208), tilt: -6, cls: '' })}</g>${seaFront()}${speedLines(190, 130)}${splashUp(230, 240)}${splashUp(520, 244)}`],
    [1310, 'tuna', () => `${swimUncle('fierce', 10)}${fishBoat({ pose: 'cover', mood: 'scared' }, { over: lineTo(934, 86) })}<g class="bob-slow">${tunaPic(850, 124, 1.1, -24)}</g>${seaFront()}${splashUp(760, 240)}${splashUp(850, 244)}${tag(850, 284, 'A giant tuna', true)}`],
    [1500, 'lost', () => `${swimUncle()}${fishBoat({ pose: 'walk', mood: 'oh' })}${seaFront(236, '#4a6a8a', '#a8c0d4')}`],
    [1690, 'sword', () => `${swimUncle('fierce')}<g class="lnb-rattle">${fishBoat({ pose: 'cover', mood: 'scared' }, { inside: swordThrough(), cls: '' })}</g>${POW(450, 60, 'THUNK!', '#f3e08a')}${seaFront(236, '#4a6a8a', '#a8c0d4')}`],
    [1870, 'bail', () => `${swimUncle('fierce')}${fishBoat({ pose: 'reach', mood: 'scared', hold: `<g transform="rotate(-20) scale(.8)">${sandalPic}</g>` }, { dy: 34, inside: `${swordThrough()}${leakSpray(440, 176)}` })}${seaFront(236, '#4a6a8a', '#a8c0d4')}<g opacity=".95">${swordfishUnder(452, 330, .62)}</g>${tag(620, 286, 'A swordfish', true)}`],
    [2050, 'sit', () => `${swimUncle()}${fishBoat({ pose: 'cover', mood: 'oh' }, { dy: 34, inside: `<path d="M262 176 C300 166 430 166 466 176 Z" fill="#6fb0d8" stroke="${BEAST_INK}" stroke-width="2"/>${leakSpray(300, 172)}` })}${seaFront(236, '#4a6a8a', '#a8c0d4')}`],
    [2230, 'gulp', () => `${bellyBack}<g transform="translate(60 0)">${fishBoat({ pose: 'cover', mood: 'scared' })}</g><g transform="translate(-20 0)">${uncleRight(120, 250, .66, { mood: 'fierce' })}</g>${bellyFront}`],
    [2420, 'tickle', () => `<g class="lnb-rattle">${bellyBack}<g transform="translate(60 0)">${fishBoat({ pose: 'up', mood: 'oh' }, { cls: '' })}</g><g transform="translate(-20 0)">${uncleRight(120, 250, .66, { mood: 'kind' })}</g>${bellyFront}</g>`],
    [2610, 'achoo', () => `${flyingFish()}<g class="lnb-fly">${uncleRight(150, 200, .62, { mood: 'kind' })}<g transform="translate(120 -70)">${fishBoat({ pose: 'up', mood: 'oh' }, { tilt: -14, cls: '', fire: false })}</g></g>${POW(790, 60, 'ACHOO!', '#a8e0f0')}${seaFront(262)}`],
    [2800, 'full', () => `${swimUncle()}${fishBoat({ pose: 'up' }, { inside: fishHeap(400, 168), dy: 30 })}${seaFront()}`]],
  home: () => `<g transform="translate(-60 0)">${uncleRight(150, GROUND, .74, { mood: 'kind' })}</g>${calf(330, GROUND, .92, { pose: 'up', hold: `<g transform="rotate(-90)">${fishPic(10, 0, .8, '#f3a33a', '#c97a1a')}</g>` })}`,
  beats: [
    [400, 'fx-dusk', 'Light the fire at the front. Uncle can swim. He swam from CRETE!', () => { const a = audioReady(); if (a) noiseBurst(a.currentTime + .1, .8, 900, 300, .35, .8); splash(.7); }],
    [580, 'fx-night'], [581, 'tw2', 'One little fish. Two little fish. Here, fishy fishy…', () => { blub(.1); blub(.6); }],
    [770, 'tw3', 'A bite! He’s caught… an old SANDAL. Yuck.', () => { boing(.1); splash(.4); }],
    [950, 'tw4', 'Another bite! A BIG one! It’s pulling the BOAT!', () => { boing(.05); splash(.3); }],
    [1130, 'tw5', 'WHOOOOOSH! Out to sea! Let go! He CAN’T let go!', () => { whoosh(.05); whoosh(.5); splash(.7); }],
    [1310, 'tw6', 'It JUMPS! A giant TUNA! It’s bigger than UNCLE!', () => { splash(.05); boomSound(.5, 1, .6); }],
    [1500, 'tw7', 'PING! goes the line. It’s gone. …Which way is home?', () => eTone(1400, .1, .5, .16, 'triangle')],
    [1690, 'tw8', 'THUNK! A SWORD comes up through the bottom of the boat!', () => { boomSound(.05, .5, .8); eTone(900, .2, .5, .14, 'triangle'); }],
    [1870, 'tw9', 'A swordfish! It’s stuck, and we’re filling up! Bail with the SANDAL!', () => { splash(.05); splash(.4); splash(.8); }],
    [2050, 'tw10', 'POP! Uncle pushes it out. Now there’s a HOLE! He sits on it.', () => { pop(.05); blub(.5); }],
    [2230, 'tw11', 'It’s gone very dark. And it smells of FISH. And that’s… a TONGUE.', () => { gulp(.05); boomSound(.4, 1.4, .8); }],
    [2420, 'tw12', 'INSIDE A SEA MONSTER! The fire tickles it. “Ah… aah… AAAH…”', () => [0, .4, .8].forEach((t, k) => eTone(150 + k * 60, .05 + t, .34, .24, 'sawtooth'))],
    [2610, 'hit1', '“…CHOOOOOO!” They fly right out of its nose!', () => { boomSound(.05, 1.4, .9); whoosh(.2); }],
    [2800, 'tw14', 'SPLASH! And a hundred fish land in the boat! Thank you, monster!', () => { splash(.05); [0, .2, .35, .5, .7].forEach(t => pop(.4 + t)); }],
    [3000, 'fx-dawn', 'The sun comes up. The sea monster waves. “Bless you!”', () => { conch(.1); }]],
  back: () => fxBack({ sun: [850, 74] }),
  world: () => `${seas(-300, 4300, '#6aa8d0', '#2f5f9a')}<path d="M-300 ${GROUND + 60} V150 C-160 130 20 150 100 200 C140 226 180 240 220 ${GROUND + 60} Z" fill="#c8b47a" stroke="${BEAST_INK}" stroke-width="3"/>${farmhouse(-20, 166, .7)}${lnbTag(20, 176, 'Marathon Bay')}
    ${wavesRun(200, 3500, 220)}<g class="tw-monster"><g transform="translate(2960 246)">${foe(1, '', `<g class="tw-ketos">${ketos(0, 0, .95)}</g>`)}</g></g><g class="tw-bye"><g transform="translate(3560 246)"><g class="tw-ketos">${ketos(0, 0, .95)}</g></g></g>
    <path d="M3560 ${GROUND + 60} L3600 ${GROUND} H4400 V${GROUND + 60} Z" fill="#d8c48a" stroke="${BEAST_INK}" stroke-width="3"/>`,
  front: () => `<g class="tw-fog"><rect x="-20" y="-20" width="1040" height="340" fill="#c9d6e4" opacity=".34"/>${[[200, 96, 300], [720, 130, 340], [420, 176, 420], [900, 210, 260]].map(([x, y, r]) => `<ellipse class="tw-wisp" cx="${x}" cy="${y}" rx="${r}" ry="14" fill="#eef3f8" opacity=".38"/>`).join('')}</g>${fxFront()}`,
  arrival: () => `<path d="M-20 ${GROUND} H1020 V320 H-20 Z" fill="#d8c48a" stroke="${BEAST_INK}" stroke-width="3"/>${fishHeap(560, GROUND - 6)}${feastTable(740, GROUND, 170)}${fishPic(720, GROUND - 74, .8, '#6fb0d8', '#3f7aa8')}${greekFolk(870, GROUND, { s: 1.6, k: 3, arms: 'up', cls: 'athenian a2' })}${greekFolk(960, GROUND, { s: 1.6, k: 2, arms: 'up', cls: 'athenian a3' })}${petalsSvg()}${bubbleSvg('Fish for the whole village! What bait did you use?', 700, 420)}`,
  arrive: () => { if (!hearing()) { cheerSnd(.1); splash(.6); } },
});

/* ========== War with the Cranes ========== */
// Cranes flying over told Greek farmers it was time to sow (Aristophanes, Birds 710; Theognis 1197–1202), and they robbed the seed. Their yearly
// war with the Little People, who ride goats and swing crooked sticks, is in Homer (Iliad 3.3–7) and on the foot of the François Vase.
// The cranes' hopping dance is real, and the Greeks had a dance named after it, the geranos (Plutarch, Theseus 21).
const crane = (x, y, s, o = {}) => jg(x, y, s, `${o.fly ? '' : `<path d="M-4 -58 L${o.dance ? '-26 -36 L-14 -18' : '-6 -30 L-8 -2'} M8 -58 L10 -30 L8 -2" fill="none" stroke-width="7"/><path d="M-4 -58 L${o.dance ? '-26 -36 L-14 -18' : '-6 -30 L-8 -2'} M8 -58 L10 -30 L8 -2" fill="none" stroke="#5a5a62" stroke-width="3"/><path d="M8 -1 h16 M8 -1 l12 5 ${o.dance ? '' : 'M-8 -1 h16 M-8 -1 l12 5'}" fill="none"/>`}
  ${o.dance ? '<path d="M-8 -84 C-30 -120 -70 -124 -92 -112 L-80 -104 L-90 -96 L-74 -92 L-78 -82 L-58 -82 C-40 -74 -20 -66 0 -66 Z" fill="#9aa2ae"/><path d="M-92 -112 L-80 -104 L-90 -96 L-74 -92 L-78 -82 L-58 -82 L-62 -104 Z" fill="#3a3d46"/>' : ''}
  <path d="M-46 -62 C-64 -56 -66 -38 -58 -28 C-54 -40 -50 -38 -48 -30 C-44 -42 -36 -42 -30 -46 Z" fill="#4a4d56"/><path d="M-50 -66 C-34 -98 14 -100 32 -80 C36 -62 6 -50 -16 -52 C-34 -52 -46 -56 -50 -66 Z" fill="#aab2be"/><path d="M-34 -72 C-20 -62 0 -60 14 -68 M-24 -82 C-10 -74 4 -74 14 -80" fill="none" stroke="#7f8894" stroke-width="3"/>
  ${o.head === 'down' ? '<path d="M24 -80 C52 -84 56 -50 58 -26" fill="none" stroke-width="15"/><path d="M24 -80 C52 -84 56 -50 58 -26" fill="none" stroke="#3a3d46" stroke-width="9"/><g transform="translate(58 -20) rotate(64)">' : '<path d="M24 -80 C48 -90 36 -118 44 -142" fill="none" stroke-width="15"/><path d="M24 -80 C48 -90 36 -118 44 -142" fill="none" stroke="#3a3d46" stroke-width="9"/><path d="M34 -96 C40 -110 36 -124 42 -140" fill="none" stroke="#fff" stroke-width="3.500"/><g transform="translate(46 -146)">'}<path d="M8 -6 L48 2 L8 7 Z" fill="${o.open ? '#c9a14a' : '#b8a878'}"/>${o.open ? '<path d="M8 6 L42 18 L4 12 Z" fill="#b8a878"/>' : ''}<path d="M-12 2 C-14 -14 8 -16 12 -4 C12 8 -8 12 -12 2 Z" fill="#3a3d46"/><path d="M-8 -9 C-4 -16 8 -14 9 -8 Z" fill="#d9382e"/><circle cx="4" cy="-3" r="3.600" fill="#ffd24a" stroke-width="1.500"/><circle cx="5" cy="-3" r="1.500" fill="#2a1a10" stroke="none"/>${o.mean ? '<path d="M-2 -10 L10 -5" stroke-width="3"/>' : ''}${o.crown || ''}</g>`, o.cls || '');
// flying to the right, neck stretched out, legs trailing
const craneFly = (x, y, s, k = 0, o = {}) => jg(x, y, s, `<path d="M-40 4 L-112 14 M-38 10 L-108 24" stroke-width="6"/><path d="M-40 4 L-112 14 M-38 10 L-108 24" stroke="#5a5a62" stroke-width="2.500"/><g class="cr-flap" style="animation-delay:-${(k * .17).toFixed(2)}s"><path d="M-14 -6 C-30 -50 -70 -84 -110 -88 L-96 -72 L-108 -66 L-88 -56 L-94 -46 L-70 -40 C-50 -20 -10 -2 24 -4 Z" fill="#aab2be"/><path d="M-110 -88 L-96 -72 L-108 -66 L-88 -56 L-94 -46 L-70 -40 L-66 -66 Z" fill="#3a3d46"/></g><path d="M-52 2 C-34 -18 14 -20 40 -6 C30 14 -30 18 -52 2 Z" fill="#aab2be"/><path d="M34 -2 C56 2 76 -8 96 -4" fill="none" stroke-width="13"/><path d="M34 -2 C56 2 76 -8 96 -4" fill="none" stroke="#3a3d46" stroke-width="7"/><path d="M104 -8 L142 0 L104 4 Z" fill="#b8a878"/><path d="M92 -2 C90 -16 108 -16 110 -5 C110 5 94 8 92 -2 Z" fill="#3a3d46"/><path d="M95 -11 C99 -17 107 -15 109 -9 Z" fill="#d9382e"/><circle cx="104" cy="-5" r="2.800" fill="#ffd24a" stroke-width="1.200"/>${o.feet || ''}`);
const craneV = (x, y, s = .5) => [[0, 0], [-80, 40], [-80, -40], [-160, 80], [-160, -76], [-240, 116], [-240, -108]].map(([a, b], k) => craneFly(x + a * s * 2, y + b * s, s, k)).join('');
const kingCrown = '<path d="M-10 -12 L-14 -30 L-5 -22 L0 -34 L6 -22 L14 -30 L10 -12 Z" fill="#f3c94a"/>';
// Little People riding goats, with crooked sticks and slings, as on the François Vase
const goatRider = (x, y, s, k = 0) => `<g class="lnb-bounce" style="animation-delay:-${k * .2}s">${goatPic(x, y, s * .86)}${jg(x + 4, y - 48 * s, s, `${elimb('M0 -18 L14 -2 L6 14', 8, ['#d9a17a', '#c98a5a', '#e2a98a'][k % 3])}<path d="M-13 -14 C-16 -44 14 -46 14 -14 Z" fill="${['#c8382e', '#3f7ac0', '#e0a83a'][k % 3]}"/>${elimb('M8 -36 L26 -46 L34 -62', 7, ['#d9a17a', '#c98a5a', '#e2a98a'][k % 3])}<path d="M30 -40 L40 -96 C42 -110 24 -112 22 -100" fill="none" stroke-width="8"/><path d="M30 -40 L40 -96 C42 -110 24 -112 22 -100" fill="none" stroke="#8a5a2b" stroke-width="4"/><circle cx="2" cy="-58" r="14" fill="${['#d9a17a', '#c98a5a', '#e2a98a'][k % 3]}"/><path d="M-13 -60 C-14 -80 18 -80 16 -62 C6 -68 -4 -68 -13 -60 Z" fill="#2a1a10"/><circle cx="8" cy="-60" r="2.200" fill="#2a1a10" stroke="none"/><path d="M-4 -52 C-2 -34 12 -36 15 -52 C10 -48 4 -48 -4 -52 Z" fill="#2a1a10"/><path d="M4 -66 l8 2" stroke-width="2.500"/>`)}</g>`;
const craneNest = (x, y, front) => front ? `<path d="M${x - 110} ${y - 26} C${x - 90} ${y + 20} ${x + 90} ${y + 20} ${x + 110} ${y - 26} C${x + 60} ${y - 10} ${x - 60} ${y - 10} ${x - 110} ${y - 26} Z" fill="#b8935a" stroke="${BEAST_INK}" stroke-width="3"/><path d="M${x - 118} ${y - 20} l50 16 M${x - 80} ${y + 6} l60 -14 M${x - 30} ${y + 8} l60 -16 M${x + 20} ${y + 6} l70 -20 M${x + 60} ${y - 2} l62 -26 M${x - 60} ${y - 14} l40 18" stroke="#7a5a2e" stroke-width="4" stroke-linecap="round"/>` : `<ellipse cx="${x}" cy="${y - 28}" rx="108" ry="18" fill="#8a6a3a" stroke="${BEAST_INK}" stroke-width="3"/>`;
const craneChick = (x, y, s, k = 0, open = true) => `<g class="lnb-stomp ${k % 2 ? 'late' : ''}">${jg(x, y, s, `<path d="M-20 0 C-28 -30 -10 -40 2 -38 C20 -36 26 -18 20 0 Z" fill="#d9a860"/><path d="M-6 -34 C-8 -60 22 -62 24 -44 C24 -30 -2 -26 -6 -34 Z" fill="#e8bc74"/>${open ? '<path d="M20 -52 L46 -62 L24 -44 Z M22 -44 L44 -34 L18 -38 Z" fill="#d9705a"/>' : '<path d="M22 -48 L42 -44 L22 -40 Z" fill="#d9705a"/>'}<circle cx="10" cy="-48" r="4" fill="#2a1a10" stroke="none"/><path d="M0 -58 l-4 -9 M6 -60 l0 -9 M12 -60 l5 -7" stroke-width="2.500"/>`)}</g>`;
const ploughPic = (x) => jg(x, GROUND, 1, '<path d="M-60 -8 L-10 -34 L120 -66 M-60 -8 L-96 -70 M-60 -8 L-30 6" stroke-width="12"/><path d="M-60 -8 L-10 -34 L120 -66 M-60 -8 L-96 -70" stroke="#a87b4a" stroke-width="6"/><path d="M-66 -10 L-34 8 L-52 10 Z" fill="#8a929e"/>');
const furrows = (x0, x1) => `<path d="M${x0} ${GROUND + 2} H${x1} V330 H${x0} Z" fill="#8a6238"/>${[12, 28, 46].map(d => `<path d="M${x0} ${GROUND + d} H${x1}" stroke="#5e3f22" stroke-width="5" stroke-dasharray="26 8"/>`).join('')}${Array.from({ length: Math.floor((x1 - x0) / 46) }, (_, k) => `<path d="M${x0 + 20 + k * 46} ${GROUND + 6 + (k % 3) * 16} q4 -6 8 0 q-4 5 -8 0" fill="#f3d98a" stroke="${BEAST_INK}" stroke-width="1.500"/>`).join('')}`;
const seedBag = '<path d="M-16 -12 C-24 10 -16 26 4 26 C24 26 28 8 20 -12 Z" fill="#e0cfa0"/><path d="M-16 -12 C-6 -4 12 -4 20 -12 C12 -20 -8 -20 -16 -12 Z" fill="#f3d98a"/>';
const bogeyHat = '<path d="M-40 -186 C-20 -196 20 -196 40 -186 C20 -176 -20 -176 -40 -186 Z M-22 -190 L0 -232 L24 -190 Z" fill="#d9b45a"/><path d="M-20 -194 H22" stroke="#b8322a" stroke-width="6"/>';
// high in the air: sky, clouds and a tiny farm far below, drawn over the ground
const highSky = (o = {}) => `<rect x="-20" y="-20" width="1040" height="340" fill="${o.sky || '#8fd0f2'}"/>${o.sky ? '' : `<path d="M-20 262 C200 238 420 252 640 244 C800 238 940 250 1020 244 V320 H-20 Z" fill="#a8c87a" stroke="#7f9a55" stroke-width="3"/><path d="M120 270 l70 -10 l20 24 l-76 10 Z M250 262 l70 -6 l14 22 l-70 8 Z M700 264 l80 -8 l18 26 l-84 8 Z" fill="#c9b06a" stroke="#8a7a3a" stroke-width="2"/>${farmhouse(520, 286, .2)}${farmhouse(840, 274, .16)}`}${jcloud(60, 170, 1.1)}${jcloud(700, 186, 1.3)}${jcloud(420, 30, .8)}`;
const carried = (mood = 'scared', extra = '', y = 214) => `<g class="lnb-fly">${craneFly(330, y - 150, .92, 0)}${craneFly(470, y - 164, .8, 2)}${calf(370, y, .92, { pose: 'up', mood, cls: 'calf-run' })}<path d="M348 ${y - 98} L306 ${y - 140} M392 ${y - 112} L416 ${y - 150}" stroke="${BEAST_INK}" stroke-width="4"/>${extra}</g>`;
lnbLabor('cranes', {
  intro: 'It’s time to plant the wheat! Uncle pulls the plough, and Little Note Beast scatters the seed. But high up in the sky, somebody hungry is watching.',
  title: 'War with the Cranes', aria: 'Little Note Beast sowing seed and being carried off by a flock of cranes into their war with the Little People',
  sight: 'I can hear dancing!', done: 'Little Note Beast made peace with the cranes!', sky: ['#7cc4ee', '#f8f0cc'],
  stages: [
    [0, 'sow', () => `<g transform="translate(-20 0)">${uncleRight(330, GROUND, .74, { mood: 'kind' })}${ploughPic(170)}</g>${calf(540, GROUND, .92, { pose: 'reach', hold: seedBag })}`],
    [590, 'look', () => duo({ mood: 'oh', hold: seedBag, pose: 'reach' })],
    [950, 'shoo', () => duo({ pose: 'up', mood: 'oh', cls: 'calf-run' })],
    [1130, 'hat', () => `${uncleRight(165, GROUND, .74, { mood: 'kind' })}<g class="lnb-wobble">${calf(350, GROUND, .92, { pose: 'up', mood: 'oh', hat: bogeyHat })}</g>${crane(540, GROUND, [-1.05, 1.05], { mean: true })}`],
    [1310, 'up', () => `${uncleRight(110, GROUND, .74, { mood: 'fierce' })}${carried('scared', '', 206)}`],
    [1500, 'high', () => `${highSky()}${carried('oh')}${craneV(860, 80, .34)}<g transform="translate(486 296) scale(.17) translate(-165 ${-GROUND})">${uncleRight(165, GROUND, .74, { mood: 'fierce' })}</g>`],
    [1860, 'storm', () => `${highSky({ sky: '#4a5468' })}<path d="M620 -20 L560 90 H610 L540 220 L690 70 H636 L700 -20 Z" fill="#ffe24a" stroke="${BEAST_INK}" stroke-width="3"/><g class="lnb-rattle">${carried('scared', `<path d="M330 ${214 - 96} l-22 -14 M326 ${214 - 74} l-26 -2 M352 ${214 - 122} l-14 -22 M330 ${214 - 54} l-24 8 M410 ${214 - 50} l22 10" stroke="#673f26" stroke-width="6" stroke-linecap="round"/>`)}</g>${POW(800, 70, 'KRAKA-BOOM!', '#ffe24a')}`],
    [2040, 'war', () => `${carried('oh', '', 150)}`],
    [2410, 'fall', () => `${highSky()}<g class="lnb-rattle"><g transform="rotate(160 380 150)">${calf(380, 210, .96, { pose: 'up', mood: 'scared', cls: 'calf-run' })}</g></g><path d="M330 20 v-50 M380 10 v-60 M430 24 v-50" stroke="#fff" stroke-width="7" stroke-linecap="round"/>${looseFeather(520, 90, 20, 0)}${looseFeather(250, 70, -30, 1)}`],
    [2590, 'nest', () => `${craneNest(420, GROUND - 6)}${calf(380, GROUND - 28, .92, { pose: 'cover', mood: 'oh' })}${craneChick(486, GROUND - 28, 1.1, 0)}${craneChick(318, GROUND - 26, .95, 1)}${craneChick(540, GROUND - 24, .9, 1)}${craneNest(420, GROUND - 6, true)}${uncleRight(110, GROUND, .74, { mood: 'fierce' })}`],
    [2780, 'aha', () => `${craneNest(420, GROUND - 6)}${calf(370, GROUND - 28, .92, { pose: 'reach', hold: seedBag })}${craneChick(486, GROUND - 28, 1.1, 0)}${craneChick(318, GROUND - 26, .95, 1, false)}${craneChick(540, GROUND - 24, .9, 1)}${craneNest(420, GROUND - 6, true)}${uncleRight(110, GROUND, .74, { mood: 'kind' })}`],
    [2970, 'deal', () => duo({ pose: 'reach' })]],
  home: () => `${uncleRight(120, GROUND, .74, { mood: 'kind' })}<g class="lnb-stomp">${calf(310, GROUND, .92, { pose: 'up' })}</g>`,
  beats: [
    [400, 'cn1', 'Dig, dig, dig. Scatter, scatter, scatter. Grow, little seeds!', () => hooves(.1, 3)],
    [590, 'cn2', 'Krroo… krroo… krrooo… What’s that sound, way up high?', () => [0, .4, .8].forEach(t => { eTone(560, .1 + t, .12, .13, 'sawtooth'); eTone(700, .22 + t, .16, .13, 'sawtooth'); })],
    [770, 'cn3', 'CRANES! A whole army of them! And they want LUNCH!', () => [0, .2, .4, .6, .8].forEach((t, k) => eTone(620 + (k % 2) * 160, .05 + t, .16, .15, 'sawtooth'))],
    [950, 'cn4', 'SHOO! SHOO! That’s OUR seed! …They think he’s dancing.', () => { whoosh(.05); whoosh(.4); }],
    [1130, 'cn5', 'Time for the SCARY HAT. Boo! …That one wants to eat it.', () => { boing(.1); eTone(700, .6, .3, .16, 'sawtooth'); }],
    [1310, 'cn6', 'They’ve got the hat. And HIM! UP, UP, UP! UNCLE! HEEELP!', () => { whoosh(.05); whoosh(.4); whoosh(.8); }],
    [1500, 'cn7', 'The farm is tiny. Uncle is a dot. DON’T LOOK DOWN.', () => windSound(.05, .5)],
    [1680, 'cn8', '“GIVE! HIM! BACK!” yells the dot.', () => grunt('sad', .1)],
    [1860, 'cn9', 'Into a thundercloud! KRAKA-BOOM! All his fur stands on end!', () => boomSound(.05, 1.8, 1)],
    [2040, 'cn10', 'Down below… who are THEY? The Little People! It’s a WAR!', () => trumpet([[60, .15], [60, .15], [67, .5]], .1)],
    [2230, 'cn11', '“CHAAARGE!” They ride GOATS! SPLAT! An egg hits the crane king!', () => { hooves(.05, 10); bleat(.3); pop(1); }],
    [2410, 'cn12', '“SQUAWK!” The cranes let GO. He’s falling! AAAAAAAAAH!', () => fallWhistle(.05)],
    [2590, 'cn13', 'POOMF! A big soft nest! “Cheep! MUMMY!” Oh dear. They mean him.', () => { boomSound(.05, .4, .5); [.5, .65, .8, 1].forEach(t => eTone(1500, t, .08, .13, 'sine')); }],
    [2780, 'cn14', 'So THAT’S why the cranes want seed. The babies are HUNGRY!', () => [0, .15, .3, .5].forEach(t => eTone(1500, .1 + t, .08, .13, 'sine'))],
    [2970, 'cn15', 'It’s a deal! One row for the cranes, and all the rest for us.', () => chord([60, 64, 67, 72], .1)],
    [3130, 'cn16', 'And do you know what cranes do when they’re happy?', () => eTone(700, .1, .3, .14, 'sawtooth')]],
  far: () => hillsFar('#a8c080', '#86a05c'),
  world: () => `${groundSvg(0, '#b8c47a', '#8f9a50')}${furrows(-60, 1900)}${jcloud(300, 30)}${jcloud(1200, 20, .9)}${farmhouse(60, GROUND + 2, .95)}${olive(-60, GROUND, 1.1)}
    <g class="cn-sky">${craneV(1120, 90, .5)}</g><g class="cn-flock">${[[1370, 1, 'down'], [1480, .95, ''], [1590, 1.05, 'down'], [1700, .9, 'down'], [1790, 1.05, '']].map(([x, s, h], k) => crane(x, GROUND + 4, k % 2 ? [-s, s] : s, { head: h, mean: true })).join('')}${lnbTag(1590, GROUND + 6, 'The cranes')}</g>
    <path d="M2200 ${GROUND + 2} H2960 V330 H2200 Z" fill="#d8c48a" stroke="none"/><g class="cn-army">${[2380, 2490, 2600, 2710].map((x, k) => goatRider(x, GROUND + (k % 2) * 6, 1.05, k)).join('')}${lnbTag(2540, GROUND + 6, 'The Little People')}</g><g class="cn-king">${crane(2850, GROUND, [-1.08, 1.08], { mean: true, open: true, crown: kingCrown, dance: true })}${lnbTag(2830, GROUND, 'The crane king')}<g class="cn-egg">${POW(2800, 60, 'SPLAT!', '#fff3a0')}</g></g>
    ${oak(3120, GROUND, 1.2)}<g class="cn-deal">${crane(3390, GROUND, [-1.08, 1.08], { crown: kingCrown })}</g>`,
  arrival: () => `${furrows(-20, 1020)}<g class="lnb-stomp">${crane(545, GROUND, .95, { dance: true, open: true })}</g><g class="lnb-stomp late">${crane(700, GROUND, [-.92, .92], { dance: true, crown: kingCrown })}</g>${greekFolk(800, GROUND, { s: 1.6, k: 1, arms: 'up', cls: 'athenian a2' })}<g class="lnb-stomp">${crane(955, GROUND, [-.92, .92], { dance: true, open: true })}</g>${petalsSvg()}${bubbleSvg('Everybody do the crane dance!', 830, 320)}`,
  arrive: () => { if (!hearing()) { panTune(.1); [1.2, 1.6, 2].forEach(t => eTone(700, t, .2, .13, 'sawtooth')); } },
});

/* ---------- the opening pictures ---------- */
Object.assign(COVERS, {
  goblins: lnbCover(['#4a3a7a', '#f0a070'], 'nervous', () => `${hillBand(320, '#6a5a6a', '#4a3e50')}<rect x="-20" y="384" width="1040" height="60" fill="#a8824e" stroke="#7a5a30" stroke-width="3"/>${at(885, 400, 1.6, kilnPic(0, 0, 1))}`, { pose: 'hug', hold: wobblyPot(8, 6, .9) }),
  pancave: lnbCover(['#7cc0ea', '#f6efcf'], 'nervous', () => `${jcloud(80, 20, 1.5)}${hillBand(300, '#a4bc84', '#7f9a5e')}<path d="M640 400 C640 200 740 90 900 80 C980 76 1040 120 1060 200 V420 Z" fill="#8a7a6a" stroke="${BEAST_INK}" stroke-width="4"/><path d="M760 400 C750 260 810 190 890 190 C970 190 1010 270 1004 400 Z" fill="#1a1422" stroke="${BEAST_INK}" stroke-width="4"/>${hillBand(388, '#9cba70', '#7a9654', 1)}`, { pose: 'reach', hold: torchHeld }),
  nightfish: lnbCover(['#0f1a4a', '#3f5a9a'], 'happy', () => `${Array.from({ length: 40 }, (_, k) => `<circle cx="${(k * 181) % 1000}" cy="${8 + (k * 53) % 200}" r="${1.6 + (k % 3) * .8}" fill="#e8e6ff"/>`).join('')}<circle cx="520" cy="66" r="38" fill="#fbf3cf"/>${seaBand(270, '#2f4f8a', '#8fb0e0')}<path d="M-20 392 H1020 V460 H-20 Z" fill="#b8a06a" stroke="${BEAST_INK}" stroke-width="3"/>${at(955, 398, 1.7, torch(0, 0))}`, { pose: 'reach', hold: `<path d="M-10 14 L52 -66" stroke-width="7"/><path d="M-10 14 L52 -66" stroke="#a87b4a" stroke-width="3.500"/><path d="M52 -66 Q66 -30 60 6" fill="none" stroke="#f3ecd9" stroke-width="2.500"/>` }),
  cranes: lnbCover(['#7cc4ee', '#f8f0cc'], 'happy', () => `${jcloud(80, 40, 1.5)}${at(880, 84, .62, craneV(0, 0, .6))}${hillBand(320, '#a8c080', '#86a05c')}<rect x="-20" y="386" width="1040" height="60" fill="#8a6238" stroke="#5e3f22" stroke-width="3"/>`, { pose: 'reach', hold: seedBag }),
});
