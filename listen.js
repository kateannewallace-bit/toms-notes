/* Listening to a real piano through the microphone. NoteTracker is pure (samples in, notes out); mic wires it to the device. */

/* ---------- pitch: the YIN method, on samples thinned to about 24 kHz ---------- */
const PITCH_MIN = 50, PITCH_MAX = 1500;
function detectPitch(samples, sampleRate) {
  const skip = sampleRate > 30000 ? 2 : 1, rate = sampleRate / skip, n = Math.floor(samples.length / skip);
  const x = new Float32Array(n);
  for (let i = 0; i < n; i++) x[i] = skip === 2 ? (samples[2 * i] + samples[2 * i + 1]) / 2 : samples[i];
  const tauMax = Math.min(Math.floor(rate / PITCH_MIN), Math.floor(n / 2)), tauMin = Math.floor(rate / PITCH_MAX), w = n - tauMax;
  const d = new Float32Array(tauMax + 1);
  for (let tau = 1; tau <= tauMax; tau++) {
    let sum = 0;
    for (let i = 0; i < w; i++) { const v = x[i] - x[i + tau]; sum += v * v; }
    d[tau] = sum;
  }
  // normalize, then take the first clear dip: that's the true period rather than a multiple of it
  let running = 0, found = -1;
  const cm = new Float32Array(tauMax + 1);
  cm[0] = 1;
  for (let tau = 1; tau <= tauMax; tau++) { running += d[tau]; cm[tau] = running ? d[tau] * tau / running : 1; }
  for (let tau = Math.max(2, tauMin); tau < tauMax; tau++) {
    if (cm[tau] < 0.15) {
      while (tau + 1 < tauMax && cm[tau + 1] < cm[tau]) tau++;
      found = tau;
      break;
    }
  }
  if (found < 0) return null;
  // Some rooms and small speakers weaken a note's lowest part, and it can pass for the octave above. The giveaway: twice the period fits far better.
  for (let twice = found * 2; twice + 2 < tauMax && cm[found] > 0.04; twice = found * 2) {
    let best = twice;
    for (let t = twice - 2; t <= twice + 2; t++) if (cm[t] < cm[best]) best = t;
    if (cm[best] > cm[found] * 0.35) break;
    found = best;
  }
  const a = cm[found - 1], b = cm[found], c = cm[found + 1], bend = a + c - 2 * b;
  const period = found + (bend ? (a - c) / (2 * bend) : 0), freq = rate / period;
  return freq >= PITCH_MIN && freq <= PITCH_MAX ? { freq, clarity: 1 - b } : null;
}

/* ---------- from pitches to notes played ---------- */
// An iPad's microphone, with its voice processing off, can be very quiet: a piano may reach it 100 times softer than a recording.
const QUIETEST = 0.0003;
// feed() takes one frame and returns a MIDI note number the moment a new note is sure, else null.
// A note must hold steady for a few frames, and a ringing note can't fire twice: it takes a fresh attack or silence.
class NoteTracker {
  constructor() { this.candidate = null; this.count = 0; this.armed = true; this.last = null; this.floor = 0.002; this.smooth = 0; this.current = null; this.level = 0; this.sinceAttack = 99; this.prev = 0; this.peak = 0; this.tune = 0; this.exact = null; this.deaf = false; }
  // The app is making a sound of its own. Afterwards, a key still held down from before mustn't count again, but a different one does.
  deafen() { this.deaf = true; this.candidate = null; this.count = 0; }
  feed(samples, sampleRate) {
    let e = 0;
    for (let i = 0; i < samples.length; i++) e += samples[i] * samples[i];
    const rms = Math.sqrt(e / samples.length);
    this.level = rms;
    // the room's background level follows quiet moments quickly and loud ones very slowly
    this.floor = rms < this.floor ? this.floor * 0.8 + rms * 0.2 : this.floor * 1.002;
    this.floor = Math.max(QUIETEST / 4, this.floor);
    const loud = rms > Math.max(QUIETEST, this.floor * 3);
    if (this.deaf) { this.deaf = false; this.armed = false; this.prev = this.smooth = rms; this.sinceAttack = 0; this.peak = 0; }
    // one strike stays loud across several overlapping frames, so it only counts as one attack
    this.sinceAttack++;
    const rising = rms > this.prev * 1.15;
    this.prev = rms;
    const attack = rising && this.sinceAttack >= 4 && rms > this.smooth * 1.3 && loud;
    if (attack) this.sinceAttack = 0;
    this.smooth = this.smooth * 0.7 + rms * 0.3;
    if (!loud) { this.candidate = null; this.count = 0; this.armed = true; this.current = null; this.peak = 0; return null; }
    if (attack) this.armed = true;
    const pitch = detectPitch(samples, sampleRate);
    if (!pitch) { this.count = 0; return null; }
    // tune: how many cents this piano is above (or below) concert pitch
    this.exact = 69 + 12 * Math.log2(pitch.freq / 440) - this.tune / 100;
    const midi = Math.round(this.exact);
    if (midi === this.candidate) this.count++; else { this.candidate = midi; this.count = 1; }
    this.current = midi;
    const newName = this.last == null || midi % 12 !== this.last % 12;
    // the same letter in another octave: a real new key follows a strike, while a ringing note can only seem to change octave
    const newOctave = !newName && midi !== this.last && this.sinceAttack < 30;
    this.peak = Math.max(this.peak, rms);
    // a ringing piano note swells and fades as it dies away; striking the same key again has to come back near its full strength
    if (!newName && !newOctave && rms < this.peak * .7) { this.armed = false; return null; }
    // a clearly different note counts even without a sharp attack; the same one needs a fresh strike
    if ((this.armed && this.count >= 3) || (newName && this.count >= 5) || (newOctave && this.count >= 5)) {
      this.armed = false; this.last = midi; this.count = 0; this.peak = rms;
      return midi;
    }
    return null;
  }
}

