/* Intervals (Katie, 2026-12-04): two games modeled on Perfect Ear, an ear trainer for grown-ups, with Note Beast in the middle of them.
   - Stepping Stones: "Place a note a major 2nd UP." Each right note raises a marble stone out of the sea, as high as the note is, and Note Beast
     hops onto it. Seconds and thirds first, then it opens outward.
   - Voices in the Labyrinth: his friends are lost in the dark, and each one calls with their own interval. Like Perfect Ear, it starts with
     comparing two jumps, then naming them, with new ones added a level at a time.
   Ten questions a round. Eight right on the first try opens the next level. */

/* ---------- interval arithmetic ---------- */
// [letters moved, half steps, name]
const IVS = {
  m2: [1, 1, 'minor 2nd'], M2: [1, 2, 'major 2nd'], m3: [2, 3, 'minor 3rd'], M3: [2, 4, 'major 3rd'], P4: [3, 5, 'perfect 4th'], TT: [3, 6, 'tritone'],
  P5: [4, 7, 'perfect 5th'], m6: [5, 8, 'minor 6th'], M6: [5, 9, 'major 6th'], m7: [6, 10, 'minor 7th'], M7: [6, 11, 'major 7th'], P8: [7, 12, 'octave'],
};
const ivName = id => IVS[id][2], ivThe = id => `${id === 'P8' ? 'an' : 'a'} ${ivName(id)}`;
const ivSpoken = s => s.replace(/\b2nd/g, 'second').replace(/\b3rd/g, 'third').replace(/\b4th/g, 'fourth').replace(/\b5th/g, 'fifth').replace(/\b6th/g, 'sixth').replace(/\b7th/g, 'seventh');
const IV_SIZE = ['the same note', '2nd', '3rd', '4th', '5th', '6th', '7th', 'octave'];
const halfSteps = n => `${n} half step${n === 1 ? '' : 's'}`;
// Only the sharps and flats a beginner meets. Everything is spelled by its letters, so a 2nd is always the very next letter.
const ACC_OK = { none: [], common: ['F#', 'C#', 'G#', 'Bb', 'Eb', 'Ab'], more: ['F#', 'C#', 'G#', 'D#', 'A#', 'Bb', 'Eb', 'Ab', 'Db', 'Gb'] };
function ivFrom(p, id, dir, acc = 'common') {
  const [n, semi] = IVS[id], s = stepOf(p) + dir * n, off = midiOf(p) + dir * semi - whiteMidi(s), a = { 0: '', 1: '#', [-1]: 'b' }[off];
  if (a === undefined || (a && !ACC_OK[acc].includes(letterOf(s) + a))) return null;
  return letterOf(s) + a + Math.floor(s / 7);
}

/* ---------- the levels ---------- */
const STONES = [
  { name: '2nds going up', ids: ['m2', 'M2'], dirs: [1], meet: ['M2', 'm2'] },
  { name: '2nds going down', ids: ['m2', 'M2'], dirs: [-1] },
  { name: '2nds, up and down', ids: ['m2', 'M2'], dirs: [1, -1] },
  { name: '3rds, up and down', ids: ['m3', 'M3'], dirs: [1, -1], meet: ['M3', 'm3'] },
  { name: '2nds and 3rds', ids: ['m2', 'M2', 'm3', 'M3'], dirs: [1, -1] },
  { name: '2nds with sharps and flats', ids: ['m2', 'M2'], dirs: [1, -1], acc: 'common' },
  { name: '3rds with sharps and flats', ids: ['m3', 'M3'], dirs: [1, -1], acc: 'common' },
  { name: '2nds and 3rds with sharps and flats', ids: ['m2', 'M2', 'm3', 'M3'], dirs: [1, -1], acc: 'common' },
  { name: '4ths and 5ths', ids: ['P4', 'P5'], dirs: [1, -1], meet: ['P4', 'P5'] },
  { name: '6ths, 7ths and octaves', ids: ['m6', 'M6', 'm7', 'M7', 'P8'], dirs: [1, -1], meet: ['M6', 'M7', 'P8'], wide: true },
  { name: 'Everything on the white keys', ids: ['m2', 'M2', 'm3', 'M3', 'P4', 'P5', 'm6', 'M6', 'm7', 'M7', 'P8'], dirs: [1, -1], wide: true },
  { name: 'Everything, with sharps and flats', ids: ['m2', 'M2', 'm3', 'M3', 'P4', 'P5', 'm6', 'M6', 'm7', 'M7', 'P8'], dirs: [1, -1], acc: 'more', wide: true },
];
const VOICES = [
  { name: 'Which jump is bigger?', compare: true, ids: ['m2', 'M2', 'm3', 'M3'], dirs: [1] },
  { name: 'The goat and the lion', ids: ['M2', 'M3'], dirs: [1], meet: ['M2', 'M3'] },
  { name: 'The mouse and the goat', ids: ['m2', 'M2'], dirs: [1], meet: ['m2'] },
  { name: 'The owl and the lion', ids: ['m3', 'M3'], dirs: [1], meet: ['m3'] },
  { name: 'All four friends', ids: ['m2', 'M2', 'm3', 'M3'], dirs: [1] },
  { name: 'All four, calling from high to low', ids: ['m2', 'M2', 'm3', 'M3'], dirs: [-1], meet: ['m2', 'M2', 'm3', 'M3'] },
  { name: 'All four, up or down', ids: ['m2', 'M2', 'm3', 'M3'], dirs: [1, -1] },
  { name: 'All four, both notes at once', ids: ['m2', 'M2', 'm3', 'M3'], dirs: [1], together: true, meet: ['m2', 'M2', 'm3', 'M3'] },
  { name: 'Silenus and Pegasus', ids: ['M3', 'P4', 'P5'], dirs: [1], meet: ['P4', 'P5'] },
  { name: 'Iris and her rainbow', ids: ['M3', 'P4', 'P5', 'P8'], dirs: [1], meet: ['P8'] },
  { name: 'Odysseus and the Siren', ids: ['P5', 'm6', 'M6', 'P8'], dirs: [1], meet: ['M6', 'm6'] },
  { name: 'The harpy and Python', ids: ['M6', 'm7', 'M7', 'P8'], dirs: [1], meet: ['m7', 'M7'] },
  { name: 'Medusa', ids: ['P4', 'TT', 'P5'], dirs: [1], meet: ['TT'] },
  { name: 'All twelve friends', ids: Object.keys(IVS), dirs: [1] },
  { name: 'All twelve, up or down', ids: Object.keys(IVS), dirs: [1, -1] },
];
const IV_LEVELS = { stones: STONES, voices: VOICES }, IV_TITLE = { stones: 'Stepping Stones', voices: 'Voices in the Labyrinth' }, IV_N = 10, IV_PASS = 8;

