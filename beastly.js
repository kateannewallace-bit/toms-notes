/* Beastly Rhythms (Katie, 2026-12-20): Note Beast plays a rhythm on the aulos, the Greek double pipe, and Tom picks the bar of music
   that matches. Both pipes sound at once, so every note is a harmonic interval, from a minor 2nd to an octave, between Middle C and the G
   above the staff. The interval's name sits quietly underneath: Tom meets intervals while he works on rhythm.
   Later levels add bars, then 3/4, rests, dotted notes, 2/4, a little syncopation and 6/8, and mix in "which count does this note begin on?".

   The aulos follows Greek vase painting: two reed pipes held in a V, one in each hand, and the phorbeia, the leather band round the
   player's mouth and cheeks that steadies the lips (Red-figure aulos players, e.g. the Brygos Painter's cup, British Museum E 71;
   the "Elgin Amphora", Berlin Painter, British Museum 1837,0609.42). The finger patterns are only a picture, not a real fingering. */

/* ---------- the intervals: natural notes only, so no sharps or flats crowd the chords ---------- */
const BR_LOW = stepOf('C4'), BR_HIGH = stepOf('G5');
const BR_IVS = ['m2', 'M2', 'm3', 'M3', 'P4', 'TT', 'P5', 'm6', 'M6', 'm7', 'M7', 'P8'];
function brDyad(rand = Math.random) {
  for (let tries = 0; tries < 200; tries++) {
    const id = BR_IVS[Math.floor(rand() * BR_IVS.length)], [n, semi] = IVS[id];
    const lows = [];
    for (let s = BR_LOW; s + n <= BR_HIGH; s++) if (whiteMidi(s + n) - whiteMidi(s) === semi) lows.push(s);
    if (lows.length) { const s = lows[Math.floor(rand() * lows.length)]; return { id, lo: pitchOf(s), hi: pitchOf(s + n) }; }
  }
  return { id: 'M3', lo: 'C4', hi: 'E4' };
}
const brIvLabel = d => `${capital(ivName(d.id))}: ${d.lo[0]} and ${d.hi[0]}`;

/* ---------- the rhythms: whole bars, from simple to less simple ---------- */
// c: 1 quarters, halves, wholes · 2 eighth pairs · 3 rests · 4 dotted notes · 5 syncopation
const BR_BARS = {
  '4/4': [
    [1, ['q', 'q', 'q', 'q']], [1, ['h', 'h']], [1, ['q', 'q', 'h']], [1, ['h', 'q', 'q']], [1, ['q', 'h', 'q']], [1, ['w']],
    [2, ['e', 'e', 'q', 'q', 'q']], [2, ['q', 'q', 'e', 'e', 'q']], [2, ['q', 'e', 'e', 'q', 'q']], [2, ['e', 'e', 'e', 'e', 'h']], [2, ['h', 'e', 'e', 'e', 'e']], [2, ['q', 'e', 'e', 'h']],
    [3, ['q', 'rq', 'q', 'q']], [3, ['h', 'rq', 'q']], [3, ['q', 'q', 'rh']], [3, ['rq', 'q', 'q', 'q']],
    [4, ['q.', 'e', 'h']], [4, ['h', 'q.', 'e']], [4, ['q.', 'e', 'q.', 'e']], [4, ['q', 'q.', 'e', 'q']], [4, ['h.', 'q']],
    [5, ['e', 'q', 'e', 'q', 'q']], [5, ['q', 'e', 'q', 'e', 'q']], [5, ['e', 'q', 'e', 'h']], [5, ['e', 'q', 'e', 'e', 'q', 'e']],
  ],
  '3/4': [
    [1, ['q', 'q', 'q']], [1, ['h', 'q']], [1, ['q', 'h']], [1, ['h.']],
    [2, ['e', 'e', 'q', 'q']], [2, ['q', 'e', 'e', 'q']], [2, ['q', 'q', 'e', 'e']],
    [3, ['q', 'rq', 'q']], [3, ['h', 'rq']],
    [4, ['q.', 'e', 'q']], [4, ['q', 'q.', 'e']],
    [5, ['e', 'q', 'e', 'q']], [5, ['q', 'e', 'q', 'e']],
  ],
  '2/4': [
    [1, ['q', 'q']], [1, ['h']], [2, ['e', 'e', 'q']], [2, ['q', 'e', 'e']], [2, ['e', 'e', 'e', 'e']], [3, ['q', 'rq']], [4, ['q.', 'e']], [5, ['e', 'q', 'e']],
  ],
  '6/8': [
    [1, ['q.', 'q.']], [1, ['h.']], [2, ['q', 'e', 'q.']], [2, ['e', 'e', 'e', 'q.']], [2, ['q.', 'e', 'e', 'e']], [2, ['e', 'e', 'e', 'e', 'e', 'e']], [4, ['q', 'e', 'q', 'e']],
  ],
};
// Each level: how many bars, which time signatures, how complex, and whether "which count?" questions mix in (and with "and" counts).
const BR_LV = [
  null,
  { bars: [1, 1], meters: ['4/4'], c: 1 },
  { bars: [1, 1], meters: ['4/4'], c: 2, count: 'beat' },
  { bars: [2, 2], meters: ['4/4'], c: 2, count: 'beat' },
  { bars: [2, 2], meters: ['4/4', '3/4'], c: 2, count: 'beat' },
  { bars: [2, 2], meters: ['4/4', '3/4'], c: 3, count: 'beat' },
  { bars: [2, 3], meters: ['4/4', '3/4', '2/4'], c: 3, count: 'beat' },
  { bars: [2, 3], meters: ['4/4', '3/4'], c: 4, count: 'and' },
  { bars: [3, 3], meters: ['4/4', '3/4', '2/4'], c: 5, count: 'and' },
  { bars: [2, 2], meters: ['6/8'], c: 4, count: 'beat' },
  { bars: [3, 4], meters: ['4/4', '3/4', '2/4', '6/8'], c: 5, count: 'and' },
];
// The newest kind of bar shows up often; one syncopated bar at most, so it never piles up.
function brBar(meter, c, rand, used) {
  const bank = BR_BARS[meter].filter(([k]) => k <= c && !(k === 5 && used.sync));
  const fresh = bank.filter(([k]) => k === c), from = fresh.length && rand() < .45 ? fresh : bank;
  const [k, bar] = from[Math.floor(rand() * from.length)];
  if (k === 5) used.sync = true;
  return bar;
}
function brRhythm(L, rand) {
  const lv = BR_LV[L], meter = lv.meters[Math.floor(rand() * lv.meters.length)];
  const n = lv.bars[0] + Math.floor(rand() * (lv.bars[1] - lv.bars[0] + 1)), used = {};
  return { meter, bars: Array.from({ length: n }, () => brBar(meter, lv.c, rand, used)) };
}
const brKey = r => r.bars.map(b => b.join(' ')).join(' | ');
const brTime = m => m.split('/').map(Number);
const brUnit = m => m === '6/8' ? .5 : 1;

