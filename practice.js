/* Faster note learning (Katie, 2026-11-28, from the suggestions list):
   1. Daily Mix: one button, about 5 minutes on his trickiest notes (reading, drawing and finding them), then a reward.
   2. Speed Notes: a timed set of 20 notes; it keeps his times, so he can beat his own record, and finds his slowest notes.
   3. Just my notes: the notes he knows, plus one new one once he's quick with the rest (used by the Challenge and the Labors).
   Every note's first-try record and answer times live in state.noteStats, keyed 'clef:pitch' (like 't:G4'). */

/* ---------- each note's record ---------- */
const nkey = (c, p) => `${c}:${p}`;
function noteStat(c, p, first, ms) {
  state.noteStats = state.noteStats || {};
  const s = state.noteStats[nkey(c, p)] = state.noteStats[nkey(c, p)] || { r: 0, m: 0, ms: [] };
  if (first) { s.r++; if (ms > 0 && ms < 30000) s.ms = [...s.ms, Math.round(ms)].slice(-6); } else s.m++;
  s.t = Date.now();
}
const statOf = (c, p) => state.noteStats?.[nkey(c, p)];
const avgMs = (c, p) => { const s = statOf(c, p); return s && s.ms.length >= 2 ? s.ms.reduce((a, b) => a + b, 0) / s.ms.length : null; };
const QUICK_MS = 3500;
// The slowest notes, from first-try answer times (at least two answers each), slowest first.
function slowestNotes(n = 5) {
  return Object.entries(state.noteStats || {}).filter(([, s]) => s.ms.length >= 2)
    .map(([k, s]) => [k, s.ms.reduce((a, b) => a + b, 0) / s.ms.length]).sort((a, b) => b[1] - a[1]).slice(0, n);
}
const noteLabel = k => { const [c, p] = k.split(':'); return `${p === 'C4' ? 'Middle C' : letterOf(stepOf(p))} (${c === 't' ? 'treble' : c === 'b' ? 'bass' : CLEF_NAMES[c].toLowerCase()}, ${p})`; };
const secs = ms => `${(ms / 1000).toFixed(1)} s`;

/* ---------- Just my notes ---------- */
// The note items of Out from Middle C, in teaching order, one per clef and pitch.
function pathNotes() {
  const seen = new Set(), out = [];
  for (const it of allItems('path')) if (it.note && it.clef && it.p && !seen.has(nkey(it.clef, it.p))) { seen.add(nkey(it.clef, it.p)); out.push(it); }
  return out;
}
const LANDMARK_NOTES = [['t', 'C4'], ['b', 'C4'], ['t', 'G4'], ['b', 'F3']];
// Does he know this note? From the lessons, or from first tries in the games.
function knowsNote(c, p) {
  if (pathNotes().some(it => it.clef === c && it.p === p && isKnown(it.wid))) return true;
  const s = statOf(c, p); return !!s && s.r - s.m >= 3;
}
// His notes on these clefs: the landmarks, the notes he knows, and one new one when he's quick with the rest.
function myNotes(clefs = ['t', 'b']) {
  const ok = ([c]) => clefs.includes(c);
  const mine = LANDMARK_NOTES.filter(ok).map(x => [...x]);
  for (const it of pathNotes()) if (clefs.includes(it.clef) && !mine.some(([c, p]) => c === it.clef && p === it.p) && knowsNote(it.clef, it.p)) mine.push([it.clef, it.p]);
  // quick: every note with times is under 3.5 seconds on average, and none is missed more than it's right
  const quick = mine.every(([c, p]) => { const a = avgMs(c, p), s = statOf(c, p); return (a == null || a < QUICK_MS) && (!s || s.m <= s.r); });
  const next = pathNotes().find(it => clefs.includes(it.clef) && !mine.some(([c, p]) => c === it.clef && p === it.p));
  if (quick && next) mine.push([next.clef, next.p]);
  return mine;
}

