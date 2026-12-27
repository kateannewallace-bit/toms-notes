/* Note Beast Flies on Pegasus, made again (Katie, 2026-12-17: "add incident and interest, as you did with Note Beast Dives Down
   to Poseidon"). The old flight was a quiet ride over sheep and temples; now things happen on the way, each from the old stories:
   - Pegasus strikes Mount Helicon with his hoof and the Hippocrene spring bubbles up (Pausanias 9.31.3; Ovid, Metamorphoses 5.256–264)
   - the Stymphalian birds, as big as cranes, with strong straight beaks and bronze feathers they shoot like arrows; a bronze rattle
     scares them off (Pausanias 8.22.4–5; Apollodorus 2.5.6)
   - Daedalus and Icarus on wings of feathers and wax; here Pegasus nudges Icarus back down before the wax melts (Ovid, Met. 8.183–235)
   - a gadfly stings Pegasus over Athens, he bucks and his rider falls off (Hyginus, Astronomica 2.18; scholia on Pindar, Isthmian 7),
     but here Pegasus dives and catches him
   - Zeus throws a thunderbolt: Pegasus carries Zeus's thunder and lightning (Hesiod, Theogony 285–286), so Note Beast catches it
   - Boreas, the North Wind, bearded and winged, in a cloak and boots and blowing a twisted shell, as he is carved on the Tower of the
     Winds in Athens; his gust tumbles them, then carries them on
   - the fires that still burn out of the rocks of Mount Chimaera in Lycia (Pliny, Natural History 2.236; today's Yanartaş)
   - Typhon, the storm giant with snakes growing from his shoulders (Hesiod, Theogony 820–835), bearded and winged as on the Chalcidian
     hydria in Munich (inv. 596). Zeus beat him with thunderbolts, so Note Beast throws the one he caught
   Katie, 2026-12-27: Tom loves the octopus at Poseidon's, so the scares now happen to Note Beast himself: a hint, a grab, a funny escape.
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
// a low boom or rumble
const boomSound = (when = 0, len = 1.6, vol = .7) => { const a = audioReady(); if (a) noiseBurst(a.currentTime + when, len, 160, 50, vol, .8, 'lowpass'); };
const tingSound = (when = 0, n = 5) => { for (let k = 0; k < n; k++) eTone(1700 + (k * 370) % 900, when + k * .13, .12, .1, 'triangle'); };
// a Stymphalian bird flying left: crane-sized, with a heavy straight beak, a cross eye and wings of bronze feathers
const bronzeWing = 'M-8 -6 C-22 -34 -12 -62 12 -78 L10 -62 L24 -68 L20 -52 L34 -54 L27 -40 L40 -38 L28 -26 L36 -20 L18 -4 Z';
const stymph = (x, y, s, k, o = {}) => jg(x, y, o.flip ? [-s, s] : s, `<g class="flap-slow" style="animation-delay:${k * .13}s"><path transform="translate(8 0) scale(.9)" d="${bronzeWing}" fill="#9a6226"/></g>
  <path d="M20 -4 L56 -12 L48 0 L58 8 L20 8 Z" fill="#b8762e"/><path d="M10 12 L36 20 l8 -3 M36 20 l7 4" fill="none" stroke-width="3"/>
  <path d="M-26 -8 C-14 -18 16 -16 26 -2 C16 14 -14 14 -26 4 Z" fill="#8a5a3a"/><path d="M-20 -8 C-32 -16 -42 -18 -48 -16 L-46 0 C-36 2 -26 6 -18 6 Z" fill="#8a5a3a"/>
  <circle cx="-52" cy="-10" r="11" fill="#8a5a3a"/><path d="M-46 -20 l8 -10 l-1 11 l10 -5 l-6 10" fill="#d99a3a"/>
  ${o.scared ? '<path d="M-61 -13 L-92 -16 L-64 -7 Z M-62 -5 L-86 4 L-58 0 Z" fill="#d99a3a"/>' : '<path d="M-61 -14 L-98 -6 L-60 -1 Z" fill="#d99a3a"/><path d="M-62 -7 L-90 -6" stroke-width="1.8"/>'}
  <circle cx="-55" cy="-12" r="${o.scared ? 4.5 : 3.5}" fill="#fff3b0" stroke-width="1.5"/><circle cx="-56" cy="-12" r="1.6" fill="${BEAST_INK}" stroke="none"/>${o.scared ? '' : '<path d="M-62 -19 L-49 -15" stroke-width="3"/>'}
  <g class="flap-slow" style="animation-delay:${k * .13}s"><path d="${bronzeWing}" fill="#d99a3a"/><path d="M-2 -10 C-8 -32 -2 -52 10 -66 M6 -10 C4 -28 10 -44 20 -54 M14 -10 C16 -22 20 -32 27 -40" fill="none" stroke="#8a5420" stroke-width="2.2"/></g>`);
// one bronze feather, flying point first to the left
const bronzeDart = (x, y, k) => `<g class="st-dart" style="animation-delay:-${k * .23}s"><g transform="translate(${x} ${y})" stroke="${BEAST_INK}" stroke-width="2" stroke-linejoin="round"><path d="M0 0 L16 -7 L44 -8 L38 -2 L48 0 L38 3 L44 8 L16 7 Z" fill="#d99a3a"/><path d="M4 0 H42" stroke="#8a5420" stroke-width="1.8"/></g></g>`;
// the bronze rattle that scares them away: clappers on a handle
const bronzeRattle = (x, y) => `<g class="pg-rattle"><g transform="translate(${x} ${y})" stroke="${BEAST_INK}" stroke-width="2.5" stroke-linejoin="round"><path d="M0 12 V-16" stroke-width="8"/><path d="M0 12 V-16" stroke="#8a5a2b" stroke-width="4"/><path d="M-4 -16 C-22 -24 -26 -48 -14 -56 C-4 -50 0 -32 -1 -16 Z M4 -16 C22 -24 26 -48 14 -56 C4 -50 0 -32 1 -16 Z" fill="#d99a3a"/><path d="M-14 -50 C-16 -38 -12 -28 -6 -22 M14 -50 C16 -38 12 -28 6 -22" fill="none" stroke="#8a5420" stroke-width="2"/></g></g>`;
const gadfly = (x, y, s) => `<g class="gf-buzz">${jg(x, y, s, `<path d="M4 -8 C-2 -34 24 -44 34 -30 C36 -20 22 -8 8 -6 Z M10 -6 C18 -30 46 -30 48 -16 C44 -6 26 -2 12 -4 Z" fill="#e8f2fa" fill-opacity=".9" stroke-width="2"/>
  <path d="M-10 -8 C6 -18 40 -10 46 4 C36 14 6 14 -8 6 Z" fill="#6b5a3a"/><path d="M10 -11 C14 -4 14 4 10 10 M22 -10 C26 -3 26 4 22 10 M34 -5 C36 0 36 4 34 8" fill="none" stroke="#e0b23a" stroke-width="4"/><circle cx="-12" cy="-1" r="11" fill="#4a3a26"/><circle cx="-16" cy="-5" r="6" fill="#c8382e"/><circle cx="-17" cy="-6" r="1.8" fill="#fff" stroke="none"/>
  <path d="M-22 2 L-38 10" stroke-width="3.500"/><path d="M-2 8 l-6 12 M8 11 l-2 12 M18 11 l4 11" fill="none" stroke-width="2.5"/><path d="M-24 -14 L-10 -10" stroke-width="3"/>`)}</g>`;
/* Typhon, rising out of the sea to his waist. (x, y) is where his belt meets the water; about 270 tall above it. mode 'grab' leaves
   his left arm to typhonArm, which reaches out to Pegasus; 'ow' is after the thunderbolt */
