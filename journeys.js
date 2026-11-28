/* The other journeys for Note Beast's notes-in-a-line game (Katie, 2026-11-28: Tom loves the High Seas pictures).
   Each round takes one at random, and none comes back until all have been taken (pickJourney in walk.js).
   The world is 4000 wide and slides left as the notes go by; a climb also slides down (rise > 0) so the path goes up
   under his feet, and a descent slides up (rise < 0). The traveler stays put on screen with his feet at GROUND. */

const GROUND = 252, SKIN = '#e8b98c', SKIN2 = '#c98f62';
// the path's height in the world at x, for a journey that rises (or falls) by `rise` over the trip
const pathY = (rise, x) => GROUND - rise * Math.max(0, Math.min(1, (x - 350) / 3000));

/* ---------- little pictures used by several journeys ---------- */
// s: a scale, or [sx, sy] to flip one way only
const jg = (x, y, s, body, cls = '') => `<g class="${cls}" transform="translate(${x} ${y}) scale(${Array.isArray(s) ? s.join(' ') : s})" stroke="${BEAST_INK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${body}</g>`;
const jcloud = (x, y, s = 1, fill = '#fff') => jg(x, y, s, `<path d="M0 30 Q-8 14 10 12 Q16 -4 36 4 Q52 -6 64 10 Q84 8 82 26 Q86 36 72 36 L8 36 Q-4 36 0 30 Z" fill="${fill}" stroke="#c9d6e2" stroke-width="2"/>`);
const cypress = (x, y, h = 80) => jg(x, y, 1, `<path d="M0 0 L0 -8" stroke="#5b3922" stroke-width="4"/><path d="M0 -${h} C10 -${h * .7} 12 -${h * .3} 8 -8 L-8 -8 C-12 -${h * .3} -10 -${h * .7} 0 -${h} Z" fill="#2f5d34"/>`);
const olive = (x, y, s = 1) => jg(x, y, s, `<path d="M0 0 C2 -14 -4 -22 2 -34" fill="none" stroke="#6b4a2a" stroke-width="6"/><path d="M-30 -38 C-34 -58 -6 -66 4 -56 C16 -70 40 -58 34 -40 C42 -28 20 -18 6 -26 C-6 -18 -28 -24 -30 -38 Z" fill="#8fa66a"/>`);
const laurelBush = (x, y, s = 1) => jg(x, y, s, `<path d="M-26 0 C-34 -20 -16 -40 0 -34 C14 -44 34 -26 26 0 Z" fill="#4f8a3a"/><path d="M-12 -14 l6 -6 M6 -22 l6 -6 M14 -8 l6 -6 M-18 -26 l6 -6" stroke="#2f5d34" stroke-width="3"/>`);
const rock = (x, y, s = 1, fill = '#a99f8f') => jg(x, y, s, `<path d="M-30 0 L-24 -20 L-6 -30 L14 -24 L28 -8 L30 0 Z" fill="${fill}"/><path d="M-6 -30 L0 -12 L14 -24" fill="none" stroke-width="1.5"/>`);
const columnPic = (x, y, h = 70, broken = false) => jg(x, y, 1, `<rect x="-12" y="-6" width="24" height="6" fill="#efe6d2"/><path d="M-8 -6 L-8 -${h} ${broken ? `L-2 -${h + 8} L4 -${h - 2} L8 -${h + 4}` : 'L8 -' + h} L8 -6 Z" fill="#f3ecd9"/>${broken ? '' : `<rect x="-12" y="-${h + 6}" width="24" height="6" fill="#efe6d2"/>`}<path d="M-3 -10 V-${h - 6} M3 -10 V-${h - 6}" stroke="#c9bda4" stroke-width="1.5"/>`);
const templePic = (x, y, s = 1, roof = '#f3ecd9') => jg(x, y, s, `<rect x="-60" y="-8" width="120" height="8" fill="#efe6d2"/>${Array.from({ length: 6 }, (_, k) => `<path d="M${-48 + k * 19} -8 V-52" stroke-width="5"/>`).join('')}<rect x="-60" y="-60" width="120" height="8" fill="#efe6d2"/><path d="M-64 -60 L0 -86 L64 -60 Z" fill="${roof}"/>`);
const sheep = (x, y, s = 1, flip = false) => jg(x, y, flip ? [-s, s] : s, `<path d="M-14 0 V-8 M10 0 V-8" stroke-width="3"/><path d="M-20 -10 C-24 -22 -10 -30 0 -26 C10 -32 24 -22 20 -10 C22 -2 -18 -2 -20 -10 Z" fill="#fbf8f0"/><ellipse cx="22" cy="-20" rx="7" ry="6" fill="#3b2a1d"/>`);
const goat = (x, y, s = 1) => jg(x, y, s, `<path d="M-14 0 V-12 M12 0 V-12" stroke-width="3"/><path d="M-20 -12 C-20 -24 14 -26 18 -14 C18 -8 -18 -6 -20 -12 Z" fill="#d8cbb4"/><path d="M16 -18 L26 -30 L32 -22 L24 -14 Z" fill="#d8cbb4"/><path d="M26 -30 C22 -40 30 -44 34 -36" fill="none" stroke-width="2.5"/>`);
const tripod = (x, y, s = 1) => jg(x, y, s, `<path d="M-14 0 L-4 -40 M14 0 L4 -40 M0 0 L0 -40" stroke="#b8902a" stroke-width="4"/><path d="M-20 -40 L20 -40 C18 -54 -18 -54 -20 -40 Z" fill="#d9b44a"/>`);
const lyre = (x, y, s = 1) => jg(x, y, s, `<path d="M-14 0 C-24 -16 -20 -36 -12 -44 M14 0 C24 -16 20 -36 12 -44" fill="none" stroke="#b8902a" stroke-width="4"/><path d="M-18 -36 L18 -36 M-14 0 L14 0" stroke="#b8902a" stroke-width="4"/><path d="M-6 -36 V0 M0 -36 V0 M6 -36 V0" stroke-width="1.2"/>`);
// steam rising from a crack in the rock
const vapor = (x, y, s = 1) => jg(x, y, s, `<path d="M-26 0 L-10 -4 L0 2 L12 -3 L26 1" fill="none" stroke-width="3"/><g class="vapor"><path d="M-6 -6 C-16 -20 4 -28 -6 -44 C-14 -56 2 -62 -4 -74" fill="none" stroke="#e7e2f0" stroke-width="6"/><path d="M8 -6 C0 -22 18 -28 8 -46" fill="none" stroke="#e7e2f0" stroke-width="5"/></g>`);
// a person, feet at (0, 0), about 75 tall: robe, head, hair; o.arms 'up' | 'side' | 'offer'; o.hat draws on the head; o.hold in the right hand
function person(x, y, o = {}) {
  const robe = o.robe || '#f3ecd9', skin = o.skin || SKIN, hair = o.hair || '#3b2a1d', s = (o.s || 1) * 1.3;  // a little under Note Beast's height
  const arm = { up: [[-10, -46, -22, -76], [10, -46, 22, -76]], side: [[-10, -46, -16, -22], [10, -46, 18, -24]], offer: [[-10, -46, -16, -22], [10, -46, 30, -50]] }[o.arms || 'side'];
  const hand = arm[1].slice(2);
  return jg(x, y, s, `${o.back || ''}<path d="M-16 0 L-12 -52 L12 -52 L16 0 Z" fill="${robe}"/>${o.sash ? `<path d="M-12 -52 L14 -20" stroke="${o.sash}" stroke-width="5"/>` : ''}
    ${arm.map(([a, b, c, d], k) => `<path class="${o.arms === 'up' ? `cheer-arm ${k ? 'r' : ''}` : ''}" d="M${a} ${b} L${c} ${d}" stroke="${skin}" stroke-width="6"/>`).join('')}
    <circle cx="0" cy="-64" r="11" fill="${skin}"/>${o.beard ? `<path d="M-9 -60 C-8 -46 8 -46 9 -60 C4 -56 -4 -56 -9 -60 Z" fill="${o.beard}"/>` : ''}
    <path d="M-11 -66 C-10 -80 10 -80 11 -66 C6 -72 -6 -72 -11 -66 Z" fill="${hair}"/>${o.longHair ? `<path d="M-11 -66 C-14 -56 -12 -48 -8 -46 M11 -66 C14 -56 12 -48 8 -46" stroke="${hair}" stroke-width="5" fill="none"/>` : ''}
    <circle cx="-4" cy="-65" r="1.7" fill="${BEAST_INK}" stroke="none"/><circle cx="4" cy="-65" r="1.7" fill="${BEAST_INK}" stroke="none"/><path d="M-4 -58 Q0 -55 4 -58" fill="none" stroke-width="1.8"/>
    ${o.hat || ''}<g transform="translate(${hand[0]} ${hand[1]})">${o.hold || ''}</g>`, o.cls || 'athenian');
}
const wreath = (c = '#4f8a3a') => `<path d="M-12 -70 C-6 -78 6 -78 12 -70" fill="none" stroke="${c}" stroke-width="4"/><path d="M-12 -70 l-4 -4 M-6 -75 l-3 -5 M6 -75 l3 -5 M12 -70 l4 -4" stroke="${c}" stroke-width="3"/>`;
const crown = c => `<path d="M-10 -73 L-10 -84 L-5 -78 L0 -86 L5 -78 L10 -84 L10 -73 Z" fill="${c || '#f3c94a'}"/>`;
const helmet = `<path d="M-12 -64 C-14 -82 14 -82 12 -64 L12 -60 L-12 -60 Z" fill="#c9a14a"/><path d="M-6 -80 C-2 -96 16 -96 18 -84 C10 -88 2 -86 -6 -80 Z" fill="#b8322a"/>`;
const wingedHat = `<path d="M-15 -70 L15 -70 C12 -82 -12 -82 -15 -70 Z" fill="#c9a14a"/><path d="M-14 -74 C-26 -82 -28 -90 -22 -92 C-20 -84 -16 -80 -12 -78 Z M14 -74 C26 -82 28 -90 22 -92 C20 -84 16 -80 12 -78 Z" fill="#fff"/>`;
const staffOf = (top, h = 60, c = '#8a5a2b') => `<path d="M0 ${h * .4} L0 -${h}" stroke="${c}" stroke-width="3.5"/><g transform="translate(0 -${h})">${top}</g>`;
const tridentTop = (c = '#c9a14a') => `<path d="M-10 0 L-10 -14 M0 4 L0 -18 M10 0 L10 -14 M-10 0 Q0 8 10 0" fill="none" stroke="${c}" stroke-width="3"/>`;
const bolt = `<path d="M6 -2 L-8 -22 L2 -22 L-6 -42 L12 -16 L2 -16 Z" fill="#f3c94a"/>`;
const owl = `<g transform="translate(-26 -48)"><ellipse cx="0" cy="0" rx="7" ry="9" fill="#a68a64"/><circle cx="-3" cy="-3" r="2.6" fill="#fff"/><circle cx="3" cy="-3" r="2.6" fill="#fff"/><path d="M-1 1 L1 1 L0 4 Z" fill="#c9a14a"/></g>`;
const caduceus = staffOf(`<circle cx="0" cy="0" r="4" fill="#c9a14a"/><path d="M-10 -2 C-6 -8 6 -8 10 -2" fill="none" stroke="#fff" stroke-width="3"/><path d="M-5 30 C5 24 -5 16 5 10 C-5 4 5 -2 -2 -4" fill="none" stroke="#3fa36b" stroke-width="2.5"/>`, 50, '#c9a14a');

