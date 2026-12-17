/* Three Labors from Greek and Roman history (Katie, 2026-12-08): Hannibal's elephants crossing the Alps, a race at the Olympic Games,
   and the run from Marathon to Athens with Pheidippides (who is never shown hurt: he arrives and cheers). Same rules as the others:
   whole bodies, true sizes (Note Beast is man-sized, an elephant much bigger), everybody named, and the ending hidden until he's there. */

// a ground that follows any shape: fn(x) gives the ground's height in the world
function groundAt(fn, fill, edge, from = -300, to = WORLD_W + 300) {
  const pts = [];
  for (let x = from; x <= to; x += 25) pts.push(`${x} ${fn(x).toFixed(1)}`);
  return `<path d="M${pts.join(' L')} L${to} 900 L${from} 900 Z" fill="${fill}" stroke="${edge}" stroke-width="3"/>`;
}
const ease01 = t => (1 - Math.cos(Math.PI * Math.max(0, Math.min(1, t)))) / 2;
// someone facing us, about Note Beast's height (worker in endings2.js), with a raised knee for running
const RUN_LEGS = ['M-9 -62 L-14 -34 L-12 -6', 'M9 -62 L26 -54 L24 -26'];
const runFeet = skin => `${sandals(-13, skin)}<g transform="translate(11 -24)">${sandals(13, skin)}</g>`;
const RUN_ARMS = ['M-18 -126 L-36 -104 L-24 -84', 'M18 -126 L36 -148 L46 -126'];
// a bronze helmet with cheek guards and a red crest, leaving the face open
const hopliteHelm = (crest = '#b8322a') => `<path d="M-21 -158 C-25 -200 25 -200 21 -158 L21 -146 L14 -148 L13 -172 H-13 L-14 -148 L-21 -146 Z" fill="#c9a14a"/><path d="M-13 -172 H13" stroke="#8a6a1a" stroke-width="2"/><path d="M-2 -196 C-6 -222 22 -232 40 -214 C30 -212 22 -204 18 -194 Z" fill="${crest}"/>`;
const hoplon = (sign = 'owl') => `<g transform="translate(-6 6)"><circle r="36" fill="#c9a14a"/><circle r="29" fill="${sign === 'owl' ? '#3f5f9f' : '#b8322a'}"/>${sign === 'owl' ? '<g transform="scale(.9)"><ellipse cx="0" cy="2" rx="11" ry="14" fill="#f3e2b0"/><circle cx="-5" cy="-4" r="4.500" fill="#fff"/><circle cx="5" cy="-4" r="4.500" fill="#fff"/><circle cx="-5" cy="-4" r="2" fill="#2a1a10"/><circle cx="5" cy="-4" r="2" fill="#2a1a10"/><path d="M-2 1 L2 1 L0 5 Z" fill="#e0a83a"/><path d="M-11 -10 L-8 -16 L-4 -11 M11 -10 L8 -16 L4 -11" fill="#f3e2b0"/></g>' : ''}</g>`;
const spearUp = '<path d="M0 70 V-110" stroke-width="7"/><path d="M0 70 V-110" stroke="#a87b4a" stroke-width="3.500"/><path d="M-6 -108 L0 -132 L6 -108 Z" fill="#dfe4ea"/>';
const hoplite = (x, y, s, o = {}) => worker(x, y, s, { tunic: o.tunic || '#c8322a', trim: '#f3c94a', belt: '#7a4a26', hair: o.hair || '#3b2a1d', beard: o.hair || '#3b2a1d', hat: hopliteHelm(o.crest), arms: o.arms || ['M-18 -126 L-36 -110 L-30 -90', 'M18 -126 L36 -146 L40 -178'], hold: o.hold || [hoplon(o.sign), spearUp], cls: o.cls });

/* ========== Hannibal crosses the Alps ========== */
// bury the bottom of a rock in the mountainside: earth (or snow) drawn over its base, following the slope, so nothing floats
const hanSink = (x, w, snow) => { const pts = []; for (let a = x - w; a <= x + w; a += 6) pts.push(`${a} ${hanPath(a).toFixed(1)}`);
  return `<path d="M${pts.join(' L')} L${x + w} ${hanPath(x + w) + 60} L${x - w} ${hanPath(x - w) + 60} Z" fill="${snow ? '#eef2f8' : '#c9b98a'}"/><path d="M${pts.join(' L')}" fill="none" stroke="${snow ? '#aab8cc' : '#8c7a55'}" stroke-width="3"/>`; };