/* ---------- drawing the music: every note is the two-note chord ---------- */
function brStaff(r, d, o = {}) {
  const items = [];
  r.bars.forEach((b, bi) => {
    let at = 0;
    b.forEach((x, i) => {
      if (x[0] === 'r') items.push({ r: x.slice(1) });
      else items.push({ p: d.lo, p2: d.hi, d: x, cls: o.now && o.now[0] === bi && o.now[1] === i ? 'now' : '' });
      at += BEATS[x[0] === 'r' ? x.slice(1) : x];
      if (r.meter === '6/8' && Math.abs(at - 1.5) < .01 && items.at(-1).p) items.at(-1).beamBreak = true;
    });
    items.push({ bar: bi === r.bars.length - 1 ? 'end' : 1 });
  });
  const S = o.S || 10, w = o.width || Math.min(640, 120 + r.bars.length * 150);
  return staffSvg({ clef: 't', S, width: w, time: brTime(r.meter), items, lo: stepOf('C4'), hi: stepOf('A5'), cl: `rh br-staff ${r.bars.length > 1 ? 'br-long' : ''}` });
}

/* ---------- the sound: an antique double reed ---------- */
// Two pipes, one note each. A buzzy reed (sawtooth and square, a little out of tune with each other) through a nasal formant,
// with a breath of air at the start, a small scoop up into the pitch, and a slow, slightly uneven vibrato.
function reedTone(midi, when = 0, dur = .5, vol = .5) {
  const a = audioReady();
  if (!a) return;
  const f = 440 * Math.pow(2, (midi - 69) / 12), t0 = a.currentTime + when + .02, t1 = t0 + Math.max(.08, dur);
  soundingUntil = Math.max(soundingUntil, performance.now() + (when + dur + .3) * 1000);
  const out = a.createGain(), body = a.createBiquadFilter(), nasal = a.createBiquadFilter(), bright = a.createBiquadFilter(), hp = a.createBiquadFilter();
  hp.type = 'highpass'; hp.frequency.value = 180;
  body.type = 'peaking'; body.frequency.value = 1150; body.Q.value = 1.4; body.gain.value = 10;
  nasal.type = 'peaking'; nasal.frequency.value = 2750; nasal.Q.value = 2.2; nasal.gain.value = 5;
  bright.type = 'lowpass'; bright.frequency.value = 3800; bright.Q.value = .6;
  hp.connect(body); body.connect(nasal); nasal.connect(bright); bright.connect(out); out.connect(masterGain);
  const peak = vol * .16;
  out.gain.setValueAtTime(.0001, t0);
  out.gain.exponentialRampToValueAtTime(peak, t0 + .035);
  out.gain.setValueAtTime(peak, t1 - .05);
  out.gain.exponentialRampToValueAtTime(.0001, t1 + .06);
  const lfo = a.createOscillator(), lfoGain = a.createGain();
  lfo.frequency.value = 4.6 + Math.random() * .8; lfoGain.gain.setValueAtTime(0, t0); lfoGain.gain.linearRampToValueAtTime(9, t0 + .35);
  lfo.connect(lfoGain);
  for (const [type, cents, g] of [['sawtooth', 0, .6], ['square', 6, .35]]) {
    const os = a.createOscillator(), og = a.createGain();
    os.type = type; os.frequency.value = f;
    os.detune.setValueAtTime(cents - 35, t0); os.detune.linearRampToValueAtTime(cents, t0 + .06);  // the reed scoops up into the note
    lfoGain.connect(os.detune);
    og.gain.value = g; os.connect(og); og.connect(hp);
    os.start(t0); os.stop(t1 + .1); liveNodes.push(os);
  }
  // breath: a puff of filtered noise as the note starts
  const nb = a.createBuffer(1, Math.ceil(a.sampleRate * .12), a.sampleRate), nd = nb.getChannelData(0);
  for (let i = 0; i < nd.length; i++) nd[i] = (Math.random() * 2 - 1) * (1 - i / nd.length);
  const noise = a.createBufferSource(), nf = a.createBiquadFilter(), ng = a.createGain();
  noise.buffer = nb; nf.type = 'bandpass'; nf.frequency.value = 2200; nf.Q.value = .8; ng.gain.value = vol * .05;
  noise.connect(nf); nf.connect(ng); ng.connect(masterGain); noise.start(t0);
  lfo.start(t0); lfo.stop(t1 + .1);
  liveNodes.push(noise, lfo);
}

