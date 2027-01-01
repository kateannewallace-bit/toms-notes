/* Five Labors from the myths (Katie, 2026-12-17: "the labors for Orpheus's journey (with Note Beast along to help), Theseus and the
   black sail, Persephone's climb and spring, and Circe's island", and "Note Beast and Uncle Cretan Bull").
   - Orpheus: his wife Eurydice died of a snake bite and he went down through the cave at Cape Taenarum. His music won over Charon,
     quieted Cerberus, made Sisyphus sit down on his rock and the ghosts weep, and Hades and Persephone gave Eurydice back (Ovid,
     Metamorphoses 10.1–63; Virgil, Georgics 4.453–503; Apollodorus 1.3.2). The Labor ends with that yes: the sad part after it
     (Orpheus looking back) is left out.
   - Theseus and the black sail: Theseus sailed from Crete with Ariadne, who stayed on Naxos and married Dionysus; on Delos they danced
     the Crane Dance, winding like the Labyrinth; Aegeus had asked for a white sail if his son was safe, and they forgot (Plutarch,
     Theseus 17, 20–22; Catullus 64). Here Note Beast remembers just in time, and Aegeus is overjoyed: the sad old ending is left out.
   - Persephone: Hades gave her pomegranate seeds before Hermes led her up from the Underworld; Demeter's grief had stopped anything
     growing, and when her daughter came home, the fields came back (Homeric Hymn to Demeter 2.334–495; Ovid, Metamorphoses 5.385–571).
     Their great temple was at Eleusis.
   - Circe: Odysseus's men found her house in the woods of Aeaea, among tame lions and wolves, with Circe singing at her loom; she
     turned them into pigs who still thought like men. Hermes gave Odysseus moly, with a black root and a white flower, so her potion
     failed; then she turned the pigs back, younger and taller than before, and they feasted for a year (Odyssey 10.135–468).
   - Uncle Cretan Bull: Poseidon's white bull from the sea ran wild on Crete; Herakles caught it, as his seventh labor, and shipped it
     to Greece (Apollodorus 2.5.7; Diodorus 4.13.4). The fire is Katie's: in the old stories the fire-breathing bulls belong to King
     Aeetes. Crete's sights: Talos the bronze giant who walked round the island three times a day (Apollodorus 1.9.26), olive groves
     and the great storage jars (pithoi), the palace of Knossos with its red columns, the Bull-Leaping Fresco, and the Dikte cave where
     baby Zeus was hidden (Hesiod, Theogony 477–484). Note Beast is little here: a smaller Note Beast, called "little Note Beast".
   Same rules as always: whole bodies, true sizes, everyone named, nobody hurt, and each ending stays hidden until it's reached. */

/* ---------- shared ---------- */
const mLaurel = (c = '#4f8a3a') => `<path d="M-19 -172 C-8 -184 8 -184 19 -172" fill="none" stroke="${c}" stroke-width="5"/><path d="M-16 -176 l-7 -5 M-8 -180 l-4 -7 M8 -180 l4 -7 M16 -176 l7 -5" stroke="${c}" stroke-width="4"/>`;
const mLyre = () => `<g transform="translate(8 -10) scale(.95)"><path d="M-14 0 C-30 -18 -26 -44 -14 -56 M14 0 C30 -18 26 -44 14 -56" fill="none" stroke-width="8"/><path d="M-14 0 C-30 -18 -26 -44 -14 -56 M14 0 C30 -18 26 -44 14 -56" fill="none" stroke="#e0b34a" stroke-width="4.5"/><path d="M-20 -50 H20" stroke-width="6"/><path d="M-20 -50 H20" stroke="#a87b4a" stroke-width="3"/><path d="M-16 0 H16 C14 12 -14 12 -16 0 Z" fill="#a87b4a"/><path d="M-6 -48 V2 M0 -48 V2 M6 -48 V2" stroke="#fff" stroke-width="1.4"/></g>`;
const ARMS_LYRE = ['M-18 -126 L-30 -100 L-8 -98', 'M18 -126 L32 -104 L10 -112'];
// a hand-held torch for the walker (drawn at its hand) and its glow
const mTorch = `<g transform="translate(6 -10)"><circle cx="0" cy="-60" r="34" fill="#ffd060" fill-opacity=".22" stroke="none"/><path d="M0 44 V-30" stroke-width="12"/><path d="M0 44 V-30" stroke="#8a5a2b" stroke-width="7"/><path d="M-10 -28 H10 L7 -40 H-7 Z" fill="#5b3418"/><g class="flame"><path d="M0 -38 C-18 -52 -10 -74 0 -90 C10 -74 18 -52 0 -38 Z" fill="#f3a33a"/><path d="M0 -44 C-7 -52 -4 -62 0 -70 C4 -62 7 -52 0 -44 Z" fill="#ffe27a" stroke="none"/></g></g>`;
const orpheus = (x, y, s, arms = ARMS_LYRE) => worker(x, y, s, { tunic: '#f3ecd9', trim: '#3f6fa8', belt: '#3f6fa8', hair: '#6b3a1a', beard: '#6b3a1a', hat: mLaurel(), back: capeBack('#3f6fa8'), arms, hold: [mLyre(), null] });
const eurydice = (x, y, s, arms) => dame(x, y, s, { gown: '#e8eef8', trim: '#8fb3cf', hair: '#c9883a', long: 60, hat: mLaurel('#e0607a'), arms });
// Hermes for the full-size cast: a winged traveller's hat and his herald's staff with two snakes
const mHermesHat = '<path d="M-28 -168 C-24 -186 24 -186 28 -168 C10 -174 -10 -174 -28 -168 Z" fill="#c9a14a"/><path d="M-22 -178 C-36 -190 -40 -202 -32 -204 C-30 -194 -24 -188 -18 -184 Z M22 -178 C36 -190 40 -202 32 -204 C30 -194 24 -188 18 -184 Z" fill="#fff"/>';
const mCaduceus = `<g transform="scale(1.5)">${caduceus}</g>`;
const hermesBig = (x, y, s, arms = ['M-18 -126 L-36 -150 L-38 -176', 'M18 -126 L36 -104 L30 -80']) => worker(x, y, s, { tunic: '#cfe6f5', trim: '#c9a14a', hair: '#7a4a2a', hat: mHermesHat, arms, hold: [mCaduceus, null],
  feet: '<path d="M-24 2 C-24 -10 -2 -10 -2 2 Z M2 2 C2 -10 24 -10 24 2 Z" fill="#8a5a2b"/><path d="M-26 -6 l-10 -8 l4 10 Z M26 -6 l10 -8 l-4 10 Z" fill="#fff"/>' });
const hadesWave = (x, y) => `${ironThrone(x, y, 1.35)}${seated(x, y, { s: 1.35, robe: '#3a3152', trim: '#8a8a9a', hair: '#1d1712', beard: '#1d1712', hat: crown('#8a8a9a'), hold: '<circle r="7" fill="#b3261e"/><path d="M-2 -7 l2 -4 l2 4" fill="#b3261e"/>' })}`;
const zzz = (x, y) => `<g class="zzz"><text x="${x}" y="${y}" class="bubble-text">z</text><text x="${x + 16}" y="${y - 18}" class="bubble-text">z</text><text x="${x + 34}" y="${y - 40}" class="bubble-text">Z</text></g>`;
// a cave inside the world: a dark wall from x0 on, a jagged roof with stalactites, so the sky never shows down there
const caveWall = (x0, x1, c = '#3a3152', edge = '#2a2338') => { const roof = []; for (let x = x0; x <= x1; x += 60) roof.push(`${x} ${34 + ((x / 60) % 3) * 12}`);
  return `<path d="M${x0} -60 H${x1} V${GROUND} H${x0} Z" fill="${c}"/><path d="M${x0} -60 L${roof.join(' L')} L${x1} -60 Z" fill="#2a2338" stroke="${edge}" stroke-width="3"/>${Array.from({ length: Math.floor((x1 - x0) / 230) }, (_, k) => stalactite(x0 + 120 + k * 230, 50, 26 + (k * 37) % 50)).join('')}`; };