/* ---------- Note Beast on foot, in profile, facing right (feet at GROUND) ---------- */
function walkerSvg(extra = '') {
  const ink = BEAST_INK, fur = BEAST_FUR, dark = BEAST_DARK;
  const leg = (cls, x0, x1) => `<g class="${cls}"><path d="M${x0} 196 L${x1} 244" stroke="${ink}" stroke-width="19"/><path d="M${x0} 196 L${x1} 244" stroke="${fur}" stroke-width="13"/><path d="M${x1 - 10} 242 L${x1 + 12} 242 L${x1 + 10} 252 L${x1 - 10} 252 Z" fill="${dark}"/></g>`;
  return `<g transform="translate(68 50) scale(.8)" stroke="${ink}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
    ${leg('leg-b', 312, 306)}
    <g class="arm-b"><path d="M308 142 L292 186" stroke="${ink}" stroke-width="17"/><path d="M308 142 L292 186" stroke="${dark}" stroke-width="11"/></g>
    <path d="M292 132 C282 152 286 184 298 206 L346 206 C356 180 352 150 340 128 Z" fill="${fur}"/>
    <path d="M300 150 C304 170 304 186 300 200 M330 150 C326 170 326 186 330 200" fill="none" stroke="${dark}" stroke-width="3"/>
    ${leg('leg-a', 334, 342)}
    ${beastProfileHead()}
    <g class="arm-a"><path d="M330 142 L352 184" stroke="${ink}" stroke-width="17"/><path d="M330 142 L352 184" stroke="${fur}" stroke-width="11"/></g>
    ${extra}
  </g>`;
}

/* ---------- sounds ---------- */
function noiseBurst(t0, len, f0, f1, vol, q = .9, type = 'bandpass') {
  const a = audioReady(); if (!a) return;
  const n = a.createBuffer(1, Math.ceil(a.sampleRate * len), a.sampleRate), d = n.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const src = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  src.buffer = n; f.type = type; f.Q.value = q;
  f.frequency.setValueAtTime(f0, t0); f.frequency.exponentialRampToValueAtTime(f1, t0 + len);
  g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + len * .2); g.gain.exponentialRampToValueAtTime(.0001, t0 + len);
  src.connect(f); f.connect(g); g.connect(masterGain); src.start(t0);
  liveNodes.push(src);
}
// two footsteps on rock
function footsteps(when = .35, echo = false) {
  const a = audioReady(); if (!a) return;
  for (const k of [0, .28]) {
    const t0 = a.currentTime + when + k;
    noiseBurst(t0, .12, 900, 200, .4, .7, 'lowpass');
    if (echo) noiseBurst(t0 + .16, .14, 700, 180, .12, .7, 'lowpass');
  }
  soundingUntil = Math.max(soundingUntil, performance.now() + (when + .8) * 1000);
}
// a wing beat
function whoosh(when = .35) {
  const a = audioReady(); if (!a) return;
  noiseBurst(a.currentTime + when, .5, 400, 1400, .35, 1.2);
  soundingUntil = Math.max(soundingUntil, performance.now() + (when + .6) * 1000);
}
// bubbles rising
function blub(when = .35) {
  const a = audioReady(); if (!a) return;
  [0, .11, .2].forEach((k, i) => {
    const t0 = a.currentTime + when + k, os = a.createOscillator(), g = a.createGain();
    os.type = 'sine'; os.frequency.setValueAtTime(300 + i * 80, t0); os.frequency.exponentialRampToValueAtTime(900 + i * 150, t0 + .08);
    g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(.18, t0 + .01); g.gain.exponentialRampToValueAtTime(.0001, t0 + .09);
    os.connect(g); g.connect(masterGain); os.start(t0); os.stop(t0 + .1); liveNodes.push(os);
  });
  soundingUntil = Math.max(soundingUntil, performance.now() + (when + .5) * 1000);
}
// Polyphemus bellowing: the bull's bellow, slowed right down into a giant's roar
function giantRoar(when = 0) {
  const a = audioReady(); if (!a) return;
  const buf = bellowBuffers.sad.filter(Boolean)[0];
  if (!buf) return grunt('sad', when);
  const src = a.createBufferSource(), g = a.createGain();
  src.buffer = buf; src.playbackRate.value = .6; g.gain.value = .9;
  src.connect(g); g.connect(masterGain); src.start(a.currentTime + when + .01); liveNodes.push(src);
  soundingUntil = Math.max(soundingUntil, performance.now() + (when + buf.duration / .6 + .3) * 1000);
}
// Triton's conch shell
function conch(when = 0) {
  const a = audioReady(); if (!a) return;
  const t0 = a.currentTime + when + .01, os = a.createOscillator(), lp = a.createBiquadFilter(), g = a.createGain();
  os.type = 'sawtooth'; os.frequency.setValueAtTime(196, t0); os.frequency.linearRampToValueAtTime(208, t0 + .3); os.frequency.setValueAtTime(208, t0 + 1.2); os.frequency.linearRampToValueAtTime(190, t0 + 1.6);
  lp.type = 'lowpass'; lp.frequency.value = 900;
  g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(.18, t0 + .2); g.gain.setValueAtTime(.18, t0 + 1.3); g.gain.exponentialRampToValueAtTime(.0001, t0 + 1.7);
  os.connect(lp); lp.connect(g); g.connect(masterGain); os.start(t0); os.stop(t0 + 1.8); liveNodes.push(os);
}
const sayIn = (id, text, ms = 1600) => { const el = document.getElementById(id); if (!el) return; el.textContent = text; el.classList.add('show'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('show'), ms); };

/* ---------- a ground that climbs or falls, with things placed on it ---------- */
function groundSvg(rise, fill, edge, from = -300, to = WORLD_W + 300) {
  const pts = [];
  for (let x = from; x <= to; x += 50) pts.push(`${x} ${pathY(rise, x).toFixed(1)}`);
  return `<path d="M${pts.join(' L')} L${to} ${GROUND + 360 + Math.abs(rise)} L${from} ${GROUND + 360 + Math.abs(rise)} Z" fill="${fill}" stroke="${edge}" stroke-width="3"/>`;
}
const on = (rise, x, dy = 0) => pathY(rise, x) + dy;

/* ========== Mount Parnassus: to the oracle at Delphi ========== */
const DELPHI_RISE = 380;
const dragon = (x, y) => jg(x, y, 1, `<path d="M-60 0 C-70 -20 -40 -30 -20 -22 C0 -14 20 -30 10 -44 C2 -56 -20 -50 -16 -38" fill="none" stroke="#3f7a3a" stroke-width="16"/><path d="M-60 0 C-70 -20 -40 -30 -20 -22 C0 -14 20 -30 10 -44 C2 -56 -20 -50 -16 -38" fill="none" stroke="#6fae4f" stroke-width="10"/>
  <path d="M-20 -60 C-34 -80 -10 -90 -6 -70 Z M-4 -60 C-6 -84 18 -84 12 -64 Z" fill="#c8e0a0"/>
  <path d="M-16 -38 C-20 -56 -2 -66 12 -58 L30 -52 C36 -48 34 -40 28 -40 L10 -36 C2 -32 -10 -30 -16 -38 Z" fill="#6fae4f"/>
  <path d="M14 -58 L16 -66 L20 -58 M2 -62 L2 -70 L8 -62" fill="#f3c94a"/><circle cx="12" cy="-50" r="3" fill="#fff"/><circle cx="13" cy="-50" r="1.5" fill="${BEAST_INK}"/><path d="M28 -42 L36 -40 M36 -40 l4 -3 M36 -40 l4 3" stroke="#b3261e" stroke-width="2"/>`, 'dragon');