const HAN_RIVER = [840, 1300], HAN_TOP = 2950, HAN_EDGE = 3650;
const hanPath = x => x < 1500 ? 252 : x < HAN_TOP ? 252 - 236 * ease01((x - 1500) / (HAN_TOP - 1500)) : x < HAN_EDGE ? 16 : 16 + (x - HAN_EDGE) * 1.4;
// Hannibal of Carthage: a red tunic, a purple cloak, a bronze helmet, a dark beard and a spear
const hannibal = (x, y, s, arms) => worker(x, y, s, { tunic: '#b8322a', trim: '#f3c94a', belt: '#5b3418', skin: '#c98a5a', hair: '#1d1712', beard: '#1d1712', hat: hopliteHelm('#f3ecd9'), back: capeBack('#5b2a6a', 26),
  arms: arms || ['M-18 -126 L-38 -110 L-36 -88', 'M18 -126 L36 -146 L40 -178'], hold: [null, spearUp] });
// Surus, Hannibal's biggest elephant, facing right like Note Beast, with a war blanket on his back
const surus = (x, y, s = 1.32) => `${elephant(x, y, [-s, s])}`;
const raftUnder = `<g stroke="${BEAST_INK}" stroke-width="3" stroke-linejoin="round"><path d="M-40 252 H520 V270 H-40 Z" fill="#a87b4a"/>${Array.from({ length: 14 }, (_, k) => `<path d="M${-30 + k * 40} 252 V270" stroke="#7a5232" stroke-width="2.500"/>`).join('')}<path d="M-34 252 C40 244 200 246 300 248 C380 246 460 244 514 252 Z" fill="#8a6a44"/><path d="M-10 250 q10 -4 20 0 M120 249 q10 -4 20 0 M330 249 q10 -4 20 0" fill="none" stroke="#6f8f45" stroke-width="3"/></g>`;
const hanWater = (x0, x1) => `<g stroke="${BEAST_INK}" stroke-width="3"><path d="M${x0} 246 H${x1} V900 H${x0} Z" fill="#4f8fc4"/>${Array.from({ length: Math.floor((x1 - x0) / 60) }, (_, k) => `<path d="M${x0 + 20 + k * 60} ${262 + (k % 3) * 12} q12 -7 24 0" fill="none" stroke="#cfe6f5" stroke-width="3" stroke-linecap="round"/>`).join('')}</g>`;
// the plain of Italy far below the last pass: fields, a river, a little town
const italyPlain = () => `<g transform="translate(0 -96)" stroke="${BEAST_INK}" stroke-width="2.500" stroke-linejoin="round"><path d="M3520 30 C3700 60 3900 54 4400 64 V900 H3520 Z" fill="#b8d48a"/>${[[3720, 70, '#d9d48a'], [3860, 84, '#a8c870'], [3990, 72, '#e0c878'], [4120, 90, '#9cc070'], [3780, 110, '#c8d890'], [3960, 120, '#e8d890']].map(([x, y, c]) => `<path d="M${x} ${y} L${x + 110} ${y - 6} L${x + 120} ${y + 22} L${x + 6} ${y + 28} Z" fill="${c}" stroke-width="1.500"/>`).join('')}<path d="M3700 140 C3800 120 3900 150 4000 130 C4100 112 4200 132 4400 120" fill="none" stroke="#4f8fc4" stroke-width="9"/>${[4060, 4080, 4100].map((x, k) => `<path d="M${x} 104 v-12 h14 v12 Z M${x - 2} 92 l9 -8 l9 8 Z" fill="${k % 2 ? '#e0a08a' : '#f3e0b8'}" stroke-width="1.500"/>`).join('')}${cypress(3760, 104, 30)}${cypress(4150, 116, 34)}</g>`;
const tent = (x, y, c = '#e8d8b0') => jg(x, y, 1, `<path d="M-50 0 L0 -60 L50 0 Z" fill="${c}"/><path d="M0 -60 L-10 0 H10 Z" fill="#5b3418"/><path d="M0 -60 V-76" stroke-width="3"/><path d="M0 -76 L18 -70 L0 -64" fill="#b8322a"/>`);