// the mountain the cave goes into: it rises off the top of the picture, so the dark inside starts behind solid rock
const caveMouth = (x) => `<g stroke="${BEAST_INK}" stroke-width="3" stroke-linejoin="round"><path d="M${x - 220} ${GROUND} C${x - 200} ${GROUND - 170} ${x - 80} ${GROUND - 250} ${x + 40} ${GROUND - 262} C${x + 140} ${GROUND - 272} ${x + 200} -10 ${x + 240} -60 H${x + 420} C${x + 360} 20 ${x + 300} 60 ${x + 260} 60 L${x + 40} ${GROUND} Z" fill="#8a7a6a"/><path d="M${x - 120} ${GROUND} C${x - 116} ${GROUND - 110} ${x - 40} ${GROUND - 150} ${x + 40} ${GROUND - 150} V${GROUND} Z" fill="#1d1822"/></g>`;

/* ========== Orpheus ========== */
const OR = { cave: 950, sA: 1420, sB: 1760 };
const orOnFerry = x => x >= OR.sA && x < OR.sB;
const charonStand = (x) => jg(x, GROUND, 1.2, `<path d="M-14 0 L-10 -100 C-4 -118 18 -118 22 -100 L28 0 Z" fill="#2c2733"/><path d="M-6 -96 C-8 -134 30 -134 28 -96 Z" fill="#16121c"/><circle cx="10" cy="-104" r="9" fill="#cfc6b8"/><path d="M2 -100 C2 -88 18 -88 18 -100 C14 -96 6 -96 2 -100 Z" fill="#eee"/><path d="M-20 -60 L-24 10" stroke="#5b3922" stroke-width="5"/>`);
JOURNEYS.orpheus = {
  intro: 'Orpheus sings so beautifully that even the rocks listen. But his wife Eurydice has gone down to the Underworld. Note Beast is going with him to help bring her back!',
  title: 'Note Beast Helps Orpheus', aria: 'Note Beast with a torch, walking beside Orpheus and his lyre down into the Underworld, across the river Styx and past Cerberus to the palace of Hades',
  sky: ['#86c4ea', '#f3eccd'], sight: 'The palace of Hades is in sight!', done: 'Note Beast helped Orpheus win back Eurydice!', mood: 'nervous',
  walkerAt: p => !orOnFerry(travelerX(p)),
  travelerKey: p => { const x = travelerX(p); return p >= 1 ? 'home' : orOnFerry(x) ? 'ferry' : x >= OR.cave ? 'torch' : 'walk'; },
  traveler: p => { const k = JOURNEYS.orpheus.travelerKey(p);
    if (k === 'ferry') return `${orpheus(190, 262, .8)}${ferrySvg()}`;
    const nb = k === 'home' ? walkerSvg('', { pose: 'up' }) : k === 'torch' ? walkerSvg('', { pose: 'reach', hold: mTorch }) : walkerSvg();
    return `${orpheus(236, GROUND, .84)}${nb}`; },
  beats: [[320, 'or1', 'Orpheus! His music makes even the rocks listen.', () => panTune(.1)],
    [560, 'or2', 'A snake bit his wife Eurydice, and she went down to the Underworld.'],
    [OR.cave - 40, 'or3', 'The cave at Cape Taenarum: a door to the Underworld. Light the torch!', () => footsteps(.1, true)],
    [1240, 'or4', 'The river Styx, and Charon the ferryman. Orpheus plays for him…', () => panTune(.1)],
    [OR.sA, 'or5', 'Charon loves the music. All aboard!', () => splash(.1)],
    [1950, 'or6', 'Cerberus! Three heads, three big growls…', () => grunt('sad', .1)],
    [2150, 'hit1', 'Orpheus plays a lullaby… Cerberus lies down to listen. Shh!', () => panTune(.1)],
    [2420, 'or8', 'Sisyphus stops pushing his rock and sits down to listen!'],
    [2700, 'or9', 'The ghosts come close. The music is so lovely, they cry!'],
    [2980, 'or10', 'The Asphodel Meadows. Pale flowers, everywhere.'],
    [3200, 'or11', 'The palace of Hades. Orpheus sings his sweetest song…', () => panTune(.1)]],
  world: () => `${groundSvg(0, '#a9c46a', '#7f9a48')}
    <path d="M-300 ${GROUND - 70} C-100 ${GROUND - 130} 200 ${GROUND - 120} 420 ${GROUND - 60} L420 ${GROUND} H-300 Z" fill="#c9c08a" stroke="#a8a070" stroke-width="3"/>${jcloud(200, 30)}${gullPic(520, 60)}
    ${olive(150, GROUND, 1)}${tag(320, GROUND + 28, 'Orpheus with his lyre')}${rock(470, GROUND, 1.6)}${rock(520, GROUND, 1)}${musicNotes(430, 150)}
    ${tag(700, GROUND + 28, 'Cape Taenarum')}
    ${caveWall(OR.cave - 30, 4400)}${caveMouth(OR.cave)}${groundSvg(0, '#6e6488', '#463e5c', OR.cave - 30, 4400)}
    ${torch(1120, GROUND)}${torch(1340, GROUND)}
    <path d="M${OR.sA - 40} ${GROUND - 8} H${OR.sB + 40} V${GROUND + 70} H${OR.sA - 40} Z" fill="#2b4a5a" stroke="#1a2c36" stroke-width="3"/>${glints(OR.sA, OR.sB, GROUND + 4, GROUND + 40, '#5f8aa0')}
    ${tag((OR.sA + OR.sB) / 2, GROUND + 56, 'The river Styx', true)}
    <g class="or-charon">${charonStand(1300)}${tag(1300, GROUND + 28, 'Charon the ferryman', true)}</g>
    ${foe(1, `${cerberus(2240, GROUND, .95)}`, `${cerberus(2240, GROUND, .95, 'cerberus happy-dog')}${musicNotes(2160, 90)}`, POW(2100, 70, 'Shh!', '#d6e6ff'))}${tag(2240, GROUND + 28, 'Cerberus', true)}
    ${rock(2600, GROUND, 3, '#7a7092')}${seated(2600, GROUND - 80, { s: 1.5, robe: '#c9b89a', hair: '#5b3418', beard: '#5b3418' })}${tag(2600, GROUND + 28, 'Sisyphus and his rock', true)}
    ${shade(2850, GROUND - 10)}${shade(2920, GROUND - 24, .9)}${shade(3000, GROUND - 6, 1.1)}${tag(2930, GROUND + 28, 'Ghosts (called shades)', true)}
    ${[3080, 3140, 3210, 3270, 3340, 3420].map(x => asphodel(x, GROUND)).join('')}<text x="3250" y="${GROUND - 120}" text-anchor="middle" class="place-name small light">The Asphodel Meadows</text>
    ${torch(3500, GROUND)}${templePic(3800, GROUND, 1.3).replace(/#f3ecd9|#f6efe0/g, '#8a8298')}${torch(4000, GROUND)}`,
  arrival: () => `${torch(520, GROUND)}
    ${eurydice(640, GROUND, .84, ['M-18 -128 L-40 -150 L-42 -176', 'M18 -128 L40 -150 L42 -176'])}
    ${ironThrone(780, GROUND, 1.35)}${seated(780, GROUND, { s: 1.35, robe: '#3a3152', trim: '#8a8a9a', hair: '#1d1712', beard: '#1d1712', hat: crown('#8a8a9a'), hold: staffOf('<path d="M-7 0 V-14 M7 0 V-14 M-7 0 H7" fill="none" stroke="#c9c4b4" stroke-width="3"/>', 60, '#8a8a9a') })}
    ${ironThrone(905, GROUND, 1.25)}${seated(905, GROUND, { s: 1.25, robe: '#7a2a3a', trim: '#e0b34a', hair: '#3b2a1d', longHair: true, hat: wreath('#e0607a'), hold: '<circle r="8" fill="#b3261e"/><path d="M-2 -8 l2 -4 l2 4" fill="#b3261e"/>' })}
    ${cerberus(985, GROUND, .45, 'cerberus happy-dog')}
    ${tag(640, GROUND + 20, 'Eurydice', true)}${tag(780, GROUND + 20, 'Hades', true)}${tag(905, GROUND + 20, 'Persephone', true)}
    ${bubbleSvg('Hades says YES! Eurydice can go home!', 720, 400)}`,
  arrive: () => { if (!hearing()) { panTune(.1); cheerSnd(.8); } },
  step: () => onStepOr(),
};
const onStepOr = () => orOnFerry(travelerX(walkProgress())) ? splash(.3) : footsteps(.35, travelerX(walkProgress()) >= OR.cave);