/* ---------- the picture: Note Beast with the aulos ---------- */
const BR_TILT = 19, BR_LEN = 232, BR_HOLES = [128, 154, 180, 206];
// How many finger holes are open, from the bell end up: the higher the note, the more are open.
const brLift = p => Math.round((stepOf(p) - BR_LOW) / (BR_HIGH - BR_LOW) * 4);
// One pipe, drawn along +y from the mouth, with the hand round it on the outside (-x).
function brPipe(lift) {
  const ring = y => `<rect x="-9" y="${y}" width="18" height="7" rx="2" fill="#c8962e"/>`;
  const holes = BR_HOLES.map(y => `<circle cx="0" cy="${y}" r="4" fill="#3a2414" stroke="none"/>`).join('');
  // The hand (redrawn 2026-12-20: Katie found the first one "puppet-like"). A real hand round a pipe: the back of the hand with a
  // knuckle bump for each finger, four tapered fingers of different lengths (the little finger shortest and thinnest) with a crease
  // at the middle joint and a nail, and the thumb wrapping round behind the pipe. A finger that's down lies over its hole; a lifted
  // finger tips up from its knuckle and hovers, so the hole shows.
  const skin = '#c98a5a', crease = '#8a5432', nail = '#f0c8a0';
  const LEN = [22, 25, 22, 15], W = [15, 15.5, 14, 12];
  const finger = (y, j, up) => {
    const L = LEN[j], w = W[j] / 2, tx = -28 + 28 + L - 10;  // the tip sits just past the far edge of the pipe
    const d = `M-30 ${y - w} C-16 ${y - w - 1} ${tx - 8} ${y - w + 1} ${tx} ${y - w + 2.5} C${tx + 6} ${y - w + 3} ${tx + 6} ${y + w + 1} ${tx} ${y + w + 1.5} C${tx - 8} ${y + w + 1} -16 ${y + w + 1} -30 ${y + w} Z`;
    return `<g class="br-fing${up ? ' lift' : ''}"><g transform="rotate(${up ? -34 : (j - 1.5) * 4} -30 ${y})"><path d="${d}" fill="${skin}"/>
      <path d="M-14 ${y - w + 2} c-2 ${w - 2} -2 ${w} 0 ${2 * w - 3}" fill="none" stroke="${crease}" stroke-width="1.8"/>
      <path d="M${tx - 7} ${y - w + 3.5} h5 c2.5 0 2.5 ${2 * w - 5} 0 ${2 * w - 5} h-5 z" fill="${nail}" stroke-width="1.5"/></g></g>`;
  };
  const fingers = BR_HOLES.map((y, j) => finger(y, j, j >= 4 - lift)).join('');
  // back of the hand: the wrist comes in from below the fingers, and each knuckle makes a bump along the pipe
  const knuckles = BR_HOLES.map((y, j) => `C-25 ${y - W[j] / 2 - 2} -25 ${y + W[j] / 2 + 2} -30 ${y + W[j] / 2 + 3}`).join(' ');
  const back = `<path d="M-30 ${BR_HOLES[0] - 12} ${knuckles} C-34 ${BR_HOLES[3] + 22} -42 ${BR_HOLES[3] + 34} -54 ${BR_HOLES[3] + 30} C-62 ${BR_HOLES[3] - 10} -60 ${BR_HOLES[0] + 10} -50 ${BR_HOLES[0] - 10} C-44 ${BR_HOLES[0] - 18} -36 ${BR_HOLES[0] - 18} -30 ${BR_HOLES[0] - 12} Z" fill="url(#hbFur)"/>`;
  // the thumb, round the back of the pipe, its tip peeking out on the far side above the first finger
  const thumb = `<path d="M-40 ${BR_HOLES[0] - 6} C-30 ${BR_HOLES[0] - 26} -4 ${BR_HOLES[0] - 30} 12 ${BR_HOLES[0] - 24} C18 ${BR_HOLES[0] - 20} 16 ${BR_HOLES[0] - 10} 9 ${BR_HOLES[0] - 10} C-6 ${BR_HOLES[0] - 12} -24 ${BR_HOLES[0] - 6} -32 ${BR_HOLES[0] + 2} Z" fill="${skin}"/>`;
  return `${thumb}<path d="M-6 0 L-7 20 L-8 ${BR_LEN - 22} C-10 ${BR_LEN - 10} -15 ${BR_LEN - 2} -16 ${BR_LEN} H16 C15 ${BR_LEN - 2} 10 ${BR_LEN - 10} 8 ${BR_LEN - 22} L7 20 L6 0 Z" fill="#d8b878"/>
    <path d="M-3 6 V${BR_LEN - 24}" stroke="#f3e2b8" stroke-width="3" fill="none"/>${ring(20)}${ring(60)}${ring(BR_LEN - 28)}${holes}
    ${back}${fingers}`;
}
// The whole scene. d is the interval; o.small draws a smaller copy for the lesson page.
function aulosScene(d, o = {}) {
  const rad = BR_TILT * Math.PI / 180, mx = 210, my = 218;
  // a point on a pipe (lx across it, ly along it) in the beast's own coordinates; side -1 is his right hand's pipe on our left
  const at = (side, ly, lx = 0) => [mx + side * 6 - side * lx * Math.cos(rad) + side * ly * Math.sin(rad), my + lx * Math.sin(rad) + ly * Math.cos(rad)];
  const [lhx, lhy] = at(-1, 170, -40), [rhx, rhy] = at(1, 170, -40);
  const HBfur = 'url(#hbFur)', ink = '#2a1a10';
  const limb = dd => `<path d="${dd}" fill="none" stroke="${ink}" stroke-width="48"/><path d="${dd}" fill="none" stroke="${HBfur}" stroke-width="40"/>`;
  const arms = `${limb(`M112 292 L62 352 L${lhx - 6} ${lhy + 4}`)}${limb(`M308 292 L358 352 L${rhx + 6} ${rhy + 4}`)}`;
  // the mouth: lips pursed on the two reeds, inside the phorbeia
  const mouth = `<path d="M196 214 C196 204 224 204 224 214 C224 226 196 226 196 214 Z" fill="#e0707a" stroke-width="3"/>`;
  const strap = `<path d="M140 196 C150 186 166 184 176 196 M280 196 C270 186 254 184 244 196" fill="none" stroke="#6b3e1e" stroke-width="10"/>
    <path d="M150 204 C170 216 190 218 210 218 C230 218 250 216 270 204 L272 220 C252 232 230 234 210 234 C190 234 168 232 148 220 Z" fill="#7a4a26" stroke-width="3"/>
    <path d="M156 214 C176 224 244 224 264 214" fill="none" stroke="#c8962e" stroke-width="2" stroke-dasharray="4 5"/>`;
  // The phorbeia's head strap (Katie, 2026-12-20: "the top straps are a good idea if you can make them look more naturalistic").
  // On the vases the mouth band hangs from a strap that runs up the cheeks and over the crown. Here it rises from a bronze ring
  // at each end of the band, follows the cheek in front of the ear, slips under the fringe at the temple (a curl of hair lies over it),
  // and crosses the curls between the horns: dark leather with a light edge and stitching.
  // Seen from the front, as on the vases: from a bronze ring at each end of the band a strap runs back along the cheek and round
  // behind the head under the ear; a second strap crosses the crown over his curls between the horns. Dark leather, a light edge, stitching.
  const leather = dd => `<path d="${dd}" fill="none" stroke="${ink}" stroke-width="13" stroke-linecap="round"/><path d="${dd}" fill="none" stroke="#6b3e1e" stroke-width="8" stroke-linecap="butt"/>
    <path d="${dd}" fill="none" stroke="#a06a3a" stroke-width="1.6" transform="translate(-1 -1.6)"/><path d="${dd}" fill="none" stroke="#d9b278" stroke-width="1.3" stroke-dasharray="3 4"/>`;
  const headStrap = `${leather('M151 207 C142 198 134 186 127 170')}${leather('M269 207 C278 198 286 186 293 170')}${leather('M138 80 C160 48 260 48 282 80')}
    ${[150, 270].map(cx => `<circle cx="${cx}" cy="207" r="6.5" fill="#c8962e" stroke-width="2.5"/><circle cx="${cx}" cy="207" r="2.5" fill="#7a5a1e" stroke="none"/>`).join('')}`;
  const lids = [168, 252].map(cx => `<path d="M${cx - 25} 139 C${cx - 18} 112 ${cx + 18} 112 ${cx + 25} 139 C${cx + 16} 147 ${cx - 16} 147 ${cx - 25} 139 Z" fill="${HBfur}"/><path d="M${cx - 20} 141 C${cx - 8} 150 ${cx + 8} 150 ${cx + 20} 141" fill="none" stroke="${ink}" stroke-width="4"/>`).join('');
  const pipes = `<g class="br-pipes"><g transform="translate(${mx - 6} ${my}) rotate(${BR_TILT})">${brPipe(brLift(d.lo))}</g>
    <g transform="translate(${mx + 6} ${my}) rotate(${-BR_TILT}) scale(-1 1)">${brPipe(brLift(d.hi))}</g></g>`;
  const over = `<g class="br-cheeks"><circle cx="150" cy="190" r="16" fill="url(#hbTan)" stroke-width="3"/><circle cx="270" cy="190" r="16" fill="url(#hbTan)" stroke-width="3"/></g>${headStrap}${strap}<g class="br-lids">${lids}</g>${arms}${pipes}`;
  const S = .74, X = 165, Y0 = 20, beast = heroBeast(X, Y0, S, 'happy', { noArms: true, mouth, over });
  // little notes that float out of the bells as each note sounds
  const bell = side => { const [x, y] = at(side, BR_LEN + 8); return [X + x * S, Y0 + y * S]; };
  const [b1x, b1y] = bell(-1), [b2x, b2y] = bell(1);
  const puff = (x, y, k) => `<g class="br-puff br-puff${k}" transform="translate(${x} ${y})"><g class="br-puff-in"><circle cx="0" cy="0" r="5" fill="${ink}"/><path d="M4.5 0 V-20 Q12 -16 14 -10" fill="none" stroke="${ink}" stroke-width="2.4"/></g></g>`;
  return `<svg class="aulos-scene" viewBox="0 0 640 368" role="img" aria-label="Note Beast playing the aulos, the Greek double pipe">${coverDefs(['#8fcbf0', '#f6efd8'])}
    <rect width="640" height="368" fill="url(#cvSky)"/>
    <path d="M0 250 C90 226 180 236 260 246 C360 258 470 220 640 236 V368 H0 Z" fill="#a9c48a"/><path d="M0 290 C140 276 300 284 640 272 V368 H0 Z" fill="#8fb070"/>
    <g stroke="${ink}" stroke-width="3">${doric(70, 290, 1.1)}${olive(560, 290, 1.4)}${cypress(612, 290, 130)}</g>
    <g class="br-body">${beast}</g>${puff(b1x - 8, b1y - 6, 1)}${puff(b2x + 8, b2y - 6, 2)}
    <g class="br-orator" aria-hidden="true"><g class="br-or-quiet">${demosthenesFig(80, 344, .9, { arms: ['M-18 -128 L-26 -98 L-24 -70', 'M18 -128 L26 -98 L24 -70'] })}</g>
      <g class="br-or-speak">${demosthenesFig(80, 344, .9, { mood: 'shout', arms: ['M-18 -128 L-26 -98 L-24 -70', 'M18 -128 L40 -140 L50 -166'] })}</g>
      <g class="br-say"><path d="M112 86 H202 C210 86 214 90 214 98 V132 C214 140 210 144 202 144 H136 L118 162 L124 144 H112 C104 144 100 140 100 132 V98 C100 90 104 86 112 86 Z" fill="#fff" stroke="${ink}" stroke-width="3"/><text class="br-say-t" x="157" y="129" text-anchor="middle">1</text></g>
      <text class="br-tag br-drum-tag" x="80" y="361" text-anchor="middle">Demosthenes</text></g>
    <g class="br-drummer" aria-hidden="true">${drumShepherd(560, 352, .78, { drum: 'play', tipsy: true })}<text class="br-tag br-drum-tag" x="560" y="362" text-anchor="middle">The shepherd’s drum</text></g>
    <text class="br-tag" x="14" y="26">Note Beast plays the aulos</text>
  </svg>`;
}
// While the pipes play: eyes close, cheeks puff, fingers lift, and a little note floats from a bell on every note.
let brTurn = 0;
function brOnNote(i) {
  const sc = document.querySelector('.aulos-scene');
  if (!sc) return;
  if (i < 0) { sc.classList.remove('playing'); return; }
  sc.classList.add('playing');
  const pf = sc.querySelector(`.br-puff${1 + (brTurn++ % 2)}`);
  if (pf) { pf.classList.remove('go'); void pf.getBoundingClientRect(); pf.classList.add('go'); }
}