JOURNEYS.hannibal = {
  intro: 'Hannibal of Carthage wants to march his army all the way to Italy, with his war elephants! Note Beast goes too. First a wide river… then the snowy Alps!',
  title: 'Note Beast Crosses the Alps', aria: 'Note Beast walking with Hannibal and Surus the elephant across the river Rhône and over the snowy Alps to Italy',
  sky: ['#7fb6e0', '#eef4f8'], sight: 'Italy is in sight!', done: 'Note Beast crossed the Alps with Hannibal!', mood: 'nervous', pace: lingerAtEnd(.84, .9),
  pathAt: hanPath, walkerAt: () => true,
  travelerKey: p => { const x = travelerX(p); return p >= 1 ? 'look' : x > HAN_RIVER[0] + 30 && x < HAN_RIVER[1] - 40 ? 'raft' : x > 2050 ? 'snow' : 'walk'; },
  traveler: p => { const k = JOURNEYS.hannibal.travelerKey(p);
    return `${k === 'raft' ? raftUnder : ''}<g class="${k === 'raft' ? 'raft-bob' : ''}">${surus(96, 252)}${tag(96, 294, 'Surus the elephant')}${walkerSvg('', k === 'look' ? { pose: 'up' } : {})}${hannibal(470, 252, .86, k === 'look' ? ['M-18 -126 L-38 -110 L-36 -88', 'M18 -126 L46 -136 L74 -150'] : undefined)}${tag(470, 294, 'Hannibal')}</g>`; },
  beats: [[460, 'ha1', 'Hannibal sets off from Spain with 37 war elephants!', () => trumpet([[55, .3], [60, .3], [64, .8]])], [HAN_RIVER[0] - 60, 'ha2', 'The wide river Rhône! How can elephants get across?'],
    [HAN_RIVER[0] + 40, 'ha3', 'On big rafts covered with earth, so the elephants think it’s dry land!', () => splash(.1)],
    [1560, 'ha4', 'Now up into the Alps. Brrr, it’s getting cold!'], [1750, 'ha5', 'An ibex, a wild mountain goat, watches them climb.'],
    [2250, 'ha6', 'Oh no! A huge rock blocks the path!'], [2420, 'hit1', 'They heat it with fire and pour on vinegar… CRACK!', () => noiseBurst(audioReady().currentTime + .2, .5, 900, 100, .9, .7, 'lowpass')],
    [2700, 'ha8', 'A snowstorm near the top! Keep going!'], [HAN_TOP + 60, 'ha9', 'The top of the Alps! Is that Italy down there?']],
  back: () => `<circle cx="860" cy="60" r="28" fill="#fff6c4" stroke="#e8d88a" stroke-width="3"/>`,
  far: () => `<path d="M-200 300 L40 120 L120 170 L250 40 L330 100 L420 30 L560 180 L660 90 L760 140 L900 20 L1040 150 L1160 60 L1300 170 L1440 70 L1600 160 L1900 120 V600 H-200 Z" fill="#b9c4dc" stroke="#95a2be" stroke-width="3"/><path d="M214 72 L250 40 L286 74 L262 84 L244 74 Z M392 56 L420 30 L452 60 L430 70 Z M630 116 L660 90 L692 118 L668 126 Z M868 48 L900 20 L934 50 L910 60 Z M1130 86 L1160 60 L1192 90 L1168 98 Z M1410 96 L1440 70 L1472 100 L1448 108 Z" fill="#fff" stroke="#95a2be" stroke-width="2"/>`,
  world: () => { const at = (x, dy = 0) => hanPath(x) + dy, t = (x, s, dy = 26) => tag(x, at(x, dy), s);
    const snowy = x => x > 2000;
    return `${jcloud(300, 30)}${jcloud(1200, 20, .9)}${jcloud(2200, at(2200, -230), .8)}${italyPlain()}
      ${groundAt(hanPath, '#c9b98a', '#8c7a55')}${groundAt(x => Math.max(hanPath(x), x < 2000 ? 900 : hanPath(x)), '#eef2f8', '#aab8cc', 1980, HAN_EDGE + 400)}
      ${palm(60, at(60), 150, 1)}${palm(200, at(200), 130, .9)}${tent(300, at(300))}${tent(420, at(420), '#f3e2c0')}${elephant(660, at(660), [-1.1, 1.1])}${elephant(800, at(800), [-1, 1])}${t(730, 'Hannibal’s army camp in Spain', -148)}
      ${hanWater(...HAN_RIVER)}${t((HAN_RIVER[0] + HAN_RIVER[1]) / 2, 'The river Rhône', 70)}${olive(1380, at(1380), 1.1)}
      ${[1560, 1660, 1780, 1900, 2010].map((x, k) => pine(x, at(x), 120 - k * 6)).join('')}${rock(1720, at(1720, 14), 1.6)}${hanSink(1720, 56)}
      ${goatPic(2100, at(2100, -60), 1.1)}${t(2100, 'An ibex', -32)}<path d="M2020 ${at(2020, 4)} L2040 ${at(2040, -26)} L2130 ${at(2130, -64)} L2180 ${at(2180, -60)} L2200 ${at(2200, 4)} Z" fill="#a39a8a" stroke="${BEAST_INK}" stroke-width="3"/>
      ${[2120, 2300, 2560, 2800, 3060, 3300, 3540].map(x => snowPatch(x, at(x, 4), 40)).join('')}${rock(2270, at(2270, 14), 1.4, '#9a9488')}${hanSink(2270, 50, true)}${pine(2820, at(2820), 90)}${rock(3200, at(3200, 12), 1.8, '#9a9488')}${hanSink(3200, 62, true)}
      ${foe(1, `${bigRock(2650, at(2650, -40), 70)}${hanSink(2650, 84, true)}`, `${halfRocks(2650, at(2650, 10))}${hanSink(2650, 130, true)}${fireAt(2620, at(2620), .5)}`, POW(2650, at(2650, -180), 'CRACK!'))}
      ${eagleBig(3000, at(3000, -150), .5)}<g transform="translate(3420 ${at(3420)})" stroke="${BEAST_INK}" stroke-width="2.500">${[[-24, 0], [0, 0], [24, 0], [-12, -20], [12, -20], [0, -40]].map(([a, b]) => `<ellipse cx="${a}" cy="${b - 10}" rx="14" ry="10" fill="#a39a8a"/>`).join('')}</g>${t(3420, 'A pile of stones at the pass')}
      ${tag(3900, -70, 'Italy')}`; },
  front: () => `<g class="han-snow">${snowFall}</g>`,
  arrival: () => `${bubbleSvg('Look! Italy!', 700, 200)}`,
  arrive: () => { if (!hearing()) { trumpet([[60, .2], [64, .2], [67, .2], [72, .8]], .2); } },
  step: () => { const x = travelerX(walkProgress()); return x > HAN_RIVER[0] && x < HAN_RIVER[1] ? splash(.35) : footsteps(); },
};