/* ========== Theseus and the Black Sail ========== */
const BSL = { sail: 900, land: 3050, swap: 2600 };
const mHelmet = '<path d="M-21 -160 C-22 -198 22 -198 21 -160 L16 -158 C16 -186 -16 -186 -16 -158 Z" fill="#d4a640"/><path d="M-24 -180 C-12 -212 18 -214 32 -184 C16 -193 -6 -193 -24 -180 Z" fill="#b8322a"/>';
const theseusMan = (x, y, s, arms) => worker(x, y, s, { tunic: '#b8322a', trim: '#f3c94a', belt: '#8a5a2b', hair: '#3b2a1d', hat: mHelmet, back: capeBack('#8a2019'), arms });
const aegeus = (x, y, s, arms) => kingElder(x, y, s, { robe: '#3f6fa8', arms });
const craneDancers = (x, y, s) => jg(x, y, s, `<path d="M-150 -80 C-90 -96 -40 -60 0 -80 C40 -100 90 -64 150 -80" fill="none" stroke="#e0b34a" stroke-width="3" stroke-dasharray="6 6"/>${[-150, -90, -30, 30, 90, 150].map((d, k) => k % 2 ? dame(d, 0, .6, { gown: ['#f3e2b4', '#cfe6f5', '#f0c0c8'][k % 3], hair: '#3b2a1d', arms: ARMS.out }) : worker(d, 0, .6, { tunic: ['#cfe6f5', '#f3e2b4', '#e0b07a'][k % 3], hair: '#3b2a1d', arms: ARMS.out })).join('')}`);
const sounion = (x) => `<path d="M${x - 140} 246 C${x - 120} 150 ${x - 60} 90 ${x + 20} 80 C${x + 100} 80 ${x + 140} 140 ${x + 170} 246 Z" fill="#b4a888" stroke="${BEAST_INK}" stroke-width="3"/>`;
JOURNEYS.blacksail = colonyVoyage({ sail: BSL.sail, land: BSL.land,
  ship: x => x >= BSL.swap ? { sail: '#fbf8ee', stripe: '#3f6fa8' } : { sail: '#2a2630', stripe: '#1d1822' },
  shipKey: x => (x >= BSL.swap ? 'w' : 'b') + (x < 1150 ? 'a' : ''),
  aboard: x => `${theseusMan(190, 203, .64, x >= BSL.swap && x < BSL.swap + 300 ? ARMS_SHOUT : ['M-18 -126 L-36 -104 L-30 -80', 'M18 -126 L36 -146 L46 -170'])}${x < 1150 ? dame(410, 203, .64, { gown: '#e0506a', trim: '#f3c94a', hair: '#3b2a1d', long: 64, hat: goldBand }) : ''}`,
  def: {
    intro: 'Theseus beat the Minotaur in the Labyrinth! Now he’s sailing home to his father in Athens, and Note Beast is coming too. But Theseus has forgotten something important…',
    title: 'Theseus and the Black Sail', aria: 'Note Beast sailing home with Theseus from Crete past Naxos and Delos to Athens, under a black sail',
    sight: 'Athens is in sight!', done: 'Note Beast changed the sail and made King Aegeus happy!',
    beats: [[320, 'bs1', 'Knossos, on Crete. Theseus beat the Minotaur! Home to Athens!', () => cheerSnd(.1)],
      [620, 'bs2', 'Princess Ariadne comes too. But look: the sail is BLACK.'],
      [BSL.sail, 'go-sail', 'They set off… with the black sail still up.', () => splash(.1)], [1000, 'fx-day', ''],
      [1150, 'bs4', 'Naxos. Ariadne stays here: Dionysus asks her to be his queen!'],
      [1450, 'fx-dusk', 'The sun goes down over the sea.'],
      [1650, 'bs6', 'Delos! Everyone dances the Crane Dance, winding like the Labyrinth.', () => panTune(.1)],
      [1900, 'fx-night', 'A starry night. Everyone is so happy, they forget something…'],
      [2150, 'fx-dawn', 'Sunrise! Athens is close now.'],
      [2350, 'bs9', 'Oh no! King Aegeus said: put up a WHITE sail if Theseus is safe!'],
      [BSL.swap, 'hit1', 'Note Beast to the rescue! Down with the black sail, up with the white!', () => whoosh(.1)],
      [2750, 'fx-day', ''],
      [2880, 'bs12', 'King Aegeus sees the white sail on the cliff. He’s jumping for joy!', () => cheerSnd(.1)],
      [BSL.land, 'go-land', 'Phaleron, the harbour of Athens. Home!', () => footsteps(.1)]],
    far: () => `<path d="M1600 210 C1700 150 1800 140 1900 160 C2000 140 2100 170 2200 210 Z" fill="#a8b4a0" stroke="#8a9a80" stroke-width="3"/>`,
    world: () => { const [s1, s2] = seas(BSL.sail - 120, BSL.land + 200);
      return `${jcloud(300, 24)}${jcloud(1300, 18, .9)}${s1}${s2}
        ${landTo(BSL.sail - 300)}${knossosPal(260, GROUND)}${tag(260, GROUND + 28, 'Knossos')}
        ${theseusMan(560, GROUND, .86, ['M-18 -126 L-36 -150 L-34 -182', 'M18 -126 L36 -104 L30 -80'])}${tag(560, GROUND + 28, 'Theseus')}
        ${pier(BSL.sail - 400)}${shipWaiting(BSL.sail, { sail: '#2a2630', stripe: '#1d1822' })}
        ${isle(1440, 300, 90, '#a8c48a')}${palm(1380, 152, 70)}${dionysus(1450, 152, .42)}${dame(1505, 152, .42, { gown: '#e0506a', trim: '#f3c94a', hair: '#3b2a1d', long: 64, hat: goldBand, arms: ARMS.up })}${tag(1440, 268, 'Naxos: Dionysus and Ariadne', true)}
        ${isle(1960, 460, 62, '#c9c08a')}${palm(1760, 196, 60)}${craneDancers(1975, 184, .72)}${tag(1960, 268, 'Delos: the Crane Dance', true)}
        ${sounion(2920)}${templePic(2920, 84, .5)}
        ${foe(1, `${aegeus(2985, 158, .5, ['M-18 -126 L-36 -150 L-30 -170', 'M18 -126 L36 -104 L30 -80'])}`, `${aegeus(2985, 158, .5, ARMS_SHOUT)}`, POW(BSL.swap + 120, 110, 'SWAP!', '#fff6c4'))}${tag(2950, 236, 'King Aegeus watching', true)}
        ${landFrom(BSL.land, '#b8c47a', '#8a9a52')}${shipLanded(BSL.land, { sail: '#fbf8ee', stripe: '#3f6fa8' })}${olive(3600, GROUND, 1.1)}${olive(3980, GROUND, 1.2)}`; },
    arrival: () => `${theseusMan(620, GROUND, .86, ARMS_SHOUT)}${aegeus(760, GROUND, .9, ['M-18 -126 L-44 -140 L-76 -132', 'M18 -126 L36 -150 L34 -182'])}
      ${worker(880, GROUND, .82, { tunic: '#cfe6f5', hair: '#3b2a1d', arms: ARMS_SHOUT })}${dame(960, GROUND, .8, { gown: '#f3e2b4', hair: '#3b2a1d', arms: ARMS.up })}
      ${tag(620, GROUND + 20, 'Theseus')}${tag(760, GROUND + 20, 'King Aegeus')}${tag(920, GROUND + 20, 'Athenians')}
      ${bubbleSvg('My son is home! Hooray for the WHITE sail!', 720, 420)}`,
    arrive: () => { if (!hearing()) { cheerSnd(.1); grunt('happy', 1); } },
  } });