/* ---------- playing it ---------- */
// how: 'plain' · 'metro' (a bar of ticks first, then ticks under it) · 'count' (a voice counting the beats, with "and"s when asked)
function brPlay(p, how) {
  freeSpeaker();
  const r = p.br, unit = brUnit(r.meter), [top] = brTime(r.meter);
  const lo = midiOf(p.dyad.lo), hi = midiOf(p.dyad.hi);
  const seq = r.bars.flat().map(x => x[0] === 'r' ? { beats: BEATS[x.slice(1)] / unit } : { midi: lo, midi2: hi, reed: true, beats: BEATS[x] / unit });
  const bpm = unit === .5 ? 138 : BEAT_BPM;
  const metro = how === 'plain' ? null : { perBar: top, count: how === 'count', ands: how === 'count' && p.ands };
  // With the metronome, the tipsy shepherd hops into the picture and beats it on his frame drum (Katie, 2026-12-20):
  // a deep boom on 1, a sharp slap on the other beats, his hand striking on each one.
  const sc = document.querySelector('.aulos-scene'), dr = sc?.querySelector('.br-drummer');
  const orator = sc?.querySelector('.br-orator'), sayT = sc?.querySelector('.br-say-t');
  sc?.classList.remove('metro', 'count');
  if (how === 'metro') {
    metro.hit = (w, down) => { drumHit(w, down ? 1 : .75, down); if (dr) seqTimers.push(setTimeout(() => { dr.classList.remove('hit'); void dr.getBoundingClientRect(); dr.classList.add('hit'); }, w * 1000)); };
    if (sc) { void sc.getBoundingClientRect(); sc.classList.add('metro'); }
  }
  // With counting, Demosthenes the great speaker walks in and calls out each count, his mouth wide and the word in a bubble (Katie, 2026-12-20).
  if (how === 'count') {
    metro.said = (n, w) => { if (orator) seqTimers.push(setTimeout(() => { if (sayT) { sayT.textContent = n === 7 ? 'and' : n; sayT.classList.toggle('small', n === 7); } orator.classList.add('speak'); setTimeout(() => orator.classList.remove('speak'), n === 7 ? 200 : 300); }, w * 1000)); };
    if (sc) { void sc.getBoundingClientRect(); sc.classList.add('count'); }
  }
  const lead = metro ? top * 60 / bpm : 0;
  const t = playSeq(seq, bpm, i => i === -1 ? brOnNote(-1) : seq[i].midi != null && brOnNote(i), metro);
  if (how !== 'plain' && sc) seqTimers.push(setTimeout(() => sc.classList.remove('metro', 'count'), (Math.ceil(t / (60 / bpm) / top - .001) * top * 60 / bpm) * 1000 + 500));
  return lead;
}
const brButtons = p => `<div class="rhythm-btns br-btns"><button class="start" data-act="br-plain">♪ Hear this rhythm</button><button class="ghost" data-act="br-metro">♪ Hear this rhythm with metronome</button><button class="ghost" data-act="br-count">♪ Hear this rhythm with counting</button></div>`;