/* ========== The Olympic Games ========== */
// an athlete in a short tunic; o.arms and o.hold as for worker
const athlete = (x, y, s, o = {}) => worker(x, y, s, { tunic: o.tunic || '#f3ecd9', trim: o.trim || '#b8322a', hair: o.hair || '#3b2a1d', beard: o.beard, skin: o.skin || '#d9a17a', arms: o.arms, hold: o.hold, legs: o.legs, feet: o.feet, cls: o.cls });
const discus = '<ellipse rx="13" ry="12" fill="#c9883a"/><ellipse rx="6" ry="5" fill="#e0a85a"/>';
const javelin = '<path d="M-60 40 L60 -50" stroke-width="5"/><path d="M-60 40 L60 -50" stroke="#c9a14a" stroke-width="2"/>';
const goldSickle = '<path d="M0 0 V-20" stroke-width="5"/><path d="M0 -20 C-4 -40 14 -52 30 -44 C16 -44 6 -34 6 -20 Z" fill="#f3c94a"/>';
const kotinos = `<g stroke="#3f6a2f" stroke-width="2" fill="#6f9f4a">${[-70, -40, -10, 20, 50].map((a, k) => `<path transform="rotate(${a})" d="M0 -22 C6 -28 6 -36 0 -42 C-6 -36 -6 -28 0 -22 Z"/>`).join('')}${[-70, -40, -10, 20, 50].map(a => `<path transform="scale(-1 1) rotate(${a})" d="M0 -22 C6 -28 6 -36 0 -42 C-6 -36 -6 -28 0 -22 Z"/>`).join('')}</g>`;
const palmBranch = '<path d="M0 40 C4 0 8 -40 4 -80" fill="none" stroke="#4f8a3a" stroke-width="4"/>' + Array.from({ length: 7 }, (_, k) => `<path d="M${4 + k * .4} ${-74 + k * 16} l-22 10 M${4 + k * .4} ${-74 + k * 16} l20 10" stroke="#4f8a3a" stroke-width="4"/>`).join('');
const judgeOly = (x, y, s, arms, hold) => worker(x, y, s, { tunic: '#7a2a8a', trim: '#f3c94a', belt: '#f3c94a', hair: '#d9d5c8', beard: '#d9d5c8', back: capeBack('#5a1a6a', 10), arms, hold });
const stadiumBank = (x0, x1) => `<path d="M${x0} 252 L${x0 + 60} 150 H${x1 - 60} L${x1} 252 Z" fill="#a8c47a" stroke="${BEAST_INK}" stroke-width="3"/>${Array.from({ length: Math.floor((x1 - x0 - 120) / 46) }, (_, k) => person(x0 + 84 + k * 46 + (k % 2) * 6, 196 - (k % 3) * 16, { s: .55, robe: ['#cfe6f5', '#f3d98a', '#f3c0c8', '#d6ecc0', '#e0d0f0', '#fff'][k % 6], hair: ['#3b2a1d', '#1d1712', '#8a5a2b', '#d9d5c8'][k % 4], arms: k % 3 ? 'up' : 'side', cls: `fan f${k % 3}` })).join('')}`;
const runnerFig = (x, s, tunic, hair, y = 252) => athlete(x, y, s, { tunic, hair, arms: RUN_ARMS, legs: RUN_LEGS, feet: runFeet('#d9a17a') });
const OLY_START = 2380;

