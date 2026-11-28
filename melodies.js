/* Song melodies for The Labors of Note Beast (Katie, 2026-11-28): instead of stepping up and down the whole range, Tom names the
   notes of a familiar tune, in C major and simplified (one note at a time, no rhythm, nothing sharp or flat).
   Grown-ups pick a song from a menu, or "Any song" for a different one each round (none repeats until all have been played).
   These are traditional or public-domain tunes, written out from memory, so tell Claude if one sounds wrong.
   Notes below Middle C go on the bass staff, the rest on the treble. */

const LABOR_SONGS = [
  ['twinkle', 'Twinkle, Twinkle, Little Star', 'C4 C4 G4 G4 A4 A4 G4 F4 F4 E4 E4 D4 D4 C4 G4 G4 F4 F4 E4 E4 D4 G4 G4 F4 F4 E4 E4 D4 C4 C4 G4 G4 A4 A4 G4 F4 F4 E4 E4 D4 D4 C4'],
  ['mary', 'Mary Had a Little Lamb', 'E4 D4 C4 D4 E4 E4 E4 D4 D4 D4 E4 G4 G4 E4 D4 C4 D4 E4 E4 E4 E4 D4 D4 E4 D4 C4'],
  ['buns', 'Hot Cross Buns', 'E4 D4 C4 E4 D4 C4 C4 C4 C4 C4 D4 D4 D4 D4 E4 D4 C4'],
  ['mcdonald', 'Old MacDonald Had a Farm', 'C4 C4 C4 G3 A3 A3 G3 E4 E4 D4 D4 C4 G3 C4 C4 C4 G3 A3 A3 G3 E4 E4 D4 D4 C4'],
  ['rowboat', 'Row, Row, Row Your Boat', 'C4 C4 C4 D4 E4 E4 D4 E4 F4 G4 C5 C5 C5 G4 G4 G4 E4 E4 E4 C4 C4 C4 G4 F4 E4 D4 C4'],
  ['jacques', 'Frère Jacques', 'C4 D4 E4 C4 C4 D4 E4 C4 E4 F4 G4 E4 F4 G4 G4 A4 G4 F4 E4 C4 G4 A4 G4 F4 E4 C4 C4 G3 C4 C4 G3 C4'],
  ['london', 'London Bridge Is Falling Down', 'G4 A4 G4 F4 E4 F4 G4 D4 E4 F4 E4 F4 G4 G4 A4 G4 F4 E4 F4 G4 D4 G4 E4 C4'],
  ['jingle', 'Jingle Bells', 'E4 E4 E4 E4 E4 E4 E4 G4 C4 D4 E4 F4 F4 F4 F4 F4 E4 E4 E4 E4 D4 D4 E4 D4 G4 E4 E4 E4 E4 E4 E4 E4 G4 C4 D4 E4 F4 F4 F4 F4 F4 E4 E4 E4 G4 G4 F4 D4 C4'],
  ['merry', 'We Wish You a Merry Christmas', 'G3 C4 C4 D4 C4 B3 A3 A3 A3 D4 D4 E4 D4 C4 B3 G3 G3 E4 E4 F4 E4 D4 C4 A3 G3 G3 A3 D4 B3 C4'],
  ['tannenbaum', 'O Christmas Tree', 'G3 C4 C4 C4 D4 E4 E4 E4 E4 D4 E4 F4 B3 D4 C4 G3 C4 C4 C4 D4 E4 E4 E4 E4 D4 E4 F4 B3 D4 C4 G4 G4 E4 A4 G4 G4 F4 F4 F4 D4 G4 F4 F4 E4 E4 G3 C4 C4 C4 D4 E4 E4 E4 E4 D4 E4 F4 B3 D4 C4'],
  ['spider', 'The Itsy Bitsy Spider', 'G3 C4 C4 C4 D4 E4 E4 E4 D4 C4 D4 E4 C4 E4 E4 F4 G4 G4 F4 E4 F4 G4 E4 C4 C4 D4 E4 E4 D4 C4 D4 E4 C4 G3 G3 C4 C4 C4 D4 E4 E4 E4 D4 C4 D4 E4 C4'],
  ['baa', 'Baa, Baa, Black Sheep', 'C4 C4 G4 G4 A4 A4 A4 A4 G4 F4 F4 E4 E4 D4 D4 C4 G4 G4 G4 F4 F4 F4 E4 E4 E4 D4 C4 C4 G4 G4 A4 A4 A4 A4 G4 F4 F4 E4 E4 D4 D4 C4'],
  ['yankee', 'Yankee Doodle', 'C4 C4 D4 E4 C4 E4 D4 G3 C4 C4 D4 E4 C4 B3 C4 C4 D4 E4 F4 E4 D4 C4 B3 G3 A3 B3 C4 C4'],
  ['joy', 'Ode to Joy', 'E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4 D4 D4 E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 D4 C4 C4'],
  ['saints', 'When the Saints Go Marching In', 'C4 E4 F4 G4 C4 E4 F4 G4 C4 E4 F4 G4 E4 C4 E4 D4 E4 E4 D4 C4 C4 E4 G4 G4 F4 E4 F4 G4 E4 C4 D4 C4'],
  ['oldman', 'This Old Man', 'G4 E4 G4 G4 E4 G4 A4 G4 F4 E4 D4 E4 F4 E4 F4 G4 C4 C4 C4 C4 D4 E4 F4 G4 G4 D4 D4 F4 E4 D4 C4'],
  ['weasel', 'Pop Goes the Weasel', 'C4 C4 D4 D4 E4 G4 E4 C4 G3 C4 C4 D4 D4 E4 C4 C4 C4 D4 D4 E4 G4 E4 C4 A4 D4 F4 E4 C4'],
  ['lullaby', 'Brahms’ Lullaby', 'E4 E4 G4 E4 E4 G4 E4 G4 C5 B4 A4 A4 G4 D4 E4 F4 D4 D4 E4 F4 D4 F4 B4 A4 G4 B4 C5'],
  ['birthday', 'Happy Birthday', 'G3 G3 A3 G3 C4 B3 G3 G3 A3 G3 D4 C4 G3 G3 G4 E4 C4 B3 A3 F4 F4 E4 C4 D4 C4'],
  ['lune', 'Au Clair de la Lune', 'C4 C4 C4 D4 E4 D4 C4 E4 D4 D4 C4 C4 C4 C4 D4 E4 D4 C4 E4 D4 D4 C4 D4 D4 D4 D4 A3 A3 D4 C4 B3 A3 G3 C4 C4 C4 D4 E4 D4 C4 E4 D4 D4 C4'],
  ['kumbaya', 'Kumbaya', 'C4 E4 G4 G4 G4 A4 A4 G4 C4 E4 G4 G4 G4 F4 E4 D4 C4 E4 G4 G4 G4 A4 A4 G4 F4 E4 C4 D4 D4 C4'],
  ['rhody', 'Go Tell Aunt Rhody', 'E4 E4 D4 C4 C4 D4 D4 F4 E4 D4 C4 G4 G4 F4 E4 E4 D4 C4 D4 E4 C4'],
  ['deck', 'Deck the Halls', 'G4 F4 E4 D4 C4 D4 E4 C4 D4 E4 F4 D4 E4 D4 C4 B3 C4 G4 F4 E4 D4 C4 D4 E4 C4 D4 E4 F4 D4 E4 D4 C4 B3 C4'],
  ['joyworld', 'Joy to the World', 'C5 B4 A4 G4 F4 E4 D4 C4 G4 A4 A4 B4 B4 C5 C5 B4 A4 G4 G4 F4 E4 C5 C5 B4 A4 G4 G4 F4 E4 E4 E4 E4 E4 E4 F4 G4 F4 E4 D4 D4 D4 E4 F4 E4 D4 C4 C4 A4 G4 F4 E4 F4 E4 D4 C4'],
  ['silent', 'Silent Night', 'G4 A4 G4 E4 G4 A4 G4 E4 D5 D5 B4 C5 C5 G4 A4 A4 C5 B4 A4 G4 A4 G4 E4 A4 A4 C5 B4 A4 G4 A4 G4 E4 D5 D5 F5 D5 B4 C5 E5 C5 G4 E4 G4 F4 D4 C4'],
  ['bus', 'The Wheels on the Bus', 'G3 C4 C4 C4 C4 E4 G4 E4 C4 D4 B3 G3 G4 E4 C4 G3 C4 C4 C4 C4 E4 G4 E4 C4 D4 G3 C4'],
  ['michael', 'Michael, Row the Boat Ashore', 'C4 E4 G4 E4 G4 A4 G4 E4 G4 A4 G4 E4 G4 G4 E4 F4 E4 D4 C4 D4 E4 D4 C4'],
  ['alouette', 'Alouette', 'C4 D4 E4 E4 D4 C4 D4 E4 C4 G3 C4 D4 E4 E4 D4 C4 D4 E4 C4'],
  ['grace', 'Amazing Grace', 'G3 C4 E4 C4 E4 D4 C4 A3 G3 G3 C4 E4 C4 E4 D4 G4 E4 G4 E4 G4 E4 C4 G3 A3 C4 C4 A3 G3 G3 C4 E4 C4 E4 D4 C4'],
  ['langsyne', 'Auld Lang Syne', 'G3 C4 C4 C4 E4 D4 C4 D4 E4 C4 C4 E4 G4 A4 A4 G4 E4 E4 C4 D4 C4 D4 E4 C4 A3 A3 G3 C4'],
].map(([id, title, notes]) => ({ id, title, notes: notes.split(' ') }));