/* ---------- the microphone ---------- */
const FRAME_SIZE = 4096, FRAME_MS = 50;
const mic = { status: 'off', ctx: null, silent: 0, stream: null, source: null, analyser: null, timer: null, tracker: null, onNote: null, onFrame: null, onStatus: null };
function micSetStatus(s) { mic.status = s; mic.onStatus?.(s); }
// Room rumble, mains hum and hiss sit below and above a piano's notes, and bury a quiet one, so they're filtered out first.
function micFilters(a, node) {
  for (const [type, frequency] of [['highpass', 130], ['highpass', 130], ['lowpass', 3000]]) {
    const f = a.createBiquadFilter(); f.type = type; f.frequency.value = frequency; node.connect(f); node = f;
  }
  return node;
}
// An iPad plays sound very quietly while its microphone is on, and an audio engine from before may go silent. So Note Beast's roars go
// through the microphone's own engine, turned up; the compressor keeps them from crackling. How loud is a grown-ups setting.
const ROAR_LEVEL = [0, .6, 1.6, 4];  // off, soft, normal, loud
function micVoice(a) {
  audioReady();
  mic.home = mic.home || { actx, masterGain };
  const squash = a.createDynamicsCompressor();
  squash.threshold.value = -12; squash.ratio.value = 12; squash.connect(a.destination);
  actx = a; masterGain = a.createGain(); masterGain.gain.value = ROAR_LEVEL[state.pianoSounds]; masterGain.connect(squash);
}
// While the app is listening, a sound is kept short, because the microphone has to ignore everything until it ends.
let roaring = false;
function roarAtPiano(play, secs = 1.5) {
  if (!state.pianoSounds || !audioReady()) return;
  const keep = masterGain, was = soundingUntil, g = actx.createGain(), t = actx.currentTime;
  g.gain.setValueAtTime(1, t); g.gain.setValueAtTime(1, t + secs - .35); g.gain.linearRampToValueAtTime(0, t + secs);
  g.connect(keep); masterGain = g; roaring = true;
  try { play(); } finally { masterGain = keep; roaring = false; }
  soundingUntil = Math.max(was, Math.min(soundingUntil, performance.now() + secs * 1000 + 250));
}
function micListenTo(a, node) {
  mic.source = node;
  micVoice(a);
  mic.analyser = a.createAnalyser();
  mic.analyser.fftSize = FRAME_SIZE;
  micFilters(a, node).connect(mic.analyser);
  mic.tracker = new NoteTracker();
  mic.tracker.tune = state.pianoTune || 0;
  mic.silent = 0;
  const buf = new Float32Array(FRAME_SIZE);
  clearInterval(mic.timer);
  mic.timer = setInterval(() => {
    if (a.state !== 'running') a.resume().catch(() => {});  // an iPad can interrupt listening without saying so
    mic.analyser.getFloatTimeDomainData(buf);
    mic.silent = buf.some(v => v) ? 0 : mic.silent + 1;  // frames of nothing at all: the microphone isn't really on
    // the app's own sounds must not count as the child playing
    const deaf = performance.now() < soundingUntil;
    document.querySelector('.listen-panel')?.classList.toggle('deaf', deaf);  // the box dims, so it's clear to wait a moment
    if (deaf) { mic.tracker.deafen(); return; }
    const note = mic.tracker.feed(buf, a.sampleRate);
    mic.onFrame?.(mic.tracker);
    if (note != null) mic.onNote?.(note);
  }, FRAME_MS);
}
let micAsk = 0;  // each request has a number, so one that's answered after the child has moved on is dropped
async function startMic() {
  if (mic.status === 'on' || mic.status === 'asking') return;
  const ask = ++micAsk;
  if (!navigator.mediaDevices?.getUserMedia) return micSetStatus('none');
  micSetStatus('asking');
  try {
    // Phone voice processing would treat a piano as noise, so it's all switched off.
    const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    if (ask !== micAsk) { stream.getTracks().forEach(t => t.stop()); return; }
    mic.stream = stream;
    // Listening gets its own audio engine, made after the microphone is on: on an iPad, one made earlier can hear only silence.
    const AC = window.AudioContext || window.webkitAudioContext;
    mic.ctx = new AC();
    mic.ctx.resume().catch(() => {});
    micListenTo(mic.ctx, mic.ctx.createMediaStreamSource(mic.stream));
    micSetStatus('on');
  } catch (e) {
    if (ask !== micAsk) return;
    stopMic();
    micSetStatus(e.name === 'NotAllowedError' ? 'denied' : 'none');
  }
}
function stopMic() {
  micAsk++;
  clearInterval(mic.timer);
  mic.timer = null;
  if (mic.home) { ({ actx, masterGain } = mic.home); mic.home = null; }
  try { mic.source?.disconnect(); } catch (e) {}
  mic.stream?.getTracks().forEach(t => t.stop());
  mic.ctx?.close().catch(() => {});
  mic.ctx = mic.stream = mic.source = mic.analyser = mic.tracker = null;
  if (mic.status !== 'off') micSetStatus('off');
}
