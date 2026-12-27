/* Five Labors of Greek colonization (Katie, 2026-12-17: "based on the idea of Greek colonization of the Mediterranean and Black Sea,
   incorporating ideas like rivalry with the Phoenicians and colorful incidents"). Each one sails from a Greek city to a new one:
   - Massalia (Marseille), from Phocaea: the Phocaeans sailed in fast fifty-oared ships (Herodotus 1.163). Protis came to King Nann of
     the Segobriges on the day his daughter chose a husband by handing one guest a cup, and she chose him (Aristotle in Athenaeus
     13.576; Justin 43.3). Greeks steered by the Great Bear, Phoenicians by the Little Bear (Aratus, Phaenomena 37–44). Phocaea's
     coins carry a seal (phoke), so its ship has a seal on the sail.
   - Cyrene, from Thera: Delphi sent Battus, who stammered, to found a city in Libya; they tried the little island of Platea first,
     then Libyans led them to a spring where "the sky has a hole in it" (Herodotus 4.150–158). A lion frightened him into a great
     clear shout, and his stammer was gone (Pausanias 10.15.7). Silphium, which grew only there, is on Cyrene's coins.
   - Syracuse, from Corinth: Archias founded it on Ortygia (Thucydides 6.3), and the Phoenicians drew back to the west end of Sicily
     as the Greeks came (Thucydides 6.2.6). The Cyclopes work Hephaestus's forge under Etna (Virgil, Aeneid 8.416–422). Arethusa
     ran under the sea from Greece and came up as the spring on Ortygia (Ovid, Metamorphoses 5.572–641; Pausanias 5.7.2); papyrus
     still grows in it, and Syracuse's coins show her with dolphins.
   - Tartessos, from Samos: Kolaios, sailing for Egypt, was blown by an east wind out past the Pillars of Heracles to Tartessos,
     where no Greek had traded, and came home rich in silver (Herodotus 4.152); its old king Arganthonios ruled for eighty years
     and lived to 120 (Herodotus 1.163). Phoenician Gadir, with its temple of Melqart and two bronze pillars (Strabo 3.5.5).
     The Tartessians had so much silver they made jars of it (Strabo 3.2.14); the Rio Tinto runs red from the mines.
   - Cumae, from Chalcis: the oldest Greek city in Italy (Strabo 5.4.4), after the trading post on Pithekoussai, where "Nestor's
     cup" was found, with its writing; Etruscan traders; the steaming Phlegraean (Burning) Fields; Lake Avernus, which no bird
     flies over (Virgil, Aeneid 6.237–242); the Sibyl, who wrote on leaves that the wind scattered (Aeneid 3.441–452).
   Same rules as always: whole bodies, true sizes, everyone named, nobody hurt, and each ending stays hidden until it's reached. */

/* ---------- shared ---------- */
// a sea Labor: walk to the ship, sail, land and walk on. o.sail and o.land are where the sea starts and ends; o.ship(x) dresses the
// ship, o.aboard(x) puts people on deck, o.walker(x) can bring a friend along on land, and the keys tell the engine when to redraw.
function colonyVoyage(o) {
  const S = o.sail, L = o.land, onSea = x => x >= S && x < L;
  return {
    sky: ['#7cc4ee', '#fdeecb'], mood: 'happy', pace: lingerAtEnd(.84, .9),
    walkerAt: p => !onSea(travelerX(p)),
    travelerKey: p => { const x = travelerX(p); return p >= 1 ? 'home' : onSea(x) ? `sail${o.shipKey ? o.shipKey(x) : ''}` : `walk${o.walkKey ? o.walkKey(x) : ''}`; },
    traveler: p => { const x = travelerX(p);
      if (p >= 1) return o.walker ? o.walker(x, true) : walkerSvg('', { pose: 'up' });
      if (!onSea(x)) return o.walker ? o.walker(x) : walkerSvg();
      return deckShip({ ...o.ship(x), aboard: `${o.aboard ? o.aboard(x) : ''}${onDeck(walkerSvg('', { pose: 'reach' }))}` }); },
    // Katie, 2026-12-17: "interesting light and weather effects on sea voyages, to give a sense of grandeur and naturalism". On top
    // of the trade Labors' skies (dawn, dusk, night, storm and rainbow, fog, sand), beams of light fan out from a low sun at dawn,
    // at dusk and after a storm, and the sun lays a glittering path across the water.
    back: () => `${fxBack(o.sun)}${sunRays(o.sun)}`, front: () => `${sunPath(o.sun)}${fxFront()}`, near: () => wavesRun(S - 100, L - 120, 268),
    step: () => onSea(travelerX(walkProgress())) ? splash(.35) : footsteps(),
    ...o.def,
  };
}
const sunRays = (sun = [860, 62]) => `<g class="j9-rays">${Array.from({ length: 9 }, (_, k) => { const q = (k - 4) * 15 + 180, r = 900, w = 3.2; const a = (q - w) / 57.3, b = (q + w) / 57.3; return `<path d="M${sun[0]} ${sun[1]} L${(sun[0] + Math.sin(a) * r).toFixed(0)} ${(sun[1] - Math.cos(a) * r).toFixed(0)} L${(sun[0] + Math.sin(b) * r).toFixed(0)} ${(sun[1] - Math.cos(b) * r).toFixed(0)} Z" fill="#fff4c8"/>`; }).join('')}</g>`;
const sunPath = (sun = [860, 62]) => `<g class="j9-glint">${Array.from({ length: 8 }, (_, k) => `<path d="M${sun[0] - 30 + (k * 37) % 60} ${214 + k * 10} h${16 + (k % 3) * 10}" stroke="#fff6c4" stroke-width="3" stroke-linecap="round" style="animation-delay:-${k * .3}s"/>`).join('')}</g>`;
// the ship waiting at the pier before they sail, and the same ship pulled up after they land
const shipWaiting = (S, o) => `<g class="moored-start" transform="translate(${S - 350} 0)">${deckShip(o)}</g>`;
const shipLanded = (L, o) => `<g class="moored-end" transform="translate(${L - 600} 0)">${deckShip(o)}</g>`;
// a Phoenician ship, from the Assyrian palace reliefs: a round hull with a horse's head on the prow (Khorsabad; the Greeks called these
// ships hippoi, "horses"), a fishtail stern, two rows of oars and round shields hung along the rail (Luli's fleet, Nineveh), and a sail
// gathered by ropes. Facing right, waterline at y = 0, about 380 long; o.crew draws people standing aboard. o.eye === false makes a plain curved prow, for the Etruscans.
const phoenShip = (x, y, s, o = {}) => jg(x, y, s, `
  <path d="M0 -40 V-210" stroke-width="10"/><path d="M0 -40 V-210" stroke="#a87b4a" stroke-width="5"/><path d="M0 -206 L-160 -54 M0 -206 L156 -54" stroke-width="1.6"/><path d="M-96 -198 H96" stroke-width="8"/><path d="M-96 -198 H96" stroke="#a87b4a" stroke-width="4"/>
  <path d="M-92 -194 H92 C86 -150 86 -116 96 -84 C50 -68 -50 -68 -96 -84 C-86 -116 -86 -150 -92 -194 Z" fill="${o.sail || '#efe2c4'}"/><path d="M-56 -194 C-52 -150 -52 -116 -58 -75 M0 -194 V-72 M56 -194 C52 -150 52 -116 58 -75" fill="none" stroke="${o.stripe || '#7a2a6a'}" stroke-width="12"/><path d="M-28 -194 V-73 M28 -194 V-73 M-76 -194 C-70 -150 -70 -116 -78 -79 M76 -194 C70 -150 70 -116 78 -79" fill="none" stroke="#8a7a5a" stroke-width="1.5"/>
  ${o.crew || ''}${[-150, -138].map(a => `<path d="M${a} -52 L${a - 34} 12" stroke-width="8"/><path d="M${a} -52 L${a - 34} 12" stroke="#c99a5a" stroke-width="4"/><path d="M${a - 28} 2 L${a - 40} 24" stroke-width="13"/><path d="M${a - 28} 2 L${a - 40} 24" stroke="#c99a5a" stroke-width="8"/>`).join('')}
  <path d="M-170 -50 C-194 -74 -192 -104 -178 -122 L-206 -140 L-180 -140 L-168 -158 L-164 -126 C-174 -104 -172 -76 -152 -56 Z" fill="${o.hull || '#6a3a24'}"/>
  <path d="M-170 -50 H150 C162 -50 168 -56 172 -66 L182 -62 C178 -32 164 -2 128 4 H-124 C-150 0 -168 -22 -170 -50 Z" fill="${o.hull || '#6a3a24'}"/>
  <path d="M-164 -34 H166 M-152 -12 H152" stroke="${o.trim || '#f3c94a'}" stroke-width="3"/>
  <g class="oars">${[0, 1].map(r => Array.from({ length: 9 }, (_, k) => { const a = -104 + k * 25 + r * 10, b = [-26, -18][r], l = [46, 38][r]; return `<path d="M${a} ${b} L${a - l * .5} ${b + l}" stroke-width="6"/><path d="M${a} ${b} L${a - l * .5} ${b + l}" stroke="${r ? '#a87b4a' : '#d9ac6a'}" stroke-width="3"/>`; }).join('')).join('')}</g>
  ${Array.from({ length: 10 }, (_, k) => `<circle cx="${-136 + k * 29}" cy="-50" r="12" fill="${[o.stripe || '#7a2a6a', '#d9a43a', '#f3ecd9'][k % 3]}"/><circle cx="${-136 + k * 29}" cy="-50" r="4" fill="#d9a43a" stroke-width="2"/>`).join('')}
  ${o.eye === false ? `<path d="M158 -46 C176 -58 180 -84 170 -112 C186 -120 200 -112 198 -100 C206 -70 196 -44 178 -30 Z" fill="${o.hull || '#6a3a24'}"/>` : `<path d="M168 -62 C164 -88 170 -110 184 -120 L186 -132 L194 -120 C210 -118 222 -106 224 -94 C222 -86 212 -86 206 -90 C198 -88 192 -82 188 -72 L178 -60 Z" fill="${o.horse || '#c9a05a'}"/>
  <path d="M176 -100 C172 -88 172 -76 176 -66 M182 -112 l-8 4 M180 -100 l-8 4 M178 -88 l-8 4" fill="none" stroke="#6a4424" stroke-width="3"/><circle cx="204" cy="-106" r="3.4" fill="${BEAST_INK}" stroke="none"/><circle cx="218" cy="-94" r="1.8" fill="${BEAST_INK}" stroke="none"/><circle cx="150" cy="-24" r="7" fill="#fff"/><circle cx="150" cy="-24" r="3" fill="#1d1712" stroke="none"/>`}`, o.cls || '');
