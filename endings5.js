/* Five endings for Which Interval? (Katie, 2026-12-08), played by endings3.js: Note Beast has an adventure from Greek and Roman history
   at the end of every round. They take turns, none repeating until all five are seen. Same rules as the other endings: true sizes
   (Note Beast is man-sized), whole bodies, everybody named, nobody hurt. */

// A plain scene: sky, something far away, and the ground he stands on
function whBack(o = {}) {
  const [a, b] = o.sky || ['#8fd0f2', '#fdf3d8'];
  return `<defs><linearGradient id="seSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="1000" height="420" fill="url(#seSky)"/>${o.sky0 || ''}${o.far || ''}<path d="M-10 430 V${o.at || 336} H1010 V430 Z" fill="${o.ground || '#d9c79a'}" stroke="${BEAST_INK}" stroke-width="3"/>${o.bits || ''}`;
}
const walkIn = (x = 300) => ({ at: 300, do: { beast: { x, ms: 1800, ease: 'ease-out' } }, snd: () => { footsteps(0); footsteps(.6); footsteps(1.2); } });
const cheerSnd = (when = 0, len = 1.8) => { const a = audioReady(); if (a) { noiseBurst(a.currentTime + when, len, 700, 1500, .28, .5); noiseBurst(a.currentTime + when + .3, len, 1100, 1900, .2, .5); } };
const ARMS_UP = ['M-18 -126 L-36 -150 L-34 -182', 'M18 -126 L36 -150 L34 -182'];
const swapTo = (a, b) => ({ [a]: { o: 0, ms: 1 }, [b]: { o: 1, ms: 1 } });

/* ---------- 1. A Roman triumph ---------- */
// Note Beast standing in a chariot drawn by two white horses
const triumphTeam = arms => `${warHorse(300, -4, .84, '#ffffff', '#d9d2c4', 'se-run')}${warHorse(268, 12, .84, '#f7f3ea', '#c9c0b0', 'se-run')}${chariotSvg(0, 0, `<g transform="translate(-26 -44)">${sideBeast(0, 0, .95, { pose: arms })}</g>`)}`;
const laurelCrown = `<g transform="scale(1.5)">${wreathGold()}</g>`;
const romanCrowd = `<g>${crowd(332, 13, .9, 1)}</g><g transform="translate(120 352)">${sName('The people of Rome', 0)}</g>`;
const romanFar = `${romanStreet}<g transform="translate(150 330) scale(.75)">${templePic(0, 0, 1.4)}</g>`;