const pythia = (x, y) => `${tripod(x, y, 1.2)}${person(x, y - 52, { robe: '#efe0f5', hair: '#3b2a1d', longHair: true, hat: wreath(), arms: 'up', s: .9, hold: `<path d="M0 0 L8 -22" stroke="#4f8a3a" stroke-width="3"/><path d="M4 -10 l6 -2 M6 -16 l6 -2" stroke="#4f8a3a" stroke-width="3"/>` })}`;
JOURNEYS.delphi = {
  title: 'Note Beast Climbs Mount Parnassus', aria: 'Note Beast climbing Mount Parnassus to the oracle at Delphi',
  sky: ['#9fd0f2', '#f6efd9'], sight: 'Delphi is in sight!', done: 'Note Beast reached the oracle at Delphi!', walker: true, rise: DELPHI_RISE,
  // the sun (Apollo's) and the twin peaks of Parnassus far away, staying put while the path climbs
  back: () => `<g class="sun"><circle cx="880" cy="56" r="30" fill="#f7d14a" stroke="#e0a82a" stroke-width="3"/>${Array.from({ length: 12 }, (_, k) => { const a = k * Math.PI / 6; return `<path d="M${880 + Math.cos(a) * 38} ${56 + Math.sin(a) * 38} L${880 + Math.cos(a) * 50} ${56 + Math.sin(a) * 50}" stroke="#e0a82a" stroke-width="4" stroke-linecap="round"/>`; }).join('')}</g>
    <path d="M380 300 L560 70 L620 120 L700 50 L900 300 Z" fill="#b9c4d8" stroke="#8e9ab0" stroke-width="3"/><path d="M540 96 L560 70 L580 94 Z M684 70 L700 50 L716 72 Z" fill="#fff"/>`,
  world: () => {
    const R = DELPHI_RISE, at = (x, dy = 0) => on(R, x, dy);
    return `${jcloud(300, 40)}${jcloud(1500, 20 - R * .35, .8)}${jcloud(2600, 30 - R * .7)}${jcloud(3500, 10 - R)}
      ${groundSvg(R, '#c7b38a', '#8c7a55')}
      ${olive(120, at(120))}${olive(560, at(560), .9)}${sheep(700, at(700))}${cypress(840, at(840))}
      ${person(1000, at(1000), { robe: '#fff', hat: wreath(), arms: 'up', hold: '' })}${person(1060, at(1060), { robe: '#f6e7c8', longHair: true, hat: wreath(), arms: 'offer', hold: lyre(0, 0, .5) })}
      ${laurelBush(1220, at(1220))}${rock(1330, at(1330))}
      ${rock(1560, at(1560), 1.6)}${dragon(1580, at(1580, -40))}
      ${cypress(1820, at(1820), 90)}${templePic(2060, at(2060), .55, '#e9d6b0')}<text x="2060" y="${at(2060, 24)}" text-anchor="middle" class="place-name small">Castalian Spring</text>
      <path d="M2000 ${at(2000, -6)} q30 -6 60 0 q30 6 60 0" fill="none" stroke="#5aa0e0" stroke-width="5"/>
      ${person(2300, at(2300), { robe: '#fff', beard: '#8a8a8a', hat: wreath(), arms: 'side', hold: staffOf('', 60) })}${laurelBush(2420, at(2420), .9)}
      ${vapor(2560, at(2560))}${tripod(2700, at(2700))}${vapor(2840, at(2840), .8)}${columnPic(2960, at(2960))}${columnPic(3010, at(3010), 70, true)}
      ${person(3120, at(3120), { robe: '#efe0f5', longHair: true, hat: wreath(), arms: 'up' })}${laurelBush(3240, at(3240))}
      <g transform="translate(3850 ${at(3850)})">${templePic(0, 0, 1.6, '#f3ecd9')}<text x="0" y="-148" text-anchor="middle" class="place-name">Delphi</text></g>`;
  },
  traveler: () => walkerSvg(),
  arrival: () => `${vapor(850, GROUND)}${pythia(850, GROUND)}
    ${person(700, GROUND, { robe: '#fff', hat: wreath(), arms: 'up' })}${person(760, GROUND, { robe: '#fff', beard: '#8a8a8a', hat: wreath(), arms: 'up' })}${person(950, GROUND, { robe: '#f6e7c8', longHair: true, hat: wreath(), arms: 'up' })}
    ${petalsSvg(['#4f8a3a', '#f3c94a', '#8fae55'])}${bubbleSvg('You know your notes!', 810, 250)}`,
  step: () => footsteps(),
};

/* ========== Mount Olympus: welcomed by the gods ========== */
const OLY_RISE = 430;
const eagle = (x, y) => jg(x, y, 1, `<path d="M-30 0 C-20 -12 -8 -10 0 -2 C8 -10 20 -12 30 0 C20 -4 10 -2 0 4 C-10 -2 -20 -4 -30 0 Z" fill="#5b3922"/><circle cx="0" cy="-2" r="4" fill="#fff"/>`, 'gull-fly');
const gods = (y, s = 1) => `
  ${person(660, y, { s, robe: '#ead6f2', hair: '#3b2a1d', longHair: true, hat: crown('#f3c94a'), arms: 'side', hold: staffOf(`<circle r="5" fill="#f3c94a"/>`, 50, '#c9a14a') })}
  ${person(740, y, { s: s * 1.12, robe: '#fff', hair: '#e6e6e6', beard: '#e6e6e6', hat: wreath('#c9a14a'), arms: 'up', hold: bolt })}
  ${person(800, y, { s, robe: '#d9e3f0', hair: '#3b2a1d', longHair: true, hat: helmet, arms: 'side', back: owl, hold: staffOf('<path d="M0 -10 L5 0 L-5 0 Z" fill="#c9c9c9"/>', 64, '#8a5a2b') })}
  ${person(860, y, { s, robe: '#9fd6c6', hair: '#4a6a7a', beard: '#4a6a7a', arms: 'side', hold: staffOf(tridentTop(), 64, '#c9a14a') })}
  ${person(920, y, { s, robe: '#f3d98a', hair: '#e0b34a', hat: wreath(), arms: 'offer', hold: lyre(0, 0, .6) })}
  ${person(975, y, { s, robe: '#cfe6f5', hair: '#7a4a2a', hat: wingedHat, arms: 'up', hold: caduceus })}`;
JOURNEYS.olympus = {
  title: 'Note Beast Climbs Mount Olympus', aria: 'Note Beast climbing Mount Olympus to meet the gods',
  sky: ['#7fbfee', '#fdf9ec'], sight: 'The top of Olympus is in sight!', done: 'The gods welcomed Note Beast to Olympus!', walker: true, rise: OLY_RISE,
  back: () => `<path d="M520 300 L700 40 L760 90 L820 30 L1000 300 Z" fill="#c4cbe0" stroke="#9aa3bd" stroke-width="3"/><path d="M680 70 L700 40 L722 72 Z M806 52 L820 30 L836 54 Z" fill="#fff"/>`,
  world: () => {
    const R = OLY_RISE, at = (x, dy = 0) => on(R, x, dy);
    return `${groundSvg(R, '#a7a08f', '#77705f')}
      ${cypress(150, at(150))}${cypress(200, at(200), 60)}${goat(420, at(420))}${olive(620, at(620))}${rock(800, at(800))}
      ${cypress(980, at(980), 90)}${cypress(1030, at(1030), 70)}${goat(1180, at(1180, -2))}${rock(1300, at(1300), 1.3)}
      ${eagle(1450, at(1450, -150))}${rock(1640, at(1640))}${goat(1820, at(1820))}${cypress(1960, at(1960), 60)}
      ${jcloud(2100, at(2100, -120), 1.2)}${rock(2280, at(2280), 1.4, '#b9b2a2')}${eagle(2480, at(2480, -170))}
      <path d="M2400 ${at(2400, -4)} l40 -8 l40 8" fill="none" stroke="#fff" stroke-width="6"/>
      ${jcloud(2650, at(2650, -60), 1.4)}${jcloud(2900, at(2900, -150), 1)}${rock(3000, at(3000), 1.2, '#c9c3b5')}
      ${[3150, 3260, 3380, 3500, 3640, 3780, 3920].map((x, k) => jcloud(x, at(x, -30 - (k % 2) * 30), 1.5)).join('')}
      ${[3700, 3800, 3900].map(x => columnPic(x, at(x), 90)).join('')}
      <text x="3850" y="${at(3850, -150)}" text-anchor="middle" class="place-name">Olympus</text>`;
  },
  traveler: () => walkerSvg(),
  front: () => `<g class="arrival-under">${[620, 720, 820, 920].map(x => jcloud(x, GROUND - 22, 1.5)).join('')}</g>`,
  arrival: () => `${gods(GROUND - 6)}${petalsSvg(['#f3c94a', '#fff', '#cfe6f5'])}${bubbleSvg('Welcome to Olympus!', 810, 250)}`,
  step: () => footsteps(),
};

