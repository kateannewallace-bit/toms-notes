/* Five more winning endings from Greek history (Katie, 2026-12-08; Tom loved Solon and Pythagoras): Thales and the eclipse that
   stopped a battle, Eratosthenes measuring the Earth, Demosthenes and his pebbles, Hippocrates under the plane tree on Kos, and
   Herodotus reading his Histories at Olympia. They join the same bag as endings2.js, in both ending modes.
   Big sky moments wherever they fit (Tom loves Iris's rainbow and Medusa's twilight): an eclipse with stars, a sky that opens into
   space, a sunset over the sea, sunbeams through the leaves, a burst of golden light. Whole bodies, true sizes, everyone named. */

const sunAt = (x, y, r, cls = '') => `<g class="${cls}" stroke="${BEAST_INK}" stroke-width="3"><circle cx="${x}" cy="${y}" r="${r * 1.35}" fill="#fff6c4" stroke="none" opacity=".7"/>${Array.from({ length: 12 }, (_, k) => { const a = k * Math.PI / 6; return `<path d="M${x + Math.cos(a) * r * 1.2} ${y + Math.sin(a) * r * 1.2} L${x + Math.cos(a) * r * 1.6} ${y + Math.sin(a) * r * 1.6}" stroke="#f3b62a" stroke-width="6" stroke-linecap="round"/>`; }).join('')}<circle cx="${x}" cy="${y}" r="${r}" fill="#f7d14a" stroke="#e0a82a"/></g>`;
const starAt = (a, b, k = 1, c = '#fff6c4') => `<path transform="translate(${a} ${b}) scale(${k})" d="M0 -8 L2 -2 L8 -2 L3 2 L5 8 L0 4 L-5 8 L-3 2 L-8 -2 L-2 -2 Z" fill="${c}" stroke="none"/>`;
// a starry night that fills the whole sky, with the Great Bear drawn in (the seven stars sailors steered by)
const starSky = (cls, bear = [[120, -40], [170, -30], [215, -36], [255, -22], [270, 22], [330, 30], [340, -12]], bearTag = [230, 56]) => `<g class="${cls}"><defs><linearGradient id="${cls}-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1440"/><stop offset=".8" stop-color="#1f2f6a"/><stop offset="1" stop-color="#3a3a6a" stop-opacity="0"/></linearGradient></defs><rect x="-900" y="-1400" width="2800" height="1700" fill="url(#${cls}-g)"/>${Array.from({ length: 70 }, (_, k) => starAt(-200 + (k * 191) % 1400, -70 + (k * 67) % 250, .35 + (k % 4) * .18)).join('')}<path d="M${bear.map(p => p.join(' ')).join(' L')} L${bear[3].join(' ')}" fill="none" stroke="#b8cdf5" stroke-width="2.5" stroke-dasharray="6 6"/>${bear.map(([a, b]) => starAt(a, b, 1.3, '#fffbe0')).join('')}<text x="${bearTag[0]}" y="${bearTag[1]}" text-anchor="middle" class="sky-tag">The Great Bear</text></g>`;
const scrollHeld = (w = 40, pic = '') => `<path d="M-${w} -18 H${w} V18 H-${w} Z" fill="#f6e6bc"/><path d="M-${w + 6} -22 V22 M${w + 6} -22 V22" stroke-width="9"/><path d="M-${w + 6} -22 V22 M${w + 6} -22 V22" stroke="#c9a06a" stroke-width="5"/>${pic}`;
const pebbles = '<ellipse cx="-6" cy="0" rx="6" ry="4.5" fill="#b8b4ac"/><ellipse cx="5" cy="-3" rx="5" ry="4" fill="#d9d5cc"/><ellipse cx="3" cy="5" rx="5" ry="3.5" fill="#9a968e"/>';
// a speech balloon: its tail points down to (tx, ty)
const balloon = (x, y, w, text, tx, ty, cls = '') => `<g class="${cls}" stroke="${BEAST_INK}" stroke-width="3" stroke-linejoin="round"><path d="M${x - w / 2} ${y - 28} H${x + w / 2} V${y + 20} H${(x + tx) / 2 + 14} L${tx} ${ty} L${(x + tx) / 2 - 8} ${y + 20} H${x - w / 2} Z" fill="#fff"/><text x="${x}" y="${y + 6}" text-anchor="middle" class="balloon-t" stroke="none">${text}</text></g>`;

/* ---------- Thales and the eclipse (585 BC): the Lydians and the Medes stop fighting ---------- */
const lydian = (x, drop, k) => hoplite(x, HG, 1.36, { tunic: ['#b8322a', '#d9702a', '#b8322a'][k], crest: '#f3c94a', hair: ['#3b2a1d', '#5b2a14', '#1d1712'][k], sign: 'red',
  arms: drop ? ['M-18 -126 L-42 -154 L-40 -196', 'M18 -126 L42 -154 L40 -196'] : undefined, hold: drop ? [null, null] : undefined });
const gerron = '<path d="M-22 -36 H22 V40 H-22 Z" fill="#c9a86a"/><path d="M-22 -36 H22 V40 H-22 Z M-14 -36 V40 M-6 -36 V40 M2 -36 V40 M10 -36 V40 M18 -36 V40" fill="none" stroke="#8a6a3a" stroke-width="2"/><path d="M-22 -14 H22 M-22 14 H22" stroke="#7a4a26" stroke-width="3"/>';
const mede = (x, drop, k) => persian(x, HG, 1.36, { coat: ['#3f7fbf', '#8a3a9a', '#2f8f6a'][k], trousers: ['#f3c94a', '#b8322a', '#5a3a9a'][k], cap: ['#f3e2b4', '#e0d0a8', '#f3e2b4'][k], mood: drop ? 'shout' : '',
  arms: drop ? ['M-18 -126 L-42 -154 L-40 -196', 'M18 -126 L42 -154 L40 -196'] : ['M-18 -126 L-38 -108 L-32 -88', 'M18 -126 L36 -146 L40 -178'], hold: drop ? null : [gerron, spearUp] });
const lyingSpear = (x, q = 0) => eg(x, HG - 4, 1, `<g transform="rotate(${q})"><path d="M-90 0 H80" stroke-width="7"/><path d="M-90 0 H80" stroke="#a87b4a" stroke-width="3.5"/><path d="M78 -6 L104 0 L78 6 Z" fill="#dfe4ea"/></g>`);
const thales = (point, x = 140) => elder(x, HG, 1.46, { robe: '#fbf5e6', cloak: '#5a8a3a', hair: '#e6e2d8', beard: '#e6e2d8', long: 8, bald: true,
  arms: point ? ['M-18 -128 L-36 -104 L-28 -82', 'M18 -128 L44 -156 L66 -194'] : ['M-18 -128 L-40 -112 L-50 -96', 'M18 -128 L40 -112 L50 -96'],
  hold: point ? [`<g transform="translate(10 6)">${scrollHeld(22, '<circle cx="-6" cy="0" r="9" fill="#f7d14a"/><circle cx="3" cy="-1" r="9" fill="#3a3a4a"/>')}</g>`, null] : [`<g transform="translate(46 4)">${scrollHeld(30, '<circle cx="-8" cy="0" r="10" fill="#f7d14a"/><circle cx="3" cy="-1" r="10" fill="#3a3a4a"/>')}</g>`, null] });