/* ---------- 2. Diogenes in his jar ---------- */
const dioLamp = '<g transform="translate(0 -6) scale(1.7)"><path d="M-16 0 C-16 -10 10 -12 18 -4 L30 -8 L20 2 C10 8 -10 8 -16 0 Z" fill="#c8693a" stroke-width="2.500"/><g class="flame"><path d="M28 -8 C22 -18 26 -26 32 -32 C36 -24 38 -16 28 -8 Z" fill="#f7b52a" stroke-width="2"/></g></g>';
const diogenes = (arms, lamp = true) => `${elder(0, 0, .95, { robe: '#d8cdb4', cloak: '#8a7a5a', trim: '#6b5a3a', hair: '#e8e4dc', beard: '#e8e4dc', long: 30, arms, hold: [lamp ? dioLamp : null, null] })}`;
const dioName = sName('Diogenes', 26);
// a market stall: a striped awning on two poles, and a counter of amphorae, figs and olives
const stall = (x, y, s) => eg(x, y, s, `<path d="M-70 0 V-120 M70 0 V-120" stroke-width="7"/><path d="M-70 0 V-120 M70 0 V-120" stroke="#8a5a2b" stroke-width="3.500"/><path d="M-86 -120 L-74 -150 H74 L86 -120 Z" fill="#fff"/>${[-62, -30, 2, 34].map(a => `<path d="M${a} -150 H${a + 16} L${a + 20} -120 H${a + 4} Z" fill="#b8322a"/>`).join('')}<path d="M-86 -120 ${[-70, -54, -38, -22, -6, 10, 26, 42, 58, 74, 86].map(a => `Q${a - 8} -108 ${a} -120`).join(' ')}" fill="#fff"/><path d="M-76 0 V-50 H76 V0 Z" fill="#c99a5a"/><path d="M-76 -50 H76" stroke-width="4"/>${[-50, -18, 14].map(a => `<path transform="translate(${a} -50)" d="M-6 -30 H6 V-26 C16 -20 16 -6 0 0 C-16 -6 -16 -20 -6 -26 Z" fill="#c8743c"/><path transform="translate(${a} -50)" d="M-9 -16 H9" stroke="#3b2a1d" stroke-width="2"/>`).join('')}<path d="M34 -52 C34 -66 66 -66 66 -52 Z" fill="#8a6aa0"/>${[40, 48, 56, 44, 52].map((a, k) => `<circle cx="${a}" cy="${-58 - (k > 2 ? 6 : 0)}" r="4" fill="#5a3a6a"/>`).join('')}`);
const pigeon = (x, y, f = 1) => `<g transform="translate(${x} ${y}) scale(${1.5 * f} 1.5)" stroke="${BEAST_INK}" stroke-width="1.800" stroke-linejoin="round" stroke-linecap="round"><path d="M-8 -6 V0 M-2 -6 V0 M-11 0 h6 M-5 0 h6" stroke="#d9705a" stroke-width="2"/><path d="M-20 -16 L-34 -12 L-33 -20 Z" fill="#6f7888"/><ellipse cx="-6" cy="-15" rx="17" ry="10" fill="#a9b2c0"/><path d="M-18 -18 C-10 -10 0 -10 6 -16 C0 -20 -10 -22 -18 -18 Z" fill="#8c95a6"/><path d="M-12 -15 l5 -4 M-7 -14 l5 -4" stroke-width="2.500"/><path d="M4 -20 C6 -28 10 -32 14 -31 L13 -18 C10 -16 6 -17 4 -20 Z" fill="#6aa08e"/><circle cx="14" cy="-32" r="6" fill="#a9b2c0"/><circle cx="16" cy="-33" r="1.600" fill="${BEAST_INK}" stroke="#f08a3a" stroke-width="1"/><path d="M19.500 -32 L25 -30 L19.500 -29 Z" fill="#e0b090" stroke-width="1.200"/></g>`;
// Athens: the Acropolis on its rock behind the market, a stoa, and a temple
const agora = `${hillBand(286, '#b9c48f', '#93a06a')}<path d="M220 340 C270 280 320 244 400 238 H612 C690 244 740 286 790 340 Z" fill="#cdb88e" stroke="${BEAST_INK}" stroke-width="3"/><path d="M300 290 l30 -10 M650 280 l40 16 M420 262 l26 4" stroke="#a8946a" stroke-width="3"/>${templePic(506, 240, 1.3)}<g transform="translate(560 228) scale(.5)"><path d="M0 0 V-60" stroke="${BEAST_INK}" stroke-width="5"/><path d="M-10 -60 C-14 -80 14 -80 10 -60 Z" fill="#e0b040" stroke="${BEAST_INK}" stroke-width="3"/></g>${cypress(240, 336, 110)}${cypress(270, 336, 90)}${cypress(780, 336, 120)}<g transform="translate(140 336)">${doric(0, 0, 1.1)}</g><g transform="translate(870 336)">${doric(0, 0, .9, { frieze: '#b8322a' })}</g>${stall(330, 330, .8)}${worker(412, 330, .7, { tunic: '#5f8fc0', trim: '#fff', hair: '#3b2a1d', beard: '#3b2a1d', arms: ['M-18 -126 L-40 -110 L-50 -90', 'M18 -126 L-6 -110 L-30 -104'] })}<g transform="translate(376 364)">${sName('A fig seller', 0)}</g>`;
const agoraBits = `${[[200, 370], [420, 392], [760, 380], [930, 396]].map(([x, y]) => `<path d="M${x} ${y} h50 M${x + 20} ${y + 14} h40" stroke="#c9b48a" stroke-width="3" stroke-linecap="round"/>`).join('')}${pigeon(200, 400)}${pigeon(250, 408, -1)}${pigeon(930, 384)}`;
const sunbeam = '<path d="M760 -20 L600 340 H720 Z" fill="#fff3a0" opacity=".55"/>';