/* ---------- the friends: one for each interval ---------- */
const owlPic = `<path d="M-30 -8 C-52 -34 -50 -88 -30 -106 L-34 -126 L-16 -114 H16 L34 -126 L30 -106 C50 -88 52 -34 30 -8 C16 4 -16 4 -30 -8 Z" fill="#a97f52"/><path d="M-21 -12 C-32 -34 -26 -62 0 -68 C26 -62 32 -34 21 -12 C10 -4 -10 -4 -21 -12 Z" fill="#f0dfbc"/><path d="M-16 -50 q5 6 10 0 M-5 -50 q5 6 10 0 M6 -50 q5 6 10 0 M-20 -38 q6 6 11 0 M-6 -38 q6 6 12 0 M9 -38 q6 6 11 0 M-16 -26 q5 6 10 0 M-5 -26 q5 6 10 0 M6 -26 q5 6 10 0" fill="none" stroke="#a97f52" stroke-width="2.5"/><path d="M-32 -92 C-58 -70 -56 -32 -36 -10 C-30 -34 -30 -60 -32 -92 Z M32 -92 C58 -70 56 -32 36 -10 C30 -34 30 -60 32 -92 Z" fill="#7d5a36"/><path d="M-46 -54 q6 8 12 4 M-46 -40 q6 8 12 4 M46 -54 q-6 8 -12 4 M46 -40 q-6 8 -12 4" fill="none" stroke-width="2"/><circle cx="-15" cy="-88" r="17" fill="#f7ead0"/><circle cx="15" cy="-88" r="17" fill="#f7ead0"/><circle cx="-14" cy="-87" r="10.500" fill="#f3c94a"/><circle cx="14" cy="-87" r="10.500" fill="#f3c94a"/><circle cx="-13" cy="-87" r="5.500" fill="#1d1712" stroke="none"/><circle cx="13" cy="-87" r="5.500" fill="#1d1712" stroke="none"/><circle cx="-11" cy="-89" r="1.800" fill="#fff" stroke="none"/><circle cx="15" cy="-89" r="1.800" fill="#fff" stroke="none"/><path d="M-6 -80 L0 -66 L6 -80 C2 -84 -2 -84 -6 -80 Z" fill="#e0a82a"/><path d="M-18 -4 l-5 8 M-13 -4 v9 M-8 -4 l5 8 M18 -4 l5 8 M13 -4 v9 M8 -4 l-5 8" stroke="#e0a82a" stroke-width="5"/>`;
const mousePic = `<path d="M44 -14 C74 -10 78 -34 98 -30 C108 -27 108 -16 100 -14" fill="none" stroke-width="7"/><path d="M44 -14 C74 -10 78 -34 98 -30 C108 -27 108 -16 100 -14" fill="none" stroke="#e8a0a0" stroke-width="3"/><path d="M-26 -2 v5 h-9 M20 0 v4 h-10" stroke-width="5"/><path d="M-70 -22 C-58 -36 -44 -46 -28 -46 C0 -62 46 -50 50 -18 C50 -4 34 0 14 0 H-30 C-46 0 -60 -10 -70 -22 Z" fill="#a9a3a8"/><path d="M-60 -16 C-48 -4 -20 -2 10 -2 C-6 -14 -40 -18 -60 -16 Z" fill="#ece6e8" stroke="none"/><path d="M10 -6 C2 -24 22 -38 36 -26" fill="none" stroke-width="2"/><circle cx="-18" cy="-56" r="15" fill="#a9a3a8"/><circle cx="-18" cy="-56" r="9" fill="#f2b4b8" stroke-width="2"/><circle cx="-40" cy="-50" r="12" fill="#a9a3a8"/><circle cx="-40" cy="-50" r="7" fill="#f2b4b8" stroke-width="2"/><circle cx="-47" cy="-30" r="4" fill="#1d1712" stroke="none"/><circle cx="-48.500" cy="-31.500" r="1.300" fill="#fff" stroke="none"/><circle cx="-71" cy="-23" r="4.500" fill="#e8707a" stroke-width="2"/><path d="M-62 -20 l-18 6 M-62 -18 l-14 12 M-60 -24 l-20 -6" stroke-width="1.500"/><path d="M-62 -13 q6 4 10 0" fill="none" stroke-width="2"/>`;
const rainbowPic = (x, y, r) => IRIS_COLORS.map((c, k) => `<path d="M${x - r + k * 8} ${y} A${r - k * 8} ${r - k * 8} 0 0 1 ${x + r - k * 8} ${y}" fill="none" stroke="${c}" stroke-width="8.500"/>`).join('');
// Silenus, the jolly old teacher of Dionysus: bald and round, with horse's ears and tail, a white beard, an ivy wreath and the double pipes. Feet at (0, 0), about 195 tall.
const silenus = () => {
  const skin = '#e2a98a', dark = '#c98a6c', ivy = (x, y, q, c = '#4f9a45') => `<path transform="translate(${x} ${y}) rotate(${q})" d="M0 4 C-5 3 -10 -1 -9 -7 C-5 -7 -3 -8 0 -14 C3 -8 5 -7 9 -7 C10 -1 5 3 0 4 Z" fill="${c}" stroke-width="2"/>`;
  return `<path d="M34 -62 C66 -70 76 -44 66 -8 C60 -16 56 -14 52 -6 C54 -30 48 -42 30 -44 Z" fill="#8a5a34"/><path d="M50 -56 C62 -46 64 -32 61 -18" fill="none" stroke="#5f3a1e" stroke-width="2"/>
    ${elimb('M-18 -44 L-20 -8', 15, skin)}${elimb('M18 -44 L20 -8', 15, skin)}${sandals(-22, skin)}${sandals(22, skin)}
    <path d="M-24 -136 C-54 -118 -56 -66 -38 -42 H38 C56 -66 54 -118 24 -136 C8 -142 -8 -142 -24 -136 Z" fill="${skin}"/><path d="M-14 -104 q6 5 12 1 M8 -103 q6 4 12 -1" fill="none" stroke="${dark}" stroke-width="2.5"/><circle cx="1" cy="-76" r="2.500" fill="${dark}" stroke="none"/>
    <path d="M-48 -78 C-30 -58 26 -54 49 -80 C54 -60 48 -44 44 -30 C20 -22 -20 -22 -44 -30 C-50 -46 -54 -60 -48 -78 Z" fill="#8a4aa0"/><path d="M-48 -78 C-30 -58 26 -54 49 -80" fill="none" stroke="#f3c94a" stroke-width="5"/><path d="M-30 -58 L-32 -30 M-10 -54 L-11 -26 M12 -54 L12 -26 M32 -60 L32 -30" fill="none" stroke="#5f2f72" stroke-width="2"/>
    <path d="M-19 -168 C-40 -186 -42 -170 -36 -160 C-32 -154 -24 -154 -18 -158 Z M19 -168 C40 -186 42 -170 36 -160 C32 -154 24 -154 18 -158 Z" fill="${skin}"/><path d="M-34 -170 L-24 -162 M34 -170 L24 -162" stroke="${dark}" stroke-width="3"/>
    <path d="M-23 -164 C-24 -200 24 -200 23 -164 C23 -144 12 -136 0 -136 C-12 -136 -23 -144 -23 -164 Z" fill="${skin}"/>
    <path d="M-23 -160 C-34 -140 -28 -122 -16 -116 C-12 -110 -6 -112 0 -106 C6 -112 12 -110 16 -116 C28 -122 34 -140 23 -160 C18 -150 10 -152 0 -152 C-10 -152 -18 -150 -23 -160 Z" fill="#f4f0e8"/><path d="M-18 -136 q4 8 2 14 M-8 -128 q2 8 0 14 M8 -128 q-2 8 0 14 M18 -136 q-4 8 -2 14" fill="none" stroke="#b8b0a4" stroke-width="2"/>
    <circle cx="-15" cy="-156" r="5" fill="#ee8f86" stroke="none"/><circle cx="15" cy="-156" r="5" fill="#ee8f86" stroke="none"/><circle cx="-9" cy="-166" r="3.200" fill="#1d1712" stroke="none"/><circle cx="9" cy="-166" r="3.200" fill="#1d1712" stroke="none"/><path d="M-15 -173 q6 -5 11 -1 M15 -173 q-6 -5 -11 -1" fill="none" stroke="#d8d0c4" stroke-width="4"/><ellipse cx="0" cy="-158" rx="6.500" ry="5.500" fill="#e8998a"/>
    <path d="M-23 -178 C-10 -186 10 -186 23 -178" fill="none" stroke="#2f6b2f" stroke-width="4"/>${ivy(-23, -176, -50)}${ivy(-13, -181, -20, '#6ab85a')}${ivy(13, -181, 20, '#6ab85a')}${ivy(23, -176, 50)}${ivy(0, -183, 0)}<circle cx="-6" cy="-182" r="3.500" fill="#6b3a8a" stroke-width="1.500"/><circle cx="7" cy="-182" r="3.500" fill="#6b3a8a" stroke-width="1.500"/>
    <g stroke-linecap="butt"><path d="M-2 -146 L-34 -78 M2 -146 L34 -78" stroke-width="11"/><path d="M-3 -143 L-33 -80 M3 -143 L33 -80" stroke="#e0b458" stroke-width="6"/></g><path d="M-38 -82 l11 5 M38 -82 l-11 5" stroke="#7a4a1a" stroke-width="4"/>
    ${elimb('M-30 -122 L-56 -96 L-25 -101', 11, skin)}${elimb('M30 -122 L56 -96 L25 -101', 11, skin)}<circle cx="-23" cy="-102" r="8" fill="${skin}"/><circle cx="23" cy="-102" r="8" fill="${skin}"/><path d="M-26 -106 h7 M-26 -101 h7 M26 -106 h-7 M26 -101 h-7" stroke="${dark}" stroke-width="2"/>`;
};
const FRIENDS = {
  m2: { who: 'the mouse', hint: 'The tiniest step there is. Sneak, sneak, like the shark music from Jaws!', song: ['the shark music', 'E3 .5 F3 2.5 E3 .5 F3 2.5 E3 .5 F3 1 E3 .5 F3 .5 E3 .5 F3 .5 E3 .5 F3 .5 E3 .5 F3 .5'], pic: () => jg(0, 0, 1, mousePic) },
  M2: { who: 'the goat', hint: 'One step up the hill, like the start of Frère Jacques.', song: ['Frère Jacques', 'C4 1 D4 1 E4 1 C4 1 C4 1 D4 1 E4 1 C4 1'], pic: () => goatPic(0, 0, 1) },
  m3: { who: 'the owl', hint: 'A soft, sleepy call, like Brahms’s Lullaby.', song: ['Brahms’s Lullaby', 'E4 .5 E4 .5 G4 2 E4 .5 E4 .5 G4 2 E4 .5 G4 .5 C5 1 B4 1 A4 1 A4 .5 G4 1.5'], pic: () => jg(0, 0, 1, owlPic) },
  M3: { who: 'the lion', hint: 'A proud, sunny sound, like When the Saints Go Marching In.', song: ['When the Saints', 'C4 1 E4 1 F4 1 G4 4 C4 1 E4 1 F4 1 G4 4'], pic: () => lionPic(0, 0, 1) },
  P4: { who: 'Silenus', hint: 'A jolly old fellow who plays his pipes at weddings, like Here Comes the Bride.', song: ['Here Comes the Bride', 'C4 1 F4 .75 F4 .25 F4 2 C4 1 G4 .75 E4 .25 F4 2'], pic: () => jg(0, 0, 1, silenus()) },
  TT: { who: 'Medusa', hint: 'A strange, spooky sound that can’t sit still.', pic: () => medusa(0, 0, 1) },
  P5: { who: 'Pegasus', hint: 'A big, open sound, like Twinkle, Twinkle, Little Star.', song: ['Twinkle, Twinkle', 'C4 1 C4 1 G4 1 G4 1 A4 1 A4 1 G4 2'], pic: () => pegasusSvg(false) },
  m6: { who: 'the Siren', hint: 'A sad and beautiful song.', pic: () => siren(0, 0, 1, '#c8502a', '#4f8fa8', lyreBig) },
  M6: { who: 'Odysseus', hint: 'Off to sea, like My Bonnie Lies over the Ocean.', song: ['My Bonnie', 'G3 1 E4 1.5 D4 .5 C4 1 D4 1 C4 1 A3 1 G3 1 E3 3'], pic: () => odysseus(0, 0, 1, { arms: ['M-18 -126 L-30 -104 L-34 -84', 'M18 -126 L44 -140 L50 -176'] }) },
  m7: { who: 'the harpy', hint: 'A long, screechy stretch.', pic: () => harpy(0, 0, 1) },
  M7: { who: 'Python', hint: 'So far up that it almost reaches the top. It sounds prickly!', pic: () => python(0, 0, 1) },
  P8: { who: 'Iris', hint: 'All the way over her rainbow, to the same letter up high.', pic: () => `${rainbowPic(0, 0, 150)}${irisSvg(0, 0, .8)}` },
};
// How much room each drawing takes (x, y, width, height), so any of them can be fitted into a card or a doorway
const FRIEND_BOX = { m2: [-88, -79, 202, 91], M2: [-76, -122, 137, 130], m3: [-59, -134, 119, 147], M3: [-100, -130, 202, 140], P4: [-68, -204, 146, 213], TT: [-120, -266, 240, 277], P5: [172, 28, 297, 217], m6: [-92, -197, 185, 206], M6: [-52, -205, 117, 216], m7: [-108, -56, 220, 126], M7: [-160, -269, 400, 280], P8: [-158, -170, 316, 181] };
const friendIn = (id, x, y, w, h) => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${FRIEND_BOX[id].join(' ')}" preserveAspectRatio="xMidYMax meet" overflow="visible">${FRIENDS[id].pic()}</svg>`;
const friendCard = id => `<svg class="friend-pic" viewBox="${FRIEND_BOX[id].join(' ')}" aria-hidden="true">${FRIENDS[id].pic()}</svg>`;
const capital = s => s[0].toUpperCase() + s.slice(1);