/* ---------- Eratosthenes measures the Earth ---------- */
const ER = { stick: 560, top: 150, foot: 330, shadow: 70 };
const eratosthenes = (cheer) => elder(870, HG, 1.46, { robe: '#fbf5e6', cloak: '#2f5f9a', hair: '#cfc8ba', beard: '#cfc8ba', long: 6,
  arms: cheer ? ['M-18 -128 L-42 -156 L-40 -198', 'M18 -128 L42 -156 L40 -198'] : ['M-18 -128 L-46 -140 L-72 -150', 'M18 -128 L38 -104 L32 -82'],
  hold: cheer ? null : [null, '<g transform="translate(6 10) rotate(80)"><path d="M-26 0 H26" stroke-width="7"/><path d="M-26 0 H26" stroke="#e0c070" stroke-width="3"/></g>'] });
// a well cut in half, so you can see down it: at noon in Syene the sun shines on the water at the very bottom
const syeneWell = `<g transform="translate(-110 -20)" stroke="${BEAST_INK}" stroke-width="3" stroke-linejoin="round"><circle cx="820" cy="40" r="104" fill="#fdf1d0"/><path d="M736 100 C760 110 880 110 904 100 L904 120 C870 136 770 136 736 120 Z" fill="#e8d4a0" stroke="none"/><path d="M790 26 V128 H850 V26" fill="#5b4a3a"/><path d="M796 32 V122 H844 V32 Z" fill="#3a2e26"/><path d="M796 110 H844 V122 H796 Z" fill="#4f8fc4"/><circle cx="820" cy="112" r="6" fill="#fff6c4" stroke="none"/><path d="M776 26 H864 V14 H776 Z" fill="#c9b48a"/>${Array.from({ length: 4 }, (_, k) => `<path d="M790 ${44 + k * 22} h-8 M850 ${44 + k * 22} h8" stroke-width="2"/>`).join('')}${sunAt(820, -36, 16)}<path d="M820 -14 V104" stroke="#e0a82a" stroke-width="4" stroke-dasharray="8 6"/>${palm(752, 100, 70, .8)}<circle cx="820" cy="40" r="104" fill="none" stroke-width="5"/><text x="820" y="168" text-anchor="middle" class="sky-tag dark-t">A well in Syene, at noon</text></g>`;
// the whole Earth out in space, with the two cities and the sunlight coming in side by side
const earthGlobe = `<g stroke="${BEAST_INK}" stroke-width="3" stroke-linejoin="round"><circle cx="500" cy="150" r="150" fill="#3f86c8"/><path d="M380 70 C420 40 470 50 500 64 C530 58 560 70 556 96 C590 98 620 118 610 140 C640 170 630 220 600 250 C580 280 540 290 520 272 C500 250 520 220 504 196 C470 190 440 170 430 150 C400 140 370 110 380 70 Z" fill="#8fbf5a"/><path d="M430 150 C470 156 500 140 540 150 C560 160 520 176 500 172" fill="#4f86c8" stroke-width="2"/><path d="M504 196 C530 210 560 200 590 214 C600 236 580 260 560 262" fill="#e0c47a" stroke-width="2"/><path d="M362 220 C400 250 440 290 500 300 C420 296 370 260 362 220 Z" fill="#fff" stroke-width="2"/>
  <circle cx="512" cy="146" r="7" fill="#b8322a"/><circle cx="532" cy="198" r="7" fill="#b8322a"/><path d="M512 146 L500 150 L532 198" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 5"/>${[146, 198].map(y => `<path d="M${y === 146 ? 512 : 532} ${y} L${y === 146 ? 680 : 700} ${y === 146 ? 40 : 92}" stroke="#ffe98a" stroke-width="5"/>`).join('')}
  <text x="300" y="130" text-anchor="end" class="sky-tag">Alexandria</text><path d="M306 126 H500" stroke="#fff" stroke-width="2" stroke-dasharray="4 5"/><text x="330" y="250" text-anchor="end" class="sky-tag">Syene</text><path d="M336 246 L524 202" stroke="#fff" stroke-width="2" stroke-dasharray="4 5"/>${sunAt(800, -40, 40)}</g>`;