/* ---------- 3. The Gordian knot ---------- */
// King Gordius's old ox cart, its pole tied to a post with a knot nobody can undo
const oxCart = `<g stroke="${BEAST_INK}" stroke-width="3" stroke-linejoin="round"><path d="M-130 -80 H40 V-40 H-130 Z" fill="#a87b4a"/><path d="M-120 -80 V-40 M-80 -80 V-40 M-40 -80 V-40 M0 -80 V-40" stroke="#7a5232" stroke-width="3"/><path d="M40 -56 H215" stroke-width="13"/><path d="M40 -56 H215" stroke="#8a5a2b" stroke-width="8"/>${[-100, 10].map(x => `<circle cx="${x}" cy="-34" r="34" fill="#c99a5a"/><circle cx="${x}" cy="-34" r="8" fill="#7a5232"/>${[0, 45, 90, 135].map(r => `<path transform="translate(${x} -34) rotate(${r})" d="M0 -30 V30" stroke="#7a5232" stroke-width="4"/>`).join('')}`).join('')}</g>`;
const knotPost = `<g stroke="${BEAST_INK}" stroke-width="3"><path d="M-14 0 V-120 C-14 -132 14 -132 14 -120 V0 Z" fill="#8a5a2b"/><path d="M-6 -110 V-10 M5 -100 V-20" stroke="#6b4422" stroke-width="2.5"/></g>`;
const KNOT_LOOPS = [[0, 0, 40, 22, 10], [2, -2, 36, 26, 62], [-2, 2, 38, 20, 118], [4, -4, 30, 30, 168], [-6, 4, 34, 18, 32], [6, 6, 28, 22, 95], [0, 0, 24, 14, 145], [-4, -6, 20, 26, 80]];
const ropeLine = (d, extra = '') => `<path d="${d}" ${extra} fill="none" stroke="${BEAST_INK}" stroke-width="12"/><path d="${d}" ${extra} fill="none" stroke="#d9b46a" stroke-width="8"/><path d="${d}" ${extra} fill="none" stroke="#a8803a" stroke-width="8" stroke-dasharray="3 7"/>`;
const ropeBall = () => `<g stroke-linecap="round">${KNOT_LOOPS.map(([x, y, a, b, r]) => ropeLine(`M${x - a} ${y} A${a} ${b} 0 1 0 ${x + a} ${y} A${a} ${b} 0 1 0 ${x - a} ${y}`, `transform="rotate(${r})"`)).join('')}${ropeLine('M-30 20 C-50 40 -40 56 -60 64')}${ropeLine('M24 -26 C40 -44 58 -38 62 -54')}</g>`;
const knotHalf = side => `<g clip-path="url(#knot${side})">${ropeBall()}</g>${ropeLine(side === 'L' ? 'M-2 -20 C10 -4 -6 10 6 30' : 'M2 -18 C-10 0 8 14 -4 32')}`;
const knotClips = '<defs><clipPath id="knotL"><rect x="-70" y="-70" width="70" height="140"/></clipPath><clipPath id="knotR"><rect x="0" y="-70" width="70" height="140"/></clipPath></defs>';
const alexHelm = '<path d="M-20 -164 C-24 -204 24 -204 20 -164 L13 -164 L12 -177 H-12 L-13 -164 Z" fill="#e0b040"/><path d="M-14 -196 C-8 -226 30 -220 34 -186 C20 -196 6 -200 -14 -196 Z" fill="#f7f3ea"/>';
const alexSword = '<g transform="rotate(-25)"><path d="M0 8 V-10" stroke-width="7"/><path d="M-10 -10 H10" stroke-width="6"/><path d="M-6 -12 L0 -90 L6 -12 Z" fill="#dfe6ee"/><path d="M0 -16 V-80" stroke="#9aa6b2" stroke-width="2"/></g>';
const alexGrown = arms => `${worker(0, 0, .97, { tunic: '#f7f3ea', trim: '#6a3a9a', belt: '#b8862a', hair: '#e0a83a', skin: '#f0c09a', hat: alexHelm, back: capeBack('#6a3a9a', 34), arms, hold: [null, alexSword] })}${sName('Alexander the Great', 26)}`;
// Gordium in Phrygia: green hills, the town walls on the hill, the temple of Zeus where the cart was kept, and oak trees
const oakPic = (x, y, s) => eg(x, y, s, `<path d="M-10 0 C-6 -30 -14 -50 -8 -80 L8 -80 C6 -50 12 -30 12 0 Z" fill="#7a5232"/><path d="M-80 -84 C-96 -120 -60 -150 -30 -140 C-24 -180 30 -186 46 -150 C80 -160 104 -120 84 -92 C100 -64 70 -44 40 -56 C20 -36 -20 -38 -36 -56 C-66 -44 -96 -60 -80 -84 Z" fill="#5f8f45"/><path d="M-40 -100 q10 -8 20 0 M20 -120 q10 -8 20 0 M30 -80 q10 -8 20 0" fill="none" stroke="#3f6a2f" stroke-width="3"/>`);
const gordium = `${hillBand(270, '#b8c88a', '#8aa060')}<g transform="translate(0 -2)">${cityWall(380, 300, 300, 50)}${tower(350, 300, 44, 84)}${tower(660, 300, 44, 84)}</g>${hillBand(316, '#a8c47a', '#7f9a48', 2)}<g transform="translate(840 336)">${doric(0, 0, 1)}</g><g transform="translate(840 362)">${sName('Temple of Zeus', 0)}</g>${oakPic(90, 336, 1)}${oakPic(230, 336, .7)}${cypress(965, 336, 120)}`;
const gordBits = `${[[60, 380], [180, 400], [420, 390], [940, 392]].map(([x, y], k) => `<g transform="translate(${x} ${y})" stroke="${BEAST_INK}" stroke-width="2"><path d="M0 0 V-12" stroke="#4f8a3a" stroke-width="3"/><circle cy="-15" r="5" fill="${['#f3c94a', '#e0708a', '#fff', '#b88ae0'][k]}"/></g>`).join('')}`;