/* ========== The cave of Polyphemus: escape! ========== */
const SHORE_X = 2150, CAVE_END = 1450;
const cyclops = (x, y, s, mode) => jg(x, y, s, `
  <path d="M-30 0 L-20 -70 M30 0 L18 -70" stroke="${BEAST_INK}" stroke-width="22"/><path d="M-30 0 L-20 -70 M30 0 L18 -70" stroke="#c98f62" stroke-width="16"/>
  <path d="M-44 -60 C-50 -130 50 -130 44 -60 Z" fill="#7a6a4a"/>
  ${mode === 'throw' ? `<path d="M30 -120 L56 -170" stroke="${BEAST_INK}" stroke-width="18"/><path d="M30 -120 L56 -170" stroke="#c98f62" stroke-width="12"/>` : `<path d="M34 -116 L70 -100" stroke="${BEAST_INK}" stroke-width="18"/><path d="M34 -116 L70 -100" stroke="#c98f62" stroke-width="12"/>`}
  <path d="M-34 -116 L-58 ${mode === 'throw' ? -84 : -150}" stroke="${BEAST_INK}" stroke-width="18"/><path d="M-34 -116 L-58 ${mode === 'throw' ? -84 : -150}" stroke="#c98f62" stroke-width="12"/>
  <circle cx="0" cy="-150" r="34" fill="#c98f62"/><path d="M-34 -156 C-30 -196 30 -196 34 -156 C20 -170 -20 -170 -34 -156 Z" fill="#3b2a1d"/>
  <path d="M-26 -136 C-20 -110 20 -110 26 -136 C14 -128 -14 -128 -26 -136 Z" fill="#3b2a1d"/>
  <circle cx="0" cy="-154" r="12" fill="#fff"/><circle cx="2" cy="-154" r="6" fill="${BEAST_INK}"/><path d="M-16 -170 L16 -166" stroke-width="5"/>
  <path d="M-12 -128 Q0 -136 12 -128" fill="none" stroke-width="3"/>`, `cyclops ${mode}`);
JOURNEYS.polyphemus = {
  title: 'Note Beast Escapes Polyphemus', aria: 'Note Beast running from the Cyclops Polyphemus, out of his cave and away in a ship',
  sky: ['#8fc7ec', '#f2e9d6'], sight: 'Open sea ahead!', done: 'Note Beast escaped from Polyphemus!',
  walkerAt: p => 350 + p * (WORLD_W - VIEW_W) < SHORE_X - 30,
  travelerKey: p => JOURNEYS.polyphemus.walkerAt(p) ? 'run' : 'row',
  traveler: p => JOURNEYS.polyphemus.walkerAt(p) ? walkerSvg() : `<g transform="translate(0 46)">${rowerSvg()}</g>`,
  world: () => {
    const sheepRow = [200, 330, 520, 760, 980].map((x, k) => sheep(x, GROUND, 1.1, k % 2)).join('');
    return `${jcloud(1900, 30)}${jcloud(2600, 50, .8)}${jcloud(3300, 26)}
      <rect x="${CAVE_END}" y="196" width="${WORLD_W - CAVE_END + 300}" height="40" fill="#9cc3dc"/>
      <path d="M${SHORE_X + 300} 200 C${SHORE_X + 500} 150 ${SHORE_X + 700} 150 ${SHORE_X + 900} 200 Z M3400 200 C3500 170 3640 166 3720 200 Z" fill="#b9c4a6" stroke="#8c9a7a" stroke-width="2.5"/>
      <path d="M${CAVE_END - 40} ${GROUND} L${SHORE_X + 60} ${GROUND} L${SHORE_X + 60} 300 L${CAVE_END - 40} 300 Z" fill="#e9d6a6" stroke="#c4ab78" stroke-width="3"/>
      <rect x="${SHORE_X - 40}" y="236" width="${WORLD_W - SHORE_X + 400}" height="80" fill="#4f8fc4"/>
      <path d="M${SHORE_X - 120} 248 L${SHORE_X + 40} 248" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/>
      <g class="cave"><path d="M-300 0 L${CAVE_END} 0 L${CAVE_END} 60 C${CAVE_END - 60} 90 ${CAVE_END - 40} 200 ${CAVE_END + 10} ${GROUND} L${CAVE_END + 10} 320 L-300 320 Z" fill="#5a5048"/>
        <path d="M-300 ${GROUND} L${CAVE_END + 10} ${GROUND}" stroke="#3b332c" stroke-width="3"/>
        <path d="M-300 40 C0 70 300 30 600 70 C900 100 1200 50 ${CAVE_END - 40} 80 L${CAVE_END - 60} 200 C1100 170 600 200 -300 180 Z" fill="#7a6e62"/>
        ${[120, 420, 760, 1100].map(x => `<path d="M${x} 72 l10 30 l10 -30 Z" fill="#5a5048" stroke="#3b332c" stroke-width="2"/>`).join('')}
        ${sheepRow}
        <g stroke="${BEAST_INK}" stroke-width="2.5"><rect x="600" y="${GROUND - 60}" width="90" height="8" fill="#a87b3a"/><rect x="600" y="${GROUND - 30}" width="90" height="8" fill="#a87b3a"/>${[610, 640, 670].map(x => `<circle cx="${x + 6}" cy="${GROUND - 70}" r="10" fill="#f3e3a0"/>`).join('')}<path d="M604 ${GROUND - 60} V${GROUND} M686 ${GROUND - 60} V${GROUND}" stroke-width="4"/></g>
        <text x="760" y="150" text-anchor="middle" class="place-name light">The Cyclops’ cave</text>
        ${rock(CAVE_END + 160, GROUND, 2.2, '#8a7f72')}</g>
      ${[2600, 3300].map(x => `<g class="far-ship" transform="translate(${x} 175) scale(.6)" stroke="${BEAST_INK}" stroke-width="3"><path d="M0 40 L170 40 C164 56 150 64 130 64 L30 64 C14 62 4 52 0 40 Z" fill="#5b3922"/><path d="M86 40 L86 -40" stroke-width="4"/><path d="M50 -36 L122 -36 L118 20 L54 20 Z" fill="#f3ecd9"/></g>`).join('')}`;
  },
  // Polyphemus: chasing just behind him in the cave and on the beach, then standing on the shore hurling boulders
  back: () => '',
  front: () => `<g id="giant-run" class="giant">${cyclops(110, 310, 1.2, 'run')}</g>
    <g id="giant-throw" class="giant" style="display:none">${rock(70, 300, 3, '#8a7f72')}${cyclops(90, 274, .95, 'throw')}</g>
    <text id="giant-roar" class="roar" x="150" y="70" text-anchor="middle">ROAR!</text>
    <g id="boulders"></g>
    <path class="waves" d="${Array.from({ length: 30 }, (_, k) => `M${k * 40 - 40} 262 q10 -8 20 0 t20 0`).join(' ')}" fill="none" stroke="#cfe6f5" stroke-width="3" style="opacity:var(--sea,0)"/>`,
  place: p => {
    const atSea = !JOURNEYS.polyphemus.walkerAt(p), run = document.getElementById('giant-run'), thr = document.getElementById('giant-throw');
    if (run) run.style.display = atSea ? 'none' : '';
    if (thr) thr.style.display = atSea ? '' : 'none';
    document.querySelector('.voyage')?.style.setProperty('--sea', atSea ? 1 : 0);
  },
  onStep: p => {
    if (walk.phase !== 'play') return;
    if (!JOURNEYS.polyphemus.walkerAt(p)) throwBoulder();
    else if (walk.i % 4 === 0) { sayIn('giant-roar', 'ROAR!'); if (!hearing()) giantRoar(.5); }
  },
  wrong: () => { sayIn('giant-roar', 'ROAR!'); giantRoar(.2); },
  arrival: () => `<g transform="translate(720 182) scale(.8)" stroke="${BEAST_INK}" stroke-width="3"><path d="M0 40 L240 40 C230 60 210 70 180 70 L40 70 C18 68 6 56 0 40 Z" fill="#5b3922"/><path d="M120 40 L120 -60" stroke-width="5"/><path d="M76 -56 L170 -56 L164 20 L82 20 Z" fill="#f3ecd9"/><path d="M82 -14 L164 -14" stroke="#b8322a" stroke-width="6"/></g>
    ${person(750, 216, { s: .6, robe: '#e7c3c3', hair: '#3b2a1d', beard: '#3b2a1d', arms: 'up', cls: 'athenian a2' })}${person(890, 216, { s: .6, robe: '#cfe6f5', arms: 'up', cls: 'athenian a3' })}
    ${bubbleSvg('We escaped!', 820, 200)}`,
  arrive: () => { sayIn('giant-roar', 'Come back!', 4000); giantRoar(1); },
  step: () => {},
};
// A boulder flies from the giant's hand and splashes down near the boat (always a miss).
function throwBoulder() {
  const box = document.getElementById('boulders');
  if (!box) return;
  const land = 520 + Math.random() * 300, side = Math.random() < .5 ? -1 : 1, path = `M150 60 Q${(150 + land) / 2} ${-60 - Math.random() * 40} ${land} 246`;
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  g.innerHTML = `<g>${jg(0, 0, .55, '<path d="M-30 0 L-24 -20 L-6 -30 L14 -24 L28 -8 L30 0 Z" fill="#8a7f72"/>')}<animateMotion dur="1.1s" fill="freeze" begin="indefinite" path="${path}"/></g>`;
  box.appendChild(g);
  g.querySelector('animateMotion')?.beginElement?.();
  if (!hearing()) whoosh(.1);
  setTimeout(() => {
    g.innerHTML = `<g class="splash-up"><ellipse cx="${land}" cy="246" rx="30" ry="8" fill="#fff"/><path d="M${land - 20} 244 l-8 -30 M${land} 240 l0 -40 M${land + 20} 244 l8 -30" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>`;
    if (!hearing()) splash(0);
  }, 1100);
  setTimeout(() => g.remove(), 2000);
}