// The song for this round: the one a grown-up picked, or the next of a shuffled bag so none repeats until all are played.
function pickLaborSong() {
  const ids = LABOR_SONGS.map(s => s.id);
  if (state.walkSong && ids.includes(state.walkSong)) return LABOR_SONGS.find(s => s.id === state.walkSong);
  let bag = (state.laborSongBag || []).filter(id => ids.includes(id));
  if (!bag.length) bag = ids.filter(id => id !== state.lastLaborSong);
  const id = bag[Math.floor(Math.random() * bag.length)];
  state.laborSongBag = bag.filter(x => x !== id); state.lastLaborSong = id; save();
  return LABOR_SONGS.find(s => s.id === id);
}
function songWalk() {
  const s = pickLaborSong(), steps = s.notes.map(stepOf);
  WALK_LEN = steps.length;
  return { steps, clefs: steps.map(x => x >= stepOf('C4') ? 't' : 'b'), song: s };
}
// The grown-ups' menu of songs.
function laborSongSelect() {
  return `<div class="row-btns"><label for="walk-song">Song</label><select id="walk-song" class="pick"><option value="" ${!state.walkSong ? 'selected' : ''}>Any song (a different one each time)</option>${LABOR_SONGS.map(s => `<option value="${s.id}" ${state.walkSong === s.id ? 'selected' : ''}>${esc(s.title)}</option>`).join('')}</select></div>`;
}
document.addEventListener('change', e => { if (e.target.id === 'walk-song') { state.walkSong = e.target.value || null; save(); } });
// At the end of a song round, the whole tune plays.
function playLaborSong(s) { playSeq(s.notes.map(p => ({ midi: midiOf(p), beats: .5 })), 110); }