/* ---------- progress ---------- */
let iv = null;       // the game on screen: { game, phase: 'menu' | 'meet' | 'play' | 'done', level, ... }
let ivTimer = 0;
const ivState = () => { const s = state.iv = state.iv || {}; s.stones = s.stones || {}; s.voices = s.voices || {}; s.which = s.which || {}; s.rec = s.rec || {}; return s; };
const ivStars = (game, L) => ivState()[game][L] || 0;
const ivOpen = (game, L) => (game !== 'which' || whReady(L)) && (L === 0 || ivState().openAll || ivStars(game, L) > 0 || ivStars(game, L - 1) >= 2);
const ivNow = game => { const n = IV_LEVELS[game].length; for (let L = 0; L < n; L++) if (ivStars(game, L) < 2) return L; return n - 1; };
// For the grown-ups page: how often each interval is right on the first try, in each game
function ivRecord(game, id, ok) { const r = ivState().rec, k = `${game}-${id}`, e = r[k] = r[k] || [0, 0]; e[0]++; if (ok) e[1]++; }
const pickOne = list => list[Math.floor(Math.random() * list.length)];

/* ---------- Stepping Stones: making a line of notes ---------- */
const STONE_RANGE = { t: { near: ['C4', 'G5'], wide: ['B3', 'A5'] }, b: { near: ['E2', 'C4'], wide: ['D2', 'D4'] } };
function makeStones(L, clef) {
  const lv = STONES[L], [lo, hi] = STONE_RANGE[clef][lv.wide ? 'wide' : 'near'].map(stepOf), acc = lv.acc || 'none', oneWay = lv.dirs.length === 1 ? lv.dirs[0] : 0;
  for (let attempt = 0; attempt < 400; attempt++) {
    const start = oneWay > 0 ? lo + Math.floor(Math.random() * (hi - lo - IV_N + 1)) : oneWay < 0 ? hi - Math.floor(Math.random() * (hi - lo - IV_N + 1)) : lo + 3 + Math.floor(Math.random() * (hi - lo - 5));
    const line = [pitchOf(start)], moves = [], used = {};
    while (moves.length < IV_N) {
      const at = line.at(-1), back = line.at(-2);
      let can = lv.ids.flatMap(id => lv.dirs.map(dir => ({ id, dir, p: ivFrom(at, id, dir, acc) }))).filter(m => m.p && stepOf(m.p) >= lo && stepOf(m.p) <= hi);
      if (!can.length) break;
      // keep the intervals even, and don't just rock back and forth between two notes
      const score = m => (used[m.id] || 0) + (m.p === back ? 2.2 : 0) + (line.slice(-4).includes(m.p) ? .6 : 0) + Math.random() * 1.3;
      const m = can.map(c => [score(c), c]).sort((a, b) => a[0] - b[0])[0][1];
      used[m.id] = (used[m.id] || 0) + 1; moves.push(m); line.push(m.p);
    }
    if (moves.length < IV_N) continue;
    if (lv.acc && line.filter(p => parseP(p).acc).length < 2) continue;
    return { line, moves };
  }
  return null;
}
function startStones(L) {
  const s = ivState(), want = s.clef || 'both', clef = want === 'both' ? (s.lastClef === 't' ? 'b' : 't') : want;
  s.lastClef = clef; save();
  iv = { game: 'stones', level: L, phase: 'play', clef, ...makeStones(L, clef), i: 0, sel: null, acc: '', tries: 0, first: [], msg: null, hop: false, sink: null, help: false, hsPlan: hsPlan(), hs: null };
  clearTimeout(ivTimer); hsStop(); listenHere(); render();
  ivTimer = setTimeout(() => { if (iv?.phase === 'play' && iv.game === 'stones' && !hearing()) tone(midiOf(iv.line[0]), 0, 1); }, 350);
  ivSayPrompt(true);
}
// A natural sign goes in front of a plain note when the same line or space was just sharp or flat
function shownAcc(list, i) {
  const { acc } = parseP(list[i]); if (acc) return acc;
  for (let k = i - 1; k >= 0; k--) if (stepOf(list[k]) === stepOf(list[i])) return parseP(list[k]).acc ? 'n' : '';
  return '';
}
const stonesAsk = () => { const m = iv.moves[iv.i]; return { id: m.id, dir: m.dir, from: iv.line[iv.i], to: m.p }; };
const selPitch = () => iv.sel == null ? null : letterOf(iv.sel) + iv.acc + Math.floor(iv.sel / 7);
function stoneCheck(slip) {  // slip: heard in the wrong octave, and what to say about it
  if (!iv || (iv.sel == null && !slip) || iv.busy) return;
  const q = stonesAsk(), got = slip ? q.from : selPitch(), semis = midiOf(got) - midiOf(q.from), moved = slip ? 0 : iv.sel - stepOf(q.from), n = IVS[q.id][0];
  if (got === q.to) {
    if (iv.tries === 0) iv.first[iv.i] = true;
    ivRecord('stones', q.id, iv.tries === 0); save();
    iv.msg = { good: true, text: `Yes! ${prettySym(q.from)} ${q.dir > 0 ? 'up' : 'down'} to ${prettySym(q.to)} is ${ivThe(q.id)}: ${halfSteps(IVS[q.id][1])}.` };
    stoneHop(); return;
  }
  iv.tries++; if (iv.first[iv.i] == null) iv.first[iv.i] = false;
  const size = Math.abs(moved), wrongWay = moved && Math.sign(moved) !== q.dir, sizeOf = k => k === 7 ? 'an octave' : `a ${IV_SIZE[k]}`;
  const why = slip ? slip : !moved ? `That’s the same ${moved === 0 && n ? 'line or space' : 'note'}. Go ${q.dir > 0 ? 'up' : 'down'}!`
    : wrongWay ? `That goes ${moved > 0 ? 'up' : 'down'}. We need to go ${q.dir > 0 ? 'UP' : 'DOWN'}.`
    : size !== n ? `${size > 7 ? 'That’s more than an octave.' : `That’s ${sizeOf(size)}.`} ${size > n ? 'Too far!' : 'Not far enough!'} Count the letters: ${Array.from({ length: n + 1 }, (_, k) => letterOf(stepOf(q.from) + q.dir * k)).join(', ')}.`
    : `The right letter! But ${prettySym(q.from)} to ${prettySym(got)} is ${halfSteps(Math.abs(semis))}, and ${ivThe(q.id)} is ${halfSteps(IVS[q.id][1])}.`;
  iv.sink = slip ? null : got; iv.help = true;
  if (!hearing()) playSeq([{ midi: midiOf(q.from), beats: 1 }, { midi: midiOf(got), beats: 1.2 }], 110);
  if (iv.tries >= 3 || (iv.tries >= 2 && size === n && !wrongWay && !STONES[iv.level].acc)) {
    ivRecord('stones', q.id, false); save();
    iv.msg = { text: `${why} Here’s the one: ${prettySym(q.to)}.` };
    iv.busy = true; render();
    ivTimer = setTimeout(() => { if (iv?.game !== 'stones' || iv.phase !== 'play') return; iv.msg = { text: `${prettySym(q.from)} ${q.dir > 0 ? 'up' : 'down'} to ${prettySym(q.to)} is ${ivThe(q.id)}: ${halfSteps(IVS[q.id][1])}.` }; stoneHop(); }, 2600);
    return;
  }
  iv.msg = { text: why };
  render();
}
// At the real piano: the note played is placed on the staff and checked at once. It has to be the very key;
// the right letter in the wrong octave gets a hint the first time, and is a miss after that.
function stoneHeard(midi) {
  if (iv?.game !== 'stones' || iv.phase !== 'play' || iv.busy || iv.i >= IV_N) return;
  const q = stonesAsk(), want = midiOf(q.to), from = midiOf(q.from);
  if (midi === want) { heardRight(midi); iv.sel = stepOf(q.to); iv.acc = parseP(q.to).acc; return stoneCheck(); }
  if (isTail(midi)) return;
  if (octaveOff(midi, want) && !(q.id === 'P8' && midi === from)) {
    const words = octaveWords(midi, want);
    if (firstSlip(iv.line, iv.i)) { iv.msg = { text: words }; return render(); }
    return stoneCheck(words);
  }
  // the octave nearest to where he's standing, so the answer talks about the jump that was meant
  while (midi - from > 12) midi -= 12;
  while (from - midi > 12) midi += 12;
  // a black key is spelled with the letter that's wanted if it can be
  const sharp = isBlack(midi), low = sharp ? midi - 1 : midi, step = 7 * (Math.floor(low / 12) - 1) + SEMIS.indexOf(low % 12), flat = sharp && letterOf(step + 1) === letterOf(stepOf(q.to));
  const key = midi % 12; if (iv.heard?.i === iv.i && iv.heard.keys.includes(key)) return;
  iv.heard = { i: iv.i, keys: [...(iv.heard?.i === iv.i ? iv.heard.keys : []), key] };
  iv.sel = flat ? step + 1 : step; iv.acc = !sharp ? '' : flat ? 'b' : '#';
  stoneCheck();
}
// The stone rises, Note Beast hops across, and both notes sound
function stoneHop() {
  const q = stonesAsk();
  iv.busy = true; iv.sink = null; iv.i++; iv.hop = true; iv.sel = null; iv.acc = ''; iv.tries = 0; iv.help = false;
  if (!hearing()) playSeq([{ midi: midiOf(q.from), beats: 1 }, { midi: midiOf(q.to), beats: 1.6 }], 120);
  hsMaybeStart(); render(); iv.hop = false;
  clearTimeout(ivTimer);
  ivTimer = setTimeout(() => {
    if (!iv || iv.game !== 'stones' || iv.phase !== 'play') return;
    iv.busy = false;
    if (iv.i >= IV_N) { freeSpeaker(); iv.hop = 'land'; render(); iv.hop = false; grunt('happy', .5); ivTimer = setTimeout(() => iv?.game === 'stones' && iv.phase === 'play' && startStoneEnd(), 1900); } else { render(); ivSayPrompt(true); }
  }, 1500);
}
const ivPrompt = () => {
  if (iv.game === 'stones') { const q = stonesAsk(); return `${hearing() ? 'Play' : 'Place'} a note ${ivThe(q.id)} ${q.dir > 0 ? 'UP' : 'DOWN'} from ${prettySym(q.from)}.`; }
  return iv.q.compare ? 'Two friends are calling. Which one makes the bigger jump?' : 'Who is calling in the dark?';
};
function ivSayPrompt(auto) { if (auto && !state.autoSpeak) return; if (iv?.phase === 'play' && !(iv.game === 'stones' && iv.i >= IV_N)) say(ivSpoken(ivPrompt()).replace('UP', 'up').replace('DOWN', 'down').replace(/from A\b/, 'from ay')); }

