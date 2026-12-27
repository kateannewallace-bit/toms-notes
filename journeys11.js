/* Note Beast On The High Seas, made again (Katie, 2026-12-27: Tom loves the octopus at Poseidon's; make this one "less dull and more
   like this"). The old voyage was a quiet row past islands and mermaids. Now four things happen to Note Beast on the way:
   - Talos, the bronze giant who guards Crete, throws boulders at ships (Apollonius, Argonautica 4.1638–1688), until he sees who it is
   - the volcano of Thera, which really did erupt in the Bronze Age and send great waves across the sea to Crete (about 1600 BC;
     the buried town of Akrotiri), and Note Beast surfs the wave
   - the aspidochelone, a sea beast so big that sailors take it for an island and land on it (the Greek Physiologus, ch. 17)
   - a crested sea serpent like the pair in Virgil (Aeneid 2.203–211), which wraps the boat at night, until he bellows at it
   Then the sun comes up over Athens. Everybody is whole and named, nobody is hurt, and the welcome stays hidden until he gets there. */

const HS_WATER = 190;
// a boulder with speed lines, thrown by Talos; it flies in an arc and lands with a splash
const talosBoulder = (x, k) => `<g class="ts-boulder" style="animation-delay:${k * .55}s">${jg(x, 176, .5, '<path d="M-46 -8 C-48 -36 -22 -52 0 -48 C28 -50 48 -28 46 -4 C48 24 26 44 2 44 C-28 48 -46 24 -46 -8 Z" fill="#9a9086"/><path d="M-24 -24 L-8 -8 L-16 10 M10 -34 L18 -14 M12 14 L30 8" fill="none" stroke="#6f675e" stroke-width="4"/>')}</g>
  <g class="ts-splash" style="animation-delay:${k * .55 + .9}s">${splashUp(x, 204)}</g>`;
const talosRock = '<path d="M-26 6 C-34 -18 -14 -36 4 -32 C24 -34 34 -10 26 8 C18 24 -16 24 -26 6 Z" fill="#9a9086"/><path d="M-12 -14 L0 -2 L-6 12" fill="none" stroke="#6f675e" stroke-width="3"/>';
// Thera before its top blew off: a steep cone with a smoking crater; .th-blast shows when it erupts
const thera = x => jg(x, HS_WATER + 4, .86, `
  <g class="th-plume">${[[-50, -196, 1.5], [10, -208, 1.5], [-86, -226, 2], [-4, -240, 2.2], [70, -222, 1.7]].map(([a, b, s]) => jcloud(a - 40 * s / 1.6, b, s, '#5a4a4e')).join('')}</g>
  <path d="M-230 0 C-150 -30 -86 -120 -44 -158 L-28 -148 L-10 -156 L12 -146 L34 -158 C80 -110 150 -30 236 0 Z" fill="#8a6a5a"/>
  <path d="M-150 -34 C-110 -60 -80 -96 -62 -124 M150 -34 C110 -60 82 -96 62 -126 M-60 -30 C-50 -56 -44 -70 -40 -92 M84 -20 l-14 -34" fill="none" stroke="#6b4e42" stroke-width="4"/>
  <path d="M-214 0 C-180 -16 -150 -20 -120 -16 C-60 -22 80 -22 130 -16 C170 -20 200 -12 226 0 Z" fill="#8fa86a"/>
  ${[-140, -104, 96, 132].map((a, k) => `<path d="M${a} -14 v-16 h26 v16 Z" fill="#f3ecd9"/><path d="M${a - 3} -30 h32" stroke="${k % 2 ? '#3f6fa8' : '#b8322a'}" stroke-width="5"/><path d="M${a + 10} -14 v-9 h6 v9" fill="#5b3922" stroke-width="2"/>`).join('')}
  <g class="th-puff"><circle cx="-6" cy="-168" r="12" fill="#c9c0ba"/><circle cx="8" cy="-186" r="15" fill="#d8d0ca"/></g>
  <g class="th-blast"><path d="M-30 -148 C-50 -200 -40 -230 -14 -250 C-14 -226 0 -216 4 -244 C22 -226 40 -196 24 -148 Z" fill="#f3782a"/><path d="M-14 -148 C-24 -180 -16 -204 -4 -214 C0 -196 10 -196 12 -206 C22 -186 18 -164 12 -148 Z" fill="#ffe27a" stroke="none"/>
    <path d="M-30 -148 C-40 -110 -70 -90 -76 -50 C-66 -44 -58 -52 -52 -64 C-40 -90 -20 -104 -16 -150 Z M18 -148 C20 -110 48 -96 60 -50 C52 -40 44 -46 38 -60 C30 -86 6 -100 4 -150 Z" fill="#f3502a"/><path d="M-26 -140 C-36 -106 -58 -90 -64 -62 M14 -140 C20 -108 40 -90 50 -62" fill="none" stroke="#ffd060" stroke-width="4"/></g>`);