/* ---------- Demosthenes and the pebbles ---------- */
// Redrawn 2026-12-20 (Katie: "improve its detail and replace the old") from his portrait statue by Polyeuktos (280 BC; Roman copies
// in the Ny Carlsberg Glyptotek, Copenhagen, and the Vatican): a himation of plain wool worn with no tunic under it, so his right
// shoulder and chest are bare; a short full beard, a high receding hairline and a furrowed brow. He also comes into Beastly Rhythms
// to say the counts (beastly.js).
function demosthenesFig(x, y, s, o = {}) {
  const skin = '#e2a98a', hair = '#5b3418', wool = '#e8dcc2', shade = '#cbbd9c', border = '#3f6fa8', ink = BEAST_INK;
  const fold = (dd, op = .32) => `<path d="${dd}" fill="none" stroke="${ink}" stroke-opacity="${op}" stroke-width="2"/>`;
  const hairTop = `<path d="M-18 -162 C-22 -176 -17 -185 -10 -187 C-14 -179 -15 -170 -14 -161 Z M18 -162 C22 -176 17 -185 10 -187 C14 -179 15 -170 14 -161 Z" fill="${hair}"/>
    <path d="M-6 -188 C-2 -191 4 -191 7 -188" fill="none" stroke="${hair}" stroke-width="3"/>
    <path d="M-9 -181 q9 -3 18 0 M-7 -177 q7 -2 14 0" fill="none" stroke="#a8714a" stroke-width="1.4"/><path d="M-13 -171 l8 1.5 M13 -171 l-8 1.5" stroke="${hair}" stroke-width="2.6"/>`;
  return lady(x, y, s, { skin, cls: o.cls || '', arms: o.arms || ['M-18 -128 L-26 -98 L-24 -70', 'M18 -128 L26 -98 L24 -70'], hold: o.hold, armFill: skin,
    legs: `${elimb('M-10 -30 L-11 -5', 8, skin)}${elimb('M10 -30 L11 -5', 8, skin)}${sandals(-12, skin)}${sandals(12, skin)}`,
    gown: `<path d="M-20 -130 C-14 -126 -6 -124 2 -121 L20 -104 L22 -92 L28 -14 C12 -8 -12 -8 -28 -14 L-22 -92 Z" fill="${wool}"/>
      ${fold('M-14 -84 L-17 -16 M-4 -80 L-5 -12 M8 -84 L10 -12 M18 -88 L22 -16')}
      <path d="M-20 -130 C-8 -118 8 -104 22 -96" fill="none" stroke="${ink}" stroke-width="10" stroke-linecap="round"/><path d="M-20 -130 C-8 -118 8 -104 22 -96" fill="none" stroke="${shade}" stroke-width="6" stroke-linecap="round"/>
      <path d="M-22 -128 C-31 -100 -33 -70 -31 -38 L-20 -44 C-21 -72 -19 -100 -15 -122 Z" fill="${shade}"/>${fold('M-24 -110 C-27 -90 -27 -70 -26 -50')}
      <path d="M-28 -16 C-12 -10 12 -10 28 -16" fill="none" stroke="${border}" stroke-width="4"/><path d="M-31 -40 L-20 -45" stroke="${border}" stroke-width="3.5"/>`,
    hairFront: hFace({ hairTop, beard: hair, long: -4, mood: o.mood, skin }) });
}
const demosthenes = (mood, arms, hold) => demosthenesFig(620, HG, 1.46, { mood, arms, hold });
const bigWave = (cls) => `<g class="${cls}" stroke="${BEAST_INK}" stroke-width="3" stroke-linejoin="round"><path d="M600 300 C620 200 700 150 800 150 C900 150 960 190 980 230 C940 210 900 214 880 240 C920 236 940 260 930 300 Z" fill="#3f86bc"/><path d="M640 300 C660 230 720 190 800 186 C850 184 880 200 900 214" fill="none" stroke="#bfe0f4" stroke-width="6"/><path d="M800 150 C900 150 960 190 980 230 C960 222 944 222 930 230 C940 214 920 200 900 196" fill="#fff" stroke-width="2.5"/>${[[830, 140], [870, 132], [910, 144], [950, 166]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="7" fill="#fff" stroke-width="2"/>`).join('')}</g>`;
const athenianFan = (x, k, cheer) => (k % 2 ? dame : worker)(x, HG, 1.28, k % 2
  ? { gown: ['#f3c0c8', '#cfe6f5'][k >> 1], hair: ['#8a5a2b', '#1d1712'][k >> 1], trim: '#c9a14a', arms: cheer ? ['M-18 -128 L-42 -156 L-40 -196', 'M18 -128 L42 -156 L40 -196'] : ['M-18 -128 L-36 -104 L-28 -82', 'M18 -128 L36 -104 L28 -82'] }
  : { tunic: ['#f3d98a', '#d6ecc0'][k >> 1], hair: ['#3b2a1d', '#d9d5c8'][k >> 1], beard: ['#3b2a1d', '#d9d5c8'][k >> 1], arms: cheer ? ['M-18 -126 L-42 -154 L-40 -196', 'M18 -126 L42 -154 L40 -196'] : ['M-18 -126 L-36 -104 L-30 -84', 'M18 -126 L36 -104 L30 -84'] });

/* ---------- Hippocrates under the plane tree ---------- */
/* An old Oriental plane tree, like Hippocrates' tree on Kos (Katie, 2026-12-09: "more like a realistic plane tree"): a short, massive
   trunk with buttress roots that splits low into big pale limbs; camouflage bark peeling in jigsaw patches of olive, grey and cream,
   whiter higher up; a broad lumpy crown; deeply five-lobed leaves on long stalks; spiky seed balls hanging in strings like beads. */
const ptJig = (cx, cy, r, k) => { const pts = Array.from({ length: 7 }, (_, i) => { const a = i / 7 * Math.PI * 2 + k, d = r * (.65 + .35 * Math.abs(Math.sin(k * 3.7 + i * 2.3))); return `${(cx + Math.cos(a) * d * 1.25).toFixed(1)} ${(cy + Math.sin(a) * d * .8).toFixed(1)}`; }); return `M${pts.join(' L')} Z`; };
const ptLeaf = (x, y, r, s, fill) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0 V14" stroke-width="2.5" fill="none"/><path d="M0 0 C-4 1 -8 3 -18 7 L-13 0 L-27 -8 L-14 -11 L-20 -28 L-7 -18 L0 -36 L7 -18 L20 -28 L14 -11 L27 -8 L13 0 L18 7 C8 3 4 1 0 0 Z" fill="${fill}" stroke-width="2"/><path d="M0 0 V-28 M0 -2 L-16 -21 M0 -2 L16 -21 M0 -1 L-20 -5 M0 -1 L20 -5" stroke="#3e6e2a" stroke-width="1.3" fill="none"/></g>`;
const ptBalls = (x, y, n, sway) => { let out = `<path d="M${x} ${y} C${x + sway} ${y + 20} ${x + sway} ${y + 40} ${x + sway * .6} ${y + 26 + n * 16}" fill="none" stroke-width="1.8"/>`; for (let i = 0; i < n; i++) { const bx = x + sway * (.75 - i * .05), by = y + 30 + i * 16; out += `<circle cx="${bx.toFixed(1)}" cy="${by}" r="7" fill="#9a7440" stroke-width="2"/><circle cx="${bx.toFixed(1)}" cy="${by}" r="9" fill="none" stroke="#6a4a24" stroke-width="2" stroke-dasharray="1.5 2.6"/>`; } return out; };
// Shapes that join are drawn outline-first, then fill: every outline goes underneath, so only the outer edge of the joined shape shows
const ptUnion = (shapes, fill) => `<g stroke-width="7">${shapes.map(d => `<path d="${d}" fill="${BEAST_INK}"/>`).join('')}</g><g stroke="none">${shapes.map(d => `<path d="${d}" fill="${fill}"/>`).join('')}</g>`;
const ptClumpD = (cx, cy, rx, ry, n) => { let d = ''; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, p = [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; if (!i) { d = `M${p[0].toFixed(1)} ${p[1].toFixed(1)}`; continue; } const m = (i - .5) / n * Math.PI * 2; d += ` Q${(cx + Math.cos(m) * rx * 1.28).toFixed(1)} ${(cy + Math.sin(m) * ry * 1.28).toFixed(1)} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`; } return d + ' Z'; };
const planeTree = (x, y) => {
  const id = `ptbark${Math.round(x)}`;
  const body = 'M-110 0 C-80 -4 -62 -18 -58 -48 C-54 -90 -50 -122 -48 -150 C-84 -190 -132 -230 -178 -262 L-164 -278 C-122 -252 -74 -216 -34 -188 C-34 -232 -30 -292 -24 -350 L-4 -350 C-2 -292 4 -238 14 -198 C52 -232 110 -264 162 -294 L172 -278 C122 -246 72 -202 46 -160 C50 -122 54 -82 60 -48 C64 -18 84 -4 116 0 Z';
  const roots = ['M-110 0 C-90 -8 -78 -20 -70 -36 L-50 -4 Z', 'M116 0 C96 -8 82 -22 74 -38 L54 -4 Z'];
  const twigs = [['M-120 -226 L-196 -306', 9], ['M-150 -248 L-236 -262', 7], ['M-16 -290 L52 -362', 8], ['M-20 -320 L-76 -392', 7], ['M112 -264 L96 -350', 8], ['M140 -282 L236 -296', 7]];
  // camouflage bark: loose jigsaw patches, olive and grey low down, cream and white on the limbs
  const lower = [[-40, -20, 16], [10, -36, 18], [44, -14, 14], [-24, -70, 15], [26, -86, 17], [-8, -120, 14], [34, -136, 12], [-38, -150, 10], [-80, -8, 9], [80, -10, 9]],
    upper = [[-100, -214, 10], [-140, -246, 8], [-18, -220, 9], [-12, -280, 8], [84, -226, 10], [128, -262, 8]];
  const bark = lower.map(([a, b, r], k) => `<path d="${ptJig(a, b, r, k + 1)}" fill="${['#8e9663', '#b3aa86', '#f1ebd6', '#76805a', '#c9c0a0'][k % 5]}" stroke="none"/>`).join('')
    + upper.map(([a, b, r], k) => `<path d="${ptJig(a, b, r, k + 4)}" fill="${['#c9c0a0', '#a9ab85', '#f7f3e4'][k % 3]}" stroke="none"/>`).join('');
  const back = [[-150, -330, 110, 74, 9], [10, -392, 130, 72, 10], [170, -332, 112, 72, 9], [-40, -320, 100, 60, 8]].map(a => ptClumpD(...a));
  const front = [[-206, -290, 70, 44, 7], [-96, -360, 84, 52, 8], [62, -378, 88, 50, 8], [200, -298, 72, 44, 7], [120, -300, 60, 38, 6], [-30, -300, 58, 34, 6]].map(a => ptClumpD(...a));
  const leaves = [[-268, -300, -70], [-246, -250, -120], [-186, -236, 170], [-120, -404, -20], [-30, -452, 0], [70, -448, 15], [170, -404, 30], [262, -320, 75], [248, -262, 120], [176, -250, 190], [-60, -272, 160], [40, -268, 200]]
    .map(([a, b, r], k) => ptLeaf(a, b, r, 1, ['#8fc05a', '#5f9a3a', '#7ab04c'][k % 3])).join('');
  const seeds = ptBalls(-214, -254, 3, -6) + ptBalls(-128, -262, 2, 5) + ptBalls(-44, -262, 3, -4) + ptBalls(232, -270, 2, 6);
  const wood = `<g stroke-linecap="round">${twigs.map(([d, w]) => `<path d="${d}" stroke-width="${w + 6}"/>`).join('')}<path d="${[body, ...roots].join(' ')}" stroke-width="7" fill="${BEAST_INK}"/>${twigs.map(([d, w]) => `<path d="${d}" stroke="#ece6d2" stroke-width="${w}"/>`).join('')}</g>`
    + `<g stroke="none">${roots.map(d => `<path d="${d}" fill="#cfc4a0"/>`).join('')}<path d="${body}" fill="#ddd5b8"/></g><g clip-path="url(#${id})">${bark}</g>`;
  return eg(x, y, 1, `${ptUnion(back, '#4c8433')}<defs><clipPath id="${id}"><path d="${body}"/></clipPath></defs>${wood}${ptUnion(front, '#6aa443')}${leaves}${seeds}<path d="M-130 2 C-80 -6 80 -6 130 2" fill="none" stroke="#7a9a4a" stroke-width="5"/>`);
};
/* The Asklepion of Kos, as it was built: three terraces up the hill joined by one grand staircase, a long colonnade (stoa) on the
   lowest, a small temple and an altar on the middle one, the big temple at the top. Each building stands whole on its own terrace,
   nothing stacked on anything else (Katie, 2026-12-09: the old three overlapping temples looked "lazy and bad"). */
