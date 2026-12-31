// All problem randomness goes through rng(), which makeProblem seeds so a missed problem can come back exactly.
let rng = Math.random;
function seeded(seed) { let t = seed >>> 0; return () => { t += 0x6D2B79F5; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }
const newSeed = () => Math.floor(Math.random() * 2 ** 31);
const pick = a => a[Math.floor(rng() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const childName = () => (state.childName || '').trim();
const N = () => childName() || 'your child';
const greet = s => childName() ? `${s}, ${childName()}!` : `${s}!`;

/* ---------- topics and items ---------- */
const TOPIC = Object.fromEntries(TOPICS.map(t => [t.id, t]));
const ORDER = TOPICS.map(t => t.id);
const UNLOCK_ORDER = ['reading', 'keys', 'rhythm', 'measure', 'accidentals', 'marks', 'ears'];
const maxLevel = k => LEVELS[k].length;
const widOf = it => it.wid || (it.twin ? 'twin:' + it.p : `${it.keyOnly ? 'k:' : ''}${it.clef}:${it.p}`);
for (const k of ORDER) for (const lv of LEVELS[k]) for (const it of lv.items) { it.wid = widOf(it); it.topic = k; }
const allItems = k => LEVELS[k].flatMap(l => l.items);
const findItem = (k, wid) => allItems(k).find(i => i.wid === wid);
const anyItem = wid => { for (const k of ORDER) { const i = findItem(k, wid); if (i) return i; } return null; };
const midCName = p => p === 'C4' ? 'Middle C' : prettyName(p);
const DUR_NAME = { w: 'Whole note', h: 'Half note', q: 'Quarter note', e: 'Eighth note', s: 'Sixteenth note', 'h.': 'Dotted half note', 'q.': 'Dotted quarter note' };
const REST_NAME = { w: 'Whole rest', h: 'Half rest', q: 'Quarter rest', e: 'Eighth rest' };
const durPhrase = d => `${/^[e]/i.test(DUR_NAME[d]) ? 'an' : 'a'} ${DUR_NAME[d].toLowerCase()}`;
const beatWord = b => b === 0.25 ? 'a quarter of a beat' : b === 0.5 ? 'half a beat' : b === 1.5 ? 'one and a half beats' : b === 1 ? '1 beat' : `${b} beats`;
const beatNum = b => b === 0.25 ? '¼' : b === 0.5 ? '½' : b === 1.5 ? '1½' : String(b);
const itemLabel = i => i.note ? `${prettySym(i.p)} (${CLEF[i.clef].name}${i.keyOnly ? ', on the keys' : ''})` : i.twin ? `Twin ${prettySym(i.p)}` : i.dur ? DUR_NAME[i.dur] : i.rest ? REST_NAME[i.rest] : i.mark ? MARKS[i.mark].word : i.whiteKey ? `Key ${i.whiteKey}` : i.group ? `Group of ${i.group} black keys` : i.findKey ? prettySym(i.findKey + '4') : i.wid;

/* ---------- state ---------- */
const REVIEW_DAYS = [1, 3, 7, 14, 30], DAY = 86400000;
const startOfDay = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); };
function defaultState() {
  return {
    childName: 'Tom', levels: Object.fromEntries(ORDER.map(k => [k, 1])),
    on: { basics: true, findc: true, clefnotes: true, path: true, reading: true }, basicsAdded: 1, findcAdded: 1, clefnotesAdded: 1,
    rec: {}, mastered: {}, words: {}, cards: [], cleared: 0, chapters: {}, songs: {},
    sessions: [], log: [], done: {}, total: 0, perSession: 10, autoSpeak: false, realPiano: false, pianoSounds: 2, answerWith: 'letters',  speed: 'normal', challengeNotes: null, challengeClefs: ['t', 'b'], cClefs: false, loseEnding: 'sulk', challengeSpeed: 5, challengeUntimed: false, challengeGoal: 10, reviewMissed: 'all', stories: {}, walks: null, walkLo: 'C2', walkHi: 'C6', walkMode: 'steps', walkLeaps: false, walkLeap: 2, walkAnswer: 'letters', walkCount: 50, flash: {}, pianoTune: 0, updatedAt: 0,
  };
}
function normalize(s) {
  const hadBasics = !!(s && s.basicsAdded), hadFindC = !!(s && s.findcAdded), hadClefNotes = !!(s && s.clefnotesAdded);
  s = Object.assign(defaultState(), s || {});
  s.levels = Object.assign(defaultState().levels, s.levels);
  s.on = Object.assign({}, s.on);
  // "Real piano" was once one of the answer buttons; now it's a switch of its own, for every game (Katie, 2026-12-29)
  if (s.answerWith === 'listen') { s.answerWith = 'letters'; s.realPiano = true; }
  s.mastered = Object.assign({}, s.mastered);
  // Staff basics arrived after Tom had started: it switches on once, and Out from Middle C waits for it.
  if (!Array.isArray(s.challengeClefs)) s.challengeClefs = s.challengeClefs === 't' ? ['t'] : s.challengeClefs === 'b' ? ['b'] : ['t', 'b'];
  if (!hadBasics) { s.basicsAdded = 1; s.on.basics = true; }
  if (!hadFindC) { s.findcAdded = 1; s.on.findc = true; }
  if (!hadClefNotes) { s.clefnotesAdded = 1; s.on.clefnotes = true; }
  for (const k of Object.keys(s.mastered)) if (LEVELS[k] && (s.levels[k] || 1) < LEVELS[k].length) { delete s.mastered[k]; s.levels[k]++; }
  // The note topics were once ledger, treble and bass. They are one path now: known notes keep counting, and review cards carry over.
  if (s.on.ledger || s.on.treble || s.on.bass || s.levels.ledger) {
    delete s.on.ledger; delete s.on.treble; delete s.on.bass;
    s.on.path = true;
    for (const k of ['ledger', 'treble', 'bass']) delete s.levels[k];
    const levelOf = wid => LEVELS.path.findIndex(l => l.items.some(i => i.wid === wid)) + 1;
    const oldTopic = c => ['ledger', 'treble', 'bass'].includes(c.topic);
    s.cards = s.cards.filter(c => !oldTopic(c) || levelOf(c.wid) > 0).map(c => oldTopic(c) ? { ...c, topic: 'path', level: levelOf(c.wid) } : c);
    const open = LEVELS.path.findIndex(l => !l.items.every(i => { const w = s.words[i.wid]; return w && (w.k || (w.r || 0) - (w.m || 0) >= 2); }));
    s.levels.path = open < 0 ? LEVELS.path.length : open + 1;
  }
  return s;
}

/* ---------- storage: this device first, Supabase sync when a sync code is set ---------- */
const LS_KEY = 'toms-notes-v1';
const CODE_KEY = 'toms-notes-sync-code';
const CFG = window.NOTES_CONFIG || {};
const syncAvailable = !!(CFG.supabaseUrl && CFG.supabaseKey && window.crypto?.subtle);
function loadLocal() { try { const t = localStorage.getItem(LS_KEY); return t ? JSON.parse(t) : null; } catch (e) { return null; } }

/* ---------- players: each child keeps their own progress ---------- */
// The family holds every player's progress; `state` is the player on this device right now.
// Progress saved before players existed becomes the first player, so nothing is lost.
const PLAYER_KEY = 'toms-notes-player';
function asFamily(raw) {
  if (raw && raw.kids) return { kids: raw.kids, order: (raw.order || Object.keys(raw.kids)).filter(id => raw.kids[id]), updatedAt: raw.updatedAt || 0 };
  return { kids: { p1: raw || null }, order: ['p1'], updatedAt: raw?.updatedAt || 0 };
}
let family = asFamily(loadLocal());
for (const id of family.order) family.kids[id] = normalize(family.kids[id]);
let playerId = (() => { try { return localStorage.getItem(PLAYER_KEY); } catch (e) { return null; } })();
if (!family.kids[playerId]) playerId = family.order[0];
let state = family.kids[playerId];
// Test mode (testmode.js): Tom's real progress is set aside and a throwaway copy plays instead; nothing is saved or synced
let testMode = null;
function saveLocal() {
  if (testMode) return;
  family.kids[playerId] = state;
  try { localStorage.setItem(LS_KEY, JSON.stringify(family)); localStorage.setItem(PLAYER_KEY, playerId); } catch (e) {}
}
function switchPlayer(id) {
  if (testMode) testEnd();
  if (!family.kids[id]) return;
  family.kids[playerId] = state;
  playerId = id;
  state = family.kids[id];
  saveLocal();
}
function addPlayer(name) {
  const id = 'p' + Date.now().toString(36);
  const kid = normalize(null);
  kid.childName = name;
  kid.updatedAt = Date.now();
  family.kids[id] = kid;
  family.order.push(id);
  return id;
}
function removePlayer(id) {
  if (id === playerId || family.order.length < 2) return;
  delete family.kids[id];
  family.order = family.order.filter(x => x !== id);
  family.updatedAt = Date.now();
  saveLocal(); pushRemote();
}
// Two copies of the family meet (this device and the synced copy): each player keeps whichever copy is newer.
function mergeFamily(remote) {
  const r = asFamily(remote);
  let changed = false, newerHere = false;
  for (const id of r.order) {
    const theirs = r.kids[id], mine = family.kids[id];
    if (!mine) { family.kids[id] = normalize(theirs); family.order.push(id); changed = true; }
    else if ((theirs?.updatedAt || 0) > (mine.updatedAt || 0)) { family.kids[id] = normalize(theirs); changed = true; }
    else if ((theirs?.updatedAt || 0) < (mine.updatedAt || 0)) newerHere = true;
  }
  if (family.order.some(id => !r.kids[id])) newerHere = true;
  if (changed && !testMode) { state = family.kids[playerId] || family.kids[family.order[0]]; playerId = family.kids[playerId] ? playerId : family.order[0]; }
  return { changed, newerHere };
}
let micTest = false, micLog = [], confirmRemove = null;
let screen = 'home', sess = null, lastChanges = [], song = null, confirmWipe = false, confirmTopic = null, confirmChallengeReset = false;
const sync = { code: '', key: '', status: 'off', lastAt: 0, saving: false, dirty: false, error: '' };
try { sync.code = localStorage.getItem(CODE_KEY) || ''; } catch (e) {}

const CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
function newCode() {
  const bytes = crypto.getRandomValues(new Uint8Array(12));
  const raw = [...bytes].map(b => CODE_ALPHABET[b % CODE_ALPHABET.length]).join('');
  return `${raw.slice(0, 4)}-${raw.slice(4, 8)}-${raw.slice(8)}`;
}
function cleanCode(c) {
  const raw = String(c).toUpperCase().replace(/[^A-Z0-9]/g, '');
  return raw.length === 12 ? `${raw.slice(0, 4)}-${raw.slice(4, 8)}-${raw.slice(8)}` : '';
}
// Shares the Chalkboard's Supabase table; the different prefix keeps this app's progress in its own row.
async function keyFor(code) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('toms-notes:' + code));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}
async function rpc(fn, body) {
  const res = await fetch(`${CFG.supabaseUrl}/rest/v1/rpc/${fn}`, {
    method: 'POST',
    headers: Object.assign({ apikey: CFG.supabaseKey, 'Content-Type': 'application/json' }, CFG.supabaseKey.startsWith('sb_') ? {} : { Authorization: `Bearer ${CFG.supabaseKey}` }),
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`${fn} failed (${res.status})`);
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}
async function pushRemote() {
  if (!sync.key) return;
  if (sync.saving) { sync.dirty = true; return; }
  sync.saving = true;
  try { await rpc('chalkboard_save', { p_key: sync.key, p_data: family }); sync.status = 'ok'; sync.lastAt = Date.now(); sync.error = ''; }
  catch (e) { sync.status = 'error'; sync.error = navigator.onLine === false ? 'offline' : String(e.message || e); }
  sync.saving = false;
  if (screen === 'parent') render();
  if (sync.dirty) { sync.dirty = false; pushRemote(); }
}
// The newer copy wins: progress is saved after every answer, so the newest device has everything.
async function pullRemote() {
  if (!sync.key) return;
  try {
    const remote = await rpc('chalkboard_get', { p_key: sync.key });
    sync.status = 'ok'; sync.lastAt = Date.now(); sync.error = '';
    if (!remote) pushRemote();
    else {
      const { changed, newerHere } = mergeFamily(remote);
      if (changed) saveLocal();
      if (newerHere) pushRemote();
    }
  } catch (e) { sync.status = 'error'; sync.error = navigator.onLine === false ? 'offline' : String(e.message || e); }
  if (screen === 'home' || screen === 'parent') render();
}
async function startSync(code) {
  sync.code = code;
  try { localStorage.setItem(CODE_KEY, code); } catch (e) {}
  sync.key = await keyFor(code);
  sync.status = 'syncing';
  await pullRemote();
}
function stopSync() {
  sync.code = ''; sync.key = ''; sync.status = 'off';
  try { localStorage.removeItem(CODE_KEY); } catch (e) {}
}
function save() { if (testMode) return; state.updatedAt = Date.now(); family.updatedAt = state.updatedAt; saveLocal(); pushRemote(); }
function initSync() {
  if (!syncAvailable) return;
  if (sync.code) startSync(sync.code);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') pullRemote(); });
  window.addEventListener('online', () => pullRemote());
}

/* ---------- speech ---------- */
const canSpeak = 'speechSynthesis' in window;
const VOICE_PREF = ['Samantha', 'Ava', 'Allison', 'Google US English', 'Microsoft Aria', 'Karen', 'Daniel'];
function chosenVoice() {
  let voices = [];
  try { voices = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)); } catch (e) {}
  for (const name of VOICE_PREF) { const hit = voices.find(v => v.name.startsWith(name)); if (hit) return hit; }
  return voices[0] || null;
}
function say(text) {
  if (!canSpeak || !text) return;
  try {
    speechSynthesis.cancel();
    const v = chosenVoice(), u = new SpeechSynthesisUtterance(text.replaceAll('♯', ' sharp').replaceAll('♭', ' flat'));
    u.lang = v ? v.lang : 'en-US';
    if (v) u.voice = v;
    u.rate = state.speed === 'slow' ? 0.8 : 0.95;
    speechSynthesis.speak(u);
  } catch (e) {}
}

/* ---------- speaking answers: a test on the grown-ups page ---------- */
// Safari's speech recognition (the iPad's dictation). This is only a test for now: Tom says letters and it
// shows what the iPad heard and which note letter that would count as. Sound goes to Apple to become text.
const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
let speechTest = null;  // { on, status, log: [{ alts, letter }] }
// The words a child's letter is likely to come back as. Single letters sound alike, so this is generous.
const SPOKEN_LETTERS = {
  A: ['a', 'ay', 'aye', 'eh', 'hey', 'hay', 'eight'],
  B: ['b', 'be', 'bee', 'bea', 'beat', 'v', 'vee'],
  C: ['c', 'see', 'sea', 'si', 'cee', 'she', 'seed', 'z', 'zee'],
  D: ['d', 'dee', 'de', 'the', 'tea', 't', 'tee'],
  E: ['e', 'ee', 'eee', 'he', 'yee', 'ye'],
  F: ['f', 'eff', 'ef', 'if', 'elf', 'off'],
  G: ['g', 'gee', 'jee', 'ji', 'gi', 'jean', 'g.'],
};
function spokenLetter(text) {
  const t = text.toLowerCase().replace(/[^a-z ]/g, ' ').trim();
  if (/\bmiddle\s+(c|see|sea)\b/.test(t)) return 'C';
  for (const w of t.split(/\s+/).reverse()) for (const [L, words] of Object.entries(SPOKEN_LETTERS)) if (words.includes(w)) return L;
  return '';
}
function startSpeechTest() {
  if (!SpeechRec) { speechTest = { on: false, status: 'unsupported', log: [] }; return; }
  stopMic(); micTest = false;
  speechTest = { on: true, status: 'starting', log: [] };
  const rec = new SpeechRec();
  rec.lang = 'en-US'; rec.continuous = true; rec.interimResults = false; rec.maxAlternatives = 5;
  rec.onstart = () => { if (speechTest) { speechTest.status = 'listening'; drawSpeechTest(); } };
  rec.onresult = e => {
    for (let i = e.resultIndex; i < e.results.length; i++) {
      if (!e.results[i].isFinal) continue;
      const alts = [...e.results[i]].map(a => a.transcript.trim()).filter(Boolean);
      const letter = alts.map(spokenLetter).find(Boolean) || '';
      speechTest.log.unshift({ alts, letter });
      speechTest.log = speechTest.log.slice(0, 12);
    }
    drawSpeechTest();
  };
  rec.onerror = e => { if (speechTest && e.error !== 'no-speech' && e.error !== 'aborted') { speechTest.status = e.error; speechTest.on = false; drawSpeechTest(); } };
  // Safari stops listening after a pause; start again while the test is on
  rec.onend = () => { if (speechTest?.on && screen === 'parent') { try { rec.start(); } catch (err) {} } };
  speechTest.rec = rec;
  try { rec.start(); } catch (err) { speechTest.status = 'failed'; speechTest.on = false; }
  // if the iPad never says it has started, say so rather than waiting forever
  setTimeout(() => { if (speechTest?.status === 'starting') { speechTest.status = 'stuck'; drawSpeechTest(); } }, 6000);
}
function stopSpeechTest() { if (!speechTest) return; speechTest.on = false; try { speechTest.rec?.abort(); } catch (e) {} speechTest = null; }
function speechTestHtml() {
  const t = speechTest;
  if (!t) return '';
  const why = {
    unsupported: 'This browser doesn’t offer speech recognition here.',
    'not-allowed': 'Speech recognition was blocked. In the iPad’s Settings, allow the microphone and Speech Recognition for this site (and check Siri & Dictation is on), then try again.',
    'service-not-allowed': 'The iPad won’t allow speech recognition here. If Note Beast is open from the home screen, try the same page in Safari instead.',
    network: 'Speech recognition needs the internet, and it couldn’t connect.',
    'audio-capture': 'No microphone could be found.',
    failed: 'Speech recognition couldn’t start.',
    stuck: 'Speech recognition didn’t start. If Note Beast is open from the home screen, try the same page in Safari. Otherwise check Settings: Siri & Dictation, and the microphone for this site.',
  }[t.status];
  if (why) return `<p class="note">${why}</p>`;
  return `<div class="listen-panel"><span class="listen-dot"></span><span class="listen-text">${t.status === 'listening' ? `Have ${esc(N())} say note letters, one at a time: A, B, C…` : 'Starting…'}</span></div>
    <ul class="list" id="speech-log">${speechLogHtml()}</ul>`;
}
const speechLogHtml = () => speechTest.log.map(x => `<li><span>Heard “${esc(x.alts[0] || '')}”${x.alts.length > 1 ? ` <small class="note">(or ${x.alts.slice(1).map(a => `“${esc(a)}”`).join(', ')})</small>` : ''}</span><strong>${x.letter ? `= ${x.letter}` : 'no letter'}</strong></li>`).join('');
function drawSpeechTest() {
  const box = document.getElementById('speech-test');
  if (box) box.innerHTML = speechTestHtml();
}

/* ---------- answering out loud ('Say it') ---------- */
// While a question takes a letter, the iPad listens; a letter Tom says counts the same as tapping that letter's button.
const speakMode = () => state.answerWith === 'speak' && !state.realPiano;
let speech = null;  // { on, status, rec, heard }
const speechWanted = p => !!p && !p.done && ((p.layout === 'letters' && p.choices) || (p.mode === 'row' && !p.rowKeys));
function startSpeech() {
  if (speech?.on) return;
  if (!SpeechRec) { speech = { on: false, status: 'unsupported' }; return; }
  speech = { on: true, status: 'starting', heard: '' };
  const rec = new SpeechRec();
  rec.lang = 'en-US'; rec.continuous = true; rec.interimResults = false; rec.maxAlternatives = 5;
  rec.onstart = () => { if (speech) { speech.status = 'listening'; drawSpeakBar(); } };
  rec.onresult = e => {
    for (let i = e.resultIndex; i < e.results.length; i++) {
      if (!e.results[i].isFinal) continue;
      // the app's own voice reading aloud mustn't count as an answer
      if (window.speechSynthesis?.speaking) continue;
      const alts = [...e.results[i]].map(a => a.transcript.trim()).filter(Boolean);
      spokenAnswer(alts.map(spokenLetter).find(Boolean) || '', alts[0] || '');
    }
  };
  rec.onerror = e => { if (speech && !['no-speech', 'aborted'].includes(e.error)) { speech.status = e.error; speech.on = false; drawSpeakBar(); } };
  // Safari stops after a pause: keep listening while there are questions to answer
  rec.onend = () => { if (speech?.on && screen === 'play' && speakMode()) { try { rec.start(); } catch (err) { speech.status = 'stopped'; speech.on = false; drawSpeakBar(); } } };
  speech.rec = rec;
  try { rec.start(); } catch (err) { speech.status = 'failed'; speech.on = false; }
}
function stopSpeech() { if (!speech) return; speech.on = false; try { speech.rec?.abort(); } catch (e) {} speech = null; }
function spokenAnswer(letter, words) {
  if (screen !== 'play' || !sess) return;
  const p = sess.probs[sess.i];
  if (!speechWanted(p)) return;
  speech.heard = letter ? `I heard ${letter}.` : words ? `I heard “${words}”. Say a note letter.` : '';
  if (!letter) return drawSpeakBar();
  if (p.mode === 'row') return rowPress(letter);
  const idx = p.choices.findIndex(c => c.t === letter);
  if (idx >= 0) answer(idx); else drawSpeakBar();
}
function speakBarHtml() {
  const why = { unsupported: 'Speaking doesn’t work on this device, so use the buttons.', 'not-allowed': 'Speaking is blocked, so use the buttons. A grown-up can allow the microphone and Speech Recognition in Settings.', 'service-not-allowed': 'The iPad won’t allow speaking here, so use the buttons. It may work in Safari instead of from the home screen.', network: 'Speaking needs the internet, so use the buttons for now.', failed: 'Speaking couldn’t start, so use the buttons.', stopped: '' }[speech?.status];
  if (why !== undefined) return `<div class="speak-bar">${why ? `<span>${why}</span>` : ''}<button class="ghost" data-act="speak-again">🎤 Listen again</button></div>`;
  return `<div class="speak-bar"><span class="listen-dot"></span><span>${speech?.status === 'listening' ? 'Say the letter, or tap it.' : 'Getting ready to listen…'}</span><strong>${esc(speech?.heard || '')}</strong></div>`;
}
function drawSpeakBar() {
  document.getElementById('speak-bar')?.remove();
  if (speech && sess && speech.at !== sess.i) { speech.at = sess.i; speech.heard = ''; }  // a new question starts clean
  if (screen !== 'play' || !speakMode() || !sess || !speechWanted(sess.probs[sess.i])) return;
  const anchor = document.getElementById('problem');
  anchor?.insertAdjacentHTML('afterend', `<div id="speak-bar">${speakBarHtml()}</div>`);
}

/* ---------- Walking Up and Down settings: the lowest and highest note of the walk ---------- */
const WALK_NAMES = { C6: 'the C above the treble staff', A5: 'first ledger line above the treble staff', G4: 'treble G', C5: 'treble C, 3rd space', C4: 'Middle C', F3: 'bass F', C3: 'bass C, 2nd space', E2: 'first ledger line below the bass staff', C2: 'the C below the bass staff' };
function renderWalkSettings() {
  const all = []; for (let s = stepOf('C6'); s >= stepOf('C2'); s--) all.push(pitchOf(s));
  const opt = (p, cur) => `<option value="${p}" ${p === cur ? 'selected' : ''}>${p}${WALK_NAMES[p] ? ` (${WALK_NAMES[p]})` : ''}</option>`;
  const lo = state.walkLo || 'C2', hi = state.walkHi || 'C6', count = stepOf(hi) - stepOf(lo) + 1;
  return `<section>
    <h2>The Labors of Note Beast</h2>
    <div class="row-btns"><span>Notes per round</span><div class="seg seg-wrap">${[10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map(n => `<button data-act="walkcount" data-n="${n}" aria-pressed="${(state.walkCount || 50) === n}">${n}</button>`).join('')}</div></div>
    ${listenMode() ? '<p class="note"><strong>“At the real piano” is on, so the Labors are played on your piano.</strong> Turn it off in Settings to use the buttons below.</p>' : ''}
    <div class="row-btns"><span>Answer with</span><div class="seg">${[['letters', 'Letter buttons'], ['keys', 'Piano keys']].map(([v, t]) => `<button data-act="walkanswer" data-v="${v}" aria-pressed="${(state.walkAnswer || 'letters') === v}">${t}</button>`).join('')}</div></div>
    <p class="note">${state.walkAnswer === 'keys' ? 'Piano keys: each note is played on its exact key. The keyboard shows as many keys as fit at a comfortable size: the whole range if it fits, otherwise a part of it that stays put for 8 to 12 notes, then moves (with a little run of notes) so a hand can’t just rest in one place.' : 'Letter buttons: any C is answered with the C button.'}</p>
    <div class="row-btns"><span>Notes move</span><div class="seg seg-wrap">${[['steps', 'Up and down by steps'], ['jump', 'Jump around'], ['mine', 'Just my notes'], ['song', 'Song melodies']].map(([v, t]) => `<button data-act="walkmode" data-v="${v}" aria-pressed="${(state.walkMode || 'steps') === v}">${t}</button>`).join('')}</div></div>
    ${state.walkMode === 'song' ? laborSongSelect() : ''}
    <p class="note">${state.walkMode === 'song' ? `Song melodies: ${esc(N())} names the notes of a familiar tune, in C major and simplified, one note at a time. A round is as long as the song, and the whole tune plays at the end. The range and notes-per-round settings aren’t used.` : state.walkMode === 'mine' ? `Just my notes: only the notes ${esc(N())} knows (and one new note once the rest are quick), jumping around; the range below is not used.` : state.walkMode === 'jump' ? 'Jump around: each note can be anywhere in the range, never the same note twice in a row.' : `Up and down by steps: each note is one step up or down from the one before${state.walkLeaps ? ' (apart from the leaps below)' : ''}, and the line changes direction often, so watch whether it went up or down.`}</p>
    ${(state.walkMode || 'steps') === 'steps' ? walkLeapSettings() : ''}
    ${walkSharpSettings()}
    <p class="note">The highest and lowest notes the walk goes to. Narrow it to practice fewer notes; a round is still ${state.walkCount || 50} notes, ${state.walkMode === 'jump' ? 'all inside the range' : 'going back and forth inside the range'}.</p>
    <div class="row-btns"><label for="walk-hi">Highest note</label><select id="walk-hi" class="pick">${all.map(p => opt(p, hi)).join('')}</select></div>
    <div class="row-btns"><label for="walk-lo">Lowest note</label><select id="walk-lo" class="pick">${all.map(p => opt(p, lo)).join('')}</select></div>
    <p class="note" id="walk-range-note">${count} notes, from ${lo} up to ${hi}.</p>
    <div class="row-btns"><button class="link" data-act="walk-full">Use the whole range (C2 to C6)</button></div>
  </section>`;
}