/* ---------- the questions ---------- */
function beastlyProblem(p, it) {
  const L = it.br, lv = BR_LV[L];
  p.dyad = brDyad(rng);
  p.mode = 'choice';
  p.custom = 'beastly';
  if (it.kind === 'count') {
    // "Which count does this note begin on?" A note lights up; the counting button is there to help, not to test.
    const r = brRhythm(L, rng), unit = brUnit(r.meter), [top] = brTime(r.meter);
    const spots = [];
    r.bars.forEach((b, bi) => { let at = 0; b.forEach((x, i) => { if (x[0] !== 'r' && (lv.count === 'and' || Number.isInteger(at / (unit === .5 ? .5 : 1)))) spots.push([bi, i, at]); at += BEATS[x[0] === 'r' ? x.slice(1) : x]; }); });
    const [bi, i, at] = spots[Math.floor(rng() * spots.length)];
    const beat = at / unit, whole = Math.floor(beat), and = beat - whole > .001;
    const right = `${whole + 1}${and ? ' and' : ''}`;
    p.br = r; p.ands = lv.count === 'and';
    p.vis = brStaff(r, p.dyad, { now: [bi, i], S: 12 });
    p.prompt = 'Which count does the blue note begin on?';
    const all = [];
    for (let k = 1; k <= top; k++) { all.push(String(k)); if (p.ands && unit === 1) all.push(`${k} and`); }
    let opts = all.length <= 4 ? all : (() => { const at0 = all.indexOf(right), from = Math.max(0, Math.min(all.length - 4, at0 - 1 - Math.floor(rng() * 2))); return all.slice(from, from + 4); })();
    p.layout = 'nums';
    // an "and" answer shows its beat faded, in parentheses, so the "and" is what stands out (Katie, 2026-12-20)
    const andVis = t => t.endsWith(' and') ? `<span class="br-and"><span class="br-and-num">(${t.split(' ')[0]})</span> and</span>` : undefined;
    p.choices = opts.map(t => ({ t, vis: andVis(t), label: t, ok: t === right }));
    p.answerText = () => `Count along: the blue note begins on ${and ? `“(${whole + 1}) and”` : whole + 1}.${bi ? ' Each bar starts again on 1.' : ''}`;
    return;
  }
  // "Listen. Which bar of music did Note Beast play?" Three choices, the wrong ones only a bar different from the right one.
  const r = brRhythm(L, rng), opts = [r], seen = new Set([brKey(r)]);
  for (let tries = 0; opts.length < 3 && tries < 80; tries++) {
    const k = Math.floor(rng() * r.bars.length), k2 = tries > 40 ? Math.floor(rng() * r.bars.length) : k;
    const alt = { meter: r.meter, bars: r.bars.map((b, j) => j === k || j === k2 ? brBar(r.meter, lv.c, rng, { sync: r.bars.some(x => BR_BARS[r.meter].some(([c, y]) => c === 5 && y === x)) && j !== k }) : b) };
    if (!seen.has(brKey(alt))) { seen.add(brKey(alt)); opts.push(alt); }
  }
  p.br = r; p.ands = lv.count === 'and';
  p.prompt = 'Listen to Note Beast’s pipes. Which music did he play?';
  p.layout = 'vis';
  p.choices = shuffle(opts).map(o => ({ ok: o === r, vis: brStaff(o, p.dyad, { S: 10 }) }));
  p.answerText = () => 'Listen again and follow the notes with your finger.';
}
// The question's own picture and buttons, above the choices.
function beastlyBody(p) {
  const iv = `<p class="br-iv">(The two pipes play ${ivThe(p.dyad.id)}: ${p.dyad.lo[0]} and ${p.dyad.hi[0]})</p>`;
  if (p.item.kind === 'count') return `<div class="staff-wrap">${p.vis}</div>${brButtons(p)}${iv}`;
  return `<div class="br-scene">${aulosScene(p.dyad)}</div>${brButtons(p)}${iv}`;
}
// The lesson page for each level: Note Beast and his pipes first, then a sample of the new kind of rhythm.
function beastlyShow(L) {
  const d = { id: 'M3', lo: 'C4', hi: 'E4' };
  if (L === 1) return `<div class="br-scene">${aulosScene(d)}</div>`;
  const r = brRhythm(L, seeded(L * 97)), lv = BR_LV[L];
  return brStaff(r, d, { S: 11 });
}