/* ========== Persephone's climb ========== */
const SP = { up: 1150, top: 1480 };
const persephone = (x, y, s, arms) => dame(x, y, s, { gown: '#f07ab0', trim: '#fff', hair: '#e0b04a', long: 66, arms, hat: [-16, -8, 0, 8, 16].map(d => `<circle cx="${d}" cy="${-178 + Math.abs(d) * .3}" r="4.5" fill="${['#fff', '#f3c94a', '#e0607a'][Math.abs(d / 8) % 3]}"/>`).join('') });
const lamb = (x, s = .8, flip) => `<g class="sp-lamb">${sheep(x, GROUND, s * 1.6, flip)}</g>`;
const wheatRow = (x0, x1) => `<g>${Array.from({ length: Math.floor((x1 - x0) / 16) }, (_, k) => { const x = x0 + k * 16, h = 60 + (k * 13) % 24; return `<path d="M${x} ${GROUND} V${GROUND - h}" stroke="#c9962a" stroke-width="3"/><path d="M${x} ${GROUND - h} c-6 -6 -6 -16 0 -24 c6 8 6 18 0 24 Z" fill="#e8c04a" stroke="${BEAST_INK}" stroke-width="1.5"/>`; }).join('')}</g>`;
const flowersRow = (x0, x1) => Array.from({ length: Math.floor((x1 - x0) / 34) }, (_, k) => blossom(x0 + k * 34, GROUND - 6 - (k % 3) * 4, ['#e0607a', '#f3c94a', '#fff', '#c070d0'][k % 4], 6)).join('');
const snowCap = (x0, x1) => `<path d="M${x0} ${GROUND + 2} ${Array.from({ length: Math.floor((x1 - x0) / 80) }, (_, k) => `Q${x0 + k * 80 + 40} ${GROUND - 12} ${x0 + k * 80 + 80} ${GROUND + 2}`).join(' ')} V${GROUND + 12} H${x0} Z" fill="#f4f8fc" stroke="#c4d4e4" stroke-width="2"/>`;
JOURNEYS.spring = {
  intro: 'Persephone lives in the Underworld with Hades for part of each year. Now it’s time for her to go home to her mother, Demeter. Note Beast is walking with her!',
  title: 'Note Beast and Persephone’s Climb', aria: 'Note Beast walking with Persephone up from the Underworld into a cold grey world, where flowers, lambs and wheat come back as she passes, to Eleusis',
  sky: ['#7cc4ee', '#f4f0d8'], sight: 'Eleusis is in sight!', done: 'Note Beast brought Persephone home, and spring came back!', mood: 'happy',
  travelerKey: p => p >= 1 ? 'home' : travelerX(p) < SP.top ? 'dark' : 'walk',
  traveler: p => { const k = JOURNEYS.spring.travelerKey(p);
    return `${persephone(236, GROUND, .82, k === 'home' ? ARMS.up : ['M-18 -128 L-34 -104 L-30 -80', 'M18 -128 L34 -104 L30 -80'])}${k === 'home' ? walkerSvg('', { pose: 'up' }) : k === 'dark' ? walkerSvg('', { pose: 'reach', hold: mTorch }) : walkerSvg()}`; },
  beats: [[320, 'sp1', 'The Underworld. Hades waves goodbye to Persephone.'],
    [560, 'sp2', 'She eats a few pomegranate seeds. So she’ll come back next winter.'],
    [820, 'sp3', 'Hermes, with his winged hat, knows the way up.'],
    [SP.up, 'sp4', 'Up, up, up the long dark tunnel…', () => footsteps(.1, true)],
    [SP.top + 20, 'sp5', 'Daylight! But it’s cold and grey. Demeter is so sad, nothing grows.', () => windSound(.1, .4)],
    [1800, 'hit1', 'Look! Where Persephone walks, the flowers come back!', () => panTune(.1)],
    [2150, 'sp7', 'The snow is melting. Drip, drip, drip!'],
    [2400, 'hit2', 'The trees are blossoming! And here come the lambs!', () => [76, 79, 84].forEach((m, k) => tone(m, k * .2, .5, .25))],
    [2750, 'hit3', 'The wheat grows tall and gold. Spring is here!'],
    [3100, 'sp10', 'Eleusis, and Demeter’s temple. Someone is waiting…']],
  back: () => `<rect class="sp-grey" x="-20" y="-20" width="1040" height="460" fill="#8a96a2"/><circle class="sp-sun" cx="840" cy="70" r="40" fill="#f7d14a" stroke="#e0a82a" stroke-width="4"/>`,
  front: () => `<g class="sp-snow">${Array.from({ length: 30 }, (_, k) => `<circle cx="${(k * 137) % 1000}" cy="${(k * 71) % 300}" r="${2 + k % 3}" fill="#fff" style="animation-delay:-${(k * .23).toFixed(2)}s"/>`).join('')}</g>`,
  world: () => `${groundSvg(0, '#9aa88a', '#7a8870')}
    ${caveWall(-300, SP.top, '#3a3152')}${groundSvg(0, '#6e6488', '#463e5c', -300, SP.up)}
    <path d="M${SP.up} ${GROUND} L${SP.top} ${GROUND - 150} V-60 H${SP.top + 6} V${GROUND + 80} H${SP.up} Z" fill="#544a6c" stroke="#2a2338" stroke-width="3"/>
    ${hadesWave(60, GROUND)}${tag(60, GROUND + 28, 'Hades', true)}${torch(400, GROUND)}
    ${jg(520, GROUND, 1, '<path d="M0 0 C-4 -40 4 -70 0 -100" stroke="#5b3418" stroke-width="10" fill="none"/>' + [[-30, -100], [24, -110], [0, -130], [-14, -80], [30, -84]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="22" fill="#3f6a3a"/>`).join('') + [[-24, -94], [20, -104], [4, -124]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="8" fill="#b3261e"/>`).join(''))}${tag(520, GROUND + 28, 'A pomegranate tree', true)}
    ${hermesBig(860, GROUND, .86)}${tag(860, GROUND + 28, 'Hermes', true)}
    ${torch(1000, GROUND)}${[1200, 1290, 1380].map((x, k) => torch(x, GROUND - (x - SP.up) * .5)).join('')}
    <g class="sp-snowcap">${snowCap(SP.top, 4400)}</g>
    ${foe(1, `${jg(1700, GROUND, .55, bareTree)}`, `${jg(1700, GROUND, .55, bareTree)}${flowersRow(1600, 2100)}`, '')}
    ${foe(2, `${jg(2300, GROUND, .55, bareTree)}${jg(2560, GROUND, .5, bareTree)}`, `${jg(2300, GROUND, .48, bloomTree)}${jg(2560, GROUND, .44, bloomTree)}${lamb(2420)}${lamb(2470, .7, true)}${flowersRow(2200, 2700)}`, '')}
    ${foe(3, `<path d="M2700 ${GROUND} h500" stroke="#9a8a6a" stroke-width="4" stroke-dasharray="8 10"/>`, `${wheatRow(2700, 3200)}`, '')}
    ${tag(3500, GROUND + 28, 'Demeter’s temple at Eleusis')}${templePic(3500, GROUND, 1.4)}${olive(3900, GROUND, 1.2)}`,
  arrival: () => `${flowersRow(520, 1000)}${at(760, GROUND, .9, demeterD(1))}${tag(760, GROUND + 20, 'Demeter')}
    ${jg(930, GROUND, .45, bloomTree)}${lamb(880, .6, true)}
    ${bubbleSvg('Mother! Spring is here!', 330, 260)}`,
  arrive: () => { if (!hearing()) { cheerSnd(.1); grunt('happy', 1); } },
  step: () => footsteps(.35, travelerX(walkProgress()) < SP.top),
};