JOURNEYS.olympia = {
  intro: 'Note Beast has come to Olympia for the Olympic Games! Athletes from all over Greece are here. Can Note Beast win the big race?',
  title: 'Note Beast at the Olympic Games', aria: 'Note Beast walking through Olympia past athletes and the Temple of Zeus, then racing in the stadium',
  sky: ['#7cc4f2', '#fdf2d6'], sight: 'The finish line!', done: 'Note Beast won the race at the Olympic Games!', rise: 0, mood: 'happy', pace: lingerAtEnd(.84, .9),
  walkerAt: () => true,
  travelerKey: p => { const x = travelerX(p); return p >= 1 ? 'won' : x < OLY_START ? 'walk' : x < OLY_START + 120 ? 'ready' : 'race'; },
  traveler: p => { const k = JOURNEYS.olympia.travelerKey(p);
    if (k === 'walk') return walkerSvg();
    if (k === 'won') return walkerSvg('', { pose: 'up' });
    const behind = k === 'ready' ? 0 : 1;
    return `${runnerFig(100 - behind * 10, .84, '#f3d98a', '#8a5a2b')}${tag(100 - behind * 10, 294, 'Astylos of Croton')}${runnerFig(222 - behind * 10, .84, '#cfe6f5', '#1d1712')}${tag(232 - behind * 10, 278, 'Leonidas of Rhodes')}${walkerSvg()}${k === 'race' ? '<g class="speed" stroke="#fff" stroke-width="5" stroke-linecap="round"><path d="M250 120 h-50 M240 150 h-70 M250 180 h-50"/></g>' : ''}`; },
  beats: [[350, 'ol1', 'Athletes from all over Greece train here at Olympia!'], [420, 'ol2', 'Wrestlers! Who will win?', () => grunt('happy', .2)], [640, 'ol3', 'A discus thrower… ready…'],
    [740, 'hit1', 'WHOOSH! What a throw!', () => whoosh(.1)], [1120, 'ol5', 'The great Temple of Zeus!'], [1300, 'ol6', 'Inside sits a giant statue of Zeus, made of gold and ivory!'],
    [1780, 'ol7', 'The winners’ wreaths are cut from this olive tree, with a golden knife!'], [OLY_START - 140, 'ol8', 'Into the stadium! On your marks…'],
    [OLY_START + 120, 'ol9', 'GO!', () => trumpet([[67, .15], [72, .5]])], [2900, 'ol10', 'Faster, Note Beast, faster!', () => { const a = audioReady(); if (a) noiseBurst(a.currentTime, 2, 700, 1500, .25, .5); }],
    [3100, 'ol11', 'Note Beast is in the lead!']],
  back: () => `<circle cx="160" cy="60" r="30" fill="#f7d14a" stroke="#e0a82a" stroke-width="3"/>`,
  far: () => `<path d="M-200 220 C0 150 200 170 360 190 C520 140 700 150 860 180 C1000 140 1200 160 1400 190 L1900 200 V600 H-200 Z" fill="#a9c48a" stroke="#86a066" stroke-width="3"/>${[100, 420, 760, 1100, 1400].map(x => cypress(x, 196, 60)).join('')}`,
  world: () => { const at = (x, dy = 0) => GROUND + dy, t = (x, s, dy = 26) => tag(x, at(x, dy), s);
    return `${jcloud(500, 30)}${jcloud(1500, 20, .9)}${jcloud(2600, 30)}${jcloud(3500, 20, .8)}${groundSvg(0, '#e0cf9a', '#b8a070')}
      <g transform="translate(300 252)">${doric(0, 0, 1.1)}</g>${t(300, 'The gymnasium')}
      ${athlete(574, 252, .84, { tunic: '#f3d98a', arms: ['M-18 -126 L4 -120 L30 -112', 'M18 -126 L36 -110 L38 -92'] })}${athlete(622, 252, .84, { tunic: '#cfe6f5', hair: '#8a5a2b', arms: ['M-18 -126 L-40 -112 L-36 -94', 'M18 -126 L-2 -120 L-28 -112'] })}${t(596, 'Wrestlers')}
      ${foe(1, athlete(820, 252, .84, { tunic: '#e0d0f0', hair: '#1d1712', arms: ['M-18 -126 L-36 -146 L-46 -170', 'M18 -126 L36 -104 L30 -84'], hold: [discus, null] }), `${athlete(820, 252, .84, { tunic: '#e0d0f0', hair: '#1d1712', arms: ['M-18 -126 L-40 -140 L-48 -160', 'M18 -126 L46 -136 L74 -146'] })}<g transform="translate(1010 80)">${discus}</g>`, POW(1000, 90, 'WHOOSH!', '#cfe6f5'))}${t(820, 'A discus thrower')}
      ${athlete(1000, 252, .84, { tunic: '#d6ecc0', hair: '#5b2a14', arms: ['M-18 -126 L-36 -110 L-30 -90', 'M18 -126 L36 -146 L40 -166'], hold: [null, javelin] })}${t(1000, 'A javelin thrower')}
      ${zeusTemple(1330, 252)}${t(1330, 'The Temple of Zeus')}${templePic(1700, 252, 1)}${t(1700, 'The Temple of Hera')}
      ${olive(1980, 252, 2.2)}${person(2070, 252, { s: .75, robe: '#fff', hair: '#e0a83a', arms: 'offer', hold: goldSickle })}${t(1990, 'The sacred olive tree')}
      <g stroke="${BEAST_INK}" stroke-width="3" stroke-linejoin="round"><path d="M2200 252 V110 H2330 V252 H2300 V170 C2300 140 2230 140 2230 170 V252 Z" fill="#e3cfa0"/>${Array.from({ length: 5 }, (_, k) => `<path d="M2200 ${130 + k * 24} H2330" stroke="#c9b48a" stroke-width="2"/>`).join('')}</g>${t(2265, 'The way into the stadium')}
      ${stadiumBank(2340, 3720)}<path d="M${OLY_START} 252 V262 M${OLY_START} 252 H${OLY_START + 8}" stroke="#fff" stroke-width="6"/><path d="M${OLY_START - 10} 252 H${OLY_START + 10} V258 H${OLY_START - 10} Z" fill="#f3ead2" stroke="${BEAST_INK}" stroke-width="2"/>${t(OLY_START, 'The starting line', 40)}
      <path d="M3250 252 V140 M3270 252 V140" stroke="${BEAST_INK}" stroke-width="7"/><path d="M3250 252 V140 M3270 252 V140" stroke="#f3ead2" stroke-width="3"/><path d="M3250 146 H3270" stroke="#b8322a" stroke-width="6"/>${t(3260, 'The finish line', 40)}`; },
  arrival: () => `${judgeOly(660, 252, .86, ['M-18 -126 L-40 -110 L-36 -90', 'M18 -126 L-6 -160 L-44 -186'], [palmBranch, null])}${judgeOly(780, 252, .86, ['M-18 -126 L-36 -146 L-34 -178', 'M18 -126 L36 -146 L34 -178'])}${tag(720, 280, 'The judges')}
    <g transform="translate(446 82) scale(.8 .42)">${kotinos}</g>${petalsSvg(['#4f8a3a', '#f3c94a', '#fff', '#8fae55'])}${bubbleSvg('Olympic champion!', 760, 230)}`,
  arrive: () => { if (!hearing()) { const a = audioReady(); if (a) noiseBurst(a.currentTime, 2.4, 700, 1500, .3, .5); grunt('happy', 1); } },
  step: () => footsteps(),
};