/* ---------- the victory at the end of a round (Katie, 2026-12-20) ---------- */
// The victory revel's drummer: the shared shepherd from journeys2.js, tipsy, with his drum out, and a "hic!" now and then.
function tipsyShepherd(x, y, s = 1) {
  return `<g class="bv-tipsy">${drumShepherd(x, y, s, { drum: 'play', tipsy: true, cls: 'bv-drummer' })}
    <text class="bv-hic" x="${x + 34 * s}" y="${y - 200 * s}">hic!</text></g>`;
}
// Note Beast plays a merry tune on the aulos while satyrs, centaurs and dryads dance and drink wine with Silenus and Dionysus (Katie: "very very busy and fun"), as at a Dionysian revel on the vases
// (satyrs dancing with wine cups round a piper: e.g. the Brygos Painter's satyr cup, British Museum E 65).
function beastlyVictory() {
  const G = EGROUND, ink = BEAST_INK;
  const hop = (cls, body) => `<g class="bv-dance ${cls}">${body}</g>`;
  return `<svg class="bv-scene" viewBox="0 96 1000 324" role="img" aria-label="Note Beast plays the aulos while satyrs and centaurs dance">
    <defs><linearGradient id="bvSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6c48a"/><stop offset=".6" stop-color="#fbe3b4"/><stop offset="1" stop-color="#f6efd8"/></linearGradient></defs>
    <rect width="1000" height="420" fill="url(#bvSky)"/><circle cx="860" cy="170" r="40" fill="#ffe08a" opacity=".9"/>
    <path d="M0 300 C160 270 320 290 480 280 C660 268 820 250 1000 270 V420 H0 Z" fill="#b5c98e"/><path d="M0 ${G - 30} C300 ${G - 46} 700 ${G - 40} 1000 ${G - 34} V420 H0 Z" fill="#9cb878"/>
    <g stroke="${ink}" stroke-width="3">${vines(120, G - 30)}${vines(880, G - 30)}${amphora(458, G, .9)}${amphora(560, G, .8, '#b8582e')}</g>
    <g transform="translate(0 -48)">
      ${hop('bv-e', dryad(98, .62, ['#3f6a3a', '#5f8a4a', '#8fbf6a', '#f7d14a'], ''))}${hop('bv-c', centaur(214, .52, { coat: '#8a5a3a', cup: true }))}${hop('bv-b', satyr(314, .6, { armUp: true }))}
      ${hop('bv-a', satyr(578, .6, { cup: true }))}${hop('bv-d', centaur(800, .52, { coat: '#c9a070', hair: '#2a1a10', armUp: true }))}${hop('bv-e', dryad(962, .62, ['#4a5a2a', '#7a8a3a', '#c9c06a', '#f7a0c0'], ''))}
    </g>
    ${hop('bv-a', satyr(66, .8, { cup: true }))}${hop('bv-f', jg(180, G, .86, silenus()))}${hop('bv-b', satyr(292, .8, { armUp: true }))}${tipsyShepherd(404, G, .82)}
    <g class="bv-beast">${wholeBeast(500, G, 260, 'aulos').replace(beastLaurel(), '')}</g>
    ${hop('bv-f', dionysus(648, G, 1))}${hop('bv-c', centaur(790, .66, { cup: true }))}${hop('bv-d', centaur(935, .64, { coat: '#d9c9a8', hair: '#6b4a2a', armUp: true }))}
    ${[0, 1, 2, 3].map(k => `<g class="bv-note bv-n${k}" transform="translate(${452 + k * 30} ${G - 150})"><circle r="6" fill="${ink}"/><path d="M5 0 V-24 Q14 -19 16 -12" fill="none" stroke="${ink}" stroke-width="3"/></g>`).join('')}
    <g class="bv-tags">${etag(98, G - 214, 'A dryad')}${etag(214, G - 196, 'A centaur')}${etag(314, G - 222, 'A satyr')}${etag(578, G - 222, 'A satyr')}${etag(800, G - 196, 'A centaur')}${etag(962, G - 214, 'A dryad')}
    ${etag(66, G + 22, 'A satyr')}${etag(180, G + 22, 'Silenus')}${etag(292, G + 22, 'A satyr')}${etag(400, G + 22, 'A shepherd')}${etag(500, G + 22, 'Note Beast')}${etag(648, G + 22, 'Dionysus')}${etag(790, G + 22, 'A centaur')}${etag(935, G + 22, 'A centaur')}</g>
  </svg>`;
}
// The victory dance (Katie, 2026-12-20: "pounding frame drum" and "an antique Greek feel").
// The tune keeps to the notes of the old Greek Dorian mode, which runs down from E to E on the white keys, built from two
// matching four-note groups (E D C B and A G F E). It falls home by the half step F to E, the most Greek-sounding cadence.
// It dances in 7/8, counted 3 + 2 + 2, the limping step of Greek folk dances such as the kalamatianos (a modern dance,
// but the nearest living sound we have to the old revels). The low pipe drones on E with its fifth, B, as the aulos could.
const BV_TUNE = ('E5:q. D5:q C5:q B4:e C5:e D5:e C5:q B4:q A4:q. B4:q C5:e B4:e A4:q. G4:q F4:q ' +
  'E4:q. F4:e G4:e A4:q B4:e A4:e G4:e A4:q B4:q C5:q. B4:q A4:e G4:e F4:q. F4:e G4:e E4:q').split(' ').map(x => x.split(':'));