/* ========== Pegasus: flying to a party with the Chimera ========== */
function pegasusSvg() {
  const ink = BEAST_INK, white = '#f7f5ef', fur = BEAST_FUR, dark = BEAST_DARK;
  return `<g stroke="${ink}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
    <g class="wing far-wing"><path d="M300 150 C270 90 230 60 180 50 C200 74 196 86 214 96 C196 100 204 114 222 118 C210 126 226 140 250 146 Z" fill="#e9e6dc"/></g>
    <path d="M248 168 C220 168 200 186 190 208 C210 200 226 190 246 184 Z" fill="#e6d7a8"/>
    <path d="M274 190 C262 206 250 214 236 216 M290 194 C284 212 276 222 262 228" fill="none" stroke-width="7"/>
    <ellipse cx="320" cy="176" rx="80" ry="30" fill="${white}"/>
    <path d="M362 190 C380 206 396 210 410 204 M378 184 C394 196 410 196 420 188" fill="none" stroke-width="7"/>
    <path d="M366 168 C380 140 392 118 408 104 L428 116 C416 134 404 156 396 180 Z" fill="${white}"/>
    <path d="M404 100 C410 86 430 84 444 98 L460 118 C464 128 454 134 446 130 L428 122 Z" fill="${white}"/>
    <path d="M414 92 L416 76 L426 90 Z" fill="${white}"/><circle cx="432" cy="104" r="3" fill="${ink}"/>
    <path d="M404 100 C392 110 382 130 372 150 C378 132 380 118 396 98 Z" fill="#e6d7a8"/>
    <path d="M296 118 C290 134 292 150 298 162 L340 162 C346 146 342 130 334 118 Z" fill="${fur}"/>
    <path d="M318 158 L328 200" stroke="${ink}" stroke-width="17"/><path d="M318 158 L328 200" stroke="${fur}" stroke-width="11"/>
    <g transform="translate(-8 -18)">${beastProfileHead()}</g>
    <path d="M330 128 L380 140" stroke="${ink}" stroke-width="16"/><path d="M330 128 L380 140" stroke="${fur}" stroke-width="10"/>
    <g class="wing near-wing"><path d="M310 158 C300 96 270 56 220 36 C236 64 230 76 248 90 C228 92 236 108 254 112 C240 118 254 134 278 140 Z" fill="#fff"/><path d="M262 80 L290 120 M248 100 L284 136" fill="none" stroke="#c9c4b4" stroke-width="2"/></g>
  </g>`;
}
const shepherd = (x, y) => person(x, y, { robe: '#c9b48a', hair: '#5b3922', beard: '#5b3922', arms: 'side', s: .7, hold: `<path d="M0 18 L0 -40 C0 -52 12 -52 12 -42" fill="none" stroke="#8a5a2b" stroke-width="3.5"/>` });
// The Chimera (Katie, 2026-11-28: the first one was too simple to recognize): a lion with a big mane at the front, a goat's head
// rising from the middle of its back, and a tail that is a snake with its own head. All three heads wear party hats.
function chimeraSvg(x, y) {
  const ink = BEAST_INK, coat = '#d99a4a', belly = '#ecc184', mane = '#a85a22', maneLt = '#c97a32', goat = '#ece4d0', snake = '#5f9a4a', snakeLt = '#a8d08a';
  const hat = (hx, hy, c, tilt = 0) => `<g transform="rotate(${tilt} ${hx} ${hy})"><path d="M${hx - 10} ${hy} L${hx} ${hy - 28} L${hx + 10} ${hy} Z" fill="${c}"/><path d="M${hx - 5} ${hy - 9} L${hx + 6} ${hy - 13}" stroke="#fff" stroke-width="3"/><circle cx="${hx}" cy="${hy - 29}" r="4.5" fill="#fff"/></g>`;
  const leg = (lx, back) => `<path d="M${lx - 11} -40 C${lx - 14} ${back ? -24 : -20} ${lx - 10} -12 ${lx - 10} -6 L${lx + 10} -6 C${lx + 10} -16 ${lx + 12} -28 ${lx + 11} -40 Z" fill="${coat}"/>
    <path d="M${lx - 13} 0 C${lx - 14} -8 ${lx + 12} -10 ${lx + 14} 0 Z" fill="${belly}"/><path d="M${lx - 4} -3 v3 M${lx + 3} -3 v3" stroke-width="2"/>`;
  // a spiky ring of mane around the lion's face, centered on (cx, cy)
  const maneRing = (cx, cy, r, n, fill) => { let d = ''; for (let k = 0; k < n; k++) { const a0 = k / n * 2 * Math.PI, a1 = (k + .5) / n * 2 * Math.PI; d += `${k ? 'L' : 'M'}${(cx + Math.cos(a0) * r * .72).toFixed(1)} ${(cy + Math.sin(a0) * r * .72).toFixed(1)} L${(cx + Math.cos(a1) * r).toFixed(1)} ${(cy + Math.sin(a1) * r).toFixed(1)} `; } return `<path d="${d}Z" fill="${fill}"/>`; };
  return jg(x, y, 1, `
    <!-- the snake tail, with its own head -->
    <path d="M-74 -58 C-104 -52 -118 -78 -100 -96 C-86 -110 -96 -130 -116 -126" fill="none" stroke="${ink}" stroke-width="17"/>
    <path d="M-74 -58 C-104 -52 -118 -78 -100 -96 C-86 -110 -96 -130 -116 -126" fill="none" stroke="${snake}" stroke-width="11"/>
    <path d="M-92 -62 l4 -5 M-106 -74 l5 -3 M-100 -94 l5 2 M-96 -114 l5 2" stroke="${snakeLt}" stroke-width="3"/>
    <path d="M-116 -126 C-128 -142 -150 -138 -152 -126 C-154 -116 -140 -110 -126 -116 Z" fill="${snake}"/>
    <circle cx="-138" cy="-129" r="3.5" fill="#f3c94a"/><circle cx="-138" cy="-129" r="1.6" fill="${ink}" stroke="none"/>
    <path d="M-152 -124 L-164 -122 M-164 -122 l-6 -4 M-164 -122 l-6 4" stroke="#b3261e" stroke-width="2"/>
    ${hat(-134, -138, '#f3c94a', -15)}
    <!-- back legs, the body, front legs -->
    ${leg(-50, true)}${leg(-30, true)}
    <path d="M-76 -56 C-84 -86 -52 -98 -14 -96 C24 -100 56 -94 66 -76 C72 -58 62 -40 42 -38 L-54 -38 C-72 -40 -80 -46 -76 -56 Z" fill="${coat}"/>
    <path d="M-40 -46 C-20 -38 20 -38 40 -46" fill="none" stroke="${belly}" stroke-width="8"/>
    <path d="M-66 -70 C-58 -60 -48 -56 -40 -58 M-20 -88 C-16 -80 -8 -78 0 -80" fill="none" stroke="#b9792f" stroke-width="2.5"/>
    ${leg(34, false)}${leg(54, false)}
    <!-- the goat's head, on a neck rising from the middle of the back -->
    <path d="M-16 -90 C-20 -112 -14 -128 -2 -140 L12 -134 C6 -122 4 -106 8 -92 Z" fill="${goat}"/>
    <path d="M-8 -150 C-20 -176 -40 -178 -46 -164 C-36 -170 -26 -164 -18 -148 Z M2 -152 C-4 -180 -22 -188 -30 -176 C-20 -178 -10 -170 -6 -150 Z" fill="#b8a888"/>
    <path d="M-12 -148 C-10 -160 10 -164 20 -150 L30 -132 C32 -124 24 -120 18 -124 L4 -130 C-6 -130 -14 -138 -12 -148 Z" fill="${goat}"/>
    <path d="M-12 -146 C-22 -150 -26 -142 -18 -138 Z" fill="${goat}"/>
    <path d="M14 -124 C14 -112 20 -106 24 -110 C24 -116 22 -120 20 -124 Z" fill="#d8ccb0"/>
    <ellipse cx="6" cy="-145" rx="4.5" ry="3.5" fill="#f3c94a"/><path d="M3 -145 h6" stroke-width="2"/>
    <circle cx="27" cy="-130" r="1.8" fill="${ink}" stroke="none"/>
    ${hat(-4, -164, '#5aa0e0', -8)}
    <!-- the lion's head: a big spiky mane, round ears, muzzle, whiskers and a friendly grin -->
    ${maneRing(82, -92, 50, 18, mane)}${maneRing(82, -92, 40, 16, maneLt)}
    <circle cx="68" cy="-118" r="8" fill="${coat}"/><circle cx="98" cy="-118" r="8" fill="${coat}"/><circle cx="68" cy="-118" r="3.5" fill="${mane}" stroke="none"/><circle cx="98" cy="-118" r="3.5" fill="${mane}" stroke="none"/>
    <circle cx="84" cy="-92" r="25" fill="#e9b064"/>
    <ellipse cx="88" cy="-80" rx="15" ry="11" fill="#f6dcb0"/>
    <path d="M82 -88 L94 -88 L88 -81 Z" fill="#5b3922"/>
    <path d="M88 -81 V-76 M88 -76 C84 -70 78 -72 76 -75 M88 -76 C92 -70 98 -72 100 -75" fill="none" stroke-width="2.5"/>
    <path d="M80 -74 l2 5 l2 -5 M92 -74 l2 5 l2 -5" fill="#fff" stroke-width="1.5"/>
    <circle cx="74" cy="-98" r="4.5" fill="#fff"/><circle cx="96" cy="-98" r="4.5" fill="#fff"/><circle cx="75" cy="-98" r="2.4" fill="${ink}" stroke="none"/><circle cx="97" cy="-98" r="2.4" fill="${ink}" stroke="none"/>
    <path d="M68 -106 Q74 -110 80 -106 M90 -106 Q96 -110 102 -106" fill="none" stroke-width="2.5"/>
    <path d="M100 -82 L118 -86 M100 -78 L118 -76 M76 -82 L60 -86 M76 -78 L60 -76" stroke-width="1.5"/>
    ${hat(84, -132, '#e0517a', 6)}`, 'chimera');
}
JOURNEYS.pegasus = {
  title: 'Note Beast Flies on Pegasus', aria: 'Note Beast riding the winged horse Pegasus over Greece to a party with the Chimera',
  sky: ['#86c3ee', '#fdf3df'], sight: 'The Chimera’s hill is in sight!', done: 'Note Beast and the Chimera had a party!',
  world: () => {
    const hills = Array.from({ length: 12 }, (_, k) => { const x = -200 + k * 380; return `<path d="M${x} 300 C${x + 80} ${236 - (k % 3) * 14} ${x + 260} ${236 - (k % 2) * 18} ${x + 420} 300 Z" fill="${k % 2 ? '#a8c47a' : '#93b468'}" stroke="#6f8f4a" stroke-width="2.5"/>`; }).join('');
    return `${[120, 700, 1300, 1900, 2500, 3100, 3700].map((x, k) => jcloud(x, 20 + (k % 3) * 18, .9)).join('')}
      ${hills}
      <path d="M-200 292 C200 280 500 296 900 286 S1600 296 2000 288" fill="none" stroke="#5aa0e0" stroke-width="7"/>
      ${olive(220, 270, .6)}${sheep(380, 276, .7)}${sheep(420, 280, .7, true)}${shepherd(470, 282)}
      ${templePic(820, 262, .5)}${cypress(900, 268, 50)}${cypress(930, 270, 40)}
      ${[1180, 1230, 1280].map((x, k) => `<g transform="translate(${x} ${262 + k * 4})" stroke="${BEAST_INK}" stroke-width="2"><rect x="0" y="0" width="34" height="22" fill="#efe6d2"/><path d="M-4 2 L17 -10 L38 2 Z" fill="#c8743c"/></g>`).join('')}
      ${olive(1500, 272, .7)}${goat(1640, 276, .8)}${shepherd(1720, 280)}${sheep(1780, 276, .7)}
      ${templePic(2100, 258, .6)}${cypress(2200, 270, 50)}${olive(2400, 270, .6)}${sheep(2560, 278, .7)}${sheep(2600, 276, .7, true)}
      ${columnPic(2820, 276, 40)}${columnPic(2850, 276, 40, true)}${olive(3000, 270, .7)}${shepherd(3150, 280)}${goat(3220, 278, .8)}
      ${templePic(3420, 262, .5)}`;
  },
  traveler: () => `<g transform="translate(-10 -20)">${pegasusSvg()}</g>`,
  arrival: () => `<path d="M600 300 C680 240 880 236 1000 280 L1000 300 Z" fill="#a8c47a" stroke="#6f8f4a" stroke-width="2.5"/><g class="balloons-up">${['#e0517a', '#f3c94a', '#5aa0e0', '#9b6bd1'].map((c, k) => `<g transform="translate(${700 + k * 70} ${150 - (k % 2) * 30})"><path d="M0 14 C-2 30 4 40 0 60" fill="none" stroke="${BEAST_INK}" stroke-width="1.5"/><ellipse cx="0" cy="0" rx="13" ry="16" fill="${c}" stroke="${BEAST_INK}" stroke-width="2"/></g>`).join('')}</g>
    <g transform="translate(810 288) scale(1.2) translate(-810 -288)">${chimeraSvg(810, 288)}</g>
    
    ${petalsSvg(['#e0517a', '#f3c94a', '#5aa0e0', '#9b6bd1'])}${bubbleSvg('Party time!', 640, 180)}`,
  step: () => whoosh(),
};