/* ========== From Marathon to Athens with Pheidippides ========== */
const PH_RUN = 700, PH_WALLS = 2780;
const phPath = x => 252 - 120 * Math.sin(Math.PI * Math.max(0, Math.min(1, (x - 1000) / 1300))) - 26 * Math.sin(Math.PI * Math.max(0, Math.min(1, (x - 2350) / 400)));
const pheidippides = (x, y, s, o = {}) => worker(x, y, s, { tunic: '#f3ecd9', trim: '#3f6fa8', belt: '#7a4a26', hair: '#3b2a1d', beard: '#3b2a1d', hat: '<path d="M-19 -176 C-8 -180 8 -180 19 -176" fill="none" stroke="#3f6fa8" stroke-width="5"/>', arms: o.arms || RUN_ARMS, legs: o.legs || RUN_LEGS, feet: o.feet ?? runFeet('#d9a17a') });
const persianShip = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${-s} ${s})">${trireme(0, 0, 1, { hull: '#5b3418', trim: '#e0812a' })}</g>`;
const athOwl = (x, y, s = 1) => jg(x, y, s, '<path d="M-6 0 V8 M6 0 V8" stroke="#c9a14a" stroke-width="3"/><ellipse cx="0" cy="-14" rx="14" ry="18" fill="#a68a64"/><path d="M-10 -18 C-6 -6 6 -6 10 -18" fill="none" stroke="#7a6444" stroke-width="2"/><circle cx="-6" cy="-24" r="6" fill="#fff"/><circle cx="6" cy="-24" r="6" fill="#fff"/><circle cx="-6" cy="-24" r="3" fill="#2a1a10"/><circle cx="6" cy="-24" r="3" fill="#2a1a10"/><path d="M-2 -20 L2 -20 L0 -15 Z" fill="#e0a83a"/><path d="M-14 -30 L-12 -38 L-6 -32 M14 -30 L12 -38 L6 -32" fill="#a68a64"/>');
const spring = (x, y) => jg(x, y, 1, `<path d="M-50 0 V-60 H50 V0 Z" fill="#d9cdb4"/><path d="M-56 -60 H56 V-70 H-56 Z" fill="#efe4cc"/><path d="M-10 -40 h20 l-4 10 h-12 Z" fill="#c9b48a"/><g class="drip"><path d="M0 -30 V-4" stroke="#6fc0f0" stroke-width="6"/></g><path d="M-60 0 C-40 12 40 12 60 0 Z" fill="#6fc0f0"/>`);