/* ---------- 1. Daily Mix ---------- */
const DAILY_N = 12;
const todayKey = () => new Date().toDateString();
// How shaky a note is: not yet known, missed more than right, slow, or due to come back.
function weakness(it) {
  const w = rec(it.wid) || { r: 0, m: 0 }, s = statOf(it.clef, it.p), a = avgMs(it.clef, it.p);
  let score = 1 + (isKnown(it.wid) ? 0 : 3) + Math.max(0, (w.m || 0) - (w.r || 0)) + (s ? Math.max(0, s.m - s.r) : 0);
  if (a != null) score += a > 6000 ? 4 : a > QUICK_MS ? 2 : 0;
  return score;
}
let FORCE_NOTE_MODE = null;  // read by makeProblem: the Daily Mix asks each note a set way (name it, draw it, find it on the keys)
function buildDaily() {
  const cands = pathNotes().filter(it => isSeen(it.wid) || LANDMARK_NOTES.some(([c, p]) => c === it.clef && p === it.p));
  if (cands.length < 4) return null;
  const level = it => LEVELS.path.findIndex(l => l.items.some(i => i.wid === it.wid)) + 1;
  const picks = [], used = new Map();
  // missed notes due back come first
  for (const c of dueCards().filter(c => c.topic === 'path').slice(0, 4)) { const it = findItem('path', c.wid); if (it?.note) { picks.push([it, c]); used.set(it.wid, 1); } }
  for (let tries = 0; picks.length < DAILY_N && tries < 200; tries++) {
    const pool = cands.filter(it => (used.get(it.wid) || 0) < 2 && picks.at(-1)?.[0].wid !== it.wid);
    if (!pool.length) break;
    let r = Math.random() * pool.reduce((t, it) => t + weakness(it), 0), it = pool[0];
    for (const x of pool) { r -= weakness(x); if (r <= 0) { it = x; break; } }
    picks.push([it, null]); used.set(it.wid, (used.get(it.wid) || 0) + 1);
  }
  // name it, draw it, find it: the same notes asked three ways (Katie wants more drawing; suggestion 5)
  const modes = ['letters', 'place', 'key'];
  roundSeen.clear();
  const probs = picks.map(([it, card], i) => {
    FORCE_NOTE_MODE = modes[i % 3];
    const q = makeProblem('path', Math.max(1, level(it)), card ? card.seed : newSeed(), card ? 'again' : 'daily', it.wid);
    FORCE_NOTE_MODE = null;
    if (card) q.card = card.id;
    roundSeen.add(it.wid);
    return q;
  });
  return { probs, i: 0, results: [], cleared: 0, learned: [], daily: true };
}
function startDaily() {
  audioReady();
  sess = buildDaily() || buildSession();
  screen = 'play'; render(); enterSlide(); window.scrollTo?.({ top: 0 });
}
// The reward after the mix: a Labors journey one day, the Challenge the next.
const dailyReward = () => (state.dailyRewardTurn || 0) % 2 ? 'challenge' : 'walk';
function dailyDoneHtml() {
  const r = dailyReward();
  return `<section class="reward"><h2>Reward time!</h2><p class="note">${r === 'walk' ? 'Go on one of Note Beast’s labors.' : 'Catch the Note Beast in the Challenge.'}</p>
    <button class="start big" data-act="daily-reward">${r === 'walk' ? 'Go on a journey' : 'Play the Challenge'}</button></section>`;
}
function finishDaily() {
  state.dailyDone = { ...(state.dailyDone || {}), [todayKey()]: true };
  state.dailyDone = Object.fromEntries(Object.entries(state.dailyDone).slice(-30));
  save();
}
function dailyButtonHtml() {
  const done = state.dailyDone?.[todayKey()];
  return `<section class="daily-card"><div><h2>Daily Mix</h2><p class="note">${done ? 'Done today! You can do it again.' : 'About 5 minutes on your trickiest notes: read them, draw them, find them. Then a reward!'}</p></div>
    <button class="start big" data-act="daily">${done ? 'Again' : 'Start'}</button></section>`;
}