/* ---------- Note Beast Challenge settings (grown-ups page) ---------- */
// Key signature: one menu, grouped, with a small staff showing what it means
function keyOptions(k = challengeKeySetting(), each = 'sign') {
  const cur = String(k), opt = (v, t) => `<option value="${v}" ${String(v) === cur ? 'selected' : ''}>${t}</option>`, range = n => Array.from({ length: 7 }, (_, i) => (i + 1) * n);
  return `${opt(0, 'None: white keys only')}<optgroup label="Start here: a sharp or flat beside the note">${opt('acc', 'Pick your own sharps and flats')}</optgroup><optgroup label="Key signatures: sharps">${range(1).map(k => opt(k, `${sigName(k)} (${MAJOR_OF[k]} major)`)).join('')}</optgroup>`
    + `<optgroup label="Key signatures: flats">${range(-1).map(k => opt(k, `${sigName(k)} (${MAJOR_OF[k]} major)`)).join('')}</optgroup>`
    + `<optgroup label="Key signatures: a different one on every ${each}">${opt('mix5', 'Mixed, up to 5 sharps or flats')}${opt('mix7', 'Mixed, up to 7 sharps or flats')}</optgroup>`;
}
// The pick-your-own panel: a row of 7 sharps and a row of 7 flats; any mix can be lit (challenge.js has the picking)
function accPanel(which) {
  const on = accPicks(which), b = a => `<button class="acc-pick" data-act="acc-pick" data-w="${which}" data-a="${a}" aria-pressed="${on.includes(a)}">${a[0]}${a[1] === '#' ? '♯' : '♭'}</button>`;
  const ex = staffSvg({ clef: 't', S: 9, width: 190, items: [{ p: 'F4', d: 'w', acc: '#' }, { p: 'B4', d: 'w', acc: 'b' }, { p: 'F4', d: 'w', acc: 'n' }], tight: true, even: true });
  return `<div class="acc-panel"><p class="note">Light up the sharps and flats to mix in. Each lit one gives its letter an even chance: with F♯ lit, an F comes up as F or F♯ half and half. Any mix works, like F♯ with B♭.</p>
    <div class="acc-grid" role="group" aria-label="Sharps to mix in"><span>Sharps</span>${ACC_SHARPS.map(b).join('')}</div>
    <div class="acc-grid" role="group" aria-label="Flats to mix in"><span>Flats</span>${ACC_FLATS.map(b).join('')}</div>
    <div class="row-btns"><button class="link" data-act="acc-pick" data-w="${which}" data-a="all">Light them all</button><button class="link" data-act="acc-pick" data-w="${which}" data-a="none">Clear</button></div>
    ${on.length ? '' : '<p class="note"><strong>None lit, so every note is plain.</strong></p>'}
    <div class="ckey-staff">${ex}</div><p class="note">When a plain note follows the same letter with a sharp or flat, it gets a reminder natural in brackets: the (♮) means the sharp or flat no longer counts.</p></div>`;
}
function keyPreview(k = challengeKeySetting(), each = 'sign') {
  if (k === 'acc') return accPanel(each === 'sign' ? 'challenge' : 'walk');
  if (typeof k !== 'number') return `<p class="note">Every ${each} gets its own key signature, from 1 to ${k === 'mix7' ? 7 : 5} sharps or flats. ${esc(N())} plays each note as the key signature says.</p>`;
  if (!k) return '<p class="note">Plain notes on the white keys.</p>';
  const letters = (k > 0 ? SHARP_ORDER : FLAT_ORDER).slice(0, Math.abs(k)).split('').map(l => l + (k > 0 ? '♯' : '♭'));
  const staff = staffSvg({ clef: 't', S: 9, width: 70 + Math.abs(k) * 10, items: [], tight: true, extra: ({ Y, S }) => sigMarks('t', k, S * 3.6, S, Y) });
  return `<div class="ckey-staff">${staff}</div><p class="note">Every ${letters.length > 1 ? `${letters.slice(0, -1).map(l => l[0]).join(', ')} and ${letters.at(-1)[0]}` : letters[0][0]} is played as ${letters.length > 1 ? `${letters.slice(0, -1).join(', ')} and ${letters.at(-1)}` : letters[0]}.</p>`;
}
const speedNote = () => `At level ${challengeLevel()}, the Note Beast now takes about ${Math.round(passSeconds())} seconds to cross. ${(state.challengeSpeed || 5) === 5 ? 'The middle setting lets each level set the speed: a little quicker after every win.' : 'Each win still makes it a little quicker from here.'}`;
function renderChallengeSettings(seg) {
  const chosen = !!state.challengeNotes, picked = new Set(state.challengeNotes || []);
  const showClefs = ['t', 'b', 'a', 'n'].filter(challengeClefOk);
  const chip = (c, p) => { const id = `${c}:${p}`; return `<button class="cnote" data-act="cnote" data-n="${id}" aria-pressed="${picked.has(id)}" aria-label="${p === 'C4' ? 'Middle C' : p}">${staffSvg({ clef: c, S: 8, width: 100, noteX: 72, lo: stepOf(CHALLENGE_CHOICES[c][0]), hi: stepOf(CHALLENGE_CHOICES[c].at(-1)), items: [{ p, d: 'w' }] })}<span>${p === 'C4' ? 'Middle C' : p[0]}</span></button>`; };
  const none = chosen && !challengePool().some(([c, p]) => picked.has(`${c}:${p}`));
  return `<section>
    <h2>Note Beast Challenge</h2>
    <p class="note">These are for ${esc(N())}'s Challenge only.</p>
    <div class="row-btns"><span>Clefs</span><div class="seg">${['t', 'b', 'a', 'n'].map(c => `<button data-act="cclef" data-v="${c}" aria-pressed="${challengeClefOk(c)}">${CLEF_NAMES[c].replace(' clef', '')}</button>`).join('')}</div></div>
    <p class="note">Tap to switch each clef on or off. Treble and bass to start; alto and tenor are the C clefs, whose middle points at Middle C.</p>
    <div class="row-btns"><span>Notes to win</span>${seg('cgoal', challengeGoal(), [[10, '10'], [15, '15'], [20, '20'], [25, '25'], [30, '30']])}</div>
    <p class="note">A note ${esc(N())} misses comes straight back on the next sign, then again a few notes later, and then further apart for the rest of the Challenge.</p>
    <div class="row-btns"><span>Timer</span>${seg('cuntimed', state.challengeUntimed ? 1 : 0, [[0, 'Timed'], [1, 'Untimed']])}</div>
    <p class="note">${state.challengeUntimed ? `Untimed: the Note Beast walks in and waits in the middle until ${esc(N())} plays the right note, however long that takes. A wrong note still costs a pair of horns. The speed below only sets how fast he walks in and out.` : 'Timed: the Note Beast keeps moving and runs off if the note isn’t played in time.'}</p>
    <div class="row-btns speed-row"><label for="cspeed">Speed</label><span class="small-link">Slower</span><input type="range" id="cspeed" min="1" max="9" step="1" value="${state.challengeSpeed || 5}"><span class="small-link">Faster</span></div>
    <p class="note" id="cspeed-note">${speedNote()}</p>
    <div class="row-btns"><label for="ckey">Sharps and flats</label><select id="ckey" class="pick">${keyOptions()}</select></div>
    <div class="ckey-show">${keyPreview()}</div>
    <div class="row-btns"><span>Endings</span>${seg('loseend', state.loseEnding === 'theseus' ? 'theseus' : 'sulk', [['sulk', 'Standard'], ['theseus', 'Theseus and the Hydra']])}</div>
    <p class="note">Standard: winning, the Note Beast cheers and gets a golden laurel wreath; losing, the Note Beast sits down to sulk in the labyrinth under a rain cloud. Theseus and the Hydra: winning, the laurel wreath and then a party with the Hydra; losing, Theseus, the hero from the old story, runs in and slays the Note Beast with his sword, leaving it stuck in the Note Beast with cartoon blood.</p>
    <div class="row-btns"><span>Notes</span>${seg('cmode', chosen ? 1 : state.challengeMine ? 2 : 0, [[0, 'Automatic'], [2, 'Just my notes'], [1, 'Choose notes']])}</div>
    <p class="note">${state.challengeMine && !chosen ? `Just my notes: the landmarks and the notes ${esc(N())} knows, plus one new note once ${esc(N())} is quick with the rest (under 3.5 seconds each). Right now: ${myNotes(challengeClefs()).map(([c, p]) => noteLabel(nkey(c, p))).join(', ')}.` : chosen ? 'Only the notes picked below come up, at every level. Levels still make him run faster.' : 'Automatic: the landmark notes (Middle C, treble G, bass F) at first, then two more of the notes learned in Out from Middle C at each level from level 3. On the alto and tenor clefs it starts at Middle C and adds the notes either side, a step further each level.'}</p>
    ${chosen ? `${showClefs.map(c => `<h3 class="cnote-clef">${CLEF_NAMES[c]}</h3><div class="cnotes">${CHALLENGE_CHOICES[c].map(p => chip(c, p)).join('')}</div>`).join('')}
    <div class="row-btns"><button class="link" data-act="cnote-all">Pick all</button><button class="link" data-act="cnote-none">Clear</button></div>
    ${none ? '<p class="note">Nothing picked for these clefs yet, so the landmark notes come up for now.</p>' : ''}` : ''}
    <h3 class="cnote-clef">Challenge progress</h3>
    <p class="note">${esc(N())} is on level ${challengeLevel()}${state.challenge?.plays ? `, after ${state.challenge.wins || 0} win${state.challenge.wins === 1 ? '' : 's'} in ${state.challenge.plays} game${state.challenge.plays === 1 ? '' : 's'}` : ''}. Resetting starts the Challenge again at level 1. It keeps everything else: the lessons, songs and these settings.</p>
    <div class="row-btns">${confirmChallengeReset ? `<button class="ghost danger" data-act="creset-yes">Yes, start the Challenge over</button><button class="link" data-act="creset-no">Cancel</button>` : `<button class="ghost danger" data-act="creset">Reset Challenge progress</button>`}</div>
  </section>`;
}

/* ---------- what's known ---------- */
const rec = wid => state.words[wid];
const isKnown = wid => { const w = rec(wid); return !!w && (!!w.k || (w.r || 0) - (w.m || 0) >= 2); };
const isSeen = wid => !!rec(wid);
// Rhythm questions play against a metronome: a slow beat, a bar counted in first, and a bar after the music.
const BEAT_BPM = 72;
// Hear this rhythm: on its own, over a metronome (a bar of ticks first), or over a voice counting the beats.
// r = { list (as written: 'q', 'h', 'rq', '|'), top (beats in a bar), unit (the beat in quarter notes: 2 for cut time, .5 for 6/8),
// during (the buttons that don't give the answer away while the question is open) }. Once it's answered, all three show
// (Katie, 2026-12-20: never spoil a question; show them on the right/wrong screen instead).
// The red "bar line" arrows teach what a bar line is; by Bars and beats level 4 Tom knows, so they stop (Katie, 2026-12-20).
const ARROWS_UNTIL = 3, barArrowsNow = () => levelNow('measure') <= ARROWS_UNTIL;
const RHYTHM_BTNS = [['plain', 'Hear this rhythm'], ['metro', 'Hear this rhythm with metronome'], ['count', 'Hear this rhythm with counting']];
function playRhythm(r, how) {
  freeSpeaker();
  const unit = r.unit || 1, seq = seqOf(r.list.filter(d => d !== '|')).map(n => ({ ...n, beats: n.beats / unit }));
  playSeq(seq, unit === 2 ? 66 : unit === .5 ? 138 : BEAT_BPM, null, how === 'plain' ? null : { perBar: r.top, count: how === 'count' });
}
function rhythmBtns(p) {
  const r = p.rhythm || (p.done && p.rhythmAfter);
  if (!r) return '';
  const show = RHYTHM_BTNS.filter(([k]) => p.done || !r.during || r.during.includes(k));
  return show.length ? `<div class="rhythm-btns">${show.map(([k, t]) => `<button class="ghost" data-act="rhythm-${k}">♪ ${t}</button>`).join('')}</div>` : '';
}
const playHear = (list, onBeat) => playSeq(list, onBeat ? BEAT_BPM : undefined, null, onBeat ? { tail: true } : null);
const knownNotes = () => new Set(ORDER.flatMap(k => allItems(k)).filter(i => i.note && !i.keyOnly && isKnown(i.wid)).map(i => `${i.clef}:${i.p}`));

/* ---------- listening to the real piano ---------- */
// At the real piano: one switch on the grown-ups page. Every game that's answered with notes listens to the piano.
const listenMode = () => !!state.realPiano;
const hearing = () => listenMode() && mic.status === 'on';
// The microphone reports a note. It has to be the very key that's written (Katie, 2026-12-31), except for "Play any C".
// The right letter in the wrong octave: the first time on a question he's told which way to look, free of charge. After that it's an
// ordinary miss, so if the microphone ever mistakes an octave, the question still moves on.
const octaveOff = (midi, want) => want != null && midi !== want && midi % 12 === want % 12;
const octaveWords = (midi, want) => `That is ${withA(keyName(midi))}, but too ${midi > want ? 'high: this one is further left' : 'low: this one is further right'}.`;
let slipAt = [];
const firstSlip = (q, i = 0) => slipAt[0] === q && slipAt[1] === i ? false : (slipAt = [q, i], true);
// The exact key a question is asking for, or null if any octave will do.
function keyWanted(p) {
  if (p.mode === 'row') return p.notes[p.at] ? whiteMidi(p.notes[p.at].step) : null;
  if (p.okMidi) return null;
  const m = p.targetMidi ?? (p.p || p.hearP ? midiOf(p.p || p.hearP) : p.hearMidi ?? null);
  return m != null && p.mode === 'choice' && !p.choices.some(c => c.ok && c.t === keyName(m)) ? null : m;
}
function micNote(midi) {
  if (micTest && screen === 'parent') {
    micLog = [`${keyName(midi)}, MIDI ${midi}`, ...micLog].slice(0, 8);
    const ul = document.getElementById('mic-log');
    if (ul) ul.innerHTML = micLog.map(x => `<li><span>${esc(x)}</span></li>`).join('');
    return;
  }
  if (screen === 'song' && song) {
    const now = song.score ? song.score.moments[song.i]?.midis : song.flat[song.i] && [midiOf(song.flat[song.i].p)];
    const right = now?.includes(midi);
    if (!right && isTail(midi)) return;
    if (right) heardRight(midi);
    return songTap(midi);
  }
  if (screen === 'challenge') return challengeKey(midi);
  if (screen === 'atpiano') return apHeard(midi);
  if (screen === 'walk') return walkHeard(midi);
  if (screen === 'speed') return speedHeard(midi);
  if (screen === 'flash') return flashHeard(midi);
  if (screen === 'story') return storyHeard(midi);
  if (screen === 'iv') return stoneHeard(midi);
  if (screen !== 'play' || !sess) return;
  const p = sess.probs[sess.i];
  if (!pianoAnswers(p)) return;
  const want = keyWanted(p), off = octaveOff(midi, want);
  if (p.done) {  // the answer was shown: playing it goes on to the next question
    if (!p.revealed || isTail(midi)) return;
    if (p.okMidi ? p.okMidi(midi) : midi === want || (off && (p.slips = (p.slips || 0) + 1) > 2)) { heardRight(midi); next(); }
    else if (off) { p.slip = octaveWords(midi, want); render(); }
    return;
  }
  const at = p.at, right = p.okMidi ? p.okMidi(midi) : want != null ? midi === want : p.mode === 'choice' && p.choices.some(c => c.ok && c.t === keyName(midi));
  if (!right && isTail(midi)) return;
  p.slip = null;
  if (off) {
    const words = octaveWords(midi, want);
    if (firstSlip(p, at)) { p.slip = words; if (p.mode === 'row') p.lastWrong = words; return render(true); }
    if (p.mode === 'row') rowPress(keyName(midi), words);
    else { missed(p, words); render(!p.done); }
    if (p.at !== at) heardRight(midi);
    return;
  }
  if (p.mode === 'row') rowPress(keyName(midi));
  else if (p.mode === 'key') tapKey(midi);
  else {
    const i = p.choices.findIndex(c => c.t === keyName(midi));
    if (i >= 0) answer(i); else if (p.blackHeard !== midi) { p.blackHeard = midi; p.lastWrong = `That’s a black key: ${keyName(midi)}.`; missed(p, p.lastWrong); render(!p.done); }
  }
  if ((p.done && !p.revealed) || p.at !== at) heardRight(midi);
  if (p.done && !p.revealed) onward(p.mode === 'row' && p.misses ? 4000 : 2000);
}
// An iPad can play sound very quietly while its microphone is on, so "hear it" buttons switch it off first. The next slide turns it back on.
function freeSpeaker() { if (mic.status === 'on' || mic.status === 'asking') stopMic(); }
// Each game calls this when it's ready for notes. If the microphone was blocked, it doesn't ask again: the buttons on screen still work.
function listenHere() { if (listenMode() && mic.status === 'off') startMic(); }
// A ringing note can be heard again just after it was right: that's its tail, not an answer to the next question.
let rightPc = -1, rightAt = 0;
function heardRight(midi) { rightPc = midi % 12; rightAt = performance.now(); }
const isTail = midi => midi % 12 === rightPc && performance.now() - rightAt < 900;
// Which questions the piano can answer: notes in a row, find a key, and any question answered with a letter.
const pianoAnswers = p => !!p && !p.autoHear && (p.mode === 'row' || (p.mode === 'key' && !p.onScreen) || (p.mode === 'choice' && p.layout === 'letters' && !!p.choices));
// With hands on the keys, a right answer moves on by itself (Katie: tapping "I played it" was awkward). Ticking "I helped" stops it.
let onwardTimer = null;
function onward(ms = 2000) {
  clearTimeout(onwardTimer);
  const s = sess, i = sess?.i;
  onwardTimer = setTimeout(() => { if (screen === 'play' && sess === s && sess.i === i && sess.probs[i].done && hearing()) next(); }, ms);
}
mic.onNote = midi => micNote(midi);
mic.onStatus = () => {
  apAwake(mic.status === 'on');  // nobody touches the screen while playing, so keep it from going dark
  if (screen === 'walk') { if (walk?.phase === 'play') drawWalk(); return; }  // only the parts that change, so the picture keeps moving
  if (screen === 'challenge') { const box = document.querySelector('.game-keys'); if (box && game) { box.classList.toggle('listening', hearing()); box.innerHTML = gameKeysHtml(); } return; }
  if (['play', 'song', 'parent', 'atpiano', 'speed', 'flash', 'story'].includes(screen) || (screen === 'iv' && iv?.game === 'stones' && iv.phase === 'play')) render();
};
// The iPad cuts the microphone when the app is put away; it starts again when the app comes back.
let micAway = false;
document.addEventListener('visibilitychange', () => {
  if (screen === 'atpiano') return;  // that game has its own pause
  if (document.hidden) { micAway = mic.status === 'on'; if (micAway) stopMic(); }
  else if (micAway) { micAway = false; startMic(); }
});
mic.onFrame = t => {
  if (screen === 'atpiano') apFrame(t);
  const bar = document.getElementById('mic-level');
  if (bar) bar.style.width = `${Math.min(100, Math.round(Math.sqrt(t.level) * 350))}%`;
  const heard = document.getElementById('heard');
  if (heard) heard.textContent = t.current != null ? `Hearing ${keyName(t.current)}` : '';
  const exact = document.getElementById('heard-exact');
  if (exact && t.current != null) exact.textContent = `${keyName(t.current)}, ${t.current === MIDDLE_C ? 'Middle C' : `${t.current > MIDDLE_C ? 'above' : 'below'} Middle C`} (MIDI ${t.current})`;
};
const listenPanel = text => `<div class="listen-panel"><span class="listen-dot"></span><span class="listen-text">${esc(text)}</span><strong id="heard" class="heard"></strong><span class="mic-bar"><i id="mic-level"></i></span></div>`;
const micProblem = () => !listenMode() || mic.status === 'on' || mic.status === 'off' ? '' : `<p class="note center">${mic.status === 'asking' ? 'Asking to use the microphone…' : mic.status === 'denied' ? 'The microphone is blocked, so use the buttons for now. A grown-up can allow it in Settings.' : 'This device can’t listen right now, so use the buttons for now.'}</p>`;

/* ---------- making problems ---------- */
// Every problem: { mode, prompt, choices[{ t | vis, ok }], layout, ... }. There is always exactly one defensible answer.
const LETTER_CHOICES = () => 'ABCDEFG'.split('');
const smallRhythm = (list, o = {}) => staffSvg({ clef: 't', S: o.S || 11, width: o.width || 240, time: o.time, barArrows: o.barArrows, barBlocks: o.barBlocks, items: list.map(x => x === '|' ? { bar: 1 } : x[0] === 'r' ? { r: x.slice(1) } : x === 'gap' ? { gap: 'q' } : { p: 'G4', d: x }), noClef: !o.clef, lo: stepOf('E4'), hi: stepOf('F5'), cl: 'rh' });
const RHYTHM_AT = lv => lv >= 10 ? ['q', 'h', 'w', 'e', 's', 'h.', 'q.'] : lv >= 4 ? ['q', 'h', 'w', 'e', 'h.', 'q.'] : lv >= 2 ? ['q', 'h', 'w', 'e'] : ['q', 'h', 'w'];
const beatsOf = d => BEATS[d[0] === 'r' ? d.slice(1) : d];
const barBeats = bar => bar.reduce((t, d) => t + beatsOf(d), 0);
const seqOf = (list, midi = 67) => list.map(d => d[0] === 'r' ? { beats: beatsOf(d) } : { midi, beats: BEATS[d] });

// Notes already asked this round, so a new note's second question can be a different kind.
const roundSeen = new Set();
function makeProblem(k, level, seed, kind = 'current', wid) {
  rng = seeded(seed);
  const pool = LEVELS[k][Math.min(level, maxLevel(k)) - 1].items;
  const item = (wid && findItem(k, wid)) || pick(pool);
  const p = { topic: k, level, seed, kind, wid: item.wid, item, tries: 0, wrong: [], done: false, choices: [] };
  if (item.note) noteProblem(p, item, k);
  else if (item.twin) twinProblem(p, item);
  else if (item.group || item.whiteKey || item.middle || item.findKey || item.nameBlack) keyProblem(p, item);
  else if (item.keyTask) keyTaskProblem(p, item);
  else if (item.dur || item.rest || item.sum || item.hearRhythm || item.tie) rhythmProblem(p, item);
  else if (item.fact || item.fill || item.wrongBar || item.beatQ || item.timeSym) measureProblem(p, item);
  else if (item.br) beastlyProblem(p, item);
  else if (item.accSym || item.enh || item.cancel || item.ks || item.ksPlay) accidentalProblem(p, item);
  else if (item.mark || item.markBack) markProblem(p, item);
  else if (item.ear || item.see) earProblem(p, item);
  else if (item.basic) basicProblem(p, item);
  else if (item.findC || item.target) findCProblem(p, item);
  rng = Math.random;
  return p;
}

