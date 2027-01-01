/* Winning endings for the Note Beast Challenge (Katie, 2026-11-28: Tom loves the ending, so there are several).
   One is picked at random each win, and none comes back until every one has been used (state.endingBag).
   'Theseus and the Hydra' mode uses all six: the Hydra, the satyrs, the centaurs, Daedalus and Icarus, Pan, Amalthea.
   Standard mode keeps to the gentle ones with no Theseus mishaps: the laurel wreath, Pan, Amalthea.
   Each ending draws its cast in one picture laid over the stage (#ending, 1000 × 400, ground at y 392),
   then steps through a little timeline of classes and speech. */

const EGROUND = 392;
const eg = (x, y, s, body, cls = '') => `<g class="${cls}" transform="translate(${x} ${y}) scale(${Array.isArray(s) ? s.join(' ') : s})" stroke="${BEAST_INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${body}</g>`;
const elimb = (d, w, fill) => `<path d="${d}" fill="none" stroke="${BEAST_INK}" stroke-width="${w + 6}"/><path d="${d}" fill="none" stroke="${fill}" stroke-width="${w}"/>`;
// an <svg> drawing placed inside the scene at x, y (top left) with this height
const nest = (svg, x, y, h, extra = '') => svg.replace(/^<svg /, `<svg x="${x}" y="${y}" height="${h}" width="${h * 2}" preserveAspectRatio="xMinYMax meet" ${extra} `);
const kylixCup = `<path d="M-18 0 L18 0 C16 10 8 14 0 14 C-8 14 -16 10 -18 0 Z" fill="#1d1712"/><ellipse cx="0" cy="0" rx="18" ry="3" fill="#7a1f2b"/><path d="M0 14 V20 M-6 21 H6" stroke-width="2.5"/>`;