const askWall = (y, x0, x1) => `<path d="M${x0} ${y} H${x1} V${y + 14} H${x0} Z" fill="#e6d9b8"/><path d="M${x0} ${y + 7} H${x1}" stroke="#bfae84" stroke-width="1.5"/>${Array.from({ length: Math.floor((x1 - x0) / 22) }, (_, k) => `<path d="M${x0 + 11 + k * 22 + (k % 2) * 6} ${y} v7 M${x0 + 4 + k * 22} ${y + 7} v7" stroke="#bfae84" stroke-width="1.5"/>`).join('')}`;
const askStoa = (x0, x1, y) => { const n = Math.round((x1 - x0) / 15); return `<path d="M${x0} ${y} H${x1} V${y - 4} H${x0} Z" fill="#efe6d2"/>${Array.from({ length: n + 1 }, (_, k) => `<path d="M${(x0 + 4 + k * (x1 - x0 - 8) / n).toFixed(1)} ${y - 4} V${y - 28}" stroke-width="3.5"/>`).join('')}<path d="M${x0 - 3} ${y - 28} H${x1 + 3} V${y - 34} H${x0 - 3} Z" fill="#efe6d2"/><path d="M${x0 - 5} ${y - 34} L${x0 + 4} ${y - 40} H${x1 - 4} L${x1 + 5} ${y - 34} Z" fill="#d98a5a"/>`; };
const asklepion = () => `<path d="M596 210 C650 120 720 36 846 26 C966 22 1012 110 1064 210 Z" fill="#bcc79a" stroke="#97a070" stroke-width="3"/>
  <g stroke="${BEAST_INK}" stroke-width="2.5" stroke-linejoin="round">
    ${askWall(66, 780, 948)}${askWall(118, 724, 994)}${askWall(172, 672, 1010)}
    <path d="M847 66 H873 V210 H847 Z" fill="#f3ead2"/>${Array.from({ length: 24 }, (_, k) => `<path d="M847 ${72 + k * 6} H873" stroke="#bfae84" stroke-width="1.3"/>`).join('')}<path d="M847 66 V210 M873 66 V210" />
    ${templePic(860, 66, .7)}
    ${templePic(790, 118, .42)}<path d="M916 118 V100 H950 V118 Z M912 100 H954 V95 H912 Z" fill="#efe6d2"/><path d="M926 95 C922 86 934 84 930 76 C940 84 944 90 938 95" fill="#f39a3a"/>
    ${askStoa(690, 836, 172)}${askStoa(884, 996, 172)}
  </g>`;