function noteProblem(p, it, k) {
  const c = it.clef, s = stepOf(it.p);
  p.clef = c; p.p = it.p; p.step = s; p.letter = letterOf(s);
  p.acc = parseP(it.p).acc;
  // only the place-the-note question needs room held for notes that aren't there yet
  p.lo = CLEF[c].bottom - 7;
  p.hi = topOf(c) + 7;
  p.hearP = it.p;
  p.answerText = () => `${midCName(it.p)}, ${describe(c, s)}.`;
  const roll = rng();
  let mode = 'letters';
  if (FORCE_NOTE_MODE && !it.keyOnly) { mode = FORCE_NOTE_MODE; if (mode === 'place' && p.acc) mode = 'letters'; }
  else if (it.keyOnly) mode = 'key';
  else if (p.kind === 'check' || (!isSeen(it.wid) && !roundSeen.has(it.wid))) mode = 'letters';
  // more drawing the note on the staff (Katie, 2026-11-28): recall is stronger when he draws as well as names
  else if (roll < .45) mode = 'row';
  else if (roll < .75) mode = 'place';
  else if (roll < .9) mode = 'key';
  else mode = 'row';
  if (mode === 'row' && buildRow(p, it, k)) return;
  if (mode === 'row') mode = LEVELS[k].slice(0, p.level).some(l => l.items.some(i => i.note && parseP(i.p).letter !== p.letter)) ? 'letters' : pick(['place', 'key']);
  // the grown-ups' setting: answer with piano keys instead of letter buttons
  if (mode === 'letters' && p.kind !== 'check' && (listenMode() || (state.answerWith === 'mix' ? rng() < .5 : !['letters', 'speak'].includes(state.answerWith)))) mode = 'key';
  if (mode === 'key') {
    p.mode = 'key';
    delete p.lo; delete p.hi;
    p.prompt = 'Find this note on the piano.';
    p.targetMidi = midiOf(it.p);
    p.whites = 11;
    p.from = pianoWindow(s, rng);
    p.pianoOpts = { letters: 'c' };
    return;
  }
  if (mode === 'place') {
    p.mode = 'place';
    const reg = regionOf(c, s), where = reg === 'on' ? 'on the staff' : `${reg} the staff`;
    p.prompt = `Put ${midCName(it.p)} ${where}.`;
    p.sel = null;
    return;
  }
  p.mode = 'choice';
  delete p.lo; delete p.hi;
  p.prompt = 'What note is this?';
  p.layout = 'letters';
  p.choices = LETTER_CHOICES().map(l => ({ t: l, ok: l === p.letter }));
}
// A row of notes on one staff, read left to right, one button press per note. The row is a short pattern that repeats: C D C D C D.
// The pattern holds this note plus others already met on the same clef, close enough to fit one stretch of keys.
function buildRow(p, it, k) {
  const c = it.clef, s = stepOf(it.p);
  const met = LEVELS[k].slice(0, p.level).flatMap(l => l.items).filter(i => i.note && i.clef === c && Math.abs(stepOf(i.p) - s) <= 9 && (i === it || isSeen(i.wid) || roundSeen.has(i.wid)));
  const others = shuffle(met.filter(i => i.p !== it.p));
  if (!others.length) return false;
  // longer patterns come once there are more notes to choose from
  const longest = others.length >= 5 ? 4 : others.length >= 2 ? 3 : 2;
  const size = 2 + Math.floor(rng() * (longest - 1));
  const pattern = shuffle([it, ...others.slice(0, size - 1)]);
  const row = Array.from({ length: size === 4 ? 8 : 6 }, (_, i) => pattern[i % size]);
  p.mode = 'row';
  p.prompt = 'Read the notes from left to right.';
  p.notes = row.map(i => ({ wid: i.wid, p: i.p, step: stepOf(i.p), tries: 0, state: '' }));
  p.at = 0; p.misses = 0;
  // in a mix, each row is all letters or all keys, so the buttons never change partway through
  if ((state.answerWith === 'piano' || (state.answerWith === 'mix' && rng() < .5)) && !state.realPiano) {
    const steps = p.notes.map(x => x.step), lo = Math.min(...steps), hi = Math.max(...steps);
    p.from = lo - 1; p.whites = Math.max(8, hi - lo + 3); p.rowKeys = true;
  }
  return true;
}
// Finding Middle C: say which clef it is, then tap Middle C among the noteheads.
// Level 2 adds one other note, up to a major sixth from Middle C (E below to A above).
// Finding Middle C and Finding the Clef Notes: name the clef, then tap the landmark note among the noteheads.
// The landmarks are Middle C, treble G on the second line and bass F on the fourth line.
// Other notes are white keys up to a major sixth from the landmark, never with its letter, so only one notehead is right.
// On the grand staff there's no clef question: both clefs are there, and the question says which staff to look at.
const LANDMARK = {
  C4: { name: 'Middle C', ask: () => 'Which note is Middle C? Tap it.', where: c => `Middle C ${c === 't' ? 'hangs just below the treble staff' : 'sits just above the bass staff'}, on a short line of its own.` },
  G4: { name: 'G', ask: () => 'Which note is G? Tap it.', where: () => 'Treble G sits on the second line, the line the treble clef curls around.' },
  F3: { name: 'F', ask: () => 'Which note is F? Tap it.', where: () => 'Bass F sits on the fourth line, between the bass clef’s two dots.' },
};
const STAFF_WHITES = { t: ['E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'D5', 'E5', 'F5'], b: ['G2', 'A2', 'B2', 'C3', 'D3', 'E3', 'F3', 'G3', 'A3'] };
function findCProblem(p, it) {
  const target = it.target || 'C4', count = it.count || it.findC, grand = !!it.grand, mark = LANDMARK[target];
  p.mode = 'findC';
  p.target = target;
  p.grand = grand;
  p.clef = grand ? (target === 'C4' ? it.clef : target === 'G4' ? 't' : 'b') : it.clef;
  p.tapped = [];
  p.misses = 0;
  const ok = x => x !== target && letterOf(stepOf(x)) !== letterOf(stepOf(target));
  if (grand) {
    // other notes spread over both staves, each pitch only once
    const pool = shuffle([...STAFF_WHITES.t.map(x => ['t', x]), ...STAFF_WHITES.b.map(x => ['b', x])].filter(([, x]) => ok(x)));
    const others = [];
    for (const [c, x] of pool) { if (others.length >= count - 1) break; if (!others.some(o => o[1] === x) && (others.length % 2 === 0 ? c === 't' : c === 'b' || pool.every(([cc]) => cc === 't'))) others.push([c, x]); }
    for (const [c, x] of pool) { if (others.length >= count - 1) break; if (!others.some(o => o[1] === x)) others.push([c, x]); }
    p.placed = shuffle([[p.clef, target], ...others]);
    p.notes = p.placed.map(o => o[1]);
    p.step = 'note';
    p.prompt = target === 'C4' ? 'Tap Middle C.' : `Tap the ${mark.name} on the ${CLEF[p.clef].name} staff.`;
  } else {
    const near = [];
    for (let s = stepOf(target) - 5; s <= stepOf(target) + 5; s++) { const x = pitchOf(s); if (ok(x) && Math.abs(whiteMidi(s) - midiOf(target)) <= 9) near.push(x); }
    p.notes = count === 1 ? [target] : shuffle([target, pick(near)]);
    p.step = 'clef';
    p.prompt = 'Which clef is this?';
    p.choices = [{ t: 'Treble clef', ok: p.clef === 't' }, { t: 'Bass clef', ok: p.clef === 'b' }];
  }
  p.answerText = () => mark.where(p.clef);
}
function findCStaff(p) {
  const cls = x => p.step === 'clef' ? '' : x === p.target && p.done ? 'ok' : p.tapped.includes(x) ? 'try' : '';
  if (p.grand) {
    // one column per notehead across both staves, like real piano music
    const on = c => p.placed.map(o => o[0] === c ? { p: o[1], d: 'w', cls: cls(o[1]) } : { skip: 1, d: 'w' });
    return grandSvg({ S: 17, width: 440, t: on('t'), b: on('b'), even: true, cl: 'findc-grand' });
  }
  if (p.plain) return plainStaff(p.notes.map(x => ({ p: x, d: 'w', cls: cls(x) })), { S: 22, width: 360 });
  const lo = p.clef === 't' ? stepOf('E3') : CLEF.b.bottom, hi = p.clef === 't' ? topOf('t') : stepOf('A4');
  return staffSvg({ clef: p.clef, S: 22, width: 360, even: true, items: p.notes.map(x => ({ p: x, d: 'w', cls: cls(x) })),
    lo, hi, label: `A ${CLEF[p.clef].name} staff with ${p.notes.length} notehead${p.notes.length > 1 ? 's' : ''}` });
}
function findCClef(idx) {
  const p = sess.probs[sess.i], c = p.choices?.[idx];
  if (!c || p.step !== 'clef' || p.wrong.includes(idx)) return;
  if (!c.ok) {
    p.wrong.push(idx); p.misses++;
    p.lastWrong = `Not the ${c.t.toLowerCase()}. A treble clef curls around the G line. A bass clef has two dots around the F line.`;
    if (p.wrong.length < 2) return render(true);
  }
  p.clefLine = c.ok ? `Yes, the ${CLEF[p.clef].name} clef.` : `It is the ${CLEF[p.clef].name} clef.`;
  p.lastWrong = null;
  p.step = 'note';
  p.prompt = LANDMARK[p.target].ask();
  render();
}
function findCTap(pitch) {
  const p = sess.probs[sess.i];
  if (p.step !== 'note' || p.done) return;
  if (pitch === p.target) {
    p.done = true; p.result = p.misses === 0;
    p.praise = p.misses === 0 ? pick(PRAISE) : 'There it is.';
    tell(p, `${p.praise} ${p.answerText()}`);
    record(p, p.misses === 0);
    return render();
  }
  if (p.tapped.includes(pitch)) return;
  p.tapped.push(pitch); p.misses++;
  p.lastWrong = p.wrongText ? p.wrongText() : `That one is ${letterOf(stepOf(pitch))}. ${p.answerText()}`;
  render(true);
}
// Staff basics: the staff, higher and lower, the musical alphabet, the clefs and the grand staff.
const ORDINAL = ['', '1st', '2nd', '3rd', '4th', '5th'];
const plainStaff = (items, o = {}) => staffSvg({ clef: 't', S: o.S || 18, width: o.width || 340, noClef: !o.clef, even: true, lo: stepOf('C4'), hi: stepOf('A5'), items, cl: 'basic' });
const clefOnly = (c, items = []) => staffSvg({ clef: c, S: 18, width: 300, items, noteX: 220, lo: c === 't' ? stepOf('C4') : stepOf('E2'), hi: c === 't' ? stepOf('A5') : stepOf('C4') });
// Touch questions: the answer is a place on the staff (a line, a space, a staff, a clef), touched directly.
function touchQuestion(p, draw, want, prompt, name) {
  p.touch = { draw, want, marks: {}, name };
  p.prompt = prompt; p.choices = []; p.vis = null;
}
const zoneName = id => id.startsWith('line') ? `the ${ORDINAL[+id.slice(4)]} line` : id.startsWith('space') ? `the ${ORDINAL[+id.slice(5)]} space`
  : id.startsWith('staff') ? `the ${id.endsWith('t') ? 'treble' : 'bass'} staff` : id.startsWith('clef-') ? `the ${id.endsWith('t') ? 'treble' : 'bass'} clef` : 'the clef';
function touchAnswer(id) {
  const p = sess?.probs[sess.i];
  if (!p?.touch || p.done || p.touch.marks[id]) return;
  if (id === p.touch.want) { p.touch.marks[id] = 'ok'; gotIt(p); render(); return; }
  p.touch.marks[id] = 'no';
  missed(p, `That is ${p.touch.name(id)}.`);
  if (p.done) p.touch.marks[p.touch.want] = 'ok';
  render(!p.done);
}
function basicProblem(p, it) {
  p.mode = 'choice';
  const kind = it.basic, E4 = stepOf('E4');
  const two = (a, b) => [{ t: a[0], ok: a[1] }, { t: b[0], ok: b[1] }];
  if (kind === 'lineSpace') {
    const s = E4 + Math.floor(rng() * 9), line = (s - E4) % 2 === 0;
    p.vis = plainStaff([{ p: pitchOf(s), d: 'w' }]);
    p.prompt = 'Is this note on a line or in a space?';
    p.choices = two(['On a line', line], ['In a space', !line]);
    p.answerText = () => line ? 'A line goes right through its middle: it is on a line.' : 'It sits between two lines: it is in a space.';
  } else if (kind === 'whichLine' || kind === 'whichSpace') {
    // touched on the staff itself (Katie: touch the actual staff, not a button)
    const line = kind === 'whichLine', k = 1 + Math.floor(rng() * (line ? 5 : 4)), want = `${line ? 'line' : 'space'}${k}`;
    touchQuestion(p, o => staffSvg({ clef: 't', S: 30, width: 380, noClef: true, even: true, items: [], touch: 'lines', ...o }), want,
      `Touch the ${ORDINAL[k]} ${line ? 'line' : 'space'}, counting up from the bottom.`, zoneName);
    p.answerText = () => `The ${ORDINAL[k]} ${line ? 'line' : 'space'}, counting up from the bottom.`;
  } else if (kind === 'higher' || kind === 'lower') {
    const a = E4 - 1 + Math.floor(rng() * 10);
    let b = a;
    while (Math.abs(b - a) < 2) b = E4 - 1 + Math.floor(rng() * 10);
    const want = kind === 'higher' ? Math.max(a, b) : Math.min(a, b);
    // answered by touching the note itself, the same way as "Tap Middle C"
    p.mode = 'findC'; p.step = 'note'; p.plain = true;
    p.notes = [pitchOf(a), pitchOf(b)]; p.target = pitchOf(want); p.tapped = []; p.misses = 0;
    p.prompt = `Touch the ${kind} note.`;
    p.answerText = () => `The ${a === want ? 'first' : 'second'} note sits ${kind} on the staff, so it sounds ${kind}.`;
    p.wrongText = () => `That one is ${kind === 'higher' ? 'lower' : 'higher'}. Touch the ${kind} note.`;
  } else if (kind === 'stepUp' || kind === 'next' || kind === 'before') {
    // The musical alphabet, always read on the staff: a named note, and the blue note one step up or down from it.
    // 'next' always steps up and 'before' always steps down (Katie: plain "which letter comes after B?" isn't music).
    const s = E4 - 2 + Math.floor(rng() * 9), up = kind === 'next' ? true : kind === 'before' ? false : rng() < .6, t = s + (up ? 1 : -1);
    p.vis = staffSvg({ clef: 't', S: 18, width: 340, even: true, lo: stepOf('C4'), hi: stepOf('A5'), items: [{ p: pitchOf(s), d: 'w' }, { p: pitchOf(t), d: 'w', cls: 'now' }],
      extra: ({ x, Y, S }) => `<text class="walk final" x="${x[0]}" y="${Y(Math.min(s, t, CLEF.t.bottom)) + S * 2.2}" text-anchor="middle" font-size="${S * 1.2}">${letterOf(s)}</text>` });
    p.prompt = `The first note is ${letterOf(s)}. The blue note is one step ${up ? 'up' : 'down'}. What is it?`;
    p.layout = 'letters';
    p.choices = LETTER_CHOICES().map(x => ({ t: x, ok: x === letterOf(t) }));
    p.hearP = pitchOf(t);
    p.answerText = () => `One step ${up ? 'up' : 'down'} from ${letterOf(s)} is ${letterOf(t)}.${up && letterOf(s) === 'G' ? ' After G, the letters start again at A.' : !up && letterOf(s) === 'A' ? ' Below A comes G: the letters go round.' : ''}`;
  } else if (kind === 'trebleName' || kind === 'bassName') {
    const c = kind === 'trebleName' ? 't' : 'b';
    touchQuestion(p, o => grandSvg({ S: 16, width: 360, touch: 'clef', ...o }), `clef-${c}`, `Touch the ${CLEF[c].name} clef.`, zoneName);
    p.answerText = () => c === 't' ? 'The treble clef, also called the G clef, is on the top staff.' : 'The bass clef, also called the F clef, is on the bottom staff.';
  } else if (kind === 'trebleLine' || kind === 'bassLine') {
    const c = kind === 'trebleLine' ? 't' : 'b', ans = c === 't' ? 2 : 4;
    touchQuestion(p, o => staffSvg({ clef: c, S: 28, width: 380, items: [], touch: 'lines', ...o }), `line${ans}`,
      c === 't' ? 'Touch the line the treble clef curls around.' : 'Touch the line between the bass clef’s two dots.', zoneName);
    p.answerText = () => c === 't' ? 'The 2nd line, counting up from the bottom. That line is G.' : 'The 4th line, counting up from the bottom. That line is F.';
  } else if (kind === 'trebleG' || kind === 'bassF') {
    const c = kind === 'trebleG' ? 't' : 'b', note = c === 't' ? 'G4' : 'F3';
    p.vis = clefOnly(c, [{ p: note, d: 'w' }]);
    p.prompt = c === 't' ? 'This note is on the line the treble clef curls around. What note is it?' : 'This note is on the line between the bass clef’s dots. What note is it?';
    p.layout = 'letters';
    p.choices = LETTER_CHOICES().map(x => ({ t: x, ok: x === note[0] }));
    p.hearP = note;
    p.answerText = () => c === 't' ? 'G. That is why the treble clef is called the G clef.' : 'F. That is why the bass clef is called the F clef.';
  } else if (kind === 'whichClef' || kind === 'whichHand') {
    const c = rng() < .5 ? 't' : 'b', notes = Array.from({ length: 3 }, () => pitchOf(CLEF[c].bottom + Math.floor(rng() * 9)));
    p.vis = staffSvg({ clef: c, S: 16, width: 340, even: true, items: notes.map(x => ({ p: x, d: 'q' })) });
    if (kind === 'whichClef') {
      touchQuestion(p, o => grandSvg({ S: 16, width: 360, touch: 'clef', t: c === 't' ? notes.map(x => ({ p: x, d: 'q' })) : [], b: c === 'b' ? notes.map(x => ({ p: x, d: 'q' })) : [], ...o }), `clef-${c}`, `Touch the ${CLEF[c].name} clef.`, zoneName);
      p.answerText = () => c === 't' ? 'The treble clef curls around the G line.' : 'The bass clef’s two dots sit around the F line.';
    } else {
      touchQuestion(p, o => grandSvg({ S: 16, width: 360, touch: 'staff', ...o }), `staff-${c}`, `Touch the staff the ${c === 't' ? 'right' : 'left'} hand usually plays.`, zoneName);
      p.answerText = () => c === 't' ? 'The treble staff, on top, is usually for the right hand.' : 'The bass staff, below, is usually for the left hand.';
    }
  } else if (kind === 'grandTop') {
    const treble = rng() < .5;
    touchQuestion(p, o => grandSvg({ S: 16, width: 360, touch: 'staff', ...o }), `staff-${treble ? 't' : 'b'}`, `Touch the ${treble ? 'treble' : 'bass'} staff.`, zoneName);
    p.answerText = () => 'The treble staff is on top and the bass staff is below.';
  } else if (kind === 'grandWhich') {
    const c = rng() < .5 ? 't' : 'b', note = pitchOf(CLEF[c].bottom + Math.floor(rng() * 9)), it2 = [{ p: note, d: 'w', cls: 'now' }];
    p.vis = grandSvg({ S: 13, width: 340, t: c === 't' ? it2 : [], b: c === 'b' ? it2 : [] });
    p.prompt = 'Is the blue note on the treble staff or the bass staff?';
    p.choices = two(['Treble staff', c === 't'], ['Bass staff', c === 'b']);
    p.hearP = note;
    p.answerText = () => c === 't' ? 'It is on the top staff, the treble staff.' : 'It is on the bottom staff, the bass staff.';
  } else {
    const c = rng() < .5 ? 't' : 'b', it2 = [{ p: 'C4', d: 'w', cls: 'now' }];
    p.vis = grandSvg({ S: 13, width: 340, t: c === 't' ? it2 : [], b: c === 'b' ? it2 : [] });
    p.prompt = 'This blue note sits between the two staves. What is it?';
    p.choices = [['Middle C', true], ['The G line', false], ['The F line', false]].map(([t, ok]) => ({ t, ok }));
    p.hearP = 'C4';
    p.answerText = () => `Middle C, on its own ledger line ${c === 't' ? 'just below the treble staff' : 'just above the bass staff'}.`;
  }
}
function twinProblem(p, it) {
  const from = pick(['t', 'b']), to = from === 't' ? 'b' : 't', s = stepOf(it.p);
  const others = shuffle([-3, -2, -1, 1, 2, 3]).slice(0, 2).map(d => s + d);
  p.mode = 'choice'; p.layout = 'vis'; p.clef = from; p.p = it.p; p.step = s; p.hearP = it.p;
  p.lo = Math.min(s - 3, CLEF.t.bottom); p.hi = Math.max(s + 3, topOf('b'));
  p.prompt = `Which ${CLEF[to].name} note is the same piano key?`;
  p.choices = shuffle([s, ...others]).map(x => ({ ok: x === s, label: pitchOf(x), vis: staffSvg({ clef: to, S: 9, width: 130, lo: s - 3, hi: s + 3, items: [{ p: pitchOf(x) }], cl: 'mini' }) }));
  p.answerText = () => `Both are ${midCName(it.p)}: the same key, written two ways.`;
}
function keyProblem(p, it) {
  p.mode = 'key'; p.whites = 11;
  p.pianoOpts = { letters: false, star: false };
  const r = rng();
  if (it.group) {
    const pcs = it.group === 2 ? [1, 3] : [6, 8, 10];
    p.prompt = `Tap a black key in a group of ${it.group === 2 ? 'TWO' : 'THREE'}.`;
    p.okMidi = m => pcs.includes(m % 12);
    p.from = stepOf('C3') + Math.floor(r * 7);
    p.answerText = () => `Groups of ${it.group} black keys come back again and again along the piano.`;
  } else if (it.whiteKey) {
    const l = it.whiteKey, pc = SEMIS[LETTERS.indexOf(l)];
    p.from = stepOf('C3') + Math.floor(rng() * 7);
    if (r < .35 && isSeen(it.wid)) {
      // name a lit key
      const steps = Array.from({ length: 11 }, (_, i) => p.from + i).filter(s => letterOf(s) === l && s > p.from);
      const s = pick(steps);
      p.mode = 'choice'; p.layout = 'letters'; p.prompt = 'What key is this?';
      p.hl = whiteMidi(s);
      p.choices = LETTER_CHOICES().map(x => ({ t: x, ok: x === l }));
      p.hearMidi = p.hl;
      p.answerText = () => `That key is ${l}.`;
    } else {
      p.prompt = `Tap any ${l}.`;
      p.okMidi = m => m % 12 === pc;
      p.answerText = () => `${l}: ${{ C: 'just left of the two black keys', D: 'between the two black keys', E: 'just right of the two black keys', F: 'just left of the three black keys', G: 'between the first two of the three black keys', A: 'between the last two of the three black keys', B: 'just right of the three black keys' }[l]}.`;
    }
  } else if (it.nameBlack) {
    const blacks = [61, 63, 66, 68, 70], m = pick(blacks);
    p.mode = 'choice'; p.from = stepOf('C4'); p.whites = 8;
    p.keyStrip = { from: stepOf('C4'), whites: 8, marks: { [m]: 'hl' }, letters: false, star: false };
    p.prompt = 'What is this black key called?';
    p.choices = shuffle([m, ...shuffle(blacks.filter(x => x !== m)).slice(0, 2)]).map(x => ({ t: keyName(x), ok: x === m }));
    p.hearMidi = m;
    p.answerText = () => `That black key is ${keyName(m)}.`;
  } else if (it.middle) {
    p.whites = 15; p.from = stepOf('C3');
    p.prompt = 'Tap Middle C.';
    p.targetMidi = MIDDLE_C;
    p.answerText = () => 'Middle C is the C in the middle.';
  } else if (it.findKey) {
    const pc = midiOf(it.findKey + '4') % 12;
    p.prompt = `Tap any ${prettyName(it.findKey + '4')}.`;
    p.pianoOpts = { letters: 'c', star: false };
    p.from = stepOf('C3') + Math.floor(r * 7);
    p.okMidi = m => m % 12 === pc;
    p.answerText = () => `${prettySym(it.findKey + '4')} is this black key.`;
  }
}
// Questions about where one key is from another. At the real piano, the lit key still shows on screen to count from.
function keyTaskProblem(p, it) {
  const task = it.keyTask, up = /Up|above/.test(task);
  p.mode = 'key'; p.whites = 15; p.from = stepOf('C3');
  const dir = up ? 'up' : 'down';
  if (task === 'above' || task === 'below') {
    const s = stepOf('C4') + (up ? 1 : -1) * (1 + Math.floor(rng() * 7)), l = letterOf(s);
    p.pianoOpts = { letters: false, star: true };
    p.targetMidi = whiteMidi(s);
    p.prompt = `Tap the ${l} ${task} Middle C.`;
    p.answerText = () => `This is the ${l} ${task} Middle C.`;
    return;
  }
  p.pianoOpts = { letters: 'c', star: false };
  if (task.startsWith('octave')) {
    const s = stepOf('C4') - 3 + Math.floor(rng() * 7);
    p.from = up ? s - 3 : s - 11;
    p.litMidi = whiteMidi(s); p.targetMidi = whiteMidi(s + (up ? 7 : -7));
    p.prompt = `This key is ${letterOf(s)}. Tap the ${letterOf(s)} one octave ${up ? 'higher' : 'lower'}.`;
    p.answerText = () => `An octave ${up ? 'up' : 'down'} from ${letterOf(s)} is the next ${letterOf(s)} ${up ? 'to the right' : 'to the left'}.`;
    return;
  }
  if (task.startsWith('int')) {
    const size = +task[3], word = { 4: 'fourth', 5: 'fifth', 6: 'sixth', 7: 'seventh' }[size];
    const s = stepOf('C4') + Math.floor(rng() * 7), to = s + (up ? 1 : -1) * (size - 1), walk = [];
    for (let x = s; ; x += up ? 1 : -1) { walk.push(letterOf(x)); if (x === to) break; }
    p.from = up ? s - 3 : s - 11;
    p.litMidi = whiteMidi(s); p.targetMidi = whiteMidi(to);
    p.prompt = `This key is ${letterOf(s)}. Tap a ${word} ${dir}.`;
    p.answerText = () => `Count ${size} letters ${dir}: ${walk.join(', ')}.`;
    return;
  }
  p.whites = 11;
  if (task.startsWith('step') || task.startsWith('skip')) {
    const skip = task.startsWith('skip'), s = stepOf('C4') + Math.floor(rng() * 7), to = s + (up ? 1 : -1) * (skip ? 2 : 1);
    p.from = s - 5;
    p.litMidi = whiteMidi(s); p.targetMidi = whiteMidi(to);
    p.prompt = `This key is ${letterOf(s)}. Tap a ${skip ? 'skip' : 'step'} ${dir}.`;
    p.answerText = () => `A ${skip ? 'skip' : 'step'} ${dir} from ${letterOf(s)} is ${letterOf(to)}.`;
    return;
  }
  // half and whole steps can start on any key, black or white, and can land on either
  const whole = task.startsWith('whole'), start = 60 + Math.floor(rng() * 12), to = start + (up ? 1 : -1) * (whole ? 2 : 1);
  p.from = stepOf('C4') - 5 + (start >= 66 ? 3 : 0);
  p.litMidi = start; p.targetMidi = to;
  p.prompt = `Tap a ${whole ? 'whole' : 'half'} step ${dir} from the lit key.`;
  p.answerText = () => whole ? `A whole step ${dir} leaves one key in between: ${keyName(to)}.` : `A half step ${dir} is the very next key: ${keyName(to)}.`;
}
function tiedNotes(a, b) {
  return staffSvg({ clef: 't', S: 15, width: 260, noClef: true, even: true, lo: stepOf('E4'), hi: stepOf('F5'), items: [{ p: 'G4', d: a }, { p: 'G4', d: b }],
    extra: ({ x, Y, S }) => `<path class="tie" d="M${x[0] + S * .4} ${Y(stepOf('G4')) + S * .7}Q${(x[0] + x[1]) / 2} ${Y(stepOf('G4')) + S * 2} ${x[1] - S * .4} ${Y(stepOf('G4')) + S * .7}"/>` });
}
function rhythmProblem(p, it) {
  p.mode = 'choice';
  p.onBeat = true;
  if (it.sum) {
    const groups = { 1: [['q'], ['h'], ['e', 'e']], 2: [['q'], ['h'], ['h.'], ['q.', 'e']], 3: [['q'], ['h'], ['rq'], ['rh'], ['e', 'e'], ['re', 'e']], 4: [['s', 's', 's', 's'], ['e', 'e'], ['q'], ['q.', 'e'], ['h']] }[it.sum];
    let list;
    do { list = Array.from({ length: 2 + Math.floor(rng() * 2) }, () => pick(groups)).flat(); } while (barBeats(list) > 8);
    const ans = barBeats(list);
    p.vis = smallRhythm(list, { width: 280, S: 13 });
    p.prompt = 'How many beats altogether?';
    p.layout = 'nums';
    p.choices = shuffle([ans, ans + 1, ans + 2, Math.max(1, ans - 1) === ans ? ans + 3 : Math.max(1, ans - 1)]).map(x => ({ t: String(x), ok: x === ans }));
    p.answerText = () => `${list.map(d => beatNum(beatsOf(d))).join(' + ')} = ${ans}`;
    p.hear = seqOf(list);
  } else if (it.hearRhythm) {
    const bank = { 1: [['q', 'q', 'q', 'q'], ['h', 'h'], ['q', 'q', 'h'], ['h', 'q', 'q'], ['q', 'h', 'q'], ['w'], ['h.', 'q']],
      2: [['e', 'e', 'q', 'q', 'q'], ['q', 'q', 'e', 'e', 'q'], ['q', 'e', 'e', 'q', 'q'], ['e', 'e', 'e', 'e', 'h'], ['h', 'e', 'e', 'e', 'e'], ['q', 'e', 'e', 'h']],
      3: [['q.', 'e', 'h'], ['h', 'q.', 'e'], ['q.', 'e', 'q.', 'e'], ['q', 'q.', 'e', 'q'], ['h.', 'e', 'e']] }[it.hearRhythm === 1 ? 1 : it.hearRhythm];
    const opts = shuffle(bank).slice(0, 3), right = pick(opts);
    p.prompt = 'Listen. Which rhythm did you hear?';
    p.layout = 'vis';
    p.hear = seqOf(right); p.autoHear = true;
    p.choices = opts.map(o => ({ ok: o === right, vis: smallRhythm(o, { width: 220, S: 10, time: [4, 4] }) }));
    p.answerText = () => 'Listen again and tap along with it.';
  } else if (it.tie) {
    const [a, b] = pick([['h', 'q'], ['q', 'q'], ['h', 'h'], ['q', 'e'], ['w', 'q'], ['h.', 'q']]), ans = BEATS[a] + BEATS[b];
    p.vis = tiedNotes(a, b);
    p.prompt = 'How many beats do you hold this?';
    p.layout = 'nums';
    p.choices = [1.5, 2, 3, 4, 5].map(x => ({ t: beatNum(x), ok: x === ans }));
    p.hear = [{ midi: 67, beats: ans }];
    p.answerText = () => `${beatNum(BEATS[a])} + ${beatNum(BEATS[b])} = ${beatNum(ans)} beats, played as one note.`;
  } else if (it.rest) {
    const known = p.level >= 6 ? ['q', 'h', 'w', 'e'] : ['q', 'h', 'w'];
    p.vis = smallRhythm(['r' + it.rest], { width: 180, S: 15 });
    if (rng() < .55 || p.kind === 'check') {
      p.prompt = 'What is this rest?';
      p.choices = known.map(d => ({ t: REST_NAME[d], ok: d === it.rest }));
    } else {
      p.prompt = 'How many beats of silence, in 4/4 time?';
      p.layout = 'nums';
      p.choices = (p.level >= 6 ? [.5, 1, 2, 4] : [1, 2, 4]).map(x => ({ t: beatNum(x), ok: x === BEATS[it.rest] }));
    }
    p.hear = [{ beats: BEATS[it.rest] }, { midi: 67, beats: 1 }];
    p.answerText = () => `${REST_NAME[it.rest]}: ${beatWord(BEATS[it.rest])} of silence.`;
  } else {
    const known = RHYTHM_AT(p.level);
    p.vis = smallRhythm(it.dur === 'e' ? ['e'] : [it.dur], { width: 180, S: 15 });
    if (rng() < .5) {
      p.prompt = 'What kind of note is this?';
      p.choices = known.map(d => ({ t: DUR_NAME[d], ok: d === it.dur }));
    } else {
      p.prompt = 'How many beats is this note?';
      p.layout = 'nums';
      const beats = [...new Set(known.map(d => BEATS[d]))].sort((a, b) => a - b);
      p.choices = beats.map(b => ({ t: beatNum(b), ok: b === BEATS[it.dur] }));
    }
    p.hear = [{ midi: 67, beats: BEATS[it.dur] }];
    p.answerText = () => `${DUR_NAME[it.dur]}: ${beatWord(BEATS[it.dur])}.`;
  }
}
function measureProblem(p, it) {
  p.mode = 'choice';
  if (it.fact === 'bar') {
    const bars = 2 + Math.floor(rng() * 3), bank = [['q', 'q', 'h'], ['h', 'h'], ['q', 'q', 'q', 'q'], ['w'], ['h', 'q', 'q']];
    const list = [];
    for (let i = 0; i < bars; i++) { list.push(...pick(bank)); list.push('|'); }
    p.vis = smallRhythm(list, { width: 340, S: 10, time: [4, 4], barArrows: barArrowsNow(), barBlocks: true });
    p.rhythm = { list, top: 4, during: ['plain'] };  // ticks or counting would let the 'ones' be counted as bars
    p.prompt = 'How many bars are here? Bar lines separate them.';
    p.layout = 'nums';
    p.choices = [2, 3, 4, 5].map(x => ({ t: String(x), ok: x === bars }));
    p.answerText = () => `${bars} bars.`;
  } else if (it.fact === 'top') {
    const top = pick([2, 3, 4]), list = top === 2 ? ['q', 'q', '|', 'h', '|'] : top === 3 ? ['q', 'q', 'q', '|', 'h', 'q', '|'] : ['q', 'q', 'h', '|', 'w', '|'];
    p.vis = smallRhythm(list, { width: 300, S: 12, time: [top, 4], barArrows: barArrowsNow() });
    p.rhythm = { list, top, during: ['plain'] };  // the accent or the counting says how many beats
    p.prompt = 'How many beats fit in each bar?';
    p.layout = 'nums';
    p.choices = [2, 3, 4, 6].map(x => ({ t: String(x), ok: x === top }));
    p.answerText = () => `The top number says ${top} beats in each bar.`;
  } else if (it.fill) {
    const set = {
      4: { time: [4, 4], opts: [[['h', 'q'], 'q'], [['q', 'q', 'q'], 'q'], [['h'], 'h'], [['q', 'q'], 'h'], [['q'], 'h.']], list: ['q', 'h', 'h.', 'w'] },
      3: { time: [3, 4], opts: [[['q', 'q'], 'q'], [['h'], 'q'], [['q'], 'h']], list: ['q', 'h', 'h.'] },
      2: { time: [2, 4], opts: [[['q'], 'q'], [['e', 'e'], 'q']], list: ['e', 'q', 'h'] },
      '4e': { time: [4, 4], opts: [[['q', 'q', 'q', 'e'], 'e'], [['h', 'q', 'e'], 'e'], [['h', 'e', 'e'], 'q'], [['q.', 'e', 'q'], 'q']], list: ['e', 'q', 'h', 'h.'] },
      6: { time: [6, 8], opts: [[['q.', 'e', 'e'], 'e'], [['q.'], 'q.'], [['q', 'e', 'q'], 'e'], [['e', 'e', 'e'], 'q.']], list: ['e', 'q', 'q.', 'h'] },
    }[it.fill];
    const [have, miss] = pick(set.opts), label = set.time.join('/');
    p.rhythmAfter = { list: [...have, miss], top: set.time[0], unit: set.time[1] === 8 ? .5 : 1 };  // the finished bar, once answered
    p.vis = smallRhythm([...have, 'gap', '|'], { width: 300, S: 12, time: set.time });
    p.prompt = `Which note fills this ${label} bar?`;
    p.layout = 'vis';
    p.choices = set.list.map(d => ({ ok: d === miss, label: DUR_NAME[d], vis: smallRhythm([d], { width: 90, S: 10 }) }));
    p.answerText = () => set.time[1] === 8 ? `A 6/8 bar holds six eighth notes. The missing note is ${durPhrase(miss)}.` : `${beatNum(barBeats(have))} beats are there, and the bar needs ${set.time[0]}. The missing note is ${durPhrase(miss)}: ${beatWord(BEATS[miss])}.`;
  } else if (it.wrongBar) {
    const top = it.wrongBar === 1 ? 4 : it.wrongBar;
    const { goods, bads } = {
      4: { goods: [['q', 'q', 'h'], ['h', 'h'], ['q', 'q', 'q', 'q'], ['h.', 'q'], ['w'], ['q', 'h', 'q']], bads: [['q', 'q', 'q'], ['h', 'q', 'q', 'q'], ['w', 'q'], ['h', 'h', 'q'], ['q', 'q']] },
      3: { goods: [['q', 'q', 'q'], ['h', 'q'], ['q', 'h'], ['h.'], ['e', 'e', 'q', 'q']], bads: [['q', 'q'], ['h', 'h'], ['q', 'q', 'q', 'q'], ['h.', 'q'], ['w']] },
      2: { goods: [['q', 'q'], ['h'], ['e', 'e', 'q'], ['q', 'e', 'e']], bads: [['q'], ['h', 'q'], ['q', 'q', 'q'], ['w']] },
    }[top];
    const bad = pick(bads), g = shuffle(goods).slice(0, 2);
    p.prompt = `Which bar does NOT have ${top} beats?`;
    p.layout = 'vis';
    p.choices = shuffle([bad, ...g]).map(b => ({ ok: b === bad, vis: smallRhythm([...b, '|'], { width: 200, S: 10, time: [top, 4] }) }));
    p.answerText = () => `That bar adds up to ${barBeats(bad)} beats, not ${top}.`;
  } else if (it.beatQ) {
    const bars = it.beatQ === 1 ? [['q', 'q', 'q', 'q']] : [['h', 'q', 'q'], ['q', 'h', 'q'], ['q', 'q', 'h'], ['h.', 'q'], ['q', 'h.']];
    const bar = pick(bars), at = it.beatQ === 1 ? Math.floor(rng() * 4) : 1 + Math.floor(rng() * (bar.length - 1));
    const beat = 1 + bar.slice(0, at).reduce((t, d) => t + BEATS[d], 0);
    p.vis = staffSvg({ clef: 't', S: 14, width: 320, time: [4, 4], lo: stepOf('E4'), hi: stepOf('F5'), even: true, items: [...bar.map((d, i) => ({ p: 'G4', d, cls: i === at ? 'now' : '' })), { bar: 1 }] });
    p.rhythm = { list: bar, top: 4, during: ['plain', 'metro'] };  // counting would say the beat number
    p.prompt = 'Which beat does the blue note start on?';
    p.layout = 'nums';
    p.choices = [1, 2, 3, 4].map(x => ({ t: String(x), ok: x === beat }));
    p.answerText = () => `Counting from the start of the bar, the blue note starts on beat ${beat}.`;
  } else {
    const cut = rng() < .5, ans = cut ? 2 : 4;
    p.vis = staffSvg({ clef: 't', S: 14, width: 300, lead: 14 * 2.6, lo: stepOf('E4'), hi: stepOf('F5'), items: cut ? [{ p: 'G4', d: 'h' }, { p: 'A4', d: 'h' }, { bar: 1 }] : [{ p: 'G4', d: 'q' }, { p: 'A4', d: 'q' }, { p: 'G4', d: 'h' }, { bar: 1 }],
      extra: ({ S, yTop }) => glyph(cut ? 'tsCut' : 'tsC', S * 3.6, yTop + S * 2, S, 'timesig') });
    p.rhythm = cut ? { list: ['h', 'h'], top: 2, unit: 2, during: ['plain'] } : { list: ['q', 'q', 'h'], top: 4, during: ['plain'] };
    p.prompt = 'How many big beats are in each bar?';
    p.layout = 'nums';
    p.choices = [2, 3, 4, 6].map(x => ({ t: String(x), ok: x === ans }));
    p.answerText = () => cut ? 'A C with a line through it is cut time: 2 big beats in each bar.' : 'A big C is common time, the same as 4/4: 4 beats in each bar.';
  }
}
const KEY_SIGS = { G: ['F#'], F: ['Bb'], D: ['F#', 'C#'], Bb: ['Bb', 'Eb'], A: ['F#', 'C#', 'G#'], Eb: ['Bb', 'Eb', 'Ab'] };
const SIG_SPOT = { 'F#': 'F5', 'C#': 'C5', 'G#': 'G5', Bb: 'B4', Eb: 'E5', Ab: 'A4' };
const keyWord = k => k.length > 1 ? `${k[0]} flat` : k;
const sigGlyphs = (k, S, yTop, x0) => KEY_SIGS[k].map((a, i) => glyph(a[1] === '#' ? 'sharp' : 'flat', x0 + i * S * 1, yTop + (topOf('t') - stepOf(SIG_SPOT[a])) * S / 2 + S * .53, S)).join('');
const sigStaff = (k, items = []) => staffSvg({ clef: 't', S: 15, width: 300, items, noteX: 230, lo: stepOf('C4'), hi: stepOf('G5'), extra: ({ S, yTop }) => sigGlyphs(k, S, yTop, S * 3.3) });
function accidentalProblem(p, it) {
  if (it.ksPlay) {
    const k = it.ksPlay, changed = KEY_SIGS[k][0], letter = changed[0], s = stepOf(letter + '4');
    p.mode = 'key'; p.whites = 11; p.from = s - 5;
    p.pianoOpts = { letters: 'c', star: true };
    p.vis = sigStaff(k, [{ p: letter + '4', d: 'q', sound: changed + '4' }]);
    p.targetMidi = midiOf(changed + '4');
    p.prompt = `In the key of ${keyWord(k)}, find this note.`;
    p.answerText = () => `In the key of ${keyWord(k)}, every ${letter} is played as ${prettySym(changed + '4')}.`;
    return;
  }
  if (it.cancel) {
    const [acc, letter] = pick([['#', 'F'], ['#', 'C'], ['#', 'G'], ['b', 'B'], ['b', 'E'], ['b', 'A']]), plain = letter + '4';
    p.mode = 'key'; p.whites = 11; p.from = stepOf(plain) - 5;
    p.pianoOpts = { letters: 'c', star: true };
    p.vis = staffSvg({ clef: 't', S: 15, width: 300, even: true, items: [{ p: letter + acc + '4', d: 'q', acc }, { p: plain, d: 'q', acc: 'n', cls: 'now' }, { bar: 1 }] });
    p.targetMidi = midiOf(plain);
    p.prompt = 'Find the blue note.';
    p.answerText = () => `The natural sign cancels the ${acc === '#' ? 'sharp' : 'flat'}, so the blue note is plain ${letter}.`;
    return;
  }
  p.mode = 'choice';
  if (it.ks) {
    const k = it.ks, keys = Object.keys(KEY_SIGS).slice(0, p.level <= 9 ? 2 : p.level === 10 ? 4 : 6), notes = KEY_SIGS[k].map(a => prettySym(a + '4')).join(', ');
    p.vis = sigStaff(k);
    if (rng() < .5) {
      p.prompt = 'What major key has this key signature?';
      p.choices = keys.map(x => ({ t: keyWord(x), ok: x === k }));
    } else {
      p.prompt = 'Which notes does this key signature change?';
      p.choices = keys.map(x => ({ t: KEY_SIGS[x].map(a => prettySym(a + '4')).join(', '), ok: x === k }));
    }
    p.answerText = () => `The key of ${keyWord(k)} has ${notes}.`;
    return;
  }
  if (it.accSym) {
    const note = { sharp: 'G#4', flat: 'Bb4', natural: 'A4' }[it.accSym], acc = { sharp: '#', flat: 'b', natural: 'n' }[it.accSym];
    p.vis = staffSvg({ clef: 't', S: 16, width: 240, items: [{ p: note, acc }] });
    p.prompt = 'What does this sign do to the note?';
    p.choices = [['sharp', 'Moves it one key higher'], ['flat', 'Moves it one key lower'], ['natural', 'Cancels a sharp or flat']].map(([k, t]) => ({ t, ok: k === it.accSym }));
    p.answerText = () => ({ sharp: 'A sharp moves a note one key higher.', flat: 'A flat moves a note one key lower.', natural: 'A natural cancels a sharp or flat.' }[it.accSym]);
    return;
  }
  const [a, b] = it.enh, flats = (it.white ? ['C', 'E', 'F', 'B', 'D', 'G'] : ['Db', 'Eb', 'Gb', 'Ab', 'Bb']).filter(x => x !== b);
  let midi = midiOf(a + '4');
  if (midi < 60) midi += 12;  // C flat, on this stretch of keys
  p.prompt = `${prettySym(a + '4')} is the same key as…`;
  p.keyStrip = { from: stepOf('C4'), whites: 8, marks: { [midi]: 'hl' }, letters: 'all', star: false };
  p.choices = shuffle([b, ...shuffle(flats).slice(0, 2)]).map(x => ({ t: prettySym(x + '4'), ok: x === b }));
  p.hearMidi = midi;
  p.answerText = () => `${prettySym(a + '4')} and ${prettySym(b + '4')} are the same key.`;
}
function markSvg(s, big) {
  const m = MARKS[s], h = big ? 96 : 76, w = big ? 240 : 180;
  if (m.label) return `<svg class="markvis" viewBox="0 0 ${w} ${h}"><text class="dyn" x="${w / 2}" y="${h * .72}" font-size="${h * .7}">${m.label}</text></svg>`;
  if (m.text) return `<svg class="markvis" viewBox="0 0 ${w} ${h}"><text class="tempo" x="${w / 2}" y="${h * .64}" font-size="${h * .4}">${m.text}</text></svg>`;
  if (m.hair) { const u = m.hair === 'up', a = 20, b = w - 20, mid = h / 2, o = h * .24; return `<svg class="markvis" viewBox="0 0 ${w} ${h}"><path class="hair" d="M${u ? b : a} ${mid - o}L${u ? a : b} ${mid}L${u ? b : a} ${mid + o}"/></svg>`; }
  const extra = ({ Y, S, x, yTop, staffH }) => {
    if (m.touch === 'stacc') return x.map(at => `<circle class="n-head" cx="${at}" cy="${Y(stepOf('E4')) + S * 1.1}" r="${S * .2}"/>`).join('');
    if (m.touch === 'accent') return `<path class="hair thin" d="M${x[1] - S * .8} ${yTop - S * .9}L${x[1] + S * .8} ${yTop - S * .5}L${x[1] - S * .8} ${yTop - S * .1}"/>`;
    if (m.touch === 'slur') return `<path class="hair thin" d="M${x[0]} ${Y(stepOf('E4')) + S * 1}Q${(x[0] + x[2]) / 2} ${Y(stepOf('E4')) + S * 3} ${x[2]} ${Y(stepOf('E4')) + S * 1}"/>`;
    if (m.touch === 'fermata') return glyph('fermata', x[1] - S * 1.3, yTop - S * .3 + (648 / 250) * S - S * 2.6 + S * 2.2 - S, S * .9);
    if (m.touch === 'tenuto') return `<line class="hair thin" x1="${x[1] - S * .7}" x2="${x[1] + S * .7}" y1="${yTop - S * .3}" y2="${yTop - S * .3}"/>`;
    if (m.touch === 'tie') return `<path class="tie" d="M${x[0] + S * .3} ${Y(stepOf('A4')) + S * 1}Q${(x[0] + x[1]) / 2} ${Y(stepOf('A4')) + S * 2.4} ${x[1] - S * .3} ${Y(stepOf('A4')) + S * 1}"/>`;
    if (m.touch === 'repeat') { const end = x[x.length - 1]; return `<circle class="n-head" cx="${end - S * 1.0}" cy="${yTop + S * 1.5}" r="${S * .2}"/><circle class="n-head" cx="${end - S * 1.0}" cy="${yTop + S * 2.5}" r="${S * .2}"/>`; }
    return '';
  };
  const items = m.touch === 'tie' ? [{ p: 'A4', d: 'h', noStem: true }, { p: 'A4', d: 'h', noStem: true }] : m.touch === 'repeat' ? [{ p: 'G4', d: 'q', noStem: false }, { p: 'A4', d: 'q' }, { p: 'B4', d: 'q' }, { bar: 'end' }] : [{ p: 'G4', d: 'q', noStem: true }, { p: 'A4', d: 'q', noStem: true }, { p: 'B4', d: 'q', noStem: true }];
  return staffSvg({ clef: 't', S: 11, width: big ? 280 : 220, items, extra, lo: stepOf('C4') - 2, hi: stepOf('F5') + 3, noClef: false, cl: 'markstaff' });
}
function markDemo(s) {
  const up = [60, 62, 64, 65, 67];
  const line = (vol, beats = .5, len) => up.map(m => ({ midi: m, beats, vol, len }));
  return {
    f: line(.95), p: line(.14), mf: line(.6), mp: line(.3),
    cresc: up.map((m, i) => ({ midi: m, beats: .5, vol: .1 + i * .2 })), dim: up.map((m, i) => ({ midi: m, beats: .5, vol: .9 - i * .2 })),
    stacc: line(.6, .5, .08), slur: line(.5, .5, .75), accent: [{ midi: 60, beats: .5, vol: .4 }, { midi: 62, beats: .5, vol: 1 }, { midi: 64, beats: .5, vol: .4 }],
    fermata: [{ midi: 60, beats: .5 }, { midi: 62, beats: 3.5 }, { midi: 64, beats: .5 }],
    repeat: [...line(.5), ...line(.5)],
    allegro: line(.5, .22), andante: line(.5, .5), adagio: line(.5, 1.2),
    rit: up.map((m, i) => ({ midi: m, beats: .35 + i * .3 })),
    ff: line(1), pp: line(.08), presto: line(.5, .16), moderato: line(.5, .4), largo: line(.5, 1.6),
    accel: up.map((m, i) => ({ midi: m, beats: 1.5 - i * .3 })), sfz: [{ midi: 60, beats: .6, vol: .3 }, { midi: 64, beats: .6, vol: 1 }, { midi: 62, beats: .6, vol: .3 }],
    legato: line(.5, .5, .75), tie: [{ midi: 69, beats: 3 }], tenuto: [{ midi: 60, beats: 1 }, { midi: 62, beats: 1, len: 1 }, { midi: 64, beats: 1 }],
  }[s];
}
function markProblem(p, it) {
  p.mode = 'choice';
  if (it.markBack) {
    const pool = LEVELS.marks.slice(0, 4).flatMap(l => l.items).map(x => x.mark);
    const others = shuffle(pool.filter(x => x !== it.markBack)).slice(0, 3);
    p.prompt = `Which sign means: ${MARKS[it.markBack].means.toLowerCase()}?`;
    p.layout = 'vis';
    p.choices = shuffle([it.markBack, ...others]).map(x => ({ ok: x === it.markBack, label: MARKS[x].word, vis: markSvg(x) }));
    p.answerText = () => `That sign is ${MARKS[it.markBack].word}.`;
    return;
  }
  const pool = LEVELS.marks.slice(0, p.level).flatMap(l => l.items).map(x => x.mark);
  const others = shuffle(pool.filter(s => s !== it.mark && MARKS[s].means !== MARKS[it.mark].means)).slice(0, 3);
  p.vis = markSvg(it.mark, true);
  p.prompt = 'What does this sign tell you?';
  p.choices = shuffle([it.mark, ...others]).map(s => ({ t: MARKS[s].means, ok: s === it.mark }));
  p.hear = markDemo(it.mark);
  p.answerText = () => `${MARKS[it.mark].word}: ${MARKS[it.mark].means.toLowerCase()}.`;
}
const CMAJ = ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'D5', 'E5'];
function earProblem(p, it) {
  p.mode = 'choice';
  p.autoHear = true;
  if (it.see === 'step') {
    p.autoHear = false;
    const first = stepOf('E4') + Math.floor(rng() * 7), step = rng() < .5, up = rng() < .5, next = first + (up ? 1 : -1) * (step ? 1 : 2);
    p.vis = staffSvg({ clef: 't', S: 14, width: 260, items: [{ p: pitchOf(first), d: 'q' }, { p: pitchOf(next), d: 'q' }] });
    p.prompt = 'Is this a step or a skip?';
    p.layout = 'nums';
    p.choices = [{ t: 'Step', ok: step }, { t: 'Skip', ok: !step }];
    p.hear = [{ midi: whiteMidi(first), beats: 1 }, { midi: whiteMidi(next), beats: 1 }];
    p.answerText = () => step ? 'Next-door letters: a step.' : 'It jumps over one letter: a skip.';
  } else if (it.ear === 'same') {
    const a = pick([['C4', 'E4', 'G4', 'E4'], ['G4', 'F4', 'E4', 'D4'], ['C4', 'D4', 'E4', 'C4'], ['E4', 'G4', 'A4', 'G4']]), same = rng() < .5;
    const b = a.slice();
    if (!same) { const i = 1 + Math.floor(rng() * 3); b[i] = pitchOf(stepOf(b[i]) + (rng() < .5 ? 2 : -2)); }
    p.prompt = 'Were the two tunes the same?';
    p.layout = 'nums';
    p.choices = [{ t: 'Same', ok: same }, { t: 'Different', ok: !same }];
    p.hear = [...a.map(x => ({ midi: midiOf(x), beats: .6 })), { beats: 1.2 }, ...b.map(x => ({ midi: midiOf(x), beats: .6 }))];
    p.answerText = () => same ? 'They matched, note for note.' : 'One note was different.';
  } else if (it.ear === 'shape') {
    const shapes = { 'It climbed': [0, 1, 2, 3, 4], 'It fell': [4, 3, 2, 1, 0], 'Up, then back down': [0, 2, 4, 2, 0], 'Down, then back up': [4, 2, 0, 2, 4] };
    const right = pick(Object.keys(shapes));
    p.prompt = 'What shape was the tune?';
    p.choices = Object.keys(shapes).map(t => ({ t, ok: t === right }));
    p.hear = shapes[right].map(i => ({ midi: midiOf(CMAJ[i]), beats: .6 }));
    p.answerText = () => `${right}.`;
  } else if (it.ear === 'highest') {
    const at = Math.floor(rng() * 3), low = shuffle(['C4', 'D4', 'E4', 'F4']).slice(0, 2), top = pick(['C5', 'B4', 'A4']), seq = low.slice();
    seq.splice(at, 0, top);
    p.prompt = 'Which note was the highest?';
    p.layout = 'nums';
    p.choices = ['First', 'Second', 'Third'].map((t, i) => ({ t, ok: i === at }));
    p.hear = seq.map(x => ({ midi: midiOf(x), beats: 1 }));
    p.answerText = () => `The ${['first', 'second', 'third'][at]} note was the highest.`;
  } else if (it.ear === 'chord') {
    const major = rng() < .5, root = 57 + Math.floor(rng() * 8), notes = [root, root + (major ? 4 : 3), root + 7];
    p.prompt = 'Was that chord major or minor?';
    p.layout = 'nums';
    p.choices = [{ t: 'Major, bright', ok: major }, { t: 'Minor, dark', ok: !major }];
    p.hear = notes.map((m, i) => ({ midi: m, beats: i === 2 ? 2 : 0, len: 2 }));  // no beats between them: they sound together
    p.answerText = () => major ? 'That was a major chord.' : 'That was a minor chord.';
  } else if (it.ear === 'leap') {
    const kind = pick(['Step', 'Skip', 'Leap']), gap = kind === 'Step' ? 1 : kind === 'Skip' ? 2 : 3 + Math.floor(rng() * 2), i = 2 + Math.floor(rng() * 3);
    p.prompt = 'Was that a step, a skip or a leap?';
    p.layout = 'nums';
    p.choices = ['Step', 'Skip', 'Leap'].map(t => ({ t, ok: t === kind }));
    p.hear = [{ midi: midiOf(CMAJ[i]), beats: 1 }, { midi: midiOf(CMAJ[i + gap]), beats: 1 }];
    p.answerText = () => `That was a ${kind.toLowerCase()}.`;
  } else if (it.ear === 'name') {
    const l = pick(['D4', 'E4', 'F4', 'G4']);
    p.prompt = 'You hear Middle C, then which note?';
    p.layout = 'nums';
    p.choices = ['D', 'E', 'F', 'G'].map(t => ({ t, ok: t === l[0] }));
    p.hear = [{ midi: 60, beats: 1.2 }, { midi: midiOf(l), beats: 1.4 }];
    p.answerText = () => `Up from C to ${l[0]}.`;
  } else if (it.ear === 'high') {
    const a = 55 + Math.floor(rng() * 12), gap = 7 + Math.floor(rng() * 8), first = rng() < .5;
    const [x, y] = first ? [a + gap, a] : [a, a + gap];
    p.prompt = 'Which sound was higher?';
    p.layout = 'nums';
    p.choices = [{ t: 'First', ok: first }, { t: 'Second', ok: !first }];
    p.hear = [{ midi: x, beats: 1.2 }, { midi: y, beats: 1.2 }];
    p.answerText = () => `The ${first ? 'first' : 'second'} sound was higher.`;
  } else if (it.ear === 'dir') {
    const dir = pick(['up', 'down', 'same']), start = 3 + Math.floor(rng() * 3);
    const walk = [0, 1, 2].map(i => CMAJ[start + (dir === 'up' ? i : dir === 'down' ? -i : 0)]);
    p.prompt = 'Which way did the notes go?';
    p.choices = [['up', 'Up'], ['down', 'Down'], ['same', 'Stayed the same']].map(([v, t]) => ({ t, ok: v === dir }));
    p.layout = 'nums';
    p.hear = walk.map(x => ({ midi: midiOf(x), beats: .8 }));
    p.answerText = () => dir === 'same' ? 'They stayed on one note.' : `They went ${dir}.`;
  } else if (it.ear === 'step') {
    const i = 2 + Math.floor(rng() * 5), step = rng() < .5, up = rng() < .5, x = CMAJ[i], y = CMAJ[i + (up ? 1 : -1) * (step ? 1 : 2)];
    p.prompt = 'Was that a step or a skip?';
    p.layout = 'nums';
    p.choices = [{ t: 'Step', ok: step }, { t: 'Skip', ok: !step }];
    p.hear = [{ midi: midiOf(x), beats: 1 }, { midi: midiOf(y), beats: 1 }];
    p.answerText = () => step ? 'Next-door notes: a step.' : 'It jumped over a note: a skip.';
  } else if (it.ear === 'match6' || it.ear === 'matchb') {
    const bass = it.ear === 'matchb';
    const bank = bass ? [['C4', 'B3', 'A3', 'G3'], ['G3', 'A3', 'B3', 'C4'], ['C4', 'A3', 'C4', 'A3'], ['A3', 'G3', 'F3', 'G3'], ['C4', 'G3', 'A3', 'F3']]
      : [['C4', 'D4', 'E4', 'F4', 'E4', 'D4'], ['G4', 'E4', 'C4', 'E4', 'G4', 'E4'], ['C4', 'E4', 'D4', 'F4', 'E4', 'G4'], ['G4', 'F4', 'E4', 'D4', 'C4', 'D4'], ['E4', 'E4', 'F4', 'G4', 'G4', 'F4']];
    const opts = shuffle(bank).slice(0, 3), right = pick(opts);
    p.prompt = 'Listen. Which notes did you hear?';
    p.layout = 'vis';
    p.hear = right.map(x => ({ midi: midiOf(x), beats: .7 }));
    p.choices = opts.map(o => ({ ok: o === right, vis: staffSvg({ clef: bass ? 'b' : 't', S: 9, width: 260, lo: stepOf('F3'), hi: stepOf('G4'), items: o.map(x => ({ p: x, d: 'q' })) }) }));
    p.answerText = () => 'Follow the notes with your finger and listen again.';
  } else {
    const bank = [['C4', 'D4', 'E4', 'G4'], ['G4', 'E4', 'D4', 'C4'], ['C4', 'E4', 'C4', 'E4'], ['E4', 'D4', 'C4', 'D4'], ['C4', 'C4', 'G4', 'G4'], ['G4', 'F4', 'E4', 'D4'], ['C4', 'G4', 'E4', 'C4']];
    const opts = shuffle(bank).slice(0, 3), right = pick(opts);
    p.prompt = 'Listen. Which notes did you hear?';
    p.layout = 'vis';
    p.hear = right.map(x => ({ midi: midiOf(x), beats: .8 }));
    p.choices = opts.map(o => ({ ok: o === right, vis: staffSvg({ clef: 't', S: 9, width: 220, lo: stepOf('C4'), hi: stepOf('G4'), items: o.map(x => ({ p: x, d: 'q' })) }) }));
    p.answerText = () => 'Follow the notes with your finger and listen again.';
  }
}

/* ---------- building a round ---------- */
// The first steps go in order: Staff basics, Finding Middle C, Finding the Clef Notes, then Out from Middle C.
// A step waits while an earlier one is switched on and not yet finished.
const COMES_AFTER = { findc: ['basics'], clefnotes: ['basics', 'findc'], path: ['basics', 'findc', 'clefnotes'] };
const waitingFor = k => (COMES_AFTER[k] || []).find(x => state.on[x] && !state.mastered[x]);
const MAX_NEW = 4, MAX_CHAPTERS = 2;
function dueCards() {
  const now = Date.now();
  return state.cards.filter(c => c.due <= now && TOPIC[c.topic] && findItem(c.topic, c.wid)).sort((a, b) => a.due - b.due);
}
const chapterKey = (k, L) => `${k}:${L}`;
const levelNow = k => Math.min(state.levels[k], maxLevel(k));
// A new thing gets a card of its own before it's asked: the note, where it sits and how to count to it.
function introFor(it) {
  if (it.note && !it.keyOnly) return { title: midCName(it.p), words: `${describe(it.clef, stepOf(it.p))[0].toUpperCase()}${describe(it.clef, stepOf(it.p)).slice(1)}. ${walkWords(it.clef, stepOf(it.p))}`, kind: 'note' };
  if (it.dur) return { title: DUR_NAME[it.dur], words: `It lasts ${beatWord(BEATS[it.dur])}.`, vis: smallRhythm([it.dur], { width: 180, S: 15 }), hear: [{ midi: 67, beats: BEATS[it.dur] }], onBeat: true };
  if (it.rest) return { title: REST_NAME[it.rest], words: `Be silent for ${beatWord(BEATS[it.rest])}.`, vis: smallRhythm(['r' + it.rest], { width: 180, S: 15 }), hear: [{ beats: BEATS[it.rest] }, { midi: 67, beats: 1 }], onBeat: true };
  if (it.markBack) return null;
  if (it.mark) return { title: MARKS[it.mark].word, words: `${MARKS[it.mark].means}.`, vis: markSvg(it.mark, true), hear: markDemo(it.mark) };
  return null;
}
// only: a round of one topic, from its corner button on the home screen (Katie, 2026-12-20). It plays even if that topic isn't switched on yet.
function buildSession(only) {
  let on = only ? [only] : ORDER.filter(k => state.on[k]);
  if (!only) on = on.filter(k => !waitingFor(k));
  if (!on.length) on = [['basics', 'findc', 'clefnotes', 'path'].find(k => !waitingFor(k))];
  // At most two new chapters a round; a topic with a third waits for the next round.
  const unread = on.filter(k => !state.chapters[chapterKey(k, levelNow(k))]);
  const held = new Set(unread.slice(MAX_CHAPTERS));
  on = on.filter(k => !held.has(k));
  const n = state.perSession, used = new Map();
  roundSeen.clear();
  const slides = [];
  for (const k of unread.slice(0, MAX_CHAPTERS)) slides.push({ mode: 'chapter', topic: k, level: levelNow(k), done: true, chapter: LEVELS[k][levelNow(k) - 1] });
  let newCount = 0;
  const qs = [];
  const seenThisRound = it => isSeen(it.wid) || used.has(it.wid);
  const take = (k, L, kind, it, seed, card) => {
    const wasNew = !seenThisRound(it);
    if (wasNew) newCount++;
    used.set(it.wid, (used.get(it.wid) || 0) + 1);
    const q = makeProblem(k, L, seed ?? newSeed(), kind, it.wid);
    roundSeen.add(it.wid);
    if (card) q.card = card;
    qs.push(q);
  };
  // Missed questions coming back (a grown-up setting): from any topic, only from the topics picked for this round, or not at all.
  const review = state.reviewMissed || 'all';
  const comesBack = c => !held.has(c.topic) && (only ? c.topic === only : review === 'all' || (review === 'selected' && on.includes(c.topic)));
  for (const c of (review === 'off' ? [] : dueCards().filter(comesBack)).slice(0, Math.ceil(n * .3))) take(c.topic, c.level, 'again', findItem(c.topic, c.wid), c.box === 0 ? c.seed : newSeed(), c.id);
  // The path from Middle C is the point right now, so it gets a double turn in the rotation when on.
  const rotation = shuffle(on.flatMap(k => k === 'path' && on.length > 1 ? [k, k] : [k]));
  for (let i = 0; qs.length < n && i < n * 8; i++) {
    const k = rotation[i % rotation.length], L = levelNow(k);
    const cur = LEVELS[k][L - 1].items, earlier = LEVELS[k].slice(0, L - 1).flatMap(l => l.items);
    const review = earlier.length && Math.random() < .3;
    let pool = review ? earlier : cur;
    // A note comes up at most twice a round, so a level with few notes makes a short round rather than a repetitive one.
    // Other exercises make a fresh question each time, so they can repeat more to fill the round.
    const limit = it => it.note || it.twin ? 2 : Math.max(2, Math.ceil(n / (cur.length + earlier.length)));
    pool = pool.filter(it => (used.get(it.wid) || 0) < limit(it) && (seenThisRound(it) || newCount < MAX_NEW));
    if (!pool.length) continue;
    // new things first, then the shakiest
    const weigh = it => (!isSeen(it.wid) ? 6 : isKnown(it.wid) ? 1 : 4) / (1 + (used.get(it.wid) || 0));
    let r = Math.random() * pool.reduce((t, it) => t + weigh(it), 0), it = pool[0];
    for (const x of pool) { r -= weigh(x); if (r <= 0) { it = x; break; } }
    take(k, L, review ? 'easier' : 'current', it);
  }
  // Shuffle, but never the same thing twice in a row, and a new thing's card comes two slides before its question.
  const order = [];
  const rest = shuffle(qs);
  while (rest.length) {
    const i = rest.findIndex(q => !order.length || order[order.length - 1].wid !== q.wid);
    order.push(rest.splice(i < 0 ? 0 : i, 1)[0]);
  }
  const out = [];
  const introduced = new Set();
  order.forEach(q => {
    if (!isSeen(q.wid) && !introduced.has(q.wid)) {
      introduced.add(q.wid);
      const c = introFor(q.item);
      if (c) out.splice(Math.max(0, out.length - 1), 0, { mode: 'intro', topic: q.topic, level: q.level, done: true, wid: q.wid, item: q.item, intro: c });
    }
    out.push(q);
  });
  return { probs: [...slides, ...out], i: 0, results: [], cleared: 0, learned: [] };
}
function startSession(only) { audioReady(); sess = buildSession(only); screen = 'play'; render(); enterSlide(); }

/* Quick check: placement. Two notes from each early level, one try each. A level with no misses is marked known, up to the first miss. */
const CHECK_LEVELS = { path: [0, 1, 2, 3, 4, 5, 6, 7, 8] };
function buildCheck() {
  const probs = [];
  for (const [k, lvs] of Object.entries(CHECK_LEVELS)) for (const li of lvs) {
    rng = Math.random;
    for (const it of shuffle(LEVELS[k][li].items).slice(0, 2)) { const q = makeProblem(k, li + 1, newSeed(), 'check', it.wid); q.checkLevel = li; probs.push(q); }
  }
  return { probs, i: 0, results: [], cleared: 0, learned: [], check: true };
}
function finishCheck() {
  for (const k of Object.keys(CHECK_LEVELS)) {
    let lv = 0;
    for (const li of CHECK_LEVELS[k]) {
      const asked = sess.probs.filter(q => q.topic === k && q.checkLevel === li);
      if (!asked.every(q => q.result === true && !q.helped)) break;
      for (const it of LEVELS[k][li].items) { const w = state.words[it.wid] = state.words[it.wid] || { r: 0, m: 0 }; w.k = 1; }
      state.chapters[chapterKey(k, li + 1)] = 1;
      lv = li + 1;
    }
    state.levels[k] = Math.min(lv + 1, maxLevel(k));
  }
}
function startCheck() { audioReady(); sess = buildCheck(); screen = 'play'; render(); enterSlide(); }

/* ---------- answering ---------- */
function enterSlide() {
  hush();
  clearTimeout(onwardTimer);
  const p = sess.probs[sess.i];
  // listen only when the piano can answer; otherwise the microphone is off, so the app's own sounds play at full strength
  if (pianoAnswers(p)) listenHere(); else freeSpeaker();
  if (p.autoHear && p.hear && !p.done) setTimeout(() => playHear(p.hear, p.onBeat), 250);
  if (state.autoSpeak) say(slideWords(p));
}
function slideWords(p) {
  if (p.mode === 'chapter') return `${p.chapter.name}. ${p.chapter.lesson}`;
  if (p.mode === 'intro') return `${p.intro.title}. ${p.intro.words}`;
  return p.line || p.prompt;
}
function tell(p, text) { p.line = text; if (state.autoSpeak) say(text); }
function gotIt(p) {
  p.done = true;
  p.praise = p.tries === 0 ? pick(PRAISE) : 'There it is.';
  tell(p, `${p.praise} ${p.answerText ? p.answerText() : ''}`);
  record(p, p.tries === 0);
  if (hearing()) return;
  if (p.hear) playHear(p.hear, p.onBeat); else if (p.hearP) playP(p.hearP); else if (p.hearMidi) tone(p.hearMidi);
}
function missed(p, wrongLine) {
  p.tries++;
  p.lastWrong = wrongLine;
  const over = p.tries >= (p.kind === 'check' ? 1 : 2);
  if (over) {
    p.done = true; p.revealed = true;
    tell(p, `${wrongLine} ${p.answerText ? p.answerText() : ''}`);
    record(p, false);
    if (hearing()) return;
    if (p.hear) playHear(p.hear, p.onBeat); else if (p.hearP) setTimeout(() => playP(p.hearP), 350); else if (p.hearMidi) tone(p.hearMidi);
  } else if (state.autoSpeak) say(`${wrongLine} Try again.`);
}
function answer(idx) {
  const p = sess.probs[sess.i];
  if (p.mode === 'findC') return findCClef(idx);
  if (p.done || p.wrong.includes(idx) || !p.choices[idx]) return;
  const c = p.choices[idx];
  if (c.ok) { gotIt(p); render(); return; }
  p.wrong.push(idx);
  const ref = p.hearMidi ?? (p.hearP ? midiOf(p.hearP) : null);
  if (p.layout === 'letters' && ref != null && !hearing()) tone(nearestLetter(c.t, ref));
  missed(p, p.layout === 'letters' ? `Not ${c.t}.` : 'Not that one.');
  render(!p.done);
}
function tapKey(midi) {
  const p = sess?.probs[sess.i];
  if (p?.mode === 'row') return rowPress(midi);
  if (!hearing()) tone(midi);
  if (!p || p.done || p.mode !== 'key') return;
  const ok = p.okMidi ? p.okMidi(midi) : midi === p.targetMidi;
  if (ok) { p.chosen = hearing() && p.okMidi ? null : midi; gotIt(p); render(); return; }
  if (p.wrongKeys?.includes(midi)) return;
  (p.wrongKeys = p.wrongKeys || []).push(midi);
  let line = `That’s ${isBlack(midi) ? 'a black key: ' + keyName(midi) : keyName(midi)}.`;
  if (p.targetMidi && !isBlack(midi) && keyName(midi) === keyName(p.targetMidi)) line = `That is ${withA(keyName(midi))}, but too ${midi > p.targetMidi ? 'high' : 'low'}. This one is ${midi > p.targetMidi ? 'further left' : 'further right'}.`;
  missed(p, line);
  render(!p.done);
}
function checkPlaced() {
  const p = sess.probs[sess.i];
  if (p.done || p.sel == null) return;
  if (letterOf(p.sel) === p.letter && regionOf(p.clef, p.sel) === regionOf(p.clef, p.step)) { p.step = p.sel; p.p = pitchOf(p.sel); p.hearP = p.p; gotIt(p); render(); return; }
  missed(p, letterOf(p.sel) === p.letter ? `That is ${withA(p.letter)}, but ${regionOf(p.clef, p.step) === 'on' ? 'this one is on the staff' : `this one goes ${regionOf(p.clef, p.step)} the staff`}.` : `That’s ${letterOf(p.sel)}.`);
  render(!p.done);
}
// One press in a row of notes: a letter, or a piano key's number.
function rowPress(v, slip) {  // slip: the right letter, but the wrong octave, and what to say about it
  const p = sess.probs[sess.i];
  if (p.done || p.mode !== 'row') return;
  const n = p.notes[p.at], ok = slip ? false : p.rowKeys ? v === whiteMidi(n.step) : v === letterOf(n.step);
  if (p.rowKeys) tone(v);
  if (ok) {
    if (!p.rowKeys && !hearing()) tone(whiteMidi(n.step));
    n.state = n.tries ? 'late' : 'ok';
    p.lastWrong = null;
    noteDone(p, n, n.tries === 0);
    return render();
  }
  n.tries++;
  p.misses++;
  if (!p.rowKeys && !hearing() && n.tries < 2 && LETTERS.includes(v)) tone(nearestLetter(v, whiteMidi(n.step)));
  const named = p.rowKeys ? keyName(v) : v;
  if (n.tries >= 2) {
    if (!hearing()) tone(whiteMidi(n.step));
    n.state = 'shown';
    p.lastWrong = `${slip || `Not ${named}.`} That one is ${letterOf(n.step)}. ${walkWords(p.clef, n.step)}`;
    noteDone(p, n, false);
  } else p.lastWrong = `${slip || `Not ${named}.`} ${hintWords(p.clef, n.step)}`;
  if (state.autoSpeak) say(p.lastWrong);
  render(n.tries < 2);
}
function noteDone(p, n, first) {
  (p.commits = p.commits || []).push(h => saveNote(p, n, first && !h));
  p.at++;
  if (p.at >= p.notes.length) {
    p.done = true;
    const clean = p.misses === 0;
    p.praise = clean ? pick(PRAISE) : `${p.notes.filter(x => x.state === 'ok').length} of ${p.notes.length} right the first time.`;
    p.result = clean;
    sess.results.push(clean);
    p.commits.push(h => saveRow(p, clean && !h, p.misses <= 1 && !h));
    if (state.autoSpeak) say(p.praise);
  }
}
function saveNote(p, n, first) {
  const w = state.words[n.wid] = state.words[n.wid] || { r: 0, m: 0 };
  const before = isKnown(n.wid);
  // A note repeats in a pattern, but one row is only one piece of evidence: count a right answer once per row, and a miss once.
  p.counted = p.counted || {};
  const was = p.counted[n.wid];
  if (first && !was) w.r = Math.min(20, (w.r || 0) + 1);
  if (!first && was !== 'miss') { w.m = Math.min(20, (w.m || 0) + 1); w.k = 0; }
  p.counted[n.wid] = first && was !== 'miss' ? 'right' : 'miss';
  w.t = Date.now();
  if (!before && isKnown(n.wid) && !sess.learned.includes(n.wid)) sess.learned.push(n.wid);
  if (!first && was !== 'miss' && !(p.kind === 'again' && n.wid === p.wid)) addCard({ topic: p.topic, level: LEVELS[p.topic].findIndex(l => l.items.some(i => i.wid === n.wid)) + 1, wid: n.wid, seed: newSeed() });
}
function saveRow(p, clean, nearlyClean) {
  state.total++;
  state.done[p.topic] = (state.done[p.topic] || 0) + 1;
  // a row with one slip still counts toward moving up
  if (p.kind === 'current') state.rec[p.topic] = [...(state.rec[p.topic] || []), nearlyClean].slice(-10);
  if (p.kind === 'again') reviewCard(p.card, clean);
}
// Each note lights up as it sounds, so the row can be followed by eye.
function playRow(p) {
  playSeq(p.notes.map(n => ({ midi: whiteMidi(n.step), beats: 1 })), 100, i => {
    if (sess?.probs[sess.i] !== p) return;
    p.playAt = i;
    render();
  });
}
// Katie (2026-11-28): she sits with Tom and sometimes helps. A grown-up can tick "I Helped With This One" before or after
// the answer: Tom still sees his star and praise, but the progress (levels, known notes, review cards) counts it as a miss.
// So each answer's progress waits in p.commits and is saved only when he moves on to the next question (commitHelped).
function record(p, first) {
  sess.results.push(first);
  p.result = first;
  if (p.kind === 'check') { save(); return; }
  (p.commits = p.commits || []).push(h => saveRecord(p, first && !h));
}
function commitHelped(p) {
  if (!p || p.committed) return;
  p.committed = true;
  for (const f of p.commits || []) f(!!p.helped);
  save();
}
function saveRecord(p, first) {
  const w = state.words[p.wid] = state.words[p.wid] || { r: 0, m: 0 };
  state.total++;
  state.done[p.topic] = (state.done[p.topic] || 0) + 1;
  const before = isKnown(p.wid);
  if (first) w.r = Math.min(20, (w.r || 0) + 1); else { w.m = Math.min(20, (w.m || 0) + 1); w.k = 0; }
  w.t = Date.now();
  if (!before && isKnown(p.wid) && !sess.learned.includes(p.wid)) sess.learned.push(p.wid);
  if (p.kind === 'current') state.rec[p.topic] = [...(state.rec[p.topic] || []), first].slice(-10);
  if (p.kind === 'again') reviewCard(p.card, first);
  else if (!first) addCard(p);
}
// A missed note comes back tomorrow, then after 3, 7, 14 and 30 days while it keeps being right.
function addCard(p) {
  const due = startOfDay() + DAY * REVIEW_DAYS[0];
  const same = state.cards.find(c => c.topic === p.topic && c.wid === p.wid);
  if (same) { Object.assign(same, { box: 0, seed: p.seed, due, misses: same.misses + 1 }); return; }
  state.cards.push({ id: newSeed().toString(36), topic: p.topic, level: p.level, wid: p.wid, seed: p.seed, box: 0, due, misses: 1, added: Date.now() });
  if (state.cards.length > 80) state.cards.sort((a, b) => a.added - b.added).shift();
}
function reviewCard(id, first) {
  const c = state.cards.find(x => x.id === id);
  if (!c) return;
  if (!first) { Object.assign(c, { box: 0, due: startOfDay() + DAY, misses: c.misses + 1 }); return; }
  c.box++;
  if (c.box >= REVIEW_DAYS.length) { state.cards = state.cards.filter(x => x !== c); state.cleared = (state.cleared || 0) + 1; sess.cleared++; return; }
  c.due = startOfDay() + DAY * REVIEW_DAYS[c.box];
}
function next() {
  const cur = sess.probs[sess.i];
  commitHelped(cur);
  if (cur.mode === 'chapter') { state.chapters[chapterKey(cur.topic, cur.level)] = 1; save(); }
  if (cur.mode === 'intro') { state.words[cur.wid] = state.words[cur.wid] || { r: 0, m: 0 }; save(); }
  if (sess.i < sess.probs.length - 1) { sess.i++; render(); enterSlide(); window.scrollTo?.({ top: 0 }); return; }
  hush();
  stopMic();
  if (sess.check) { finishCheck(); lastChanges = []; save(); screen = 'done'; render(); return; }
  const used = [...new Set(sess.probs.filter(p => p.mode !== 'chapter' && p.mode !== 'intro').map(p => p.topic))];
  lastChanges = adjustLevels(used);
  const asked = sess.results.length;
  state.sessions.unshift({ d: new Date().toISOString(), score: sess.results.filter(Boolean).length, n: asked, skills: used, learned: sess.learned.length });
  state.sessions = state.sessions.slice(0, 40);
  save();
  screen = 'done'; render();
  if (roundHadBeastly()) setTimeout(playVictory, 600);  // Beastly Rhythms: Note Beast's victory tune
}
// Up: 5 in a row or 7 of the last 8 on the first try, or every note in the set known. Down: 4 misses in the last 6.
// Finishing the top level masters the topic and turns on the next one.
function adjustLevels(used) {
  const changes = [];
  for (const k of used) {
    const r = state.rec[k] || [], max = maxLevel(k), L = state.levels[k];
    const last8 = r.slice(-8), last6 = r.slice(-6), last5 = r.slice(-5);
    const setKnown = r.length >= 3 && LEVELS[k][L - 1].items.every(i => isKnown(i.wid));
    const up = setKnown || (last8.length >= 8 && last8.filter(Boolean).length >= 7) || (last5.length === 5 && last5.every(Boolean));
    if (up && L < max) { state.levels[k]++; state.rec[k] = []; changes.push([k, 'up']); }
    else if (up && !state.mastered[k]) {
      state.mastered[k] = Date.now(); changes.push([k, 'mastered']);
      const nk = UNLOCK_ORDER.find(x => !state.on[x] && !state.mastered[x]);
      if (nk) { state.on[nk] = true; changes.push([nk, 'unlocked']); }
    } else if (last6.length >= 6 && last6.filter(Boolean).length <= 2 && L > 1) { state.levels[k]--; state.rec[k] = []; changes.push([k, 'down']); }
  }
  for (const [k, dir] of changes) state.log.unshift({ d: new Date().toISOString(), k, dir, to: state.levels[k] });
  state.log = state.log.slice(0, 30);
  return changes;
}

/* ---------- songs ---------- */
function parseSong(s) {
  // a token is pitch:duration, or r:duration for a rest; flat holds only the notes to play, in order
  const bars = s.notes.split('|').map(b => b.trim().split(/\s+/).map(tok => { const [p, d] = tok.split(':'); return p === 'r' ? { r: d } : { p, d }; }));
  return { bars, flat: bars.flat().filter(x => x.p) };
}
function openSong(id) {
  audioReady();
  const s0 = SONGS.find(x => x.id === id);
  // a song written as a full score (key signature, two voices, chords): see score.js
  if (s0.score) {
    const score = parseScore(s0), steps = score.all.filter(e => !e.rest).flatMap(e => e.pitches.map(stepOf));
    const lo = Math.min(...steps), hi = Math.max(...steps);
    if (listenMode()) startMic();
    song = { s: s0, score, flat: score.moments, i: 0, hit: [], misses: 0, letters: false, from: lo - 1, whites: Math.max(8, hi - lo + 3), flash: null, playing: -1 };
    screen = 'song'; render();
    return;
  }
  const s = s0, { bars, flat } = parseSong(s);
  const steps = flat.map(x => stepOf(x.p));
  const lo = Math.min(...steps), hi = Math.max(...steps);
  if (listenMode()) startMic();
  song = { s, bars, flat, i: 0, misses: 0, letters: false, from: lo - 1, whites: Math.max(8, hi - lo + 3), flash: null, playing: -1 };
  screen = 'song'; render();
}
// At the real piano a song needs the exact key too (Katie, 2026-12-31). The right letter in the wrong octave gets a hint: the first is
// free, the second is a miss, and the third goes on, so a mistaken microphone can't stop the song. True means "wait here".
function songOctave(midi, wants) {
  if (!hearing() || wants.includes(midi)) return false;
  const want = wants.find(w => octaveOff(midi, w));
  if (want == null) return false;
  if (song.slipI !== song.i) { song.slipI = song.i; song.slips = 0; }
  if (++song.slips === 2) { song.misses++; song.missHere = (song.missHere || 0) + 1; }
  if (song.slips > 2) return false;
  song.flash = octaveWords(midi, want);
  render(true);
  return true;
}
function songTap(midi) {
  if (song?.score) return scoreTap(midi);
  if (!hearing()) tone(midi);
  if (!song || song.playing >= 0 || song.i >= song.flat.length) return;
  const want = midiOf(song.flat[song.i].p);
  if (songOctave(midi, [want])) return;
  // on screen, the right letter in any octave counts (Katie: any G will do); a wrong key waits, and after two tries the key lights up
  if (midi % 12 === want % 12) { songNoteStat(want, !song.missHere); song.flash = null; song.missHere = 0; song.i++; if (song.i >= song.flat.length) finishSong(); }
  else { song.misses++; song.missHere = (song.missHere || 0) + 1; song.flash = null; }
  render(midi % 12 !== want % 12);
}
// Songs feed each note's record (Katie, 2026-11-28): a note found first time counts as right, one he had to hunt for as a miss,
// so the Daily Mix and Speed Notes bring up the notes that trip him up in songs. White keys only; treble from Middle C up.
function songNoteStat(midi, first) {
  if (isBlack(midi)) return;
  const p = LETTERS[SEMIS.indexOf(midi % 12)] + (Math.floor(midi / 12) - 1);
  noteStat(midi >= MIDDLE_C ? 't' : 'b', p, first, 0);
}
function finishSong() {
  const r = state.songs[song.s.id] = state.songs[song.s.id] || { plays: 0, best: null };
  r.plays++;
  r.best = r.best == null ? song.misses : Math.min(r.best, song.misses);
  save();
}
function hearSong() {
  if (song.score) return scoreHear();
  if (song.playing >= 0) { hush(); song.playing = -1; listenHere(); render(); return; }
  freeSpeaker();  // the microphone rests while the app plays, then listens again
  // rests sound as silence; the cursor follows the notes only
  const all = song.bars.flat(), list = all.map(x => ({ midi: x.p ? midiOf(x.p) : null, beats: BEATS[x.d || x.r] }));
  const noteAt = []; let n = 0; all.forEach(x => noteAt.push(x.p ? n++ : -2));
  song.playing = 0;
  render();
  playSeq(list, 90, i => { if (screen !== 'song') return; if (i >= 0 && noteAt[i] < 0) return; song.playing = i < 0 ? -1 : noteAt[i]; if (i < 0) listenHere(); render(); }, { perBar: song.s.time[0] });
}

/* ---------- rendering ---------- */
const app = document.getElementById('app');
const speakerIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/><path d="M19.5 5.5a9 9 0 0 1 0 13"/></svg>';
// Gold stars for right answers and songs (the theme's --yellow is black, so they use their own gold).
const starSvg = on => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.8l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" fill="${on ? '#f3c94a' : 'none'}" stroke="${on ? '#b8902a' : 'var(--chalk-dim)'}" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
function fmtDate(iso) { try { return new Date(iso).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }); } catch (e) { return ''; } }
function levelBar(k) {
  const max = maxLevel(k), L = levelNow(k), r = state.rec[k] || [];
  let streak = 0;
  for (let i = r.length - 1; i >= 0 && r[i]; i--) streak++;
  const pct = Math.min(.95, Math.max(streak / 5, r.slice(-8).filter(Boolean).length / 7));
  const segs = Array.from({ length: max }, (_, i) => `<span class="seg-bar"><i style="width:${Math.round((state.mastered[k] || i < L - 1 ? 1 : i === L - 1 ? pct : 0) * 100)}%"></i></span>`).join('');
  return `<span class="lvlbar ${state.mastered[k] ? 'done' : ''}" role="img" aria-label="Level ${L} of ${max}">${segs}</span>`;
}
// Every note the app teaches, low to high on each staff. Learned ones glow.
function hunterMap() {
  const known = knownNotes();
  const row = (c, lo, hi) => {  // always written low to high
    const items = [];
    for (let s = stepOf(lo); s <= stepOf(hi); s++) items.push({ p: pitchOf(s), noStem: true, cls: known.has(`${c}:${pitchOf(s)}`) ? 'caught' : 'wild' });
    return staffSvg({ clef: c, S: 9, width: 520, items, cl: 'map' });
  };
  return `<div class="hunter-map">${row('t', 'F3', 'E6')}${row('b', 'A1', 'G4')}</div>`;
}
function renderHome() {
  const caught = knownNotes().size, total = ORDER.flatMap(k => allItems(k)).filter(i => i.note && !i.keyOnly).length;
  const today = new Date().toDateString();
  const todayCount = state.sessions.filter(s => new Date(s.d).toDateString() === today).reduce((t, s) => t + s.n, 0);
  const chip = k => `<div class="chip-wrap"><button class="chip ${TOPIC[k].star ? 'star-chip' : ''}" data-act="chip" data-k="${k}" aria-pressed="${!!state.on[k]}"><strong>${esc(TOPIC[k].name)}</strong><small>${waitingFor(k) ? `Starts after ${esc(TOPIC[waitingFor(k)].name)}` : `${esc(TOPIC[k].note)} · level ${levelNow(k)}`}</small>${levelBar(k)}</button><button class="chip-go" data-act="play-only" data-k="${k}" aria-label="Play only ${esc(TOPIC[k].name)} now" title="Play only this now"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 4 L16 10 L6 16 Z"/></svg></button></div>`;
  return `
  <header class="top"><div class="home-id"><div class="home-face">${beastSvg('happy')}</div><div class="app-name"><h1>Note Beast</h1><p class="hello">${esc(greet('Hello'))} <button class="link switch-player" data-act="who">${family.order.length > 1 ? 'Switch player' : 'Add a player'}</button></p></div></div><button class="link" data-act="parent">For grown-ups</button></header>
  ${dailyButtonHtml()}
  <section>
    <div class="goal-head"><h2>Notes learned</h2><span class="count">${caught} of ${total}</span></div>
    ${hunterMap()}
  </section>
  <section>
    <h2>What are we practicing?</h2>
    <div class="chips">${ORDER.map(chip).join('')}</div>
  </section>
  <div class="row-btns"><button class="start" data-act="start">Start <small>${state.perSession} questions</small></button><button class="ghost" data-act="map">Note map and flashcards</button></div>
  <section class="challenge-card">
    <div><h2>Find It on the Piano</h2><p class="note">For the real piano: Note Beast shows a note and listens while you play it.</p></div>
    <button class="start" data-act="atpiano">Play</button>
  </section>
  <section class="challenge-card">
    <div><h2>The Labors of Note Beast</h2><p class="note">${state.walkMode === 'song' ? 'Name the notes of a familiar song' : state.walkMode === 'mine' ? `Name ${state.walkCount || 50} of the notes you know` : `Name ${state.walkCount || 50} notes ${state.walkMode === 'jump' ? 'jumping around' : state.walkLeaps ? 'stepping and leaping up and down' : 'stepping up and down'}, ${(state.walkLo || 'C2') === 'C2' && (state.walkHi || 'C6') === 'C6' ? 'from the C above the treble staff to the C below the bass staff' : `between ${state.walkLo} and ${state.walkHi}`}`}, while Note Beast goes on a journey: rowing to Athens, climbing Parnassus or Olympus, escaping the Cyclops, flying on Pegasus, diving to Poseidon or going down to the Underworld.${state.walks?.plays && (state.walks.bestBy?.[state.walkCount || 50] ?? (+(state.walkCount || 50) === 50 ? state.walks.best : null)) != null ? ` Best: ${state.walks.bestBy?.[state.walkCount || 50] ?? state.walks.best} of ${state.walkCount || 50} on the first try.` : ''}</p></div>
    <button class="start" data-act="walk">Go</button>
  </section>
  <section class="challenge-card">
    <div><h2>Speed Notes</h2><p class="note">Name 20 notes against the clock and beat your best time.${speedRunsNow().length ? ` Best: ${secs(Math.min(...speedRunsNow().map(r => r.ms)))}.` : ''}</p></div>
    <button class="start" data-act="speed">Go</button>
  </section>
  ${ivHomeCards()}
  <section class="challenge-card">
    <div><h2>Note Stories</h2><p class="note">Learn the sayings that help you remember the notes: Every Good Boy Does Fine, FACE, and more.</p></div>
    <button class="start" data-act="stories">Open</button>
  </section>
  <section class="challenge-card">
    <div><h2>Note Beast Challenge</h2><p class="note">${state.challengeUntimed ? 'Note Beast walks in with a note on his sign and waits. Play it to catch him!' : 'Note Beast runs past with a note on his sign. Play it before he runs off!'} Catch ${challengeGoal()} to win. Level ${challengeLevel()}${state.challenge?.wins ? `, after ${state.challenge.wins} win${state.challenge.wins > 1 ? 's' : ''}` : ''}.</p></div>
    <button class="start" data-act="challenge">Play</button>
  </section>
  <section>
    <h2>Songs to play</h2>
    <div class="songs">${SONGS.map(s => { const r = state.songs[s.id]; return `<button class="song-btn" data-act="song" data-id="${s.id}">${r ? starSvg(r.best === 0) : starSvg(false)}<span><strong>${esc(s.name)}</strong></span></button>`; }).join('')}</div>
  </section>
  <p class="meta">${todayCount ? `${todayCount} questions so far today. ` : ''}${state.total} answered since the start.</p>`;
}
// The Note Map: every note the app teaches, named, on both staves. Tap a note to hear it.
// On the Note Map, a tapped note and its letter light up while it sounds.
let lit = null;
function lightUp(note) {
  if (lit) { clearTimeout(lit.timer); lit.els.forEach(e => e.classList.remove('sounding')); }
  const label = note.closest('svg').querySelector(`.map-l[data-p="${note.dataset.play}"]`);
  const els = [note, label].filter(Boolean);
  els.forEach(e => e.classList.add('sounding'));
  lit = { els, timer: setTimeout(() => { els.forEach(e => e.classList.remove('sounding')); lit = null; }, 1200) };
}
function renderMap() {
  const row = (c, lo, hi) => {
    const items = [];
    for (let s = stepOf(lo); s <= stepOf(hi); s++) items.push({ p: pitchOf(s), d: 'w', cls: pitchOf(s) === 'C4' ? 'now' : '' });
    const low = Math.min(...items.map(i => stepOf(i.p)));
    return staffSvg({ clef: c, S: 20, width: 880, even: true, items, cl: 'map-staff',
      extra: ({ x, Y, S }) => items.map((it, i) => `<text class="map-l ${it.p === 'C4' ? 'mid' : ''}" data-p="${it.p}" x="${x[i]}" y="${Y(low) + S * 2.1}" text-anchor="middle" font-size="${S * 1.05}">${letterOf(stepOf(it.p))}</text>`).join('') });
  };
  // the Note Flashcards live here too (Katie, 2026-11-28: one place for meeting the notes)
  const done = new Set(flashDone());
  const cards = `<section class="map-flash"><h2>Note flashcards</h2><p class="note">Pick a note: meet it, find every one on the piano, then a quick game.</p><div class="flash-letters">${FLASH_ORDER.map(L => `<button class="flash-pick ${done.has(L) ? 'done' : ''}" data-act="flash" data-l="${L}"><span class="fl">${L}</span><small>${done.has(L) ? '✓ done' : ''}</small></button>`).join('')}</div></section>`;
  return `<header class="top"><h1>Note map and flashcards</h1><button class="ghost" data-act="home">Back</button></header>${cards}
  <p class="note">The notes on each staff, named. The blue note is Middle C. Tap any note to hear it.</p>
  <section><h2>Treble clef</h2><div class="map-scroll">${row('t', 'C4', 'G5')}</div></section>
  <section><h2>Bass clef</h2><div class="map-scroll">${row('b', 'F2', 'C4')}</div></section>
  ${state.cClefs ? `<section><h2>Alto clef</h2><p class="note">The middle of the clef points at Middle C, on the middle line. ${esc(CLEF_WHO.a)}</p><div class="map-scroll">${row('a', 'E3', 'A4')}</div></section>
  <section><h2>Tenor clef</h2><p class="note">The middle of the clef points at Middle C, on the 4th line. ${esc(CLEF_WHO.n)}</p><div class="map-scroll">${row('n', 'C3', 'F4')}</div></section>` : ''}
  <details class="more-notes"><summary>More notes: the ledger lines</summary>
    <section><h2>High treble notes</h2><div class="map-scroll">${row('t', 'A5', 'E6')}</div></section>
    <section><h2>Low treble notes</h2><div class="map-scroll">${row('t', 'F3', 'B3')}</div></section>
    <section><h2>High bass notes</h2><div class="map-scroll">${row('b', 'D4', 'G4')}</div></section>
    <section><h2>Low bass notes</h2><div class="map-scroll">${row('b', 'A1', 'E2')}</div></section>
  </details>
  <section><h2>The two staves together</h2><div class="staff-wrap">${grandSvg({ S: 14, width: 420, t: [{ p: 'C4', d: 'w', cls: 'now' }, { p: 'G4', d: 'w' }], b: [{ p: 'F3', d: 'w' }, { p: 'C4', d: 'w', cls: 'now' }] })}</div>
  <p class="note">Treble G sits on the line the treble clef curls around. Bass F sits on the line between the bass clef’s dots. Middle C can be written just below the treble staff or just above the bass staff: the same key either way.</p></section>`;
}
// Who's playing: one big button per player, and a way to add another.
let addingPlayer = false;
function renderWho() {
  const levelOf = kid => { const done = ORDER.filter(k => kid.mastered?.[k]).length; return done ? `${done} finished` : 'Just starting'; };
  return `<header class="top"><h1>Who’s playing?</h1><button class="ghost" data-act="home">Back</button></header>
  <div class="players">${family.order.map(id => { const kid = family.kids[id]; return `<button class="player ${id === playerId ? 'current' : ''}" data-act="pick-player" data-id="${id}"><strong>${esc(kid.childName || 'Player')}</strong><small>${id === playerId ? 'Playing now · ' : ''}${levelOf(kid)}</small></button>`; }).join('')}</div>
  ${addingPlayer ? `<form class="name-form" id="new-player"><label for="new-player-name">New player’s name</label><div class="row-btns"><input id="new-player-name" class="pick" maxlength="24" autocomplete="off" autofocus><button class="start" type="submit">Add</button><button class="link" type="button" data-act="who-cancel">Cancel</button></div></form>` : '<button class="ghost" data-act="add-player">+ Add a player</button>'}
  <p class="note">Each player has their own progress, levels and settings on this device. With sync turned on, every player’s progress is shared between devices.</p>`;
}
function promptRow(text) {
  return `<div class="prompt-row"><span class="prompt">${esc(text)}</span>${canSpeak ? `<button class="say" data-act="say" aria-label="Read it aloud">${speakerIcon}</button>` : ''}</div>`;
}
// The staff for a note problem. Misses bring in the walk from the nearest landmark: first as a hint, then all the way.
function noteStaff(p, S = 16) {
  const walk = (p.tries > 0 || p.revealed) && !(p.done && !p.revealed) ? walkTo(p.clef, stepOf(p.p)) : null;
  const items = [{ p: p.p, d: 'q', acc: p.acc || undefined, cls: p.done ? (p.revealed ? 'try' : 'ok') : '' }];
  return staffSvg({ clef: p.clef, S, width: S * 17, lo: p.lo, hi: p.hi, items, noteX: S * 13.5, walk: walk && walk.steps.length > 1 ? { steps: walk.steps, hide: !p.done } : null });
}
function placeStaff(p) {
  const S = 20, width = 340, x = 240;
  const items = p.done ? [{ p: p.p, noStem: true, cls: p.revealed ? 'try' : 'ok' }] : [];
  const yT = (Math.max(topOf(p.clef) + (p.clef === 't' ? 3 : 0), p.hi, p.lo) - topOf(p.clef)) / 2 * S + S * 2.2;
  const placed = !p.done && p.sel != null ? placedNote(p.clef, p.sel, x, S, yT) : '';
  const walk = p.revealed ? walkTo(p.clef, p.step) : null;
  return staffSvg({ clef: p.clef, S, width, lo: p.lo, hi: p.hi, items, noteX: x, live: !p.done, placed, walk: walk && walk.steps.length > 1 ? { steps: walk.steps, hide: false } : null, cl: 'tall' });
}
function rowStaff(p) {
  const size = p.notes.length, S = 24, width = size === 8 ? 620 : 520;
  const cls = (n, i) => p.playAt === i ? 'now' : n.state === 'ok' ? 'ok' : n.state === 'late' ? 'late' : n.state === 'shown' ? 'try' : i === p.at && !p.done ? 'now' : '';
  const low = Math.min(CLEF[p.clef].bottom, ...p.notes.map(n => n.step));
  const extra = ({ x, Y }) => {
    const labels = p.notes.map((n, i) => n.state ? `<text class="row-l ${cls(n, i)}" x="${x[i]}" y="${Y(low) + S * 2}" font-size="${S * .95}">${letterOf(n.step)}</text>` : '');
    const arrow = p.done ? '' : `<path class="row-arrow" d="M${x[p.at]} ${Y(low) + S * .95}l${-S * .4} ${S * .6}h${S * .8}z"/>`;
    return labels.join('') + arrow;
  };
  return staffSvg({ clef: p.clef, S, width, even: true, items: [...p.notes.map((n, i) => ({ p: n.p, d: 'q', cls: cls(n, i) })), { bar: 1 }], extra, cl: 'row', label: `${size} notes on the ${CLEF[p.clef].name} staff` });
}
function rowButtons(p) {
  if (p.done) return '';
  if (hearing()) return listenPanel('Listening. Play each note on your piano.');
  if (p.rowKeys) {
    return `<div class="key-wrap live">${pianoSvg({ from: p.from, whites: p.whites, letters: 'c' })}${pianoHint(p)}</div>`;
  }
  return `${micProblem()}<div class="choices letters">${'ABCDEFG'.split('').map(l => `<button class="choice" data-act="row-letter" data-l="${l}">${l}</button>`).join('')}</div>`;
}
function pianoFor(p) {
  const marks = {};
  if (p.litMidi != null) marks[p.litMidi] = 'hl';
  for (const m of p.wrongKeys || []) marks[m] = 'no';
  if (p.done) {
    if (p.chosen != null) marks[p.chosen] = 'ok';
    else if (p.targetMidi) marks[p.targetMidi] = 'ok';
    else if (p.okMidi) for (let i = 0; i < p.whites; i++) { const m = whiteMidi(p.from + i); for (const x of [m, m + 1]) if (p.okMidi(x) && (x === m || isBlack(x))) marks[x] = 'ok'; }
  }
  return `<div class="key-wrap ${p.done ? '' : 'live'}">${pianoSvg({ from: p.from, whites: p.whites, marks, ...(p.pianoOpts || {}) })}${pianoHint(p)}</div>`;
}
// When Middle C is off this stretch of keys, say which way it is.
function pianoHint(p) {
  if (p.pianoOpts?.star === false || !p.clef) return '';
  const g = wholeGroups(p.from, p.whites), lo = whiteMidi(g.from), hi = whiteMidi(g.from + g.whites - 1);
  if (MIDDLE_C < lo) return '<p class="note center">← Middle C is off to the left</p>';
  if (MIDDLE_C > hi) return '<p class="note center">Middle C is off to the right →</p>';
  return '';
}
function choicesHtml(p) {
  const okIdx = p.choices.findIndex(c => c.ok);
  const cls = p.layout === 'letters' ? 'letters' : p.layout === 'vis' ? 'vis' : p.layout === 'nums' ? 'nums' : 'words';
  return `<div class="choices ${cls}">${p.choices.map((c, j) => {
    const st = p.wrong.includes(j) ? 'no' : (p.done && j === okIdx ? 'ok' : '');
    return `<button class="choice ${st}" data-act="pick" data-i="${j}" ${p.done || p.wrong.includes(j) ? 'disabled' : ''} aria-label="${esc(c.label || c.t || `Choice ${j + 1}`)}">${c.vis || esc(c.t)}</button>`;
  }).join('')}</div>`;
}
function feedbackHtml(p) {
  if (p.slip && !p.revealed && !p.done) return `<span class="how try-line">${esc(p.slip)}</span>`;
  if (p.done && !p.revealed) return `<span class="big good">${esc(p.praise)}</span>${p.answerText ? `<span class="how">${esc(p.answerText())}</span>` : ''}`;
  const goOn = hearing() && pianoAnswers(p) && (p.okMidi || p.targetMidi || p.p || p.hearP) ? '<span class="how"><strong>Play it on your piano to go on.</strong></span>' : '';
  if (p.revealed) return `<span class="big try">${esc(p.slip || p.lastWrong || 'Here it is.')}</span><span class="how">${esc(p.answerText ? p.answerText() : '')}</span>${p.clef && p.step != null && p.mode !== 'key' && !p.item.twin ? `<span class="how">${esc(walkWords(p.clef, stepOf(p.p)))}</span>` : ''}${goOn}`;
  if (p.tries) return `<span class="big try">${esc(p.lastWrong)}</span><span class="how">${p.clef && p.item.note ? esc(hintWords(p.clef, stepOf(p.p))) : 'Try again.'}</span>`;
  return '';
}
function basicShow(kind) {
  const E4 = stepOf('E4');
  if (kind === 'staff') {
    // the staff with its lines and spaces named in two columns beside it, clear of the lines
    const S = 18, part = staffSvg({ clef: 't', S, width: 230, noClef: true, lo: E4, hi: stepOf('F5'), items: [{ p: 'G4', d: 'w' }, { p: 'C5', d: 'w' }], even: true, parts: true });
    const Y = st => part.yTop + (topOf('t') - st) * S / 2;
    const names = [1, 2, 3, 4, 5].map(k => `<text class="map-l" x="246" y="${Y(E4 + (k - 1) * 2) + S * .3}" font-size="${S * .72}">${ORDINAL[k]} line</text>`).join('')
      + [1, 2, 3, 4].map(k => `<text class="map-l space" x="330" y="${Y(E4 + k * 2 - 1) + S * .3}" font-size="${S * .72}">${ORDINAL[k]} space</text>`).join('');
    return `<svg class="staff" viewBox="0 0 420 ${part.h}" role="img" aria-label="A staff with its five lines and four spaces numbered from the bottom">${part.inner}${names}</svg>`;
  }
  if (kind === 'highlow') return staffSvg({ clef: 't', S: 18, width: 340, noClef: true, even: true, lo: stepOf('C4'), hi: stepOf('A5'), items: [{ p: 'E4', d: 'w' }, { p: 'G5', d: 'w' }],
    extra: ({ x, Y, S }) => `<text class="walk final" x="${x[0]}" y="${Y(stepOf('E4')) + S * 2.1}" text-anchor="middle" font-size="${S}">low</text><text class="walk final" x="${x[1]}" y="${Y(stepOf('G5')) - S * 1.1}" text-anchor="middle" font-size="${S}">high</text>` });
  if (kind === 'alphabet') return pianoSvg({ from: stepOf('A3'), whites: 10, letters: 'all', star: false });
  if (kind === 'landmarks') return `<div class="pair">${chapterLabelled('t', ['G4'])}${chapterLabelled('b', ['F3'])}</div>`;
  if (kind === 'grandmarks') return grandSvg({ S: 15, width: 400, t: [{ p: 'C4', d: 'w' }, { p: 'G4', d: 'w' }], b: [{ p: 'F3', d: 'w' }, { p: 'C4', d: 'w' }] });
  if (kind === 'treble') return chapterLabelled('t', ['G4']);
  if (kind === 'bass') return chapterLabelled('b', ['F3']);
  if (kind === 'clefs') return `<div class="pair">${staffSvg({ clef: 't', S: 14, width: 170 })}${staffSvg({ clef: 'b', S: 14, width: 170 })}</div>`;
  return grandSvg({ S: 14, width: 360, t: [{ p: 'C4', d: 'w' }], b: [{ p: 'C4', d: 'w' }] });
}
const chapterLabelled = (clef, ps) => staffSvg({ clef, S: 16, width: 300, items: ps.map(x => ({ p: x, d: 'w' })), noteX: 210, extra: ({ x, Y, S }) => ps.map((pp, i) => `<text class="walk final" x="${x[i] + S * 1.6}" y="${Y(stepOf(pp)) + S * .4}" font-size="${S * 1.15}">${letterOf(stepOf(pp))}</text>`).join('') });
function chapterShow(c) {
  const s = c.show || {};
  const labelled = (clef, ps) => staffSvg({ clef, S: 13, width: 340, items: ps.map(x => ({ p: x, d: 'w', acc: parseP(x).acc || undefined })), extra: ({ x, Y, S }) => ps.map((pp, i) => `<text class="walk final" x="${x[i]}" y="${stepOf(pp) >= CLEF[clef].bottom + 4 ? Y(stepOf(pp)) - S * 1.1 - (ledgersFor(clef, stepOf(pp)) ? 0 : 0) : Y(stepOf(pp)) + S * 1.9}" text-anchor="middle" font-size="${S * 1.15}">${prettySym(pp)}</text>`).join('') });
  if (s.basic) return basicShow(s.basic);
  if (s.beastly) return beastlyShow(s.beastly);
  if (s.pair) {
    const pairLo = Math.min(stepOf(s.pair[0]), CLEF.t.bottom) - 1, pairHi = Math.max(stepOf(s.pair[1]), topOf('b')) + 1;
    return `<div class="pair">${staffSvg({ clef: 't', S: 12, width: 170, lo: pairLo, items: [{ p: s.pair[0], d: 'w' }] })}${staffSvg({ clef: 'b', S: 12, width: 170, hi: pairHi, items: [{ p: s.pair[1], d: 'w' }] })}</div>`;
  }
  if (s.clef) return labelled(s.clef, s.p);
  if (s.sig) return sigStaff(s.sig);
  if (s.tied) return tiedNotes(s.rhythm[0], s.rhythm[1]);
  if (s.rhythm) return smallRhythm(s.rhythm, { width: 320, S: 14 });
  if (s.bar) return smallRhythm([...s.bar, '|'], { width: 340, S: 13, time: s.time, barArrows: s.arrows });
  if (s.accs) return `<div class="pair">${['G#4', 'Bb4'].map(x => staffSvg({ clef: 't', S: 12, width: 170, items: [{ p: x, acc: parseP(x).acc }] })).join('')}</div>`;
  if (s.marks) return `<div class="mark-row">${s.marks.map(m => `<div class="mark-cell">${markSvg(m)}<small>${esc(MARKS[m].word)}</small></div>`).join('')}</div>`;
  if (s.demo) return pianoSvg({ ...s.demo, from: stepOf(s.demo.from), letters: s.demo.letters === 'lit' ? 'c' : s.demo.letters });
  if (s.keys) {
    const from = stepOf('C4'), hl = s.keys === 'CDE' ? ['C', 'D', 'E'] : s.keys === 'FGAB' ? ['F', 'G', 'A', 'B'] : [];
    const marks = {};
    for (let i = 0; i < 8; i++) if (hl.includes(letterOf(from + i))) marks[whiteMidi(from + i)] = 'ok';
    if (s.keys === 'mid') return pianoSvg({ from: stepOf('C3'), whites: 15, marks: { 60: 'ok' }, noLabels: true, star: true });
    if (s.keys === 'sharp') return pianoSvg({ from, whites: 8, letters: 'all', star: false, marks: { 61: 'hl', 66: 'hl' } });
    if (s.keys === 'flat') return pianoSvg({ from, whites: 8, letters: 'all', star: false, marks: { 63: 'hl', 70: 'hl' } });
    return pianoSvg({ from, whites: 8, letters: hl.length ? 'all' : false, star: false, marks: hl.length ? marks : { 61: 'hl', 63: 'hl', 66: 'hl2', 68: 'hl2', 70: 'hl2' } });
  }
  return '';
}
function renderPlay() {
  const p = sess.probs[sess.i], total = sess.probs.length, last = sess.i === total - 1;
  const ticks = sess.probs.map((q, j) => `<span class="${q.mode === 'chapter' || q.mode === 'intro' ? (j <= sess.i ? 'intro' : 'intro-later') : q.result === true ? 'done' : q.result === false ? 'miss' : j === sess.i ? 'now' : ''}"></span>`).join('');
  const topName = TOPIC[p.topic]?.name || '';
  const tag = { again: ' · Back again', easier: ' · Review', check: ' · Quick check' }[p.kind] || '';
  const helpedBox = p.mode === 'chapter' || p.mode === 'intro' ? '' : `<button class="helped-box ${p.helped ? 'on' : ''}" data-act="helped" aria-pressed="${p.helped ? 'true' : 'false'}"><span class="hb-box">${p.helped ? '✓' : ''}</span>I Helped With This One</button>`;
  const head = `${helpedBox}<div class="play-top"><div class="ticks" aria-label="${sess.i + 1} of ${total}">${ticks}</div><span class="skill-label">${esc(topName)}${p.level ? ` · level ${p.level}` : ''}${tag}</span></div>`;
  const foot = `<button class="link" data-act="home" style="align-self:flex-start">Stop and go home</button>`;
  if (p.mode === 'chapter') {
    const c = p.chapter;
    return `${head}<div class="chapter"><span class="tag">New</span><h1>${esc(c.name)}</h1><div class="chapter-vis">${chapterShow(c)}</div><p class="lesson">${esc(c.lesson)}</p></div>
    <div class="next-row"><button class="ghost" data-act="say">${speakerIcon.replace('<svg', '<svg class="ic"')} Read it</button><button class="start" data-act="next" id="next">Start</button></div>${foot}`;
  }
  if (p.mode === 'intro') {
    const c = p.intro, it = p.item;
    const vis = c.kind === 'note' ? staffSvg({ clef: it.clef, S: 24, width: 408, items: [{ p: it.p, d: 'q' }], noteX: 324, walk: walkTo(it.clef, stepOf(it.p)).steps.length > 1 ? { steps: walkTo(it.clef, stepOf(it.p)).steps, hide: false } : null }) : c.vis;
    return `${head}<div class="problem"><span class="tag">New</span><button class="vis-btn" data-act="hear-intro" aria-label="Hear it">${vis}</button><div class="word">${esc(c.title)}</div><p class="how center">${esc(c.words)}</p></div>
    <div class="next-row"><button class="ghost" data-act="hear-intro">♪ Hear it</button><button class="ghost" data-act="say">${speakerIcon.replace('<svg', '<svg class="ic"')} Read it</button><button class="start" data-act="next" id="next">Got it</button></div>${foot}`;
  }
  let body = '', controls = '';
  const isNoteStaff = p.item.note && (p.mode === 'choice' || p.mode === 'key');
  if (p.mode === 'findC') {
    const clefDone = p.step === 'note';
    // the question sits under the staff, apart from the Note Beast's words lower down
    return `${head}<div class="problem" id="problem"><div class="staff-wrap findc-wrap">${findCStaff(p)}</div>${promptRow(p.prompt)}</div>
    ${clefDone ? '' : choicesHtml(p).replace('class="choices words"', 'class="choices nums"')}
    <div class="feedback">${clefDone && p.clefLine ? `<span class="how">${esc(p.clefLine)}</span>` : ''}${p.done ? `<span class="big ${p.revealed ? 'try' : 'good'}">${esc(p.revealed ? 'Middle C is the green note.' : p.praise)}</span><span class="how">${esc(p.answerText())}</span>` : p.lastWrong ? `<span class="how try-line">${esc(p.lastWrong)}</span>` : clefDone ? '<span class="how">Every notehead plays its sound when you touch it.</span>' : ''}</div>
    ${p.done ? `<div class="next-row"><button class="start" data-act="next" id="next">${last ? 'My stars' : 'Next'}</button></div>` : ''}${foot}`;
  }
  if (p.mode === 'row') {
    return `${head}<div class="problem" id="problem">${promptRow(p.prompt)}<div class="staff-wrap row-wrap">${rowStaff(p)}</div></div>${rowButtons(p)}
    <div class="feedback">${p.done ? `<span class="big ${p.misses ? 'try' : 'good'}">${esc(p.praise)}</span>${p.lastWrong ? `<span class="how">${esc(p.lastWrong)}</span>` : ''}` : p.lastWrong ? `<span class="how try-line">${esc(p.lastWrong)}</span>` : ''}</div>
    ${p.done ? `<div class="next-row"><button class="ghost" data-act="row-hear">${p.playAt >= 0 ? '♪ Playing…' : '♪ Hear the row'}</button><button class="start" data-act="next" id="next">${last ? 'My stars' : 'Next'}</button></div>` : ''}${foot}`;
  }
  if (p.mode === 'place') {
    body = promptRow(p.prompt) + `<div class="staff-wrap">${placeStaff(p)}</div>`;
    controls = p.done ? '' : `<div class="next-row"><button class="start" data-act="check-place" ${p.sel == null ? 'disabled' : ''}>That’s it</button></div><p class="note center">Tap or drag on the staff to move the note.</p>`;
  } else if (p.mode === 'key') {
    const staff = p.item.note ? `<div class="staff-wrap small">${noteStaff(p, 20)}</div>` : p.vis ? `<div class="staff-wrap small">${p.vis}</div>` : '';
    // when listening, the real piano replaces the one on screen
    body = hearing() && !p.done && !p.onScreen
      ? promptRow(p.prompt.replace(/\bTap(?= )|^Find this note on the piano\./, m => m === 'Tap' ? 'Play' : 'Play this note on your piano.')) + staff + (p.litMidi != null ? pianoFor(p) : '') + listenPanel('Listening.')
      : promptRow(p.prompt) + staff + micProblem() + pianoFor(p);
  } else {
    let vis = '';
    if (isNoteStaff || p.item.twin) vis = `<div class="staff-wrap">${noteStaff(p, p.item.twin ? 18 : 24)}</div>`;
    else if (p.touch) vis = `<div class="staff-wrap touch-wrap">${p.touch.draw({ touchMarks: p.touch.marks })}</div>`;
    else if (p.vis) vis = `<div class="staff-wrap">${p.vis}</div>`;
    else if (p.hl != null) vis = pianoSvg({ from: p.from, whites: p.whites, marks: { [p.hl]: 'hl' }, letters: false, star: false });
    else if (p.keyStrip) vis = pianoSvg(p.keyStrip);
    const hearBtn = p.autoHear ? `<div class="next-row"><button class="ghost" data-act="replay">♪ Play it again</button></div>` : '';
    body = p.custom === 'beastly' ? promptRow(p.prompt) + beastlyBody(p) : promptRow(p.prompt) + vis + rhythmBtns(p) + hearBtn;
    controls = hearing() && pianoAnswers(p) && !p.done ? listenPanel('Play it on your piano.') : choicesHtml(p);  // the buttons step aside, so the hints stay on screen
  }
  const hearAfter = p.done && (p.hearP || p.hear || p.hearMidi) && !p.autoHear ? `<button class="ghost" data-act="replay">♪ Hear it</button>` : '';
  return `${head}<div class="problem" id="problem">${body}</div>${controls}
  <div class="feedback">${feedbackHtml(p)}</div>
  ${p.done ? `<div class="next-row">${hearAfter}<button class="start" data-act="next" id="next">${last ? 'My stars' : 'Next'}</button></div>` : ''}${foot}`;
}
function renderDone() {
  if (sess.check) {
    const parts = Object.keys(CHECK_LEVELS).map(k => `<li>${esc(TOPIC[k].name)}: starts at level ${levelNow(k)}, ${esc(LEVELS[k][levelNow(k) - 1].name)}</li>`).join('');
    return `<h1>Quick check done</h1><ul class="ups">${parts}</ul><p class="note">Levels can be moved up or down on the grown-ups page at any time.</p><div class="row-btns"><button class="start" data-act="home">Home</button></div>`;
  }
  const score = sess.results.filter(Boolean).length, n = sess.results.length;
  const pct = n ? score / n : 0, tier = pct >= .9 ? 0 : pct >= .7 ? 1 : pct >= .4 ? 2 : 3;
  if (!sess.cheer) sess.cheer = pick(CHEERS[tier]);
  const ups = lastChanges.filter(c => c[1] === 'up');
  if (sess.daily && !sess.dailyMarked) { sess.dailyMarked = true; finishDaily(); }
  return `<div class="done-top"><div><h1>${esc(greet(sess.cheer.head))}</h1></div><div class="done-beast"></div></div>
  <p class="story left">${esc(sess.cheer.line)}</p>
  <p class="meta">${score} of ${n} all right on the first try.${sess.learned.length ? ` ${sess.learned.length} newly learned.` : ''}</p>
  <div class="stars">${sess.results.map(starSvg).join('')}</div>
  ${roundHadBeastly() ? `<div class="bv-wrap">${beastlyVictory()}<button class="ghost" data-act="bv-play">♪ Play the tune again</button></div>` : ''}
  ${ups.length ? `<section><h2>Next level</h2><ul class="ups">${ups.map(([k]) => `<li>${esc(TOPIC[k].name)}: ${esc(LEVELS[k][state.levels[k] - 1].name)}</li>`).join('')}</ul></section>` : ''}
  ${sess.daily ? dailyDoneHtml() : ''}
  <div class="row-btns">${sess.daily ? '' : '<button class="start" data-act="start">Again!</button>'}<button class="ghost" data-act="home">Home</button></div>`;
}
function renderSong() {
  if (song.score) return renderScoreSong();
  const { s, bars, flat, i, letters, playing } = song, finished = i >= flat.length;
  const cursor = playing >= 0 ? playing : i;
  let idx = 0, linesHtml = '';
  for (let b = 0; b < bars.length; b += 2) {
    const items = [];
    const lineBars = bars.slice(b, b + 2);
    const noteIdx = [];
    lineBars.forEach((bar, bi) => {
      bar.forEach(x => { if (x.r) { items.push({ r: x.r }); return; } noteIdx.push(idx); items.push({ p: x.p, d: x.d, cls: idx === cursor && !finished ? 'now' : idx < i ? 'played' : '' }); idx++; });
      items.push({ bar: b + bi === bars.length - 1 ? 'end' : 1 });
    });
    const notesOnly = items.filter(x => x.p);
    const extra = letters ? ({ x, Y, S }) => { let k = 0; return items.map((it, q) => it.p ? `<text class="song-l" x="${x[q]}" y="${Y(Math.min(CLEF[s.clef].bottom, stepOf(it.p))) + S * 2.5}" text-anchor="middle" font-size="${S}">${letterOf(stepOf(it.p))}</text>` : '').join(''); } : null;
    linesHtml += staffSvg({ clef: s.clef, S: 11, width: 400, time: b === 0 ? s.time : null, items, extra, lo: s.clef === 't' ? stepOf('G3') : stepOf(flatLow(flat)), hi: s.clef === 'b' ? Math.max(topOf('b'), ...notesOnly.map(x => stepOf(x.p))) : Math.max(topOf('t'), ...flat.map(x => stepOf(x.p))), cl: 'song-line' });
  }
  const wantMidi = !finished && playing < 0 ? midiOf(flat[i].p) : null;
  const pm = {};
  if (playing >= 0) pm[midiOf(flat[playing].p)] = 'ok';
  // after two wrong keys on the same note, its key lights up
  if (!finished && playing < 0 && song.missHere >= 2) pm[midiOf(flat[i].p)] = 'hl';
  return `<header class="top"><h1 class="song-title">${esc(s.name)}</h1><button class="ghost" data-act="home">Songs</button></header>
  <p class="note">${esc(s.tag)} ${hearing() ? 'Play along on your piano.' : 'Read each note and tap its key.'}</p>
  <div class="row-btns song-ctrl"><button class="ghost" data-act="song-hear">${playing >= 0 ? '■ Stop' : '♪ Hear the song'}</button><button class="ghost" data-act="song-letters" aria-pressed="${letters}">${letters ? 'Hide letters' : 'Show letters'}</button><button class="ghost" data-act="song-restart">From the top</button></div>
  <div class="song-lines">${linesHtml}</div>
  ${finished ? `<div class="feedback"><span class="big good">You played it!</span><span class="how">${song.misses ? `${song.misses} wrong key${song.misses > 1 ? 's' : ''} along the way. Try it again, or play it on your real piano.` : 'Not one wrong key. Now try it on your real piano.'}</span></div>` : ''}
  ${song.flash ? `<div class="feedback"><span class="try">${esc(song.flash)}</span></div>` : ''}
  ${!finished ? (hearing() ? listenPanel('Listening. Play each note on your piano.') : `${micProblem()}<div class="song-keys">${pianoSvg({ from: song.from, whites: song.whites, letters: letters ? 'all' : 'c', marks: pm })}</div>`) : `<div class="row-btns"><button class="start" data-act="song-restart">Play again</button><button class="ghost" data-act="home">Home</button></div>`}`;
}
const flatLow = flat => pitchOf(Math.min(...flat.map(x => stepOf(x.p))));
// which groups on the grown-ups page are open, kept while the page redraws
const openGroups = new Set(['lessons']);
document.addEventListener('toggle', e => { const d = e.target; if (d?.matches?.('details.group')) d.open ? openGroups.add(d.dataset.group) : openGroups.delete(d.dataset.group); }, true);
function renderParent() {
  const lv = ORDER.map(k => {
    const max = maxLevel(k), L = levelNow(k), r = state.rec[k] || [];
    return `<div class="lvl"><div><strong>${esc(TOPIC[k].name)}</strong><small>${state.mastered[k] ? 'Mastered · ' : ''}${esc(LEVELS[k][L - 1].name)}${r.length ? ` · ${r.filter(Boolean).length} of last ${r.length} right first try` : ''}</small>
      ${confirmTopic === k ? `<span class="row-btns"><button class="link danger-text" data-act="topic-reset-yes" data-k="${k}">Yes, reset ${esc(TOPIC[k].name)}</button><button class="link" data-act="topic-reset-no">Cancel</button></span>` : `<button class="link small-link" data-act="topic-reset" data-k="${k}">Reset</button>`}</div>
      <div class="stepper"><button data-act="lvl" data-k="${k}" data-d="-1" aria-label="Lower ${esc(TOPIC[k].name)} level" ${L <= 1 ? 'disabled' : ''}>−</button><span>${L}/${max}</span><button data-act="lvl" data-k="${k}" data-d="1" aria-label="Raise ${esc(TOPIC[k].name)} level" ${L >= max ? 'disabled' : ''}>+</button></div></div>`;
  }).join('');
  const seg = (act, cur, opts) => `<div class="seg">${opts.map(([v, t]) => `<button data-act="${act}" data-v="${v}" aria-pressed="${String(cur) === String(v)}">${t}</button>`).join('')}</div>`;
  const tricky = Object.entries(state.words).filter(([wid, w]) => (w.m || 0) > 0 && anyItem(wid)).sort((a, b) => (b[1].m - b[1].r) - (a[1].m - a[1].r)).slice(0, 10);
  const cards = state.cards.slice().sort((a, b) => a.due - b.due);
  const when = d => { const days = Math.round((d - startOfDay()) / DAY); return days <= 0 ? 'today' : days === 1 ? 'tomorrow' : `in ${days} days`; };
  return `
  <header class="top"><h1>For grown-ups</h1><button class="ghost" data-act="home">${childName() ? `Back to ${esc(childName())}` : 'Back'}</button></header>
  ${typeof testPanel === 'function' ? testPanel() : ''}
  <details class="group" ${openGroups.has('lessons') ? 'open' : ''} data-group="lessons"><summary>Lessons and answering</summary>
  <section>
    <h2>Where to start</h2>
    <p class="note">A quick check asks 18 notes, one try each. It skips ${esc(N())} past whatever is already solid, and stops counting each topic at the first miss.</p>
    <div class="row-btns"><button class="ghost" data-act="check">Start a quick check</button></div>
  </section>
  <section>
    <h2>Levels</h2>
    <p class="note">A topic moves up when every note in the level is known, or after 5 in a row or 7 of the last 8 right on the first try. It moves down after 4 misses in 6. Earlier levels keep coming back for review. Finishing a topic turns on the next one.</p>
    <div class="levels">${lv}</div>
  </section>
  <section>
    <h2>Settings</h2>
    <p class="note">These settings and the levels on this page are for ${esc(N())}. Each player has their own.</p>
    <form class="name-form" id="name-form"><label for="child-name">Child's name</label><div class="row-btns"><input id="child-name" class="pick" maxlength="24" autocomplete="off" value="${esc(childName())}"><button class="ghost" type="submit">Save</button></div></form>
    <div class="row-btns"><span>Questions per round</span><div class="seg">${[5, 10, 15, 20].map(x => `<button data-act="per" data-n="${x}" aria-pressed="${state.perSession === x}">${x}</button>`).join('')}</div></div>
    <div class="row-btns"><span>Read aloud automatically</span>${seg('autospeak', state.autoSpeak ? 1 : 0, [[1, 'On'], [0, 'Off']])}</div>
    <p class="note">Off: nothing is spoken until you tap the speaker button. Music sounds always play.</p>
    <div class="row-btns"><span>At the real piano</span>${seg('realpiano', state.realPiano ? 1 : 0, [[1, 'On'], [0, 'Off']])}</div>
    <p class="note">On: ${esc(N())} plays the answers on your own piano and Note Beast listens. This works in the practice questions, Daily Mix, Quick check, the Labors, Speed Notes, the flashcards, Note Stories, Stepping Stones, the Challenge and the songs. It listens for the exact key: the right letter in the wrong octave gets a hint about which way to look, and doesn’t count as a miss the first time. When the question says “any”, every octave counts. It takes the place of the “answer with” choices here and for the Labors. Questions with nothing to play, like tapping a clef, drawing a note, rhythms, Which Interval? and Voices in the Labyrinth, still use the screen. While it listens, Note Beast plays only short roars and adventure sounds, and the listening box dims until each one ends. Nothing is recorded or sent anywhere.</p>
    ${state.realPiano ? `<div class="row-btns"><span>Roars while listening</span>${seg('pianosounds', state.pianoSounds, [[0, 'Off'], [1, 'Soft'], [2, 'Normal'], [3, 'Loud']])}</div>
    <p class="note">To hear how loud they are on this iPad, tap Test the microphone below, then Hear a roar.</p>` : ''}
    <div class="row-btns"><span>Away from the piano, answer with</span>${seg('answerwith', state.answerWith, [['letters', 'Letter buttons'], ['speak', 'Say it'], ['piano', 'Keys on screen'], ['mix', 'Letter buttons/keys']]).replace('class="seg"', 'class="seg seg-wrap"')}</div>
    <p class="note">Letter buttons: any C is answered with the C button. Keys on screen: each note must be tapped on its exact key. Letter buttons/keys: some questions use letter buttons and some use keys on screen, about half and half. Say it: ${esc(N())} says the letter out loud (the letter buttons still work too). It uses the iPad’s dictation, which sends the sound to Apple to turn into text; nothing is kept.</p>
    <div class="row-btns"><button class="ghost" data-act="mic-test">${micTest ? 'Stop the test' : 'Test the microphone'}</button>${micTest && mic.status === 'on' ? '<button class="ghost" data-act="mic-roar">Hear a roar</button>' : ''}<button class="ghost" data-act="speech-test">${speechTest?.on ? 'Stop speaking test' : 'Test speaking'}</button></div>
    <p class="note">Test speaking tries out answering by voice: ${esc(N())} says a note letter and it shows what the iPad heard. It uses the iPad’s dictation, which sends the sound to Apple to turn into text. Nothing is kept in Note Beast.</p>
    <div id="speech-test">${speechTestHtml()}</div>
    ${micTest ? `${mic.status === 'on' ? `<div class="listen-panel"><span class="listen-dot"></span><span class="listen-text">Play single notes, low and high.</span><strong id="heard-exact" class="heard"></strong><span class="mic-bar"><i id="mic-level"></i></span></div><ul class="list" id="mic-log">${micLog.map(x => `<li><span>${esc(x)}</span></li>`).join('')}</ul>` : `<p class="note">${mic.status === 'asking' ? 'Asking to use the microphone…' : mic.status === 'denied' ? 'The microphone is blocked. Allow it for this site in Settings, then try again.' : 'This device can’t use the microphone here.'}</p>`}` : ''}
    <div class="row-btns"><span>Speaking speed</span>${seg('speed', state.speed, [['normal', 'Normal'], ['slow', 'Slower']])}</div>
    <div class="row-btns"><span>Alto and tenor clefs</span>${seg('cclefs', state.cClefs ? 1 : 0, [[1, 'Show'], [0, 'Hide']])}</div>
    <p class="note">Show: the Note Map and Note Stories add the alto clef (read by violas) and the tenor clef (read by cellos, bassoons and trombones for high notes). They can also be switched on for the Challenge below.</p>
  </section>
  </details>
  <details class="group" ${openGroups.has('progress') ? 'open' : ''} data-group="progress"><summary>Progress: slowest and tricky notes</summary>
  ${slowNotesHtml()}
  ${ivParentHtml()}
  <section>
    <h2>Coming back for review</h2>
    <p class="note">A missed note comes back tomorrow, then after 3, 7, 14 and 30 days while it keeps being right. ${state.cleared ? `${state.cleared} learned for good so far.` : ''}</p>
    <div class="row-btns"><span>Missed questions come back</span>${seg('reviewmissed', state.reviewMissed || 'all', [['all', 'From any topic'], ['selected', 'Only selected topics'], ['off', 'Off']]).replace('class="seg"', 'class="seg seg-wrap"')}</div>
    <p class="note">From any topic: missed questions come back in every round, whatever topics are picked on the home screen. Only selected topics: a round asks only about the topics picked. Off: missed questions don’t come back in rounds for now; they wait here until this is turned back on.</p>
    ${cards.length ? `<ul class="list">${cards.slice(0, 12).map(c => `<li><span>${esc(anyItem(c.wid) ? itemLabel(anyItem(c.wid)) : c.wid)}</span><span>${when(c.due)} · step ${c.box + 1} of ${REVIEW_DAYS.length}</span></li>`).join('')}</ul>` : '<p class="note">Nothing to review yet.</p>'}
  </section>
  <section>
    <h2>Tricky notes</h2>
    ${tricky.length ? `<ul class="list">${tricky.map(([wid, w]) => `<li><span>${esc(itemLabel(anyItem(wid)))}</span><span>missed ${w.m}×</span></li>`).join('')}</ul>` : '<p class="note">Notes that get missed show up here, so you can look for them together at the piano.</p>'}
  </section>
  <section>
    <h2>Recent rounds</h2>
    ${state.sessions.length ? `<ul class="list">${state.sessions.slice(0, 8).map(s => `<li><span>${fmtDate(s.d)} · ${s.skills.map(k => TOPIC[k] ? TOPIC[k].name : k).join(', ')}</span><span>${s.score}/${s.n}</span></li>`).join('')}</ul>` : '<p class="note">No rounds yet.</p>'}
  </section>
  </details>
  <details class="group" ${openGroups.has('challenge') ? 'open' : ''} data-group="challenge"><summary>Note Beast Challenge</summary>
  ${renderChallengeSettings(seg)}
  </details>
  <details class="group" ${openGroups.has('labors') ? 'open' : ''} data-group="labors"><summary>The Labors of Note Beast</summary>
  ${renderWalkSettings()}
  </details>
  <details class="group" ${openGroups.has('people') ? 'open' : ''} data-group="people"><summary>Players, sync and starting over</summary>
  <section>
    <h2>Start over</h2>
    <p class="note">Clears levels, learned notes, review and rounds. Keeps the name, settings and sync.</p>
    <div class="row-btns">${confirmWipe ? `<button class="ghost danger" data-act="wipe-yes">Yes, erase all progress</button><button class="link" data-act="wipe-no">Cancel</button>` : `<button class="ghost danger" data-act="wipe">Reset all progress</button>`}</div>
  </section>
  <section>
    <h2>Players</h2>
    <ul class="list">${family.order.map(id => `<li><span>${esc(family.kids[id].childName || 'Player')}${id === playerId ? ' (playing now)' : ''}</span><span>${id === playerId || family.order.length < 2 ? '' : confirmRemove === id ? `<button class="link danger-text" data-act="remove-player-yes" data-id="${id}">Yes, remove and erase their progress</button> <button class="link" data-act="remove-player-no">Cancel</button>` : `<button class="link small-link" data-act="remove-player" data-id="${id}">Remove</button>`}</span></li>`).join('')}</ul>
    <div class="row-btns"><button class="ghost" data-act="who">Switch or add a player</button></div>
  </section>
  ${renderSync()}
  </details>
  <p class="note">Piano sound: <a href="https://archive.org/details/SalamanderGrandPianoV3" target="_blank" rel="noopener">Salamander Grand Piano V3</a> by Alexander Holm, used under <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a>, converted to shorter MP3 files. Note Beast’s bellows are real cattle from Freesound (CC0): <a href="https://freesound.org/people/TheKingOfGeeks360/sounds/827111/" target="_blank" rel="noopener">a Hereford bull by TheKingOfGeeks360</a>, <a href="https://freesound.org/people/Nivatius/sounds/519594/" target="_blank" rel="noopener">a Yellowstone bison by Nivatius</a> and <a href="https://freesound.org/people/NickTayloe/sounds/813363/" target="_blank" rel="noopener">Angus cattle by NickTayloe</a>. Clefs and rests are drawn from the Noto Music font (SIL Open Font License). All songs are traditional or public domain.</p>`;
}
function renderSync() {
  if (!syncAvailable) return '<p class="note">Progress is saved on this device.</p>';
  if (!sync.code) return `<section><h2>Sync between devices</h2>
    <p class="note">Progress is saved on this device. Turn on sync to share it with another iPad, phone or laptop, using a private code. (This is separate from the Chalkboard's code.)</p>
    <div class="row-btns"><button class="ghost" data-act="sync-new">Turn on sync</button></div>
    <div class="row-btns"><label for="join-code">Already have a code?</label><input id="join-code" class="pick code-input" placeholder="ABCD-EFGH-JKMN" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="ghost" data-act="sync-join">Join</button></div>
    ${sync.error === 'bad-code' ? '<p class="note danger-text">That code should be 12 letters and numbers, like ABCD-EFGH-JKMN.</p>' : ''}</section>`;
  const at = sync.lastAt ? new Date(sync.lastAt).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' }) : '';
  const status = sync.status === 'ok' ? `Synced${at ? ' at ' + at : ''}.` : sync.status === 'syncing' ? 'Syncing…' : sync.error === 'offline' ? 'Offline. Progress is safe on this device and will sync when you are back online.' : `Could not sync (${esc(sync.error)}). Progress is safe on this device.`;
  return `<section><h2>Sync between devices</h2>
    <p class="note">Type this code into the grown-ups page on another device to share progress. Keep it private.</p>
    <div class="row-btns"><strong class="sync-code">${esc(sync.code)}</strong></div><p class="note">${status}</p>
    <div class="row-btns"><button class="ghost" data-act="sync-now">Sync now</button><button class="link" data-act="sync-off">Stop syncing on this device</button></div></section>`;
}
function render(shake) {
  if (typeof testBanner === 'function') testBanner();
  const lines = document.querySelector('.song-lines'), wasAt = lines ? lines.scrollTop : 0;
  // Songs have their own layout: the keys stay put at the bottom and the music scrolls above them.
  document.body.classList.toggle('song-mode', screen === 'song');
  document.body.classList.toggle('game-mode', screen === 'challenge');
  document.body.classList.toggle('flash-mode', screen === 'flash');
  document.body.classList.toggle('iv-mode', screen === 'iv' && ['play', 'ending', 'done'].includes(iv.phase));
  app.classList.toggle('home-screen', !['play','done','parent','song','map','challenge','who','stories','story','walk','flashmenu','flash','speed','iv','atpiano'].includes(screen));  // the Greek key border (Katie, 2026-11-28)
  app.innerHTML = screen === 'play' ? renderPlay() : screen === 'done' ? renderDone() : screen === 'parent' ? renderParent() : screen === 'song' ? renderSong() : screen === 'map' ? renderMap() : screen === 'challenge' ? renderChallenge() : screen === 'who' ? renderWho() : screen === 'stories' ? renderStories() : screen === 'story' ? renderStory() : screen === 'walk' ? renderWalk() : screen === 'flashmenu' ? renderFlashMenu() : screen === 'flash' ? renderFlash() : screen === 'speed' ? renderSpeed() : screen === 'iv' ? renderIv() : screen === 'atpiano' ? renderAtPiano() : renderHome();
  if (screen === 'iv') ivAfter(); else if (iv) ivLeave();
  if (shake) { const el = document.querySelector('.choices, .key-wrap, .staff-wrap, .song-keys'); el && el.classList.add('shake'); }
  if (screen === 'song') followSong(wasAt);
  if (screen === 'walk' && walk?.phase !== 'done') drawWalk();
  if (screen === 'play' || screen === 'done') showBeast();
  // answering out loud: listen while on the questions, stop everywhere else
  if (screen === 'play' && speakMode()) { if (!speech) startSpeech(); drawSpeakBar(); } else if (speech) stopSpeech();
  if (screen === 'challenge' && game && !game.finished) { drawBeast(); updateHud(); }
}
// The Note Beast appears beside the feedback once there's an answer: delighted when it's right, concerned when it isn't.
let beastShown = '', beastLine = '';
function beastMood() {
  if (screen === 'done') return sess.results.filter(Boolean).length >= sess.results.length * .7 ? 'happy' : 'worried';
  const p = sess.probs[sess.i];
  if (!p || p.mode === 'chapter' || p.mode === 'intro') return '';
  if (p.done) return p.revealed || (p.mode === 'row' && p.notes.some(n => n.state === 'shown')) ? 'worried' : 'happy';
  if (p.lastWrong || p.tries > 0) return 'worried';
  // a right answer partway through counts too: the clef named, or a note of a row
  if ((p.mode === 'findC' && p.step === 'note') || (p.mode === 'row' && p.at > 0)) return 'happy';
  return '';
}
function showBeast() {
  const mood = beastMood(), spot = document.querySelector(screen === 'done' ? '.done-beast' : '.feedback');
  if (!mood || !spot) { beastShown = ''; return; }
  // he pops in when his face changes, not on every redraw
  const q = sess.probs[sess.i];
  const key = `${screen}:${sess.i}:${mood}:${q?.tries || 0}:${q?.misses || 0}:${q?.at || 0}:${q?.step || ''}:${q?.done ? 1 : 0}`;
  const fresh = key !== beastShown;
  beastShown = key;
  // a new line only when his face changes, so redrawing the screen doesn't change what he says
  if (fresh) beastLine = pick(BEAST_SAYS[screen === 'done' ? (mood === 'happy' ? 'doneHappy' : 'doneWorried') : mood]);
  if (screen === 'play') {
    const text = document.createElement('div');
    text.className = 'fb-text';
    while (spot.firstChild) text.appendChild(spot.firstChild);
    spot.appendChild(text);
    spot.classList.add('with-beast');
  }
  spot.insertAdjacentHTML('beforeend', `<div class="beast ${mood} ${fresh ? 'pop' : ''}"><p class="beast-says">${esc(beastLine)}</p>${beastSvg(mood)}</div>`);
}
let songGlide = 0;
// Keeps the line being played at the top of the music, with the next line showing below it.
function followSong(wasAt) {
  const box = document.querySelector('.song-lines');
  if (!box) return;
  box.scrollTop = wasAt;
  const line = box.querySelector('.n-head.now')?.closest('svg');
  if (!line) return;
  const to = box.scrollTop + line.getBoundingClientRect().top - box.getBoundingClientRect().top - 4;
  if (Math.abs(to - box.scrollTop) < 2) return;
  cancelAnimationFrame(songGlide);
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { box.scrollTop = to; return; }
  // a hand-made glide: the browser's own smooth scroll won't reliably go back up in Safari's engine
  const from = box.scrollTop, began = performance.now(), ms = 240;
  const step = now => {
    const t = Math.min(1, (now - began) / ms);
    box.scrollTop = from + (to - from) * t * (2 - t);
    if (t < 1) songGlide = requestAnimationFrame(step);
  };
  songGlide = requestAnimationFrame(step);
}

