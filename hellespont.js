/* Stepping Stones crosses the Hellespont (Katie, 2026-12-09): the narrow sea between Asia and Europe. Note Beast sets out from Abydos,
   on the Asian side, like Xerxes' army and like Leander. On some rounds a story from this very sea plays out behind him:
   - Xerxes' bridge of boats (Herodotus 7.33-36, 480 BC): ships anchored side by side, tied with great cables of flax and papyrus,
     planked over, with a fence on each side so the animals wouldn't see the water. A storm broke his first bridge, and Xerxes had
     the sea whipped. Here the sea splashes back.
   - Helle and the golden ram: Phrixus and Helle flew away on the ram with the golden fleece; Helle slipped off and fell into the
     strait, which was named after her, "Helle's sea". Hyginus also tells that Poseidon caught her, the version told here.
   - Hero and Leander (Musaeus): Hero lit a lamp in her tower at Sestos, and Leander swam across from Abydos every night to see her.
   Each plays on a clock, so it carries on smoothly when the scene is drawn again after an answer. */

const HS_DUR = { xerxes: 16000, helle: 14000, hero: 14000 };
const HS_SAY = {
  start: 'Note Beast is crossing the Hellespont, the narrow sea between Asia and Europe!',
  xerxes: [[0, 'Here come the boats! Hundreds of them, side by side…'], [.3, 'King Xerxes of Persia tied them together to make a bridge across the Hellespont!'], [.5, 'His soldiers marched across, from Asia to Europe.'], [.7, 'A storm broke his first bridge, so Xerxes had the sea whipped! WHAP!'], [.86, 'SPLASH! The sea splashed him right back!']],
  helle: [[0, 'Look up! A flying ram with a golden fleece!'], [.18, 'Phrixus and his sister Helle are riding it, far away from home.'], [.38, 'Oh no! Helle slipped off!'], [.56, 'SPLASH! But Poseidon, god of the sea, catches her!'], [.76, 'This sea is named after her. Hellespont means Helle’s sea!']],
  hero: [[0, 'The sun is going down. A lamp is shining in that tower…'], [.2, 'Long ago, Leander swam across the Hellespont every night…'], [.5, '…to visit Hero. She lit her lamp to show him the way!'], [.82, 'He made it! Hooray for Leander!']],
};

/* ---------- when ---------- */
// About one round in two gets a story, each story in turn; it starts on stone 2, 3 or 4, when neither shore is in view
function hsPlan() {
  const s = ivState(), forced = typeof testMode !== 'undefined' && testMode?.cameo;
  if (forced) return { kind: forced, at: 1 };
  if (Math.random() < .5) return null;
  let bag = (s.hsBag || []).filter(k => HS_DUR[k]);
  if (!bag.length) bag = Object.keys(HS_DUR).filter(k => k !== s.hsLast);
  const kind = pickOne(bag); s.hsBag = bag.filter(k => k !== kind); s.hsLast = kind; save();
  return { kind, at: 2 + Math.floor(Math.random() * 3) };
}
let hsTimers = [];
const hsStop = () => { hsTimers.forEach(clearTimeout); hsTimers = []; };
function hsMaybeStart() {
  if (!iv || iv.game !== 'stones' || iv.hs || !iv.hsPlan || iv.i !== iv.hsPlan.at) return;
  const mine = iv, kind = iv.hsPlan.kind, dur = HS_DUR[kind];
  iv.hs = { kind, t0: performance.now() };
  hsStop();
  for (const [f, text] of HS_SAY[kind]) hsTimers.push(setTimeout(() => { if (iv === mine && iv.hs) { const p = document.getElementById('hs-say'); if (p) p.textContent = text; } }, f * dur));
  hsTimers.push(setTimeout(() => { if (iv === mine && iv.hs) { iv.hs.done = true; document.querySelectorAll('.hs').forEach(e => e.remove()); const p = document.getElementById('hs-say'); if (p) p.textContent = HS_SAY.start; } }, dur));
  hsSounds(kind, mine);
}
const hsLive = () => iv?.hs && !iv.hs.done && iv.i < 7 && performance.now() - iv.hs.t0 < HS_DUR[iv.hs.kind];
const hsText = () => { if (!hsLive()) return HS_SAY.start; const f = (performance.now() - iv.hs.t0) / HS_DUR[iv.hs.kind]; return HS_SAY[iv.hs.kind].filter(([a]) => a <= f).at(-1)[1]; };
// The layer for this spot in the scene: 'mid' sits on the sea behind the stones, 'front' in front of them
function hsLayer(where) {
  if (!hsLive()) return '';
  const { kind, t0 } = iv.hs, art = HS_ART[kind][where];
  if (!art) return '';
  return `<g class="hs hs-${kind}" style="--t:${-(performance.now() - t0).toFixed(0)}ms;--d:${HS_DUR[kind]}ms">${art()}</g>`;
}
function hsSounds(kind, mine) {
  if (typeof hearing === 'function' && hearing()) return;
  const dur = HS_DUR[kind], at = (f, fn) => hsTimers.push(setTimeout(() => { if (iv === mine) fn(); }, f * dur)), splash = () => { const a = audioReady(); if (a) noiseBurst(a.currentTime, .7, 300, 1400, .35, .5); };
  if (kind === 'helle') { at(.02, () => [67, 71, 74].forEach((m, k) => tone(m, k * .12, .5, .25))); at(.5, splash); at(.62, () => [60, 64, 67, 72].forEach((m, k) => tone(m, k * .14, 1, .35))); }
  if (kind === 'hero') { at(.06, () => [72, 76, 79].forEach((m, k) => tone(m, k * .3, 1.4, .2))); at(.84, () => [60, 64, 67, 72, 76].forEach((m, k) => tone(m, k * .12, 1, .35))); }
  if (kind === 'xerxes') { for (let k = 0; k < 9; k++) at(.02 + k * .03, () => eTone(110, 0, .12, .4, 'triangle')); at(.5, () => [0, .4, .8, 1.2].forEach(t => eTone(90, t, .1, .45, 'triangle'))); at(.74, () => eTone(1800, 0, .06, .3, 'square')); at(.86, splash); }
}