/* ========== Down into the sea, to Poseidon ========== */
const SEA_DROP = -330;
const fish = (x, y, s = 1, c = '#f3a33a', flip = false) => jg(x, y, flip ? [-s, s] : s, `<path d="M-14 0 C-6 -10 10 -10 16 0 C10 10 -6 10 -14 0 Z M-14 0 L-24 -8 L-24 8 Z" fill="${c}"/><circle cx="9" cy="-2" r="1.8" fill="${BEAST_INK}"/>`, 'fishy');
const seaweed = (x, y, h = 70, c = '#3f8a4a') => jg(x, y, 1, `<path class="sway" d="M0 0 C-12 -${h * .3} 12 -${h * .5} 0 -${h * .7} C-10 -${h * .85} 6 -${h} 2 -${h}" fill="none" stroke="${c}" stroke-width="7"/>`);
const coral = (x, y, c = '#e0607a') => jg(x, y, 1, `<path d="M0 0 V-30 M0 -16 L-14 -30 V-42 M0 -20 L12 -34 V-46 M-14 -30 L-22 -38" fill="none" stroke="${c}" stroke-width="8"/>`);
const octopus = (x, y) => jg(x, y, 1, `<path d="M-20 -10 C-30 0 -36 10 -30 14 M-8 -8 C-12 6 -10 14 -4 16 M6 -8 C10 6 8 14 14 16 M18 -10 C28 0 34 10 28 14" fill="none" stroke="#9b6bd1" stroke-width="7"/><path d="M-22 -10 C-26 -46 26 -46 22 -10 Z" fill="#9b6bd1"/><circle cx="-8" cy="-24" r="4" fill="#fff"/><circle cx="8" cy="-24" r="4" fill="#fff"/><circle cx="-7" cy="-24" r="2" fill="${BEAST_INK}"/><circle cx="9" cy="-24" r="2" fill="${BEAST_INK}"/>`);
const turtle = (x, y) => jg(x, y, 1, `<path d="M-30 4 L-44 14 M28 4 L40 16 M-22 -12 L-36 -22 M22 -12 L34 -24" stroke="#5f9a4a" stroke-width="8"/><ellipse cx="0" cy="-4" rx="30" ry="18" fill="#8a6a3a"/><path d="M-14 -14 L0 -20 L14 -14 L14 4 L0 10 L-14 4 Z" fill="none" stroke-width="2"/><path d="M28 -6 C40 -12 50 -4 44 4 C40 8 32 4 28 -6 Z" fill="#5f9a4a"/><circle cx="42" cy="-4" r="1.8" fill="${BEAST_INK}"/>`, 'fishy');
const jelly = (x, y) => jg(x, y, 1, `<path d="M-16 0 C-16 -24 16 -24 16 0 Z" fill="#f2c4e0" fill-opacity=".85"/><path d="M-10 0 q4 10 0 20 M0 0 q-4 12 0 24 M10 0 q4 10 0 20" fill="none" stroke="#d98ab8" stroke-width="2.5"/>`, 'bob-slow');
const seahorse = (x, y) => jg(x, y, 1, `<path d="M0 -40 C10 -40 14 -30 6 -24 C14 -16 14 -2 4 4 C-4 10 -2 20 6 18" fill="none" stroke="#f3a33a" stroke-width="8"/><path d="M0 -40 L10 -36" stroke="#f3a33a" stroke-width="5"/><circle cx="2" cy="-38" r="1.5" fill="${BEAST_INK}"/>`, 'bob-slow');
const crab = (x, y) => jg(x, y, 1, `<path d="M-16 0 l-8 6 M-10 0 l-6 8 M16 0 l8 6 M10 0 l6 8" stroke="#d9534f" stroke-width="3"/><ellipse cx="0" cy="-4" rx="18" ry="10" fill="#d9534f"/><path d="M-16 -8 L-24 -20 M16 -8 L24 -20" stroke="#d9534f" stroke-width="4"/><circle cx="-24" cy="-22" r="5" fill="#d9534f"/><circle cx="24" cy="-22" r="5" fill="#d9534f"/><circle cx="-5" cy="-14" r="2" fill="${BEAST_INK}"/><circle cx="5" cy="-14" r="2" fill="${BEAST_INK}"/>`);
const merfolk = (x, y, o = {}) => jg(x, y, o.s || 1, `<path d="M-10 0 C-14 20 -4 36 10 44 C18 40 26 42 30 48 C30 38 24 30 16 30 C12 20 12 8 10 0 Z" fill="${o.tail || '#3fa38f'}"/>
  <path d="M-10 0 L-8 -36 L8 -36 L10 0 Z" fill="${o.skin || SKIN}"/>${o.top ? `<path d="M-9 -30 L9 -30 L9 -20 L-9 -20 Z" fill="${o.top}"/>` : ''}
  <circle cx="0" cy="-46" r="10" fill="${o.skin || SKIN}"/><path d="M-10 -48 C-10 -62 12 -62 10 -48 ${o.long ? 'C16 -36 12 -20 8 -14 C6 -26 4 -38 -10 -48' : ''} Z" fill="${o.hair || '#d9534f'}"/>${o.beard ? `<path d="M-8 -42 C-6 -30 8 -30 9 -42 Z" fill="${o.hair}"/>` : ''}
  <circle cx="4" cy="-47" r="1.6" fill="${BEAST_INK}"/>${o.hat || ''}${o.hold ? `<g transform="translate(12 -30)">${o.hold}</g>` : ''}`, o.cls || 'bob-slow');