// a Phoenician sailor: a pointed cap, a short beard and a long fringed tunic
const phoenSailor = (x, y, s, arms) => worker(x, y, s, { tunic: '#e9dcc0', trim: '#7a2a6a', belt: '#7a2a6a', skin: '#c98a5a', hair: '#1d1712', beard: '#1d1712', arms,
  hat: '<path d="M-19 -168 C-16 -196 -2 -214 8 -220 C6 -204 16 -186 19 -168 C8 -174 -8 -174 -19 -168 Z" fill="#e9dcc0"/><path d="M-19 -168 C-8 -174 8 -174 19 -168" fill="none" stroke="#7a2a6a" stroke-width="3"/>' });
const phoenCrew = (arms = ['M-18 -126 L-36 -150 L-34 -182', 'M18 -126 L36 -150 L34 -182']) => [-70, 50].map(k => phoenSailor(k, -42, .72, arms)).join('');
// a city on its hill behind its walls: the temple goes up first, so the walls pass cleanly in front of it
const hillCity = (x, y, o = {}) => jg(x, y, 1, `<path d="M-200 4 C-150 -70 -70 -112 0 -112 C80 -112 150 -70 200 4 Z" fill="${o.hill || '#c9c08a'}"/>${templePic(o.tx || 0, -106, o.ts || .62)}${cityWall(-140, -40, 280, 34)}${tower(-150, -40, 30, 60)}${tower(124, -40, 30, 60)}`);
// a shallow bowl holding the fire from the city's hearth
const fireBowl = `<g transform="translate(0 -8)"><path d="M-20 0 H20 C18 12 8 16 0 16 C-8 16 -18 12 -20 0 Z" fill="#8a5a2b" stroke-width="2.5"/><g class="flame"><path d="M0 0 C-14 -4 -12 -16 -4 -24 C-2 -16 2 -16 4 -22 C14 -14 12 -2 0 0 Z" fill="#f7a030" stroke-width="2"/></g></g>`;
const ARMS_OFFER = ['M-18 -126 L-36 -104 L-30 -80', 'M18 -126 L40 -140 L56 -150'];
const ARMS_HOLDUP = ['M-18 -126 L-34 -152 L-20 -178', 'M18 -126 L34 -152 L20 -178'];
// the "seal" on a Phocaean sail (their coins carry one; a seal is "phoke" in Greek)
const sealSail = '<path d="M-30 12 C-34 -6 -18 -20 2 -18 C18 -18 30 -8 32 2 C34 10 26 18 14 16 C6 20 -10 22 -22 20 L-34 26 L-30 16 Z" fill="#7a8a9a"/><circle cx="20" cy="-6" r="2.6" fill="#1d1712" stroke="none"/><path d="M28 2 l8 -2 M28 6 l8 2" stroke-width="1.5"/>';
const monkSeal = (x, y, s = 1) => jg(x, y, s, `<path d="M-46 0 C-56 -14 -40 -30 -10 -32 C20 -34 40 -26 50 -12 C56 -4 52 2 44 2 Z" fill="#6f7c88"/><path d="M-46 0 L-62 -8 L-58 4 Z" fill="#6f7c88"/><path d="M10 -2 l-6 8 M24 -2 l6 8" stroke-width="3"/><circle cx="38" cy="-18" r="2.6" fill="#1d1712" stroke="none"/><path d="M48 -10 l8 -2 M48 -6 l8 2" stroke-width="1.5"/>`);
const seaRock = (x, w, h, c = '#9a8f80') => `<path d="M${x - w / 2} 242 C${x - w * .4} ${242 - h * .6} ${x - w * .2} ${242 - h} ${x} ${242 - h} C${x + w * .25} ${242 - h * .9} ${x + w * .42} ${242 - h * .5} ${x + w / 2} 242 Z" fill="${c}" stroke="${BEAST_INK}" stroke-width="3"/>`;
const roundHut = (x, y, s = 1) => jg(x, y, s, `<path d="M-40 0 V-44 H40 V0 Z" fill="#c9a874"/><path d="M-12 0 V-30 H12 V0 Z" fill="#4a3424"/><path d="M-52 -40 C-30 -96 30 -96 52 -40 Z" fill="#d9b85a"/><path d="M-40 -56 l10 6 M-20 -70 l8 8 M2 -76 v10 M20 -70 l-8 8 M38 -56 l-10 6" stroke="#a8843a" stroke-width="2.5"/>`);
// a Gaulish king: checked trousers, a twisted gold torc at the neck, a drooping moustache and a checked cloak
const gaul = (x, y, s, o = {}) => `${worker(x, y, s, { tunic: o.tunic || '#5f8a3a', trim: '#f3c94a', belt: '#7a4a26', skin: '#efc29a', hair: o.hair || '#c9883a', beard: '', arms: o.arms, hold: o.hold,
  legs: ['M-9 -62 L-12 -34 L-12 -6', 'M9 -62 L12 -34 L12 -6'], feet: '<path d="M-24 2 C-24 -10 -2 -10 -2 2 Z M2 2 C2 -10 24 -10 24 2 Z" fill="#5b3418"/>',
  back: '<path d="M-20 -128 C-42 -96 -40 -66 -42 -50 H42 C40 -66 42 -96 20 -128 Z" fill="#b8322a"/><path d="M-38 -110 H38 M-40 -84 H40 M-26 -128 V-50 M0 -130 V-50 M26 -128 V-50" stroke="#f3c94a" stroke-width="2.5" stroke-opacity=".8"/>',
  over: '<path d="M-14 -128 C-14 -118 14 -118 14 -128" fill="none" stroke="#e0b030" stroke-width="5"/><circle cx="-14" cy="-127" r="3.5" fill="#e0b030"/><circle cx="14" cy="-127" r="3.5" fill="#e0b030"/>',
  hat: `<path d="M-10 -151 C-14 -146 -18 -140 -16 -134 M10 -151 C14 -146 18 -140 16 -134" fill="none" stroke="${o.hair || '#c9883a'}" stroke-width="4"/>${o.crown ? '<path d="M-18 -178 C-8 -186 8 -186 18 -178" fill="none" stroke="#e0b030" stroke-width="6"/>' : ''}` })}
  <g transform="translate(${x} ${y}) scale(${s})">${[-12, 12].map(k => `<path d="M${k - 9} -62 L${k - 9} -8 H${k + 9} L${k + 9} -62 Z" fill="#8a6a3a" stroke="${BEAST_INK}" stroke-width="2.5"/><path d="M${k - 9} -48 H${k + 9} M${k - 9} -30 H${k + 9} M${k - 3} -62 V-8 M${k + 3} -62 V-8" stroke="#e0c070" stroke-width="2"/>`).join('')}</g>`;