/* ---------- the cast ---------- */
// A satyr (Katie, 2026-12-17: "more realistic and interesting"), after the satyrs on Athenian vases: a horse's long tail and pointed
// horse ears, a snub nose, a high bald forehead with curls behind, a bushy beard and an ivy wreath, a spotted fawn skin knotted on one
// shoulder, and a round belly; with the shaggy goat legs and little horns that later Greek and Roman art gave them.
// Feet at (0, 0), about 200 tall. o.armUp waves, o.cup holds a wine cup up.
function satyr(x, s = 1, o = {}) {
  const fur = '#7a5232', furDk = '#5b3922', skin = '#e2a98a', hair = '#4a3020', hoof = '#2a1a10';
  // a shaggy goat leg: thigh, the backward-bending hock, a thin cannon, a cloven hoof; tufts of fur along the outside
  const leg = m => `${elimb(`M${12 * m} -94 L${22 * m} -62 L${13 * m} -36 L${17 * m} -8`, 15, fur)}
    <path d="M${25 * m} -84 l${7 * m} 4 l${-3 * m} 5 l${7 * m} 5 l${-5 * m} 4 l${6 * m} 6 l${-7 * m} 3 M${26 * m} -56 l${7 * m} 3 l${-5 * m} 5 l${5 * m} 5" fill="none" stroke="${furDk}" stroke-width="3"/>
    <path d="M${10 * m} -6 C${10 * m} -12 ${24 * m} -12 ${25 * m} -6 L${26 * m} 1 L${18 * m} 1 L${17 * m} -4 L${16 * m} 1 L${9 * m} 1 Z" fill="${hoof}"/>`;
  const handUp = o.armUp ? [-40, -196] : [-38, -104], handR = o.cup ? [42, -184] : [40, -108];
  return eg(x, EGROUND, s, `
    <path d="M10 -100 C46 -104 60 -76 52 -30 C48 -12 40 -4 34 2 C38 -20 36 -40 30 -52 C32 -36 26 -20 18 -12 C22 -36 18 -66 6 -86 Z" fill="${hair}"/><path d="M26 -90 C40 -78 44 -56 40 -30 M18 -84 C30 -66 30 -46 26 -26" fill="none" stroke="#6b4a2a" stroke-width="2"/>
    ${leg(-1)}${leg(1)}
    <path d="M-22 -100 C-26 -86 -24 -78 -22 -72 L-16 -80 L-12 -70 L-6 -80 L0 -68 L6 -80 L12 -70 L16 -80 L22 -72 C24 -78 26 -86 22 -100 Z" fill="${fur}"/>
    ${elimb(`M-22 -150 L-34 -128 L${handUp.join(' ')}`.replace('L-34 -128', o.armUp ? 'L-44 -170' : 'L-34 -128'), 10, skin)}<circle cx="${handUp[0]}" cy="${handUp[1]}" r="6.5" fill="${skin}"/>
    <path d="M-25 -152 C-30 -130 -28 -112 -20 -96 C-8 -90 8 -90 20 -96 C28 -112 30 -130 25 -152 C12 -160 -12 -160 -25 -152 Z" fill="${skin}"/>
    <path d="M-16 -112 C-8 -100 8 -100 16 -112" fill="none" stroke="#c98a6c" stroke-width="2.5"/><circle cx="0" cy="-108" r="1.8" fill="#c98a6c" stroke="none"/><path d="M-14 -138 C-8 -134 -4 -134 -2 -138 M2 -138 C4 -134 8 -134 14 -138" fill="none" stroke="#c98a6c" stroke-width="2"/>
    <path d="M-25 -152 C-18 -158 -6 -160 4 -156 L22 -118 C18 -108 10 -104 4 -110 L-10 -140 C-16 -146 -22 -148 -25 -152 Z" fill="#c8945a"/>
    ${[[-12, -152], [-2, -146], [8, -134], [14, -122], [-6, -140]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="2.6" ry="1.8" fill="#f7ecd6" stroke="none"/>`).join('')}<path d="M4 -110 l-4 12 l6 -2 Z" fill="#c8945a"/><path d="M-4 -150 l-8 -6" stroke-width="3"/>
    ${elimb(`M22 -150 L${o.cup ? 44 : 34} ${o.cup ? -160 : -128} L${handR.join(' ')}`, 10, skin)}<circle cx="${handR[0]}" cy="${handR[1]}" r="6.5" fill="${skin}"/>
    ${o.cup ? `<g transform="translate(${handR[0] + 4} ${handR[1] - 8})">${kylixCup}</g>` : ''}
    <path d="M-7 -152 V-164 H7 V-152 Z" fill="${skin}"/>
    <path d="M-18 -178 L-40 -196 L-24 -170 Z M18 -178 L40 -196 L24 -170 Z" fill="${skin}"/><path d="M-21 -178 L-34 -190 M21 -178 L34 -190" stroke="#e07a7a" stroke-width="2.5"/>
    <path d="M-20 -176 C-24 -204 24 -204 20 -176 C20 -162 12 -152 0 -152 C-12 -152 -20 -162 -20 -176 Z" fill="${skin}"/>
    ${[[-20, -178], [-22, -170], [20, -178], [22, -170], [-14, -190], [14, -190]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="5" fill="${hair}"/>`).join('')}
    <path d="M-8 -196 C-12 -206 -8 -212 -4 -206 L-3 -196 Z M8 -196 C12 -206 8 -212 4 -206 L3 -196 Z" fill="#cfc4a8"/>
    <path d="M-20 -170 C-24 -148 -12 -134 0 -130 C12 -134 24 -148 20 -170 C14 -160 8 -164 0 -162 C-8 -164 -14 -160 -20 -170 Z" fill="${hair}"/><path d="M-6 -142 l-3 6 M2 -140 v7 M8 -143 l3 6" stroke="#6b4a2a" stroke-width="2"/>
    <path d="M-10 -164 C-6 -170 6 -170 10 -164 C6 -160 -6 -160 -10 -164 Z" fill="${hair}"/>
    <path d="M-5 -175 C-8 -170 -8 -166 -4 -165 L4 -165 C8 -166 8 -170 5 -175 Z" fill="#e8a88c"/><circle cx="-2.5" cy="-167" r="1.3" fill="${hair}" stroke="none"/><circle cx="2.5" cy="-167" r="1.3" fill="${hair}" stroke="none"/>
    <path d="M-14 -182 Q-9 -186 -4 -182 M4 -182 Q9 -186 14 -182" fill="none" stroke-width="2.5"/><path d="M-13 -178 Q-9 -175 -5 -178 M5 -178 Q9 -175 13 -178" fill="none" stroke-width="2.5"/>
    <circle cx="-13" cy="-170" r="3.5" fill="#e07a7a" stroke="none"/><circle cx="13" cy="-170" r="3.5" fill="#e07a7a" stroke="none"/>
    <path d="M-6 -160 Q0 -155 6 -160" fill="none" stroke="#7a1a1a" stroke-width="2.5"/>
    <path d="M-22 -188 C-10 -200 10 -200 22 -188" fill="none" stroke="#3f7a3a" stroke-width="4"/>
    ${[[-20, -186, -60], [-12, -194, -30], [0, -197, 0], [12, -194, 30], [20, -186, 60]].map(([a, b, q]) => `<path transform="translate(${a} ${b}) rotate(${q})" d="M0 4 C-5 3 -9 -1 -8 -6 C-4 -6 -2 -7 0 -12 C2 -7 4 -6 8 -6 C9 -1 5 3 0 4 Z" fill="#4f9a45" stroke-width="2"/>`).join('')}
    <circle cx="-6" cy="-200" r="3" fill="#6b3a8a" stroke-width="1.5"/><circle cx="-1" cy="-202" r="3" fill="#6b3a8a" stroke-width="1.5"/><circle cx="6" cy="-200" r="3" fill="#6b3a8a" stroke-width="1.5"/>`, `satyr ${o.cls || ''}`);
}
// A centaur (Katie, 2026-12-17), after the centaurs of Greek art (the Parthenon metopes, the Furietti centaurs): a whole horse, with a
// deep chest, a round rump, jointed legs and a long tail, and a man's waist rising from where the horse's neck would be; bearded, with
// a leopard skin knotted over one shoulder and a wreath. Feet at (0, 0), facing left, about 265 tall. o.coat, o.hair, o.armUp, o.cup.
function centaur(x, s = 1, o = {}) {
  const coat = o.coat || '#a8764a', skin = '#e2a98a', hair = o.hair || '#4a3020', hoof = '#2a1a10';
  const shade = `color-mix(in srgb, ${coat} 78%, #000)`, lite = `color-mix(in srgb, ${coat} 70%, #fff)`;
  const hoofAt = (hx, c) => `<path d="M${hx - 8} -10 L${hx + 7} -10 L${hx + 10} 1 L${hx - 10} 1 Z" fill="${hoof}"/><path d="M${hx - 8} -10 C${hx - 10} -14 ${hx + 8} -16 ${hx + 8} -10" fill="${c}" stroke-width="2"/>`;
  // a front leg: forearm, knee, cannon, fetlock, hoof; a hind leg: gaskin back to the hock, then straight down
  const fore = (fx, c) => `${elimb(`M${fx} -84 L${fx - 2} -48 L${fx} -20 L${fx - 3} -10`, 12, c)}${hoofAt(fx - 3, c)}`;
  const hind = (hx, c) => `${elimb(`M${hx} -90 L${hx + 14} -54 L${hx + 8} -20 L${hx + 5} -10`, 13, c)}${hoofAt(hx + 5, c)}`;
  const handF = o.armUp ? [-88, -262] : [-84, -140], cupHand = o.cup ? [2, -240] : [-8, -140];
  return eg(x, EGROUND, s, `
    <path d="M118 -124 C150 -128 162 -96 156 -52 C152 -34 146 -26 140 -22 C142 -44 140 -64 132 -76 C134 -58 130 -44 122 -36 C124 -64 122 -92 112 -110 Z" fill="${hair}"/><path d="M134 -112 C146 -94 148 -70 144 -46" fill="none" stroke="#6b4a2a" stroke-width="2"/>
    ${fore(-26, shade)}${hind(76, shade)}
    <path d="M-50 -132 C-20 -126 30 -124 80 -132 C112 -140 132 -124 128 -100 C126 -84 116 -74 102 -72 C80 -66 40 -64 4 -68 C-28 -68 -54 -76 -64 -98 C-68 -116 -62 -130 -50 -132 Z" fill="${coat}"/>
    <path d="M86 -124 C110 -126 120 -108 112 -86 C106 -74 92 -74 84 -82 C78 -98 78 -114 86 -124 Z" fill="${lite}" stroke="none" fill-opacity=".45"/><path d="M84 -82 C92 -96 94 -110 88 -122" fill="none" stroke="${shade}" stroke-width="2.5"/>
    <path d="M-58 -104 C-54 -88 -44 -80 -30 -76 M-6 -72 C14 -70 40 -70 62 -72" fill="none" stroke="${shade}" stroke-width="2.5"/>
    ${fore(-44, coat)}${hind(96, coat)}
    <path d="M-68 -128 C-74 -150 -80 -180 -78 -200 C-66 -210 -24 -210 -12 -200 C-12 -180 -18 -150 -24 -128 C-36 -122 -56 -122 -68 -128 Z" fill="${skin}"/>
    <path d="M-70 -128 C-60 -134 -32 -134 -22 -128 C-28 -120 -62 -120 -70 -128 Z" fill="${coat}"/><path d="M-66 -130 l4 -6 l4 6 l4 -6 l4 6 l4 -6 l4 6 l4 -6 l4 6 l4 -6 l4 6" fill="none" stroke="${shade}" stroke-width="2"/>
    <path d="M-62 -186 C-56 -180 -50 -180 -46 -186 M-44 -186 C-40 -180 -34 -180 -28 -186 M-46 -162 V-138 M-58 -150 H-34" fill="none" stroke="#c98a6c" stroke-width="2"/>
    <path d="M-76 -202 C-66 -206 -60 -204 -56 -198 L-26 -136 C-30 -128 -40 -128 -44 -134 L-74 -186 Z" fill="#e0b050"/>${[[-68, -194], [-60, -180], [-52, -166], [-44, -152], [-36, -140], [-62, -192], [-50, -174]].map(([a, b], k) => `<circle cx="${a + (k > 4 ? 8 : 0)}" cy="${b}" r="2.6" fill="#5b3922" stroke="none"/>`).join('')}<path d="M-72 -200 l-6 -6 M-66 -204 l-2 -8" stroke-width="3"/>
    <path d="M-52 -204 V-216 H-38 V-204 Z" fill="${skin}"/>
    <g transform="translate(-45 -236)">
      <ellipse cx="-21" cy="2" rx="4.5" ry="6.5" fill="${skin}"/><ellipse cx="21" cy="2" rx="4.5" ry="6.5" fill="${skin}"/>
      <path d="M-20 0 C-24 -28 24 -28 20 0 C20 14 12 24 0 24 C-12 24 -20 14 -20 0 Z" fill="${skin}"/>
      <path d="M-22 -2 C-26 -32 26 -32 22 -2 C18 -12 10 -16 0 -15 C-10 -16 -18 -12 -22 -2 Z" fill="${hair}"/>${[[-20, -6], [-14, -18], [0, -23], [14, -18], [20, -6]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="5" fill="${hair}"/>`).join('')}
      <path d="M-20 4 C-22 28 -10 38 0 40 C10 38 22 28 20 4 C14 14 8 12 0 13 C-8 12 -14 14 -20 4 Z" fill="${hair}"/><path d="M-6 26 l-2 7 M2 28 v7 M8 25 l3 6" stroke="#6b4a2a" stroke-width="2"/>
      <path d="M-10 12 C-6 6 6 6 10 12 C6 16 -6 16 -10 12 Z" fill="${hair}"/>
      <path d="M-3 -2 C-6 4 -5 8 -2 9 L3 9 C5 8 6 4 3 -2" fill="none" stroke="#c98a6c" stroke-width="2"/>
      <circle cx="-8" cy="-2" r="2.6" fill="${BEAST_INK}" stroke="none"/><circle cx="8" cy="-2" r="2.6" fill="${BEAST_INK}" stroke="none"/><path d="M-13 -9 Q-8 -12 -3 -9 M3 -9 Q8 -12 13 -9" fill="none" stroke-width="2.5"/>
      <circle cx="-13" cy="6" r="3.5" fill="#e07a7a" stroke="none"/><circle cx="13" cy="6" r="3.5" fill="#e07a7a" stroke="none"/>
      <path d="M-6 18 Q0 23 6 18" fill="none" stroke="#7a1a1a" stroke-width="2.5"/>
      <path d="M-22 -12 C-10 -24 10 -24 22 -12" fill="none" stroke="#4f8a3a" stroke-width="4"/>${[[-20, -12, -70], [-13, -19, -40], [-4, -22, -12], [5, -22, 12], [14, -19, 40], [20, -12, 70]].map(([a, b, q]) => `<path transform="translate(${a} ${b}) rotate(${q})" d="M0 0 C-3 -6 -1 -12 0 -14 C2 -11 3 -6 0 0 Z" fill="#5f9a45" stroke-width="1.8"/>`).join('')}
    </g>
    ${elimb(`M-72 -196 L${o.armUp ? '-96 -226' : '-88 -166'} L${handF.join(' ')}`, 11, skin)}<circle cx="${handF[0]}" cy="${handF[1]}" r="7" fill="${skin}"/>
    ${elimb(`M-18 -196 L${o.cup ? '4 -214' : '-2 -166'} L${cupHand.join(' ')}`, 11, skin)}<circle cx="${cupHand[0]}" cy="${cupHand[1]}" r="7" fill="${skin}"/>
    ${o.cup ? `<g transform="translate(${cupHand[0]} ${cupHand[1] - 9})">${kylixCup}</g>` : ''}`, `centaur ${o.cls || ''}`);
}
// Pan: big, shaggy and wild (Katie, 2026-11-28): goat legs thick with fur, curling horns, a wild mane and a long ragged beard,
// playing his pipes. Feet at (0, 0), about 215 tall before scaling.
function panSvg(x, s = 1) {
  // Pan as Athenian vase painters drew him in the 400s BC (the Pan Painter's krater in Boston; Pan on the Oxford and Berlin
  // pots): a goat's head with big ridged horns, slanted goat eyes and a goat beard, a strong man's chest and arms, and
  // shaggy goat legs on cloven hooves. Katie, 2026-12-17: "more in line with Greek vase art, ... virile and a little scary".
  const fur = '#5e3f24', furLt = '#7d5733', skin = '#c4835a', horn = '#d9c9a2', dark = '#2e1d10';
  const tufts = (x0, y0, x1, y1, n, side) => { let d = `M${x0} ${y0}`; for (let k = 1; k <= n; k++) { const t = k / n, px = x0 + (x1 - x0) * t, py = y0 + (y1 - y0) * t, mid = (k - .5) / n; d += ` L${(x0 + (x1 - x0) * mid + side * 13).toFixed(1)} ${(y0 + (y1 - y0) * mid + 4).toFixed(1)} L${px.toFixed(1)} ${py.toFixed(1)}`; } return `<path d="${d}" fill="${fur}"/>`; };
  const hornP = side => `M${side * 9} -212 C${side * 14} -246 ${side * 46} -262 ${side * 64} -240 C${side * 74} -226 ${side * 66} -208 ${side * 54} -212 C${side * 60} -226 ${side * 50} -238 ${side * 38} -232 C${side * 28} -226 ${side * 22} -214 ${side * 20} -204 Z`;
  // the ending slides and hops .pan with CSS transforms, which would wipe out a transform attribute on the same <g>: so wrap it
  return `<g class="pan">${eg(x, EGROUND, s, `
    <path d="M-30 -96 C-52 -104 -56 -86 -48 -76 L-34 -84 Z" fill="${fur}"/>
    ${elimb('M-14 -90 L-28 -52 L-10 -28 L-18 -4', 18, fur)}${elimb('M14 -90 L8 -52 L22 -28 L14 -4', 18, fur)}
    ${tufts(-38, -92, -30, -40, 6, -1)}${tufts(26, -92, 20, -40, 6, 1)}${tufts(-26, -46, -16, -12, 3, -1)}${tufts(18, -46, 28, -12, 3, 1)}
    <path d="M-30 -6 L-20 -8 L-18 2 L-30 2 Z M-16 -8 L-6 -6 L-8 2 L-17 2 Z M6 -6 L16 -8 L16 2 L6 2 Z M20 -8 L30 -6 L28 2 L19 2 Z" fill="${dark}"/>
    <path d="M-40 -76 L-34 -100 L-24 -84 L-14 -102 L-4 -86 L6 -102 L16 -86 L26 -100 L38 -76 C22 -66 -24 -66 -40 -76 Z" fill="${fur}"/>
    <path d="M-34 -150 C-40 -130 -28 -104 -22 -94 L22 -94 C28 -104 40 -130 34 -150 C20 -160 -20 -160 -34 -150 Z" fill="${skin}"/>
    <path d="M-24 -136 Q-12 -126 -2 -134 M24 -136 Q12 -126 2 -134 M0 -126 V-100 M-9 -116 h18 M-8 -106 h16" fill="none" stroke-width="1.6" opacity=".55"/>
    <path d="M-22 -146 C-16 -142 -10 -144 -6 -140 M22 -146 C16 -142 10 -144 6 -140" fill="none" stroke="${fur}" stroke-width="3"/>
    ${elimb('M-32 -148 L-54 -118 L-30 -160', 13, skin)}${elimb('M32 -148 L54 -118 L26 -160', 13, skin)}
    <path d="${hornP(-1)}" fill="${horn}"/><path d="${hornP(1)}" fill="${horn}"/>
    <path d="M-30 -246 l8 6 M-44 -252 l4 9 M-56 -246 l-1 10 M30 -246 l-8 6 M44 -252 l-4 9 M56 -246 l1 10" stroke-width="2" opacity=".6"/>
    <path d="M-20 -200 C-34 -206 -44 -198 -48 -190 C-40 -186 -28 -188 -20 -192 Z M20 -200 C34 -206 44 -198 48 -190 C40 -186 28 -188 20 -192 Z" fill="${furLt}"/>
    <path d="M-10 -168 C-12 -150 -8 -128 0 -116 C8 -128 12 -150 10 -168 Z" fill="${dark}"/>
    <path d="M-22 -204 C-24 -222 24 -222 22 -204 C20 -190 14 -176 12 -166 C8 -156 -8 -156 -12 -166 C-14 -176 -20 -190 -22 -204 Z" fill="${fur}"/>
    <path d="M-16 -214 L-10 -206 L-4 -216 L2 -206 L8 -216 L14 -206" fill="none" stroke="${dark}" stroke-width="3"/>
    <ellipse cx="0" cy="-166" rx="11" ry="8" fill="${furLt}"/><path d="M-5 -168 l2 3 M5 -168 l-2 3" stroke-width="2"/>
    <ellipse cx="-11" cy="-193" rx="6.5" ry="4.5" fill="#f2c230"/><ellipse cx="11" cy="-193" rx="6.5" ry="4.5" fill="#f2c230"/>
    <path d="M-15 -193 h8 M7 -193 h8" stroke-width="2.6"/>
    <path d="M-20 -202 L-5 -196 M20 -202 L5 -196" stroke-width="3.5"/>
    <g class="pipes" transform="translate(-22 -160)">${[0, 1, 2, 3, 4, 5].map(k => `<rect x="${k * 7.4}" y="0" width="7.4" height="${34 - k * 4}" fill="#c9a14a"/>`).join('')}<path d="M0 9 H44" stroke-width="2"/></g>
    <circle cx="-30" cy="-160" r="7.5" fill="${skin}"/><circle cx="26" cy="-160" r="7.5" fill="${skin}"/><path d="M-34 -164 h8 M22 -164 h8" stroke-width="1.5"/>`)}</g>`;
}
const musicNotes = (x, y) => `<g class="notes-float">${['♪', '♫', '♪', '♬'].map((n, k) => `<text x="${x + k * 34}" y="${y - (k % 2) * 30}" style="animation-delay:${k * .45}s">${n}</text>`).join('')}</g>`;
// Amalthea, the goat who nursed baby Zeus: a big, kind white goat with one horn, in a party hat.
function amaltheaSvg(x, s = 1) {
  const wool = '#fbf7ec', shade = '#e6dcc6', hoof = '#3a2a22';
  const hind = (k, f) => `<path d="M${k - 20} -92 C${k - 24} -70 ${k - 12} -58 ${k - 4} -48 L${k + 2} -28 L${k - 6} -8 H${k + 6} L${k + 13} -30 L${k + 12} -50 C${k + 24} -62 ${k + 26} -80 ${k + 20} -96 Z" fill="${f}"/><path d="M${k - 9} 1 L${k - 7} -9 H${k + 7} L${k + 8} 1 Z M${k} 1 V-6" fill="${hoof}"/>`;
  const fore = (k, f) => `<path d="M${k - 13} -84 L${k - 7} -44 L${k - 6} -8 H${k + 5} L${k + 7} -44 L${k + 13} -84 Z" fill="${f}"/><path d="M${k - 7} -46 q7 5 14 0" fill="none" stroke-width="2"/><path d="M${k - 9} 1 L${k - 7} -9 H${k + 7} L${k + 8} 1 Z M${k} 1 V-6" fill="${hoof}"/>`;
  return `<g class="amalthea">${eg(x, EGROUND, s, `
    ${hind(44, shade)}${fore(-24, shade)}
    <path d="M92 -118 C100 -138 114 -138 116 -126 C110 -122 104 -112 96 -104 Z" fill="${wool}"/>
    <path d="M-66 -112 C-58 -138 -20 -140 20 -136 C62 -140 98 -130 98 -100 C100 -82 92 -72 84 -66 l-8 8 l-8 -7 l-9 9 l-9 -8 l-10 9 l-9 -9 l-10 8 l-9 -8 l-10 8 l-9 -9 l-9 8 l-9 -10 C-58 -76 -70 -92 -66 -112 Z" fill="${wool}"/>
    <path d="M36 -60 C38 -48 58 -48 60 -62" fill="#f3c4bc"/><path d="M-20 -116 q6 8 2 16 M4 -120 q6 8 2 16 M28 -116 q6 8 2 16 M52 -118 q6 8 2 16 M-8 -92 q6 8 2 14 M18 -92 q6 8 2 14 M42 -92 q6 8 2 14" fill="none" stroke="#cfc2a6" stroke-width="2.5"/>
    ${hind(72, wool)}${fore(-48, wool)}
    <path d="M-80 -136 C-60 -142 -40 -138 -34 -126 L-34 -84 C-44 -78 -60 -82 -68 -92 C-74 -102 -80 -108 -88 -112 Z" fill="${wool}"/><path d="M-62 -126 q4 10 -2 18 M-48 -126 q4 12 -2 22 M-54 -100 q4 8 0 14" fill="none" stroke="#cfc2a6" stroke-width="2.5"/>
    <path d="M-76 -148 C-66 -166 -44 -160 -38 -150 C-50 -142 -64 -140 -74 -140 Z" fill="${shade}"/><path d="M-70 -147 C-62 -155 -52 -154 -46 -150" fill="none" stroke="#e9a8a0" stroke-width="3"/>
    <path d="M-72 -152 C-84 -164 -102 -158 -108 -146 L-132 -122 C-140 -112 -134 -100 -122 -102 L-104 -106 C-86 -108 -70 -122 -70 -138 Z" fill="${wool}"/>
    <path d="M-116 -103 C-118 -88 -112 -76 -104 -70 C-102 -80 -98 -92 -96 -106 Z" fill="${shade}"/><path d="M-110 -98 C-110 -88 -108 -82 -105 -78" fill="none" stroke="#b8a888" stroke-width="2"/>
    <ellipse cx="-97" cy="-136" rx="6.5" ry="5" fill="#e9b93a"/><path d="M-101 -136 h8" stroke-width="3.2"/><path d="M-106 -144 q9 -6 17 1" fill="none" stroke-width="2.4"/>
    <path d="M-132 -118 q5 2 5 6 M-128 -107 Q-118 -106 -110 -112" fill="none" stroke-width="2.4"/>
    <path d="M-90 -150 C-84 -162 -72 -162 -66 -150" fill="none" stroke="#8fb85a" stroke-width="5"/>${blossom(-88, -152, '#f7a0c0', 3.6)}${blossom(-77, -159, '#fff', 3.6)}${blossom(-67, -151, '#f3c94a', 3.6)}
    <g class="horn"><path d="M-84 -152 C-78 -182 -48 -200 -20 -188 C-44 -184 -60 -170 -68 -148 Z" fill="#d9b878"/><path d="M-80 -164 l12 5 M-74 -174 l11 7 M-64 -183 l9 8 M-52 -189 l6 8" fill="none" stroke-width="2"/></g>`)}</g>`;
}
// food pouring out of the horn of plenty
function cornucopiaFood() {
  const items = [
    '<circle r="8" fill="#6b4a8a"/><circle cx="9" cy="4" r="8" fill="#6b4a8a"/><circle cx="4" cy="12" r="8" fill="#6b4a8a"/>',   // grapes
    '<circle r="12" fill="#d9534f"/><path d="M0 -12 l3 -6" stroke-width="2.5"/>',   // apple
    '<circle r="11" fill="#b3261e"/><path d="M-4 -11 l4 -4 l4 4" fill="#b3261e"/>',   // pomegranate
    '<path d="M-12 6 C-14 -10 14 -10 12 6 Z" fill="#7a5a8a"/>',   // fig
    '<ellipse rx="22" ry="11" fill="#d9a75a"/><path d="M-10 -6 l4 8 M0 -8 l4 8 M10 -6 l4 8" stroke-width="2"/>',   // bread
    '<path d="M-14 6 L14 6 L10 -10 L-10 -10 Z" fill="#f6f0dc"/>',   // cheese
    '<ellipse rx="5" ry="7" fill="#3f5a2a"/>',   // olive
    '<path d="M-8 14 C-14 0 -10 -14 0 -16 C10 -14 14 0 8 14 Z" fill="#c8743c"/><path d="M-4 -16 L-4 -22 L4 -22 L4 -16" fill="#c8743c"/>',   // amphora of wine
    '<path d="M-10 0 C-10 -12 10 -12 10 0 C10 8 -10 8 -10 0 Z" fill="#f3c94a"/><path d="M-6 -4 h12" stroke="#c9a14a" stroke-width="2"/>',   // honey cake
    '<path d="M-16 0 C-8 -10 8 -10 16 0 C8 8 -8 8 -16 0 Z M16 0 L24 -6 L24 6 Z" fill="#8fb0c8"/>',   // fish
  ];
  // they tumble out of the horn's mouth (which lands near x 610, y 352) into a growing heap
  return `<g class="food">${Array.from({ length: 40 }, (_, k) => {
    const it = items[k % items.length], tx = 640 + (k % 9) * 26 + (k * 7) % 13, ty = EGROUND - 10 - Math.floor(k / 9) * 18;
    return `<g class="morsel" style="--tx:${tx - 610}px;--ty:${ty - 352}px;animation-delay:${(k * .12).toFixed(2)}s" transform="translate(610 352)"><g stroke="${BEAST_INK}" stroke-width="2.5" transform="rotate(${(k * 47) % 360})">${it}</g></g>`;
  }).join('')}</g>`;
}
// Daedalus's tower on Crete, where he made the wings
const towerSvg = (x) => eg(x, EGROUND, 1, `<path d="M-60 0 L-50 -300 L50 -300 L60 0 Z" fill="#d9c9a6"/>${Array.from({ length: 9 }, (_, k) => `<path d="M-56 -${30 + k * 30} H56" stroke="#b9a882" stroke-width="2"/>`).join('')}
  <path d="M-62 -300 h20 v-20 h20 v20 h20 v-20 h20 v20 h20 v-20 h20 v20 h4" fill="#d9c9a6"/><path d="M-22 -260 C-22 -290 22 -290 22 -260 L22 -220 L-22 -220 Z" fill="#3b2a1d"/>`);
// feathered wings, spread, centered on (0, 0)
const wingsPair = (s = 1, cls = '') => eg(0, 0, s, `<g class="wl"><path d="M0 0 C-30 -40 -80 -50 -120 -30 C-100 -20 -96 -10 -80 -6 C-96 2 -88 12 -70 12 C-80 20 -60 28 -30 18 Z" fill="#fbf8f0"/><path d="M-30 -10 l-40 -14 M-36 4 l-40 -6" stroke="#c9bda4" stroke-width="2"/></g>
  <g class="wr"><path d="M0 0 C30 -40 80 -50 120 -30 C100 -20 96 -10 80 -6 C96 2 88 12 70 12 C80 20 60 28 30 18 Z" fill="#fbf8f0"/><path d="M30 -10 l40 -14 M36 4 l40 -6" stroke="#c9bda4" stroke-width="2"/></g>`, cls);
// a flier: wings, and a person (or the Note Beast's face) between them
function flier(id, body, s = 1) {
  return `<g id="${id}" class="flier"><g class="flap">${wingsPair(.9 * s)}</g>${body}</g>`;
}
// a flier's body between the wings (Katie, 2026-11-28: the first ones looked like salt shakers): head, short tunic and belt,
// arms stretched out along the wings, bare legs with sandals hanging below
const smallPerson = o => worker(0, 112, .98, { tunic: o.robe, trim: '#b8322a', hair: o.hair, beard: o.beard ? o.hair : false, arms: ['M-18 -126 L-50 -136 L-82 -130', 'M18 -126 L50 -136 L82 -130'], legs: ['M-9 -62 L-14 -34 L-20 -8', 'M9 -62 L12 -34 L8 -6'] });
// the whole Note Beast (arms up, as if flapping), centered on (0, 0), for flying with wings
const flyingBeast = () => `<svg x="-80" y="-99" width="160" height="208" viewBox="-60 0 360 468" preserveAspectRatio="xMidYMid meet">${beastFigure('happy', 'cheer', '', { laurel: true }).replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')}</svg>`;

/* ---------- five more casts (Katie, 2026-12-03) ---------- */
// The whole Note Beast, arms up, standing with his feet at (x, y): for endings where he moves with the others
const wholeBeast = (x, y, h = 370, pose = 'cheer') => `<svg x="${x - h * .385}" y="${y - h}" width="${h * .769}" height="${h}" viewBox="-60 0 360 468" preserveAspectRatio="xMidYMax meet">${beastFigure('happy', pose, '', { laurel: true }).replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')}</svg>`;
// Note Beast from the side, sitting astride: his seat is at (0, 0); his arm reaches forward to hold on
const riderBeast = (x, y, s = 1, legs = true) => `<g transform="translate(${x} ${y}) scale(${s}) translate(-318 -176)" stroke="${BEAST_INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M290 160 C274 164 262 178 266 196" fill="none" stroke-width="8"/><path d="M290 160 C274 164 262 178 266 196" fill="none" stroke="${BEAST_FUR}" stroke-width="4"/><circle cx="266" cy="199" r="6" fill="${BEAST_DARK}"/>
  <path d="M284 150 C276 120 300 104 322 112 C344 118 350 144 346 178 L290 178 Z" fill="${BEAST_FUR}"/><path d="M288 128 C280 148 284 164 288 180 L348 180 C354 152 350 130 340 120 L322 138 L306 116 Z" fill="#e3d3ad"/><path d="M306 116 L322 138 L340 120" fill="none" stroke="#b8322a" stroke-width="4"/><path d="M288 176 H348" stroke="#8a5a2b" stroke-width="6"/>
  ${legs ? `${elimb('M322 176 L350 196 L340 232', 17, BEAST_FUR)}<path d="M330 230 H352 L354 244 H328 Z" fill="#2a1a10"/>` : ''}<path d="M296 172 C310 166 344 168 356 190 L342 206 C330 196 308 194 294 190 Z" fill="#e3d3ad"/>${beastProfileHead()}${elimb('M324 126 L352 146 L384 140', 12, BEAST_FUR)}<circle cx="386" cy="140" r="8" fill="${BEAST_FUR}"/></g>`;
// A woman facing us, feet at (0, 0), about 200 tall: o.gown (a drawing from shoulders to feet), o.arms = [left, right], o.skin, o.hairBack, o.hairFront, o.hold, o.legs
function lady(x, y, s, o = {}) {
  const skin = o.skin || '#e8b98c', arms = o.arms || ['M-18 -128 L-38 -158 L-40 -196', 'M18 -128 L38 -158 L40 -196'], hand = d => d.match(/-?[\d.]+/g).slice(-2).map(Number);
  const arm = k => { const [a, b] = hand(arms[k]); return `${elimb(arms[k], 9, o.armFill || skin)}${o.hold?.[k] ? `<g transform="translate(${a} ${b})">${o.hold[k]}</g>` : ''}<circle cx="${a}" cy="${b}" r="6.5" fill="${skin}"/>`; };
  return eg(x, y, s, `${o.back || ''}${o.hairBack || ''}${o.legs || ''}<path d="M-6 -134 V-148 H6 V-134 Z" fill="${skin}"/><path d="M-18 -130 C-10 -138 10 -138 18 -130 L14 -100 H-14 Z" fill="${skin}"/>${o.gown}${arm(0)}${arm(1)}
    <path d="M-17 -166 C-18 -190 18 -190 17 -166 C16 -150 8 -142 0 -142 C-8 -142 -16 -150 -17 -166 Z" fill="${skin}"/>
    <path d="M-11 -167 q4 -5 8 0 q-4 3 -8 0 M3 -167 q4 -5 8 0 q-4 3 -8 0" fill="#fff" stroke-width="1.6"/><circle cx="-7" cy="-167" r="2" fill="${o.eyes || BEAST_INK}" stroke="none"/><circle cx="7" cy="-167" r="2" fill="${o.eyes || BEAST_INK}" stroke="none"/><path d="M-12 -174 q5 -4 9 -1 M12 -174 q-5 -4 -9 -1" fill="none" stroke-width="2.2"/><path d="M-1 -164 l-2 5 l3 1" fill="none" stroke-width="1.5"/><path d="M-6 -153 Q0 -146 6 -153 Z" fill="#b8323a" stroke-width="1.6"/><circle cx="-12" cy="-158" r="3.5" fill="#f09a9a" fill-opacity=".7" stroke="none"/><circle cx="12" cy="-158" r="3.5" fill="#f09a9a" fill-opacity=".7" stroke="none"/>${o.hairFront || ''}`, o.cls || '');
}
const leafAt = (a, b, q, c = '#5fa04a', k = 1) => `<path transform="translate(${a} ${b}) rotate(${q}) scale(${k})" d="M0 0 C-9 -8 -8 -22 0 -30 C8 -22 9 -8 0 0 Z M0 0 V-24" fill="${c}" stroke-width="1.6"/>`;
const blossom = (a, b, c = '#f7a0c0', r = 4) => `<g transform="translate(${a} ${b})">${[0, 72, 144, 216, 288].map(q => `<circle cx="${(Math.sin(q / 57.3) * r * 1.2).toFixed(1)}" cy="${(-Math.cos(q / 57.3) * r * 1.2).toFixed(1)}" r="${r}" fill="${c}" stroke-width="1.2"/>`).join('')}<circle r="${r * .75}" fill="#f7d14a" stroke-width="1.2"/></g>`;
// A dryad, the spirit of an oak: leaves for hair with blossoms and acorns, a gown of leaves, and bark up her arms and legs
function dryad(x, s, hue, cls) {
  const [dark, mid, light, flower] = hue, skin = '#c9d6a0', bark = '#8a6240';
  const rows = [[-104, 5, 9], [-84, 6, 10.500], [-62, 7, 12], [-40, 8, 13.500]].map(([b, n, w], r) => Array.from({ length: n }, (_, k) => leafAt((k - (n - 1) / 2) * w * .86, b + 4, 180 + (k - (n - 1) / 2) * -5, [mid, dark, light][(k + r) % 3], 1.15)).join('')).join('');
  return lady(x, EGROUND, s, { skin, eyes: '#2f6a2a', cls: `dryad ${cls}`,
    legs: `<path d="M-13 -30 L-14 -4 C-20 2 -26 2 -32 1 M-13 -8 C-12 0 -8 2 -4 2 M12 -30 L13 -4 C19 2 25 2 31 1 M12 -8 C11 0 8 2 5 2" fill="none" stroke-width="13"/><path d="M-13 -30 L-14 -4 C-20 2 -26 2 -32 1 M-13 -8 C-12 0 -8 2 -4 2 M12 -30 L13 -4 C19 2 25 2 31 1 M12 -8 C11 0 8 2 5 2" fill="none" stroke="${bark}" stroke-width="8"/>`,
    gown: `<path d="M-16 -126 C-8 -118 8 -118 16 -126 L14 -96 L34 -18 C10 -10 -10 -10 -34 -18 L-14 -96 Z" fill="${dark}"/>${rows}<path d="M-15 -98 C-6 -92 6 -92 15 -98" fill="none" stroke="${bark}" stroke-width="5"/>${blossom(-8, -95, flower, 3)}${blossom(6, -94, flower, 3)}`,
    arms: ['M-18 -128 L-42 -152 L-36 -192', 'M18 -128 L42 -152 L36 -192'],
    hold: [leafAt(0, -2, -30, mid, .9) + leafAt(0, -2, 20, light, .8), leafAt(0, -2, 30, mid, .9) + leafAt(0, -2, -20, light, .8)],
    back: '', hairBack: Array.from({ length: 11 }, (_, k) => leafAt((k - 5) * 4, -158 + Math.abs(k - 5) * 2, 180 - (k - 5) * 16, [dark, mid][k % 2], 1.5)).join(''),
    hairFront: `<path d="M-37 -150 l-8 5 M-40 -164 l-9 -2 M37 -150 l8 5 M40 -164 l9 -2" stroke="${bark}" stroke-width="4"/>${Array.from({ length: 9 }, (_, k) => leafAt((k - 4) * 4.4, -178 - (16 - (k - 4) ** 2) * .5, (k - 4) * 22, [mid, light, dark][k % 3], .95)).join('')}${blossom(-12, -184, flower)}${blossom(2, -190, flower, 5)}${blossom(14, -182, flower)}<path d="M-22 -170 q-4 8 0 12 q4 -4 0 -12" fill="#c98a3a" stroke-width="1.8"/>` });
}
const partyOak = (x, s, c) => eg(x, EGROUND, s, `<path d="M-34 0 C-18 -20 -22 -80 -24 -130 L-50 -170 L-40 -178 L-12 -146 L-6 -190 H8 L12 -146 L40 -180 L50 -172 L26 -128 C24 -80 22 -20 40 0 Z" fill="#7a5632"/><path d="M-10 -10 C-6 -50 -10 -90 -8 -130 M10 -8 C8 -50 12 -90 10 -126" fill="none" stroke="#5b3c20" stroke-width="3.5"/><path d="M-6 -60 C-14 -72 -2 -84 6 -74 C12 -64 2 -54 -6 -60 Z" fill="#4a2f18"/><path d="M-100 -170 C-124 -208 -80 -236 -56 -222 C-48 -262 22 -268 34 -230 C64 -250 112 -220 98 -180 C90 -154 44 -156 30 -168 C10 -152 -20 -154 -34 -166 C-52 -150 -90 -150 -100 -170 Z" fill="${c}"/><path d="M-76 -192 q12 -12 24 0 M-26 -214 q12 -12 24 0 M28 -200 q12 -12 24 0 M62 -188 q10 -10 20 0" fill="none" stroke="#2c5a2c" stroke-width="4"/>`, 'party-oak');
// A griffin, facing right: an eagle's head, wings and talons in front, a lion's body, paws and tufted tail behind. Back at about (0, -150).
function griffinSvg(x, y, s = 1, rider = '') {
  const gold = '#e0a84a', lion = '#d99a4a', dk = '#a8692a', feather = '#f3e2b8';
  const wing = (cls, c1, c2, dx) => `<g class="${cls}"><path d="M${dx + 6} -128 C${dx - 4} -190 ${dx - 60} -262 ${dx - 150} -286 C${dx - 136} -266 ${dx - 140} -258 ${dx - 160} -258 C${dx - 142} -242 ${dx - 146} -232 ${dx - 160} -228 C${dx - 140} -218 ${dx - 140} -208 ${dx - 152} -200 C${dx - 128} -196 ${dx - 126} -184 ${dx - 136} -174 C${dx - 108} -174 ${dx - 104} -160 ${dx - 110} -150 C${dx - 80} -154 ${dx - 70} -140 ${dx - 72} -130 C${dx - 46} -138 ${dx - 24} -124 ${dx + 6} -104 Z" fill="${c1}"/>
    <path d="M${dx} -134 C${dx - 12} -180 ${dx - 54} -226 ${dx - 104} -246 C${dx - 96} -222 ${dx - 84} -196 ${dx - 64} -176 C${dx - 44} -158 ${dx - 20} -146 ${dx} -134 Z" fill="${c2}"/><path d="M${dx - 18} -158 l-18 -4 M${dx - 34} -178 l-18 -5 M${dx - 52} -198 l-18 -6 M${dx - 130} -262 L${dx - 60} -180 M${dx - 136} -232 L${dx - 60} -166 M${dx - 126} -204 L${dx - 52} -152 M${dx - 108} -178 L${dx - 36} -138" fill="none" stroke="${dk}" stroke-width="2.5"/></g>`;
  const hind = (k, c) => `<path d="M${k - 26} -104 C${k - 46} -76 ${k - 30} -56 ${k - 14} -46 L${k - 26} -12 C${k - 30} 2 ${k + 6} 2 ${k + 6} -6 C${k} -12 ${k - 6} -12 ${k - 8} -12 L${k + 10} -44 C${k + 30} -62 ${k + 20} -100 ${k} -108 Z" fill="${c}"/><path d="M${k - 12} -3 v-5 M${k - 3} -3 v-5" stroke-width="2"/>`;
  const front = (k, c) => `<path d="M${k - 14} -92 C${k - 10} -70 ${k - 6} -56 ${k - 2} -48 H${k + 12} C${k + 16} -60 ${k + 20} -76 ${k + 18} -92 Z" fill="${c}"/><path d="M${k + 5} -50 V-10" stroke-width="13"/><path d="M${k + 5} -50 V-10" stroke="#f3c94a" stroke-width="8"/><path d="M${k + 5} -12 L${k - 12} 1 M${k + 5} -12 L${k + 6} 3 M${k + 5} -12 L${k + 24} 1" stroke-width="10"/><path d="M${k + 5} -12 L${k - 12} 1 M${k + 5} -12 L${k + 6} 3 M${k + 5} -12 L${k + 24} 1" stroke="#f3c94a" stroke-width="5.500"/><path d="M${k - 15} 3 l-3 5 M${k + 6} 5 v5 M${k + 27} 3 l3 5" stroke-width="4"/>`;
  return eg(x, y, s, `${wing('gw far', '#c98f3a', '#d9a85a', 44)}<path d="M-112 -96 C-160 -84 -168 -130 -150 -152 C-142 -164 -150 -176 -160 -176" fill="none" stroke-width="14"/><path d="M-112 -96 C-160 -84 -168 -130 -150 -152 C-142 -164 -150 -176 -160 -176" fill="none" stroke="${lion}" stroke-width="8"/><path d="M-156 -170 C-176 -164 -188 -180 -178 -198 C-172 -190 -164 -194 -162 -204 C-150 -194 -144 -180 -156 -170 Z" fill="${dk}"/>
    ${hind(-66, '#b87f38')}${front(62, '#c98f3a')}<path d="M-110 -118 C-92 -150 -20 -148 30 -144 C70 -142 96 -122 92 -96 C84 -72 40 -66 0 -68 C-50 -66 -100 -72 -110 -118 Z" fill="${lion}"/><path d="M-50 -74 C-30 -66 10 -66 30 -72" fill="none" stroke="#f0c98a" stroke-width="7"/>${hind(-88, lion)}
    <path d="M22 -146 C44 -168 60 -186 72 -206 L116 -188 C116 -150 112 -110 90 -84 C64 -70 34 -84 26 -108 Z" fill="${gold}"/>${[[40, -132], [56, -148], [72, -166], [58, -118], [76, -134], [92, -152], [66, -98], [84, -112], [98, -130], [86, -182], [102, -172]].map(([a, b]) => `<path d="M${a - 8} ${b} q8 14 16 0" fill="${feather}" stroke-width="1.8"/>`).join('')}${front(44, gold)}
    ${wing('gw near', '#f0c468', '#fbe9c0', 24)}${rider}
    <path d="M70 -206 C64 -240 92 -262 120 -254 C142 -248 148 -232 146 -220 C140 -196 108 -180 84 -184 Z" fill="${feather}"/><path d="M76 -244 L64 -280 L92 -258 Z M94 -254 L96 -288 L112 -256 Z" fill="${gold}"/><path d="M70 -214 l-12 -4 l8 12 l-10 4 l14 6" fill="${feather}"/>
    <path d="M140 -238 C164 -244 186 -226 180 -198 C176 -206 166 -212 152 -210 L138 -212 C132 -222 132 -232 140 -238 Z" fill="#f3b83a"/><path d="M152 -210 C160 -206 166 -202 164 -196 C154 -196 144 -202 138 -212 Z" fill="#d9982a"/><circle cx="154" cy="-228" r="2" fill="${BEAST_INK}"/><path d="M108 -240 L136 -232" stroke-width="5"/><circle cx="124" cy="-224" r="8" fill="#ffdf5a"/><circle cx="126" cy="-224" r="4" fill="${BEAST_INK}" stroke="none"/><circle cx="128" cy="-226" r="1.5" fill="#fff" stroke="none"/>`, 'griffin');
}
// A galloping horse facing right, about 190 tall, with harness and a flowing mane
function warHorse(x, y, s, coat, mane, cls = '') {
  const L = (d, c, k) => `<g class="gallop g${k}"><path d="${d}" fill="none" stroke-width="21"/><path d="${d}" fill="none" stroke="${c}" stroke-width="15"/></g>`;
  return eg(x, y, s, `<path d="M-100 -124 C-140 -134 -150 -96 -172 -82 C-150 -78 -122 -84 -104 -104 Z" fill="${mane}"/>${L('M-70 -90 L-96 -56 L-122 -34', mane, 1)}${L('M58 -92 L92 -70 L120 -82', mane, 2)}
    <path d="M-108 -118 C-104 -152 -40 -146 10 -146 C50 -148 80 -138 78 -108 C74 -82 30 -80 -10 -78 C-60 -74 -106 -80 -108 -118 Z" fill="${coat}"/>${L('M-82 -94 L-92 -50 L-70 -20', coat, 3)}${L('M50 -90 L64 -50 L96 -36', coat, 4)}<path d="M-76 -18 l14 4 M100 -44 l6 14 M-128 -40 l8 14 M122 -90 l8 12" stroke-width="13"/>
    <path d="M30 -142 C54 -170 70 -196 84 -222 L122 -206 C116 -170 104 -132 80 -104 Z" fill="${coat}"/><path d="M84 -226 C56 -224 50 -196 34 -190 C42 -182 26 -170 14 -164 C26 -158 14 -148 6 -142 C26 -136 44 -148 56 -166 C70 -188 80 -204 92 -214 Z" fill="${mane}"/>
    <path d="M82 -222 C88 -248 114 -250 126 -236 L164 -204 C174 -194 166 -178 152 -180 L118 -190 C100 -194 84 -204 82 -222 Z" fill="${coat}"/><path d="M92 -240 L90 -264 L106 -246 Z" fill="${coat}"/><circle cx="120" cy="-220" r="5" fill="#fff"/><circle cx="121" cy="-220" r="3" fill="${BEAST_INK}" stroke="none"/><ellipse cx="159" cy="-194" rx="3" ry="4" fill="${BEAST_INK}"/><path d="M140 -184 q10 2 16 -4" fill="none" stroke-width="2"/>
    <path d="M132 -230 L118 -190 M104 -236 L150 -206 M52 -158 C66 -134 72 -118 80 -104 M-4 -146 V-78" fill="none" stroke="#b8322a" stroke-width="7"/><circle cx="142" cy="-212" r="4" fill="#f3c94a"/><circle cx="66" cy="-130" r="6" fill="#f3c94a"/><circle cx="-4" cy="-112" r="6" fill="#f3c94a"/><path d="M98 -244 C86 -276 112 -288 120 -268 C114 -262 108 -254 106 -244 Z" fill="#b8322a"/>`, `war-horse ${cls}`);
}
// Hector of the flashing helmet: the high horsehair crest, bronze cheek-pieces, a great round shield with a lion, and the reins
const hectorSvg = (x, y, s = 1) => eg(x, y, s, `<path d="M-30 -126 C-56 -96 -66 -50 -84 -20 C-60 -16 -34 -24 -18 -40 Z" fill="#8a2a3a"/>${elimb('M-10 -44 L-12 -8', 12, '#d9a17a')}${elimb('M10 -44 L13 -8', 12, '#d9a17a')}<path d="M-20 -26 H-4 L-5 -6 H-18 Z M5 -26 H21 L20 -6 H7 Z" fill="#e8b84a"/><path d="M-22 2 C-22 -8 -2 -8 -2 2 Z M4 2 C4 -8 25 -8 25 2 Z" fill="#7a4a26"/><path d="M-26 -128 C-12 -138 14 -138 26 -126 L24 -60 H-24 Z" fill="#c9883a"/><path d="M-16 -112 C-8 -104 0 -104 2 -112 C6 -104 14 -104 20 -110 M2 -112 V-76 M-12 -92 q6 5 11 0 M4 -92 q6 5 11 0 M-11 -80 q6 5 10 0 M4 -80 q6 5 10 0" fill="none" stroke="#7a4a1a" stroke-width="2.5"/><path d="M-26 -62 H26 L30 -34 L20 -40 L12 -32 L4 -40 L-4 -32 L-12 -40 L-20 -32 L-30 -36 Z" fill="#8a2a3a"/><path d="M-26 -60 H26" stroke="#f3c94a" stroke-width="7"/>
  <path d="M-6 -130 V-142 H8 V-130 Z" fill="#d9a17a"/><path d="M-16 -152 C-18 -178 20 -178 19 -154 C18 -140 10 -132 2 -132 C-8 -132 -14 -140 -16 -152 Z" fill="#d9a17a"/><path d="M-14 -148 C-12 -126 14 -126 18 -148 C10 -142 -6 -142 -14 -148 Z" fill="#3b2a1d"/><path d="M-4 -145 Q3 -139 11 -145" fill="none" stroke="#fff" stroke-width="3"/><circle cx="-1" cy="-156" r="2.4" fill="${BEAST_INK}" stroke="none"/><circle cx="11" cy="-156" r="2.4" fill="${BEAST_INK}" stroke="none"/><path d="M5 -156 l3 6 l-4 0" fill="none" stroke-width="1.6"/>
  <path d="M-34 -204 C-46 -168 -62 -140 -66 -112 C-50 -122 -34 -146 -24 -168 C-20 -190 10 -204 30 -186 C24 -214 -20 -226 -34 -204 Z" fill="#b8322a"/><path d="M-40 -180 l8 8 M-30 -198 l8 10 M-12 -208 l4 12 M8 -206 l-2 12 M-52 -146 l8 6" stroke="#7a1a18" stroke-width="3"/><path d="M-20 -148 C-28 -194 32 -198 24 -160 L22 -164 H-8 L-6 -140 L-14 -134 Z" fill="#e8b84a"/><path d="M-14 -176 C-4 -186 14 -186 20 -174" fill="none" stroke="#fff3c0" stroke-width="4"/>
  ${elimb('M22 -118 L52 -98 L84 -104', 12, '#d9a17a')}<circle cx="86" cy="-104" r="8" fill="#d9a17a"/><path d="M64 -86 l14 -14" stroke-width="0"/>
  ${elimb('M-24 -118 L-46 -140 L-40 -176', 12, '#d9a17a')}<path d="M-64 -90 L-12 -274" stroke-width="8"/><path d="M-64 -90 L-12 -274" stroke="#a87b4a" stroke-width="4"/><path d="M-18 -272 L-4 -304 L0 -266 Z" fill="#d9dde2"/><circle cx="-40" cy="-176" r="8" fill="#d9a17a"/>`);
// his chariot: a light car with a railing, a painted front and spoked wheels
const chariotSvg = (x, y, who = '') => eg(x, y, 1, `<path d="M60 -56 C130 -70 200 -100 300 -116" fill="none" stroke-width="13"/><path d="M60 -56 C130 -70 200 -100 300 -116" fill="none" stroke="#8a5a2b" stroke-width="7"/>${who}
  <path d="M-96 -46 H78 L80 -70 H-96 Z" fill="#b8322a"/><path d="M52 -46 H78 L84 -112 C86 -136 62 -138 56 -120 Z" fill="#b8322a"/><path d="M-94 -70 V-92 M-56 -70 V-100 M-10 -70 V-112" stroke-width="10"/><path d="M-94 -68 V-92 M-56 -68 V-100 M-10 -68 V-112" stroke="#f3c94a" stroke-width="5"/><path d="M-96 -46 H78 M-92 -92 L-56 -100 C-50 -116 -30 -126 -10 -114 C6 -104 40 -104 56 -120 C62 -138 86 -136 84 -112" fill="none" stroke="#f3c94a" stroke-width="7"/>
  <path d="M-88 -52 h12 v-12 h12 v12 h12 v-12 h12 v12 h12 v-12 h12 v12 h12 v-12 h12 v12 h12 v-12 h12 v12 h12 v-12 h12 v12" fill="none" stroke="#f3c94a" stroke-width="3.5"/><path d="M-100 -44 H82 V-36 H-100 Z" fill="#7a4a26"/>
  <g class="wheel"><circle cx="-6" cy="-32" r="36" fill="none" stroke-width="13"/><circle cx="-6" cy="-32" r="36" fill="none" stroke="#c98a3a" stroke-width="7"/>${[0, 45, 90, 135].map(q => `<path d="M-6 -66 V2" transform="rotate(${q} -6 -32)" stroke-width="5"/>`).join('')}<circle cx="-6" cy="-32" r="8" fill="#f3c94a"/></g>`);
const trojanShield = (x, y) => eg(x, y, 1, `<circle r="36" fill="#c9883a"/><circle r="28" fill="#2f4f7a"/><path d="M-16 12 C-20 -2 -12 -14 0 -12 C4 -20 16 -18 16 -8 C22 -4 18 6 10 6 L12 16 L4 14 L2 6 L-6 8 L-6 16 L-14 16 Z M-16 10 C-24 6 -22 -6 -16 -10" fill="#f3c94a" stroke-width="2"/>`);
const IRIS_COLORS = ['#e0404a', '#f58a2a', '#f7d14a', '#5fb84a', '#3f8fd9', '#4a4fb0', '#9b4fc0'];
// Iris, the rainbow: golden wings, a gown striped with all seven colors, a herald's staff
const irisSvg = (x, y, s = 1) => lady(x, y, s, { skin: '#d9a07a', cls: 'iris',
  back: `<g class="flap"><path d="M-14 -126 C-50 -190 -110 -206 -150 -190 C-138 -180 -138 -170 -150 -164 C-132 -158 -132 -148 -142 -140 C-122 -138 -118 -128 -126 -118 C-104 -120 -98 -110 -104 -100 C-76 -108 -40 -104 -14 -96 Z M14 -126 C50 -190 110 -206 150 -190 C138 -180 138 -170 150 -164 C132 -158 132 -148 142 -140 C122 -138 118 -128 126 -118 C104 -120 98 -110 104 -100 C76 -108 40 -104 14 -96 Z" fill="#f7d98a"/><path d="M-30 -126 C-60 -156 -90 -170 -118 -172 M-34 -116 C-64 -136 -90 -144 -114 -144 M-36 -108 C-60 -118 -80 -122 -100 -122 M30 -126 C60 -156 90 -170 118 -172 M34 -116 C64 -136 90 -144 114 -144 M36 -108 C60 -118 80 -122 100 -122" fill="none" stroke="#d99a2a" stroke-width="3"/></g>`,
  legs: `<path d="M-10 -10 V0 M10 -10 V0" stroke-width="11"/><path d="M-10 -12 V0 M10 -12 V0" stroke="#d9a07a" stroke-width="6"/><path d="M-20 4 C-20 -4 -4 -4 -4 4 Z M4 4 C4 -4 20 -4 20 4 Z" fill="#f3c94a"/>`,
  gown: `<path d="M-17 -128 C-8 -118 8 -118 17 -128 L15 -98 L44 -8 C14 2 -14 2 -44 -8 L-15 -98 Z" fill="#fff"/>${IRIS_COLORS.map((c, k) => { const t = k / 7, u = (k + 1) / 7, w = v => 15 + 29 * v, yy = v => -98 + 90 * v; return `<path d="M${-w(t)} ${yy(t)} C${-w(t) * .3} ${yy(t) + 9} ${w(t) * .3} ${yy(t) + 9} ${w(t)} ${yy(t)} L${w(u)} ${yy(u)} C${w(u) * .3} ${yy(u) + 9} ${-w(u) * .3} ${yy(u) + 9} ${-w(u)} ${yy(u)} Z" fill="${c}" stroke-width="1.4"/>`; }).join('')}<path d="M-15 -99 C-5 -92 5 -92 15 -99" fill="none" stroke="#f3c94a" stroke-width="7"/><path d="M-17 -126 L-4 -104 M17 -126 L4 -104" stroke="#f3c94a" stroke-width="3.5"/>`,
  arms: ['M-18 -128 L-46 -152 L-62 -196', 'M18 -128 L42 -104 L50 -74'], hold: [null, `<path d="M0 60 V-70" stroke-width="7"/><path d="M0 60 V-70" stroke="#f3c94a" stroke-width="3.5"/><circle cx="0" cy="-76" r="7" fill="#f3c94a"/><path d="M-3 -66 C-22 -78 -24 -90 -18 -94 C-14 -86 -6 -80 0 -78 C6 -80 14 -86 18 -94 C24 -90 22 -78 3 -66" fill="#fff" stroke-width="2"/><path d="M-6 -20 C8 -28 -8 -38 6 -48 M6 -20 C-8 -28 8 -38 -6 -48" fill="none" stroke="#3fa36b" stroke-width="3"/>`],
  hairBack: '<path d="M-18 -172 C-34 -150 -24 -126 -36 -108 C-20 -104 -14 -120 -12 -140 M18 -172 C34 -150 24 -126 36 -108 C20 -104 14 -120 12 -140" fill="#5b2f1a"/>', hairFront: `<path d="M-18 -164 C-24 -198 24 -198 18 -164 C14 -178 6 -182 0 -182 C-6 -182 -14 -178 -18 -164 Z" fill="#5b2f1a"/><path d="M-18 -178 C-8 -188 8 -188 18 -178" fill="none" stroke="#f3c94a" stroke-width="5"/><path d="M0 -196 L3 -188 L11 -188 L5 -183 L7 -175 L0 -180 L-7 -175 L-5 -183 L-11 -188 L-3 -188 Z" fill="#fff3a0" stroke-width="1.8"/>` });
// An Amazon: a pointed Phrygian cap with flaps, a short belted tunic, patterned leggings, a crescent shield, and a bow or a battle-axe
function amazon(x, s, o = {}) {
  const [tunic, trim, legA, legB] = o.colors || ['#2f7a6a', '#f3c94a', '#f3ecd9', '#b8322a'], skin = o.skin || '#d9a17a';
  const leg = (k, f) => `<path d="M${k - 8} -64 L${k - 8 + f} -10 H${k + 8 + f} L${k + 9} -64 Z" fill="${legA}"/><path d="M${k - 8} -54 l5 6 l5 -6 l5 6 l3 -6 M${k - 8 + f * .3} -40 l5 6 l5 -6 l5 6 l3 -6 M${k - 8 + f * .6} -26 l5 6 l5 -6 l5 6 l3 -6" fill="none" stroke="${legB}" stroke-width="3"/><path d="M${k - 11 + f} 2 L${k - 9 + f} -14 H${k + 9 + f} L${k + 12 + f} 2 Z" fill="#7a4a26"/>`;
  const axe = '<path d="M0 44 V-56" stroke-width="8"/><path d="M0 44 V-56" stroke="#a87b4a" stroke-width="4"/><path d="M-4 -36 C-22 -28 -30 -40 -28 -54 C-22 -50 -10 -54 -4 -56 Z M4 -36 C22 -28 30 -40 28 -54 C22 -50 10 -54 4 -56 Z" fill="#d9dde2"/>', bow = '<path d="M4 -50 C26 -36 8 -14 0 0 C8 14 26 36 4 50" fill="none" stroke-width="9"/><path d="M4 -50 C26 -36 8 -14 0 0 C8 14 26 36 4 50" fill="none" stroke="#c98a3a" stroke-width="5"/><path d="M4 -50 V50" stroke="#fff" stroke-width="2"/>', pelta = '<path d="M-34 -18 C-22 -8 -10 -8 0 -20 C10 -8 22 -8 34 -18 C38 16 18 34 0 34 C-18 34 -38 16 -34 -18 Z" fill="#e8b84a"/><path d="M-25 -4 C-16 4 -8 2 0 -6 C8 2 16 4 25 -4 C24 16 12 25 0 25 C-12 25 -24 16 -25 -4 Z" fill="#b8322a"/><circle cx="0" cy="11" r="6" fill="#e8b84a"/>';
  return lady(x, EGROUND, s, { skin, cls: `amazon ${o.cls || ''}`, armFill: skin, legs: leg(-11, -4) + leg(11, 4), back: '<path d="M10 -136 L34 -152 L44 -120 L24 -104 Z" fill="#8a5a2b"/><path d="M28 -150 l8 -20 M34 -148 l10 -18 M40 -146 l12 -14" stroke-width="3"/><path d="M34 -172 l4 -6 l2 8 M42 -168 l6 -4 l0 8" fill="#b8322a" stroke-width="1.5"/>',
    gown: `<path d="M-19 -130 C-8 -120 8 -120 19 -130 L16 -96 L26 -56 C10 -50 -10 -50 -26 -56 L-16 -96 Z" fill="${tunic}"/><path d="M-25 -60 C-10 -54 10 -54 25 -60" fill="none" stroke="${trim}" stroke-width="6"/><path d="M-12 -116 l4 5 l4 -5 l4 5 l4 -5 l4 5 l4 -5 M-12 -78 l4 5 l4 -5 l4 5 l4 -5 l4 5 l4 -5" fill="none" stroke="${trim}" stroke-width="2.5"/><path d="M-17 -97 H17" stroke="#7a4a26" stroke-width="7"/><circle cx="0" cy="-97" r="4" fill="${trim}"/><path d="M-18 -128 L14 -100" stroke="#7a4a26" stroke-width="4"/>`,
    arms: o.arms || ['M-18 -126 L-38 -158 L-40 -198', 'M18 -126 L40 -108 L44 -82'], hold: o.hold || [o.bow ? bow : axe, pelta],
    hairBack: `<path d="M-17 -168 C-26 -144 -22 -122 -26 -110 C-14 -112 -12 -130 -10 -144 M17 -168 C26 -144 22 -122 26 -110 C14 -112 12 -130 10 -144" fill="${o.hair || '#3b2214'}"/>`,
    hairFront: `<path d="M-19 -160 C-24 -198 -8 -212 8 -218 C26 -222 34 -206 24 -196 C20 -204 14 -204 14 -198 C22 -188 22 -172 19 -160 L24 -136 L16 -142 L14 -172 C6 -178 -6 -178 -14 -172 L-16 -142 L-24 -136 Z" fill="${trim}"/><path d="M-17 -172 C-8 -182 8 -182 17 -172" fill="none" stroke="${tunic}" stroke-width="5"/><circle cx="-6" cy="-190" r="2.5" fill="${legB}"/><circle cx="5" cy="-196" r="2.5" fill="${legB}"/><circle cx="8" cy="-186" r="2.5" fill="${legB}"/>` });
}

/* ---------- sounds ---------- */
function eTone(freq, t, len, vol = .18, type = 'triangle') {
  const a = audioReady(); if (!a) return;
  const t0 = a.currentTime + t, os = a.createOscillator(), g = a.createGain();
  os.type = type; os.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + .04); g.gain.setValueAtTime(vol, t0 + len * .7); g.gain.exponentialRampToValueAtTime(.0001, t0 + len);
  os.connect(g); g.connect(masterGain); os.start(t0); os.stop(t0 + len + .05); liveNodes.push(os);
  soundingUntil = Math.max(soundingUntil, performance.now() + (t + len + .2) * 1000);
}
// Pan's pipes: a breathy little dance tune
function panTune(when = 0) {
  const tune = [74, 76, 79, 76, 74, 71, 74, 76, 79, 81, 79, 76, 74, 76, 74, 71, 69, 71, 74];
  tune.forEach((m, k) => { const f = 440 * Math.pow(2, (m - 69) / 12); eTone(f, when + k * .22, .2, .14, 'sine'); eTone(f * 2, when + k * .22, .12, .03, 'triangle'); });
}
const hic = (when) => { eTone(520, when, .08, .16, 'square'); eTone(780, when + .05, .06, .1, 'square'); };
const pop = (when) => { const a = audioReady(); if (!a) return; eTone(900, when, .06, .3, 'square'); eTone(300, when + .02, .1, .25, 'sine'); };
const fallWhistle = (when) => { const a = audioReady(); if (!a) return; const t0 = a.currentTime + when, os = a.createOscillator(), g = a.createGain(); os.type = 'sine'; os.frequency.setValueAtTime(1400, t0); os.frequency.exponentialRampToValueAtTime(300, t0 + 1.1); g.gain.setValueAtTime(.12, t0); g.gain.exponentialRampToValueAtTime(.0001, t0 + 1.1); os.connect(g); g.connect(masterGain); os.start(t0); os.stop(t0 + 1.2); liveNodes.push(os); };
const hooves = (when, n = 8) => { for (let k = 0; k < n; k++) footsteps(when + k * .14); };