/* ---------- 4. The Colosseum ---------- */
const arches = (y, h, n, c) => `<path d="M-10 ${y} H1010 V${y - h} H-10 Z" fill="${c}"/>${Array.from({ length: n }, (_, k) => { const x = k * (1020 / n) + 4, w = 1020 / n * .56; return `<path d="M${x} ${y} V${y - h * .5} C${x} ${y - h * .9} ${x + w} ${y - h * .9} ${x + w} ${y - h * .5} V${y} Z" fill="#6a4a3a"/>`; }).join('')}`;
const fans = (y, n, s, seed) => Array.from({ length: n }, (_, k) => person(16 + k * (980 / n) + (seed % 2) * 14, y, { s, robe: ['#f3d98a', '#e0708a', '#9fd0f0', '#fbf5e6', '#c8e0a0', '#e0a0e0'][(k * 5 + seed) % 6], hair: ['#3b2a1d', '#1d1712', '#8a5a2b', '#d9d5c8'][(k + seed) % 4], arms: (k + seed) % 3 ? 'up' : 'side', cls: `fan f${(k + seed) % 3}` })).join('');
const colosseumBack = () => `${arches(150, 90, 16, '#d9b48a')}${arches(232, 82, 14, '#cfa77a')}<path d="M-10 60 H1010 V40 H-10 Z" fill="#b8322a" stroke="${BEAST_INK}" stroke-width="3"/>${Array.from({ length: 10 }, (_, k) => `<path d="M${k * 100} 60 L${k * 100 + 50} 60 L${k * 100 + 25} 84 Z" fill="${k % 2 ? '#f3c94a' : '#fff'}" stroke="${BEAST_INK}" stroke-width="2"/>`).join('')}<g stroke="${BEAST_INK}" stroke-width="2">${fans(150, 18, .52, 0)}${fans(232, 16, .56, 1)}</g><path d="M-10 300 H1010 V236 H-10 Z" fill="#a8743a" stroke="${BEAST_INK}" stroke-width="3"/><path d="M-10 300 H1010" stroke="#7a4a26" stroke-width="6"/>`;
const emperorBox = `<g stroke="${BEAST_INK}" stroke-width="3" stroke-linejoin="round"><path d="M-90 0 V-176 H90 V0 Z" fill="#8a2a8a"/><path d="M-90 -176 C-60 -150 -30 -150 0 -176 C30 -150 60 -150 90 -176" fill="#f3c94a"/>${[-82, 82].map(x => `<path d="M${x - 7} 0 V-176 H${x + 7} V0 Z" fill="#f3ead2"/>`).join('')}<path d="M-100 -176 H100 L86 -196 H-86 Z" fill="#b8322a"/><path d="M-100 0 H100 V26 H-100 Z" fill="#f3ead2"/><path d="M-100 4 H100" stroke="#f3c94a" stroke-width="5"/></g>`;
const thumbUp = '<path d="M-7 8 V-6 H5 V8 Z" fill="#e2a98a" stroke-width="2.500"/><path d="M-5 -6 V-20 C-5 -26 3 -26 3 -20 V-6" fill="#e2a98a" stroke-width="2.500"/>';
const titus = (arms, hold) => `${elder(0, 0, .8, { robe: '#fff', cloak: '#6a2a8a', trim: '#f3c94a', hair: '#7a5a3a', hat: '<path d="M-19 -172 C-10 -182 10 -182 19 -172" fill="none" stroke="#4f8a3a" stroke-width="6"/>', arms, hold })}${sName('Emperor Titus', 22)}`;
const lyreHeld = `<g transform="translate(0 -30) scale(2)">${lyreBig}</g>`;