/* ---------- events ---------- */
function resetTopic(k) {
  state.levels[k] = 1;
  delete state.rec[k]; delete state.mastered[k];
  state.done[k] = 0;
  state.cards = state.cards.filter(c => c.topic !== k);
  for (const it of allItems(k)) delete state.words[it.wid];
  for (let i = 1; i <= maxLevel(k); i++) delete state.chapters[chapterKey(k, i)];
}
const ACTIONS = {
  who() { screen = 'who'; addingPlayer = family.order.length < 2; render(); window.scrollTo?.({ top: 0 }); },
  'add-player'() { addingPlayer = true; render(); document.getElementById('new-player-name')?.focus(); },
  'who-cancel'() { addingPlayer = false; render(); },
  'pick-player'(d) { switchPlayer(d.id); addingPlayer = false; screen = 'home'; render(); window.scrollTo?.({ top: 0 }); },
  'remove-player'(d) { confirmRemove = d.id; render(); },
  'remove-player-no'() { confirmRemove = null; render(); },
  'remove-player-yes'(d) { removePlayer(d.id); confirmRemove = null; render(); },
  parent() { apLeave(); screen = 'parent'; confirmWipe = false; confirmTopic = null; confirmChallengeReset = false; render(); },
  home() { apLeave(); if (screen === 'play' && sess) commitHelped(sess.probs[sess.i]); if (game) { cancelAnimationFrame(game.raf); game = null; } hush(); stopMic(); stopSpeechTest(); micTest = false; screen = 'home'; song = null; render(); window.scrollTo?.({ top: 0 }); },
  chip(d) { state.on[d.k] = !state.on[d.k]; save(); render(); },
  start() { startSession(); window.scrollTo?.({ top: 0 }); },
  'play-only'(d) { startSession(d.k); window.scrollTo?.({ top: 0 }); },
  check() { startCheck(); window.scrollTo?.({ top: 0 }); },
  next() { next(); },
  helped() { const p = sess?.probs[sess.i]; if (!p || p.committed) return; p.helped = !p.helped; clearTimeout(onwardTimer); render(); },
  'row-letter'(d) { rowPress(d.l); },
  'row-hear'() { freeSpeaker(); playRow(sess.probs[sess.i]); },
  pick(d) { answer(+d.i); },
  'speak-again'() { stopSpeech(); startSpeech(); drawSpeakBar(); },
  say() { const p = sess?.probs[sess.i]; if (p) say(slideWords(p)); },
  'bv-play'() { playVictory(); },
  'br-plain'() { brPlay(sess.probs[sess.i], 'plain'); },
  'br-metro'() { brPlay(sess.probs[sess.i], 'metro'); },
  'br-count'() { brPlay(sess.probs[sess.i], 'count'); },
  'rhythm-plain'() { const p = sess.probs[sess.i]; playRhythm(p.rhythm || p.rhythmAfter, 'plain'); },
  'rhythm-metro'() { const p = sess.probs[sess.i]; playRhythm(p.rhythm || p.rhythmAfter, 'metro'); },
  'rhythm-count'() { const p = sess.probs[sess.i]; playRhythm(p.rhythm || p.rhythmAfter, 'count'); },
  replay() { const p = sess.probs[sess.i]; if (p.done) freeSpeaker(); if (p.hear) playHear(p.hear, p.onBeat); else if (p.hearP) playP(p.hearP); else if (p.hearMidi) tone(p.hearMidi); },
  'hear-intro'() { const p = sess.probs[sess.i]; if (p.intro.hear) playHear(p.intro.hear, p.intro.onBeat); else if (p.item.note) playP(p.item.p); },
  'check-place'() { checkPlaced(); },
  song(d) { openSong(d.id); window.scrollTo?.({ top: 0 }); },
  challenge() { startChallenge(); window.scrollTo?.({ top: 0 }); },
  map() { audioReady(); screen = 'map'; render(); window.scrollTo?.({ top: 0 }); },
  'song-hear'() { hearSong(); },
  'song-letters'() { song.letters = !song.letters; render(); },
  'song-restart'() { hush(); song.i = 0; song.hit = []; song.missHere = 0; song.misses = 0; song.flash = null; song.playing = -1; render(); },
  'song-next'() { if (song.score) return scoreNext(); const x = song.flat[song.i]; playP(x.p, Math.max(.6, BEATS[x.d])); song.i++; if (song.i >= song.flat.length) finishSong(); render(); },
  'acc-pick'(d) {
    const key = d.w === 'walk' ? 'walkAccs' : 'challengeAccs', all = [...ACC_SHARPS, ...ACC_FLATS];
    let on = accPicks(d.w);
    on = d.a === 'all' ? all : d.a === 'none' ? [] : on.includes(d.a) ? on.filter(a => a !== d.a) : all.filter(a => on.includes(a) || a === d.a);
    state[key] = on; save();
    const p = document.querySelector(`.acc-pick[data-w="${d.w}"]`)?.closest('.acc-panel'); if (p) p.outerHTML = accPanel(d.w); else render();
  },
  lvl(d) { const v = Math.max(1, Math.min(maxLevel(d.k), levelNow(d.k) + +d.d)); state.levels[d.k] = v; state.rec[d.k] = []; save(); render(); },
  per(d) { state.perSession = +d.n; save(); render(); },
  autospeak(d) { state.autoSpeak = d.v === '1'; save(); render(); },
  answerwith(d) { state.answerWith = d.v; save(); render(); },
  cclef(d) { const on = challengeClefs(), next = on.includes(d.v) ? on.filter(c => c !== d.v) : [...on, d.v]; if (next.length) { state.challengeClefs = next; save(); } render(); },
  cclefs(d) { state.cClefs = d.v === '1'; save(); render(); },
  loseend(d) { state.loseEnding = d.v; save(); render(); },
  walkcount(d) { state.walkCount = +d.n; save(); render(); },
  walkanswer(d) { state.walkAnswer = d.v; save(); render(); },
  walkmode(d) { state.walkMode = d.v; save(); render(); },
  'walk-full'() { state.walkLo = 'C2'; state.walkHi = 'C6'; save(); render(); },
  reviewmissed(d) { state.reviewMissed = d.v; save(); render(); },
  cgoal(d) { state.challengeGoal = +d.v; save(); render(); },
  cuntimed(d) { state.challengeUntimed = d.v === '1'; save(); render(); },
  // switching to Choose starts from the notes Automatic would ask now, so nothing changes until a note is tapped
  cmode(d) { state.challengeNotes = d.v === '1' ? autoChallengePool().map(([c, p]) => `${c}:${p}`) : null; state.challengeMine = d.v === '2'; save(); render(); },
  cnote(d) { const set = new Set(state.challengeNotes || []); set.has(d.n) ? set.delete(d.n) : set.add(d.n); state.challengeNotes = [...set]; save(); render(); },
  'cnote-all'() { const set = new Set(state.challengeNotes || []); for (const c of ['t', 'b', 'a', 'n']) if (challengeClefOk(c)) CHALLENGE_CHOICES[c].forEach(p => set.add(`${c}:${p}`)); state.challengeNotes = [...set]; save(); render(); },
  'cnote-none'() { state.challengeNotes = (state.challengeNotes || []).filter(x => !challengeClefOk(x.split(':')[0])); save(); render(); },
  'speech-test'() { if (speechTest?.on) stopSpeechTest(); else startSpeechTest(); render(); },
  async 'mic-test'() {
    stopSpeechTest();
    micTest = !micTest; micLog = [];
    if (micTest) await startMic(); else stopMic();
    render();
  },
  pianosounds(d) { state.pianoSounds = +d.v; if (mic.home) masterGain.gain.value = ROAR_LEVEL[state.pianoSounds]; save(); render(); },
  'mic-roar'() { roarAtPiano(() => grunt('sad')); },
  realpiano(d) { state.realPiano = d.v === '1'; if (!state.realPiano) stopMic(); save(); render(); },
  speed(d) { state.speed = d.v; save(); render(); },
  'topic-reset'(d) { confirmTopic = d.k; render(); },
  'topic-reset-no'() { confirmTopic = null; render(); },
  'topic-reset-yes'(d) { resetTopic(d.k); confirmTopic = null; save(); render(); },
  wipe() { confirmWipe = true; render(); },
  creset() { confirmChallengeReset = true; render(); },
  'creset-no'() { confirmChallengeReset = false; render(); },
  'creset-yes'() { state.challenge = { wins: 0, plays: 0 }; confirmChallengeReset = false; save(); render(); },
  'wipe-no'() { confirmWipe = false; render(); },
  'wipe-yes'() { const keep = { childName: state.childName, perSession: state.perSession, answerWith: state.answerWith, autoSpeak: state.autoSpeak, realPiano: state.realPiano, pianoSounds: state.pianoSounds, pianoTune: state.pianoTune, speed: state.speed, challengeNotes: state.challengeNotes, challengeClefs: state.challengeClefs, cClefs: state.cClefs, loseEnding: state.loseEnding, challengeSpeed: state.challengeSpeed, challengeUntimed: state.challengeUntimed, challengeGoal: state.challengeGoal, challengeKey: state.challengeKey, walkKey: state.walkKey, walkCross: state.walkCross, reviewMissed: state.reviewMissed, walkLo: state.walkLo, walkHi: state.walkHi, walkMode: state.walkMode, walkAnswer: state.walkAnswer, walkCount: state.walkCount, challengeMine: state.challengeMine, walkSong: state.walkSong, walkLeaps: state.walkLeaps, walkLeap: state.walkLeap }; state = Object.assign(defaultState(), keep); confirmWipe = false; save(); render(); },
  async 'sync-new'() { await startSync(newCode()); pushRemote(); render(); },
  async 'sync-join'() { const c = cleanCode(document.getElementById('join-code')?.value || ''); if (!c) { sync.error = 'bad-code'; render(); return; } sync.error = ''; await startSync(c); render(); },
  async 'sync-now'() { sync.status = 'syncing'; render(); await pullRemote(); render(); },
  'sync-off'() { stopSync(); render(); },
};
app.addEventListener('click', e => {
  const key = e.target.closest?.('[data-midi]');
  if (key) {
    audioReady();
    if (screen === 'song') { songTap(+key.dataset.midi); return; }
    if (screen === 'challenge') { challengeKey(+key.dataset.midi); return; }
    if (screen === 'walk') { walkKey(+key.dataset.midi); return; }
    if (screen === 'flash') { flashKey(+key.dataset.midi); return; }
    if (screen === 'iv') { tone(+key.dataset.midi, 0, .9); return; }
    if (screen === 'play' && key.closest('.key-wrap.live')) tapKey(+key.dataset.midi);
    return;
  }
  const zone = e.target.closest?.('[data-touch]');
  if (zone && screen === 'play') { audioReady(); touchAnswer(zone.dataset.touch); return; }
  const b = e.target.closest?.('[data-act]');
  // a note on a staff plays when tapped, unless the whole staff is itself an answer button
  const note = !b && e.target.closest?.('[data-play]');
  if (note) {
    audioReady(); playP(note.dataset.play, 1.2);
    if (screen === 'play' && sess?.probs[sess.i]?.mode === 'findC') findCTap(note.dataset.play);
    if (screen === 'map') lightUp(note);
    if (screen === 'story') storyTap(note.dataset.play);
    return;
  }
  if (!b || b.disabled) return;
  audioReady();
  ACTIONS[b.dataset.act]?.(b.dataset);
});
// Placing a note: tap or drag on the staff; the note follows and sounds at each new line or space.
function placeAt(e) {
  const svg = e.target.closest?.('svg[data-live]');
  if (!svg) return;
  if (screen === 'iv') { ivPlace(e, e.type === 'pointerdown'); return; }
  const p = sess?.probs[sess.i];
  if (!p || p.done) return;
  const s = liveStepAt(svg, e.clientY);
  if (s === p.sel) return;
  p.sel = s;
  const x = 240, S = +svg.dataset.s, yTop = +svg.dataset.ytop;
  svg.querySelector('#placed').innerHTML = placedNote(p.clef, s, x, S, yTop);
  tone(whiteMidi(s), 0, .4, .45);
  const btn = document.querySelector('[data-act="check-place"]');
  if (btn) btn.disabled = false;
}
let dragging = false;
app.addEventListener('pointerdown', e => { if (e.target.closest?.('svg[data-live]')) { audioReady(); dragging = true; e.preventDefault(); placeAt(e); } });
app.addEventListener('pointermove', e => { if (dragging) placeAt(e); });
window.addEventListener('pointerup', () => { dragging = false; });
// the Challenge speed slider: saves as it moves, without redrawing the page
// the Walking Up and Down range: the lowest note must stay below the highest
app.addEventListener('change', e => {
  if (e.target.id === 'ckey') { const v = e.target.value; state.challengeKey = v === 'acc' || v.startsWith('mix') ? v : +v; save(); document.querySelector('.ckey-show').innerHTML = keyPreview(); return; }
  if (e.target.id !== 'walk-lo' && e.target.id !== 'walk-hi') return;
  const v = e.target.value;
  if (e.target.id === 'walk-lo') { state.walkLo = v; if (stepOf(v) >= stepOf(state.walkHi || 'C6')) state.walkHi = pitchOf(Math.min(stepOf('C6'), stepOf(v) + 1)); }
  else { state.walkHi = v; if (stepOf(v) <= stepOf(state.walkLo || 'C2')) state.walkLo = pitchOf(Math.max(stepOf('C2'), stepOf(v) - 1)); }
  if (stepOf(state.walkLo) >= stepOf(state.walkHi)) { state.walkLo = 'C2'; state.walkHi = 'C6'; }
  save(); render();
});
app.addEventListener('input', e => {
  if (e.target.id !== 'cspeed') return;
  state.challengeSpeed = +e.target.value; save();
  const note = document.getElementById('cspeed-note');
  if (note) note.textContent = speedNote();
});
app.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id === 'new-player') {
    const name = (document.getElementById('new-player-name')?.value || '').trim().slice(0, 24);
    if (!name) return;
    const id = addPlayer(name);
    switchPlayer(id);
    addingPlayer = false; screen = 'home'; save(); render(); window.scrollTo?.({ top: 0 });
    return;
  }
  if (e.target.id !== 'name-form') return;
  state.childName = (document.getElementById('child-name')?.value || '').trim().slice(0, 24);
  save(); render();
});
document.addEventListener('keydown', e => {
  if (screen === 'play' && e.key === 'Enter' && sess.probs[sess.i].done && !e.target.closest?.('button')) next();
});
render();
initSync();