/* ---------- Stepping Stones: the pictures ---------- */
const SX = i => 190 + i * 165, STONE_VIEW = 1000;
const stoneY = p => { const ms = iv.line.map(midiOf), lo = Math.min(...ms) - 1, hi = Math.max(...ms) + 1, k = Math.min(10, 92 / (hi - lo)); return 208 - Math.max(-2, Math.min(hi - lo + 2, midiOf(p) - lo)) * k; };
// A marble drum rising out of the sea, with its note's letter on the side
const stoneCol = (x, y, p, cls = '') => `<g class="stone ${cls}"><g stroke="${BEAST_INK}" stroke-width="3" stroke-linejoin="round"><path d="M${x - 42} ${y + 14} H${x + 42} V330 H${x - 42} Z" fill="#efe3c8"/><path d="M${x - 28} ${y + 16} V330 M${x - 14} ${y + 16} V330 M${x + 14} ${y + 16} V330 M${x + 28} ${y + 16} V330" stroke="#cdbb92" stroke-width="3"/><path d="M${x - 54} ${y} H${x + 54} V${y + 11} L${x + 44} ${y + 20} H${x - 44} L${x - 54} ${y + 11} Z" fill="#fbf4e2"/></g><g class="stone-tag"><rect x="${x - 22}" y="${y + 26}" width="44" height="32" rx="8" fill="#fff" stroke="${BEAST_INK}" stroke-width="2.5"/><text x="${x}" y="${y + 50}" text-anchor="middle">${prettySym(p)}</text></g></g>`;
// The far shore. What happens there is in endings3.js, and it stays a surprise until he lands.
const farShore = x => `${cypress(x + 150, 214, 120)}${cypress(x + 200, 214, 90)}${olive(x + 330, 214, 1.5)}`;
function stonesScene() {
  const at = iv.i, x = SX(at), y = iv.hop === 'land' ? 214 : stoneY(iv.line[at]), shore = SX(IV_N) + 130;
  const cam = Math.max(0, Math.min(x - 330, shore + 520 - STONE_VIEW)), bx = iv.hop === 'land' ? shore + 30 : x;
  const prev = iv.hop === 'land' ? [x, stoneY(iv.line[at])] : iv.hop ? [SX(at - 1), stoneY(iv.line[at - 1])] : [bx, y];
  const camWas = iv.hop && iv.hop !== 'land' ? Math.max(0, Math.min(SX(at - 1) - 330, shore + 520 - STONE_VIEW)) : cam;
  iv.anim = iv.hop ? { from: prev, to: [bx, y], cam, camWas } : null;
  const stones = iv.line.slice(0, at + 1).map((p, k) => stoneCol(SX(k), stoneY(p), p, iv.hop === true && k === at ? 'rise' : '')).join('');
  const sinking = iv.sink ? stoneCol(SX(at + 1), Math.max(40, stoneY(iv.sink)), iv.sink, 'sink') : '';
  return `<svg class="voyage iv-scene" viewBox="0 0 ${STONE_VIEW} 300" role="img" aria-label="Note Beast is crossing the Hellespont on marble stones, from Asia to Europe">
    <defs><linearGradient id="ivSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc0ee"/><stop offset="1" stop-color="#fdf3dc"/></linearGradient><clipPath id="ivClip"><rect width="${STONE_VIEW}" height="300" rx="10"/></clipPath><clipPath id="hsWater"><rect x="-20" y="-20" width="1040" height="258"/></clipPath></defs>
    <g clip-path="url(#ivClip)"><rect width="${STONE_VIEW}" height="300" fill="url(#ivSky)"/><circle cx="880" cy="58" r="30" fill="#f7d14a" stroke="#d9a43a" stroke-width="3"/>${jcloud(110, 24, 1.2)}${jcloud(560, 40, .9)}
    <g style="transform:translateX(${-at * 14}px);transition:transform 1s">${templePic(596, 190, .45)}<path d="M420 236 C460 190 500 176 540 196 C570 170 620 168 660 236 Z M900 236 C950 200 1000 190 1040 206 C1080 186 1120 200 1160 236 Z" fill="#a9bcd6"/><text x="490" y="222" text-anchor="middle" class="hs-land">Asia</text><text x="1030" y="226" text-anchor="middle" class="hs-land">Europe</text></g>
    <rect y="232" width="${STONE_VIEW}" height="70" fill="#4f97c9"/><path d="M0 232 H${STONE_VIEW}" stroke="#2f6f9f" stroke-width="2"/>${[0, 1, 2, 3, 4, 5, 6].map(k => `<path d="M${k * 150 + 30} ${246 + (k % 3) * 7} q10 -6 20 0 t20 0" fill="none" stroke="#a9d4ec" stroke-width="2.5"/>`).join('')}${hsLayer('mid')}
    <g id="iv-world" style="transform:translateX(${-cam}px)">
      <path d="M-40 320 V214 H110 C128 216 126 240 134 262 L150 320 Z" fill="#c9b27c" stroke="${BEAST_INK}" stroke-width="3"/><path d="M-40 214 H110 l-8 10 l-12 -6 l-14 9 l-14 -8 l-16 8 l-14 -8 l-16 8 l-16 -8 H-40 Z" fill="#7fae55" stroke="${BEAST_INK}" stroke-width="2"/>${cypress(40, 214, 96)}${hsAbydos()}
      <path d="M${shore - 50} 320 L${shore - 34} 250 C${shore - 30} 226 ${shore - 24} 214 ${shore - 4} 214 H${shore + 620} V320 Z" fill="#c9b27c" stroke="${BEAST_INK}" stroke-width="3"/><path d="M${shore - 4} 214 H${shore + 620} v10 H${shore + 20} l-10 -6 l-16 4 Z" fill="#7fae55" stroke="${BEAST_INK}" stroke-width="2"/>
      ${farShore(shore)}${stones}${sinking}
      <g id="iv-hopper" class="${iv.msg && !iv.msg.good && !iv.hop ? 'no-no' : ''}" style="transform:translate(${bx}px,${y}px)">${sideBeast(0, 0, .52)}</g>
    </g>
    ${hsLayer('front')}<g class="stone-sea"><path d="M0 278 q12 -9 25 0 ${'t25 0 '.repeat(39)} V302 H0 Z" fill="#3a82b8" opacity=".85"/></g>${hsSea()}</g></svg>`;
}
function stonesStaff() {
  const wide = innerWidth >= 640, cols = wide ? 5 : 3, S = 20, from = Math.max(0, iv.i - (cols - 2)), shown = iv.line.slice(0, iv.i + 1), lv = STONES[iv.level], [lo, hi] = STONE_RANGE[iv.clef][lv.wide ? 'wide' : 'near'].map(stepOf);
  const width = wide ? 620 : 380, x0 = S * 5.4, gap = (width - x0 - S * 2.6) / (cols - 1), done = iv.i >= IV_N, slotX = x0 + (shown.length - from) * gap;
  iv.geo = { x0, gap, from, slotX, S, Y: iv.geo?.Y };
  const draw = (p, x, Y, cls, acc) => { const d = drawNote(iv.clef, x, stepOf(p), 'w', S, Y, { cls, acc }).svg; return tapNote(d, { p }, x, Y(stepOf(p)), S); };
  return staffSvg({ clef: iv.clef, S, width, items: [], lo: lo - 1, hi: hi + 1, live: !done && !iv.busy, label: 'Tap or drag on the staff to place the note',
    placed: iv.sel != null ? placedStone() : '',
    extra: ({ Y, yTop, staffH }) => { iv.geo.Y = Y; return `${done || iv.busy ? '' : `<rect class="iv-slot" x="${slotX - S * 2.1}" y="${yTop - S * 2}" width="${S * 4.2}" height="${staffH + S * 4.6}" rx="10"/>`}${shown.slice(from).map((p, k) => draw(p, x0 + k * gap, Y, from + k === iv.i ? 'now' : '', shownAcc(shown, from + k))).join('')}${iv.busy && iv.tries >= 2 ? draw(stonesAsk().to, slotX, Y, 'ok', shownAcc([...shown, stonesAsk().to], shown.length)) : ''}`; } });
}
function placedStone() {
  const p = selPitch(), list = [...iv.line.slice(0, iv.i + 1), p], s = iv.sel, { slotX: x, S } = iv.geo, top = topOf(iv.clef), svg = document.querySelector('.iv-staff svg[data-live]');
  const Y = iv.geo.Y || (v => +svg.dataset.ytop + (top - v) * S / 2);
  return drawNote(iv.clef, x, s, 'w', S, Y, { cls: 'placing', acc: shownAcc(list, list.length - 1) }).svg;
}
// Tap or drag on the staff. Tapping a note that is already there plays it.
function ivPlace(e, down) {
  const svg = e.target.closest?.('svg[data-live]');
  if (!svg || !iv || iv.game !== 'stones' || iv.phase !== 'play' || iv.busy) return;
  const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
  const q = pt.matrixTransform(svg.getScreenCTM().inverse()), g = iv.geo;
  if (down) {
    const k = iv.line.slice(g.from, iv.i + 1).findIndex((p, k) => Math.abs(g.x0 + k * g.gap - q.x) < g.S * 1.3 && Math.abs(g.Y(stepOf(p)) - q.y) < g.S * 1.1);
    iv.hold = k >= 0;
    if (iv.hold) { playP(iv.line[g.from + k], 1.2); return; }
  }
  if (iv.hold) return;
  const s = liveStepAt(svg, e.clientY);
  if (s === iv.sel) return;
  iv.sel = s; iv.acc = ''; iv.sink = null;
  svg.querySelector('#placed').innerHTML = placedStone();
  tone(midiOf(selPitch()), 0, .5, .5);
  ivAccButtons();
}
function ivAccButtons() {
  document.querySelectorAll('[data-act="iv-acc"]').forEach(b => { b.setAttribute('aria-pressed', String(b.dataset.v === iv.acc)); b.disabled = iv.sel == null; });
  const c = document.querySelector('[data-act="iv-check"]'); if (c) c.disabled = iv.sel == null;
}
// The half steps on the piano, counted from the note he's standing on
function halfStepPiano() {
  const q = stonesAsk(), a = midiOf(q.from), lo = Math.min(stepOf(q.from), stepOf(q.to)) - 1, from = Math.min(lo, stepOf(q.from) - 3), marks = { [a]: 'iv-from' };
  return `<div class="iv-piano">${pianoSvg({ from, whites: Math.max(8, Math.abs(stepOf(q.to) - stepOf(q.from)) + 6), marks, letters: 'all', star: false })}<p class="note">The blue key is ${prettySym(q.from)}. A half step goes to the very next key, black or white. Tap the keys to count ${halfSteps(IVS[q.id][1])} ${q.dir > 0 ? 'up (to the right)' : 'down (to the left)'}.</p></div>`;
}
const ivTicks = () => `<div class="ticks">${Array.from({ length: IV_N }, (_, k) => `<span class="${iv.first[k] === true ? 'done' : iv.first[k] === false ? 'miss' : k === iv.i ? 'now' : ''}"></span>`).join('')}</div>`;
const ivTop = () => `<header class="top"><h1>${iv.review ? 'Review' : IV_TITLE[iv.game]}</h1><div class="row-btns">${ivTicks()}<button class="ghost" data-act="iv-menu">Stop</button></div></header>`;
const ivPromptRow = () => `<div class="prompt-row"><span class="prompt">${esc(ivPrompt()).replace(/\b(minor|major|perfect) \w+|octave|tritone/, '<b class="iv-word">$&</b>')}</span>${canSpeak ? `<button class="say" data-act="iv-say" aria-label="Read it aloud">${speakerIcon}</button>` : ''}</div>`;
function renderStones() {
  const lv = STONES[iv.level], over = iv.i >= IV_N, q = over ? null : stonesAsk();
  return `${ivTop()}${stonesScene()}<p class="hs-say" id="hs-say" aria-live="polite">${esc(hsText())}</p>
    <div class="iv-work"><div class="iv-left">${over ? `<p class="prompt center">${iv.hop === 'land' ? 'He made it across!' : 'One more hop to the shore!'}</p>` : ivPromptRow()}
      <div class="staff-wrap iv-staff">${stonesStaff()}</div></div>
    <div class="iv-right"><div class="feedback"><span class="${iv.msg?.good ? 'good' : 'try'}">${iv.msg ? esc(iv.msg.text) : ''}</span></div>
      ${over ? '' : `${hearing() ? listenPanel('Play it on your piano, or use the staff.') : micProblem()}${lv.acc ? `<div class="iv-accs" role="group" aria-label="Sharp or flat">${[['b', '♭', 'flat'], ['', '♮', 'plain'], ['#', '♯', 'sharp']].map(([v, t, n]) => `<button data-act="iv-acc" data-v="${v}" aria-pressed="${iv.acc === v}" ${iv.sel == null || iv.busy ? 'disabled' : ''}><b>${t}</b><small>${n}</small></button>`).join('')}</div>` : ''}
      <div class="next-row"><button class="start" data-act="iv-check" ${iv.sel == null || iv.busy ? 'disabled' : ''}>Place it!</button>${iv.help || iv.busy ? '' : '<button class="ghost" data-act="iv-help">Show the piano</button>'}</div>
      ${iv.help && q ? halfStepPiano() : ''}`}</div></div>`;
}