/* ---------- 5. The aqueduct ---------- */
const AQ_Y = 150;  // the top of the aqueduct, where the water runs
const aqBridge = `<g stroke="${BEAST_INK}" stroke-width="3" stroke-linejoin="round"><path d="M180 336 V${AQ_Y} H1010 V336 Z" fill="#e3cfa0"/>${Array.from({ length: 6 }, (_, k) => `<path d="M${214 + k * 130} 336 V250 C${214 + k * 130} 206 ${304 + k * 130} 206 ${304 + k * 130} 250 V336 Z" fill="#9fcbe8"/>`).join('')}<path d="M180 ${AQ_Y + 46} H1010" stroke="#c9b48a" stroke-width="3"/>${Array.from({ length: 12 }, (_, k) => `<path d="M${200 + k * 66} ${AQ_Y + 46} C${200 + k * 66} ${AQ_Y + 10} ${250 + k * 66} ${AQ_Y + 10} ${250 + k * 66} ${AQ_Y + 46} Z" fill="#9fcbe8"/>`).join('')}<path d="M170 ${AQ_Y} H1010 V${AQ_Y - 14} H170 Z" fill="#f0dfb4"/><path d="M560 ${AQ_Y - 14} H612 V${AQ_Y} H560 Z" fill="#9fcbe8" stroke-dasharray="6 4"/></g>`;
const keystone = `<path d="M-26 0 H26 V-14 H-26 Z" fill="#f0dfb4" stroke="${BEAST_INK}" stroke-width="3"/>`;
const aqWater = `<path d="M170 ${AQ_Y - 14} H1010 V${AQ_Y - 22} H170 Z" fill="#4fa6e0" stroke="#2f6f9f" stroke-width="2"/>${Array.from({ length: 12 }, (_, k) => `<path d="M${190 + k * 70} ${AQ_Y - 18} h22" stroke="#cfeaf8" stroke-width="3" stroke-linecap="round"/>`).join('')}`;
const fountain = `<g stroke="${BEAST_INK}" stroke-width="3" stroke-linejoin="round"><path d="M-70 0 V-30 H70 V0 Z" fill="#e8dcc0"/><path d="M-76 -30 H76 V-38 H-76 Z" fill="#f3ead2"/><path d="M-12 -38 V-90 H12 V-38 Z" fill="#e8dcc0"/><path d="M-30 -90 H30 V-98 H-30 Z" fill="#f3ead2"/></g>`;
const fountainSpray = `<g class="se-spray" stroke="#2f6f9f" stroke-width="2.500"><path d="M0 -98 C-20 -140 -50 -120 -62 -40 M0 -98 C20 -140 50 -120 62 -40 M0 -98 C-6 -140 6 -150 0 -100" fill="none" stroke="#6fc0f0" stroke-width="7" stroke-linecap="round"/></g><path d="M-62 -36 H62 V-30 H-62 Z" fill="#6fc0f0"/>`;
const engineer = arms => `${worker(0, 0, .95, { tunic: '#c97a3a', trim: '#7a4a26', hair: '#3b2a1d', beard: '#3b2a1d', arms, hold: [null, '<g transform="rotate(-10)"><rect x="-4" y="-30" width="40" height="30" fill="#f7ecd0" stroke-width="2.500"/><path d="M2 -22 h28 M2 -14 h22 M2 -6 h26" stroke="#8a6a3a" stroke-width="2"/></g>'] })}${sName('Vitruvius, the engineer', 26)}`;
const townsfolk = (x, c, hair, k) => `<g class="se-cheer" style="animation-delay:-${k * .15}s">${worker(x, 336, .72, { tunic: c, trim: '#fff', hair, arms: ARMS_UP })}</g>`;