/* ---------- the pictures ---------- */
const HS_INK = `stroke="${BEAST_INK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"`;
// A child riding, seen from the side and facing right. (0,0) is where they sit.
const hsKid = (o) => `<g ${HS_INK}>
  ${o.girl ? `<path d="M-2 -48 C-22 -50 -34 -30 -30 -6 C-24 -14 -18 -22 -10 -30 Z" fill="${o.hair}"/>` : ''}
  <path d="M-9 0 C-10 -12 -8 -24 -4 -30 H10 C13 -22 12 -10 10 0 Z" fill="${o.tunic}"/>
  <path d="M-2 -1 L16 3 L14 24" fill="none" stroke-width="9"/><path d="M-2 -1 L16 3 L14 24" fill="none" stroke="${o.skin}" stroke-width="5"/><path d="M10 24 H22 V28 H10 Z" fill="#8a5a2b"/>
  <path d="M6 -26 L18 -14 L28 -14" fill="none" stroke-width="8.5"/><path d="M6 -26 L18 -14 L28 -14" fill="none" stroke="${o.skin}" stroke-width="4.5"/>
  <path d="M0 -32 V-38 H8 V-32 Z" fill="${o.skin}"/>
  <path d="M-7 -50 C-8 -62 6 -66 13 -58 C17 -54 18 -50 17 -48 L21 -44 L17 -42 C17 -36 12 -34 6 -34 C-2 -34 -7 -40 -7 -50 Z" fill="${o.skin}"/>
  <circle cx="11" cy="-50" r="1.9" fill="${BEAST_INK}" stroke="none"/><path d="M10 -40 q3 2 6 -1" fill="none" stroke-width="1.6"/>
  ${o.girl ? `<path d="M-8 -50 C-10 -66 10 -68 16 -58 C8 -60 0 -58 -2 -50 Z" fill="${o.hair}"/><circle cx="-4" cy="-56" r="3" fill="#e0405a" stroke-width="1.5"/>`
    : `<path d="M-8 -48 C-12 -66 12 -70 17 -56 C10 -58 2 -56 -2 -48 Z" fill="${o.hair}"/>`}
</g>`;
const phrixus = () => hsKid({ skin: '#e8b98c', tunic: '#3f7fc0', hair: '#5a3a20' });
const helleKid = () => hsKid({ skin: '#f0c49a', tunic: '#e87a9a', hair: '#b8742a', girl: true });
// The golden ram, flying right on golden wings. (0,0) is the middle of its back.
const goldenRam = (riders = '') => {
  const fleece = ptClumpD(0, 6, 58, 26, 12), wing = (cls, dx, c) => `<g class="${cls}"><path d="M${dx} -14 C${dx - 20} -60 ${dx - 60} -86 ${dx - 104} -88 C${dx - 90} -78 ${dx - 92} -70 ${dx - 106} -66 C${dx - 88} -58 ${dx - 90} -50 ${dx - 102} -44 C${dx - 80} -40 ${dx - 60} -30 ${dx - 34} -8 Z" fill="${c}"/><path d="M${dx - 16} -30 L${dx - 56} -66 M${dx - 24} -22 L${dx - 70} -50" fill="none" stroke="#c98f3a" stroke-width="1.8"/></g>`;
  return `<g ${HS_INK}>${wing('hs-wing far', 14, '#e0a84a')}
    <path d="M30 22 L44 34 L56 30 M20 24 L30 40 L42 40 M-36 24 L-52 34 L-66 30 M-26 26 L-38 40 L-52 42" fill="none" stroke-width="7"/><path d="M30 22 L44 34 L56 30 M20 24 L30 40 L42 40 M-36 24 L-52 34 L-66 30 M-26 26 L-38 40 L-52 42" fill="none" stroke="#e8c070" stroke-width="3"/>
    <path d="${fleece}" fill="#f3c94a"/>${[[-34, 0], [-14, -8], [8, -6], [28, 0], [-24, 16], [0, 14], [22, 16]].map(([a, b]) => `<path d="M${a - 6} ${b} q6 -8 12 0 q-6 6 -12 0" fill="none" stroke="#c98f3a" stroke-width="1.8"/>`).join('')}
    <path d="M-60 4 C-74 0 -76 -10 -66 -14 C-62 -8 -58 -6 -54 -4 Z" fill="#f3c94a"/>
    <path d="M44 -8 C56 -24 70 -30 84 -26 C98 -22 104 -10 100 -2 C96 6 86 6 78 2 C70 6 58 6 50 0 Z" fill="#f7e3a8"/>
    <circle cx="86" cy="-16" r="2.6" fill="${BEAST_INK}" stroke="none"/><path d="M99 -4 q-3 2 -6 0" fill="none" stroke-width="1.6"/>
    <path d="M66 -24 C56 -42 76 -48 80 -36 C82 -28 72 -26 70 -32" fill="none" stroke-width="8"/><path d="M66 -24 C56 -42 76 -48 80 -36 C82 -28 72 -26 70 -32" fill="none" stroke="#c98f3a" stroke-width="4.5"/>
    ${riders}${wing('hs-wing near', 4, '#f3c94a')}</g>`;
};