JOURNEYS.marathon = {
  intro: 'The Athenians have just won the battle of Marathon! Pheidippides must run all the way to Athens to tell everyone the good news. Note Beast runs with him!',
  title: 'Note Beast Runs from Marathon', aria: 'Note Beast running with Pheidippides from the beach at Marathon over the hills to Athens',
  sky: ['#79bdea', '#fdeecb'], sight: 'Athens is in sight!', done: 'Note Beast and Pheidippides brought the news to Athens!', mood: 'happy', pace: lingerAtEnd(.84, .9),
  pathAt: phPath, walkerAt: () => true,
  travelerKey: p => { const x = travelerX(p); return p >= 1 ? 'home' : x < PH_RUN ? 'walk' : 'run'; },
  traveler: p => { const k = JOURNEYS.marathon.travelerKey(p);
    if (k === 'walk') return walkerSvg();
    return `${walkerSvg('', k === 'home' ? { pose: 'up' } : {})}${pheidippides(480, 252, .86, k === 'home' ? { arms: ['M-18 -126 L-36 -150 L-34 -182', 'M18 -126 L36 -150 L34 -182'], legs: ['M-9 -62 L-13 -34 L-12 -6', 'M9 -62 L13 -34 L12 -6'], feet: null } : {})}${tag(480, 294, 'Pheidippides')}`; },
  beats: [[440, 'ph1', 'The battle of Marathon is over. Athens has won!', () => { const a = audioReady(); if (a) noiseBurst(a.currentTime, 2, 700, 1500, .25, .5); }],
    [PH_RUN - 40, 'ph2', 'Pheidippides must run to Athens with the news. Run with him, Note Beast!'], [1150, 'ph3', 'Up and over the mountain. Puff, puff!'],
    [1380, 'ph4', 'Who is playing those pipes? It’s Pan, the god of wild places! He cheers them on!', () => panTune(.1)], [1820, 'ph5', 'A cool spring. A quick drink, and on they run!', () => splash(.1)],
    [2240, 'ph6', 'An owl! That’s Athena’s bird. Athens must be close!'], [PH_WALLS - 180, 'ph7', 'The walls of Athens! Nearly there!']],
  back: () => `<circle cx="880" cy="62" r="30" fill="#f7d14a" stroke="#e0a82a" stroke-width="3"/>`,
  far: () => `<path d="M-200 240 C0 180 160 200 300 214 C480 150 640 120 820 170 C980 210 1100 180 1260 196 C1420 170 1600 180 1900 200 V600 H-200 Z" fill="#b6c49a" stroke="#93a174" stroke-width="3"/>`,
  world: () => { const at = (x, dy = 0) => phPath(x) + dy, t = (x, s, dy = 26) => tag(x, at(x, dy), s);
    return `${jcloud(300, 30)}${jcloud(1300, 10, .9)}${jcloud(2300, 20)}${jcloud(3300, 30, .8)}
      <path d="M-300 210 H560 C520 230 500 250 520 900 H-300 Z" fill="#4f8fc4" stroke="${BEAST_INK}" stroke-width="3"/>${glints(-280, 500, 220, 250, '#cfe6f5')}${persianShip(-60, 200, .38)}${persianShip(160, 214, .32)}${tag(60, 160, 'Persian ships sailing away')}
      ${groundAt(phPath, '#d9c79a', '#a8946a')}<path d="M-300 252 H520" stroke="#e8d8a8" stroke-width="10"/>
      ${hoplite(560, 252, .82)}${hoplite(650, 252, .82, { tunic: '#3f6fa8', hair: '#8a5a2b', arms: ['M-18 -126 L-36 -150 L-34 -182', 'M18 -126 L36 -146 L40 -178'] })}${hoplite(750, 252, .82, { crest: '#1d1712', hair: '#5b2a14' })}${t(650, 'Athenian soldiers')}
      ${olive(900, at(900), 1.2)}${olive(1010, at(1010), 1)}${sheep(960, at(960), 1)}
      ${[1100, 1240, 1400, 1700, 1860, 2040].map((x, k) => pine(x, at(x), 110 + (k % 2) * 20)).join('')}${rock(1300, at(1300), 1.6)}${rock(1760, at(1760), 1.3, '#a0978a')}
      ${rock(1640, at(1640, 2), 2.6, '#a99f8f')}<g transform="translate(0 ${at(1640, -62) - EGROUND})">${panSvg(1640, .64)}</g>${t(1640, 'Pan', 30)}
      ${spring(2000, at(2000))}${t(2000, 'A spring')}
      ${olive(2300, at(2300), 1.1)}${olive(2520, at(2520), 1.6)}${athOwl(2530, at(2530, -64), 1.3)}${tag(2530, at(2530, -116), 'An owl')}${olive(2680, at(2680), 1.1)}
      ${cityWall(PH_WALLS, 252, 260, 120)}${tower(PH_WALLS - 30, 252, 50, 160)}${tower(PH_WALLS + 250, 252, 50, 160)}${t(PH_WALLS + 130, 'The walls of Athens', 40)}
      <path d="M3640 252 C3700 170 3760 140 3840 136 H4060 C4140 140 4200 180 4260 252 Z" fill="#cdb88e" stroke="${BEAST_INK}" stroke-width="3"/>${templePic(3950, 138, 1.3)}${tag(3950, 236, 'The Acropolis')}
      <g transform="translate(3300 252)">${doric(0, 0, .9)}</g>`; },
  arrival: () => `${[[700, '#f3d98a', '#3b2a1d', '#3b2a1d'], [780, '#f3c0c8', '#8a5a2b', null], [860, '#cfe6f5', '#d9d5c8', '#d9d5c8'], [940, '#d6ecc0', '#1d1712', null]].map(([x, c, h, b], k) => k % 2 ? lady(x, 252, .82, { gown: `<path d="M-18 -131 C-8 -121 8 -121 18 -131 L15 -98 L32 -8 C12 -1 -12 -1 -32 -8 L-15 -98 Z" fill="${c}"/>`, hairBack: `<path d="M-19 -168 C-30 -140 -24 -120 -28 -106 C-14 -100 14 -100 28 -106 C24 -120 30 -140 19 -168 Z" fill="${h}"/>`, hairFront: hFace({ hair: h }), legs: sandals(-12, '#e8b98c') + sandals(12, '#e8b98c'), arms: ['M-18 -128 L-36 -150 L-34 -182', 'M18 -128 L36 -150 L34 -182'] }) : worker(x, 252, .84, { tunic: c, trim: '#fff', hair: h, beard: b, arms: ['M-18 -126 L-36 -150 L-34 -182', 'M18 -126 L36 -150 L34 -182'] })).join('')}${tag(820, 296, 'The people of Athens')}
    ${petalsSvg()}${bubbleSvg('Nenikēkamen! We have won!', 700, 330)}`,
  arrive: () => { if (!hearing()) { const a = audioReady(); if (a) noiseBurst(a.currentTime + .4, 2.4, 700, 1500, .3, .5); grunt('happy', 1); } },
  step: () => footsteps(),
};