const feastTable = (x, y, w = 160) => jg(x, y, 1, `<path d="M${-w / 2} -46 H${w / 2} V-36 H${-w / 2} Z" fill="#a87b4a"/><path d="M${-w / 2 + 10} -36 V0 M${w / 2 - 10} -36 V0" stroke-width="6"/><path d="M${-w / 2 + 10} -36 V0 M${w / 2 - 10} -36 V0" stroke="#a87b4a" stroke-width="2.5"/>
  <circle cx="${-w / 4}" cy="-54" r="10" fill="#e0a040"/><circle cx="${-w / 4 + 14}" cy="-52" r="8" fill="#b8322a"/><path d="M${w / 6} -46 C${w / 6 - 8} -66 ${w / 6 + 26} -66 ${w / 6 + 18} -46 Z" fill="#d9b06a"/><path d="M${w / 3} -46 L${w / 3 + 4} -64 H${w / 3 + 14} L${w / 3 + 18} -46 Z" fill="#c96a3a"/>`);
// the cup Gyptis holds out, full of wine
const brideCup = `<g transform="translate(6 -10) scale(.9)">${kylixCup}</g>`;

/* ========== Massalia ========== */
const MA = { sail: 1150, land: 3050 };
JOURNEYS.massalia = colonyVoyage({ sail: MA.sail, land: MA.land,
  ship: x => ({ sail: '#fbf3dc', stripe: '#3f6fa8', emblem: sealSail }),
  aboard: x => `${sailorMan(190, 203, .64, { tunic: '#d9a15a', hair: '#1d1712', arms: x >= 1850 && x < 2100 ? ['M-18 -126 L-40 -108 L-58 -94', 'M18 -126 L40 -108 L58 -94'] : ['M-18 -126 L-36 -104 L-26 -76', 'M18 -126 L36 -146 L46 -170'] })}${worker(400, 203, .64, { tunic: '#f3e2b4', trim: '#3f6fa8', hair: '#3b2a1d', beard: '#3b2a1d', arms: ['M-18 -126 L-34 -100 L-24 -84', 'M18 -126 L34 -100 L24 -84'], hold: [null, fireBowl] })}`,
  shipKey: x => x >= 1850 && x < 2100 ? 'row' : '',
  def: {
    intro: 'The sailors of Phocaea are the bravest in Greece. They’re sailing far, far to the west to start a brand-new city, and Note Beast is going too!',
    title: 'Note Beast Sails to Massalia', aria: 'Note Beast sailing from Phocaea, racing a Phoenician ship, steering by the stars, to the bay where Massalia was founded',
    sight: 'A green bay in sight!', done: 'Note Beast helped found Massalia!',
    beats: [[380, 'ma1', 'Phocaea! Its sailors are the bravest in all of Greece.', () => footsteps(.1)],
      [640, 'ma2', 'Fire from the city’s hearth, to light the new city’s hearth!', () => { const a = audioReady(); if (a) noiseBurst(a.currentTime, .8, 300, 900, .25, .6); }],
      [MA.sail, 'go-sail', 'Hoist the sail! The seal on it means Phocaea.', () => splash(.1)], [1300, 'fx-day', ''],
      [1420, 'ma4', 'Dolphins! They race along with the ship.', () => splash(.2)],
      [1640, 'ma5', 'A Phoenician ship! It has a horse’s head on the front.'],
      [1850, 'hit1', 'A race! Row, row, ROW! The Greeks win!', () => whoosh(.1)],
      [2100, 'fx-dusk', 'The sun is setting…'],
      [2280, 'fx-night', 'Greeks steer by the Great Bear. Phoenicians steer by the Little Bear!', () => [72, 76, 79].forEach((m, k) => tone(m, k * .3, 1.2, .3))],
      [2480, 'fx-dawn', 'Morning! The coast of Gaul.'], [2580, 'fx-day', 'A seal on a rock, just like the seal on the sail!'],
      [MA.land, 'go-land', 'A perfect bay with a hill to build on: the Lacydon harbour!', () => footsteps(.1)],
      [3220, 'ma11', 'King Nann’s daughter Gyptis will pick a husband today…']],
    far: () => `<path d="M-200 240 C-40 150 160 130 300 176 C420 140 560 150 640 206 H-200 Z" fill="#b4b88a" stroke="#8a9a6a" stroke-width="3"/><path d="M1300 210 C1380 150 1480 130 1560 150 C1640 130 1720 160 1800 210 Z" fill="#9fb08a" stroke="#7f9070" stroke-width="3"/>`,
    world: () => { const [s1, s2] = seas(MA.sail - 120, MA.land + 200);
      return `${jcloud(300, 24)}${jcloud(1300, 18, .9)}${jcloud(3400, 20, .9)}${gullPic(1100, 70)}${gullPic(1160, 92, .8)}${s1}${s2}
        ${landTo(MA.sail - 300)}${hillCity(160, GROUND)}${tag(160, GROUND + 28, 'Phocaea')}${olive(400, GROUND, 1.1)}
        ${worker(600, GROUND, .82, { tunic: '#f3e2b4', trim: '#3f6fa8', hair: '#3b2a1d', beard: '#3b2a1d', arms: ARMS_HOLDUP, hold: [null, fireBowl] })}${tag(600, GROUND + 28, 'Fire from the hearth')}
        ${pier(MA.sail - 400)}${shipWaiting(MA.sail, { sail: '#fbf3dc', stripe: '#3f6fa8', emblem: sealSail })}
        ${dolLeap(1520, 190, .7)}${dolLeap(1600, 210, .6, -10)}
        ${foe(1, `<g class="chaser">${phoenShip(2090, 228, .82, { crew: phoenCrew() })}</g>${tag(2090, 264, 'A Phoenician ship', true)}`, `${phoenShip(1560, 224, .55, { crew: phoenCrew() })}${tag(1560, 264, 'Left behind!', true)}`, POW(2060, 90, 'WHOOSH!', '#d6f5c0'))}
        ${seaRock(2900, 96, 44)}${monkSeal(2906, 200, .7)}${tag(2900, 264, 'A monk seal', true)}
        ${landFrom(MA.land, '#a9c47a', '#7f9a52')}${shipLanded(MA.land, { sail: '#fbf3dc', stripe: '#3f6fa8', emblem: sealSail })}
        <path d="M3060 ${GROUND} C3110 ${GROUND - 70} 3240 ${GROUND - 96} 3350 ${GROUND - 70} C3430 ${GROUND - 50} 3470 ${GROUND - 20} 3510 ${GROUND} Z" fill="#9fbf6a" stroke="#7f9a52" stroke-width="3"/>${tag(3250, GROUND - 106, 'The hill for the new city')}${oak(3990, GROUND, 1.3)}`; },
    arrival: () => `${roundHut(975, GROUND, .8)}${tag(915, GROUND + 34, 'A Segobrigan hut')}${feastTable(560, GROUND, 150)}${gaul(880, GROUND, .86, { crown: true, hair: '#d8d2c6', arms: ['M-18 -126 L-36 -150 L-34 -182', 'M18 -126 L36 -150 L34 -182'] })}
      ${worker(640, GROUND, .84, { tunic: '#f3e2b4', trim: '#3f6fa8', hair: '#3b2a1d', beard: '#3b2a1d', arms: ['M-18 -126 L-36 -104 L-30 -80', 'M18 -126 L36 -112 L50 -116'] })}
      ${dame(745, GROUND, .82, { gown: '#e9dcc0', trim: '#b8322a', hair: '#c9883a', long: 60, hat: goldBand, arms: ['M-18 -128 L-36 -104 L-30 -80', 'M18 -128 L-6 -118 L-40 -120'], hold: [null, brideCup] })}
      ${tag(640, GROUND + 20, 'Protis')}${tag(745, GROUND + 20, 'Gyptis')}${tag(880, GROUND + 20, 'King Nann')}
      ${petalsSvg(['#f3c94a', '#3f6fa8', '#fff', '#b8322a'])}${bubbleSvg('Gyptis chose Protis! A new city: Massalia!', 640, 400)}`,
    arrive: () => { if (!hearing()) { cheerSnd(.1); grunt('happy', 1); } },
  } });

