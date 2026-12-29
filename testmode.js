/* Test mode (Katie, 2026-12-09): a grown-up preview and QA pass, so Trevor can run through every part of Note Beast without touching
   Tom's progress. Starting it sets the real player aside and plays on a throwaway copy (or a brand-new player): save() and sync do
   nothing while it's on (app.js), and finishing it, or reloading the page, brings the real progress back untouched.
   Extras while it's on: short games (Challenge 3 notes, Labors 20, Speed Notes 5), unlock everything, pick the next Labor, watch any
   ending, and a checklist of every part of the app to tick off. */

const TEST_MODULES = [
  ['daily', 'Daily Mix'], ['start', 'Practice questions'], ['check', 'Quick check'], ['map', 'Note map and flashcards'],
  ['walk', 'The Labors of Note Beast'], ['speed', 'Speed Notes'], ['atpiano', 'Find It on the Piano'], ['iv-open:stones', 'Stepping Stones'], ['iv-open:voices', 'Voices in the Labyrinth'],
  ['iv-open:which', 'Which Interval?'], ['stories', 'Note Stories'], ['challenge', 'Note Beast Challenge'], ['song', 'Songs to play'],
];
const IV_GAME_NAME = { stones: 'Stepping Stones', voices: 'Voices in the Labyrinth', which: 'Which Interval?' };
const prettyKey = k => k.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, c => c.toUpperCase());

function testStart(fresh) {
  const real = state, copy = fresh ? normalize(null) : normalize(JSON.parse(JSON.stringify(state)));
  if (fresh) copy.childName = 'Tester';
  testMode = { real, fresh, short: true, journey: '', done: {} };
  state = copy;
  render(); window.scrollTo?.({ top: 0 });
}
// Leave whatever game is running, then put the real player back exactly as they were
function testEnd() {
  if (!testMode) return;
  if (screen !== 'parent' && screen !== 'home') ACTIONS.home();
  seStop?.(); hush();
  state = testMode.real; testMode = null;
  render();
}
// The striped bar along the top of every screen while testing
function testBanner() {
  let b = document.getElementById('test-banner');
  if (!testMode) { b?.remove(); document.body.classList.remove('testing'); return; }
  document.body.classList.add('testing');
  if (!b) {
    b = document.createElement('div'); b.id = 'test-banner'; b.setAttribute('role', 'status');
    b.innerHTML = `<span><strong>Test mode.</strong> Nothing is saved: ${esc(testMode.real.childName ? testMode.real.childName + '’s' : 'the real')} progress is safe.</span><button type="button" data-t="tools">Test tools</button><button type="button" data-t="end">Finish testing</button>`;
    b.addEventListener('click', e => { const t = e.target.closest('[data-t]')?.dataset.t; if (t === 'end') testEnd(); else if (t === 'tools') { ACTIONS.parent(); window.scrollTo?.({ top: 0 }); } });
    document.body.prepend(b);
  }
}