const BV_BAR = 7;  // eighths in a bar
function playVictory() {
  freeSpeaker();
  const e8 = 60 / 380;  // one eighth note
  hush();
  let t = .15;
  // the tune twice through
  for (let rep = 0; rep < 2; rep++) for (const [p, d] of BV_TUNE) {
    const len = BEATS[d] * 2 * e8;
    reedTone(midiOf(p), t, len * .88, .5);
    t += len;
  }
  const bars = Math.round((t - .15) / (BV_BAR * e8));
  // the shepherd's frame drum pounds out each 3 + 2 + 2 bar: a deep DOUM on 1, sharp teks on 4 and 6, soft taps between,
  // and a rattling run of hits leading into each new line of the tune
  for (let b = 0; b < bars; b++) {
    const at = .15 + b * BV_BAR * e8, lineEnd = b % 4 === 3;
    for (let k = 0; k < BV_BAR; k++) {
      const w = at + k * e8;
      if (k === 0) drumHit(w, 1, true);
      else if (k === 3 || k === 5) drumHit(w, .8);
      else if (lineEnd) drumHit(w, .35 + k * .08);
      else if (k === 2 || k === 6) drumHit(w, .25);
    }
  }
  drumHit(t, 1, true);  // one last big boom
  // the drone: the low pipe holds E with B above it, taking a breath every two bars
  for (let at = .15; at < t - .3; at += 2 * BV_BAR * e8) { reedTone(52, at, 2 * BV_BAR * e8 * .94, .26); reedTone(59, at, 2 * BV_BAR * e8 * .94, .13); }
  const sc = document.querySelector('.bv-scene');
  if (sc) { sc.classList.remove('playing'); void sc.getBoundingClientRect(); sc.classList.add('playing'); setTimeout(() => sc.classList.remove('playing'), t * 1000); }
}
// A goatskin frame drum: a low, round boom with the slap of a hand on the skin.
function drumHit(when = 0, vol = 1, deep = false) {
  const a = audioReady();
  if (!a) return;
  soundingUntil = Math.max(soundingUntil, performance.now() + (when + .5) * 1000);
  const t0 = a.currentTime + when + .02, os = a.createOscillator(), g = a.createGain();
  os.type = 'sine'; os.frequency.setValueAtTime(deep ? 120 : 190, t0); os.frequency.exponentialRampToValueAtTime(deep ? 52 : 95, t0 + (deep ? .25 : .1));
  g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime((deep ? .95 : .5) * vol, t0 + .006); g.gain.exponentialRampToValueAtTime(.0001, t0 + (deep ? .5 : .18));
  os.connect(g); g.connect(masterGain); os.start(t0); os.stop(t0 + .55);
  const nb = a.createBuffer(1, Math.ceil(a.sampleRate * .06), a.sampleRate), nd = nb.getChannelData(0);
  for (let i = 0; i < nd.length; i++) nd[i] = (Math.random() * 2 - 1) * (1 - i / nd.length);
  const n = a.createBufferSource(), f = a.createBiquadFilter(), ng = a.createGain();
  n.buffer = nb; f.type = 'bandpass'; f.frequency.value = deep ? 500 : 1400; f.Q.value = 1; ng.gain.value = (deep ? .2 : .4) * vol;
  n.connect(f); f.connect(ng); ng.connect(masterGain); n.start(t0);
  liveNodes.push(os, n);
}
const roundHadBeastly = () => sess?.probs?.some(q => q.topic === 'beastly' && q.mode === 'choice');