const lavaBomb = (x, k) => `<g class="th-bomb" style="animation-delay:-${k * .37}s"><g transform="translate(${x} 190)" stroke="${BEAST_INK}" stroke-width="2.5"><path d="M-6 -6 C-2 -26 10 -34 22 -52 C22 -30 16 -14 10 0 Z" fill="#f7a030"/><circle r="11" fill="#5a3a34"/><path d="M-5 -3 l5 4 l5 -5" fill="none" stroke="#ff8a3a" stroke-width="3"/></g></g>`;
// the giant wave he surfs: a tall blue wall behind him that curls over at the top, sloping down under the boat
const giantWave = `<g stroke="#1f5a8a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M-120 310 V96 C-70 34 10 6 86 14 C150 20 196 56 188 96 C182 122 150 124 142 104 C136 90 150 80 160 88 C150 62 110 60 104 96 C100 160 190 206 330 222 C480 238 620 226 760 310 Z" fill="#3f86bf"/>
  <path d="M-40 300 C-40 180 10 90 74 60 M10 300 C16 210 40 150 84 112 M90 300 C96 250 110 220 140 196 M200 300 C210 270 226 256 246 244 M320 300 C340 278 360 268 384 260" fill="none" stroke="#8cc4e6" stroke-width="5"/></g>
  <g stroke="#7ab0d0" stroke-width="2.5" fill="#fff"><path d="M-120 96 C-70 34 10 6 86 14 C150 20 196 56 188 96 C182 122 150 124 142 104 C130 112 116 100 122 86 C104 92 90 74 102 62 C84 62 72 46 84 36 C60 44 34 38 30 34 C0 58 -40 56 -48 70 C-70 98 -100 96 -120 120 Z"/></g>${[[210, 90, 7], [226, 116, 5], [204, 134, 6], [240, 78, 4], [120, 144, 5]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="#fff" stroke="#7ab0d0" stroke-width="2"/>`).join('')}`;
/* The aspidochelone: a turtle as big as an island. (x, y) is the middle of its back at the waterline. mode: 'island' (only the back
   shows), 'peek' (the head comes up, one eye open), 'mad' (roaring at the boat on its back), 'glad' (it liked the scratch) */
const AS = { skin: '#6f9a6a', dark: '#4a6f4a', shell: '#9a7a4a', edge: '#6b5030', moss: '#7fa850' };
function aspidHead(mode) {
  const mad = mode === 'mad', glad = mode === 'glad';
  return `<path d="M-16 18 C-46 24 -76 30 -92 46 C-72 66 -20 66 34 42 Z" fill="${AS.skin}" ${mad ? '' : 'transform="translate(0 -14)"'}/>${mad ? '<path d="M-92 4 C-60 14 -20 14 10 18 L-10 34 C-40 36 -70 40 -86 46 C-92 34 -96 18 -92 4 Z" fill="#8a2a3a" stroke-width="2.5"/><path d="M-40 38 C-54 28 -34 20 -14 26 L-10 34 Z" fill="#e88a8a" stroke-width="2"/>' : ''}
    <path d="M46 -30 C30 -76 -46 -84 -86 -48 C-108 -28 -114 -2 -106 14 L-94 2 C-62 12 -20 12 16 20 L46 30 Z" fill="${AS.skin}"/>
    <path d="M-114 -2 C-118 14 -112 26 -102 30 C-98 18 -96 10 -94 2 Z" fill="#c9b070"/><path d="M-94 -24 l5 3" stroke-width="5"/>
    <path d="M-20 -62 l10 12 l14 -8 M10 -54 l6 14 l16 -4 M-4 -34 l12 8 M24 -20 l-12 12" fill="none" stroke="${AS.dark}" stroke-width="4"/>
    <path d="M-60 -68 C-54 -84 -36 -88 -30 -78 C-22 -92 -2 -86 0 -76 C12 -84 28 -72 22 -60 C0 -66 -30 -70 -60 -68 Z" fill="${AS.moss}"/>
    ${glad ? '<path d="M-68 -34 Q-54 -50 -40 -34" fill="none" stroke-width="6"/><path d="M-90 4 C-70 16 -40 18 -22 8" fill="none" stroke-width="4"/><ellipse cx="-34" cy="-14" rx="10" ry="6" fill="#e8a08a" stroke="none"/>'
      : `<ellipse cx="-54" cy="-34" rx="19" ry="${mad ? 19 : 12}" fill="#fff3a0"/><ellipse cx="-58" cy="-33" rx="5" ry="${mad ? 14 : 9}" fill="${BEAST_INK}" stroke="none"/><path d="${mad ? 'M-78 -62 L-32 -46' : 'M-76 -46 C-66 -52 -44 -52 -34 -44'}" fill="none" stroke-width="7"/>`}`;
}
function aspidochelone(x, y, mode) {
  const head = mode !== 'island', up = mode === 'mad' || mode === 'glad';
  return jg(x, y, 1, `${up ? `<path d="M-270 6 C-320 -10 -350 -40 -352 -70 C-330 -60 -290 -50 -258 -26 Z" fill="${AS.skin}"/><path d="M236 18 C290 -2 330 14 346 44 C310 52 262 48 230 38 Z" fill="${AS.skin}"/>` : ''}
    ${head ? `${taper(up ? [220, 20, 290, 10, 330, -20, 346, -78] : [240, 40, 290, 30, 320, 20, 336, 0], 78, 58, AS.skin)}<g transform="translate(${up ? '352 -92' : '340 -8'})">${aspidHead(mode)}</g>${up ? `<path d="M318 -20 q14 12 30 8 M306 0 q14 12 32 10" fill="none" stroke="${AS.dark}" stroke-width="4"/>` : ''}` : ''}
    <path d="M-280 14 C-250 -50 -160 -96 -20 -102 C120 -104 220 -60 268 14 Z" fill="${AS.moss}"/>
    <path d="M-180 -58 C-150 -30 -110 -24 -86 -36 M-40 -98 C-44 -70 -10 -56 20 -66 M90 -88 C80 -60 110 -40 150 -48" fill="none" stroke="#5f8840" stroke-width="4"/>
    ${palmish(-190, -46, 1)}${palmish(-120, -76, 1.1)}${olive(120, -86, .7)}${olive(186, -52, .6)}${rock(30, -98, .8)}
    <path d="M-292 24 C-296 -4 -260 -14 -210 -10 C-80 -2 120 -2 210 -10 C262 -14 284 0 278 24 C200 48 -210 48 -292 24 Z" fill="#e3cf9c"/>
    ${head ? `<path d="M-292 24 C-210 48 200 48 278 24 C270 44 230 58 180 60 L-190 60 C-250 58 -286 44 -292 24 Z" fill="${AS.shell}"/><path d="${[-220, -150, -80, -10, 60, 130, 200].map(a => `M${a} 40 l-8 19`).join(' ')}" stroke="${AS.edge}" stroke-width="5"/>` : ''}`);
}
// a leaning little palm, as grew on Crete (the Cretan date palm, seen on Minoan pottery)
const palmish = (x, y, s) => jg(x, y, s, `<path d="M0 4 C6 -14 2 -30 10 -46" fill="none" stroke-width="10"/><path d="M0 4 C6 -14 2 -30 10 -46" fill="none" stroke="#9a6f42" stroke-width="5"/><g class="sway"><path d="M10 -46 C-10 -60 -30 -54 -36 -38 C-22 -44 -8 -44 10 -46 C-4 -72 -22 -76 -32 -70 C-16 -66 -4 -58 10 -46 C10 -72 24 -84 38 -80 C26 -72 18 -60 10 -46 C28 -62 46 -58 52 -42 C38 -46 26 -46 10 -46 Z" fill="#4f8a3a"/></g>`);
// the sea serpent: green, with a blood-red crest. Its head is drawn facing left, its neck joining at (0, 0)
const SS = { skin: '#2f8a6a', dark: '#1f5f4a', belly: '#d9e08a', crest: '#c8382e' };
const serpentHead = scared => `<path d="M34 -12 L58 -40 L30 -34 L36 -62 L10 -44 L4 -70 L-14 -44 L-30 -58 L-34 -36 Z" fill="${SS.crest}"/>
  ${scared ? '<path d="M-14 12 C-40 16 -70 18 -92 20 C-86 36 -30 38 26 18 Z" fill="#2f8a6a"/><path d="M-96 8 C-88 14 -78 8 -70 14 C-62 8 -54 14 -46 10" fill="none" stroke-width="4"/>' : `<path d="M-100 -4 C-70 6 -30 8 0 8 L-12 26 C-40 30 -64 38 -86 48 C-98 34 -104 14 -100 -4 Z" fill="#8a1a2a"/><path d="M-20 22 C-44 28 -70 36 -90 50 C-70 66 -14 56 30 22 Z" fill="${SS.skin}"/><path d="M-84 44 l2 -14 l9 9 l3 -13 l9 8" fill="#fff" stroke-width="2"/><path d="M-30 20 C-60 18 -84 28 -116 22 m0 0 l-12 -8 m12 8 l-12 8" fill="none" stroke="#f05a6a" stroke-width="5"/>`}
  <path d="M38 -22 C10 -46 -46 -46 -96 -24 C-112 -16 -112 0 -100 4 C-66 8 -30 10 6 12 L36 20 Z" fill="${SS.skin}"/>${scared ? '' : '<path d="M-98 4 l5 17 l8 -14 l6 15 l8 -13 l5 11 l6 -10" fill="#fff" stroke-width="2"/>'}
  <circle cx="-96" cy="-14" r="3" fill="${BEAST_INK}" stroke="none"/>${scared ? `<circle cx="-38" cy="-26" r="15" fill="#fff"/><circle cx="-38" cy="-26" r="4" fill="${BEAST_INK}" stroke="none"/><path d="M-54 -46 L-26 -52" stroke-width="5"/>` : `<ellipse cx="-38" cy="-22" rx="14" ry="11" fill="#f7e05a"/><ellipse cx="-40" cy="-22" rx="3.500" ry="9" fill="${BEAST_INK}" stroke="none"/><path d="M-60 -40 L-20 -30" stroke-width="7"/>`}`;
const serpentNeck = (scared = false) => `<g stroke="${BEAST_INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${taper([760, 330, 860, 230, 640, 190, 716, 84], 58, 40, SS.skin, { dots: SS.belly, side: 1 })}<path d="M790 268 l26 -14 l-8 26 M776 224 l30 -4 l-16 22 M716 196 l-16 -22 l-8 24 M704 150 l-18 -18 l-4 24" fill="${SS.crest}"/><g transform="translate(706 82)">${serpentHead(scared)}</g></g>`;
const coilBack = `<g stroke="${BEAST_INK}" stroke-width="3" stroke-linejoin="round">${taper([252, 124, 296, 96, 312, 170, 296, 240], 30, 30, SS.skin)}${taper([476, 140, 520, 108, 540, 180, 530, 250], 30, 28, SS.skin)}</g>`;
const coilFront = `<g stroke="${BEAST_INK}" stroke-width="3" stroke-linejoin="round">${taper([226, 300, 196, 210, 204, 150, 256, 124], 34, 30, SS.skin, { dots: SS.belly })}${taper([452, 300, 424, 230, 432, 166, 482, 140], 34, 30, SS.skin, { dots: SS.belly })}${taper([540, 300, 590, 236, 640, 232, 668, 300], 34, 34, SS.skin, { dots: SS.belly, side: -1 })}${taper([120, 300, 96, 250, 60, 214, 40, 224, 24, 230, 30, 250, 44, 246], 28, 6, SS.skin)}</g>`;
const HS = { talos: 940, thera: 1440, isle: 1900, snake: 2420, roar: 2680 };
JOURNEYS.sea = {
  intro: 'Note Beast must row from the island of Crete all the way to Athens. The sea is big, and full of surprises. Row, Note Beast, row!',
  title: 'Note Beast On The High Seas', aria: 'Note Beast rowing a boat from Crete to Athens, past the giant Talos, an erupting volcano, a living island and a sea serpent',
  sky: ['#8fcdf0', '#eaf5fb'], sight: 'Athens is in sight!', done: 'Note Beast made it to Athens!', mood: 'nervous',
  travelerKey: p => { const x = travelerX(p); return x < 1290 ? 'row' : x < 1530 ? 'surf' : x < HS.isle ? 'row' : x < 2090 ? 'perch' : x < HS.snake ? 'row' : x < HS.roar ? 'coil' : 'row'; },
  traveler: p => { const k = JOURNEYS.sea.travelerKey(p);
    if (k === 'surf') return `<g class="hs-surf">${giantWave}<g transform="translate(24 -26) rotate(9 356 200)">${rowerSvg()}</g><path d="M470 232 C500 214 540 214 566 232 C590 236 600 252 590 262 H440 C438 248 450 236 470 232 Z" fill="#fff" stroke="#7ab0d0" stroke-width="2.5"/></g>`;
    if (k === 'perch') return `<g class="hs-swim">${aspidochelone(356, 226, 'mad')}<g transform="translate(0 -6) rotate(-6 356 210)">${rowerSvg()}</g><path d="M60 292 q14 -12 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0" fill="none" stroke="#fff" stroke-width="5"/></g>${tag(560, 288, 'The aspidochelone, a living island', true)}`;
    if (k === 'coil') return `<g class="hs-squeeze">${serpentNeck()}${coilBack}<g transform="translate(0 -4)">${rowerSvg()}</g>${coilFront}</g>${tag(790, 288, 'The sea serpent', true)}`;
    return rowerSvg(); },
  beats: [
    [440, 'hs1', 'THUD… THUD… THUD… Who’s that on the beach?', () => { boomSound(.1, .4); boomSound(.8, .4); boomSound(1.5, .4); }],
    [590, 'hs2', 'Talos, the bronze giant! He’s throwing BOULDERS! Row!', () => { [0, .55, 1.1].forEach(t => splash(.9 + t)); }],
    [770, 'hit1', '“Oh! It’s only YOU, Note Beast! Have a nice trip!”', () => grunt('happy', .1)],
    [980, 'hs3', 'That mountain is smoking. And rumbling…', () => boomSound(.1, 2, .6)],
    [1120, 'hs4', 'KABOOM! The volcano blows its top!', () => { const a = audioReady(); if (a) noiseBurst(a.currentTime + .05, .5, 1800, 200, .8, .6); boomSound(.15, 2.4, .9); }],
    [1290, 'hs5', 'It made a GIANT WAVE! Hang on! SURF, Note Beast!', () => { windSound(.05, .6); splash(.6); }],
    [1530, 'hs6', 'SPLOOSH! What a ride! …Phew.', () => { splash(.1); splash(.35); }],
    [1680, 'hs7', 'A quiet little island. Time to stop for a rest.'],
    [1800, 'hs8', 'Wait… did that island just open its EYE?', () => blub(.1)],
    [HS.isle, 'hs9', 'It’s not an island. It’s a MONSTER! And he’s ON it!', () => giantRoar(.05)],
    [2090, 'hit2', 'He gives it a scratch with his oar. “Ahhh! That’s the spot!”', () => [0, .14, .28, .42].forEach((t, k) => eTone(300 + (k % 2) * 80, .1 + t, .12, .16, 'triangle'))],
    [2190, 'fx-dusk', 'The sun goes down. It’s getting dark…'],
    [2300, 'fx-night'], [2300, 'hs11', 'What are those two yellow lights?', () => { eTone(110, .1, .8, .2, 'sine'); eTone(104, .9, .9, .2, 'sine'); }],
    [HS.snake, 'hs12', 'A SEA SERPENT! It’s wrapped around the boat!', () => { const a = audioReady(); if (a) noiseBurst(a.currentTime + .05, 1.4, 5200, 3000, .4, .8); grunt('sad', .5); }],
    [HS.roar, 'hit3', 'MOOOOOO! Note Beast bellows his loudest bellow!', () => giantRoar(.05)],
    [2800, 'hs14', 'The serpent dives. It won’t be back!', () => splash(.1)],
    [2900, 'fx-dawn', 'The sun comes up, and here come the dolphins!', () => blub(.1)], [3080, 'fx-day']],
  back: () => `${fxBack({ sun: [880, 70] })}<g class="hs-ash"><rect width="1000" height="300" fill="#4a2a34"/><rect y="90" width="1000" height="120" fill="#b8482a" fill-opacity=".45"/>${[[-20, -8, 3], [220, -20, 3.4], [480, -14, 3], [720, -22, 3.6]].map(([a, b, s]) => jcloud(a, b, s, '#3a2a30')).join('')}</g>`,
  world: () => {
    const isleAt = HS.isle + 6;
    return `${[[160, 30, 1], [620, 46, .8], [2060, 40, .9], [3060, 26, 1]].map(([x, y, s]) => jcloud(x, y, s)).join('')}${gullPic(300, 60, .8)}${gullPic(3180, 80, .8)}${gullPic(3240, 60, .7)}
      ${cretePic()}<path d="M340 ${HS_WATER} C420 168 520 166 620 168 L1080 168 C1110 170 1130 180 1146 ${HS_WATER} Z" fill="#e3cf9c" stroke="${BEAST_INK}" stroke-width="2.5"/>${palmish(470, 170, 1)}${palmish(560, 170, .8)}${cypress(640, 172, 60)}${rock(1070, 174, 1)}${rock(1100, 176, .7)}
      ${foe(1, `<g class="ts-stomp">${jg(HS.talos, 180, .43, talos('angry', ['M-25 -119 L-44 -146 L-22 -186', 'M25 -119 L44 -146 L22 -186'], [`<g transform="translate(22 -16) scale(1.2)">${talosRock}</g>`, null]))}</g>`, jg(HS.talos, 180, .43, talos('happy', ['M-25 -119 L-42 -92 L-34 -66', 'M25 -119 L46 -140 L58 -176'])))}
      ${thera(HS.thera)}
      <g class="as-isle">${aspidochelone(isleAt, 226, 'island')}</g><g class="as-peek">${aspidochelone(isleAt, 226, 'peek')}</g>
      <g class="as-glad"><g class="as-sink">${aspidochelone(2096, 226, 'glad')}</g></g>
      <g class="ss-flee"><g class="ss-sink"><g transform="translate(${HS.roar - 350} 0)">${serpentNeck(true)}</g></g></g>
      ${athensPic()}
      <rect x="-200" y="${HS_WATER}" width="${WORLD_W + 400}" height="120" fill="#4f8fc4"/>${wavesRun(-200, 4200, 232, '#7fb4dc')}${wavesRun(-180, 4200, 282, '#7fb4dc')}
      ${tag(HS.talos, 222, 'Talos, the bronze giant', true)}${tag(HS.thera, 224, 'Thera', true)}
      <g class="ts-rain">${[640, 760, 700].map(talosBoulder).join('')}</g>
      <g class="th-rain">${[1180, 1290, 1400, 1520, 1640, 1750].map(lavaBomb).join('')}</g>
      <g class="ss-eyes">${[-24, 24].map(d => `<ellipse cx="${2760 + d}" cy="196" rx="15" ry="11" fill="#f7e05a" stroke="${BEAST_INK}" stroke-width="3"/><ellipse cx="${2758 + d}" cy="196" rx="3.500" ry="9" fill="${BEAST_INK}"/>`).join('')}<path d="M2716 176 L2752 186 M2804 176 L2768 186" stroke="${BEAST_INK}" stroke-width="7" stroke-linecap="round"/><path d="M2690 214 q16 -10 32 0 t32 0 t32 0 t32 0" fill="none" stroke="#dff0fa" stroke-width="4"/></g>
      ${foe(3, '', `<g class="ss-foam">${tyFoam(3080, 222)}</g>`, POW(2840, 90, 'MOOOO!', '#f7d14a'))}
      <g class="hs-dolphins">${[[3130, 214, .5, 0], [3260, 224, .58, .5], [3400, 214, .46, 1]].map(([a, b, s, d]) => `<g class="pg-leap" style="animation-delay:-${d}s">${SEA_DOLPHIN(a, b, s)}</g>`).join('')}</g>`; },
  front: () => `<path class="waves" d="${Array.from({ length: 30 }, (_, k) => `M${k * 40 - 40} 214 q10 -8 20 0 t20 0`).join(' ')}" fill="none" stroke="#cfe6f5" stroke-width="3"/>${fxFront()}`,
  arrival: () => `${athensCrowdSvg()}${petalsSvg()}${bubbleSvg('Welcome to Athens!')}`,
  step: () => splash(.35),
};