// The grown-ups page: a way in, or (while testing) the test tools at the top
function testPanel() {
  const who = esc((testMode?.real || state).childName || 'your child');
  if (!testMode) return `<section class="test-card"><h2>Test mode</h2><p class="note">Try every part of Note Beast without changing ${who}’s progress: nothing is saved or synced until you finish. Games can be made short, any Labor or ending can be picked, and everything can be unlocked.</p>
    <div class="row-btns"><button class="start" data-act="test-start">Test with a copy of ${who}’s progress</button><button class="ghost" data-act="test-start" data-fresh="1">Test as a brand-new player</button></div></section>`;
  const tick = (id, name) => { const [act, v] = id.split(':'); return `<li><label><input type="checkbox" data-test-tick="${id}" ${testMode.done[id] ? 'checked' : ''}> ${esc(name)}</label><button class="link" data-act="test-go" data-go="${act}" ${v ? `data-v="${v}"` : ''}>Open</button></li>`; };
  const labors = Object.keys(JOURNEYS).map(id => `<option value="${id}" ${testMode.journey === id ? 'selected' : ''}>${esc(JOURNEYS[id].title || prettyKey(id))}</option>`).join('');
  const ends = Object.keys(ENDINGS).filter(k => ENDINGS[k].standard || ENDINGS[k].theseus).map(k => `<option value="${k}">${esc(ENDINGS[k].name || prettyKey(k))}</option>`).join('');
  const ivEnds = ['stones', 'voices', 'which'].map(g => `<optgroup label="${IV_GAME_NAME[g]}">${Object.entries(endsFor(g)).map(([k, e]) => `<option value="${g}:${k}">${esc(e.name || prettyKey(k))}</option>`).join('')}</optgroup>`).join('');
  const n = Object.values(testMode.done).filter(Boolean).length;
  return `<section class="test-card on"><h2>Test tools</h2>
    <p class="note">Testing ${testMode.fresh ? 'as a brand-new player' : `with a copy of ${who}’s progress`}. Nothing is saved. Reloading the page also ends test mode.</p>
    <div class="row-btns"><span>Short games</span><div class="seg">${[['1', 'On: Challenge 3 notes, Labors 20, Speed Notes 5'], ['0', 'Off: full length']].map(([v, t]) => `<button data-act="test-short" data-v="${v}" aria-pressed="${testMode.short === (v === '1')}">${t}</button>`).join('')}</div></div>
    <div class="row-btns"><button class="ghost" data-act="test-unlock">Unlock every level</button><span class="note">${testMode.unlocked ? 'Every level is open.' : ''}</span></div>
    <h3>Run through everything <small>${n} of ${TEST_MODULES.length} checked</small></h3><ul class="test-list">${TEST_MODULES.map(([id, name]) => tick(id, name)).join('')}</ul>
    <h3>Labors</h3><div class="row-btns"><select id="test-labor" class="pick"><option value="">Next Labor: the usual pick</option>${labors}</select><button class="start" data-act="test-labor-go">Play this Labor</button></div>
    <h3>Stepping Stones: stories of the Hellespont</h3><div class="row-btns"><select id="test-hs" class="pick"><option value="xerxes">Xerxes’ bridge of boats</option><option value="helle">Helle and the golden ram</option><option value="hero">Hero and Leander</option></select><button class="start" data-act="test-hs-go">Play it from the first stone</button></div>
    <h3>Watch an ending</h3>
    <div class="row-btns"><select id="test-end" class="pick">${ends}</select><button class="ghost" data-act="test-end-go">Note Beast Challenge ending</button></div>
    <div class="row-btns"><select id="test-ivend" class="pick">${ivEnds}</select><button class="ghost" data-act="test-ivend-go">Interval game ending</button></div>
    <div class="row-btns"><button class="start" data-act="test-end-all">Finish testing</button></div></section>`;
}

// Win the Challenge on the spot, with the chosen ending
function testChallengeEnding(key) {
  ACTIONS.challenge();
  setTimeout(() => {
    if (!game || screen !== 'challenge') return;
    game.ending = key; game.over = 'won'; game.mood = 'happy'; game.pose = 'cheer'; game.laurel = true; game.x = key === 'laurel' ? .5 : .27;
    setPhase('celebrate'); confetti(); beastSays('Hooray! You did it!'); playEnding(key); grunt('happy', 2.3);
  }, 400);
}
function testIvEnding(v) {
  const [g, key] = v.split(':');
  clearTimeout(ivTimer); seStop(); ivHush();
  iv = { game: g, phase: 'ending', level: 0, end: key, testPreview: true };
  screen = 'iv'; startStoneEnd(key);
}

window.addEventListener('DOMContentLoaded', () => Object.assign(ACTIONS, {
  'test-start'(d) { testStart(d.fresh === '1'); },
  'test-end-all'() { testEnd(); },
  'test-short'(d) { testMode.short = d.v === '1'; render(); },
  'test-unlock'() {
    for (const k of ORDER) { state.levels[k] = maxLevel(k); state.rec[k] = []; }
    ivState().openAll = true; testMode.unlocked = true; render();
  },
  'test-go'(d) { testMode.done[d.go + (d.v ? ':' + d.v : '')] = true; if (d.go === 'song') { screen = 'home'; render(); document.querySelector('.songs')?.scrollIntoView({ block: 'center' }); return; } ACTIONS[d.go]?.(d); },
  'test-labor-go'() { testMode.journey = document.getElementById('test-labor')?.value || ''; testMode.done.walk = true; ACTIONS.walk(); },
  'test-hs-go'() { testMode.cameo = document.getElementById('test-hs').value; testMode.done['iv-open:stones'] = true; audioReady(); openIv('stones'); startStones(0); testMode.cameo = ''; },
  'test-end-go'() { testChallengeEnding(document.getElementById('test-end').value); },
  'test-ivend-go'() { testIvEnding(document.getElementById('test-ivend').value); },
  'se-done': (orig => function () { if (iv?.testPreview) { seStop(); hush(); iv = null; ACTIONS.parent(); return; } return orig.call(this); })(ACTIONS['se-done']),
}));
// the checklist ticks without redrawing the page; the Labor menu remembers its pick
document.addEventListener('change', e => {
  const id = e.target.dataset?.testTick; if (id && testMode) { testMode.done[id] = e.target.checked; return; }
  if (e.target.id === 'test-labor' && testMode) testMode.journey = e.target.value;
});