/* ---------- the endings ---------- */
// a name under each character, so Tom learns who they are (Katie, 2026-11-28)
const etag = (x, y, t) => `<text x="${x}" y="${y}" text-anchor="middle" class="etag">${t}</text>`;
const theseusTag = etag(500, 409, 'Theseus');
const ENDINGS = {
  laurel: {
    vb: '0 -76 1000 492', ms: 7200, standard: true, ownBeast: true,
    // the champion at Olympia, with Greeks on both sides throwing petals
    cast: () => `${PLACE.olympia()}${[[60, 1], [205, 0], [795, 2], [940, 3]].map(([x, k], i) => greekFolk(x, EGROUND - 6, { s: 2.45, k, arms: 'up', cls: `fan f${i % 3}` })).join('')}<g class="own-beast">${wholeBeast(500, EGROUND, 330)}</g>`,
    scene() { return this.cast(); },
    play(at) { at(100, () => document.getElementById('ending').classList.add('in')); at(3000, () => { beastSays('The people throw flowers for the champion!'); confetti(); if (!hearing()) cheerSnd(0); }); },
    panel() { return hpanel('120 -40 760 440', this.cast()); },
  },
  hydra: {
    vb: '0 -76 1000 492', ms: 8200, theseus: true, ownBeast: true,
    scene: () => `${PLACE.lerna()}${theseusTag}<g class="own-beast">${wholeBeast(200, EGROUND, 330)}</g>`,
    play(at) {
      const el = id => document.getElementById(id);
      el('bush')?.classList.add('show');
      at(100, () => el('ending')?.classList.add('in'));
      at(1000, () => el('party')?.classList.add('in'));
      at(2500, () => { el('party')?.classList.add('spot'); el('bush')?.classList.add('scared'); beastSays('Look! Theseus!'); });
      at(3500, () => el('party')?.classList.add('chomp'));
      at(4050, () => { el('bush')?.classList.add('eaten'); beastSays('Gulp!'); if (!hearing()) gulp(); });
      at(5000, () => { beastSays('Yum! Party time!'); balloons(); });
    },
    panel: () => hpanel('60 -60 880 460', `${PLACE.lerna()}${nest(hydraSvg(), 520, -6, 398)}${wholeBeast(280, EGROUND, 330)}`),
  },
  satyrs: {
    vb: '0 -76 1000 492', ms: 10400, theseus: true, ownBeast: true,
    scene: () => `${PLACE.vineyard()}${theseusTag}<g class="own-beast">${wholeBeast(200, EGROUND, 330)}</g><g class="troupe">${satyr(668, 1.45, { cup: true, cls: 's1' })}${satyr(806, 1.4, { armUp: true, cls: 's2' })}${satyr(944, 1.45, { cup: true, cls: 's3' })}${etag(806, 409, 'Satyrs')}
      <g class="carried"><g transform="rotate(-80 800 72)">${nest(theseusSvg(), 690, -73, 290)}</g></g></g>
      <text id="hic" class="hic" x="1010" y="110">hic!</text>`,
    play(at) {
      const el = id => document.getElementById(id), sc = el('ending');
      el('bush')?.classList.add('show');
      beastSays('Dance with the satyrs!');
      at(400, () => sc.classList.add('in'));
      if (!hearing()) { panTune(.6); [1.6, 2.9, 4.2].forEach(hic); }
      at(1600, () => sc.classList.add('hic'));
      at(3600, () => { sc.classList.add('spot'); el('bush')?.classList.add('scared'); beastSays('The satyrs spotted Theseus!'); });
      at(4800, () => { el('bush')?.classList.add('eaten'); sc.classList.add('grab'); beastSays('Up he goes!'); });
      at(6600, () => { sc.classList.add('away'); beastSays('Off he goes to their party!'); if (!hearing()) hooves(0, 10); });
      at(8800, () => { beastSays('Hooray!'); balloons(); });
    },
    panel: () => hpanel('60 -60 920 460', `${PLACE.vineyard()}${wholeBeast(230, EGROUND, 330)}${satyr(520, 1.45, { cup: true })}${satyr(680, 1.4, { armUp: true })}${satyr(840, 1.45, { cup: true })}`),
  },
  centaurs: {
    vb: '0 -76 1000 492', ms: 10400, theseus: true, ownBeast: true,
    scene: () => `${PLACE.pelion()}${theseusTag}<g class="own-beast">${wholeBeast(200, EGROUND, 330)}</g><g class="troupe">${centaur(655, 1.18, { cup: true, cls: 's1' })}${centaur(880, 1.2, { armUp: true, coat: '#7a5232', hair: '#2a1a10', cls: 's2' })}${etag(800, 409, 'Centaurs')}
      <g class="carried"><g transform="rotate(-80 770 16)">${nest(theseusSvg(), 674, -122, 276)}</g></g></g>`,
    play(at) {
      const el = id => document.getElementById(id), sc = el('ending');
      el('bush')?.classList.add('show');
      beastSays('A party with the centaurs!');
      at(400, () => sc.classList.add('in'));
      if (!hearing()) { hooves(.4, 6); panTune(1.4); }
      at(3400, () => { sc.classList.add('spot'); el('bush')?.classList.add('scared'); beastSays('The centaurs see Theseus!'); });
      at(4600, () => { el('bush')?.classList.add('eaten'); sc.classList.add('grab'); beastSays('Up he goes!'); });
      at(6400, () => { sc.classList.add('away'); beastSays('They gallop off with him!'); if (!hearing()) hooves(0, 12); });
      at(8600, () => { beastSays('Party time!'); balloons(); });
    },
    panel: () => hpanel('60 -60 920 460', `${PLACE.pelion()}${wholeBeast(220, EGROUND, 330)}${centaur(480, 1.18, { cup: true })}${centaur(730, 1.2, { armUp: true, coat: '#7a5232', hair: '#2a1a10' })}`),
  },
  icarus: {
    vb: '0 -76 1000 492', ms: 12000, theseus: true, hideBeast: true,
    scene: () => `${PLACE.cretansea()}<g class="sun-big">${Array.from({ length: 14 }, (_, k) => `<path transform="rotate(${k * 25.7} 610 -20)" d="M610 -82 L604 -102 H616 Z" fill="#f7c93a"/>`).join('')}<circle cx="610" cy="-20" r="48" fill="#f7d14a" stroke="#e0a82a" stroke-width="5"/></g>
      <path d="M700 470 C716 388 770 356 830 350 H960 C1040 356 1100 400 1120 470 Z" fill="#a99a80" stroke="${BEAST_INK}" stroke-width="3"/><path d="M748 400 l26 -14 l14 20 M1000 384 l20 22 l30 2 M850 372 l24 16" fill="none" stroke="#7a6c56" stroke-width="3"/>
      <g transform="translate(-15.5 -19.6) scale(1.05)">${towerSvg(870)}</g>${etag(898, 409, 'The tower')}
      ${flier('fly-beast', flyingBeast(), 1.5)}
      ${flier('fly-daedalus', smallPerson({ robe: '#cfe6f5', hair: '#e6e6e6', beard: true }) + etag(0, 136, 'Daedalus'), 1.35)}
      ${flier('fly-icarus', smallPerson({ robe: '#f3d98a', hair: '#a8662a' }) + etag(0, 136, 'Icarus') + `<g class="wax">${[-90, -60, 60, 90].map((wx, k) => `<path d="M${wx} 0 C${wx - 5} 8 ${wx - 5} 14 ${wx} 16 C${wx + 5} 14 ${wx + 5} 8 ${wx} 0 Z" fill="#f6e7a8" stroke="${BEAST_INK}" stroke-width="1.5" style="animation-delay:${k * .2}s"/>`).join('')}</g>`, 1.35)}
      <g id="feathers">${Array.from({ length: 8 }, (_, k) => `<path class="feather" style="--fx:${(k % 4) * 30 - 45}px;animation-delay:${(k * .12).toFixed(2)}s" d="M0 0 C6 -10 14 -10 16 0 C10 4 4 4 0 0 Z" fill="#fbf8f0" stroke="${BEAST_INK}" stroke-width="1.5" transform="translate(650 70)"/>`).join('')}</g>
      <g id="icarus-splash" class="splash-up"><ellipse cx="690" cy="364" rx="40" ry="10" fill="#fff"/><path d="M664 360 l-10 -36 M690 356 l0 -46 M716 360 l10 -36" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g>`,
    play(at) {
      const sc = document.getElementById('ending');
      beastSays('Fly out of the tower!');
      at(300, () => sc.classList.add('in'));
      if (!hearing()) [.4, 1, 1.6, 2.2].forEach(t => whoosh(t));
      at(2600, () => { sc.classList.add('high'); beastSays('Icarus! Not so close to the sun!'); });
      at(4400, () => { sc.classList.add('melt'); beastSays('Oh no! The wax on his wings is melting!'); });
      at(6400, () => { sc.classList.add('fall'); beastSays('Down he goes!'); if (!hearing()) fallWhistle(0); });
      at(8200, () => { sc.classList.add('splash'); if (!hearing()) splash(0); beastSays('Splash!'); });
      at(9600, () => { beastSays('We flew out of the labyrinth!'); });
    },
    panel: () => hpanel('60 -60 880 460', `${PLACE.cretansea()}<g transform="translate(330 160) scale(1.3)">${flier('', flyingBeast(), 1.5)}</g><g transform="translate(690 190) scale(1.25)">${flier('', smallPerson({ robe: '#cfe6f5', hair: '#e6e6e6', beard: true }), 1.35)}</g>`),
  },
  pan: {
    vb: '0 -76 1000 492', ms: 9200, theseus: true, standard: true, ownBeast: true,
    // Pan stands as tall as the Note Beast; Theseus lays his sword down on the grass before he dances
    scene: () => `${PLACE.arcadia()}${theseusTag}<g class="own-beast">${wholeBeast(200, EGROUND, 330)}</g>${etag(900, 409, 'Pan')}${panSvg(900, 1.22)}${musicNotes(790, 90)}
      <g class="laid-sword" transform="translate(770 392)" stroke="${BEAST_INK}" stroke-width="2.5" stroke-linejoin="round"><path d="M0 0 L96 -4 L104 0 L96 4 Z" fill="#d9dde2"/><rect x="-8" y="-10" width="8" height="20" rx="2" fill="#c9a14a"/><rect x="-30" y="-4" width="22" height="8" rx="3" fill="#8a5a2b"/></g>
      <g class="dancer unarmed">${nest(theseusSvg(), 566, 92, 300)}</g>`,
    play(at) {
      const el = id => document.getElementById(id), sc = el('ending');
      el('bush')?.classList.add('show');
      beastSays('Pan plays his pipes!');
      at(300, () => sc.classList.add('in'));
      if (!hearing()) { panTune(.5); panTune(4.8); }
      at(3400, () => { el('bush')?.classList.add('scared'); beastSays('Who is in that bush?'); });
      at(4600, () => { el('bush')?.classList.add('gone'); sc.classList.add('dance'); beastSays('Theseus is dancing too!'); });
      at(7000, () => { beastSays('Everybody dance!'); balloons(); });
    },
    panel: () => hpanel('60 -60 880 460', `${PLACE.arcadia()}${wholeBeast(300, EGROUND, 330)}${panSvg(680, 1.22)}`),
  },
  amalthea: {
    vb: '0 -76 1000 492', ms: 9400, theseus: true, standard: true, ownBeast: true,
    scene: () => `${PLACE.ida()}<g class="own-beast">${wholeBeast(200, EGROUND, 330)}</g>${etag(800, 66, 'Amalthea the goat')}${amaltheaSvg(800, 1.3)}${cornucopiaFood()}<text id="pop" class="hic" x="660" y="150">POP!</text>`,
    play(at) {
      const sc = document.getElementById('ending');
      beastSays('A party with Amalthea!');
      at(300, () => sc.classList.add('in'));
      at(2600, () => { sc.classList.add('pop'); if (!hearing()) pop(0); beastSays('Her horn popped off!'); });
      at(3400, () => { sc.classList.add('pour'); beastSays('The horn of plenty!'); });
      at(6600, () => { beastSays('Grapes! Bread! Figs! Cheese! Yum!'); balloons(); });
    },
    panel: () => hpanel('80 -60 920 460', `${PLACE.ida()}${wholeBeast(300, EGROUND, 330)}${amaltheaSvg(760, 1.3)}`),
  },
  /* --- five more (Katie, 2026-12-03): happy ones, with no mishaps, so both modes use them --- */
  dryads: {
    vb: '0 -76 1000 492', ms: 10400, theseus: true, standard: true, ownBeast: true,
    scene: () => `${PLACE.oakwood()}<g class="own-beast">${wholeBeast(200, EGROUND, 330)}</g>${partyOak(560, 1.5, '#4f8a3a')}${partyOak(760, 1.65, '#5f9a3f')}${partyOak(940, 1.45, '#3f7a3a')}
      ${dryad(600, 1.42, ['#3f7a35', '#5fa04a', '#93c56a', '#f7a0c0'], 'd1')}${dryad(760, 1.5, ['#a8562a', '#d9822f', '#f0b04a', '#fff'], 'd2')}${dryad(916, 1.42, ['#2f6a5a', '#4f9a7a', '#8fc9a0', '#c9a0f0'], 'd3')}${musicNotes(470, 110)}${etag(760, 409, 'Dryads, the spirits of the trees')}
      <g class="leaf-rain">${Array.from({ length: 22 }, (_, k) => `<g style="animation-delay:${(k * .23).toFixed(2)}s" transform="translate(${-160 + (k * 173) % 1320} -96)">${k % 3 ? `<g stroke="${BEAST_INK}" transform="rotate(${k * 47})">${leafAt(0, 0, 0, ['#5fa04a', '#f0b04a', '#d9822f'][k % 3], .7)}</g>` : `<g stroke="${BEAST_INK}">${blossom(0, 0, '#f7a0c0', 4)}</g>`}</g>`).join('')}</g>`,
    play(at) {
      const sc = document.getElementById('ending');
      beastSays('What a lovely forest!');
      at(200, () => sc.classList.add('in'));
      at(2400, () => { sc.classList.add('out'); beastSays('The trees are waking up!'); if (!hearing()) panTune(.3); });
      at(4800, () => { sc.classList.add('dance'); beastSays('Dance with the Dryads!'); if (!hearing()) panTune(.2); });
      at(7800, () => { beastSays('Hooray for the Dryads!'); });
    },
    panel: () => hpanel('60 -60 920 460', `${PLACE.oakwood()}${wholeBeast(250, EGROUND, 330)}${dryad(520, 1.42, ['#3f7a35', '#5fa04a', '#93c56a', '#f7a0c0'], '')}${dryad(690, 1.5, ['#a8562a', '#d9822f', '#f0b04a', '#fff'], '')}${dryad(860, 1.42, ['#2f6a5a', '#4f9a7a', '#8fc9a0', '#c9a0f0'], '')}`),
  },
  griffin: {
    vb: '0 -76 1000 492', ms: 10600, theseus: true, standard: true, ownBeast: true,
    scene: () => `${PLACE.goldpeaks()}<g class="own-beast">${wholeBeast(200, EGROUND, 290)}</g><g class="gr-fly"><g class="gr-alone">${griffinSvg(640, EGROUND, 1.42)}</g><g class="gr-ridden">${griffinSvg(640, EGROUND, 1.42, riderBeast(-4, -146, .98))}</g>${etag(560, 409, 'A griffin')}</g>`,
    play(at) {
      const sc = document.getElementById('ending');
      beastSays('Listen! Giant wings!');
      at(700, () => { sc.classList.add('in'); if (!hearing()) [0, .6, 1.2].forEach(t => whoosh(t)); });
      at(2800, () => beastSays('A griffin! Half eagle, half lion!'));
      at(5000, () => { sc.classList.add('mount'); beastSays('Can I have a ride?'); });
      at(6700, () => { sc.classList.add('away'); beastSays('Up, up and away!'); if (!hearing()) [0, .5, 1, 1.5, 2].forEach(t => whoosh(t)); });
    },
    panel: () => hpanel('200 -70 880 470', `${PLACE.goldpeaks()}${griffinSvg(660, EGROUND, 1.42, riderBeast(-4, -146, .98))}`),
  },
  hector: {
    vb: '0 -76 1000 492', ms: 10400, theseus: true, standard: true, ownBeast: true,
    scene: () => { const team = `${warHorse(800, EGROUND - 12, .98, '#8a5a3b', '#3b2416', 'far')}${warHorse(770, EGROUND, 1.02, '#f3ecdd', '#c9bda4')}<path d="M528 250 C600 240 700 214 890 190" fill="none" stroke="${BEAST_INK}" stroke-width="3.5"/>`;
      return `${PLACE.troy()}<g class="own-beast">${wholeBeast(120, EGROUND, 250)}</g><g class="ch-ride"><g transform="translate(-150 -78.4) scale(1.2)">${team}<g class="ch-alone">${chariotSvg(470, EGROUND, hectorSvg(10, -46, .98))}</g><g class="ch-ridden">${chariotSvg(470, EGROUND, `${hectorSvg(-52, -46, 1)}<g transform="translate(24 -46) scale(1.04) translate(-328 -252)">${walkerSvg('', { pose: 'reach' })}</g>`)}</g>${trojanShield(400, 318)}<g class="dust">${[300, 340, 380, 560].map((a, k) => `<circle cx="${a}" cy="${EGROUND - 6 - k * 3}" r="${16 + k * 3}" fill="#e3d5b4"/>`).join('')}</g></g>${etag(480, 409, 'Hector, prince of Troy')}</g>`; },
    play(at) {
      const sc = document.getElementById('ending');
      beastSays('I hear hoofbeats!');
      at(700, () => { sc.classList.add('in'); if (!hearing()) hooves(0, 14); });
      at(3000, () => beastSays('It’s Hector, with his flashing helmet!'));
      at(5000, () => { sc.classList.add('mount'); beastSays('“Hop on, Note Beast!”'); });
      at(6800, () => { sc.classList.add('away'); beastSays('Giddy-up!'); if (!hearing()) hooves(0, 18); });
    },
    panel: () => hpanel('310 20 680 380', `${PLACE.troy()}${warHorse(800, EGROUND - 12, .98, '#8a5a3b', '#3b2416')}${warHorse(770, EGROUND, 1.02, '#f3ecdd', '#c9bda4')}${chariotSvg(470, EGROUND, `${hectorSvg(-52, -46, 1)}<g transform="translate(24 -46) scale(1.04) translate(-328 -252)">${walkerSvg('', { pose: 'reach' })}</g>`)}${trojanShield(400, 318)}`),
  },
  iris: {
    vb: '0 -76 1000 492', ms: 10200, theseus: true, standard: true, ownBeast: true,
    scene: () => `${PLACE.skyshore()}<g class="rainbow">${IRIS_COLORS.map((c, k) => `<path pathLength="1" d="M${-120 + k * 34} 420 C${-60 + k * 34} ${-140 + k * 40} ${1060 - k * 34} ${-140 + k * 40} ${1120 - k * 34} 420" fill="none" stroke="${c}" stroke-width="36" style="transition-delay:${k * .12}s"/>`).join('')}</g><g class="color-wash"><defs><linearGradient id="iris-wash" x1="0" x2="1" y1="0" y2="0">${IRIS_COLORS.map((c, k) => `<stop offset="${.18 + k * .107}" stop-color="${c}"/>`).join('')}</linearGradient></defs><rect x="-900" y="-400" width="2800" height="1000" fill="url(#iris-wash)"/></g>
      <g class="iris-fly">${irisSvg(612, EGROUND, 1.56)}${etag(660, 409, 'Iris, goddess of the rainbow')}</g><g class="own-beast">${wholeBeast(380, EGROUND, 330)}</g>
      <g class="five"><path transform="translate(506 84) scale(1.1)" d="M0 -62 L14 -30 L48 -44 L34 -12 L70 0 L34 14 L46 46 L14 32 L0 64 L-14 32 L-46 46 L-34 14 L-70 0 L-34 -12 L-48 -44 L-14 -30 Z" fill="#fff6b0" stroke="#e0404a" stroke-width="5" stroke-linejoin="round"/><text x="506" y="80" text-anchor="middle" class="hf">HIGH</text><text x="506" y="102" text-anchor="middle" class="hf">FIVE!</text></g>`,
    play(at) {
      const sc = document.getElementById('ending');
      beastSays('Look at the sky!');
      at(500, () => { sc.classList.add('in'); if (!hearing()) [72, 74, 76, 77, 79, 81, 83, 84].forEach((m, k) => eTone(440 * 2 ** ((m - 69) / 12), k * .16, .3, .12, 'sine')); });
      at(3000, () => { sc.classList.add('come'); beastSays('It’s Iris, the rainbow!'); });
      at(5600, () => { sc.classList.add('slap'); beastSays('High five!'); if (!hearing()) pop(.1); });
      at(7800, () => { beastSays('Thank you, Iris!'); confetti(); });
    },
    panel: () => hpanel('110 -60 780 460', `${PLACE.skyshore()}${IRIS_COLORS.map((c, k) => `<path d="M${140 + k * 18} 400 C${170 + k * 18} ${-80 + k * 24} ${830 - k * 18} ${-80 + k * 24} ${860 - k * 18} 400" fill="none" stroke="${c}" stroke-width="20"/>`).join('')}${irisSvg(610, EGROUND, 1.56)}${wholeBeast(380, EGROUND, 330)}`),
  },
  amazons: {
    vb: '0 -76 1000 492', ms: 10600, theseus: true, standard: true, ownBeast: true,
    scene: () => `${PLACE.steppe()}<g class="am-side left">${amazon(150, 1.3, { cls: 'a1', colors: ['#8a3a6a', '#f3c94a', '#f3ecd9', '#2f5f9a'], bow: true })}</g><g class="am-side right">${amazon(852, 1.3, { cls: 'a2', colors: ['#2f5f9a', '#f3b04a', '#f3ecd9', '#b8322a'], hair: '#8a4a1a' })}</g>
      <g class="am-lift"><g class="own-beast">${wholeBeast(500, EGROUND, 262)}</g><g class="am-shield" stroke="${BEAST_INK}" stroke-width="3.5"><path d="M392 388 C420 412 580 412 608 388 Z" fill="#b8322a"/><ellipse cx="500" cy="388" rx="110" ry="9" fill="#d9b44a"/></g></g>
      <g class="am-mid left">${amazon(398, 1.3, { cls: 'a3', colors: ['#2f7a6a', '#f3c94a', '#f3ecd9', '#b8322a'], arms: ['M-18 -126 L-40 -108 L-44 -82', 'M18 -126 L44 -112 L52 -132'], hold: [null, null] })}</g><g class="am-mid right">${amazon(602, 1.3, { cls: 'a4', colors: ['#b8502a', '#f7e0a0', '#f3ecd9', '#2f7a6a'], skin: '#b87a52', hair: '#1d1712', arms: ['M-18 -126 L-44 -112 L-52 -132', 'M18 -126 L40 -108 L44 -82'], hold: [null, null] })}</g>${etag(500, 409, 'The Amazons')}
      <g class="hurrah"><text x="270" y="40" text-anchor="middle">HURRAH!</text><text x="985" y="84" text-anchor="middle">HURRAH!</text></g>`,
    play(at) {
      const sc = document.getElementById('ending');
      beastSays('Who’s coming?');
      at(600, () => { sc.classList.add('in'); if (!hearing()) hooves(0, 10); });
      at(2600, () => beastSays('The Amazons! The bravest warriors!'));
      at(4800, () => { sc.classList.add('lift'); beastSays('Up on their shoulders!'); });
      at(6600, () => { sc.classList.add('cheer'); beastSays('“Hurrah for Note Beast!”'); confetti(); if (!hearing()) [60, 64, 67, 72].forEach((m, k) => tone(m, k * .14, 1.2, .5)); });
    },
    panel: () => hpanel('100 -70 800 470', `${PLACE.steppe()}${wholeBeast(500, 220, 262)}<g stroke="${BEAST_INK}" stroke-width="3.5"><path d="M392 216 C420 240 580 240 608 216 Z" fill="#b8322a"/><ellipse cx="500" cy="216" rx="110" ry="9" fill="#d9b44a"/></g>${amazon(398, 1.3, { colors: ['#2f7a6a', '#f3c94a', '#f3ecd9', '#b8322a'], arms: ['M-18 -126 L-40 -108 L-44 -82', 'M18 -126 L44 -112 L52 -132'], hold: [null, null] })}${amazon(602, 1.3, { colors: ['#b8502a', '#f7e0a0', '#f3ecd9', '#2f7a6a'], skin: '#b87a52', hair: '#1d1712', arms: ['M-18 -126 L-44 -112 L-52 -132', 'M18 -126 L40 -108 L44 -82'], hold: [null, null] })}`),
  },
};
// Which endings this mode uses, and the next one: never one already used until all have been (state.endingBag).
function pickEnding() {
  const mode = state.loseEnding === 'theseus' ? 'theseus' : 'standard';
  const all = Object.keys(ENDINGS).filter(k => ENDINGS[k][mode]);
  let bag = (state.endingBag?.[mode] || []).filter(k => all.includes(k));
  // endings added since last time join the ones still to come
  const met = state.endingsMet || ['laurel', 'hydra', 'satyrs', 'centaurs', 'icarus', 'pan', 'amalthea'];
  if (state.lastEnding) bag = [...new Set([...bag, ...all.filter(k => !met.includes(k))])];
  state.endingsMet = Object.keys(ENDINGS);
  if (!bag.length) bag = all.filter(k => k !== state.lastEnding || all.length === 1);
  const pick1 = bag[Math.floor(Math.random() * bag.length)];
  state.endingBag = { ...(state.endingBag || {}), [mode]: bag.filter(k => k !== pick1) };
  state.lastEnding = pick1;
  save();
  return pick1;
}
// Start the chosen ending: its picture goes over the stage and its timeline runs while he celebrates.
function playEnding(key) {
  const e = ENDINGS[key], box = document.getElementById('ending');
  if (box) { box.className = `ending ending-${key}`; box.innerHTML = e.scene ? `<svg viewBox="${e.vb || '0 0 1000 400'}" preserveAspectRatio="xMidYMax meet">${e.scene()}</svg>` : ''; }
  // ownBeast: he's drawn in the picture, so he can move with the others, and the usual one steps out of the way
  if (e.hideBeast || e.ownBeast) document.getElementById('runner')?.classList.add('gone');
  // The steps run in order, and a step never comes until the line before it has had time to be read (sayLeft, challenge.js);
  // every wait pushes the rest of the ending, and its end, back by the same amount.
  const g = game, live = () => game === g && game.phase === 'celebrate', evs = [];
  e.play?.((ms, fn) => evs.push([ms, fn]));
  evs.sort((a, b) => a[0] - b[0]);
  g.endExtra = 0;
  let k = 0, prev = 0;
  const next = () => {
    if (!live() || k >= evs.length) return;
    const [t, fn] = evs[k++], gap = t - prev; prev = t;
    setTimeout(() => {
      if (!live()) return;
      const wait = Math.max(0, sayLeft());
      setTimeout(() => {
        if (!live()) return;
        g.endExtra += wait; fn();
        if (k >= evs.length) g.endExtra += Math.max(0, sayLeft() - ((e.ms || PHASE_MS.celebrate) - t));
        next();
      }, wait);
    }, gap);
  };
  next();
}