const hippocrates = (arms, hold, mood) => elder(660, HG, 1.46, { robe: '#fbf5e6', cloak: '#b8322a', hair: '#eeeae0', beard: '#eeeae0', long: 10, bald: true, mood, arms, hold });
const snakeRod = (x, y) => eg(x, y, 1, `<path d="M0 0 L-6 -230" stroke-width="10"/><path d="M0 0 L-6 -230" stroke="#8a6238" stroke-width="6"/><path d="M-4 -40 C30 -60 -36 -84 -2 -104 C30 -122 -34 -144 -4 -164 C14 -176 18 -196 2 -206" fill="none" stroke-width="11"/><path d="M-4 -40 C30 -60 -36 -84 -2 -104 C30 -122 -34 -144 -4 -164 C14 -176 18 -196 2 -206" fill="none" stroke="#6fa848" stroke-width="7"/><path d="M2 -206 C-6 -214 -2 -228 10 -226 C20 -224 22 -210 12 -204 Z" fill="#6fa848"/><circle cx="9" cy="-218" r="2" fill="${BEAST_INK}"/><path d="M16 -210 l8 2 l-2 -4 M24 -208 l-2 4" stroke="#b3261e" stroke-width="2"/>`);
const honeyPot = (x, y) => eg(x, y, 1, `<path d="M-50 0 V-60 H50 V0" fill="none" stroke-width="7"/><path d="M-50 0 V-60 H50 V0" fill="none" stroke="#a87b4a" stroke-width="3"/><path d="M-56 -60 H56 V-70 H-56 Z" fill="#c99a5a"/><path d="M-30 -70 C-40 -100 -26 -120 0 -120 C26 -120 40 -100 30 -70 Z" fill="#d9925a"/><path d="M-18 -120 H18 V-130 H-18 Z" fill="#b8703a"/><path d="M-24 -100 C-10 -94 10 -94 24 -100" fill="none" stroke="#f3c94a" stroke-width="5"/><path d="M-8 -130 C-10 -116 -2 -108 -6 -96 C2 -100 4 -110 2 -122" fill="#f7c93a" stroke-width="2"/>`);
const bee = (x, y, k) => `<g class="bee b${k}" stroke="${BEAST_INK}" stroke-width="2"><g transform="translate(${x} ${y})"><ellipse cx="-4" cy="-10" rx="7" ry="9" fill="#fff" fill-opacity=".8"/><ellipse cx="6" cy="-10" rx="7" ry="9" fill="#fff" fill-opacity=".8"/><ellipse rx="12" ry="8" fill="#f7c93a"/><path d="M-4 -7 V7 M3 -7 V7" stroke-width="3.5"/><circle cx="11" cy="-1" r="5" fill="#3a2a1a"/><circle cx="12" cy="-2" r="1.5" fill="#fff" stroke="none"/></g></g>`;
const kylixHeld = '<path d="M-24 -8 C-22 8 22 8 24 -8 Z" fill="#c96a3a"/><path d="M-6 6 V14 M-12 16 H12" stroke-width="4"/><path d="M-24 -8 C-30 -16 -36 -8 -28 -2 M24 -8 C30 -16 36 -8 28 -2" fill="none" stroke-width="3"/><path d="M-20 -8 C-10 -4 10 -4 20 -8" fill="none" stroke="#f7c93a" stroke-width="4"/>';

/* ---------- Herodotus at Olympia ---------- */
const herodotus = (cheer) => elder(420, 300, 1.4, { robe: '#fbf5e6', cloak: '#8a3a9a', hair: '#7a5a3a', beard: '#7a5a3a', long: 6,
  arms: cheer ? ['M-18 -128 L-42 -156 L-40 -198', 'M18 -128 L42 -156 L40 -198'] : ['M-18 -128 L-36 -100 L-14 -84', 'M18 -128 L36 -100 L14 -84'],
  hold: cheer ? null : [null, `<g transform="translate(-14 0)">${scrollHeld(34, '<path d="M-26 -10 H26 M-26 -2 H20 M-26 6 H24 M-26 14 H12" stroke="#8a6a3a" stroke-width="2"/>')}</g>`] });
const podium = eg(420, HG, 1, '<path d="M-110 0 V-22 H110 V0 Z" fill="#e8dcc2"/><path d="M-90 -22 V-44 H90 V-22 Z" fill="#f3e8d0"/><path d="M-110 -11 H110 M-90 -33 H90" stroke="#c9b48a" stroke-width="2"/>');
// a picture from the story, in a cloud above Herodotus
const storyCloud = (x, y, pic, cls, label) => `<g class="story-pic ${cls}"><g stroke="${BEAST_INK}" stroke-width="3"><path d="M${x - 90} ${y + 40} C${x - 120} ${y + 20} ${x - 110} ${y - 30} ${x - 76} ${y - 34} C${x - 70} ${y - 70} ${x - 10} ${y - 80} ${x + 10} ${y - 56} C${x + 40} ${y - 84} ${x + 100} ${y - 64} ${x + 94} ${y - 24} C${x + 126} ${y - 10} ${x + 120} ${y + 40} ${x + 84} ${y + 48} C${x + 40} ${y + 66} ${x - 50} ${y + 66} ${x - 90} ${y + 40} Z" fill="#fff"/></g><g transform="translate(${x} ${y})">${pic}</g><text x="${x}" y="${y + 86}" text-anchor="middle" class="sky-tag dark-t">${label}</text></g>`;
const pyramidsPic = `<g stroke="${BEAST_INK}" stroke-width="2.5" stroke-linejoin="round"><path d="M-80 36 H80" stroke="#c9a86a" stroke-width="4"/><path d="M-70 36 L-20 -36 L30 36 Z" fill="#e8c47a"/><path d="M-20 -36 L30 36 H6 Z" fill="#c9a050"/><path d="M10 36 L44 -10 L78 36 Z" fill="#e8c47a"/><path d="M44 -10 L78 36 H62 Z" fill="#c9a050"/>${palm(-70, 36, 50, .6)}</g>`;
const battlePic = `<g transform="scale(.3) translate(0 60)">${trireme(-40, 0, 1)}</g><g transform="scale(-.24 .24) translate(-200 40)">${trireme(0, 0, 1, { hull: '#5b3418', trim: '#e0812a' })}</g><path d="M-80 30 q10 -8 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" fill="none" stroke="#3f86bc" stroke-width="4"/>`;
// Herodotus wrote of ants bigger than foxes that dig up gold in India: six legs, three body parts and a heap of gold dust
const antPic = `<g stroke="${BEAST_INK}" stroke-width="2.5" stroke-linejoin="round" transform="scale(1.1)"><path d="M34 34 C40 20 60 20 66 34 Z" fill="#f3c94a"/><circle cx="46" cy="28" r="2" fill="#fff6c4" stroke="none"/>${[-24, -8, 8].map((k, i) => `<path d="M${k} 6 L${k - 10 + i * 4} 22 L${k - 16 + i * 6} 34 M${k} 6 L${k + 8} 22 L${k + 14} 34" fill="none" stroke-width="3"/>`).join('')}<ellipse cx="-40" cy="2" rx="22" ry="15" fill="#8a3a2a"/><ellipse cx="-8" cy="4" rx="13" ry="10" fill="#8a3a2a"/><circle cx="20" cy="-4" r="13" fill="#8a3a2a"/><path d="M26 -14 C34 -30 44 -34 52 -30 M18 -16 C20 -32 28 -40 38 -40" fill="none" stroke-width="3"/><path d="M30 2 l10 6 l-8 2" fill="none" stroke-width="3"/><circle cx="24" cy="-7" r="3.5" fill="#fff" stroke-width="1.5"/><circle cx="25" cy="-7" r="1.6" fill="${BEAST_INK}" stroke="none"/></g>`;
const beastPortrait = `<g><circle r="56" fill="#fff6c4" stroke="#e0a82a" stroke-width="5"/><g transform="translate(-48 -58)">${wholeBeast(48, 112, 112)}</g></g>`;
const listener = (x, k, cheer) => {
  const arms = cheer ? ['M-18 -126 L-42 -154 L-40 -196', 'M18 -126 L42 -154 L40 -196'] : [['M-18 -126 L-36 -104 L-30 -84', 'M18 -126 L30 -150 L14 -170'], ['M-18 -126 L-36 -104 L-30 -84', 'M18 -126 L36 -104 L30 -84']][k % 2];
  return k % 2 ? dame(x, HG, 1.24, { gown: ['#cfe6f5', '#f3c0c8', '#d6ecc0'][k % 3], hair: ['#8a5a2b', '#1d1712', '#e0a83a'][k % 3], arms })
    : worker(x, HG, 1.26, { tunic: ['#f3d98a', '#e0d0f0', '#f3c0a8'][k % 3], hair: ['#3b2a1d', '#d9d5c8', '#5b2a14'][k % 3], beard: k === 2 ? '' : ['#3b2a1d', '#d9d5c8', '#5b2a14'][k % 3], arms });
};