/* Helle: the ram flies across; Helle slips at a third of the way, falls into the sea, and Poseidon rises holding her */
const hsPoseidon = () => `<g transform="translate(400 0)">${poseidonKing(0, 330, .62)}<g transform="translate(-44 170)">${helleKid()}</g></g>`;
const HS_ART = {
  helle: {
    mid: () => `<g class="hs-ram"><g class="hs-bob">${goldenRam(`<g transform="translate(14 -24)">${phrixus()}</g>`)}</g></g>
      <g class="hs-fall"><g class="hs-fall-spin">${helleKid()}</g></g>
      <g class="hs-splash" transform="translate(372 232)"><path d="M-40 0 C-34 -30 -20 -40 -12 -18 C-8 -50 8 -50 12 -18 C20 -40 34 -30 40 0 Z" fill="#bfe0f4" stroke="#2f6f9f" stroke-width="2.5"/></g>
      <g clip-path="url(#hsWater)"><g class="hs-god">${hsPoseidon()}</g></g>
      <g class="hs-tag hs-tag1">${etag(500, 24, 'Phrixus, Helle and the golden ram')}</g><g class="hs-tag hs-tag2">${etag(400, 24, 'Poseidon catches Helle')}</g>`,
  },
  /* Hero and Leander: dusk falls, Hero's lamp shines from her tower at Sestos, Leander swims across to her */
  hero: {
    mid: () => `<rect class="hs-dusk" width="1000" height="232" fill="#1f2d5a"/><g class="hs-dusk">${[[160, 30], [260, 70], [380, 24], [470, 60], [610, 34], [720, 80]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2.2" fill="#fff6c4"/>`).join('')}<path d="M300 40 a18 18 0 1 0 14 30 a14 14 0 1 1 -14 -30 Z" fill="#fff6c4" stroke="#d9c88a" stroke-width="2"/></g>
      <g class="hs-tower" ${HS_INK}>
        <path d="M872 252 C876 232 896 226 912 232 C928 222 952 224 966 236 C984 234 996 244 994 254 Z" fill="#9a9488"/>
        <path d="M904 236 L908 110 H956 L960 236 Z" fill="#e8dcc0"/>${[130, 150, 170, 190, 210].map((b, k) => `<path d="M906 ${b} H958 M${920 + (k % 2) * 12} ${b} v20 M${944 - (k % 2) * 12} ${b} v20" stroke="#c9b48a" stroke-width="1.5"/>`).join('')}
        <path d="M924 196 V180 C924 170 940 170 940 180 V196 Z" fill="#f7c94a"/>
        ${lady(932, 112, .42, { skin: '#f0c49a', gown: '<path d="M-16 -126 C-8 -118 8 -118 16 -126 L14 -96 L30 -10 C10 -2 -10 -2 -30 -10 L-14 -96 Z" fill="#fbf3e6"/><path d="M-15 -98 C-6 -92 6 -92 15 -98" fill="none" stroke="#e0607a" stroke-width="4"/>', arms: ['M-18 -128 L-38 -150 L-46 -178', 'M18 -128 L36 -110 L28 -92'], hold: ['<g class="hs-lamp"><circle cy="-10" r="22" fill="#fff3a0" fill-opacity=".55" stroke="none"/><path d="M-12 0 C-12 8 12 8 14 0 Z" fill="#c96a3a"/><path d="M8 -2 C10 -12 4 -16 6 -22 C14 -14 16 -6 12 -2 Z" fill="#f39a3a" stroke-width="1.5"/></g>', null], hairBack: '<path d="M-18 -170 C-22 -186 22 -186 18 -170 C24 -150 18 -138 14 -136 L-14 -136 C-18 -138 -24 -150 -18 -170 Z" fill="#3a2414"/>' })}
        <path d="M900 112 V98 h8 v6 h10 v-6 h8 v6 h10 v-6 h8 v6 h10 v-6 h8 V112 Z" fill="#e8dcc0"/><path d="M900 112 H964 V124 H900 Z" fill="#d9cba8"/>
      </g>
      <g class="hs-tag hs-tag1">${etag(800, 24, 'Hero’s tower, with her lamp')}</g>`,
    front: () => `<g class="hs-swim"><g ${HS_INK}>
        <path d="M-34 6 q8 -6 16 0 t16 0" fill="none" stroke="#e8f4fb" stroke-width="3"/>
        <g class="hs-arm a1"><path d="M4 0 L-14 -22" fill="none" stroke-width="9"/><path d="M4 0 L-14 -22" fill="none" stroke="#e0a07a" stroke-width="5"/></g>
        <circle cx="10" cy="-10" r="12" fill="#e0a07a"/><path d="M-2 -14 C-2 -26 16 -28 22 -18 C14 -22 6 -20 2 -12 Z" fill="#3a2414"/><circle cx="16" cy="-12" r="1.8" fill="${BEAST_INK}" stroke="none"/><path d="M15 -4 q3 2 6 -1" fill="none" stroke-width="1.5"/>
        <g class="hs-arm a2"><path d="M14 2 L34 -18" fill="none" stroke-width="9"/><path d="M14 2 L34 -18" fill="none" stroke="#e0a07a" stroke-width="5"/></g>
        <path d="M-6 6 C4 2 20 2 30 6" fill="none" stroke="#e8f4fb" stroke-width="3"/></g>
        <g class="hs-tag hs-tag2">${etag(0, -36, 'Leander')}</g></g>
      <g class="hs-hearts">${[0, 1, 2].map(k => `<path transform="translate(${900 + k * 22} ${90 - k * 10}) scale(.7)" d="M0 12 C-24 -6 -18 -26 -6 -26 C0 -26 0 -20 0 -18 C0 -20 0 -26 6 -26 C18 -26 24 -6 0 12 Z" fill="#e0405a" ${HS_INK}/>`).join('')}</g>`,
  },
  /* Xerxes: boats row in side by side and are tied and planked into a road; three Immortals march over; one whips the sea, which splashes back */
  xerxes: {
    mid: () => `<g clip-path="url(#hsWater)">${Array.from({ length: 9 }, (_, k) => `<g class="hs-boat" style="--k:${k}"><g transform="translate(${56 + k * 111} 226)" ${HS_INK}>
        <path d="M-52 -14 C-50 8 -30 26 0 30 C30 26 50 8 52 -14 Z" fill="#6b4220"/><path d="M-50 -6 C-46 2 46 2 50 -6" fill="none" stroke="#f3c94a" stroke-width="3"/>
        <path d="M-5 -14 L-4 -36 C0 -44 8 -42 7 -34 L6 -14 Z" fill="#8a5a2b"/>
        <path d="M-34 2 q8 -8 16 0 q-8 6 -16 0 Z M18 2 q8 -8 16 0 q-8 6 -16 0 Z" fill="#fff"/><circle cx="-26" cy="1" r="3" fill="${BEAST_INK}" stroke="none"/><circle cx="26" cy="1" r="3" fill="${BEAST_INK}" stroke="none"/></g></g>`).join('')}
        <path d="M0 236 H1000" stroke="#2f6f9f" stroke-width="2"/></g>
      <g class="hs-deck" ${HS_INK}><path d="M-10 212 H1010" stroke-width="7"/><path d="M-10 212 H1010" stroke="#efe3c0" stroke-width="3" stroke-dasharray="6 3"/><path d="M-10 198 H1010 V208 H-10 Z" fill="#b88a52"/><path d="M-10 194 H1010 V198 H-10 Z" fill="#8a6a3a"/>${Array.from({ length: 34 }, (_, k) => `<path d="M${k * 30} 198 v10" stroke="#8a6238" stroke-width="1.5"/>`).join('')}
        <path d="M-10 176 H1010" stroke="#a8884a" stroke-width="4"/>${Array.from({ length: 26 }, (_, k) => `<path d="M${k * 40} 194 V172" stroke="#8a6238" stroke-width="4"/>`).join('')}</g>
      <g class="hs-march m1">${immortal(0, 196, .44)}</g><g class="hs-march m2">${immortal(0, 196, .44)}</g>
      <g class="hs-march m3"><g class="hs-whipper">${persian(0, 196, .44, { coat: '#3f5fa8', trousers: '#f3c94a', cap: '#f3e2b4', arms: ['M-18 -126 L-36 -110 L-30 -90', 'M18 -126 L36 -146 L40 -178'], hold: [null, '<g class="hs-whip"><path d="M0 0 L6 -40" stroke-width="5"/><path d="M6 -40 C40 -70 80 -40 90 10" fill="none" stroke-width="2.5"/></g>'] })}</g></g>
      <g class="hs-whap">${POW(600, 250, 'WHAP!', '#fff6b0')}</g>
      <g class="hs-spray" ${HS_INK}><path d="M440 236 C450 150 480 110 520 90 C530 120 540 120 552 92 C560 120 570 124 584 96 C606 120 620 170 626 236 Z" fill="#bfe0f4" fill-opacity=".92" stroke="#2f6f9f"/>${[[470, 120], [600, 110], [540, 70]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="7" fill="#bfe0f4" stroke="#2f6f9f"/>`).join('')}</g>
      <g class="hs-tag hs-tag1">${etag(500, 24, 'Xerxes’ bridge of boats')}</g>`,
  },
};

// The labels and the scenery that say where we are: Asia behind, Europe ahead, Abydos on the starting shore
const hsSea = () => `<text x="500" y="296" text-anchor="middle" class="hs-sea-name">The Hellespont</text>`;
const hsAbydos = () => `<g ${HS_INK}><path d="M92 214 V160" stroke-width="7"/><path d="M92 214 V160" stroke="#a87b4a" stroke-width="3.5"/><path d="M60 150 H132 L140 162 L132 174 H60 Z" fill="#f3e2b4"/></g><text x="98" y="168" text-anchor="middle" class="hs-sign">Abydos</text>`;