const TY = { skin: '#8fa08a', dark: '#5f705f', hair: '#2f3a4a', snake: '#4f8a4a', snake2: '#7a9a3a' };
const tySnake = (pts, c, k, ow) => { const n = pts.length, q = Math.atan2(pts[n - 1] - pts[n - 3], pts[n - 2] - pts[n - 4]) * 57.3; return `<g class="ty-snake" style="animation-delay:-${k * .37}s">${taper(pts, 19, 11, c)}<g transform="translate(${pts[n - 2]} ${pts[n - 1]}) rotate(${q}) ${Math.abs(q) > 90 ? 'scale(1 -1)' : ''}"><path d="M24 2 l12 3 m-3 -5 l4 5 l-6 3" fill="none" stroke="#c8382e" stroke-width="2.5"/><path d="M-6 -8 C4 -15 24 -11 28 0 C24 10 4 13 -6 8 Z" fill="${c}"/>${ow ? '<path d="M8 -7 l7 5 m0 -5 l-7 5" stroke-width="2"/>' : `<circle cx="12" cy="-5" r="3.600" fill="#f7e05a" stroke-width="1.5"/><circle cx="13" cy="-5" r="1.4" fill="${BEAST_INK}" stroke="none"/>`}</g></g>`; };
const tyWing = 'M34 -190 C70 -262 130 -276 178 -246 C158 -240 162 -226 146 -220 C164 -210 150 -196 134 -196 C146 -180 126 -168 108 -172 C92 -156 62 -152 44 -150 Z';
function typhon(x, y, mode) {
  const ow = mode === 'ow';
  return jg(x, y, 1, `${[1, -1].map(m => `<path transform="scale(${m} 1)" d="${tyWing}" fill="#4a566a"/><path transform="scale(${m} 1)" d="M62 -188 C92 -218 122 -234 152 -238 M64 -176 C92 -196 116 -206 138 -210" fill="none" stroke="#7a889e" stroke-width="3"/>`).join('')}
    ${tySnake([-46, -150, -90, -170, -100, -200, -84, -226], TY.snake, 0, ow)}${tySnake([-40, -160, -60, -190, -62, -220, -50, -256], TY.snake2, 1, ow)}${tySnake([46, -150, 90, -170, 104, -190, 92, -226], TY.snake, 2, ow)}${tySnake([40, -160, 60, -190, 64, -220, 50, -256], TY.snake2, 3, ow)}
    <path d="M-66 -138 C-52 -160 -24 -164 0 -164 C24 -164 52 -160 66 -138 C66 -100 46 -60 46 -30 L52 14 H-52 L-46 -30 C-46 -60 -66 -100 -66 -138 Z" fill="${TY.skin}"/>
    <path d="M-40 -116 C-28 -98 -8 -98 0 -110 C8 -98 28 -98 40 -116 M0 -104 V-34 M-26 -80 C-16 -74 -8 -74 0 -78 C8 -74 16 -74 26 -80 M-24 -56 C-14 -50 -8 -50 0 -54 C8 -50 14 -50 24 -56" fill="none" stroke="${TY.dark}" stroke-width="3.500"/>
    <path d="M-48 -26 C-20 -16 20 -16 48 -26 L56 14 H-56 Z" fill="#6b4a3a"/><path d="M-46 -20 C-20 -10 20 -10 46 -20" fill="none" stroke="#d99a3a" stroke-width="6"/>
    <path d="M-14 -160 V-178 H14 V-160 Z" fill="${TY.skin}"/>
    <path d="M-36 -212 L-58 -224 L-38 -194 Z M36 -212 L58 -224 L38 -194 Z" fill="${TY.skin}"/>
    <path d="M-36 -208 C-40 -262 40 -262 36 -208 C36 -180 18 -166 0 -166 C-18 -166 -36 -180 -36 -208 Z" fill="${TY.skin}"/>
    <path d="${ow ? 'M-38 -206 L-54 -236 L-36 -232 L-44 -266 L-20 -246 L-14 -280 L0 -250 L16 -280 L20 -246 L44 -266 L36 -232 L54 -236 L38 -206 C32 -228 16 -234 0 -234 C-16 -234 -32 -228 -38 -206 Z' : 'M-38 -204 C-52 -240 -32 -268 0 -268 C32 -268 52 -240 38 -204 C34 -226 18 -236 0 -230 C-18 -236 -34 -226 -38 -204 Z'}" fill="${TY.hair}"/>
    <path d="M-36 -200 C-42 -160 -26 -136 -16 -142 C-10 -124 10 -124 16 -142 C26 -136 42 -160 36 -200 C28 -184 18 -188 0 -188 C-18 -188 -28 -184 -36 -200 Z" fill="${TY.hair}"/>
    ${ow ? `<circle cx="-14" cy="-212" r="9" fill="#fff"/><circle cx="14" cy="-212" r="9" fill="#fff"/><circle cx="-14" cy="-212" r="2.600" fill="${BEAST_INK}" stroke="none"/><circle cx="14" cy="-212" r="2.600" fill="${BEAST_INK}" stroke="none"/><path d="M-26 -228 L-8 -232 M26 -228 L8 -232" stroke-width="4"/><ellipse cx="0" cy="-176" rx="11" ry="13" fill="#7a1a1a"/>`
      : `<ellipse cx="-14" cy="-210" rx="9" ry="7" fill="#f7e05a"/><ellipse cx="14" cy="-210" rx="9" ry="7" fill="#f7e05a"/><circle cx="-16" cy="-209" r="3" fill="${BEAST_INK}" stroke="none"/><circle cx="12" cy="-209" r="3" fill="${BEAST_INK}" stroke="none"/><path d="M-30 -226 L-6 -216 M30 -226 L6 -216" stroke-width="6"/><path d="M-18 -182 C-8 -188 8 -188 18 -182 C14 -164 -14 -164 -18 -182 Z" fill="#7a1a1a"/><path d="M-13 -184 l3 8 l4 -9 M6 -185 l4 9 l3 -8" fill="#fff" stroke-width="1.8"/>`}
    <path d="M-5 -204 C-9 -196 -6 -193 0 -193 C6 -193 9 -196 5 -204" fill="none" stroke-width="3"/>
    ${elimb(ow ? 'M58 -132 L98 -160 L56 -206' : 'M58 -132 L104 -112 L112 -168', 28, TY.skin)}<path transform="translate(${ow ? '50 -214' : '112 -178'})" d="M-16 12 C-24 -4 -18 -20 -10 -20 C-6 -26 2 -26 4 -20 C10 -24 18 -18 16 -10 C22 -4 18 14 8 18 Z" fill="${TY.skin}"/>
    ${ow ? `${elimb('M-58 -132 L-98 -160 L-56 -206', 28, TY.skin)}<path transform="translate(-50 -214) scale(-1 1)" d="M-16 12 C-24 -4 -18 -20 -10 -20 C-6 -26 2 -26 4 -20 C10 -24 18 -18 16 -10 C22 -4 18 14 8 18 Z" fill="${TY.skin}"/>` : ''}`);
}
const tyFoam = (x, y) => `<path d="M${x - 130} ${y + 34} C${x - 130} ${y + 6} ${x - 96} ${y - 2} ${x - 78} ${y + 8} C${x - 66} ${y - 12} ${x - 34} ${y - 10} ${x - 24} ${y + 4} C${x - 8} ${y - 12} ${x + 22} ${y - 10} ${x + 32} ${y + 4} C${x + 46} ${y - 10} ${x + 74} ${y - 8} ${x + 82} ${y + 8} C${x + 104} ${y - 2} ${x + 132} ${y + 8} ${x + 130} ${y + 34} Z" fill="#eaf6fc" stroke="#5a9ac4" stroke-width="2.5"/><path d="M${x - 100} ${y + 20} q10 -10 20 0 M${x - 40} ${y + 14} q10 -10 20 0 M${x + 20} ${y + 18} q10 -10 20 0 M${x + 76} ${y + 22} q10 -10 20 0" fill="none" stroke="#9cc8e0" stroke-width="3"/>`;
// his long arm and the palm go behind Pegasus, his fingers in front
const typhonArm = `<g stroke="${BEAST_INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${elimb('M604 128 L520 214 L402 226', 34, TY.skin)}<path d="M416 204 C380 184 300 190 272 206 C256 222 268 250 300 252 C350 258 396 256 420 244 Z" fill="${TY.dark}"/></g>`;
const typhonFingers = `<g stroke="${BEAST_INK}" stroke-width="3" stroke-linejoin="round">${[270, 296, 322, 348].map((a, k) => `<path d="M${a} 246 C${a - 6} 220 ${a - 6} 190 ${a + 2} 170 C${a + 6} 158 ${a + 24} 158 ${a + 25} 172 C${a + 22} 194 ${a + 24} 224 ${a + 28} 248 C${a + 24} 258 ${a + 4} 258 ${a} 246 Z" fill="${TY.skin}"/><path d="M${a + 5} 172 C${a + 8} 162 ${a + 20} 162 ${a + 21} 172 Z" fill="#3a4238" stroke-width="2"/><path d="M${a + 2} 206 q10 5 20 0" fill="none" stroke="${TY.dark}" stroke-width="2.5"/>`).join('')}</g>`;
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
const SEA_A = 2240, SEA_B = 3440, TYPHON_X = 3294;
const pgLand = (a, b) => Array.from({ length: Math.ceil((b - a) / 380) }, (_, k) => { const x = a + k * 380 - 60; return `<path d="M${x} 300 C${x + 80} ${246 - (k % 3) * 10} ${x + 260} ${246 - (k % 2) * 14} ${x + 420} 300 Z" fill="${k % 2 ? '#a8c47a' : '#93b468'}" stroke="#6f8f4a" stroke-width="2.5"/>`; }).join('');
const PEG_FIRST = JOURNEYS.pegasus;
JOURNEYS.pegasus = {
  intro: 'Note Beast rides Pegasus, the flying horse, across Greece and over the sea to Lycia, to visit the Chimera. Who will they meet up in the sky?',
  title: 'Note Beast Flies on Pegasus', aria: 'Note Beast riding the winged horse Pegasus past Icarus, Zeus and the North Wind, to visit the Chimera',
  sky: ['#86c3ee', '#fdf3df'], sight: 'The Chimera’s hill is in sight!', done: 'Note Beast and the Chimera had a party!',
  travelerKey: p => { const x = travelerX(p); return x < 780 ? 'fly' : x < 960 ? 'dodge' : x < 1100 ? 'rattle' : x < 1780 ? 'fly' : x < 1950 ? 'fall' : x < 2130 ? 'fly' : x < 2450 ? 'bolt' : x < 2580 ? 'tumble' : x < 2800 ? 'bolt' : x < 2980 ? 'grab' : 'fly'; },
  traveler: p => {
    const k = JOURNEYS.pegasus.travelerKey(p), held = k !== 'bolt' && k !== 'tumble' && k !== 'grab' ? '' : `<g class="pg-fizz">${bigBolt(386, 102, .8)}<path d="M370 40 l-8 -6 M394 34 l2 -10 M412 50 l9 -4" stroke="#f7d14a" stroke-width="3" stroke-linecap="round"/></g>`;
    const horse = `<g transform="translate(-10 -20)">${pegasusSvg()}</g>${held}`;
    if (k === 'dodge') return `<g class="pg-duck">${horse}</g>${[[560, 60, 0], [620, 110, 1], [590, 160, 2], [650, 210, 3], [600, 236, 4], [640, 84, 5]].map(d => bronzeDart(...d)).join('')}${tag(170, 196, 'Pegasus')}`;
    if (k === 'rattle') return `${horse}${bronzeRattle(386, 96)}${tag(170, 196, 'Pegasus')}`;
    if (k === 'fall') return `<g class="gf-buck"><g transform="translate(-10 -34) rotate(-16 320 176)">${pegasusSvg(false)}</g></g>${gadfly(176, 150, .8)}
      <g class="gf-fall"><g class="gf-spin"><g transform="translate(560 186) rotate(140) scale(.88) translate(-332 -110)">${riderBeast(318, 176, 1)}</g></g></g><path d="M516 60 V96 M556 44 V84 M600 58 V92" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;
    if (k === 'grab') return `<g class="ty-hold">${typhon(664, 262, 'grab')}${tyFoam(664, 262)}${typhonArm}<g transform="rotate(-7 320 180)">${horse}</g>${typhonFingers}</g>${tag(664, 292, 'Typhon, the storm giant', true)}`;
    return k === 'tumble' ? `<g class="pg-tumble">${horse}</g>${tag(170, 196, 'Pegasus')}` : `${horse}${tag(170, 196, 'Pegasus')}`;
  },
  beats: [
    [480, 'pg1', 'CLOP! Pegasus kicks Mount Helicon, and a spring bubbles up!', () => hooves(.1, 3)],
    [640, 'st1', 'Uh-oh. Those birds have feathers made of BRONZE…', () => [0, .3, .7].forEach(t => { eTone(720, .1 + t, .1, .12, 'sawtooth'); eTone(540, .2 + t, .14, .12, 'sawtooth'); })],
    [780, 'st2', 'TING! TING! They’re shooting their feathers! DUCK!', () => tingSound(.1, 7)],
    [960, 'hit1', 'CLACKETY-CLACK! Note Beast’s rattle scares them away!', () => { const a = audioReady(); if (a) for (let k = 0; k < 9; k++) noiseBurst(a.currentTime + .1 + k * .1, .06, 2600, 1500, .5, 2); }],
    [1110, 'pg3', 'Who’s that? People flying on wings of feathers!', () => whoosh(.1)],
    [1300, 'pg4', 'Icarus, not so close to the sun! The wax is melting!', () => [0, .2, .4].forEach((t, k) => eTone(660 - k * 120, .1 + t, .16, .16, 'sine'))],
    [1490, 'hit2', 'Pegasus gives Icarus a lift back down to his dad. Phew!', () => [0, .12, .24].forEach((t, k) => eTone(520 + k * 130, .15 + t, .14, .16, 'sine'))],
    [1650, 'gf1', 'Bzzzz… A gadfly! Shoo! Don’t you sting Pegasus!', () => [0, .16, .32, .48, .64].forEach((t, k) => eTone(190 + (k % 2) * 22, .1 + t, .17, .12, 'sawtooth'))],
    [1780, 'gf2', 'OUCH! Pegasus bucks, and Note Beast falls OFF!', () => { grunt('sad', .1); [0, .1, .2, .3, .4, .5].forEach((t, k) => eTone(980 - k * 120, .2 + t, .12, .12, 'sine')); }],
    [1950, 'gf3', 'GOT YOU! Pegasus dives down and catches him. Phew!', () => { whoosh(.05); grunt('happy', .4); }],
    [2030, 'pg6', 'Dark clouds ahead… RUMBLE, RUMBLE!', () => boomSound(.1)],
    [2130, 'hit3', 'CRACK! Note Beast caught Zeus’s thunderbolt!', () => { const a = audioReady(); if (a) { noiseBurst(a.currentTime + .05, .25, 3000, 600, .7, .7); boomSound(.2, 1.2, .6); } }],
    [2220, 'pg7', 'Zeus laughs: “Keep it. You might need it!”'],
    [2330, 'pg9', 'Boreas, the North Wind! He’s puffing out his cheeks…'],
    [2450, 'pg10', 'WHOOSH! Hold on tight, Note Beast!', () => windSound(.05, .7)],
    [2580, 'hit4', 'Pegasus rides the wind like a wave. Wheee!', () => whoosh(.1)],
    [2690, 'ty1', 'The sea is boiling! Something HUGE is down there…', () => { blub(.1); blub(.5); boomSound(.2, 1.8, .6); }],
    [2800, 'ty2', 'TYPHON, the storm giant! He’s GRABBED them!', () => giantRoar(.05)],
    [2980, 'hit5', 'ZAP! Take that! Typhon can’t stand thunderbolts!', () => { const a = audioReady(); if (a) { noiseBurst(a.currentTime + .05, .3, 3400, 500, .8, .7); boomSound(.2, 1.4, .7); } }],
    [3190, 'pg11', 'Fire coming out of the rocks! Who lives here?', () => { const a = audioReady(); if (a) noiseBurst(a.currentTime + .1, 1.4, 900, 300, .35, .6); }]],
  back: () => `<rect class="pg-dark" width="1000" height="300" fill="#3a4258"/>`,
  world: () => `${[120, 1300, 2700, 3700].map((x, k) => jcloud(x, 20 + (k % 3) * 18, .9)).join('')}
    <g class="sun-glow"><circle cx="1850" cy="36" r="48" fill="#fff3b0" fill-opacity=".55" stroke="none"/><circle cx="1850" cy="36" r="30" fill="#f7d14a" stroke="#e0a830" stroke-width="3"/></g>
    ${pgLand(-200, SEA_A)}${pgLand(SEA_B, 4300)}
    <path d="M${SEA_A - 40} 300 C${SEA_A - 10} 270 ${SEA_A + 20} 258 ${SEA_A + 60} 256 L${SEA_B - 60} 256 C${SEA_B - 20} 258 ${SEA_B + 10} 270 ${SEA_B + 40} 300 Z" fill="#3f8fc8" stroke="#2f6f9a" stroke-width="2.5"/>
    ${wavesRun(SEA_A + 80, SEA_B - 80, 270, '#bfe3f3')}${wavesRun(SEA_A + 120, SEA_B - 120, 288, '#8fc4e6')}${tag(2560, 296, 'The Aegean Sea', true)}
    <path d="M-200 292 C200 280 300 296 330 292" fill="none" stroke="#5aa0e0" stroke-width="7"/>
    ${olive(220, 270, .6)}${sheep(150, 276, .7)}${drumShepherd(262, 282, .27, { drum: 'back' })}${tag(262, 300, 'A shepherd')}
    ${helicon()}
    ${foe(1, `<g class="st-flock">${[[1130, 70, .72], [1230, 130, .8], [1330, 64, .66], [1290, 200, .7], [1440, 150, .6]].map(([a, b, q], k) => stymph(a, b, q, k)).join('')}</g>${tag(1290, 256, 'The Stymphalian birds')}`,
      `<g class="run-off">${[[1190, 60, .72], [1290, 120, .8], [1390, 54, .66], [1350, 180, .7], [1480, 140, .6]].map(([a, b, q], k) => stymph(a, b, q, k, { flip: true, scared: true })).join('')}</g>`, POW(1130, 110, 'CLACK!', '#f7d14a'))}
    ${[1100, 1150].map((x, k) => `<g transform="translate(${x} ${262 + k * 4})" stroke="${BEAST_INK}" stroke-width="2"><rect x="0" y="0" width="34" height="22" fill="#efe6d2"/><path d="M-4 2 L17 -10 L38 2 Z" fill="#c8743c"/></g>`).join('')}
    ${goat(1460, 278, .8)}${sheep(1520, 276, .7)}
    <g class="ic-off">${foe(2, `${wingFlyer(1700, 176, 1, { hair: '#cfd4d8', beard: '#cfd4d8', tunic: '#d9c9a0', trim: '#4f6fa0' })}${wingFlyer(1760, 84, .85, { hair: '#6b4022', curls: true, tunic: '#e9dcc0', mood: 'oh', melting: true })}${looseFeather(1730, 110, 20, 0)}${looseFeather(1800, 120, -30, 1)}${looseFeather(1760, 132, 60, 2)}${tag(1676, 118, 'Icarus')}`,
      `${wingFlyer(1700, 176, 1, { hair: '#cfd4d8', beard: '#cfd4d8', tunic: '#d9c9a0', trim: '#4f6fa0' })}${wingFlyer(1880, 170, .85, { hair: '#6b4022', curls: true, tunic: '#e9dcc0' })}${tag(1880, 214, 'Icarus')}`)}${tag(1690, 226, 'Daedalus')}</g>
    <path d="M1900 300 C1910 258 1940 238 1980 234 L2100 234 C2130 238 2150 262 2160 300 Z" fill="#c8b48a" stroke="#8a7a5a" stroke-width="2.5"/>${templePic(2040, 234, .55)}
    ${[1950, 1990].map(x => `<g transform="translate(${x} 270)" stroke="${BEAST_INK}" stroke-width="2"><rect x="0" y="0" width="30" height="20" fill="#efe6d2"/><path d="M-4 2 L15 -9 L34 2 Z" fill="#c8743c"/></g>`).join('')}${tag(2030, 292, 'Athens')}
    <g class="zeus-off">${stormCloud(2520, 96)}
    ${foe(3, zeusOnCloud(2520, 200, false), zeusOnCloud(2520, 200, true), `${POW(2350, 150, 'CRACK!', '#f7d14a')}`)}${tag(2520, 250, 'Zeus', true)}</g>
    ${[[2700, 262, 0], [2790, 270, 1]].map(([a, b, k]) => `<g class="pg-leap" style="animation-delay:${k * .5}s">${SEA_DOLPHIN(a, b, .3)}</g>`).join('')}
    <g class="bo-off">${foe(4, `${boreas(2900, 196, .95, false)}${gust(2844, 60, 'g-in')}`, `${gust(2850, 90, 'g-on')}${boreas(2900, 196, .95, true)}`)}${tag(2900, 236, 'Boreas, the North Wind', true)}</g>
    <g class="ty-boil">${[-90, -50, -14, 26, 62, 98].map((d, k) => `<circle cx="${TYPHON_X + d}" cy="${256 + (k % 2) * 10}" r="${11 + (k % 3) * 5}" fill="#cfeaf7" stroke="#5a9ac4" stroke-width="2.5" style="animation-delay:-${k * .17}s"/>`).join('')}<g class="ty-eyes"><path d="M${TYPHON_X - 44} 258 C${TYPHON_X - 44} 200 ${TYPHON_X + 44} 200 ${TYPHON_X + 44} 258 Z" fill="${TY.hair}" stroke="${BEAST_INK}" stroke-width="3"/><ellipse cx="${TYPHON_X - 16}" cy="238" rx="10" ry="7" fill="#f7e05a" stroke="${BEAST_INK}" stroke-width="2.5"/><ellipse cx="${TYPHON_X + 16}" cy="238" rx="10" ry="7" fill="#f7e05a" stroke="${BEAST_INK}" stroke-width="2.5"/><circle cx="${TYPHON_X - 18}" cy="239" r="3" fill="${BEAST_INK}"/><circle cx="${TYPHON_X + 14}" cy="239" r="3" fill="${BEAST_INK}"/></g></g>
    <g class="ty-ow"><g class="ty-sink">${typhon(TYPHON_X, 262, 'ow')}</g></g>${foe(5, '', `<g class="ty-foam">${tyFoam(TYPHON_X, 262)}</g>`, POW(TYPHON_X - 130, 120, 'ZAP!', '#f7d14a'))}
    ${cypress(3700, 270, 50)}${chimaeraFires(3560, 262)}${tag(3560, 292, 'Mount Chimaera, in Lycia')}`,
  arrival: PEG_FIRST.arrival,  // the party is the same as before
  step: () => whoosh(),
};