const WHICH_ENDS = {
  triumph2: { name: 'A triumph in Rome', back: () => whBack({ sky: ['#8fcaf0', '#fff0d0'], sky0: jcloud(80, 30, 1.2) + jcloud(860, 20, 1), far: romanFar, ground: '#e0cfa8', at: 330 }),
    actors: () => [A('crowd', 0, 0, romanCrowd), A('arch', 880, 330, romanArch, { s: .62 }), A('team', -560, 352, triumphTeam(), { s: 1.12 }), A('teamUp', 260, 352, triumphTeam('up'), { o: 0, s: 1.12 }),
      A('crown', 246, -80, laurelCrown), A('petals', 0, 0, flowerRain(), { o: 0 }), A('w1', 760, 110, word('IO TRIUMPHE!', '#f7d14a', .9), { o: 0, s: .2 })],
    steps: [{ at: 300, say: 'Note Beast has come to ROME, the greatest city in the world!', do: { team: { x: 260, ms: 3200, ease: 'ease-out' } }, snd: () => { footsteps(0); footsteps(.5); footsteps(1); footsteps(1.5); trumpet([[67, .22], [67, .22], [72, .5], [67, .22], [72, .22], [76, .7]], .4); } },
      { at: 3900, say: 'It’s a TRIUMPH: a great parade for a Roman hero!', do: swapTo('team', 'teamUp'), snd: () => cheerSnd(0, 2.2) },
      { at: 6600, say: 'A golden laurel crown for the champion of intervals!', do: { crown: { y: 122, ms: 1300, ease: 'ease-in' } }, snd: () => { run([72, 76, 79, 84], .14, .9); } },
      { at: 9200, say: 'The people of Rome throw rose petals!', do: { petals: { o: 1, ms: 600 } }, snd: () => { cheerSnd(0, 2.4); grunt('happy', .4); } },
      { at: 12000, say: 'They shout IO TRIUMPHE! That’s Latin for HOORAY!', do: { w1: { o: 1, s: 1, ms: 300 } }, snd: () => { chord([60, 64, 67, 72, 76], 0, 2.2); trumpet([[72, .2], [76, .2], [79, .2], [84, .9]], .2); } }] },

  diogenes: { name: 'Diogenes in his jar', back: () => whBack({ sky: ['#8fcaf0', '#fff4d6'], sky0: jcloud(120, 30, 1.1), far: agora, ground: '#e3d3ae', bits: agoraBits }),
    actors: () => [A('sun', 0, 0, sunbeam, { o: 0 }), A('dio', 640, 356, diogenes(['M-18 -126 L-40 -110 L-50 -90', 'M18 -126 L44 -118 L62 -128'])), A('jar', 640, 356, `<g transform="scale(1.15)">${pithos}</g>`),
      A('dioOut', 560, 356, `${diogenes(['M-18 -126 L-46 -124 L-76 -140', 'M18 -126 L36 -104 L34 -80'])}${dioName}`, { o: 0 }), A('dioBask', 690, 356, `${diogenes(ARMS_UP, false)}${dioName}`, { o: 0 }),
      A('dog', 790, 356, `${argosDog(0, 0, .8)}<g transform="translate(30 0)">${sName('His dog', 24)}</g>`), A('beast', -140, 356, heroS()), A('beastUp', 300, 356, heroS('up'), { o: 0 }), A('w1', 300, 90, word('HONEST!', '#f7d14a', .8), { o: 0, s: .2 })],
    steps: [walkIn(300),
      { at: 2300, say: 'What a big jar! Knock, knock. Is anybody in there?', snd: () => { boom(0); boom(.35); } },
      { at: 4300, say: 'Out pops DIOGENES! He’s a philosopher, and he lives in a jar.', do: { dio: { y: 256, ms: 700, arc: 30 } }, snd: () => run([60, 67, 72], .1) },
      { at: 6600, say: 'He carries a lamp in the daytime. He says he’s looking for one honest man.', do: { dio: { o: 0, ms: 1 }, dioOut: { o: 1, ms: 1 } }, snd: () => footsteps(0) },
      { at: 9800, say: 'He holds the lamp up to Note Beast… “At last! An honest BEAST!”', do: { ...swapTo('beast', 'beastUp'), w1: { o: 1, s: 1, ms: 300 } }, snd: () => { chord([60, 64, 67, 72], 0, 1.8); grunt('happy', .4); } },
      { at: 13000, say: 'Then Diogenes says: “Now please, stand out of my sunshine!”', do: { beastUp: { x: 150, ms: 900 }, w1: { o: 0, ms: 300 }, sun: { o: 1, ms: 900 }, dioOut: { o: 0, ms: 400 }, dioBask: { o: 1, ms: 400 } }, snd: () => footsteps(0) },
      { at: 15600, say: 'So Note Beast moved over, and everybody laughed!', snd: () => { run([72, 71, 72, 74, 76], .12); grunt('happy', .5); } }] },

  gordian: { name: 'The Gordian knot', back: () => `${knotClips}${whBack({ sky: ['#9ccff0', '#fdf0d4'], sky0: jcloud(560, 26, 1.2), far: gordium, ground: '#d9c79a', bits: gordBits })}`,
    actors: () => [A('cart', 520, 356, oxCart), A('post', 760, 356, knotPost), A('knot', 742, 300, ropeBall()), A('kL', 742, 300, knotHalf('L'), { o: 0 }), A('kR', 742, 300, knotHalf('R'), { o: 0 }),
      { raw: `<g transform="translate(742 410)">${sName('The Gordian knot', 0)}</g><g transform="translate(470 410)">${sName('King Gordius’s old cart', 0)}</g>` },
      A('beast', -140, 356, heroS()), A('tug', 640, 356, heroS('reach'), { o: 0 }), A('beastUp', 420, 356, heroS('up'), { o: 0 }),
      A('alex', 1140, 356, alexGrown(['M-18 -126 L-40 -110 L-50 -90', 'M18 -126 L36 -104 L34 -80'])), A('alexCut', 860, 356, alexGrown(['M-18 -126 L-40 -110 L-50 -90', 'M18 -126 L30 -160 L26 -196']), { o: 0 }),
      A('w1', 650, 110, word('SWISH!', '#f7d14a', .9), { o: 0, s: .2 })],
    steps: [walkIn(330),
      { at: 2300, say: 'In the town of Gordium, an old cart is tied up with an ENORMOUS knot.' },
      { at: 4800, say: 'Whoever undoes it will rule all of Asia! Note Beast pulls and tugs…', do: { beast: { o: 0, ms: 1 }, tug: { o: 1, ms: 1 } }, snd: () => { grunt('sad', .3); } },
      { at: 6200, do: { tug: { r: -6, ms: 300 } } }, { at: 6500, do: { tug: { r: 5, ms: 300 } } }, { at: 6800, do: { tug: { r: 0, ms: 300 } }, snd: () => grunt('sad', 0) },
      { at: 7900, say: 'It won’t budge! Then along comes Alexander the Great.', do: { tug: { x: 420, ms: 900 }, alex: { x: 860, ms: 2000, ease: 'ease-out' } }, snd: () => { footsteps(.2); footsteps(.8); footsteps(1.4); } },
      { at: 10500, say: 'He lifts his sword and… SWISH!', do: { ...swapTo('alex', 'alexCut'), w1: { o: 1, s: 1, ms: 250 } }, snd: () => whoosh(.1) },
      { at: 11300, do: { knot: { o: 0, ms: 1 }, kL: { o: 1, x: 690, y: 340, r: -50, ms: 700 }, kR: { o: 1, x: 800, y: 340, r: 50, ms: 700 } }, snd: () => boom(.2) },
      { at: 12600, say: 'The knot is undone! Alexander and Note Beast cheer!', do: { tug: { o: 0, ms: 1 }, beastUp: { o: 1, ms: 1 }, w1: { o: 0, ms: 300 } }, snd: () => { chord([62, 66, 69, 74], 0, 2); grunt('happy', .3); } },
      { at: 15000, say: 'And Alexander went on to rule from Greece all the way to India!', snd: () => trumpet([[67, .2], [72, .2], [76, .2], [79, .8]]) }] },

  colosseum: { name: 'The Colosseum', back: () => `<rect width="1000" height="420" fill="#8fcaf0"/>${colosseumBack()}<path d="M-10 430 V300 H1010 V430 Z" fill="#f0dca8" stroke="${BEAST_INK}" stroke-width="3"/>`,
    actors: () => [A('box', 820, 200, emperorBox), A('titus', 820, 200, titus(['M-18 -126 L-40 -110 L-50 -90', 'M18 -126 L36 -104 L34 -80'])), A('titusUp', 820, 200, titus(['M-18 -126 L-40 -110 L-50 -90', 'M18 -126 L40 -140 L46 -170'], [null, thumbUp]), { o: 0 }),
      A('beast', -140, 370, heroS()), A('lyre', 440, 370, heroS('show', { hold: lyreHeld }), { o: 0 }), A('beastUp', 440, 370, heroS('up'), { o: 0 }), A('notes', 520, 170, floatNotes, { o: 0 }),
      A('petals', 0, 0, flowerRain(), { o: 0 }), A('w1', 300, 110, word('BRAVO!', '#f7d14a', .9), { o: 0, s: .2 })],
    steps: [walkIn(440),
      { at: 2300, say: 'Note Beast is in the COLOSSEUM in Rome! Fifty thousand people are watching!', snd: () => cheerSnd(0, 2.6) },
      { at: 5200, say: 'Emperor Titus asks: what will you do for us today?' },
      { at: 7600, say: 'Note Beast plays his lyre!', do: { ...swapTo('beast', 'lyre'), notes: { o: 1, ms: 500 } }, snd: () => { const m = [60, 64, 67, 72, 67, 64, 65, 69, 72, 77, 72, 69, 67, 71, 74, 79, 72]; m.forEach((n, k) => tone(n, k * .2, .4, .45)); } },
      { at: 11400, say: 'The emperor gives him a THUMBS UP!', do: swapTo('titus', 'titusUp'), snd: () => chord([60, 64, 67, 72], 0, 1.6) },
      { at: 13400, say: 'Flowers rain down! The best musician in Rome!', do: { ...swapTo('lyre', 'beastUp'), notes: { o: 0, ms: 400 }, petals: { o: 1, ms: 600 }, w1: { o: 1, s: 1, ms: 300 } }, snd: () => { cheerSnd(0, 2.6); grunt('happy', .4); } }] },

  aqueduct: { name: 'The aqueduct', back: () => whBack({ sky: ['#8fd0f2', '#fdf3d8'], sky0: jcloud(70, 30, 1.1) + jcloud(700, 16, .9), far: `${hillBand(250, '#b4c8a0', '#94ac80')}${templePic(820, 240, .55, '#c8502a')}${cypress(760, 250, 70)}${cypress(880, 250, 60)}${hillBand(300, '#a9c46a', '#7f9a48', 1)}<path d="M-10 336 C60 180 140 140 200 150 V336 Z" fill="#a8c47a" stroke="${BEAST_INK}" stroke-width="3"/>${olive(70, 300, 1)}${sheep(130, 330, 1.5)}`, ground: '#c9d99a' }),
    actors: () => [{ raw: aqBridge }, A('water', 0, 0, aqWater, { o: 0 }), A('fountain', 900, 400, fountain), A('spray', 900, 400, fountainSpray, { o: 0 }),
      A('folk', 0, 0, `${townsfolk(730, '#e0708a', '#5b2a14', 0)}${townsfolk(930, '#5fa0d0', '#3b2a1d', 1)}<g transform="translate(830 410)">${sName('The townspeople', 0)}</g>`),
      A('eng', 470, 380, engineer(['M-18 -126 L-40 -110 L-50 -90', 'M18 -126 L36 -104 L34 -80'])), A('engUp', 470, 380, engineer(['M-18 -126 L-40 -110 L-50 -90', 'M18 -126 L44 -150 L66 -170']), { o: 0 }),
      A('beast', -140, 380, heroS('up', { hold: `<g transform="translate(10 -12)">${keystone}</g>` })), A('beastUp', 300, 380, heroS('up'), { o: 0 }), A('stone', 310, 200, keystone, { o: 0 }),
      A('w1', 586, 70, word('THUNK!', '#f7d14a', .8), { o: 0, s: .2 })],
    steps: [walkIn(300),
      { at: 2300, say: 'The Romans are building an AQUEDUCT, a stone bridge that carries water to town.' },
      { at: 5000, say: 'But one stone is missing at the very top! Throw it up, Note Beast!', do: swapTo('eng', 'engUp') },
      { at: 7400, do: { ...swapTo('beast', 'beastUp'), stone: { o: 1, ms: 1 } } }, { at: 7420, do: { stone: { x: 586, y: AQ_Y, arc: 60, ms: 1100 } }, snd: () => whoosh(0) },
      { at: 8600, say: 'THUNK! A perfect fit!', do: { w1: { o: 1, s: 1, ms: 250 } }, snd: () => boom(0) },
      { at: 10400, say: 'Listen… here comes the water!', do: { w1: { o: 0, ms: 300 }, water: { o: 1, ms: 2400 } }, snd: () => { const a = audioReady(); if (a) noiseBurst(a.currentTime, 2.6, 500, 1400, .3, .6); } },
      { at: 13000, say: 'Water for the fountain! The whole town cheers!', do: { spray: { o: 1, ms: 400 } }, snd: () => { splashSnd(0); cheerSnd(.3, 2); grunt('happy', .5); } },
      { at: 15600, say: 'Some Roman aqueducts are still standing, two thousand years later!', snd: () => chord([60, 64, 67, 72, 76], 0, 2.2) }] },
};