const conchShell = `<path d="M0 0 L22 -10 C30 -6 30 6 22 8 Z" fill="#f2d2b0"/><path d="M8 -2 L22 -6 M10 2 L24 2" stroke-width="1.5"/>`;
JOURNEYS.poseidon = {
  title: 'Note Beast Dives Down to Poseidon', aria: 'Note Beast walking down the sea floor to Poseidon’s palace',
  sky: ['#4fa6d4', '#123e66'], sight: 'Poseidon’s palace is in sight!', done: 'Note Beast visited Poseidon’s palace!', walker: true, rise: SEA_DROP,
  back: () => `<g class="rays">${[120, 330, 560, 780].map(x => `<path d="M${x} 0 L${x + 60} 0 L${x + 160} 300 L${x + 80} 300 Z" fill="#fff" fill-opacity=".08"/>`).join('')}</g>`,
  world: () => {
    const R = SEA_DROP, at = (x, dy = 0) => on(R, x, dy);
    return `<rect x="-300" y="-60" width="${WORLD_W + 600}" height="40" fill="#bfe3f3" fill-opacity=".6"/>
      ${groundSvg(R, '#e3cf9c', '#b39e6a')}
      ${seaweed(100, at(100))}${seaweed(140, at(140), 50, '#5aa05a')}${fish(260, 120)}${fish(300, 140, .8, '#f3c94a')}${fish(330, 110, .7)}
      ${crab(520, at(520))}${coral(680, at(680))}${seaweed(760, at(760), 90)}${jelly(860, 90)}
      ${merfolk(1000, at(1000, -100), { long: true, hair: '#7a4a2a', tail: '#5aa0e0', top: '#f2d2b0' })}${merfolk(1080, at(1080, -70), { long: true, hair: '#e0b34a', tail: '#9b6bd1', top: '#f2d2b0' })}
      ${seahorse(1240, at(1240, -40))}${coral(1340, at(1340), '#f3a33a')}${seaweed(1420, at(1420))}${turtle(1560, at(1560, -130))}
      ${fish(1700, at(1700, -150), 1, '#5aa0e0', true)}${fish(1740, at(1740, -160), .8, '#5aa0e0', true)}${fish(1730, at(1730, -130), .9, '#5aa0e0', true)}
      ${octopus(1900, at(1900))}${coral(2040, at(2040))}${seaweed(2120, at(2120), 80)}
      ${merfolk(2300, at(2300, -80), { s: 1.3, hair: '#4a6a7a', beard: true, tail: '#2f7a6a', hold: conchShell, cls: 'bob-slow triton' })}<text x="2300" y="${at(2300, 6)}" text-anchor="middle" class="place-name small light">Triton</text>
      ${jelly(2500, at(2500, -170))}${crab(2620, at(2620))}${seahorse(2740, at(2740, -50))}${coral(2850, at(2850), '#e0607a')}
      ${merfolk(3000, at(3000, -90), { long: true, hair: '#3b2a1d', tail: '#e0607a', top: '#f2d2b0' })}${seaweed(3100, at(3100))}${fish(3200, at(3200, -140), 1, '#f3c94a')}
      <g transform="translate(3840 ${at(3840)})" stroke="${BEAST_INK}" stroke-width="2.5"><path d="M-150 0 L-150 -100 C-100 -170 100 -170 150 -100 L150 0 Z" fill="#cfe9ec"/>${[-110, -60, 60, 110].map(x => `<path d="M${x} 0 V-96" stroke="#e7a0a8" stroke-width="12"/>`).join('')}<path d="M-30 0 L-30 -60 C-30 -86 30 -86 30 -60 L30 0 Z" fill="#2a5a7a"/><path d="M0 -150 C-20 -150 -26 -176 0 -186 C26 -176 20 -150 0 -150 Z" fill="#f2d2b0"/>
        <text x="0" y="-196" text-anchor="middle" class="place-name light">Poseidon’s palace</text></g>`;
  },
  traveler: () => walkerSvg(),
  front: () => `<g class="bubbles">${[0, 1, 2, 3, 4].map(k => `<circle cx="${388 + (k % 2) * 8}" cy="${100 - k * 4}" r="${3 + k % 3}" fill="none" stroke="#e8f6fb" stroke-width="2" style="animation-delay:${k * .5}s"/>`).join('')}</g>`,
  arrival: () => `<g transform="translate(850 ${GROUND})" stroke="${BEAST_INK}" stroke-width="2.5"><path d="M-46 0 L-46 -70 C-46 -110 46 -110 46 -70 L46 0 Z" fill="#7fc4c8"/><path d="M-40 -60 C-20 -100 20 -100 40 -60" fill="none" stroke="#f2d2b0" stroke-width="6"/></g>
    ${person(850, GROUND - 4, { s: 1.1, robe: '#2f7a6a', hair: '#e6e6e6', beard: '#e6e6e6', hat: crown('#f3c94a'), arms: 'up', hold: staffOf(tridentTop(), 70, '#c9a14a') })}
    ${person(940, GROUND - 4, { robe: '#9fd6c6', longHair: true, hair: '#e0b34a', hat: crown('#f2d2b0'), arms: 'up' })}
    ${merfolk(720, GROUND - 60, { hair: '#4a6a7a', beard: true, tail: '#2f7a6a', hold: conchShell, cls: 'athenian' })}
    ${petalsSvg(['#e8f6fb', '#bfe3f3', '#fff'])}${bubbleSvg('Welcome to my palace!', 800, 270)}`,
  arrive: () => { if (!hearing()) conch(.2); },
  step: () => blub(),
};

/* ========== Into the Underworld, to free Pirithous ========== */
const UNDER_DROP = -300, STYX_A = 1600, STYX_B = 2200;
const shade = (x, y, s = 1) => jg(x, y, s, `<path d="M-14 0 C-18 -20 -14 -50 0 -56 C14 -50 18 -20 14 0 L8 -6 L2 0 L-4 -6 L-10 0 Z" fill="#dfe6f2" fill-opacity=".55" stroke="#aab4c8" stroke-width="2"/><circle cx="-4" cy="-42" r="2" fill="#6a7488"/><circle cx="4" cy="-42" r="2" fill="#6a7488"/>`, 'shade');
const asphodel = (x, y) => jg(x, y, 1, `<path d="M0 0 V-26" stroke="#7a8a6a" stroke-width="2.5"/><circle cx="0" cy="-30" r="5" fill="#f2efe6"/><circle cx="-6" cy="-22" r="4" fill="#f2efe6"/><circle cx="6" cy="-24" r="4" fill="#f2efe6"/>`);
const torch = (x, y) => jg(x, y, 1, `<path d="M0 0 V-50" stroke="#5b3922" stroke-width="5"/><path class="flame" d="M0 -50 C-10 -60 -6 -74 0 -84 C6 -74 10 -60 0 -50 Z" fill="#f3a33a"/>`);
function cerberus(x, y) {
  const head = (hx, hy) => `<path d="M${hx - 18} ${hy} C${hx - 22} ${hy - 30} ${hx + 18} ${hy - 34} ${hx + 24} ${hy - 8} L${hx + 36} ${hy - 2} C${hx + 40} ${hy + 6} ${hx + 30} ${hy + 12} ${hx + 20} ${hy + 8} C${hx + 8} ${hy + 14} ${hx - 14} ${hy + 10} ${hx - 18} ${hy} Z" fill="#3b2a2a"/><path d="M${hx - 8} ${hy - 22} L${hx - 14} ${hy - 38} L${hx} ${hy - 26} Z" fill="#3b2a2a"/><circle cx="${hx + 14}" cy="${hy - 12}" r="3" fill="#f3c94a"/><path d="M${hx + 24} ${hy + 8} C${hx + 26} ${hy + 20} ${hx + 18} ${hy + 22} ${hx + 18} ${hy + 10}" fill="#e0607a"/>`;
  return jg(x, y, 1.1, `<path d="M-50 0 V-26 M-30 0 V-26 M30 0 V-26 M46 0 V-26" stroke-width="10"/><path d="M-60 -30 C-70 -50 -80 -50 -86 -40" fill="none" stroke="#3b2a2a" stroke-width="7"/><path d="M-60 -24 C-62 -60 54 -62 56 -26 C50 -14 -56 -12 -60 -24 Z" fill="#3b2a2a"/>${head(4, -70)}${head(34, -58)}${head(-26, -60)}`, 'cerberus');
}
function ferrySvg() {
  const ink = BEAST_INK, fur = BEAST_FUR, dark = BEAST_DARK;
  return `<g transform="translate(0 46)" stroke="${ink}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
    <path d="M232 70 L214 250" stroke="#5b3922" stroke-width="5"/>
    <path d="M220 172 L236 64 C244 50 266 50 272 64 L282 172 Z" fill="#2c2733"/><circle cx="254" cy="78" r="9" fill="#c9c4b4"/><path d="M240 66 C246 54 264 54 270 66 L270 90 C262 80 248 80 240 90 Z" fill="#2c2733"/>
    <path d="M244 110 L230 96" stroke="#c9c4b4" stroke-width="5"/>
    <path d="M282 150 C276 120 300 104 322 112 C340 118 346 140 340 168 Z" fill="${fur}"/>
    <path d="M298 128 C300 148 300 160 296 170" fill="none" stroke="${dark}" stroke-width="3"/>
    ${beastProfileHead()}
    <path d="M200 172 L496 172 C492 196 470 214 430 216 L262 216 C236 214 206 198 200 172 Z" fill="#3a3340"/>
    <path d="M496 172 C506 158 520 150 530 148 C524 160 512 170 504 180 Z" fill="#3a3340"/><path d="M210 182 L490 182" stroke="#6a6478" stroke-width="4"/>
  </g>`;
}
// an iron throne: dark metal, a tall spiked back, armrests and rivets; seat at about 46 high (before scaling)
const ironThrone = (x, y, s = 1) => jg(x, y, s, `<path d="M-34 0 V-48 M34 0 V-48" stroke="#2c2c32" stroke-width="8"/>
  <path d="M-30 -48 L-30 -120 L-22 -136 L-14 -122 L-6 -142 L0 -126 L6 -142 L14 -122 L22 -136 L30 -120 L30 -48 Z" fill="#4a4a52"/>
  <path d="M-22 -60 V-116 M-8 -60 V-124 M8 -60 V-124 M22 -60 V-116" stroke="#6a6a74" stroke-width="3"/>
  <rect x="-38" y="-52" width="76" height="10" rx="2" fill="#3a3a42"/><path d="M-40 -52 V-74 H-30 M40 -52 V-74 H30" fill="none" stroke="#2c2c32" stroke-width="6"/>
  ${[-24, -8, 8, 24].map(rx => `<circle cx="${rx}" cy="-47" r="2" fill="#9a9aa4" stroke="none"/>`).join('')}`);
