/* Find It on the Piano (Katie, 2026-12-29): the first game played at the real piano, with the microphone listening.
   A note shows on the staff; Tom finds its key and plays it. No tapping between notes, so hands stay on the keys.
   - It starts with "Play Middle C", which also proves the microphone can hear the piano.
   - The notes are Tom's own (myNotes in practice.js). A key is asked at most twice a round, never twice running.
   - It has to be the very key that's written (Katie, 2026-12-31). The right letter in another octave: he's told which way to
     look. The first time is free; after that it's a miss, so a mistaken microphone can't trap him.
   - First miss: another look. Second: a hint counted from a C. Third (or "Show me"): the key is shown, and he plays it to go on.
     A missed note comes back 3 notes later, once; that extra doesn't score.
   - The app makes no sound while it listens. The screen is kept awake, since nobody touches it. */

const AP_N = 10, AP_NEXT_MS = 1700;
const AP_LOW = 36, AP_HIGH = 84;  // C2 to C6: anything outside is the microphone's mistake, or not part of the game
let ap = null;  // { phase: 'ready' | 'check' | 'play' | 'paused' | 'done', qs, i, first, msg, ... }
let apTimer = null, apLock = null;

function apQuestions() {
  const keys = new Map();
  for (const [c, p] of myNotes(['t', 'b'])) keys.set(p, [...(keys.get(p) || []), c]);
  const used = {}, qs = [];
  while (qs.length < AP_N) {
    const open = [...keys.keys()].filter(p => (used[p] || 0) < 2 && qs.at(-1)?.p !== p);
    if (!open.length) break;
    const least = Math.min(...open.map(p => used[p] || 0)), p = pick(open.filter(x => (used[x] || 0) === least)), clefs = keys.get(p);
    // Middle C is on both staves: its second turn is on the other one
    const c = used[p] && clefs.length > 1 ? clefs.find(x => x !== qs.find(q => q.p === p).c) : pick(clefs);
    used[p] = (used[p] || 0) + 1;
    qs.push(apQ(c, p));
  }
  return qs;
}
const apQ = (c, p, extra = false) => ({ c, p, extra, misses: 0, wrong: [], octave: 0, shown: false, done: false, msg: '' });

async function apAwake(on) {
  try {
    if (on && !apLock) { apLock = await navigator.wakeLock?.request('screen') || null; apLock?.addEventListener('release', () => { apLock = null; }); }
    else if (!on && apLock) { const l = apLock; apLock = null; await l.release(); }
  } catch (e) { apLock = null; }
}
function apOpen() { hush(); clearTimeout(apTimer); ap = { phase: 'ready' }; screen = 'atpiano'; render(); window.scrollTo?.({ top: 0 }); }
async function apStart() {
  audioReady(); hush();
  ap = { phase: 'check', qs: apQuestions(), i: 0, first: [], msg: '', c: 0 };
  await startMic();
  if (screen !== 'atpiano') { stopMic(); return; }
  render();
}
async function apResume() {
  audioReady();
  ap.phase = ap.was;
  await startMic();
  if (screen !== 'atpiano') { stopMic(); return; }
  render();
}
// the microphone stops first: stopping it redraws the screen, which still needs the game
function apLeave() { if (!ap) return; clearTimeout(apTimer); stopMic(); ap = null; }