/* ========== Cyrene ========== */
const CY = { sail: 1150, land: 2050 };
const ARMS_SHOUT = ['M-18 -126 L-40 -150 L-46 -182', 'M18 -126 L40 -150 L46 -182'];
// Battus: a plain traveller's tunic and cloak at first; a king's crown and purple at Cyrene
const battus = (x, y, s, arms, king) => elder(x, y, s, { robe: king ? '#7a2a6a' : '#e9dcc0', cloak: king ? '#f3c94a' : '#3f6fa8', trim: king ? '#fff' : '#f3c94a', hair: '#5b3418', beard: '#5b3418', arms, hat: king ? philipCrown : '' });
// silphium: a tall stalk with round heads of little flowers and heart-shaped seeds, as on the coins of Cyrene
const silphium = (x, y, s = 1) => jg(x, y, s, `<path d="M0 0 V-96" stroke-width="7"/><path d="M0 0 V-96" stroke="#8fae55" stroke-width="3.5"/>${[[-26, -40, -30], [24, -54, 30], [-22, -70, -30]].map(([a, b, q]) => `<path transform="translate(0 ${b}) rotate(${q})" d="M0 0 C${a / 2} -10 ${a} -6 ${a * 1.2} 4 C${a * .7} 6 ${a / 3} 4 0 0 Z" fill="#7fa84a"/>`).join('')}
  ${[[0, -100, 18], [-28, -62, 12], [26, -76, 12]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="#f3d84a"/>${[0, 1, 2, 3, 4].map(k => `<circle cx="${a + Math.cos(k * 1.26) * r * .55}" cy="${b + Math.sin(k * 1.26) * r * .55}" r="2.5" fill="#c9a020" stroke="none"/>`).join('')}`).join('')}
  <path d="M10 -20 C4 -28 16 -32 18 -24 C20 -32 32 -28 26 -20 L18 -12 Z" fill="#c9b04a" stroke-width="2"/>`);
// a Libyan guide: in Egyptian paintings the Libyans wear two feathers in the hair, a side-lock and a long open cloak
const libyan = (x, y, s, arms, k = 0) => worker(x, y, s, { tunic: ['#f3e2b4', '#e0c08a'][k], trim: '#3f8a5a', belt: '#b8322a', skin: '#b8784a', hair: '#1d1712', arms,
  back: `<path d="M-20 -128 C-38 -96 -36 -40 -40 -14 H40 C36 -40 38 -96 20 -128 Z" fill="${['#3f8a5a', '#b8322a'][k]}"/>`,
  hat: '<path d="M2 -184 C0 -204 6 -218 12 -224 C14 -210 10 -196 8 -184 Z M-6 -184 C-10 -202 -6 -214 0 -220 C2 -206 0 -194 -2 -184 Z" fill="#f3ecd9"/><path d="M-18 -164 C-26 -150 -24 -138 -20 -130" fill="none" stroke="#1d1712" stroke-width="5"/>' });
// rain from a cloud right over the spring: "here the sky has a hole in it"
const rainCloud = (x, y) => `${jcloud(x - 70, y, 1.5, '#dfe6ee')}<g class="j6-rain" style="opacity:1">${Array.from({ length: 12 }, (_, k) => `<path d="M${x - 50 + k * 10} ${y + 40 + (k % 3) * 8} l-4 14" stroke="#7fb0d8" stroke-width="2.5" stroke-linecap="round" style="animation-delay:-${(k % 5) * .15}s"/>`).join('')}</g>`;
const springPool = (x, y, w = 90) => `<ellipse cx="${x}" cy="${y + 4}" rx="${w}" ry="14" fill="#6ab0e0" stroke="#3f76a8" stroke-width="2.5"/><path d="M${x - w * .5} ${y + 2} q10 -5 20 0 M${x + w * .2} ${y + 6} q10 -5 20 0" fill="none" stroke="#d4ecf7" stroke-width="2.5"/>`;
const DESERT = ['#e3c98a', '#c9a96a'];
JOURNEYS.cyrene = colonyVoyage({ sail: CY.sail, land: CY.land,
  ship: () => ({ sail: '#fbf3dc', stripe: '#e0a82a' }),
  aboard: () => battus(400, 203, .64, ['M-18 -128 L-38 -150 L-34 -176', 'M18 -128 L36 -104 L30 -80']),
  // on land Battus walks behind Note Beast; by the lion he shouts, and after that he can talk easily
  walker: (x, home) => home ? walkerSvg('', { pose: 'up' }) : `${battus(236, GROUND, .8, (x >= 2700 && x < 2950) ? ARMS_SHOUT : ['M-18 -128 L-34 -102 L-30 -78', 'M18 -128 L34 -102 L30 -78'])}${x >= 2700 && x < 2950 ? '<text x="236" y="84" text-anchor="middle" class="bubble-text">GO AWAY!</text>' : ''}${walkerSvg()}`,
  walkKey: x => x < 400 ? 'thera' : x >= 2700 && x < 2950 ? 'shout' : '',
  def: {
    intro: 'Battus has a stammer: sometimes his words get stuck. The oracle at Delphi gave him a big job: build a new city in Libya, across the sea! Note Beast is going to help.',
    title: 'Note Beast Sails with Battus to Libya', aria: 'Note Beast sailing from the island of Thera with Battus to Libya, past the little island of Platea and a lion, to the spring of Apollo',
    sight: 'A spring of water in sight!', done: 'Note Beast helped Battus found Cyrene!',
    beats: [[300, 'fx-dawn', ''], [380, 'cy1', 'The island of Thera. This is Battus. His words get stuck: “B-b-b-b…”'],
      [640, 'cy2', 'Delphi said: “Go and build a city in Libya!” Then let’s go!'],
      [CY.sail, 'go-sail', 'Off across the sea to Libya!', () => splash(.1)], [1250, 'fx-day', ''],
      [1400, 'cy4', 'A tiny island called Platea. Is this the place?'],
      [1480, 'fx-storm', 'A squall! Rain and wind, right over Platea!', () => windSound(.1, .5)], [1590, 'cy5', 'No: too small and too windy. To the mainland!'], [1700, 'fx-calm', 'The squall blows away… and look, a rainbow!'],
      [CY.land, 'go-land', 'Libya! The Libyan people will show the way.', () => footsteps(.1)],
      [2260, 'cy7', 'Silphium! A famous plant that grows only here.'],
      [2380, 'fx-sand', 'A hot wind blows the sand. Cover your eyes!', () => windSound(.1, .4)], [2560, 'cy8', 'The wind dies down. What’s behind that rock?'], [2561, 'fx-clear', ''],
      [2700, 'hit1', 'A LION! Battus shouts: “GO AWAY!” His words came out loud and clear!', () => giantRoar(.1)],
      [2950, 'cy10', 'The lion ran off. And now Battus can talk easily!'],
      [3180, 'cy11', 'A spring! “Here the sky has a hole in it,” the Libyans say.', () => splash(.2)]],
    far: () => `<path d="M-200 220 C-100 130 0 120 80 150 C140 110 200 100 260 120 C300 160 360 190 420 206 H-200 Z" fill="#9a8a7a" stroke="#6a5f56" stroke-width="3"/><path d="M80 150 C120 140 160 140 200 150" stroke="#fff" stroke-width="4" fill="none"/><path d="M1200 210 C1300 180 1500 170 1600 190 C1700 176 1800 186 1900 210 Z" fill="#e6cf9a" stroke="#c9a96a" stroke-width="3"/>`,
    world: () => { const [s1, s2] = seas(CY.sail - 120, CY.land + 200);
      return `${jcloud(300, 24)}${jcloud(1300, 18, .9)}${gullPic(1120, 70)}${s1}${s2}
        ${landTo(CY.sail - 300, '#c9b08a', '#9a8a6a')}<path d="M-300 ${GROUND} H700 C720 ${GROUND - 60} 760 ${GROUND - 80} 800 ${GROUND - 70} L840 ${GROUND} Z" fill="#f3ecd9" stroke="#bcae94" stroke-width="3"/>${tag(240, GROUND + 28, 'The island of Thera')}
        ${olive(120, GROUND, 1.1)}${tripod(640, GROUND, 1.1)}${laurelBush(700, GROUND, 1.2)}${tag(660, GROUND + 28, 'An altar of Apollo')}
        ${pier(CY.sail - 400)}${shipWaiting(CY.sail, { sail: '#fbf3dc', stripe: '#e0a82a' })}
        ${isle(1760, 220, 56, '#d9c79a')}${tag(1760, 268, 'Platea', true)}${dolLeap(1990, 200, .6)}
        ${landFrom(CY.land, ...DESERT)}${shipLanded(CY.land, { sail: '#fbf3dc', stripe: '#e0a82a' })}
        ${palm(2160, GROUND, 110)}${libyan(2230, GROUND, .82, ['M-18 -126 L-40 -110 L-62 -120', 'M18 -126 L36 -104 L30 -80'])}${tag(2230, GROUND + 28, 'A Libyan guide')}
        ${silphium(2400, GROUND)}${silphium(2460, GROUND, .85)}${silphium(2530, GROUND, 1.1)}${tag(2460, GROUND + 28, 'Silphium')}
        ${foe(1, lionPic(2895, GROUND, 1.2), `<g class="run-off">${lionPic(3060, GROUND, [-1.25, 1.25])}</g>`, POW(2990, 60, 'ROAR!', '#f7d14a'))}${rock(2880, GROUND, 3.6, '#c9a870')}${tag(2880, GROUND + 28, 'A big rock')}
        ${palm(3080, GROUND, 120)}${rainCloud(3320, 40)}${springPool(3320, GROUND)}${tag(3320, GROUND + 34, 'The spring of Apollo')}${palm(3480, GROUND, 100)}${silphium(3600, GROUND)}`; },
    arrival: () => `${silphium(560, GROUND, 1.1)}${battus(660, GROUND, .86, ARMS_SHOUT, true)}${libyan(800, GROUND, .82, ARMS_SHOUT)}${libyan(910, GROUND, .8, ['M-18 -126 L-36 -150 L-34 -182', 'M18 -126 L36 -104 L30 -80'], 1)}
      ${tag(660, GROUND + 20, 'King Battus')}${tag(855, GROUND + 20, 'Libyan friends')}${petalsSvg(['#f3d84a', '#8fae55', '#fff', '#e0a82a'])}${bubbleSvg('Welcome to Cyrene!', 660, 240)}`,
    arrive: () => { if (!hearing()) { cheerSnd(.1); grunt('happy', 1); } },
  } });

/* ========== Syracuse ========== */
const SY = { sail: 1100, land: 2850 };
const archias = (x, y, s, arms) => elder(x, y, s, { robe: '#f3e2b4', cloak: '#b8322a', trim: '#f3c94a', hair: '#3b2a1d', beard: '#3b2a1d', arms });
// Corinthian pots, painted with rows of animals
const corPot = (x, y, s = 1) => jg(x, y, s, `<path d="M-20 0 C-34 -16 -34 -40 -16 -50 H16 C34 -40 34 -16 20 0 Z" fill="#f0d9a8"/><path d="M-28 -34 H28 M-30 -18 H30" stroke="#5b2a1a" stroke-width="2.5"/><path d="M-18 -26 l6 -4 l6 4 l6 -4 l6 4 l6 -4" fill="none" stroke="#5b2a1a" stroke-width="2"/><path d="M-16 -50 H16 V-56 H-16 Z" fill="#5b2a1a"/>`);
// Arethusa, the spring nymph, pouring her water from a jar; dolphins swim around her, as on the coins of Syracuse
const arethusa = (x, y, s) => dame(x, y, s, { gown: '#8fd0e8', trim: '#fff', hair: '#3b2a1d', long: 70, hat: '<path d="M-18 -176 C-8 -186 8 -186 18 -176" fill="none" stroke="#e8f6fb" stroke-width="5"/>',
  arms: ['M-18 -128 L-34 -104 L-20 -82', 'M18 -128 L40 -118 L56 -106'], hold: [null, '<g transform="translate(4 -6) rotate(70)"><path d="M-12 -14 C-18 -4 -14 8 -6 12 H6 C14 8 18 -4 12 -14 Z" fill="#c96a3a" stroke-width="2.5"/><path d="M-6 -18 H6 V-14 H-6 Z" fill="#8a4a2a" stroke-width="2"/></g><path class="pour" d="M24 4 C30 20 28 40 24 60" fill="none" stroke="#8fd0f0" stroke-width="5" stroke-linecap="round"/>'] });
const cyclopsForge = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-26 0 C-28 -26 28 -26 26 0 Z" fill="#3a1a10" stroke="${BEAST_INK}" stroke-width="3"/><g class="flame"><path d="M0 -2 C-16 -6 -14 -20 -4 -30 C-2 -20 2 -20 4 -28 C16 -18 14 -4 0 -2 Z" fill="#f7a030" stroke="${BEAST_INK}" stroke-width="2"/></g></g>`;
const sparks = (x, y) => `<g class="pg-fizz">${[[-30, -40], [20, -60], [40, -30], [-10, -70], [0, -40], [-40, -20], [30, -80]].map(([a, b], k) => `<circle cx="${x + a}" cy="${y + b}" r="${3 + k % 3}" fill="#ffd060" stroke="#e07a1a" stroke-width="1.5"/>`).join('')}</g>`;
JOURNEYS.syracuse = colonyVoyage({ sail: SY.sail, land: SY.land,
  ship: () => ({ sail: '#fbf3dc', stripe: '#b8322a' }),
  aboard: () => `${tinRow(5, 150, 203, (a, b) => corPot(a, b, .7))}${archias(400, 203, .64, ['M-18 -128 L-38 -150 L-34 -176', 'M18 -128 L36 -104 L30 -80'])}`,
  def: {
    intro: 'Archias of Corinth is going to start a new city on the island of Sicily. Note Beast sails west with him!',
    title: 'Note Beast Sails to Sicily', aria: 'Note Beast sailing from Corinth past Corcyra and a Phoenician ship, by Mount Etna, to the island of Ortygia in Sicily',
    sight: 'Ortygia is in sight!', done: 'Note Beast helped Archias found Syracuse!',
    beats: [[380, 'sy1', 'Corinth, with its big temple of Apollo. This is Archias.', () => footsteps(.1)],
      [640, 'sy2', 'Pack the painted pots from Corinth. Everyone wants them!'],
      [SY.sail, 'go-sail', 'Sail west, across the Ionian Sea!', () => splash(.1)],
      [1460, 'sy4', 'Corcyra! Some of the sailors stay here to start a city too.'],
      [1700, 'sy5', 'A Phoenician ship! The Phoenicians trade all over Sicily.'],
      [1900, 'hit1', 'They see the Greeks coming… and sail off to the far end of Sicily. Bye!', () => whoosh(.1)],
      [1980, 'fx-dusk', 'The sun is going down. The sky turns gold and pink.'], [2180, 'sy7', 'Sicily! And that’s Mount Etna, the smoking volcano.'], [2250, 'fx-night', ''],
      [2340, 'hit2', 'CLANG! CLANG! The Cyclopes are working in their forge under Etna!', () => [0, .35, .7, 1.05].forEach(t => eTone(1500, t, .06, .2, 'square'))],
      [2460, 'fx-dawn', 'Sunrise! The sea turns pink and gold.'], [2540, 'sy9', 'The little island of Ortygia, just ahead. A perfect harbour!'], [2700, 'fx-day', ''],
      [SY.land, 'go-land', 'Ortygia! Land! Everyone is so thirsty…', () => footsteps(.1)],
      [3150, 'sy11', 'Listen… running water! Fresh water, right by the sea?']],
    far: () => `<path d="M-200 240 C-80 120 40 90 140 120 C220 80 300 90 380 140 C460 160 560 190 640 206 H-200 Z" fill="#b4b88a" stroke="#8a9a6a" stroke-width="3"/><path d="M700 206 C760 190 820 190 880 206 Z" fill="#a8b4a0" stroke="#8a9a8a" stroke-width="2.5"/>`,
    world: () => { const [s1, s2] = seas(SY.sail - 120, SY.land + 200);
      return `${jcloud(300, 24)}${jcloud(1300, 18, .9)}${jcloud(3300, 20, .9)}${gullPic(1100, 70)}
        ${etna(2740, 214)}${foe(2, `${smoke(2730, 6, 1.1)}`, `${smoke(2730, 6, 1.1)}${cyclopsForge(2810, 120)}${sparks(2810, 90)}${tag(2810, 150, 'The Cyclopes’ forge', true)}`, POW(2650, 80, 'CLANG!', '#ffd060'))}${tag(2620, 196, 'Mount Etna', true)}
        ${s1}${s2}
        ${landTo(SY.sail - 300)}${hillCity(170, GROUND, { ts: .7 })}${tag(170, GROUND + 28, 'Corinth')}
        ${archias(430, GROUND, .82, ['M-18 -128 L-40 -150 L-46 -180', 'M18 -128 L36 -104 L30 -80'])}${tag(430, GROUND + 28, 'Archias')}
        ${corPot(560, GROUND)}${corPot(600, GROUND, .8)}${corPot(640, GROUND, 1.1)}${worker(720, GROUND, .8, { tunic: '#c9b48a', hair: '#5b2a14', arms: ARMS_HOLDUP, hold: [null, '<g transform="translate(0 30)">' + corPot(0, 0, .8) + '</g>'] })}
        ${pier(SY.sail - 400)}${shipWaiting(SY.sail, { sail: '#fbf3dc', stripe: '#b8322a' })}
        ${isle(1780, 240, 70, '#a8c48a')}${tag(1780, 268, 'Corcyra', true)}
        ${foe(1, `${phoenShip(2120, 228, .8, { crew: phoenCrew() })}${tag(2120, 264, 'A Phoenician ship', true)}`, `<g class="run-off">${phoenShip(2180, 224, .6, { crew: phoenCrew() })}</g>`, POW(2140, 90, 'BYE!', '#d6f5c0'))}
        ${landFrom(SY.land)}${shipLanded(SY.land, { sail: '#fbf3dc', stripe: '#b8322a' })}${tag(2990, GROUND + 28, 'Ortygia')}
        ${olive(3080, GROUND, 1.2)}${papyrus(3260, GROUND, 80)}${papyrus(3290, GROUND, 96)}${cypress(3400, GROUND, 110)}${olive(3920, GROUND, 1.2)}`; },
    arrival: () => `${springPool(780, GROUND, 120)}${papyrus(660, GROUND, 100)}${papyrus(690, GROUND, 84)}${papyrus(900, GROUND, 96)}${papyrus(930, GROUND, 110)}
      ${[[730, 262], [820, 258], [860, 264]].map(([a, b], k) => `<g transform="translate(${a} ${b}) scale(${k === 1 ? -.32 : .32} .32)">${dolphinPic}</g>`).join('')}
      ${arethusa(780, GROUND - 8, .84)}${archias(580, GROUND, .84, ARMS_SHOUT)}
      ${tag(780, GROUND + 34, 'Arethusa, the spring nymph')}${tag(580, GROUND + 20, 'Archias')}${petalsSvg(['#8fd0e8', '#fff', '#5f9a45', '#f3c94a'])}${bubbleSvg('I swam under the sea, all the way from Greece!', 640, 400)}`,
    arrive: () => { if (!hearing()) { splash(.1); [67, 71, 74, 79].forEach((m, k) => tone(m, .3 + k * .2, 1.2, .35)); } },
  } });