Object.assign(ENDINGS, {
  thales: {
    vb: '0 -76 1000 476', ms: 16400, theseus: true, standard: true, ownBeast: true,
    back: () => backdrop('thales', ['#7cc4ee', '#fdeecb'], `${hills(240, '#c9c4a0')}${hills(262, '#b2c48a', 1)}<path d="M-900 300 C-400 286 300 296 1900 290 V312 H-900 Z" fill="#5fa4d4"/><path d="M-900 298 C-300 290 400 298 1900 293" fill="none" stroke="#bfe0f4" stroke-width="3"/>${hground(310, '#d9c79a', '#b8a070')}${olivePic(40, 330, .9)}${cypress(980, 320, 120)}`),
    scene() { return `${this.back()}${sunAt(560, -14, 40, 'th-sun')}<circle class="th-moon" cx="560" cy="-14" r="44" fill="#2a2a3a" stroke="${BEAST_INK}" stroke-width="3"/><circle class="th-ring" cx="560" cy="-14" r="50" fill="none" stroke="#fff6c4" stroke-width="8"/>
      <g class="th-stand">${[470, 555].map((x, k) => lydian(x, false, k)).join('')}${[780, 865, 950].map((x, k) => mede(x, false, k)).join('')}</g>
      <g class="th-drop">${lyingSpear(470, 2)}${lyingSpear(560, -3)}${lyingSpear(800, 178)}${lyingSpear(890, 182)}${[470, 555].map((x, k) => lydian(x, true, k)).join('')}${[780, 865, 950].map((x, k) => mede(x, true, k)).join('')}</g>
      <g class="th-calm">${thales(false)}</g><g class="th-point">${thales(true)}</g><g class="own-beast">${hBeast(290, HG, 330)}</g>
      <rect class="th-dark" x="-900" y="-1400" width="2800" height="1900" fill="#0a1238"/>${starSky('th-stars', [[110, -46], [160, -36], [205, -42], [246, -28], [262, 14], [322, 22], [332, -18]], [222, 52])}<g class="th-sky2">${sunAt(560, -14, 40)}<circle cx="560" cy="-14" r="50" fill="none" stroke="#fff6c4" stroke-width="10" opacity=".9"/><circle cx="560" cy="-14" r="43" fill="#1a1a2a" stroke="${BEAST_INK}" stroke-width="3"/></g>
      ${burst(700, 120, 'PEACE!', 'b-peace', '#fff6b0', 1.15)}${htag(140, 'Thales of Miletus')}${htag(512, 'Lydian soldiers')}${htag(865, 'Median soldiers')}`; },
    play(at) {
      const sc = document.getElementById('ending');
      beastSays('Two armies are about to fight!');
      at(300, () => sc.classList.add('in'));
      at(2400, () => beastSays('The Lydians and the Medes. Spears ready!'));
      at(4600, () => { sc.classList.add('th-say'); beastSays('Thales the wise says: today the sun will go dark!'); });
      at(7200, () => { sc.classList.add('dark'); beastSays('The moon covers the sun! An ECLIPSE!'); if (!hearing()) [48, 51, 55, 58].forEach((m, k) => tone(m, k * .5, 2.4, .35)); });
      at(10000, () => { sc.classList.add('drop'); beastSays('Everyone is amazed. Down go the spears!'); if (!hearing()) [0, .25, .5, .8].forEach(t => eTone(180, t, .12, .25, 'square')); });
      at(12600, () => { sc.classList.add('light'); beastSays('The sun comes back. PEACE!'); confetti(); if (!hearing()) [60, 64, 67, 72].forEach((m, k) => tone(m, k * .16, 1.4, .5)); });
      at(14800, () => beastSays('Thales was right! Hooray for Thales!'));
    },
    panel() { return hpanel('0 -76 1000 476', `${this.back()}${sunAt(560, -14, 40)}${lyingSpear(470, 2)}${lyingSpear(830, 178)}${[470, 555].map((x, k) => lydian(x, true, k)).join('')}${[780, 865, 950].map((x, k) => mede(x, true, k)).join('')}${thales(true)}${hBeast(290, HG, 330)}`); },
  },
  eratosthenes: {
    vb: '0 -76 1000 476', ms: 16600, theseus: true, standard: true, ownBeast: true,
    back: () => backdrop('erat', ['#86c8f0', '#fdecc6'], `<rect x="-900" y="214" width="2800" height="100" fill="#5fa4d4"/><path d="M-900 222 H1900" stroke="#bfe0f4" stroke-width="3"/>${pharosFar(478, 226, .66)}<text x="478" y="56" text-anchor="middle" class="etag">The Lighthouse</text>${hground(300, '#ead9ae', '#c9b48a')}${palm(-10, 312, 140, 1)}${palm(230, 316, 110, .9)}<g transform="translate(110 316) scale(.7)">${doric(0, 0, 1, { frieze: '#3f6fa8' })}</g><text x="110" y="340" text-anchor="middle" class="etag">The Library</text>`),
    scene() { return `${this.back()}${sunAt(250, -30, 34, 'er-sun')}
      <g class="er-shadow"><path d="M${ER.stick - 6} ${ER.foot} L${ER.stick + 6} ${ER.foot} L${ER.stick + 6 + ER.shadow * 2} ${ER.foot + 10} L${ER.stick + ER.shadow * 2 - 6} ${ER.foot + 10} Z" fill="#5b4a3a" fill-opacity=".55"/></g>
      ${eg(ER.stick, ER.foot, 1, `<path d="M0 0 V-${ER.foot - ER.top}" stroke-width="12"/><path d="M0 0 V-${ER.foot - ER.top}" stroke="#a87b4a" stroke-width="7"/><path d="M-10 2 H10" stroke-width="6"/>`)}
      <g class="er-ray"><path d="M250 -30 L${ER.stick} ${ER.top} L${ER.stick + ER.shadow * 2} ${ER.foot + 6}" fill="none" stroke="#e0a82a" stroke-width="5" stroke-dasharray="10 7"/><path d="M${ER.stick} ${ER.top + 40} A40 40 0 0 0 ${ER.stick - 22} ${ER.top + 33}" fill="none" stroke="#b3261e" stroke-width="5"/><text x="${ER.stick + 16}" y="${ER.top + 68}" class="sky-tag dark-t">a little slice</text></g>
      <g class="er-calm">${eratosthenes(false)}</g><g class="er-cheer">${eratosthenes(true)}</g><g class="own-beast">${hBeast(300, HG, 330, 'thumbs')}</g>
      <g class="er-well">${syeneWell}</g>
      <g class="er-space"><rect x="-900" y="-1400" width="2800" height="1900" fill="#0b1440"/>${Array.from({ length: 80 }, (_, k) => starAt(-200 + (k * 191) % 1400, -70 + (k * 71) % 470, .3 + (k % 4) * .18)).join('')}<g class="er-earth">${earthGlobe}</g><text x="500" y="352" text-anchor="middle" class="sky-tag big-t">The whole Earth!</text></g>
      <g class="er-tags">${htag(870, 'Eratosthenes')}${htag(ER.stick + 10, 'A stick in Alexandria')}</g>`; },
    play(at) {
      const sc = document.getElementById('ending');
      beastSays('Welcome to Alexandria, in Egypt!');
      at(300, () => sc.classList.add('in'));
      at(2300, () => beastSays('Eratosthenes looks after the great Library.'));
      at(4500, () => { sc.classList.add('well'); beastSays('Far away in Syene, at noon, the sun shines straight down a well!'); });
      at(7600, () => { sc.classList.add('stick'); beastSays('But here, at noon, a stick still has a shadow!'); });
      at(10000, () => { sc.classList.add('ray'); beastSays('So the ground must curve. The Earth is round!'); if (!hearing()) [64, 67].forEach((m, k) => tone(m, k * .3, 1.2, .4)); });
      at(12600, () => { sc.classList.add('space'); beastSays('He worked out how big the WHOLE EARTH is!'); if (!hearing()) [60, 64, 67, 72, 76].forEach((m, k) => tone(m, k * .18, 1.6, .45)); });
      at(15000, () => { sc.classList.add('joy'); beastSays('Note Beast helped measure the world!'); confetti(); });
    },
    panel() { return hpanel('120 -76 880 476', `${this.back()}${sunAt(250, -30, 34)}${eg(ER.stick, ER.foot, 1, `<path d="M0 0 V-${ER.foot - ER.top}" stroke-width="12"/><path d="M0 0 V-${ER.foot - ER.top}" stroke="#a87b4a" stroke-width="7"/>`)}${eratosthenes(true)}${hBeast(300, HG, 330, 'thumbs')}`); },
  },
  demosthenes: {
    vb: '0 -76 1000 476', ms: 16200, theseus: true, standard: true, ownBeast: true,
    back: () => backdrop('demo', ['#7cc4ee', '#fdeecb'], `<path d="M-900 190 C-700 150 -560 150 -420 190 Z" fill="#b9c9a0"/><path d="M-260 194 C-220 120 -160 104 -80 104 H20 C80 110 120 150 150 194 Z" fill="#cdb78c" stroke="#a8925f" stroke-width="3"/>${templePic(-30, 108, .9)}<text x="-40" y="160" text-anchor="middle" class="etag">Athens</text><rect x="-900" y="192" width="2800" height="140" fill="#3f86bc"/>${glints(-100, 1100, 206, 280, '#8fc4e6')}<path d="M-900 318 C-200 300 400 312 1900 304 V330 H-900 Z" fill="#fff" fill-opacity=".85"/>${hground(322, '#f0dcaa', '#d0b880')}${[[80, 352], [460, 344], [900, 350]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="8" ry="5" fill="#b8b4ac" stroke="${BEAST_INK}" stroke-width="2"/><ellipse cx="${a + 14}" cy="${b + 4}" rx="6" ry="4" fill="#d9d5cc" stroke="${BEAST_INK}" stroke-width="2"/>`).join('')}`),
    scene() { return `${this.back()}<g class="de-sunset"><rect x="-900" y="-1400" width="2800" height="1594" fill="url(#de-dusk)"/><path d="M700 200 h240 M740 214 h160 M780 228 h80" stroke="#ffb060" stroke-width="5" stroke-linecap="round"/><defs><linearGradient id="de-dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3a8a"/><stop offset=".55" stop-color="#d9708a"/><stop offset=".85" stop-color="#f7a050"/><stop offset="1" stop-color="#ffd27a"/></linearGradient></defs></g><g class="de-sun">${sunAt(820, -20, 36)}</g>
      ${bigWave('de-wave')}
      <g class="de-show">${demosthenes('', ['M-18 -126 L-36 -104 L-30 -84', 'M18 -126 L40 -136 L60 -130'], [null, pebbles])}</g>
      <g class="de-talk">${demosthenes('shout', ['M-18 -126 L-44 -150 L-58 -180', 'M18 -126 L36 -104 L30 -84'])}</g>
      <g class="de-give">${demosthenes('', ['M-18 -126 L-40 -120 L-70 -122', 'M18 -126 L36 -104 L30 -84'])}</g>
      ${balloon(560, -20, 190, 'Mmf! Mmf-mmf!', 600, 40, 'de-mmf')}
      <g class="own-beast">${hBeast(260, HG, 330)}</g><g class="de-held">${eg(390, 196, 1.3, pebbles)}</g>
      ${burst(250, 0, 'ROAR!', 'b-roar', '#fff6b0', 1.3)}
      <g class="de-crowd">${[840, 930].map((x, k) => athenianFan(x, k, true)).join('')}</g>
      ${htag(620, 'Demosthenes')}<g class="de-crowd">${htag(885, 'The people of Athens')}</g>`; },
    play(at) {
      const sc = document.getElementById('ending');
      beastSays('A windy beach near Athens…');
      at(300, () => sc.classList.add('in'));
      at(2300, () => beastSays('Demosthenes wants to be a great speaker. He practices here!'));
      at(4800, () => { sc.classList.add('mmf'); beastSays('He puts pebbles in his mouth to learn to speak clearly!'); });
      at(7400, () => { sc.classList.add('wave'); beastSays('And he shouts louder than the crashing waves!'); const a = audioReady(); if (a) noiseBurst(a.currentTime, 1.6, 400, 1200, .5, .7); });
      at(10000, () => { sc.classList.add('give'); beastSays('The sun is setting. Now it’s Note Beast’s turn!'); });
      at(12200, () => { sc.classList.add('roar'); beastSays('ROAR! Louder than the sea!'); grunt('happy', .1); });
      at(14000, () => { sc.classList.add('crowd'); beastSays('The people of Athens cheer! What a speech!'); confetti(); if (!hearing()) [60, 64, 67, 72].forEach((m, k) => tone(m, k * .14, 1.4, .5)); });
    },
    panel() { return hpanel('120 -76 880 476', `${this.back()}${demosthenes('', ['M-18 -126 L-44 -150 L-58 -180', 'M18 -126 L36 -104 L30 -84'])}${hBeast(260, HG, 330)}${[840, 930].map((x, k) => athenianFan(x, k, true)).join('')}`); },
  },
  hippocrates: {
    vb: '0 -76 1000 476', ms: 16400, theseus: true, standard: true, ownBeast: true,
    back: () => backdrop('hipp', ['#80c4ee', '#fdf0d0'], `<rect x="-900" y="200" width="2800" height="80" fill="#5fa4d4"/><path d="M-900 210 H1900" stroke="#bfe0f4" stroke-width="3"/>${asklepion()}<text x="860" y="-16" text-anchor="middle" class="etag">The Temple of Asclepius</text>${hground(276, '#c9d68a', '#9aaa5a')}${cypress(560, 290, 110)}${cypress(990, 296, 120)}`),
    scene() { return `${this.back()}<g class="hi-beams"><path d="M100 -76 L-60 366 H120 Z M240 -76 L180 366 H320 Z M380 -76 L420 366 H520 Z" fill="#fff6c4" fill-opacity=".45"/></g>${planeTree(150, HG)}${snakeRod(506, HG)}${honeyPot(900, HG)}${bee(880, 150, 0)}${bee(930, 190, 1)}${bee(960, 140, 2)}
      <g class="own-beast">${hBeast(330, HG, 330, 'thumbs')}</g>
      <g class="hi-a">${hippocrates(['M-18 -128 L-36 -104 L-30 -84', 'M18 -128 L40 -136 L66 -140'])}</g>
      <g class="hi-b">${hippocrates(['M-18 -128 L-48 -150 L-96 -178', 'M18 -128 L36 -104 L30 -84'])}</g>
      <g class="hi-c">${hippocrates(['M-18 -128 L-42 -156 L-40 -198', 'M18 -128 L42 -156 L40 -198'], [null, `<g transform="translate(0 -6)">${kylixHeld}</g>`])}</g>
      <g class="hi-heart"><path transform="translate(330 140) scale(1.4)" d="M0 12 C-24 -6 -18 -26 -6 -26 C0 -26 0 -20 0 -18 C0 -20 0 -26 6 -26 C18 -26 24 -6 0 12 Z" fill="#e0404a" stroke="${BEAST_INK}" stroke-width="3"/></g>
      ${burst(470, 60, 'THUMP-THUMP!', 'b-thump', '#ffd0d8', 1.1)}${burst(330, -10, 'TAP TAP!', 'b-tap', '#fff6b0', 1)}${burst(560, 40, 'HEALTHY!', 'b-well', '#d6f5c0', 1.3)}
      ${htag(650, 'Hippocrates the doctor')}${htag(150, 'The plane tree of Kos')}${htag(900, 'Honey and bees')}`; },
    play(at) {
      const sc = document.getElementById('ending');
      beastSays('The island of Kos. What a big shady tree!');
      at(300, () => sc.classList.add('in'));
      at(2300, () => beastSays('Hippocrates, the most famous doctor in Greece, works here.'));
      at(4600, () => { sc.classList.add('heart'); beastSays('First he listens to Note Beast’s heart…'); if (!hearing()) [0, .25, .8, 1.05, 1.6, 1.85].forEach(t => eTone(70, t, .14, .5, 'sine')); });
      at(7400, () => { sc.classList.add('tap'); beastSays('Then he checks the horns. Tap, tap!'); if (!hearing()) [0, .3].forEach(t => eTone(1300, t, .08, .2, 'square')); });
      at(10000, () => { sc.classList.add('well'); beastSays('“Strong and healthy!” says Hippocrates.'); if (!hearing()) [60, 64, 67, 72].forEach((m, k) => tone(m, k * .14, 1.2, .45)); });
      at(12600, () => { sc.classList.add('toast'); beastSays('A cup of honey water to celebrate!'); confetti(); if (!hearing()) Array.from({ length: 8 }, (_, k) => eTone(220 + (k % 2) * 14, k * .12, .14, .08, 'sawtooth')); });
      at(14800, () => beastSays('Buzz buzz! Even the bees are happy!'));
    },
    panel() { return hpanel('0 -76 1000 476', `${this.back()}${planeTree(150, HG)}${snakeRod(506, HG)}${honeyPot(900, HG)}${bee(880, 150, 0)}${bee(930, 190, 1)}${hBeast(330, HG, 330, 'thumbs')}${hippocrates(['M-18 -128 L-42 -156 L-40 -198', 'M18 -128 L42 -156 L40 -198'], [null, `<g transform="translate(0 -6)">${kylixHeld}</g>`])}`); },
  },
  herodotus: {
    vb: '0 -76 1000 476', ms: 16600, theseus: true, standard: true, ownBeast: true,
    back: () => backdrop('hero', ['#7cc4f2', '#fdf2d6'], `${hills(236, '#b9c9a0')}<g transform="translate(760 300) scale(.82)">${zeusTemple(0, 0)}</g><text x="760" y="324" text-anchor="middle" class="etag">The Temple of Zeus</text>${hground(300, '#e0cf9a', '#b8a070')}${cypress(40, 300, 130)}${cypress(580, 302, 110)}${olivePic(990, 330, .9)}`),
    scene() { return `${this.back()}<g class="he-glow">${Array.from({ length: 16 }, (_, k) => `<path d="M560 60 L${560 + Math.cos(k * Math.PI / 8) * 1400} ${60 + Math.sin(k * Math.PI / 8) * 1400} L${560 + Math.cos(k * Math.PI / 8 + .1) * 1400} ${60 + Math.sin(k * Math.PI / 8 + .1) * 1400} Z" fill="#fff3a0" fill-opacity=".55"/>`).join('')}</g>
      ${podium}<g class="he-read">${herodotus(false)}</g><g class="he-cheer">${herodotus(true)}</g>
      <g class="own-beast">${hBeast(150, HG, 330)}</g>
      <g class="he-sit">${[640, 740, 840, 940].map((x, k) => listener(x, k, false)).join('')}</g><g class="he-up">${[640, 740, 840, 940].map((x, k) => listener(x, k, true)).join('')}</g>
      ${storyCloud(560, 20, pyramidsPic, 'p1', 'The pyramids of Egypt')}${storyCloud(560, 20, battlePic, 'p2', 'The battle of Salamis')}${storyCloud(560, 20, antPic, 'p3', 'Ants as big as foxes!')}${storyCloud(560, 20, beastPortrait, 'p4', 'NOTE BEAST!')}
      ${flowerRain('he-flowers')}${htag(420, 'Herodotus')}${htag(790, 'The crowd at Olympia')}`; },
    play(at) {
      const sc = document.getElementById('ending');
      beastSays('The Olympic Games! Big crowds everywhere!');
      at(300, () => sc.classList.add('in'));
      at(2300, () => beastSays('Herodotus is reading his history book out loud.'));
      at(4400, () => { sc.classList.add('p1'); beastSays('He tells about the pyramids of Egypt…'); });
      at(6800, () => { sc.classList.add('p2'); beastSays('…the great sea battle at Salamis…'); });
      at(9200, () => { sc.classList.add('p3'); beastSays('…and ants as big as foxes that dig up gold!'); if (!hearing()) eTone(300, 0, .3, .15); });
      at(11600, () => { sc.classList.add('p4'); beastSays('And now… the story of NOTE BEAST!'); if (!hearing()) [55, 60, 64, 67].forEach((m, k) => tone(m, k * .16, 1.2, .5)); });
      at(13800, () => { sc.classList.add('cheer'); beastSays('The crowd loves it! Hooray!'); confetti(); const a = audioReady(); if (a) noiseBurst(a.currentTime, 2, 700, 1500, .3, .5); });
    },
    panel() { return hpanel('0 -76 1000 476', `${this.back()}${podium}${herodotus(true)}${hBeast(150, HG, 330)}${[640, 740, 840, 940].map((x, k) => listener(x, k, true)).join('')}${storyCloud(560, 20, beastPortrait, '', 'NOTE BEAST!')}`); },
  },
});