/* ---------- 2. Speed Notes: a timed set ---------- */
const speedN = () => testMode?.short ? 5 : 20;
let speed = null;  // { notes: [[c, p]], i, t0, shownAt, wrong: [], times: [], first: [], phase: 'ready' | 'play' | 'done', clock }
function speedPool() {
  const mine = myNotes(['t', 'b']);
  // slow and shaky notes come up more often
  const weight = ([c, p]) => { const a = avgMs(c, p), s = statOf(c, p); return 1 + (a == null ? 1 : a > QUICK_MS ? 2 : 0) + (s ? Math.max(0, s.m - s.r) : 0); };
  const out = [];
  while (out.length < speedN()) {
    const pool = mine.filter(n => !out.length || nkey(...n) !== nkey(...out.at(-1)));
    let r = Math.random() * pool.reduce((t, n) => t + weight(n), 0), n = pool[0];
    for (const x of pool) { r -= weight(x); if (r <= 0) { n = x; break; } }
    out.push(n);
  }
  return out;
}
function openSpeed() { hush(); speed = { phase: 'ready' }; screen = 'speed'; render(); window.scrollTo?.({ top: 0 }); }
function startSpeed() {
  audioReady();
  speed = { notes: speedPool(), i: 0, wrong: [], times: [], first: [], phase: 'play', t0: performance.now() };
  speed.shownAt = speed.t0;
  clearInterval(speedTick); speedTick = setInterval(drawSpeedClock, 100);
  hush(); listenHere();
  render();
}
let speedTick = null;
function drawSpeedClock() {
  const el = document.getElementById('speed-clock');
  if (!el || !speed || speed.phase !== 'play') { if (screen !== 'speed') clearInterval(speedTick); return; }
  el.textContent = secs(performance.now() - speed.t0);
}
// At the piano, runs are kept apart from the ones with buttons, since finding a key takes longer than naming a note.
const speedRunsNow = () => (state.speedRuns || []).filter(r => !!r.piano === listenMode());
function speedHeard(midi) {
  const s = speed;
  if (s?.phase !== 'play') return;
  const want = midiOf(s.notes[s.i][1]);
  if (midi !== want && isTail(midi)) return;
  s.slip = '';
  if (octaveOff(midi, want)) {  // the first is free, the second makes it a miss, and the third goes on
    if (s.slipI !== s.i) { s.slipI = s.i; s.slips = 0; }
    s.slip = octaveWords(midi, want);
    if (++s.slips === 2) s.wrong.push(keyName(midi) + ' in another place');
    if (s.slips < 3) return render();
    s.slip = '';
  }
  if (midi % 12 === want % 12) heardRight(midi);
  speedLetter(keyName(midi));
}
function speedLetter(L) {
  const s = speed;
  if (!s || s.phase !== 'play' || s.wrong.includes(L)) return;
  const [c, p] = s.notes[s.i], right = letterOf(stepOf(p));
  if (L !== right) {
    s.wrong.push(L);
    if (!hearing()) tone(nearestLetter(L, midiOf(p)), 0, .4, .4);
    return render();
  }
  const ms = performance.now() - s.shownAt, first = !s.wrong.length;
  s.times[s.i] = ms; s.first[s.i] = first;
  noteStat(c, p, first, hearing() ? 0 : ms);
  if (!hearing()) tone(midiOf(p), 0, .5, .6);
  s.i++; s.wrong = [];
  if (s.i >= s.notes.length) return finishSpeed();
  s.shownAt = performance.now();
  render();
}
function finishSpeed() {
  const s = speed;
  s.phase = 'done'; s.total = performance.now() - s.t0;
  clearInterval(speedTick);
  const firstCount = s.first.filter(Boolean).length;
  state.speedRuns = [...(state.speedRuns || []), { d: Date.now(), ms: Math.round(s.total), first: firstCount, n: s.notes.length, ...(listenMode() ? { piano: 1 } : {}) }].slice(-80);
  save();
  freeSpeaker();
  if (!hearing()) setTimeout(() => playSeq([{ midi: 60, beats: .3 }, { midi: 64, beats: .3 }, { midi: 67, beats: .3 }, { midi: 72, beats: 1 }], 116), 200);
  render();
}
// the best times before this run: ever, and in the last 7 days
function speedBests() {
  const runs = speedRunsNow(), week = Date.now() - 7 * 864e5;
  const best = list => list.length ? Math.min(...list.map(r => r.ms)) : null;
  return { ever: best(runs.slice(0, -1)), week: best(runs.slice(0, -1).filter(r => r.d >= week)) };
}
function renderSpeed() {
  const s = speed, head = `<header class="top"><h1>Speed Notes</h1><button class="ghost" data-act="home">Home</button></header>`;
  if (s.phase === 'ready') {
    const runs = speedRunsNow(), ever = runs.length ? Math.min(...runs.map(r => r.ms)) : null, wk = runs.filter(r => r.d >= Date.now() - 7 * 864e5);
    return `${head}<div class="speed-ready"><p class="lesson">${listenMode() ? 'Play' : 'Name'} ${speedN()} notes as fast as you can${listenMode() ? ' on your piano' : ''}. The clock starts when you press Go!</p>
      ${ever != null ? `<p class="note">Your best: ${secs(ever)}${wk.length ? ` · Best this week: ${secs(Math.min(...wk.map(r => r.ms)))}` : ''}</p>` : ''}
      <div class="next-row"><button class="start big" data-act="speed-go">Go!</button></div></div>`;
  }
  if (s.phase === 'done') {
    const firstCount = s.first.filter(Boolean).length, b = speedBests();
    const newBest = b.ever == null || s.total < b.ever, weekBest = !newBest && (b.week == null || s.total < b.week);
    const thisRound = s.notes.map((n, i) => [nkey(...n), s.times[i]]).sort((a, b) => b[1] - a[1]).slice(0, 3);
    return `${head}<div class="speed-done"><div class="beast speed-beast">${beastSvg('happy', { laurel: newBest })}</div>
      <h2>${secs(s.total)}${newBest ? ' · Your best ever!' : weekBest ? ' · Best this week!' : ''}</h2>
      <p class="note">${firstCount} of ${s.notes.length} right on the first try.${b.ever != null && !newBest ? ` Best ever: ${secs(b.ever)}.` : ''}</p>
      <h3>Slowest this time</h3><ul class="ups">${thisRound.map(([k, ms]) => `<li>${esc(noteLabel(k))}: ${secs(ms)}</li>`).join('')}</ul>
      <div class="next-row"><button class="start" data-act="speed-go">Again!</button><button class="ghost" data-act="home">Home</button></div></div>`;
  }
  const [c, p] = s.notes[s.i];
  return `${head}<div class="speed-top"><span class="walk-count">Note ${s.i + 1} of ${s.notes.length}</span><span class="speed-clock" id="speed-clock">${secs(performance.now() - s.t0)}</span></div>
    <div class="staff-wrap speed-staff">${staffSvg({ clef: c, S: 22, width: 360, items: [{ p, d: 'w' }], noteX: 230 })}</div>
    ${hearing() ? `${listenPanel('Play it on your piano.')}<div class="feedback"><span class="how try-line">${s.slip ? esc(s.slip) : s.wrong.length ? `You played ${esc(s.wrong.at(-1))}. Look again!` : ''}</span></div>` : micProblem()}
    <div class="choices letters" ${hearing() ? 'hidden' : ''}>${['A', 'B', 'C', 'D', 'E', 'F', 'G'].map(x => `<button class="choice ${s.wrong.includes(x) ? 'no' : ''}" data-act="speed-letter" data-v="${x}" ${s.wrong.includes(x) ? 'disabled' : ''}>${x}</button>`).join('')}</div>`;
}
// For the grown-ups page: the slowest notes, from every game that times them.
function slowNotesHtml() {
  const slow = slowestNotes(6);
  return `<section><h2>Slowest notes</h2>${slow.length ? `<p class="note">Average time to name each note on the first try, from Speed Notes and the Labors. The Daily Mix and Speed Notes bring these up more often.</p><ul class="ups">${slow.map(([k, ms]) => `<li>${esc(noteLabel(k))}: ${secs(ms)}</li>`).join('')}</ul>` : '<p class="note">Not enough answers yet. Play Speed Notes or a Labor to see which notes are slowest.</p>'}</section>`;
}

// practice.js loads before app.js (the home screen draws the Daily Mix button), so its buttons are added once everything has loaded
window.addEventListener('DOMContentLoaded', () => Object.assign(ACTIONS, {
  daily() { startDaily(); },
  'daily-reward'() { state.dailyRewardTurn = (state.dailyRewardTurn || 0) + 1; save(); const r = (state.dailyRewardTurn - 1) % 2 ? 'challenge' : 'walk'; audioReady(); if (r === 'walk') startWalk(); else startChallenge(); },
  speed() { openSpeed(); },
  'speed-go'() { startSpeed(); },
  'speed-letter'(d) { speedLetter(d.v); },
}));