/* ========== Tartessos ========== */
const TA = { sail: 1100, land: 3060 };
const kolaios = (x, y, s, arms) => sailorMan(x, y, s, { tunic: '#3f6fa8', trim: '#f3c94a', hair: '#1d1712', beard: '#1d1712', arms, hat: pilos('#c9a06a') });
const silverBar = (x, y, s = 1) => jg(x, y, s, `<path d="M-24 0 L-20 -12 H20 L24 0 Z" fill="#d6dbe2"/><path d="M-16 -8 H14" stroke="#fff" stroke-width="2.5"/>`);
const silverStack = (x, y) => [0, 1, 2, 3, 4, 5].map(k => silverBar(x + (k % 3) * 46 - 46 + (k > 2 ? 23 : 0), y - (k > 2 ? 12 : 0))).join('');
const silverJar = (x, y, s = 1) => amphora(x, y, s, '#c9ced6');
const pillarRock = (x, w, h, c = '#a89a88') => `<path d="M${x - w / 2} 244 C${x - w * .48} ${244 - h * .5} ${x - w * .3} ${244 - h * .9} ${x - w * .1} ${244 - h} C${x + w * .1} ${244 - h * .96} ${x + w * .3} ${244 - h * .7} ${x + w / 2} 244 Z" fill="${c}" stroke="${BEAST_INK}" stroke-width="3"/><path d="M${x - w * .2} ${244 - h * .6} l14 -10 M${x + w * .1} ${244 - h * .4} l16 -8" stroke="#7a6f62" stroke-width="3"/>`;
// Gadir on its island: the temple of Melqart with two bronze pillars at its door
const gadir = (x) => `${isle(x, 300, 50, '#d9c79a')}<g transform="translate(${x} 194)" stroke="${BEAST_INK}" stroke-width="2.5"><path d="M-50 0 V-50 H50 V0 Z" fill="#e3d5b4"/><path d="M-58 -50 L0 -76 L58 -50 Z" fill="#c9a46a"/><path d="M-14 0 V-36 H14 V0 Z" fill="#5a3a2a"/><path d="M-26 0 V-60 M26 0 V-60" stroke="#c9883a" stroke-width="8"/></g>`;
const oldKing = (x, y, s, arms) => elder(x, y, s, { robe: '#7a2a6a', cloak: '#c9ced6', trim: '#f3c94a', hair: '#f3f0ea', beard: '#f3f0ea', long: 40, arms, hat: philipCrown });
JOURNEYS.tartessos = colonyVoyage({ sail: TA.sail, land: TA.land,
  ship: () => ({ sail: '#fbf3dc', stripe: '#3f8a5a' }),
  aboard: () => kolaios(400, 203, .64, ['M-18 -126 L-38 -150 L-34 -176', 'M18 -126 L36 -104 L30 -80']),
  def: {
    intro: 'Captain Kolaios of Samos is sailing to Egypt to trade. Note Beast is his first mate! But the wind has other plans…',
    title: 'Note Beast Sails to the Silver King', aria: 'Note Beast sailing from Samos, blown far west past the Pillars of Heracles and the Phoenicians of Gadir, to the silver land of Tartessos',
    sight: 'A red river in sight!', done: 'Note Beast sailed home with silver from Tartessos!',
    beats: [[380, 'ta1', 'Samos, with Hera’s great temple. This is Captain Kolaios.', () => footsteps(.1)],
      [TA.sail, 'go-sail', 'Off to Egypt!', () => splash(.1)],
      [1420, 'ta3', 'Uh-oh. The east wind is getting stronger…', () => windSound(.1, .4)],
      [1650, 'fx-storm', 'WHOOSH! The wind blows the ship west, west, WEST!', () => windSound(.1, .7)],
      [2000, 'fx-calm', 'The wind stops. Where are we? No Greek has ever sailed this far!'], [2150, 'fx-day', ''],
      [2120, 'fx-dusk', ''], [2170, 'ta6', 'The Pillars of Heracles! Two great rocks, where the sea ends.'],
      [2330, 'fx-night', 'Night falls over the great Ocean.'], [2400, 'ta7', 'Gadir, a Phoenician town. They keep this way a secret!'], [2780, 'fx-dawn', 'Dawn! A new land.'], [2950, 'fx-day', ''],
      [2600, 'hit1', 'A Phoenician ship comes out to look… but the Greeks sail right on by!', () => whoosh(.1)],
      [TA.land, 'go-land', 'Tartessos! The river runs red, from the mines.', () => footsteps(.1)],
      [3240, 'ta10', 'They have so much silver here, even their jars are silver!', () => [0, .3, .6].forEach(t => eTone(2000, t, .08, .2, 'sine'))]],
    far: () => `<path d="M-200 240 C-60 140 120 120 260 170 C380 130 520 150 640 206 H-200 Z" fill="#b4b88a" stroke="#8a9a6a" stroke-width="3"/><path d="M1500 206 C1560 170 1640 160 1700 206 Z" fill="#b8b4a8" stroke="#98948a" stroke-width="2.5"/>`,
    world: () => { const [s1, s2] = seas(TA.sail - 120, TA.land + 200);
      return `${jcloud(300, 24)}${jcloud(2400, 18, .9)}${jcloud(3300, 20, .9)}${gullPic(1100, 70)}${s1}${s2}
        ${landTo(TA.sail - 300)}<path d="M-80 ${GROUND} C-20 ${GROUND - 50} 360 ${GROUND - 50} 420 ${GROUND} Z" fill="#c9c08a" stroke="#a8a06a" stroke-width="3"/>${templePic(170, GROUND - 40, 1.2)}${tag(170, GROUND + 28, 'Hera’s temple on Samos')}
        ${kolaios(560, GROUND, .82, ['M-18 -126 L-40 -150 L-46 -180', 'M18 -126 L36 -104 L30 -80'])}${tag(560, GROUND + 28, 'Captain Kolaios')}${olive(700, GROUND, 1.1)}
        ${pier(TA.sail - 400)}${shipWaiting(TA.sail, { sail: '#fbf3dc', stripe: '#3f8a5a' })}
        ${pillarRock(2480, 200, 190)}${pillarRock(2600, 120, 120, '#b8ac98')}${tag(2520, 268, 'The Pillars of Heracles', true)}
        ${gadir(2760)}${tag(2760, 268, 'Gadir', true)}
        ${foe(1, `<g transform="translate(2940 228) scale(-1 1)">${phoenShip(0, 0, .75, { crew: phoenCrew() })}</g>${tag(2940, 264, 'A Phoenician ship', true)}`, `<g class="run-off-left">${phoenShip(2860, 224, .5, { crew: phoenCrew() })}</g>`, POW(2920, 90, 'ZOOM!', '#d6f5c0'))}
        ${landFrom(TA.land, '#c9b07a', '#a8905a')}${shipLanded(TA.land, { sail: '#fbf3dc', stripe: '#3f8a5a' })}
        <path d="M2960 ${GROUND - 60} C3020 ${GROUND - 140} 3240 ${GROUND - 170} 3340 ${GROUND - 120} C3300 ${GROUND - 90} 3400 ${GROUND - 40} 3420 ${GROUND} H2900 Z" fill="#a8786a" stroke="#7a5a4a" stroke-width="3"/><path d="M3080 ${GROUND} V${GROUND - 50} C3080 ${GROUND - 72} 3210 ${GROUND - 72} 3210 ${GROUND - 50} V${GROUND} Z" fill="#2a1e18" stroke="${BEAST_INK}" stroke-width="3"/>${[[3100, -90], [3260, -120], [3310, -70]].map(([a, b]) => `<path d="M${a} ${GROUND + b} l10 -6 l4 8 Z" fill="#e8ecf2" stroke="${BEAST_INK}" stroke-width="2"/>`).join('')}${tag(3190, GROUND + 28, 'A silver mine')}
        <path d="M3360 ${GROUND + 2} C3400 ${GROUND - 6} 3520 ${GROUND + 6} 3560 ${GROUND - 2}" stroke="#b8322a" stroke-width="12" fill="none"/>${tag(3500, GROUND + 34, 'The red river')}
        ${worker(3640, GROUND, .8, { tunic: '#e0c08a', hair: '#3b2a1d', beard: '#3b2a1d', arms: ARMS_HOLDUP, hold: [null, '<g transform="translate(0 28)">' + silverJar(0, 0, .8) + '</g>'] })}${silverJar(3720, GROUND)}${silverJar(3760, GROUND, .9)}${olive(3900, GROUND, 1.2)}`; },
    arrival: () => `${silverStack(600, GROUND)}${silverJar(700, GROUND, 1.1)}${silverJar(735, GROUND)}${kolaios(560, GROUND, .82, ARMS_SHOUT)}
      ${oldKing(830, GROUND, .86, ['M-18 -128 L-40 -110 L-62 -120', 'M18 -128 L40 -110 L62 -120'])}${worker(940, GROUND, .8, { tunic: '#e0c08a', hair: '#3b2a1d', arms: ARMS_SHOUT })}
      ${tag(560, GROUND + 20, 'Kolaios')}${tag(830, GROUND + 20, 'King Arganthonios')}${petalsSvg(['#e8ecf2', '#c9ced6', '#f3c94a', '#fff'])}${bubbleSvg('Welcome, Greeks! Take silver home!', 660, 360)}`,
    arrive: () => { if (!hearing()) { [0, .25, .5, .75].forEach(t => eTone(2200, t, .1, .2, 'sine')); grunt('happy', 1); } },
  } });