/* ---------- their opening pictures (covers.js) ---------- */
Object.assign(COVERS, {
  hannibal: { sky: ['#8ab8e0', '#eef4fa'], mood: 'nervous', look: 6, prop: 'spear',
    back: () => `<path d="M-20 330 L90 140 L170 210 L300 60 L420 190 L560 80 L700 220 L820 70 L1020 260 V450 H-20 Z" fill="#b9c4dc" stroke="#95a2be" stroke-width="4"/><path d="M262 104 L300 60 L338 106 L312 116 L292 104 Z M528 116 L560 80 L594 118 L570 126 Z M786 110 L820 70 L856 112 L830 120 Z" fill="#fff" stroke="#95a2be" stroke-width="2"/>${hillBand(330, '#eef2f8', '#aab8cc')}${at(840, 398, 1, elephant(0, 0, 1.5))}${tag(840, 422, 'Surus the elephant')}${hannibal(140, 398, 1.2, ['M-18 -126 L-46 -136 L-74 -150', 'M18 -126 L36 -146 L40 -178'])}${tag(140, 422, 'Hannibal')}`,
    front: () => `<g class="han-snow on">${snowFall}</g>` },
  olympia: { sky: ['#7cc4f2', '#fdf2d6'], mood: 'happy', prop: null,
    back: () => `<path d="M-20 330 L40 220 H960 L1020 330 Z" fill="#a8c47a" stroke="${BEAST_INK}" stroke-width="3"/>${Array.from({ length: 18 }, (_, k) => person(60 + k * 52, 290 - (k % 2) * 22, { s: .7, robe: ['#cfe6f5', '#f3d98a', '#f3c0c8', '#d6ecc0', '#e0d0f0', '#fff'][k % 6], hair: ['#3b2a1d', '#1d1712', '#8a5a2b', '#d9d5c8'][k % 4], arms: k % 3 ? 'up' : 'side', cls: `fan f${k % 3}` })).join('')}<path d="M-20 330 H1020 V450 H-20 Z" fill="#e0cf9a" stroke="${BEAST_INK}" stroke-width="3"/>${athlete(130, 400, 1.15, { tunic: '#e0d0f0', hair: '#1d1712', arms: ['M-18 -126 L-36 -146 L-46 -170', 'M18 -126 L36 -104 L30 -84'], hold: [discus, null] })}${tag(130, 422, 'A discus thrower')}${runnerFig(870, 1.15, '#f3d98a', '#8a5a2b', 400)}${tag(870, 422, 'Leonidas of Rhodes')}`,
    front: () => '' },
  marathon: { sky: ['#79bdea', '#fdeecb'], mood: 'happy', prop: null,
    back: () => `<path d="M-20 290 H1020 V450 H-20 Z" fill="#4f8fc4"/>${glints(0, 1000, 300, 330, '#cfe6f5')}${persianShip(560, 296, .34)}${persianShip(760, 300, .3)}<path d="M-20 330 C200 300 500 320 700 316 C820 314 920 300 1020 296 V450 H-20 Z" fill="#d9c79a" stroke="${BEAST_INK}" stroke-width="3"/>${pheidippides(140, 400, 1.15)}${tag(140, 422, 'Pheidippides')}${hoplite(870, 400, 1.1, { arms: ['M-18 -126 L-36 -150 L-34 -182', 'M18 -126 L36 -146 L40 -178'] })}${tag(870, 422, 'An Athenian soldier')}`,
    front: () => '' },
});