// a person sitting on a throne, facing out: same face as person(), with a lap and knees; o.hold in the right hand on the armrest
function seated(x, y, o = {}) {
  const robe = o.robe || '#f3ecd9', skin = o.skin || SKIN, hair = o.hair || '#3b2a1d', s = o.s || 1;
  return jg(x, y, s, `<path d="M-14 -8 V-44 M14 -8 V-44" stroke="${robe}" stroke-width="12"/><path d="M-20 -6 h12 v6 h-12 Z M8 -6 h12 v6 h-12 Z" fill="#2a1a10"/>
    <path d="M-20 -44 L20 -44 L18 -56 L-18 -56 Z" fill="${robe}"/>
    <path d="M-16 -56 L-12 -100 L12 -100 L16 -56 Z" fill="${robe}"/>${o.trim ? `<path d="M-12 -100 L0 -80 L12 -100" fill="none" stroke="${o.trim}" stroke-width="3"/>` : ''}
    <path d="M-10 -96 L-30 -70" stroke="${skin}" stroke-width="6"/><path d="M10 -96 L30 -72" stroke="${skin}" stroke-width="6"/>
    <circle cx="0" cy="-112" r="12" fill="${skin}"/>${o.beard ? `<path d="M-10 -108 C-9 -92 9 -92 10 -108 C4 -103 -4 -103 -10 -108 Z" fill="${o.beard}"/>` : ''}
    <path d="M-12 -114 C-11 -129 11 -129 12 -114 C6 -120 -6 -120 -12 -114 Z" fill="${hair}"/>${o.longHair ? `<path d="M-12 -114 C-15 -104 -13 -94 -9 -92 M12 -114 C15 -104 13 -94 9 -92" stroke="${hair}" stroke-width="5" fill="none"/>` : ''}
    <circle cx="-4.5" cy="-113" r="1.9" fill="${BEAST_INK}" stroke="none"/><circle cx="4.5" cy="-113" r="1.9" fill="${BEAST_INK}" stroke="none"/><path d="M-4 -106 Q0 -103 4 -106" fill="none" stroke-width="1.8"/>
    <g transform="translate(0 -48)">${o.hat || ''}</g><g transform="translate(32 -72)">${o.hold || ''}</g>`, 'seated');
}
JOURNEYS.underworld = {
  title: 'Note Beast Goes Down to the Underworld', aria: 'Note Beast going down into the Underworld, across the river Styx, past Cerberus, to free Pirithous from Hades',
  sky: ['#3a3152', '#14101f'], sight: 'The court of Hades is in sight!', done: 'Note Beast freed Pirithous!', walker: true, rise: UNDER_DROP,
  walkerAt: p => { const x = 350 + p * (WORLD_W - VIEW_W); return x < STYX_A + 60 || x > STYX_B - 40; },
  travelerKey: p => JOURNEYS.underworld.walkerAt(p) ? 'walk' : 'ferry',
  traveler: p => JOURNEYS.underworld.walkerAt(p) ? walkerSvg() : ferrySvg(),
  world: () => {
    const R = UNDER_DROP, at = (x, dy = 0) => on(R, x, dy);
    const river = [];
    for (let x = STYX_A; x <= STYX_B; x += 50) river.push(`${x} ${at(x, -16).toFixed(1)}`);
    return `<path d="M-300 -400 L${WORLD_W + 300} -400 L${WORLD_W + 300} 40 C3000 120 1000 20 -300 80 Z" fill="#2a2338"/>
      ${groundSvg(R, '#4a4256', '#2c2636')}
      <path d="M${river.join(' L')} L${STYX_B} ${at(STYX_B, 80)} L${STYX_A} ${at(STYX_A, 80)} Z" fill="#2b4a5a" stroke="#1a2c36" stroke-width="3"/>
      <text x="${(STYX_A + STYX_B) / 2}" y="${at((STYX_A + STYX_B) / 2, 60)}" text-anchor="middle" class="place-name small light">The river Styx</text>
      <g transform="translate(180 ${at(180)})" stroke="${BEAST_INK}" stroke-width="2.5"><path d="M-120 0 C-110 -120 110 -120 120 0 Z" fill="#2c2636"/><path d="M-60 0 C-56 -70 56 -70 60 0 Z" fill="#100c18"/></g>
      ${torch(420, at(420))}${rock(560, at(560), 1.2, '#6a6276')}${torch(760, at(760))}
      ${[900, 960, 1040, 1120, 1260, 1340].map((x, k) => asphodel(x, at(x))).join('')}${shade(1000, at(1000, -10))}${shade(1180, at(1180, -20), .9)}${shade(1300, at(1300, -6), 1.1)}
      <text x="1250" y="${at(1250, -120)}" text-anchor="middle" class="place-name small light">The Asphodel Meadows</text>
      ${shade(1460, at(1460, -4))}${shade(1520, at(1520, -8), .8)}
      ${torch(2300, at(2300))}${cerberus(2560, at(2560))}<text x="2560" y="${at(2560, 26)}" text-anchor="middle" class="place-name small light">Cerberus</text>
      ${[2720, 2780].map(x => columnPic(x, at(x), 90)).join('')}<path d="M2700 ${at(2700, -96)} L2800 ${at(2800, -96)}" stroke="#c9c4b4" stroke-width="10"/>
      ${shade(2940, at(2940, -6))}${shade(3020, at(3020, -12), .9)}${torch(3150, at(3150))}
      ${ironThrone(3770, at(3770), 1.35)}${ironThrone(3900, at(3900), 1.25)}`;
  },
  // the court of Hades (Katie, 2026-11-28: bigger, on iron thrones, both eyes): Hades with his helmet-crown and two-pronged staff,
  // Persephone with her crown of flowers and a pomegranate, a sleepy Cerberus by the thrones, and Pirithous jumping up, free at last
  arrival: () => `${torch(600, GROUND)}${torch(995, GROUND)}
    ${seated(770, GROUND, { s: 1.35, robe: '#3a3152', trim: '#8a8a9a', hair: '#1d1712', beard: '#1d1712', hat: crown('#8a8a9a'), hold: staffOf('<path d="M-7 0 V-14 M7 0 V-14 M-7 0 H7" fill="none" stroke="#c9c4b4" stroke-width="3"/>', 60, '#8a8a9a') })}
    ${seated(900, GROUND, { s: 1.25, robe: '#7a2a3a', trim: '#e0b34a', hair: '#3b2a1d', longHair: true, hat: wreath('#e0607a') + '<circle cx="-8" cy="-74" r="3" fill="#f3c94a"/><circle cx="8" cy="-74" r="3" fill="#f3c94a"/>', hold: '<circle r="8" fill="#b3261e"/><path d="M-2 -8 l2 -4 l2 4" fill="#b3261e"/>' })}
    ${jg(838, GROUND + 2, .85, `<path d="M-50 0 V-20 M30 0 V-20" stroke-width="9"/><path d="M-60 -18 C-62 -44 50 -46 54 -22 C50 -10 -56 -8 -60 -18 Z" fill="#3b2a2a"/>${[-18, 10, 36].map(hx => `<path d="M${hx - 16} -34 C${hx - 18} -58 ${hx + 16} -60 ${hx + 20} -40 L${hx + 26} -32 C${hx + 20} -24 ${hx - 10} -22 ${hx - 16} -34 Z" fill="#3b2a2a"/><path d="M${hx - 2} -44 q4 -3 8 0" fill="none" stroke="#f3c94a" stroke-width="2.5"/>`).join('')}<text x="40" y="-62" font-size="22" fill="#cfc6e0" stroke="none">z z</text>`, 'bob-slow')}
    <g transform="translate(660 ${GROUND})" stroke="${BEAST_INK}" stroke-width="2.5"><path d="M-22 0 V-34 H22 V0 M-22 -34 V-74 H-14 V-34" fill="none" stroke="#4a4a52" stroke-width="7"/><path d="M-22 -40 H22" stroke="#6a6a74" stroke-width="4"/></g>
    ${person(680, GROUND, { robe: '#cfe6f5', beard: '#7a4a2a', hair: '#7a4a2a', arms: 'up', cls: 'athenian a2' })}
    ${bubbleSvg('Thank you for freeing me!', 790, 290)}`,
  step: () => footsteps(.35, true),
};