/* ========== Cumae ========== */
const CM = { sail: 1100, land: 2500 };
// "Nestor's cup", found on Pithekoussai: a little drinking cup with three lines of writing scratched on it
const nestorCup = '<g transform="translate(0 -6)"><path d="M-16 -12 H16 C16 2 8 8 0 8 C-8 8 -16 2 -16 -12 Z" fill="#f0d9a8" stroke-width="2.5"/><path d="M-16 -8 C-26 -10 -26 0 -16 -2 M16 -8 C26 -10 26 0 16 -2" fill="none" stroke-width="2.5"/><path d="M-10 -6 h20 M-8 -1 h16 M-6 4 h12" stroke="#5b2a1a" stroke-width="1.5" stroke-dasharray="2 1.5"/></g>';
const sibyl = (x, y, s, arms) => dame(x, y, s, { gown: '#6a5a8a', trim: '#e0b34a', hair: '#d8d2c6', long: 70, arms, hat: '<path d="M-22 -168 C-24 -200 24 -200 22 -168 C14 -180 -14 -180 -22 -168 Z" fill="#8a7aa8"/>' });
const flyLeaves = (x, y, n = 10, cls = 'leaves-blow') => `<g class="${cls}">${Array.from({ length: n }, (_, k) => leafAt(x + (k * 47) % 160 - 80, y - (k * 31) % 90, k * 37, ['#5fa04a', '#8fbf6a', '#c9a040'][k % 3], .8)).join('')}</g>`;
const steamVent = (x, s = 1) => vapor(x, GROUND, s);
JOURNEYS.cumae = colonyVoyage({ sail: CM.sail, land: CM.land,
  ship: () => ({ sail: '#fbf3dc', stripe: '#6a5a8a' }),
  aboard: x => sailorMan(200, 203, .64, { tunic: '#e0b07a', hair: '#1d1712', beard: '#1d1712', arms: x >= 1600 && x < 1880 ? ['M-18 -126 L-36 -104 L-30 -80', 'M18 -126 L36 -150 L40 -176'] : ['M-18 -126 L-36 -104 L-30 -80', 'M18 -126 L36 -104 L30 -80'], hold: x >= 1600 && x < 1880 ? [null, nestorCup] : null }),
  shipKey: x => x >= 1600 && x < 1880 ? 'cup' : '',
  def: {
    intro: 'Sailors from Chalcis are sailing all the way to Italy, to start the first Greek city there. Note Beast is on board. Who lives in the cave on the hill?',
    title: 'Note Beast and the Sibyl of Cumae', aria: 'Note Beast sailing from Chalcis past Pithekoussai, Etruscan traders and a Phoenician ship to Cumae, past the Burning Fields and Lake Avernus to the Sibyl’s cave',
    sight: 'A cave on the hill in sight!', done: 'Note Beast met the Sibyl of Cumae!',
    beats: [[380, 'cm1', 'Chalcis, on the island of Euboea. Its sailors are off to Italy!', () => footsteps(.1)],
      [CM.sail, 'go-sail', 'Sail west, all the way to Italy!', () => splash(.1)],
      [1260, 'fx-fog', 'Morning fog on the sea. Where’s the island?'], [1400, 'fx-clear', ''], [1420, 'cm3', 'Pithekoussai, out of the fog! Greek traders work iron here.', () => [0, .35, .7].forEach(t => eTone(1500, t, .06, .2, 'square'))],
      [1620, 'cm4', 'A trader’s cup. The writing says: “I am Nestor’s cup!”'],
      [1880, 'cm5', 'Etruscan traders from the north! They swap bronze for Greek pots.'],
      [2080, 'hit1', 'A Phoenician ship! Quick, around the headland. Phew!', () => whoosh(.1)],
      [CM.land, 'go-land', 'Cumae! Up the hill we go.', () => footsteps(.1)],
      [2600, 'cm7', 'Steam! The ground here is hot. These are the Burning Fields.', () => { const a = audioReady(); if (a) noiseBurst(a.currentTime, 1, 1200, 600, .2, .6); }],
      [2760, 'fx-dusk', ''], [2860, 'cm8', 'Lake Avernus. Not one bird flies over it!'],
      [3030, 'hit2', 'WHOOSH! A wind from the cave blows leaves everywhere!', () => windSound(.1, .5)],
      [3230, 'cm10', 'The Sibyl writes her answers on leaves…']],
    far: () => `<path d="M-200 240 C-60 140 120 120 260 170 C380 130 520 150 640 206 H-200 Z" fill="#b4b88a" stroke="#8a9a6a" stroke-width="3"/><path d="M1300 206 C1380 160 1480 150 1560 170 C1620 160 1680 180 1720 206 Z" fill="#a8b4a0" stroke="#8a9a8a" stroke-width="2.5"/>`,
    world: () => { const [s1, s2] = seas(CM.sail - 120, CM.land + 200);
      return `${jcloud(300, 24)}${jcloud(1300, 18, .9)}${jcloud(3300, 20, .9)}${gullPic(1100, 70)}${s1}${s2}
        ${landTo(CM.sail - 300)}${hillCity(180, GROUND)}${tag(180, GROUND + 28, 'Chalcis')}${olive(450, GROUND, 1.1)}${sailorMan(600, GROUND, .82, { tunic: '#e0b07a', hair: '#1d1712', beard: '#1d1712', arms: ARMS_SHOUT })}${tag(600, GROUND + 28, 'Sailors from Chalcis')}
        ${pier(CM.sail - 400)}${shipWaiting(CM.sail, { sail: '#fbf3dc', stripe: '#6a5a8a' })}
        ${isle(1800, 300, 96, '#a8c48a')}${smoke(1740, 120, .6, '#8a8494')}${tag(1800, 268, 'Pithekoussai', true)}
        ${phoenShip(2200, 230, .62, { hull: '#4a5a3a', stripe: '#b8322a', horse: '#a87b4a', eye: false, crew: [-60, 40].map(k => worker(k, -42, .72, { tunic: '#b8322a', trim: '#1d1712', skin: '#d9a17a', hair: '#1d1712', beard: '#1d1712', arms: ARMS_SHOUT })).join('') })}${tag(2200, 264, 'Etruscan traders', true)}
        ${foe(1, `<g transform="translate(2420 228) scale(-1 1)">${phoenShip(0, 0, .72, { crew: phoenCrew() })}</g>${tag(2420, 264, 'A Phoenician ship', true)}`, `<g class="run-off-left">${phoenShip(2340, 224, .45, { crew: phoenCrew() })}</g>`, POW(2400, 90, 'PHEW!', '#d6f5c0'))}
        ${landFrom(CM.land)}${shipLanded(CM.land, { sail: '#fbf3dc', stripe: '#6a5a8a' })}
        ${steamVent(2760, 1.2)}${steamVent(2840)}${steamVent(2900, .9)}${tag(2830, GROUND + 28, 'The Burning Fields')}
        <ellipse cx="3060" cy="${GROUND + 6}" rx="90" ry="12" fill="#2a4a5a" stroke="#1a2c36" stroke-width="2.5"/>${tag(3060, GROUND + 34, 'Lake Avernus')}${gullPic(2990, 60)}
        ${foe(2, oak(3220, GROUND, 1.3), `${oak(3220, GROUND, 1.3)}${flyLeaves(3300, 150, 14)}`, POW(3130, 80, 'WHOOSH!', '#d6f5c0'))}
        <path d="M3320 ${GROUND} C3370 ${GROUND - 120} 3500 ${GROUND - 170} 3700 ${GROUND - 150} C3820 ${GROUND - 130} 3900 ${GROUND - 70} 3980 ${GROUND} Z" fill="#a89678" stroke="#7a6a52" stroke-width="3"/>${flyLeaves(3350, 160, 8, 'leaves-drift')}`; },
    arrival: () => `${at(780, GROUND, .82, sibylCave(0, 0))}${sibyl(780, GROUND, .84, ['M-18 -128 L-40 -150 L-46 -176', 'M18 -128 L36 -104 L30 -80'])}${flyLeaves(780, 160, 12, 'leaves-drift')}
      ${tag(780, GROUND + 20, 'The Sibyl of Cumae')}${bubbleSvg('A riddle: what has a mouth, but never eats? …A river!', 600, 440)}`,
    arrive: () => { if (!hearing()) { windSound(.1, .3); [62, 65, 69].forEach((m, k) => tone(m, .6 + k * .35, 1.4, .3)); } },
  } });