/* ---------- Voices in the Labyrinth ---------- */
function makeCall(id, dir, together) {
  for (let t = 0; t < 200; t++) {
    const root = pickOne(['G3', 'A3', 'B3', 'C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'D5']), p = ivFrom(root, id, dir, 'more');
    if (p && midiOf(p) >= 53 && midiOf(p) <= 79 && (dir > 0 || midiOf(root) >= 62)) return { id, dir, together, a: root, b: p };
  }
  return { id, dir, together, a: dir > 0 ? 'C4' : 'C5', b: ivFrom(dir > 0 ? 'C4' : 'C5', id, dir, 'more') || 'G4' };
}
// Ten calls with every friend about equally often and never the same one three times running; comparing levels pit a 2nd against a 3rd
function makeVoices(L) {
  const lv = VOICES[L], list = [];
  if (lv.compare) {
    for (let k = 0; k < IV_N; k++) {
      // the easiest ears-first pairs at the start: a tiny step against a big jump
      const small = k < 3 ? 'm2' : pickOne(['m2', 'M2']), big = k < 5 || small === 'M2' ? 'M3' : pickOne(['m3', 'M3']);
      let a, b; do { a = makeCall(small, 1); b = { id: big, dir: 1, a: a.a, b: ivFrom(a.a, big, 1, 'more') }; } while (!b.b || midiOf(b.b) > 79);
      const big1 = k > 1 && list[k - 1].big === list[k - 2].big ? 1 - list[k - 1].big : Math.random() < .5 ? 0 : 1;  // never the same door three times running
      list.push({ compare: true, big: big1, calls: big1 ? [a, b] : [b, a] });
    }
    return list;
  }
  const bag = []; while (bag.length < IV_N) bag.push(...[...lv.ids].sort(() => Math.random() - .5));
  for (let k = 0; k < IV_N; k++) { if (k > 1 && bag[k] === bag[k - 1] && bag[k] === bag[k - 2]) { const j = bag.findIndex((x, n) => n > k && x !== bag[k]); if (j > 0) [bag[k], bag[j]] = [bag[j], bag[k]]; } list.push(makeCall(bag[k], pickOne(lv.dirs), lv.together)); }
  return list;
}

/* Review (Katie, 2026-12-04): ten calls from what has already been played. Up to six are ones that were missed lately, worst first; the rest are
   the ones not heard for the longest, and the newest. A voice going up, going down and with both notes at once are three separate things to know.
   log: 'm3 1' => { r: the last eight first tries (1 right, 0 wrong), t: when, x: { who it was mixed up with: how often } } */
const voiceKey = q => `${q.id} ${q.together ? 't' : q.dir}`;
function voiceLog(q, ok, picked) {
  const all = ivState().log = ivState().log || {}, e = all[voiceKey(q)] = all[voiceKey(q)] || { r: [], t: 0, x: {} };
  e.r = [...e.r, ok ? 1 : 0].slice(-8); e.t = Date.now(); if (!ok) e.x[picked] = (e.x[picked] || 0) + 1;
}
function voiceSkills() {
  const s = ivState(), log = s.log || {}, keys = new Map();
  VOICES.forEach((lv, L) => { if (!lv.compare && ivStars('voices', L)) for (const id of lv.ids) for (const dir of lv.dirs) keys.set(voiceKey({ id, dir, together: lv.together }), L); });
  for (const k of [...Object.keys(log), ...Object.keys(IVS).filter(id => s.rec[`voices-${id}`]).map(id => `${id} 1`)]) if (!keys.has(k)) keys.set(k, 0);
  return [...keys].map(([key, L]) => {
    const [id, d] = key.split(' '), e = log[key], old = s.rec[`voices-${id}`], last = e ? [...e.r].reverse() : [];
    // three right in a row and it isn't tricky any more; rounds from before the log existed only have a total
    const hard = e ? (last.length >= 3 && last.slice(0, 3).every(Boolean) ? 0 : last.reduce((t, ok, k) => t + (ok ? 0 : .75 ** k), 0)) : old && old[1] / old[0] < .8 ? 1 - old[1] / old[0] : 0;
    return { id, dir: d === '-1' ? -1 : 1, together: d === 't', L, hard, tries: last.length, t: e?.t || 0, x: e?.x || {} };
  });
}
const voiceKnown = skills => [...new Set(skills.map(k => k.id))], reviewReady = () => voiceKnown(voiceSkills()).length > 1;
// Up to four friends to choose from: the one calling, whoever it was mixed up with before, and others about the same size
function reviewChoices(sk, known) {
  const near = known.filter(id => id !== sk.id).map(id => [id, Math.abs(IVS[id][1] - IVS[sk.id][1]) + Math.random() * 2.5 - (sk.x[id] ? 20 + sk.x[id] : 0)]).sort((a, b) => a[1] - b[1]).slice(0, 3).map(a => a[0]);
  return Object.keys(IVS).filter(id => id === sk.id || near.includes(id));
}
function makeReview() {
  const skills = voiceSkills(), known = voiceKnown(skills), hard = skills.filter(k => k.hard > 0).sort((a, b) => b.hard - a.hard), top = Math.max(...skills.map(k => k.L));
  const rest = skills.filter(k => !k.hard).map(k => [k, Math.min(14, (Date.now() - k.t) / 864e5) / 3 + (k.tries < 4 ? 1 : 0) + (k.L === top ? 1 : 0) + Math.random() * 1.5]).sort((a, b) => b[1] - a[1]).map(a => a[0]);
  const tricky = Array.from({ length: Math.min(6, hard.length * 2) }, (_, k) => hard[k % hard.length]), fill = rest.length ? rest : skills;
  const others = Array.from({ length: IV_N - tricky.length }, (_, k) => fill[k % fill.length]).sort(() => Math.random() - .5);
  // begin with one that isn't tricky, then mix, without the same friend twice running when that can be helped
  const pool = [...tricky, ...others.slice(1)].sort(() => Math.random() - .5), list = [others[0]];
  while (pool.length) {
    const count = {}; pool.forEach(k => { count[k.id] = (count[k.id] || 0) + 1; });
    const ok = pool.filter(k => k.id !== list.at(-1).id), most = Math.max(...ok.map(k => count[k.id])), from = ok.length ? (most * 2 > pool.length ? ok.filter(k => count[k.id] === most) : ok) : pool;
    list.push(from[0]); pool.splice(pool.indexOf(from[0]), 1);
  }
  return list.map(k => ({ ...makeCall(k.id, k.dir, k.together), ids: reviewChoices(k, known) }));
}
function startReview() {
  if (!reviewReady()) return;
  ivHush(); startVoices(null, makeReview()); window.scrollTo?.({ top: 0 });
}
function playCall(c, when = 0) {
  if (c.together) { tone(midiOf(c.a), when, 1.8, .5); tone(midiOf(c.b), when, 1.8, .5); return 2; }
  tone(midiOf(c.a), when, .85); tone(midiOf(c.b), when + .85, 1.3); return 2.3;
}
let ivCalls = [];
const ivHush = () => { ivCalls.forEach(clearTimeout); ivCalls = []; hush(); };
function callNow() {
  if (iv?.game !== 'voices' || iv.phase !== 'play') return;
  ivHush();
  const glow = (k, at, ms) => { ivCalls.push(setTimeout(() => document.getElementById(`door-${k}`)?.classList.add('calling'), at * 1000), setTimeout(() => document.getElementById(`door-${k}`)?.classList.remove('calling'), at * 1000 + ms)); };
  if (iv.q.compare) { playCall(iv.q.calls[0], 0); glow(0, 0, 2000); playCall(iv.q.calls[1], 2.6); glow(1, 2.6, 2000); } else { playCall(iv.q); glow(0, 0, 2000); }
}
function startVoices(L, review) {
  iv = { game: 'voices', level: L, review: !!review, phase: 'play', list: review || makeVoices(L), i: 0, first: [], found: [], out: [], msg: null };
  iv.q = iv.list[0]; render(); ivSayPrompt(true);
  clearTimeout(ivTimer); ivTimer = setTimeout(callNow, state.autoSpeak ? 2600 : 500);
}
function voiceGuess(v) {
  if (!iv || iv.right != null) return;
  const q = iv.q, ok = q.compare ? +v === q.big : v === q.id, answer = q.compare ? q.calls[q.big].id : q.id;
  if (iv.first[iv.i] == null) { iv.first[iv.i] = ok; for (const id of q.compare ? [] : [q.id]) { ivRecord('voices', id, ok); voiceLog(q, ok, v); } save(); }
  ivHush();
  if (ok) {
    iv.right = v; if (!iv.found.includes(answer)) iv.found.push(answer);
    iv.msg = q.compare ? { good: true, text: `Yes! It was ${FRIENDS[answer].who}. ${capital(ivThe(answer))} is bigger than ${ivThe(q.calls[1 - q.big].id)}.` } : { good: true, text: `You found ${FRIENDS[q.id].who}! That was ${ivThe(q.id)}${lvDirs() ? (q.dir > 0 ? ', going up' : ', going down') : ''}.` };
    grunt('happy'); render();
    ivCalls.push(setTimeout(() => iv?.phase === 'play' && playCall(q.compare ? q.calls[q.big] : q), 900));
    return;
  }
  iv.out.push(v);
  const choices = q.compare ? 2 : voiceIds().length;
  // one left to choose from, or two misses: the friend steps out, and calls again later in the round
  if (iv.out.length >= Math.min(2, choices - 1)) {
    iv.right = q.compare ? q.big : q.id; iv.shown = true;
    iv.msg = q.compare ? { text: `It was the ${q.big ? 'second' : 'first'} one, ${FRIENDS[answer].who}. Listen to both again.` } : { text: `It was ${FRIENDS[q.id].who}: ${ivThe(q.id)}. ${capital(FRIENDS[q.id].who)} will call again soon.` };
    const later = iv.i + 3; if (!q.compare && later < IV_N && iv.list[later].id !== q.id) iv.list[later] = { ...makeCall(q.id, q.dir, q.together), ids: q.ids };
    render();
    if (q.compare) { ivCalls.push(setTimeout(() => callNow(), 700)); } else ivCalls.push(setTimeout(() => iv?.phase === 'play' && playCall(q), 700));
    return;
  }
  // compare what was picked with what is calling, from the same starting note
  const mine = midiOf(q.a) + q.dir * IVS[v][1];
  iv.msg = { text: `${capital(FRIENDS[v].who)} sounds like this… and the one in the dark sounds like this. Who is it?` };
  render();
  ivCalls.push(setTimeout(() => { if (iv?.phase !== 'play') return; if (q.together) { tone(midiOf(q.a), 0, 1.6, .5); tone(mine, 0, 1.6, .5); } else { tone(midiOf(q.a), 0, .7); tone(mine, .7, 1.1); } document.getElementById(`pick-${v}`)?.classList.add('sounding'); }, 600),
    setTimeout(() => { document.getElementById(`pick-${v}`)?.classList.remove('sounding'); callNow(); }, 3000));
}
const lvDirs = () => iv.review ? !iv.q.together : VOICES[iv.level].dirs.length > 1, voiceIds = () => iv.q.ids || VOICES[iv.level].ids;
function voiceNext() {
  if (iv?.right == null) return;
  ivHush(); iv.i++; iv.out = []; iv.right = null; iv.shown = false; iv.msg = null;
  if (iv.i >= IV_N) { startStoneEnd(); return; }
  iv.q = iv.list[iv.i]; render(); ivCalls.push(setTimeout(callNow, 600));
}
const heldFire = `<path d="M-3 34 L2 -22" stroke-width="10"/><path d="M-3 34 L2 -22" stroke="#8a5a2b" stroke-width="6"/><path d="M-10 -20 H14 L9 -34 H-5 Z" fill="#6a5f66"/><path class="flame" d="M2 -32 C-18 -42 -12 -62 2 -84 C8 -68 20 -62 16 -46 C14 -36 8 -32 2 -32 Z" fill="#f58a2a"/><path class="flame" d="M2 -34 C-6 -42 -4 -54 3 -66 C8 -54 12 -44 2 -34 Z" fill="#f7d14a" stroke="none"/>`;
// Rows of big labyrinth blocks
const blocks = () => Array.from({ length: 5 }, (_, r) => Array.from({ length: 12 }, (_, k) => { const x = k * 96 - (r % 2 ? 48 : 0), c = ['#6f6478', '#786c80', '#685d72'][(k * 2 + r) % 3]; return `<rect x="${x}" y="${r * 52 - 8}" width="96" height="52" fill="${c}" stroke="#4a4154" stroke-width="3"/>`; }).join('')).join('');
function doorway(k, x, w, o) {
  const a = x - w / 2, b = x + w / 2, h = 46;
  return `<g id="door-${k}" class="door ${o.lit ? 'lit' : ''}"><path d="M${a - 20} 254 V${h + 60} C${a - 20} ${h - 22} ${b + 20} ${h - 22} ${b + 20} ${h + 60} V254 Z" fill="#8f8398" stroke="${BEAST_INK}" stroke-width="3"/><path d="M${a} 254 V${h + 64} C${a} ${h} ${b} ${h} ${b} ${h + 64} V254 Z" fill="${o.lit ? '#f7dfa0' : '#150f1c'}" stroke="${BEAST_INK}" stroke-width="3"/>
    ${o.lit ? `<g class="step-out">${friendIn(o.id, a + 8, h + 22, w - 16, 254 - h - 24)}</g>` : `<g class="dark-eyes"><ellipse cx="${x - 17}" cy="150" rx="10" ry="12" fill="#f7e27a"/><ellipse cx="${x + 17}" cy="150" rx="10" ry="12" fill="#f7e27a"/><circle cx="${x - 20}" cy="151" r="4.500" fill="#150f1c"/><circle cx="${x + 14}" cy="151" r="4.500" fill="#150f1c"/></g><g class="call-waves" fill="none" stroke="#f7e27a" stroke-width="5" stroke-linecap="round"><path d="M${x - 42} 128 q-16 22 0 44"/><path d="M${x - 58} 116 q-26 34 0 68"/><path d="M${x + 42} 128 q16 22 0 44"/><path d="M${x + 58} 116 q26 34 0 68"/></g>`}
    ${o.num ? `<circle cx="${x}" cy="${h - 12}" r="19" fill="#fff" stroke="${BEAST_INK}" stroke-width="3"/><text x="${x}" y="${h - 4}" text-anchor="middle" class="door-num">${o.num}</text>` : ''}</g>`;
}
function voicesScene() {
  const q = iv.q, open = iv.right != null;
  const doors = q.compare ? [0, 1].map(k => doorway(k, 540 + k * 270, 190, { num: k + 1, lit: open, id: q.calls[k].id })).join('') : doorway(0, 700, 290, { lit: open, id: q.id });
  return `<svg class="voyage iv-scene labyrinth ${open ? 'found' : ''}" viewBox="0 0 1000 300" role="img" aria-label="Note Beast holds up a torch in the dark labyrinth"><defs><radialGradient id="ivDark" gradientUnits="userSpaceOnUse" cx="292" cy="96" r="620"><stop offset="0" stop-color="#ffcf6a" stop-opacity=".34"/><stop offset=".26" stop-color="#3a2740" stop-opacity=".12"/><stop offset="1" stop-color="#0d0814" stop-opacity=".72"/></radialGradient><clipPath id="ivClip2"><rect width="1000" height="300" rx="10"/></clipPath></defs>
    <g clip-path="url(#ivClip2)"><rect width="1000" height="300" fill="#4a4154"/>${blocks()}<path d="M0 252 H1000 V300 H0 Z" fill="#564a5e" stroke="${BEAST_INK}" stroke-width="3"/><path d="M60 270 h60 M240 284 h80 M430 268 h50 M620 284 h70 M840 270 h60" stroke="#3f3548" stroke-width="4"/>
    <path d="M0 276 C80 262 120 290 206 272" fill="none" stroke="#e0404a" stroke-width="4"/><g transform="translate(212 268)" stroke="${BEAST_INK}" stroke-width="2"><circle r="13" fill="#e0404a"/><path d="M-9 -6 C-2 -2 4 -2 10 -5 M-11 2 C-3 5 5 5 11 2 M-4 -11 C-7 -3 -6 5 -2 12" fill="none" stroke="#8a1a24"/></g>
    <g id="iv-dark"><rect width="1000" height="300" fill="url(#ivDark)"/></g>${doors}${sideBeast(236, 258, 1.02, { pose: open && !iv.shown ? 'up' : 'show', hold: heldFire })}</g></svg>`;
}
function renderVoices() {
  const q = iv.q, ids = q.compare ? [] : voiceIds(), open = iv.right != null;
  const mark = v => `${iv.out.includes(String(v)) ? 'no' : ''} ${open && String(iv.right) === String(v) ? 'ok' : ''}`;
  const cards = q.compare ? `<div class="iv-cards two">${['The first one', 'The second one'].map((t, k) => `<button class="iv-card ${mark(k)}" data-act="iv-guess" data-v="${k}" ${open || iv.out.includes(String(k)) ? 'disabled' : ''}><b class="door-no">${k + 1}</b><strong>${t}</strong></button>`).join('')}</div>`
    : `<div class="iv-cards n${ids.length}">${ids.map(id => `<button id="pick-${id}" class="iv-card ${mark(id)}" data-act="iv-guess" data-v="${id}" ${open || iv.out.includes(id) ? 'disabled' : ''}>${friendCard(id)}<strong>${capital(ivName(id))}</strong><small>${esc(FRIENDS[id].who)}</small></button>`).join('')}</div>`;
  const c = q.compare ? q.calls[q.big] : q, staff = open && !q.compare ? `<div class="staff-wrap iv-mini">${staffSvg({ clef: 't', S: 13, width: 250, even: true, items: [c.a, c.b].map(p => ({ p, d: 'w', acc: parseP(p).acc || undefined })), extra: ({ x, Y, S, yTop, staffH }) => [c.a, c.b].map((p, k) => `<text class="map-l" x="${x[k]}" y="${Math.max(yTop + staffH, Y(stepOf(p))) + S * 2.1}" text-anchor="middle" font-size="${S * 1.3}">${prettySym(p)}</text>`).join('') })}</div>` : '';
  return `${ivTop()}${voicesScene()}${open ? '' : ivPromptRow()}
    <div class="feedback iv-say-line"><span class="${iv.msg?.good ? 'good big' : iv.shown ? 'how' : 'try'}">${iv.msg ? esc(iv.msg.text) : ''}</span></div>
    ${open ? `<div class="iv-reveal">${staff}<div class="next-row"><button class="start" data-act="iv-next">${iv.i >= IV_N - 1 ? 'Find the way out!' : 'On we go!'}</button><button class="ghost" data-act="iv-again">Hear it again</button></div></div>` : `<div class="next-row"><button class="ghost iv-hear" data-act="iv-again">${speakerIcon} Hear ${q.compare ? 'them' : 'it'} again</button></div>`}
    ${open && !q.compare ? '' : cards}`;
}

/* ---------- meeting the new intervals ---------- */
function playExample(id, dir, together) {
  ivHush(); const a = dir > 0 ? 60 : 72, b = a + dir * IVS[id][1];
  if (together) { tone(a, 0, 1.8, .5); tone(b, 0, 1.8, .5); } else { tone(a, 0, .85); tone(b, .85, 1.3); }
}
const EXAMPLE = { m2: 'E4', M2: 'C4', m3: 'D4', M3: 'C4', P4: 'C4', P5: 'C4', m6: 'E4', M6: 'C4', m7: 'D4', M7: 'C4', P8: 'C4' };
function renderMeet() {
  const lv = IV_LEVELS[iv.game][iv.level], dir = lv.dirs[0], head = `<header class="top"><h1>${IV_TITLE[iv.game]}</h1><button class="ghost" data-act="iv-menu">Back</button></header>`;
  const go = `<div class="next-row"><button class="start big" data-act="iv-play" data-l="${iv.level}">I’m ready!</button></div>`;
  if (iv.game === 'voices') {
    const all = lv.meet.length === 4 && !lv.together && dir < 0;
    const intro = lv.together ? 'Now each friend sings both notes at the same time. Tap each one and listen.' : all ? 'Now the friends start high and go down. Tap each one and listen.' : lv.meet.length > 1 ? 'Meet these friends. Each one has a special jump. Tap them and listen!' : 'Meet a new friend! Tap to listen.';
    return `${head}<h2>${esc(lv.name)}</h2><p class="lesson">${intro}</p><div class="iv-cards meet n${lv.meet.length}">${lv.meet.map(id => `<div class="iv-meet"><button id="pick-${id}" class="iv-card" data-act="iv-hear" data-v="${id}">${friendCard(id)}<strong>${capital(ivName(id))}</strong><small>${esc(FRIENDS[id].who)}</small></button>${dir > 0 && !lv.together ? `<p class="note">${esc(FRIENDS[id].hint)}</p>${FRIENDS[id].song ? `<button class="link" data-act="iv-song" data-v="${id}">Hear ${esc(FRIENDS[id].song[0])}</button>` : ''}` : ''}</div>`).join('')}</div>${go}`;
  }
  const n = IVS[lv.meet[0]][0], size = lv.meet.length === 2 && IVS[lv.meet[1]][0] === n;
  const intro = iv.level === 0 ? 'An interval is how far it is from one note to another. A 2nd goes to the very next letter. There are two sizes of 2nd!' : size ? 'A 3rd skips one letter, from line to line or from space to space. There are two sizes of 3rd!' : 'Count the letters, starting with the first note, to name an interval. Tap each one to hear it.';
  return `${head}<h2>${esc(lv.name)}</h2><p class="lesson">${intro}</p><div class="iv-lessons">${lv.meet.map(id => { const a = EXAMPLE[id], b = ivFrom(a, id, 1, 'none'), from = stepOf('C4'), big = IVS[id][0] > 4;
    return `<section class="iv-lesson"><h3>${capital(ivName(id))}</h3><div class="staff-wrap iv-mini">${staffSvg({ clef: 't', S: 14, width: 250, even: true, tight: true, items: [a, b].map(p => ({ p, d: 'w' })) })}</div>
      <p>${a[0]} to ${b[0]}${IVS[id][0] > 1 ? ` is ${Array.from({ length: IVS[id][0] + 1 }, (_, k) => letterOf(stepOf(a) + k)).join(', ')}` : ''}: ${halfSteps(IVS[id][1])}.</p>
      <div class="iv-piano">${pianoSvg({ from, whites: 8, marks: { [midiOf(a)]: 'iv-from', [midiOf(b)]: 'iv-to' }, letters: 'all', star: false })}</div><button class="ghost" data-act="iv-hear2" data-a="${a}" data-b="${b}">Hear it</button></section>`; }).join('')}</div>
    ${iv.level === 0 ? '<p class="note center">A half step goes to the very next key on the piano, black or white.</p>' : ''}${go}`;
}

/* ---------- the level menu, the end of a round, and the home screen ---------- */
const stars3 = n => `<span class="stars3">${[1, 2, 3].map(k => starSvg(n >= k)).join('')}</span>`;
function renderIvMenu() {
  const g = iv.game, now = ivNow(g), s = ivState(), rev = g === 'voices' && reviewReady();
  return `<header class="top"><h1>${IV_TITLE[g]}</h1><div class="row-btns">${g === 'voices' ? `<button class="start iv-review" data-act="iv-review" ${rev ? '' : 'disabled'}>Review</button>` : ''}<button class="ghost" data-act="home">Home</button></div></header>
    <div class="iv-hero">${g === 'stones' ? `<svg class="voyage" viewBox="0 0 400 190">${stoneMenuPic()}</svg><p class="lesson">Note Beast wants to cross the sea. Place the right note, and a stone will rise for him to hop on!</p>` : g === 'which' ? `${whMenuPic()}<p class="lesson">Look at the two notes. Does the music go up or down? Then count every line and space from the first note to the second, starting with 1. F, G, A is three letters, so F up to A is an ascending 3rd!</p>` : `<svg class="voyage" viewBox="0 0 400 190">${voiceMenuPic()}</svg><p class="lesson">Note Beast’s friends are lost in the dark Labyrinth. Listen to their voices and find them all!</p>`}</div>
    ${g === 'stones' || g === 'which' ? `<div class="row-btns"><span>Clef</span><div class="seg">${[['both', 'Take turns'], ['t', 'Treble'], ['b', 'Bass']].map(([v, t]) => `<button data-act="${g === 'which' ? 'wh-clef' : 'iv-clef'}" data-v="${v}" aria-pressed="${((g === 'which' ? s.whClef : s.clef) || 'both') === v}">${t}</button>`).join('')}</div></div>` : ''}
    <div class="iv-levels">${IV_LEVELS[g].map((lv, L) => { const open = ivOpen(g, L); return `<button class="iv-level ${L === now && open ? 'now' : ''}" data-act="iv-level" data-l="${L}" ${open ? '' : 'disabled'}><b>${L + 1}</b><span>${esc(lv.name)}</span>${open ? stars3(ivStars(g, L)) : `<span class="locked">${g === 'which' && !whReady(L) ? esc(whNeeds(L, true)) : 'Locked'}</span>`}</button>`; }).join('')}</div>
    <p class="note">Get ${IV_PASS} of ${IV_N} right on the first try to open the next level.${g === 'which' ? ' Each level opens once the jumps in it have 2 stars in Stepping Stones. A missed jump comes straight back, then again a little later.' : ''}${g === 'voices' ? (rev ? ' Review mixes the voices that were tricky with others you know.' : ' Review opens after you play level 2.') : ''}</p>`;
}
const stoneMenuPic = () => `<rect width="400" height="190" rx="10" fill="#bfe0f5"/><rect y="140" width="400" height="50" fill="#4f97c9"/>${[[70, 118, 'C4'], [180, 96, 'D4'], [290, 60, 'F4']].map(([x, y, p]) => stoneCol(x, y, p).replace(/330/g, '186')).join('')}<g>${sideBeast(180, 96, .42)}</g>`;
const voiceMenuPic = () => `<rect width="400" height="190" rx="10" fill="#3a3046"/>${Array.from({ length: 18 }, (_, k) => `<rect x="${(k % 6) * 70 - (Math.floor(k / 6) % 2 ? 35 : 0)}" y="${Math.floor(k / 6) * 48}" width="70" height="48" fill="#4f445c" stroke="#3a3046" stroke-width="3"/>`).join('')}<path d="M230 166 V80 C230 24 350 24 350 80 V166 Z" fill="#150f1c" stroke="#8f8398" stroke-width="9"/><ellipse cx="276" cy="96" rx="9" ry="11" fill="#f7e27a"/><ellipse cx="306" cy="96" rx="9" ry="11" fill="#f7e27a"/><circle cx="273" cy="97" r="4" fill="#150f1c"/><circle cx="303" cy="97" r="4" fill="#150f1c"/><rect y="164" width="400" height="26" fill="#2c2438"/>${sideBeast(110, 170, .72, { pose: 'show', hold: heldFire })}`;
function ivFinish() {
  const right = iv.first.filter(Boolean).length, stars = right === IV_N ? 3 : right >= IV_PASS ? 2 : 1, s = ivState()[iv.game], was = iv.review ? 3 : s[iv.level] || 0;
  iv.phase = 'done'; iv.scored = true; iv.right10 = right; iv.stars = stars; iv.opened = stars >= 2 && was < 2 && iv.level + 1 < IV_LEVELS[iv.game].length && !ivState().openAll;
  if (!iv.review) s[iv.level] = Math.max(was, stars);
  state.total = (state.total || 0) + IV_N; save(); render(); window.scrollTo?.({ top: 0 });
  if (stars >= 2) setTimeout(() => iv?.phase === 'done' && confetti(), 100);
  if (iv.game !== 'stones') grunt('happy', .2);
}
// After a review: which friends to listen for next time
function reviewNews() {
  const who = [...new Set(iv.list.filter((q, k) => !iv.first[k]).map(q => FRIENDS[q.id].who))];
  return who.length ? `Still a little tricky: ${who.length > 1 ? `${who.slice(0, -1).join(', ')} and ${who.at(-1)}` : who[0]}. Listen for ${who.length > 1 ? 'them' : 'that voice'} in your next Review!` : 'You knew every single voice!';
}
function renderIvDone() {
  const g = iv.game, last = iv.level + 1 >= IV_LEVELS[g].length, pass = iv.stars >= 2, waits = g === 'which' && pass && !last && !whReady(iv.level + 1);
  if (waits) iv.opened = false;
  return `<header class="top"><h1>${iv.review ? 'Review' : IV_TITLE[g]}</h1><button class="ghost" data-act="iv-menu">All levels</button></header><div id="confetti" class="confetti" aria-hidden="true"></div><span class="iv-done" hidden></span>
    ${g === 'which' ? `${stoneEndSvg(iv.end, true)}<div class="next-row"><button class="ghost" data-act="se-again">Watch the story again</button></div><div class="wh-done-wreath"><svg viewBox="20 10 100 110" aria-label="${iv.leaves || 0} laurel leaves">${whWreath()}</svg></div>` : g === 'voices' ? `${stoneEndSvg(iv.end, true)}<div class="next-row"><button class="ghost" data-act="se-again">Watch the story again</button></div>` : `${stoneEndSvg(iv.end, true)}<div class="iv-tune"><div class="prompt-row"><span class="prompt">You made a tune!</span><button class="ghost" data-act="iv-tune">Hear your tune</button><button class="ghost" data-act="se-again">Watch the story again</button></div>${tuneStaff()}</div>`}
    <div class="iv-result"><div class="stars3 big">${[1, 2, 3].map(k => starSvg(iv.stars >= k)).join('')}</div><p class="prompt">${iv.right10} of ${IV_N} right on the first try!</p>
    <p class="lesson">${g === 'voices' && iv.found.length ? 'Everyone is out of the Labyrinth! ' : ''}${g === 'which' ? `${esc(whNews())} ` : ''}${iv.review ? esc(reviewNews()) : waits ? `Level ${iv.level + 2} opens after Stepping Stones: ${esc(whNeeds(iv.level + 1).replace(/^Get 2 stars in Stepping Stones level \d+, /, '').replace(/,$/, ''))}.` : iv.opened ? `You opened level ${iv.level + 2}: ${esc(IV_LEVELS[g][iv.level + 1].name)}!` : pass ? '' : `Get ${IV_PASS} right on the first try to open the next level.`}</p>
    <div class="next-row">${iv.review ? '<button class="start" data-act="iv-review">Review again</button>' : pass && !last && !waits ? `<button class="start" data-act="iv-level" data-l="${iv.level + 1}">Next level</button><button class="ghost" data-act="iv-play" data-l="${iv.level}">Play this one again</button>` : `<button class="start" data-act="iv-play" data-l="${iv.level}">Play again</button>`}</div></div>`;
}
const tuneStaff = () => `<div class="staff-wrap iv-tune-staff">${staffSvg({ clef: iv.clef, S: 15, width: 760, even: true, items: iv.line.map((p, k) => ({ p, d: 'w', acc: shownAcc(iv.line, k) || undefined, cls: `tune-${k}` })) })}</div>`;
function playTune() { playSeq(iv.line.map((p, k) => ({ midi: midiOf(p), beats: k === IV_N ? 2 : 1 })), 130, k => { document.querySelectorAll('.iv-tune-staff .n-head').forEach(e => e.classList.toggle('now', e.classList.contains(`tune-${k}`))); }); }

const renderIv = () => iv.phase === 'menu' ? renderIvMenu() : iv.phase === 'meet' ? renderMeet() : iv.phase === 'ending' ? renderStoneEnd() : iv.phase === 'done' ? renderIvDone() : iv.game === 'stones' ? renderStones() : iv.game === 'which' ? renderWhich() : renderVoices();
// After the page is drawn: the hop itself
function ivAfter() {
  if (iv?.game === 'which' && iv.phase === 'play') { whAfter(); return; }
  const a = iv?.anim, el = document.getElementById('iv-hopper'), world = document.getElementById('iv-world');
  if (!a || !el?.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  iv.anim = null;
  const [x0, y0] = a.from, [x1, y1] = a.to, t = (x, y) => `translate(${x}px, ${y}px)`, top = Math.min(y0, y1) - 46;
  el.animate([{ transform: t(x0, y0) }, { transform: t(x0, y0), offset: .4, easing: 'cubic-bezier(.2,.6,.6,1)' }, { transform: t((x0 + x1) / 2, Math.max(98, top)), offset: .7, easing: 'cubic-bezier(.4,0,.8,.4)' }, { transform: t(x1, y1) }], { duration: 1150, fill: 'backwards' });
  if (a.cam !== a.camWas) world.animate([{ transform: `translateX(${-a.camWas}px)` }, { transform: `translateX(${-a.camWas}px)`, offset: .4 }, { transform: `translateX(${-a.cam}px)` }], { duration: 1250, easing: 'ease-in-out', fill: 'backwards' });
}
function ivLeave() { clearTimeout(ivTimer); seStop(); ivHush(); iv = null; }
function openIv(game) { clearTimeout(ivTimer); freeSpeaker(); seStop(); hsStop(); ivHush(); iv = { game, phase: 'menu' }; screen = 'iv'; render(); window.scrollTo?.({ top: 0 }); }
const ivHomeCards = () => [['stones', 'Place the next note: a 2nd up, a 3rd down, and farther. Each right note raises a stone for Note Beast to hop on.'], ['voices', 'Note Beast’s friends are lost in the dark. Listen to the two notes each one sings, and name the interval to find them.'], ['which', 'Two notes on the staff: is it an ascending 3rd, a descending 5th? Listen, look, and name the jump.']].map(([g, t]) => { const L = ivNow(g), shut = g === 'which' && !ivOpen(g, L); return `<section class="challenge-card"><div><h2>${IV_TITLE[g]}</h2><p class="note">${t} ${shut ? `${esc(whNeeds(L))} to open it.` : `Level ${L + 1}: ${esc(IV_LEVELS[g][L].name)}.`}</p></div><button class="start" data-act="iv-open" data-v="${g}">Go</button></section>`; }).join('');
// The grown-ups page: which intervals are solid, and a switch that opens every level
function ivParentHtml() {
  const r = ivState().rec, line = g => Object.keys(IVS).filter(id => r[`${g}-${id}`]).map(id => `<li><span>${capital(ivName(id))}</span><span>${r[`${g}-${id}`][1]} of ${r[`${g}-${id}`][0]}</span></li>`).join('');
  return `<section><h2>Intervals</h2><p class="note">Right on the first try, out of all the times each interval came up.</p>${['stones', 'voices', 'which'].map(g => `<h3>${IV_TITLE[g]}</h3>${(g === 'which' ? whParentLine() : line(g)) ? `<ul class="list">${g === 'which' ? whParentLine() : line(g)}</ul>` : '<p class="note">Not played yet.</p>'}`).join('')}<p class="note">In ${IV_TITLE.which}, an answer with “I Helped With This One” ticked counts as a miss here.</p>
    <div class="row-btns"><span>Levels</span><div class="seg">${[['0', 'Open one at a time'], ['1', 'All open']].map(([v, t]) => `<button data-act="iv-openall" data-v="${v}" aria-pressed="${!!ivState().openAll === (v === '1')}">${t}</button>`).join('')}</div></div></section>`;
}

// intervals.js loads before app.js (the home screen draws its cards), so its buttons are added once everything has loaded
window.addEventListener('DOMContentLoaded', () => Object.assign(ACTIONS, {
  'iv-open'(d) { openIv(d.v); },
  'iv-menu'() { openIv(iv.game); },
  'iv-level'(d) { const L = +d.l, g = iv.game; if (!ivOpen(g, L)) return; if (IV_LEVELS[g][L].meet) { clearTimeout(ivTimer); ivHush(); iv = { game: g, phase: 'meet', level: L }; render(); window.scrollTo?.({ top: 0 }); } else ACTIONS['iv-play'](d); },
  'iv-play'(d) { ivHush(); (iv.game === 'stones' ? startStones : iv.game === 'which' ? startWhich : startVoices)(+d.l); window.scrollTo?.({ top: 0 }); },
  'iv-clef'(d) { ivState().clef = d.v; save(); render(); },
  'iv-openall'(d) { ivState().openAll = d.v === '1'; save(); render(); },
  'iv-review'() { startReview(); },
  'iv-check'() { stoneCheck(); },
  'iv-help'() { iv.help = true; render(); },
  'iv-acc'(d) { if (iv.sel == null || iv.busy) return; iv.acc = d.v; document.getElementById('placed').innerHTML = placedStone(); tone(midiOf(selPitch()), 0, .5, .5); ivAccButtons(); },
  'iv-say'() { ivSayPrompt(); },
  'iv-guess'(d) { voiceGuess(d.v); },
  'iv-again'() { if (iv.right != null && !iv.q.compare) { ivHush(); playCall(iv.q); } else callNow(); },
  'iv-next'() { voiceNext(); },
  'iv-hear'(d) { const lv = VOICES[iv.level]; playExample(d.v, lv.dirs[0], lv.together); },
  'iv-hear2'(d) { ivHush(); tone(midiOf(d.a), 0, .85); tone(midiOf(d.b), .85, 1.3); },
  'iv-song'(d) { ivHush(); const w = FRIENDS[d.v].song[1].split(' '); playSeq(Array.from({ length: w.length / 2 }, (_, k) => ({ midi: midiOf(w[k * 2]), beats: +w[k * 2 + 1] })), 120); },
  'iv-tune'() { playTune(); },
}));