/* ---------- a note was heard ---------- */
function apHeard(midi) {
  if (!ap || midi < AP_LOW || midi > AP_HIGH) return;
  if (ap.phase === 'check') return apCheckHeard(midi);
  if (ap.phase !== 'play') return;
  const q = ap.qs[ap.i], want = midiOf(q.p);
  if (q.done) return;
  if (midi === want) return apRight(q);
  if (octaveOff(midi, want)) {
    q.msg = octaveWords(midi, want);
    if (q.shown) { if (++q.octave > 2) return apRight(q); return render(); }
    if (!firstSlip(q) && ++q.misses >= 3) return apShow();
    return render(true);
  }
  if (q.shown || q.wrong.includes(midi)) return;  // a ringing wrong note isn't a second mistake
  q.wrong.push(midi); q.misses++;
  if (q.misses >= 3) return apShow();
  q.msg = `You played ${keyName(midi)}. ${q.misses === 2 ? hintWords(q.c, stepOf(q.p)) : 'Look again!'}`;
  render(true);
}
function apCheckHeard(midi) {
  const t = mic.tracker, near = Math.abs(midi - MIDDLE_C) <= 3;
  ap.off = null;
  if (midi % 12 !== 0) {
    // an old piano can be a whole step flat: a grown-up can say that this really was Middle C
    if (near && t) ap.off = Math.round((t.exact - MIDDLE_C) * 100);
    ap.msg = `I hear you! That sounded like ${keyName(midi)}. Now play Middle C.`; render(); return;
  }
  if (midi !== MIDDLE_C && ap.c++ < 3) { ap.msg = `I hear you! That’s a C, but too ${midi > MIDDLE_C ? 'high. Middle C is further left' : 'low. Middle C is further right'}.`; render(); return; }
  if (t) apTune(Math.round((t.exact - midi) * 100));
  apBegin();
}
function apBegin() {
  ap.phase = 'got'; ap.msg = ''; render();
  apTimer = setTimeout(() => { if (ap?.phase === 'got') { ap.phase = 'play'; render(); } }, AP_NEXT_MS);
}
// Middle C sets the pitch the other notes are measured from, so a piano that's a little flat or sharp still reads right.
function apTune(cents) {
  state.pianoTune = (state.pianoTune || 0) + cents;
  if (mic.tracker) mic.tracker.tune = state.pianoTune;
  save();
}
// While waiting for Middle C: if nothing gets through, say what the microphone is getting, so it can be put right.
function apFrame(t) {
  if (ap?.phase !== 'check') return;
  ap.frames = (ap.frames || 0) + 1; ap.top = Math.max(ap.top || 0, t.level);
  const el = document.getElementById('ap-trouble');
  if (!el || ap.frames < 160 || ap.frames % 10) return;  // after about 8 seconds
  el.textContent = mic.silent > 20 ? 'The microphone is on, but no sound is coming through. Close Note Beast completely, open it again, and check that no other app is using the microphone.'
    : `I can hear sound, but not a clear Middle C yet. Turn the piano’s volume up, unplug any headphones, and move the iPad closer to its speakers. (Loudest ${(ap.top * 1000).toFixed(1)}, now ${(t.level * 1000).toFixed(1)}, room ${(t.floor * 1000).toFixed(1)})`;
}
function apRight(q) {
  q.done = true;
  const first = !q.misses && !q.shown;
  q.msg = first ? pick(PRAISE) : 'There it is.';
  if (!q.shown) apScore(q, first);
  render();
  apTimer = setTimeout(apNext, AP_NEXT_MS);
}
function apShow() {
  const q = ap.qs[ap.i];
  if (q.shown || q.done) return;
  q.shown = true; q.misses = Math.max(1, q.misses); q.msg = '';
  apScore(q, false);
  render();
}
// Time isn't kept: finding a key takes longer than naming a note, so it would spoil the "slowest notes" list.
function apScore(q, first) {
  noteStat(q.c, q.p, first, 0);
  if (!q.extra) {
    ap.first.push(first);
    if (!first) ap.qs.splice(Math.min(ap.qs.length, ap.i + 3), 0, apQ(q.c, q.p, true));
  }
  save();
}
function apNext() {
  if (!ap || ap.phase !== 'play') return;
  if (ap.i < ap.qs.length - 1) { ap.i++; render(); return; }
  ap.phase = 'done'; stopMic(); render(); window.scrollTo?.({ top: 0 });
}
// The iPad cuts the microphone when the app is put away, so the game waits.
function apPause() {
  if (screen !== 'atpiano' || !['check', 'got', 'play'].includes(ap?.phase)) return;
  clearTimeout(apTimer);
  if (ap.phase === 'play' && ap.qs[ap.i].done) { if (ap.i === ap.qs.length - 1) { apNext(); return; } ap.i++; }
  ap.was = ap.phase === 'got' ? 'play' : ap.phase; ap.phase = 'paused';
  stopMic(); render();
}
document.addEventListener('visibilitychange', () => { if (document.hidden) apPause(); });