/* ---------- the opening pictures ---------- */
const coverShip = (o) => at(500, 168, .9, deckShip(o));
Object.assign(COVERS, {
  massalia: { sky: ['#7cc4ee', '#fdeecb'], mood: 'happy', prop: 'oar', back: () => `${jcloud(60, 30, 1.5)}${gullPic(300, 60, 1.4)}${seaBand(300, '#3f7fb4', '#bcd8ec')}<path d="M-20 300 C40 230 160 220 250 300 Z" fill="#b4b88a" stroke="${BEAST_INK}" stroke-width="3"/>${coverShip({ sail: '#fbf3dc', stripe: '#3f6fa8', emblem: sealSail })}`, front: () => `${at(175, 430, 1.2, worker(0, 0, 1, { tunic: '#f3e2b4', trim: '#3f6fa8', hair: '#3b2a1d', beard: '#3b2a1d', arms: ARMS_HOLDUP, hold: [null, fireBowl] }))}` },
  cyrene: { sky: ['#7cc4ee', '#fdeecb'], mood: 'happy', prop: null, back: () => `${jcloud(60, 30, 1.5)}${seaBand(300, '#3f7fb4', '#bcd8ec')}<path d="M-20 300 C60 200 200 190 300 300 Z" fill="#9a8a7a" stroke="${BEAST_INK}" stroke-width="3"/>${coverShip({ sail: '#fbf3dc', stripe: '#e0a82a' })}`, front: () => `${at(150, 430, 1.2, battus(0, 0, 1, ['M-18 -128 L-38 -150 L-34 -176', 'M18 -128 L36 -104 L30 -80']))}<text x="150" y="190" text-anchor="middle" class="bubble-text" style="font-size:30px">B-b-b…</text>` },
  syracuse: { sky: ['#7cc4ee', '#fdeecb'], mood: 'happy', prop: 'oar', back: () => `${jcloud(60, 30, 1.5)}${seaBand(300, '#3f7fb4', '#bcd8ec')}${at(160, 300, 1, hillCity(0, 0, { ts: .7 }))}${coverShip({ sail: '#fbf3dc', stripe: '#b8322a' })}`, front: () => `${corPot(880, 430, 1.6)}${corPot(950, 430, 1.3)}` },
  tartessos: { sky: ['#7cc4ee', '#fdeecb'], mood: 'happy', prop: 'oar', back: () => `${jcloud(60, 30, 1.5)}${seaBand(300, '#3f7fb4', '#bcd8ec')}${templePic(150, 300, 1.4)}${coverShip({ sail: '#fbf3dc', stripe: '#3f8a5a' })}`, front: () => `${at(140, 430, 1.2, kolaios(0, 0, 1, ['M-18 -126 L-40 -150 L-46 -180', 'M18 -126 L36 -104 L30 -80']))}` },
  cumae: { sky: ['#7cc4ee', '#fdeecb'], mood: 'happy', prop: 'oar', back: () => `${jcloud(60, 30, 1.5)}${seaBand(300, '#3f7fb4', '#bcd8ec')}${at(160, 300, 1, hillCity(0, 0))}${coverShip({ sail: '#fbf3dc', stripe: '#6a5a8a' })}`, front: () => `${at(140, 430, 1.2, sailorMan(0, 0, 1, { tunic: '#e0b07a', hair: '#1d1712', beard: '#1d1712', arms: ARMS_SHOUT }))}` },
});