/* ========== Circe's island ========== */
const CI = { land: 1300 };
const circe = (x, y, s, arms, hold) => dame(x, y, s, { gown: '#7a3a9a', trim: '#f3c94a', hair: '#1d1712', long: 70, hat: goldBand, arms, hold });
const wand = '<path d="M0 0 L22 -40" stroke="#5b3418" stroke-width="4"/><circle cx="22" cy="-40" r="4" fill="#f3c94a"/>';
const moly = `<g transform="translate(4 6)"><path d="M0 40 C-6 50 -2 58 4 62 M0 40 C6 48 10 54 8 62" fill="none" stroke="#1d1712" stroke-width="5"/><path d="M0 40 V-16" stroke="#4f8a3a" stroke-width="4"/><path d="M0 10 c-12 -4 -16 -12 -14 -18 c8 2 12 8 14 18 Z M0 0 c12 -4 16 -12 14 -18 c-8 2 -12 8 -14 18 Z" fill="#4f8a3a"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-26" rx="5" ry="10" fill="#fff" transform="rotate(${a} 0 -18)"/>`).join('')}<circle cx="0" cy="-18" r="4" fill="#f3c94a"/></g>`;
const wolfPic = (x, y, s = 1) => jg(x, y, s, `<path d="M40 -40 C60 -44 66 -30 70 -16" fill="none" stroke-width="8"/><path d="M40 -40 C60 -44 66 -30 70 -16" fill="none" stroke="#8a8a92" stroke-width="5"/><path d="M-30 -2 V-34 M-18 -2 V-34 M22 -2 V-34 M34 -2 V-34" stroke-width="7"/><path d="M-30 -2 V-34 M-18 -2 V-34 M22 -2 V-34 M34 -2 V-34" stroke="#8a8a92" stroke-width="4"/><path d="M-40 -34 C-44 -54 -10 -60 20 -56 C40 -54 46 -44 42 -32 C30 -26 -20 -24 -40 -34 Z" fill="#8a8a92"/><path d="M-36 -44 C-52 -50 -60 -60 -66 -58 L-80 -52 C-76 -46 -66 -44 -58 -42 C-50 -36 -42 -36 -36 -40 Z" fill="#9a9aa2"/><path d="M-50 -54 L-46 -68 L-40 -56 Z" fill="#8a8a92"/><circle cx="-60" cy="-52" r="2.2" fill="${BEAST_INK}" stroke="none"/><path d="M-80 -52 l-3 2" stroke-width="3"/><path d="M-70 -46 C-66 -42 -62 -42 -58 -44" fill="none" stroke="#e0607a" stroke-width="3"/>`);
const loom = (x, y) => jg(x, y, 1, `<path d="M-50 0 L-40 -150 M50 0 L40 -150" stroke-width="8"/><path d="M-50 0 L-40 -150 M50 0 L40 -150" stroke="#a87b4a" stroke-width="5"/><path d="M-48 -146 H48" stroke-width="8"/><path d="M-48 -146 H48" stroke="#a87b4a" stroke-width="5"/><path d="M-38 -140 H38 V-80 H-38 Z" fill="#c070d0"/><path d="M-38 -120 H38 M-38 -100 H38" stroke="#f3c94a" stroke-width="3"/>${[-32, -20, -8, 4, 16, 28].map(d => `<path d="M${d} -80 V-30" stroke="#d9c9a2" stroke-width="1.5"/><circle cx="${d}" cy="-26" r="4" fill="#9a8a7a"/>`).join('')}`);
const circeHouse = (x) => jg(x, GROUND, 1, `<path d="M-140 0 V-130 H140 V0 Z" fill="#c9bca4"/>${Array.from({ length: 12 }, (_, k) => `<path d="M${-130 + (k % 4) * 70} ${-20 - Math.floor(k / 4) * 40} h50" stroke-width="1.5" opacity=".5"/>`).join('')}<path d="M-160 -126 L0 -196 L160 -126 Z" fill="#a8713a"/><path d="M-30 0 V-80 H30 V0 Z" fill="#4a3424"/>`);
JOURNEYS.circe = colonyVoyage({ sail: -2000, land: CI.land,
  ship: x => ({ sail: '#fbf3dc', stripe: '#b8322a' }),
  aboard: x => `${odysseus(190, 203, .64, { arms: ['M-18 -126 L-36 -104 L-26 -80', 'M18 -126 L40 -140 L58 -150'] })}${sailorMan(410, 203, .64, { arms: ['M-18 -126 L-36 -104 L-26 -80', 'M18 -126 L36 -104 L28 -80'] })}`,
  walker: (x, home) => home ? walkerSvg('', { pose: 'up' }) : x >= 1820 ? walkerSvg('', { pose: 'reach', hold: moly }) : walkerSvg(),
  walkKey: x => x >= 1820 ? 'moly' : '',
  def: {
    intro: 'Odysseus’s ship comes to a strange green island. Some of his sailors went off to explore… and they haven’t come back. Note Beast is going to find them!',
    title: 'Note Beast on Circe’s Island', aria: 'Note Beast landing on the island of Aeaea, meeting tame lions and wolves and Hermes, to the house of the enchantress Circe',
    sight: 'Circe’s house is in sight!', done: 'Note Beast saved the sailors on Circe’s island!', mood: 'nervous',
    beats: [[420, 'ci1', 'The island of Aeaea. Smoke rises from the trees…', () => splash(.1)],
      [800, 'ci2', 'Some sailors went to look. They haven’t come back!'],
      [CI.land, 'go-land', 'Land! Into the woods to find them.', () => footsteps(.1)],
      [1530, 'ci4', 'Lions and wolves! But they wag their tails like puppies…', () => grunt('sad', .1)],
      [1820, 'ci5', 'Hermes! He gives Note Beast a magic plant: moly. Black root, white flower.'],
      [2120, 'ci6', 'Circe’s house. She sings as she weaves at her loom.', () => panTune(.1)],
      [2420, 'ci7', 'Oink! The sailors are PIGS now! But they still think like sailors.', () => grunt('sad', .1)],
      [2600, 'hit1', 'Circe’s magic drink, and a wave of her wand… POOF! Nothing happens!', () => whoosh(.1)],
      [2840, 'ci9', 'Circe is amazed. “The moly! You must be very clever!”'],
      [3060, 'hit2', 'She turns the pigs back into sailors: taller and younger than before!', () => cheerSnd(.1)]],
    world: () => { const [s1, s2] = seas(-400, CI.land + 200);
      return `${jcloud(300, 24)}${s1}${s2}${isle(900, 520, 120, '#5f8a3a', '#3f6a2a')}${smoke(900, 40, .7, '#9a9aa2')}${tag(900, 268, 'Aeaea', true)}
        ${landFrom(CI.land, '#7fa860', '#55804a')}${shipLanded(CI.land, { sail: '#fbf3dc', stripe: '#b8322a' })}
        ${oak(1460, GROUND, 1.1, '#3f6a3a')}${cypress(1960, GROUND, 110)}
        ${lionPic(1600, GROUND, .9)}${wolfPic(1820, GROUND, .9)}${tag(1710, GROUND + 28, 'A tame lion and a tame wolf')}
        ${hermesBig(2060, GROUND, .86, ['M-18 -126 L-36 -150 L-38 -176', 'M18 -126 L-6 -110 L-30 -100'])}${tag(2060, GROUND + 28, 'Hermes')}
        ${oak(2200, GROUND, 1.2, '#3f6a3a')}${circeHouse(2470)}${smoke(2500, 30, .5, '#9a9aa2')}${loom(2660, GROUND)}
        ${foe(1, circe(2850, GROUND, .86, ['M-18 -128 L-40 -112 L-60 -118', 'M18 -128 L36 -104 L30 -80'], [kylixCup, null]), circe(2850, GROUND, .86, ['M-18 -128 L-40 -152 L-44 -178', 'M18 -128 L40 -152 L44 -178'], [wand, null]), POW(2800, 70, 'POOF!', '#e8d0ff'))}${tag(2850, GROUND + 28, 'Circe')}
        <path d="M2990 ${GROUND} V${GROUND - 50} M3290 ${GROUND} V${GROUND - 50} M2990 ${GROUND - 40} H3290 M2990 ${GROUND - 20} H3290" stroke="#8a5a2b" stroke-width="6"/>
        ${foe(2, `${pigPic(3050, GROUND, .9)}${pigPic(3140, GROUND, .8)}${pigPic(3230, GROUND, .9)}`, `${[3050, 3140, 3230].map((x, k) => sailorMan(x, GROUND, .9, { tunic: ['#8fb3cf', '#e0b07a', '#cfe6f5'][k], arms: ARMS_SHOUT })).join('')}`, POW(3140, 80, 'POOF!', '#e8d0ff'))}${tag(3140, GROUND + 28, 'The sailors')}
        ${oak(3500, GROUND, 1.3, '#3f6a3a')}${cypress(3900, GROUND, 120)}`; },
    arrival: () => `${feastTable(640, GROUND, 170)}${circe(780, GROUND, .86, ['M-18 -128 L-40 -112 L-56 -118', 'M18 -128 L36 -104 L30 -80'])}${odysseus(560, GROUND, .86, { arms: ARMS_SHOUT })}
      ${sailorMan(890, GROUND, .86, { tunic: '#8fb3cf', arms: ARMS_SHOUT })}${sailorMan(975, GROUND, .84, { tunic: '#e0b07a', arms: ARMS_SHOUT })}
      ${tag(560, GROUND + 20, 'Odysseus')}${tag(780, GROUND + 20, 'Circe')}${tag(930, GROUND + 20, 'The sailors')}
      ${bubbleSvg('Stay and feast with me for a whole year!', 720, 400)}`,
    arrive: () => { if (!hearing()) { cheerSnd(.1); grunt('happy', 1); } },
  } });

/* ========== Note Beast and Uncle Cretan Bull ========== */
// Little Note Beast himself is calf() in journeys12.js
// Uncle Cretan Bull: Poseidon's great white bull, facing left, feet at y 0. Redrawn 2026-12-27 (Katie: "imposing and strong, but also seem like
// a gentle and friendly uncle to Note Beast, and have more detail"): a real bull's hump, deep chest, dewlap and heavy haunches, sweeping
// ridged horns like the bulls of Minoan Crete, a curly forelock and cloven hooves, with soft eyes and a smile.
// o.mood 'kind' or 'fierce'; o.fire for flames from his nose, o.smoke for puffs, o.bell for a bronze bell like Little Note Beast's, o.feet for stained feet
const uncleBull = (x, y, s, o = {}) => {
  const coat = '#f5f0e6', shade = '#ddd4c4', far = '#cfc5b4', line = '#c3b7a3', kind = o.mood === 'kind';
  const hoof = (a, b, c) => `${o.feet ? `<path d="M${a + 1} -34 H${b - 1} L${b - 2} -9 H${a + 1} Z" fill="${o.feet}" stroke="none"/>` : ''}<path d="M${a + 1} -10 H${b} L${b + 3} 2 H${a - 9} C${a - 9} -3 ${a - 4} -7 ${a + 1} -10 Z" fill="${c}"/><path d="M${a + 5} -8 L${a + 2} 2" stroke="#8a7460" stroke-width="2"/><path d="M${b - 1} -15 l5 3 l-5 2 Z" fill="${c}" stroke-width="2"/>`;
  const fore = (d, c, h) => `<g transform="translate(${d} 0)"><path d="M-108 -108 C-110 -84 -100 -66 -96 -52 C-98 -44 -96 -38 -92 -34 L-91 -9 H-65 L-65 -34 C-60 -40 -60 -48 -60 -54 C-50 -68 -42 -88 -48 -112" fill="${c}"/>${hoof(-91, -65, h)}<path d="M-92 -46 q10 6 22 2" fill="none" stroke="${line}" stroke-width="3"/></g>`;
  const hind = (d, c, h) => `<g transform="translate(${d} 0)"><path d="M44 -108 C44 -84 60 -68 78 -60 C88 -54 90 -48 88 -42 L80 -9 H106 L110 -36 C118 -44 122 -52 120 -62 C130 -82 130 -108 120 -128" fill="${c}"/>${hoof(80, 106, h)}<path d="M94 -50 q8 -2 14 -8" fill="none" stroke="${line}" stroke-width="3"/></g>`;
  return jg(x, y, s, `
  <path d="M116 -142 C140 -128 142 -88 132 -56" fill="none" stroke-width="11"/><path d="M116 -142 C140 -128 142 -88 132 -56" fill="none" stroke="${shade}" stroke-width="6"/><path d="M132 -62 C120 -48 120 -30 128 -20 L132 -28 L136 -18 C146 -30 146 -50 132 -62 Z" fill="#8a7a6a"/><path d="M131 -52 C128 -42 128 -34 130 -28" fill="none" stroke="#6a5a4a" stroke-width="2"/>
  ${hind(-28, far, '#3a2a1e')}${fore(30, far, '#3a2a1e')}
  <path d="M-118 -166 C-106 -192 -78 -206 -50 -198 C-26 -190 -10 -172 20 -170 C52 -168 78 -178 100 -166 C124 -152 132 -122 124 -94 C120 -80 108 -72 92 -72 C64 -66 40 -60 10 -60 C-20 -60 -44 -54 -72 -54 C-92 -50 -112 -52 -120 -66 C-130 -78 -136 -92 -138 -104 Z" fill="${coat}"/>
  <path d="M-116 -64 C-98 -76 -70 -72 -40 -78 C0 -84 40 -82 88 -90 C70 -68 40 -60 10 -60 C-20 -60 -44 -54 -72 -54 C-92 -50 -108 -52 -116 -64 Z" fill="${shade}" stroke="none"/>
  <path d="M-92 -186 C-72 -176 -56 -160 -48 -136 M-26 -176 C-14 -160 -10 -140 -14 -118 M6 -152 C12 -134 12 -118 6 -102 M26 -152 C32 -134 32 -120 26 -106 M70 -166 C54 -150 46 -130 46 -108" fill="none" stroke="${line}" stroke-width="3.500"/>
  ${hind(0, coat, '#2a1a10')}${fore(0, coat, '#2a1a10')}<path d="M-86 -118 C-76 -128 -62 -126 -56 -116 M-90 -92 C-82 -84 -70 -82 -60 -88 M66 -116 C78 -128 98 -126 106 -110" fill="none" stroke="${line}" stroke-width="3.500"/>
  <path d="M-138 -104 C-140 -86 -132 -66 -120 -58 C-114 -52 -106 -56 -108 -66 C-104 -76 -104 -92 -108 -106 Z" fill="${coat}"/><path d="M-130 -96 C-130 -82 -124 -72 -118 -66 M-120 -100 C-120 -88 -116 -78 -112 -72" fill="none" stroke="${line}" stroke-width="3"/>
  ${o.bell ? `<path d="M-104 -178 C-90 -150 -92 -108 -112 -80" fill="none" stroke-width="10"/><path d="M-104 -178 C-90 -150 -92 -108 -112 -80" fill="none" stroke="#c8382e" stroke-width="5.500"/><g class="uncle-bell"><path d="M-118 -84 C-120 -70 -128 -62 -128 -54 H-98 C-98 -62 -106 -70 -108 -84 Z" fill="#e0a83a"/><path d="M-124 -61 H-102" stroke="#a8741c" stroke-width="2.500"/><circle cx="-113" cy="-50" r="4.500" fill="#8a5a1a" stroke-width="2"/></g>` : ''}
  <path d="M-150 -152 C-152 -176 -164 -192 -190 -200 C-160 -208 -132 -190 -132 -158 Z" fill="#dccda2"/><path d="M-190 -200 C-178 -204 -168 -202 -160 -197 L-170 -189 C-176 -194 -182 -198 -190 -200 Z" fill="#6a5a44"/>
  <path d="M-102 -152 C-114 -166 -140 -164 -152 -150 C-164 -138 -172 -122 -181 -107 C-193 -101 -198 -85 -190 -74 C-181 -63 -160 -61 -146 -67 C-126 -74 -106 -92 -96 -114 C-92 -130 -94 -144 -102 -152 Z" fill="${coat}"/>
  <path d="M-181 -107 C-193 -101 -198 -85 -190 -74 C-181 -63 -160 -61 -148 -66 C-146 -84 -158 -102 -181 -107 Z" fill="#ecd8c8" stroke-width="2.500"/><path d="M-187 -103 C-178 -106 -168 -100 -168 -92 C-172 -84 -186 -82 -194 -88 C-195 -94 -192 -100 -187 -103 Z" fill="#cf968a" stroke-width="2.500"/><ellipse cx="-188" cy="-93" rx="2.600" ry="3.600" fill="${BEAST_INK}" stroke="none"/><ellipse cx="-175" cy="-92" rx="2.800" ry="3.600" fill="${BEAST_INK}" stroke="none"/><path d="M-178 -78 l1 1 M-170 -76 l1 1 M-162 -80 l1 1" stroke="#b08a7a" stroke-width="2.500"/>
  <path d="M-122 -92 C-116 -98 -110 -108 -108 -118 M-164 -118 C-160 -112 -156 -108 -152 -106" fill="none" stroke="${line}" stroke-width="3"/>
  <path d="M-106 -144 C-94 -158 -70 -158 -56 -144 C-66 -130 -90 -124 -104 -132 Z" fill="${coat}"/><path d="M-98 -142 C-88 -150 -74 -150 -66 -143 C-76 -136 -90 -132 -98 -137 Z" fill="#e2b0a2" stroke="none"/><path d="M-96 -140 l10 -3 M-92 -136 l10 -3" stroke="${coat}" stroke-width="2.500"/>
  <path d="M-124 -156 C-120 -182 -128 -204 -156 -220 C-122 -226 -94 -202 -98 -156 Z" fill="#efe2bc"/><path d="M-123 -164 C-116 -160 -106 -160 -99 -164 M-122 -176 C-116 -172 -107 -172 -100 -177 M-124 -188 C-118 -184 -110 -185 -105 -190" fill="none" stroke="#b8a274" stroke-width="3"/><path d="M-156 -220 C-144 -223 -132 -220 -123 -213 L-133 -203 C-140 -210 -148 -216 -156 -220 Z" fill="#6a5a44"/>
  <path d="M-150 -146 C-160 -152 -154 -166 -144 -162 C-144 -172 -128 -174 -126 -164 C-118 -172 -104 -166 -108 -156 C-98 -152 -104 -140 -112 -142 C-114 -134 -126 -134 -128 -141 C-132 -134 -146 -136 -150 -146 Z" fill="#e6d9c0"/><path d="M-144 -150 q4 -6 8 0 M-130 -154 q5 -6 9 0 M-120 -147 q4 -5 8 0 M-137 -142 q3 -4 6 -1" fill="none" stroke="#a8987c" stroke-width="2.500"/>
  ${kind ? `<path d="M-156 -118 C-152 -127 -138 -128 -132 -119 C-137 -111 -150 -110 -156 -118 Z" fill="#fff" stroke-width="2.500"/><circle cx="-145" cy="-118.500" r="5.500" fill="#5a3a22" stroke="none"/><circle cx="-146" cy="-118.500" r="2.800" fill="${BEAST_INK}" stroke="none"/><path d="M-158 -118 C-152 -129 -138 -130 -130 -119" fill="none" stroke-width="4"/><path d="M-154 -109 C-148 -105 -141 -105 -135 -109" fill="none" stroke="${line}" stroke-width="2.500"/><path d="M-158 -132 C-150 -139 -138 -138 -131 -131" fill="none" stroke-width="3.500" stroke="#8a7a62"/><path d="M-184 -78 C-172 -68 -156 -70 -147 -84" fill="none" stroke-width="3.500"/><path d="M-151 -88 q6 0 7 6" fill="none" stroke-width="2.500"/>`
    : `<path d="M-157 -120 L-133 -112 C-138 -106 -150 -107 -157 -120 Z" fill="#fff" stroke-width="2.500"/><circle cx="-145" cy="-113.500" r="4" fill="#d8482a" stroke="none"/><circle cx="-146" cy="-113.500" r="2" fill="${BEAST_INK}" stroke="none"/><path d="M-162 -127 L-130 -114" stroke-width="6"/><path d="M-184 -76 C-172 -80 -162 -80 -150 -74" fill="none" stroke-width="3.500"/><path d="M-172 -112 l8 -2 M-168 -118 l7 0" stroke="${line}" stroke-width="3"/>`}
  ${o.fire ? `<g ${o.fire === 'up' ? 'transform="rotate(32 -190 -86)"' : ''}><g class="bull-fire"><path d="M-190 -92 C-222 -120 -262 -104 -306 -132 C-284 -102 -266 -96 -320 -78 C-292 -76 -290 -66 -312 -54 C-262 -52 -224 -62 -190 -80 Z" fill="#e8622a"/><path d="M-190 -90 C-220 -110 -250 -98 -282 -112 C-264 -92 -256 -86 -290 -74 C-256 -68 -224 -68 -190 -82 Z" fill="#f7a93a" stroke="none"/><path d="M-190 -88 C-212 -98 -232 -92 -252 -98 C-240 -86 -230 -78 -190 -83 Z" fill="#ffec9a" stroke="none"/></g></g>` : ''}
  ${o.smoke ? `<g class="bob-slow"><circle cx="-206" cy="-102" r="8" fill="#c9c4bc"/><circle cx="-222" cy="-118" r="11" fill="#d8d4cc"/><circle cx="-236" cy="-138" r="14" fill="#e4e0d8"/></g>` : ''}`, o.cls || ''); };
const scorch = (x) => `<ellipse cx="${x}" cy="${GROUND + 6}" rx="46" ry="9" fill="#3a2a1a" opacity=".75" stroke="none"/><path d="M${x - 20} ${GROUND} l-4 -12 M${x + 6} ${GROUND} l2 -14 M${x + 24} ${GROUND} l5 -10" stroke="#3a2a1a" stroke-width="3"/>`;
const hoofPrint = (x, y) => `<path d="M${x - 14} ${y} C${x - 16} ${y - 10} ${x - 4} ${y - 12} ${x - 2} ${y} Z M${x + 2} ${y} C${x + 4} ${y - 12} ${x + 16} ${y - 10} ${x + 14} ${y} Z" fill="#5b4a3a" stroke="none"/>`;
const bullFresco = (x) => jg(x, GROUND, 1, `<path d="M-130 0 V-170 H130 V0 Z" fill="#e8d8b8"/><path d="M-120 -160 H120 V-30 H-120 Z" fill="#7ab0c8"/><path d="M-120 -160 H120 V-30 H-120 Z" fill="none" stroke="#b8322a" stroke-width="6"/>
  <path d="M-80 -56 C-70 -96 40 -100 70 -80 C84 -72 86 -58 76 -52 L-70 -50 Z" fill="#f4efe6"/><path d="M70 -80 C86 -92 98 -84 96 -72 C94 -64 84 -64 78 -66 Z" fill="#f4efe6"/><path d="M84 -88 C88 -104 100 -112 108 -108 M80 -86 C80 -102 88 -114 98 -112" fill="none" stroke-width="3"/>
  <path d="M-70 -52 l-4 16 M-46 -52 l2 16 M40 -52 l-2 16 M62 -52 l4 16" stroke-width="4"/>
  <g transform="translate(0 -100) rotate(-80)"><path d="M0 0 V-34 M0 -12 L-14 -22 M0 -12 L14 -22 M0 0 L-10 18 M0 0 L10 18" stroke="#b8704a" stroke-width="5"/><circle cx="0" cy="-42" r="7" fill="#b8704a"/></g>
  ${dame(-96, -34, .38, { gown: '#f4efe6', hair: '#1d1712', arms: ARMS.up, skin: '#f4e6d4' })}${dame(104, -34, .38, { gown: '#f4efe6', hair: '#1d1712', arms: ARMS.out, skin: '#f4e6d4' })}`);
const diktiCave = (x) => `${jg(x, GROUND, 1, '<path d="M-200 0 C-180 -120 -80 -200 40 -200 C140 -200 190 -100 200 0 Z" fill="#9a8a7a"/><path d="M-60 0 C-56 -70 50 -70 56 0 Z" fill="#2a2030"/><path d="M-20 -60 l4 18 M20 -64 l-4 20" stroke-width="3"/>')}`;
const UB = { meet: 2640 };
JOURNEYS.cretanbull = {
  intro: 'Little Note Beast is going to visit his uncle, the Cretan Bull! Uncle lives on the island of Crete. There’s so much to see on the way!',
  title: 'Note Beast and Uncle Cretan Bull', aria: 'Little Note Beast walking across Crete past Talos, olive groves, the palace of Knossos and the Dikte cave to meet his fierce uncle, the fire-breathing Cretan Bull',
  sky: ['#7cc4ee', '#fbecc8'], sight: 'Smoke ahead! Is that Uncle?', done: 'Little Note Beast met Uncle Cretan Bull!', mood: 'happy',
  travelerKey: p => p >= 1 ? 'home' : travelerX(p) >= 2300 && travelerX(p) < 2850 ? 'shy' : 'walk',
  traveler: p => { const k = JOURNEYS.cretanbull.travelerKey(p); return calf(330, GROUND, 1, { pose: k === 'home' ? 'up' : k === 'shy' ? 'reach' : 'walk', mood: k === 'shy' ? 'scared' : 'happy' }); },
  beats: [[320, 'cb1', 'Little Note Beast is off to visit his uncle, the Cretan Bull!', () => footsteps(.1)],
    [560, 'cb2', 'Talos! The bronze giant walks around Crete three times a day.', () => { const a = audioReady(); if (a) noiseBurst(a.currentTime, .3, 200, 90, .5, .8, 'lowpass'); }],
    [840, 'cb3', 'Olive trees, and giant jars full of olive oil. They’re called pithoi.'],
    [1140, 'cb4', 'The palace of Knossos! Red columns, wider at the top than the bottom.'],
    [1540, 'cb5', 'A painting of people leaping over a bull! Uncle is famous!'],
    [1860, 'cb6', 'The cave on Mount Dikte, where baby Zeus was hidden from his father.'],
    [2140, 'cb7', 'Burnt grass… scorch marks… Uncle must be close!'],
    [2380, 'cb8', 'Hoofprints as big as plates. Little Note Beast feels a bit shy…', () => { const a = audioReady(); if (a) noiseBurst(a.currentTime, .5, 160, 60, .6, .8, 'lowpass'); }],
    [UB.meet, 'hit1', 'ROAR! FWOOSH! Uncle Cretan Bull breathes FIRE! He’s so fierce!', () => { grunt('sad', .1); const a = audioReady(); if (a) noiseBurst(a.currentTime + .2, 1, 900, 200, .5, .8); }],
    [2880, 'hit2', '…then he gives little Note Beast a snuffly hug. “Hello, nephew!”', () => grunt('happy', .1)],
    [3120, 'cb11', 'Here comes Herakles! King Eurystheus sent him to fetch the bull.', () => footsteps(.1)]],
  far: () => `<path d="M-200 220 C200 120 600 110 900 170 C1200 110 1600 120 1900 200 C2300 110 2700 120 3000 200 H-200 Z" fill="#b4b88a" stroke="#8a9a6a" stroke-width="3"/>`,
  world: () => `${groundSvg(0, '#c9c08a', '#a8a070')}${jcloud(300, 24)}${jcloud(1700, 30, .9)}
    ${olive(120, GROUND, 1)}${tag(330, GROUND + 28, 'Little Note Beast')}
    ${jg(760, GROUND, .86, talos('happy'))}${tag(760, GROUND + 28, 'Talos, the bronze giant')}
    ${olive(990, GROUND, 1.1)}${jg(1080, GROUND, .55, pithos)}${jg(1130, GROUND, .5, pithos)}${olive(1190, GROUND, 1)}${tag(1100, GROUND + 28, 'Olive trees and pithoi')}
    ${knossosPal(1420, GROUND)}${tag(1420, GROUND + 28, 'The palace of Knossos')}
    ${bullFresco(1820)}${tag(1820, GROUND + 28, 'The Bull-Leaping Fresco')}
    ${diktiCave(2130)}${goatPic(2250, GROUND, .8)}${tag(2130, GROUND + 28, 'The Dikte cave')}
    ${scorch(2380)}${scorch(2490)}${scorch(2600)}${pine(2540, GROUND, 120)}
    ${[2660, 2720, 2780, 2840].map((x, k) => hoofPrint(x, GROUND + 14 + (k % 2) * 6)).join('')}
    ${foe(1, `${rock(3000, GROUND, 4, '#a99f8f')}${smoke(3010, 60, .5, '#c9c4bc')}`, '', POW(2850, 70, 'FWOOSH!', '#ffd060'))}
    <g class="cb-fierce">${uncleBull(3000, GROUND, 1.05, { mood: 'fierce', fire: 'up' })}</g><g class="cb-kind">${uncleBull(3000, GROUND, 1.05, { mood: 'kind', smoke: true })}</g>
    <g class="cb-bulltag">${tag(3000, GROUND + 28, 'Uncle Cretan Bull')}</g>
    <g class="cb-hera">${heraklesSvg(3330, GROUND, { arms: ['M-25 -119 L-46 -100 L-40 -70', 'M25 -119 L46 -140 L60 -160'] })}${tag(3330, GROUND + 28, 'Herakles')}</g>
    <path d="M3812 ${GROUND - 4} H4400 V${GROUND + 80} H3812 Z" fill="#3f86bc" stroke="#2a6a9a" stroke-width="3"/>${glints(3830, 4300, GROUND + 8, GROUND + 40, '#8cc0de')}`,
  arrival: () => `<g class="cb-wrestle">${uncleBull(738, GROUND, .72, { mood: 'fierce', smoke: true })}${heraklesSvg(596, GROUND, { arms: ['M-25 -119 L10 -126 L32 -142', 'M25 -119 L50 -100 L44 -120'] })}${POW(660, 60, 'HEAVE!', '#fff6c4')}</g>
    <g class="cb-carry">${heraklesSvg(670, GROUND - 73, { s: .78, arms: ['M-25 -119 L-50 -138 L-62 -168', 'M25 -119 L44 -96 L52 -74'] })}${uncleRight(660, GROUND + 55, .84, { mood: 'kind' })}<g stroke="${BEAST_INK}" stroke-width="3" stroke-linejoin="round">${elimb(`M670 ${GROUND - 118} L694 ${GROUND - 94} L686 ${GROUND - 58}`, 11, '#d9a17a')}<path d="M678 ${GROUND - 52} C676 ${GROUND - 64} 692 ${GROUND - 66} 706 ${GROUND - 52} Z" fill="#8a5a2b"/></g></g>
    <!-- Herakles rode the bull home across the sea (Diodorus of Sicily 4.13.4), so Uncle swims -->
    <g class="cb-sea"><path d="M536 320 C540 284 548 ${GROUND - 14} 570 ${GROUND - 14} q14 -9 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 V320 Z" fill="#4f94c8" stroke="#2f6f9a" stroke-width="3"/>${glints(600, 1000, GROUND + 4, GROUND + 40, '#bfe0f4')}</g>
    ${bubbleSvg('Bye, Uncle! See you in Athens!', 420, 300)}`,
  arrive: () => { if (!hearing()) { grunt('happy', .1); cheerSnd(3.5); } },
  step: () => footsteps(.25),
};

/* ---------- opening pictures ---------- */
Object.assign(COVERS, {
  orpheus: { sky: ['#86c4ea', '#f3eccd'], mood: 'nervous', look: 6, prop: 'torch', back: () => `${seaBand(320, '#3f7fb4', '#bcd8ec')}<path d="M560 430 C600 260 760 150 1020 140 V430 Z" fill="#8a7a6a" stroke="${BEAST_INK}" stroke-width="3"/><path d="M760 430 C770 330 860 290 1020 290 V430 Z" fill="#1d1822" stroke="${BEAST_INK}" stroke-width="3"/>${tag(880, 270, 'The cave at Cape Taenarum')}`,
    front: () => `${at(170, 430, 1.2, orpheus(0, 0, 1))}${tag(170, 422, 'Orpheus')}` },
  blacksail: { sky: ['#7cc4ee', '#fdeecb'], mood: 'happy', prop: 'oar', back: () => `${jcloud(60, 30, 1.5)}${seaBand(300, '#3f7fb4', '#bcd8ec')}<path d="M-20 300 C40 240 200 230 280 300 Z" fill="#b4b88a" stroke="${BEAST_INK}" stroke-width="3"/>${coverShip({ sail: '#2a2630', stripe: '#1d1822' })}`, front: () => `${at(160, 430, 1.2, theseusMan(0, 0, 1, ARMS_SHOUT))}${tag(160, 422, 'Theseus')}` },
  spring: { sky: ['#4a3d6e', '#231b38'], mood: 'happy', prop: 'torch', back: () => `<path d="M-20 -20 H1020 V60 L940 40 L880 110 L820 50 L740 100 L660 40 L560 90 L480 40 L400 100 L320 40 L240 90 L160 40 L80 100 L-20 50 Z" fill="#2a2338" stroke="${BEAST_INK}" stroke-width="3"/><path d="M-20 380 H1020 V450 H-20 Z" fill="#6e6488"/>${at(860, 400, 1.2, hadesWave(0, 0))}${tag(860, 420, 'Hades', true)}`, front: () => `${at(170, 430, 1.2, persephone(0, 0, 1, ARMS.up))}${tag(170, 422, 'Persephone', true)}` },
  circe: { sky: ['#7cc4ee', '#f4ecd0'], mood: 'nervous', look: 6, prop: 'oar', back: () => `${jcloud(60, 30, 1.5)}${seaBand(300, '#3f7fb4', '#bcd8ec')}<path d="M-20 300 C60 200 220 190 320 300 Z" fill="#5f8a3a" stroke="${BEAST_INK}" stroke-width="3"/>${smoke(150, 120, .8, '#9a9aa2')}${coverShip({ sail: '#fbf3dc', stripe: '#b8322a' })}`, front: () => `${at(170, 430, 1.2, odysseus(0, 0, 1, { arms: ['M-18 -126 L-40 -150 L-34 -176', 'M18 -126 L36 -104 L30 -80'] }))}${tag(170, 422, 'Odysseus')}` },
  cretanbull: { sky: ['#7cc4ee', '#fbecc8'], mood: 'happy', prop: null, small: true, back: () => `${jcloud(60, 30, 1.5)}${hillBand(330, '#c9c08a', '#a8a070')}${at(150, 400, .8, knossosPal(0, 0))}${tag(150, 420, 'Knossos')}${olive(880, 410, 1.4)}${at(800, 420, .6, pithos)}`, front: () => '' },
});