/* ---------- drawing ---------- */
// The stretch of keys from this note to Middle C, so the key can be found on the real piano by counting.
function apKeys(p) {
  const s = stepOf(p), mid = stepOf('C4'), lo = Math.min(s, mid) - 3, hi = Math.max(s, mid) + 3;
  return `<div class="key-wrap ap-keys">${pianoSvg({ from: lo, whites: hi - lo + 1, letters: 'c', marks: { [midiOf(p)]: 'ok' } })}</div>`;
}
const apBeast = (mood, text) => `<div class="feedback with-beast ap-fb"><div class="fb-text">${text}</div><div class="beast ${mood} pop">${beastSvg(mood)}</div></div>`;
function apMicBar(text, heard) {
  if (mic.status === 'on') return heard ? listenPanel(text) : listenPanel(text).replace(/<strong id="heard".*?<\/strong>/, '');
  if (mic.status === 'asking') return `<p class="note center">Asking to use the microphone…</p>`;
  return `<p class="note center">${mic.status === 'denied' ? 'The microphone is blocked. A grown-up can allow it for this site in the iPad’s Settings.' : 'The microphone isn’t listening.'}</p><div class="next-row"><button class="start" data-act="ap-mic">Try the microphone again</button></div>`;
}
function renderAtPiano() {
  const a = ap, head = `<header class="top"><h1>Find It on the Piano</h1><button class="ghost" data-act="home">Home</button></header>`;
  if (a.phase === 'ready') return `${head}<div class="speed-ready"><div class="beast speed-beast">${beastSvg('happy')}</div>
    <p class="lesson">Sit at your piano. Put the iPad where you can see it. Note Beast shows you a note, and you play it. He is listening!</p>
    <p class="note">Play one key at a time, and let go before the next one.</p>
    <div class="next-row"><button class="start big" data-act="ap-start">I’m at the piano</button></div></div>`;
  if (a.phase === 'paused') return `${head}<div class="speed-ready"><p class="lesson">Note Beast stopped listening while you were away.</p><div class="next-row"><button class="start big" data-act="ap-resume">Keep going</button></div></div>`;
  if (a.phase === 'check' || a.phase === 'got') return `${head}<div class="speed-ready"><h2>${a.phase === 'got' ? 'Note Beast hears you!' : 'Play Middle C to begin'}</h2>${apKeys('C4')}
    <div class="feedback"><span class="how">${a.phase === 'got' ? 'Here comes your first note…' : esc(a.msg)}</span></div>${apMicBar(a.phase === 'got' ? 'Listening.' : 'Listening for Middle C.', true)}${a.phase === 'check' ? `${a.off != null ? '<div class="next-row"><button class="ghost" data-act="ap-tuned">That was Middle C</button></div><p class="note center">For a grown-up: if that really was Middle C, the piano is tuned differently. Tap the button and Note Beast will adjust.</p>' : ''}<p class="note center" id="ap-trouble"></p>` : ''}</div>`;
  if (a.phase === 'done') {
    const right = a.first.filter(Boolean).length, good = right >= a.first.length * .7;
    return `${head}<div class="speed-done"><div class="done-beast"><div class="beast ${good ? 'happy' : 'worried'} pop"><p class="beast-says">${good ? 'Note Beast loves your piano playing!' : 'Note Beast wants to hear more. Try again!'}</p>${beastSvg(good ? 'happy' : 'worried', { laurel: right === a.first.length })}</div></div>
      <h2>You found ${right} of ${a.first.length} on the first try</h2><div class="stars">${a.first.map(starSvg).join('')}</div>
      <div class="next-row"><button class="start" data-act="ap-start">Again!</button><button class="ghost" data-act="home">Home</button></div></div>`;
  }
  const q = a.qs[a.i], show = q.done || q.shown;
  const fb = q.done ? apBeast('happy', `<span class="big good">${esc(q.msg)}</span><span class="how">${q.p === 'C4' ? 'That’s Middle C.' : `That’s ${letterOf(stepOf(q.p))}.`}</span>`)
    : q.shown ? `<div class="feedback"><span class="how">${q.p === 'C4' ? 'This is Middle C.' : `This is ${letterOf(stepOf(q.p))}. The star is Middle C.`} Play it to go on.</span>${q.msg ? `<span class="how try-line">${esc(q.msg)}</span>` : ''}</div>`
    : q.misses ? apBeast('worried', `<span class="how try-line">${esc(q.msg)}</span>`)
    : `<div class="feedback"><span class="how">${esc(q.msg)}</span></div>`;
  return `${head}<div class="ticks">${a.qs.map((x, k) => `<span class="${k < a.i || x.done ? (x.misses ? 'miss' : 'done') : k === a.i ? 'now' : ''}"></span>`).join('')}</div>
    <p class="flash-prompt">Find this note on your piano and play it.</p>
    <div class="ap-play"><div class="staff-wrap ap-staff">${staffSvg({ clef: q.c, S: 22, width: 360, items: [{ p: q.p, d: 'w', cls: q.done ? 'ok' : '' }], noteX: 230 })}</div>
    <div class="ap-side">${fb}${show ? apKeys(q.p) : ''}
    ${q.done ? '' : apMicBar('Listening to your piano.')}
    ${show || mic.status !== 'on' ? '' : '<div class="next-row"><button class="ghost" data-act="ap-show">Show me</button></div>'}</div></div>`;
}
window.addEventListener('DOMContentLoaded', () => Object.assign(ACTIONS, {
  atpiano() { apOpen(); },
  'ap-start'() { apStart(); },
  'ap-mic'() { startMic(); },
  'ap-resume'() { apResume(); },
  'ap-show'() { apShow(); },
  'ap-tuned'() { if (ap?.off == null) return; apTune(ap.off); ap.off = null; apBegin(); },
}));
