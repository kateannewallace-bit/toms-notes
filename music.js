/* Music theory, drawing (staff and piano as chalk SVG) and sound (a small Web Audio piano). No app state in here. */

/* ---------- pitches ---------- */
// A pitch is a string like 'C4', 'F#4' or 'Bb3'. C4 is Middle C.
const LETTERS = 'CDEFGAB';
const SEMIS = [0, 2, 4, 5, 7, 9, 11];
const parseP = p => { const m = /^([A-G])([#b]?)(\d)$/.exec(p); return { letter: m[1], acc: m[2], oct: +m[3] }; };
const stepOf = p => { const { letter, oct } = parseP(p); return oct * 7 + LETTERS.indexOf(letter); };
const midiOf = p => { const { letter, acc, oct } = parseP(p); return 12 * (oct + 1) + SEMIS[LETTERS.indexOf(letter)] + (acc === '#' ? 1 : acc === 'b' ? -1 : 0); };
const letterOf = step => LETTERS[((step % 7) + 7) % 7];
const pitchOf = step => letterOf(step) + Math.floor(step / 7);
const BLACK_NAME = { 1: 'C♯ or D♭', 3: 'D♯ or E♭', 6: 'F♯ or G♭', 8: 'G♯ or A♭', 10: 'A♯ or B♭' };
const isBlack = midi => !!BLACK_NAME[midi % 12];
const keyName = midi => isBlack(midi) ? BLACK_NAME[midi % 12] : LETTERS[SEMIS.indexOf(midi % 12)];
// The white key with this letter closest to a given key.
const nearestLetter = (letter, midi) => { const pc = SEMIS[LETTERS.indexOf(letter)], up = ((pc - midi % 12) + 12) % 12; return up <= 6 ? midi + up : midi + up - 12; };
const whiteMidi = step => 12 * (Math.floor(step / 7) + 1) + SEMIS[((step % 7) + 7) % 7];
const MIDDLE_C = 60;
const withA = l => `${'AEF'.includes(l) ? 'an' : 'a'} ${l}`;
const prettyName = p => { const { letter, acc } = parseP(p); return letter + (acc === '#' ? ' sharp' : acc === 'b' ? ' flat' : ''); };
const prettySym = p => { const { letter, acc } = parseP(p); return letter + (acc === '#' ? '♯' : acc === 'b' ? '♭' : ''); };

/* ---------- where a note sits ---------- */
// Every walk counts out from a C: Middle C first, then the next C out on that staff once the note is past it.
const CLEF = {
  t: { name: 'treble', bottom: stepOf('E4'), cs: [['C6', 'the C on the second ledger line above the staff'], ['C5', 'the C in the third space'], ['C4', 'Middle C']] },
  b: { name: 'bass', bottom: stepOf('G2'), cs: [['C2', 'the C on the second ledger line below the staff'], ['C3', 'the C in the second space'], ['C4', 'Middle C']] },
  // The two C clefs, for grown-ups to switch on: the clef's middle points at Middle C. Alto: the middle line. Tenor: the 4th line.
  a: { name: 'alto', bottom: stepOf('F3'), cs: [['C5', 'the C just above the first ledger line above the staff'], ['C3', 'the C just below the first ledger line below the staff'], ['C4', 'Middle C, on the middle line']] },
  n: { name: 'tenor', bottom: stepOf('D3'), cs: [['C5', 'the C on the first ledger line above the staff'], ['C3', 'the C just below the bottom line'], ['C4', 'Middle C, on the 4th line']] },
};
const CLEF_NAMES = { t: 'Treble clef', b: 'Bass clef', a: 'Alto clef', n: 'Tenor clef' };
const topOf = c => CLEF[c].bottom + 8;
const regionOf = (c, s) => s > topOf(c) ? 'above' : s < CLEF[c].bottom ? 'below' : 'on';
const ledgersFor = (c, s) => s > topOf(c) ? Math.floor((s - topOf(c)) / 2) : s < CLEF[c].bottom ? Math.floor((CLEF[c].bottom - s) / 2) : 0;
const onLine = (c, s) => (s - CLEF[c].bottom) % 2 === 0;
const ORD = ['', 'first', 'second', 'third', 'fourth', 'fifth'];
// A plain sentence ending: "on the second ledger line above the staff".
function describe(c, s) {
  const reg = regionOf(c, s), bottom = CLEF[c].bottom, top = topOf(c);
  if (reg === 'on') {
    const from = s - bottom;
    if (from % 2 === 0) return s === top ? 'on the top line of the staff' : s === bottom ? 'on the bottom line of the staff' : `on line ${from / 2 + 1} of the staff, counting up`;
    return `in space ${(from + 1) / 2} of the staff, counting up`;
  }
  const d = Math.abs(s - (reg === 'above' ? top : bottom)), word = reg === 'above' ? 'above' : 'below';
  if (d % 2 === 0) return `on the ${ORD[d / 2]} ledger line ${word} the staff`;
  if (d === 1) return reg === 'above' ? 'just above the top line, no ledger line needed' : 'just below the bottom line, no ledger line needed';
  return `${reg === 'above' ? 'just above' : 'just under'} the ${ORD[(d - 1) / 2]} ledger line ${word} the staff`;
}
// The C to start from, and the walk of letters from it to this note.
function walkTo(c, s) {
  // treble walks up from Middle C and bass walks down; the C clefs sit around Middle C, so they walk either way
  const outward = ([p]) => c === 't' ? s >= stepOf(p) : c === 'b' ? s <= stepOf(p) : p === 'C4' ? false : stepOf(p) > stepOf('C4') ? s >= stepOf(p) : s <= stepOf(p);
  const [p, words] = CLEF[c].cs.find(outward) || CLEF[c].cs[2];
  const mark = { s: stepOf(p), words }, dir = s >= mark.s ? 1 : -1, steps = [];
  for (let x = mark.s; ; x += dir) { steps.push(x); if (x === s) break; }
  return { mark, steps, dir };
}
function walkWords(c, s) {
  const { mark, steps, dir } = walkTo(c, s);
  if (steps.length === 1) return mark.words === 'Middle C' ? 'This is Middle C.' : `This is ${mark.words}.`;
  return `Start on ${mark.words}. Go ${dir > 0 ? 'up' : 'down'}: ${steps.slice(1).map(letterOf).join(', ')}.`;
}

// The same walk as a hint: it stops short of naming the note.
function hintWords(c, s) {
  const { mark, steps, dir } = walkTo(c, s);
  if (steps.length === 1) return `Look where it sits: ${describe(c, s)}. Try again.`;
  const between = steps.slice(1, -1).map(letterOf);
  return `Start on ${mark.words}. Go ${dir > 0 ? 'up' : 'down'}: ${[...between, '?'].join(', ')}`;
}

/* ---------- drawing the staff ---------- */
// The font draws its bass clef low: its dots center at 644 units, and they must straddle the F line at 750.
const BASS_CLEF_RAISE = (750 - 644) / 250;
const BEATS = { w: 4, 'h.': 3, h: 2, 'q.': 1.5, q: 1, e: 0.5, s: 0.25 };
const glyph = (name, x, yBase, S, cls = '', flip = false) => {
  const k = S / 250;
  return `<path class="gl ${cls}" transform="translate(${x.toFixed(1)} ${yBase.toFixed(1)}) scale(${k.toFixed(4)} ${(flip ? k : -k).toFixed(4)})" d="${GLYPHS[name].d}"/>`;
};
// A note head from the font, centered on this line or space.
const headGlyph = (name, x, y, S, cls) => {
  const [x0, y0, x1, y1] = GLYPHS[name].b, k = S / 250;
  return glyph(name, x - (x0 + x1) / 2 * k, y + (y0 + y1) / 2 * k, S, cls);
};
/* A courtesy bracket, drawn to Bravura's engraving proportions (SMuFL accidentalParensLeft/Right): 2 staff spaces tall, so a
   natural's stems poke out above and below; about half a space wide; a filled crescent, thick in the middle, fine at the tips.
   x0 = its left edge, y = the note's line or space, right = 1 for ')'. */
const accParen = (x0, y, S, right, cls = '') => {
  const X = u => (x0 + S * (right ? .56 - u : u)).toFixed(1), Y = v => (y + S * v).toFixed(1);
  return `<path class="gl ${cls}" d="M${X(.5)} ${Y(-.99)} Q${X(-.52)} ${Y(0)} ${X(.5)} ${Y(.99)} L${X(.56)} ${Y(.96)} Q${X(-.18)} ${Y(0)} ${X(.56)} ${Y(-.96)} Z"/>`;
};
// Draws one note: head, ledger lines, stem, flag, dot, and an accidental in front. Returns the svg and where the stem ends, for beaming.
function drawNote(c, x, s, d, S, Y, o = {}) {
  const y = Y(s), cls = o.cls || '', top = topOf(c), bottom = CLEF[c].bottom, mid = bottom + 4;
  let out = '';
  const lw = S * 1.05;
  for (let a = top + 2; a <= s; a += 2) out += `<line class="st-ledger" x1="${x - lw}" x2="${x + lw}" y1="${Y(a)}" y2="${Y(a)}"/>`;
  for (let a = bottom - 2; a >= s; a -= 2) out += `<line class="st-ledger" x1="${x - lw}" x2="${x + lw}" y1="${Y(a)}" y2="${Y(a)}"/>`;
  const base = (d || 'q').replace('.', '');
  out += headGlyph(base === 'w' ? 'hwhole' : base === 'h' ? 'hvoid' : 'hblack', x, y, S, `n-head ${cls}`);
  // 'n' is a courtesy natural, in parentheses: a reminder that a sharp or flat on this letter just before no longer counts (Katie, 2026-12-09)
  if (o.acc === 'n') out += accParen(x - S * 3.09, y, S, 0, cls) + glyph('natural', x - S * 2.61, y + S * .53, S, cls) + accParen(x - S * 1.59, y, S, 1, cls);
  else if (o.acc) out += glyph(o.acc === '#' ? 'sharp' : o.acc === 'b' ? 'flat' : 'natural', x - S * 2, y + S * .53, S, cls);  // the font centers these half a space above its baseline
  let stem = null;
  if (base !== 'w' && !o.noStem) {
    const up = o.up ?? s < mid;
    const sx = up ? x + S * .55 : x - S * .55;
    let end = up ? y - S * 3.4 : y + S * 3.4;
    if (up ? end > Y(mid) : end < Y(mid)) end = Y(mid);  // notes far from the staff keep their stems reaching its middle line
    if (o.stemTo != null) end = o.stemTo;
    out += `<line class="n-stem ${cls}" x1="${sx}" x2="${sx}" y1="${y}" y2="${end}" stroke-width="${S * .1}"/>`;
    stem = { x: sx, end, up };
    if (base === 's') for (const shift of [0, up ? S * .8 : -S * .8]) out += glyph('flag', sx - S * .06, (up ? end + (1009 / 250) * S : end - (1009 / 250) * S) + shift, S, cls, !up);
    if (base === 'e' && !o.beamed) out += glyph('flag', sx - S * .06, up ? end + (1009 / 250) * S : end - (1009 / 250) * S, S, cls, !up);
  }
  if (d && d.endsWith('.')) out += `<circle class="n-head ${cls}" cx="${x + S * 1.05}" cy="${(s - bottom) % 2 === 0 ? y - S / 2 : y}" r="${S * .17}"/>`;
  return { svg: out, stem };
}
// Two notes sounding together on one stem: a harmonic interval (Beastly Rhythms, Katie 2026-12-20).
// lo and hi are staff steps. A 2nd can't share a column, so its upper head sits on the right of an up stem
// and its lower head on the left of a down stem, as engravers do.
function drawDyad(c, x, lo, hi, d, S, Y, o = {}) {
  const base = (d || 'q').replace('.', ''), mid = CLEF[c].bottom + 4, cls = o.cls || '';
  const up = o.up ?? (lo + hi) / 2 < mid, second = hi - lo === 1, shift = S * 1.12;
  const hx = second && up ? x + shift : x, lx = second && !up ? x - shift : x;
  let out = drawNote(c, lx, lo, d, S, Y, { cls, noStem: true }).svg + drawNote(c, hx, hi, d, S, Y, { cls, noStem: true }).svg;
  let stem = null;
  if (base !== 'w') {
    const sx = up ? x + S * .55 : x - S * .55, from = up ? Y(lo) : Y(hi);
    let end = up ? Y(hi) - S * 3.4 : Y(lo) + S * 3.4;
    if (up ? end > Y(mid) : end < Y(mid)) end = Y(mid);
    if (o.stemTo != null) end = o.stemTo;
    out += `<line class="n-stem ${cls}" x1="${sx}" x2="${sx}" y1="${from}" y2="${end}" stroke-width="${S * .1}"/>`;
    stem = { x: sx, end, up };
    if (base === 'e' && !o.beamed) out += glyph('flag', sx - S * .06, up ? end + (1009 / 250) * S : end - (1009 / 250) * S, S, cls, !up);
  }
  return { svg: out, stem };
}
// A note you can tap to hear. it.sound overrides the written pitch, for a note changed by a key signature.
const tapNote = (svg, it, x, y, S) => `<g class="tap-note" data-play="${it.sound || it.p}"><rect class="note-hit" x="${x - S * 1.1}" y="${y - S * 1.1}" width="${S * 2.2}" height="${S * 2.2}"/>${svg}</g>`;
function drawRest(d, x, S, Y, c, cls = '') {
  const bottom = CLEF[c].bottom, midY = Y(bottom + 4), line4 = Y(bottom + 6);
  if (d === 'w') return `<rect class="n-head ${cls}" x="${x - S * .6}" y="${line4}" width="${S * 1.2}" height="${S * .5}"/>`;
  if (d === 'h') return `<rect class="n-head ${cls}" x="${x - S * .6}" y="${midY - S * .5}" width="${S * 1.2}" height="${S * .5}"/>`;
  if (d === 'q') return glyph('qrest', x - S * .7, Y(bottom) - S * -0.0, S, cls);
  return glyph('erest', x - S * .7, Y(bottom), S, cls);
}
// staff({ clef, items, S, width, time, lo, hi, live, walk, extra })
// items: { p, d, cls, acc } a note · { skip: 1 } an empty column · { r: 'q' } a rest · { bar: 1 } a bar line · { gap: 'q' } a dashed box for a missing note
// Items spread out across the width by length. lo/hi force room for that range of steps.
// An engraved time signature (Bravura figures), centered on cx: the top number fills the top half of the staff, the bottom number the bottom half.
function timeSig(t, cx, yTop, S) {
  const k = S / 250, row = (n, y) => {
    const ch = String(n).split(''), w = ch.reduce((t, c) => t + GLYPHS['ts' + c].w, 0) * k;
    let x = cx - w / 2, out = '';
    for (const c of ch) { out += glyph('ts' + c, x, y, S, 'timesig'); x += GLYPHS['ts' + c].w * k; }
    return out;
  };
  return row(t[0], yTop + S) + row(t[1], yTop + S * 3);
}
function staffSvg(o) {
  const c = o.clef || 't', S = o.S || 14, top = topOf(c), bottom = CLEF[c].bottom;
  const notes = (o.items || []).filter(i => i.p);
  const steps = notes.flatMap(i => i.p2 ? [stepOf(i.p), stepOf(i.p2)] : [stepOf(i.p)]).concat(o.lo ?? [], o.hi ?? []);
  // tight: only as much room as the clef and the notes need, for a staff that should fill its space (the Challenge sign)
  const maxS = o.tight ? Math.max(top + 2, ...steps) : Math.max(top + (c === 't' ? 3 : 0), ...steps), minS = o.tight ? Math.min(bottom - (c === 't' ? 3 : 1), ...steps) : Math.min(bottom - (c === 't' ? 4 : 0), ...steps);
  const pad = o.tight ? S * 1.1 : S * 2.2;
  const yTop = (maxS - top) / 2 * S + pad + (o.barArrows ? S * 1.6 : 0), staffH = S * 4, h = yTop + staffH + (bottom - minS) / 2 * S + pad;
  const Y = s => yTop + (top - s) * S / 2;
  const w = o.width || 300;
  const clefW = o.noClef ? S : S * 3.4;
  const timeW = o.time ? S * 3 : 0;
  let out = '';
  if (!o.noClef) out += c === 't' ? glyph('treble', 8, Y(bottom), S, 'clef') : c === 'b' ? glyph('bass', 8, Y(bottom) - S * BASS_CLEF_RAISE, S, 'clef')
    : glyph('cclef', 8, Y(c === 'n' ? bottom + 2 : bottom), S, 'clef');  // the C clef's middle sits on Middle C's line
  if (o.time) out += timeSig(o.time, clefW + S * (o.noClef ? 1.5 : 1.35), yTop, S);
  const items = o.items || [], x0 = clefW + timeW + S * 1.2 + (o.lead || 0), room = w - x0 - S * 1.4;  // lead: room for a key signature
  const weight = i => i.bar ? .35 : Math.max(.85, Math.sqrt(BEATS[i.d || i.r || i.gap || 'q'] || 1));
  const total = items.reduce((t, i) => t + weight(i), 0) || 1;
  let x = x0;
  const placed = items.map(i => { const a = weight(i) / total * room, at = o.noteX && items.length === 1 ? o.noteX : x + (i.bar ? a : o.even ? a / 2 : Math.min(a / 2, S * 1.6)); x += a; return at; });
  // eighth notes beam in pairs; a run of exactly three (like Beethoven's da-da-da) beams as one group
  const groups = new Map(), inGroup = new Set();
  for (let i = 0; i < items.length; i++) {
    if (!(items[i].p && items[i].d === 'e')) continue;
    let j = i; while (j + 1 < items.length && items[j + 1].p && items[j + 1].d === 'e' && !items[j].beamBreak) j++;  // beamBreak: 6/8 beams in threes
    const run = []; for (let k = i; k <= j; k++) run.push(k);
    if (run.length === 3) groups.set(i, run);
    else for (let k = 0; k + 1 < run.length; k += 2) groups.set(run[k], [run[k], run[k + 1]]);
    for (const g of groups.values()) g.forEach(k => inGroup.add(k));
    i = j;
  }
  const pairs = { has: i => inGroup.has(i) };
  // The staff stops at a closing bar line, so no stub of empty staff is left after the last bar (Katie, 2026-12-17: it confuses little kids)
  const last = items.at(-1), staffEnd = last?.bar ? placed.at(-1) + (last.bar === 'end' ? 3 : 0) : w - 4;
  let lines = ''; for (let i = 0; i < 5; i++) lines += `<line class="st-line" x1="4" x2="${staffEnd}" y1="${yTop + i * S}" y2="${yTop + i * S}"/>`;
  // barBlocks: a pale block of color over each bar, with white between, so a beginner can count bars like bricks (Katie, 2026-12-20)
  let blocks = '';
  if (o.barBlocks) {
    const gapW = S * .45, padY = S * .7;
    let from = x0 - S * .6, n = 0;
    items.forEach((it, i) => {
      if (!it.bar) return;
      const to = placed[i] - (it.bar === 'end' ? 5 : 0);
      blocks += `<rect class="bar-block bb${n % 4}" x="${from + gapW}" y="${yTop - padY}" width="${Math.max(4, to - from - gapW * 2)}" height="${staffH + padY * 2}" rx="${S * .5}"/>`;
      from = to; n++;
    });
  }
  out = blocks + lines + out;
  items.forEach((it, i) => {
    const at = placed[i];
    if (it.skip) return;  // an empty column, so notes line up across the two staves of a grand staff
    if (it.bar) {
      if (it.bar === 'end') out += `<line class="st-bar" x1="${at - 5}" x2="${at - 5}" y1="${yTop}" y2="${yTop + staffH}"/><rect class="n-head" x="${at - 1}" y="${yTop}" width="4" height="${staffH}"/>`;
      else out += `<line class="st-bar" x1="${at}" x2="${at}" y1="${yTop}" y2="${yTop + staffH}"/>`;
    } else if (it.r) out += drawRest(it.r, at, S, Y, c, it.cls);
    else if (it.gap) out += `<rect class="gap-box" x="${at - S * 1.1}" y="${yTop + S * .3}" width="${S * 2.2}" height="${staffH - S * .6}" rx="5"/>`;
    else if (groups.has(i)) {
      const g = groups.get(i), ss = g.map(k => stepOf(items[k].p)), mid = bottom + 4;
      const hs = g.map((k, n) => items[k].p2 ? stepOf(items[k].p2) : ss[n]), all = ss.concat(hs);
      const up = all.reduce((t, x) => t + x, 0) / all.length < mid;
      const end = up ? Math.min(...hs.map(Y)) - S * 3.2 : Math.max(...ss.map(Y)) + S * 3.2;
      const drawn = g.map((k, n) => items[k].p2 ? drawDyad(c, placed[k], ss[n], hs[n], 'e', S, Y, { cls: items[k].cls, up, stemTo: end, beamed: true })
        : drawNote(c, placed[k], ss[n], 'e', S, Y, { cls: items[k].cls, up, stemTo: end, beamed: true, acc: items[k].acc }));
      out += g.map((k, n) => tapNote(drawn[n].svg, items[k], placed[k], Y(ss[n]), S)).join('');
      const x0 = drawn[0].stem.x, x1 = drawn.at(-1).stem.x;
      out += `<rect class="n-head" x="${Math.min(x0, x1) - S * .07}" y="${up ? end : end - S * .45}" width="${Math.abs(x1 - x0) + S * .14}" height="${S * .45}"/>`;
    } else if (!pairs.has(i)) out += tapNote((it.p2 ? drawDyad(c, at, stepOf(it.p), stepOf(it.p2), it.d, S, Y, { cls: it.cls }) : drawNote(c, at, stepOf(it.p), it.d, S, Y, { cls: it.cls, acc: it.acc, noStem: it.noStem })).svg, it, at, Y(stepOf(it.p)), S);
  });
  // the walk: notes climbing from the landmark to the note, each with its letter just above it; hint mode hides the last one.
  // Every letter sits on a real notehead (Katie: floating letters confused beginners).
  if (o.walk) {
    const { steps, hide } = o.walk, tx = placed[0], gap = Math.min(S * 1.9, (tx - clefW - S * .6) / Math.max(1, steps.length - 1));
    steps.slice(0, -1).forEach((s, i) => {
      const lx = tx - (steps.length - 1 - i) * gap;
      out += drawNote(c, lx, s, 'w', S, Y, { cls: `walk-head ${i === 0 ? 'mark' : ''}` }).svg;
      out += `<text class="walk ${i === 0 ? 'mark' : ''}" x="${lx}" y="${Y(s) - S * .75}" font-size="${S * 1.05}">${letterOf(s)}</text>`;
    });
    if (hide) out += `<text class="walk q" x="${tx + S * 1.5}" y="${Y(steps[steps.length - 1]) + S * .42}" font-size="${S * 1.2}">?</text>`;
    else out += `<text class="walk final" x="${tx + S * 1.5}" y="${Y(steps[steps.length - 1]) + S * .42}" font-size="${S * 1.2}">${letterOf(steps[steps.length - 1])}</text>`;
  }
  // barArrows: a colored arrow above every bar line, labeled, for the questions that first teach what a bar line is
  if (o.barArrows) items.forEach((it, i) => {
    if (!it.bar) return;
    const bx = placed[i] - (it.bar === 'end' ? 5 : 0), y1 = yTop - S * .35, y0 = y1 - S * 2.2, hw = S * .55;
    out += `<g class="bar-arrow"><text x="${Math.min(bx, w - S * 3)}" y="${y0 - S * .45}" font-size="${S * 1.15}">bar line</text><line x1="${bx}" x2="${bx}" y1="${y0}" y2="${y1 - S * .7}"/><path d="M${bx - hw} ${y1 - S * .8}L${bx + hw} ${y1 - S * .8}L${bx} ${y1}Z"/></g>`;
  });
  if (o.extra) out += o.extra({ Y, S, x: placed, w, yTop, staffH });
  // touch questions: invisible zones over each line and space (numbered from the bottom) and the clef, to be tapped as the answer
  if (o.touch) {
    const mk = id => o.touchMarks?.[id] || '', zone = (id, x, y, zw, zh) => `<rect class="touch-zone ${mk(id)}" data-touch="${id}" x="${x}" y="${y}" width="${zw}" height="${zh}" rx="4"/>`;
    const x0 = clefW + S * .3;
    if (o.touch.includes('lines')) {
      for (let k = 1; k <= 4; k++) out += zone(`space${k}`, x0, yTop + (4 - k) * S + S * .25, w - x0 - 4, S * .5);
      for (let k = 1; k <= 5; k++) out += zone(`line${k}`, x0, yTop + (5 - k) * S - S * .25, w - x0 - 4, S * .5);
    }
    if (o.touch.includes('clef')) out += zone('clef', 2, yTop - S * 1.2, clefW - 2, staffH + S * 2.4);
  }
  if (o.parts) return { inner: out, h: Math.ceil(h), yTop, staffH, w };
  const live = o.live ? ` data-live="1" data-c="${c}" data-lo="${o.lo}" data-hi="${o.hi}" data-ytop="${yTop}" data-s="${S}"` : '';
  return `<svg class="staff ${o.cl || ''}" viewBox="0 0 ${w} ${Math.ceil(h)}"${live} role="img" aria-label="${o.label || 'Music staff'}">${out}${o.live ? `<g id="placed">${o.placed || ''}</g><rect class="live-hit" x="0" y="0" width="${w}" height="${Math.ceil(h)}"/>` : ''}</svg>`;
}
// Two staves joined by a brace and a line at the left: treble on top, bass below.
function grandSvg(o) {
  const S = o.S || 14, w = o.width || 360, L = S * 1.7;
  // tHi / bLo fix the room above and below, so a moving line of notes doesn't make the staves jump; extraT / extraB draw on each staff
  const top = staffSvg({ clef: 't', S, width: w - L, even: o.even, lead: o.lead, items: o.t || [], lo: Math.min(stepOf('C4'), o.tLo ?? Infinity, ...(o.t || []).filter(i => i.p).map(i => stepOf(i.p))), hi: o.tHi, extra: o.extraT, parts: true });
  const low = staffSvg({ clef: 'b', S, width: w - L, even: o.even, lead: o.lead, items: o.b || [], hi: Math.max(stepOf('C4'), o.bHi ?? -Infinity, ...(o.b || []).filter(i => i.p).map(i => stepOf(i.p))), lo: o.bLo, extra: o.extraB, parts: true });
  const y0 = top.yTop, y1 = top.h + low.yTop + low.staffH, [bx0, by0, bx1, by1] = GLYPHS.brace.b, ky = (y1 - y0) / (by1 - by0), kx = Math.min(ky, S * 1.25 / (bx1 - bx0));
  const brace = `<path class="gl" transform="translate(${(L - (bx1 - bx0) * kx) / 2 - bx0 * kx} ${y1}) scale(${kx.toFixed(4)} ${(-ky).toFixed(4)})" d="${GLYPHS.brace.d}"/>`;
  // touch questions: the whole of each staff, or just each clef, can be tapped as the answer
  let zones = '';
  if (o.touch) {
    const mk = id => o.touchMarks?.[id] || '', zone = (id, x, y, zw, zh) => `<rect class="touch-zone ${mk(id)}" data-touch="${id}" x="${x}" y="${y}" width="${zw}" height="${zh}" rx="6"/>`;
    if (o.touch.includes('staff')) zones += zone('staff-t', L, top.yTop - S * 1.3, w - L - 2, top.staffH + S * 2.6) + zone('staff-b', L, top.h + low.yTop - S * 1.3, w - L - 2, low.staffH + S * 2.6);
    if (o.touch.includes('clef')) zones += zone('clef-t', L + 4, top.yTop - S * 1.4, S * 3.6, top.staffH + S * 2.8) + zone('clef-b', L + 4, top.h + low.yTop - S * .6, S * 3.6, low.staffH + S * 1.2);
  }
  return `<svg class="staff grand ${o.cl || ''}" viewBox="0 0 ${w} ${top.h + low.h}" role="img" aria-label="Grand staff: treble staff on top, bass staff below">${brace}<line class="st-bar" x1="${L + 4}" x2="${L + 4}" y1="${y0}" y2="${y1}"/><g transform="translate(${L} 0)">${top.inner}</g><g transform="translate(${L} ${top.h})">${low.inner}</g>${zones}</svg>`;
}
// The note being placed on a live staff (the head only, with its ledger lines).
function placedNote(c, s, x, S, yTop, cls = 'placing') {
  const Y = v => yTop + (topOf(c) - v) * S / 2;
  return drawNote(c, x, s, 'q', S, Y, { cls, noStem: true }).svg;
}
const liveStepAt = (svg, clientY) => {
  const pt = svg.createSVGPoint(); pt.x = 0; pt.y = clientY;
  const y = pt.matrixTransform(svg.getScreenCTM().inverse()).y;
  const c = svg.dataset.c, S = +svg.dataset.s, yTop = +svg.dataset.ytop;
  const s = topOf(c) - Math.round((y - yTop) / (S / 2));
  return Math.max(+svg.dataset.lo, Math.min(+svg.dataset.hi, s));
};

/* ---------- the piano ---------- */
// from: a white-key step; whites: how many white keys show. marks: { midi: class }; star shows Middle C; letters: 'c' labels every C, 'all' labels every white key.
// Katie: never cut a group of black keys in half. A keyboard may only start or end on C, E, F or B, where nothing of a group
// is lost, so the twos and threes always show whole. Any other edge is widened by a key or two to the nearest clean one.
const CLEAN_EDGE = 'CEFB';
function wholeGroups(from, whites) {
  let a = from, z = from + whites - 1;
  while (!CLEAN_EDGE.includes(letterOf(a))) a--;
  while (!CLEAN_EDGE.includes(letterOf(z))) z++;
  return { from: a, whites: z - a + 1 };
}
function pianoSvg(o) {
  const g = wholeGroups(o.from, o.whites || 11), W = 36, H = 158, BW = 22, BH = 98, marks = o.marks || {};
  o = { ...o, from: g.from }; const whites = g.whites;
  let w = '', b = '';
  for (let i = 0; i < whites; i++) {
    const s = o.from + i, m = whiteMidi(s), x = i * W + 1, letter = letterOf(s);
    w += `<rect class="pk-w ${marks[m] || ''}" data-midi="${m}" x="${x}" y="1" width="${W - 2}" height="${H}" rx="4"/>`;
    const label = o.letters === 'all' || (o.letters === 'c' && letter === 'C') || marks[m] === 'ok';
    if (label && !o.noLabels) w += `<text class="pk-l ${letter === 'C' ? 'c' : ''}" x="${x + W / 2 - 1}" y="${H - 10}">${letter}</text>`;
    if (m === MIDDLE_C && o.star !== false) w += `<path class="pk-star" d="${starPath(x + W / 2 - 1, H - 42, 9)}"/>`;
    if (i < whites - 1 && isBlack(m + 1)) b += `<rect class="pk-b ${marks[m + 1] || ''}" data-midi="${m + 1}" x="${x + W - 1 - BW / 2}" y="1" width="${BW}" height="${BH}" rx="3"/>`;
  }
  return `<svg class="piano ${o.cl || ''}" viewBox="0 0 ${whites * W + 2} ${H + 3}" role="group" aria-label="Piano keys">${w}${b}</svg>`;
}
function starPath(cx, cy, r) {
  let d = '';
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .42 : r; d += `${i ? 'L' : 'M'}${(cx + q * Math.cos(a)).toFixed(1)} ${(cy + q * Math.sin(a)).toFixed(1)}`; }
  return d + 'Z';
}
// The first white key of a window holding this note. The note sits 5th to 7th of the 11 keys, so its letter shows only once:
// reading the letter is enough to find it, with exactly one right key.
function pianoWindow(step, r = Math.random) { return step - (4 + Math.floor(r() * 3)); }

/* ---------- sound: recordings of a real grand piano ---------- */
// Salamander Grand Piano V3 by Alexander Holm (CC BY 3.0): one recording every three notes, shifted a little for the notes between.
const PIANO_FILES = { 33: 'A1', 36: 'C2', 39: 'Ds2', 42: 'Fs2', 45: 'A2', 48: 'C3', 51: 'Ds3', 54: 'Fs3', 57: 'A3', 60: 'C4', 63: 'Ds4', 66: 'Fs4', 69: 'A4', 72: 'C5', 75: 'Ds5', 78: 'Fs5', 81: 'A5', 84: 'C6', 87: 'Ds6', 90: 'Fs6', 93: 'A6' };
// Each recording's measured distance from standard tuning (A = 440), in hundredths of a semitone. Playback corrects it, so every note is in tune with the others.
const PIANO_CENTS = { 33: 2, 36: 2.8, 39: 3.8, 42: 0.2, 45: 1.8, 48: -2.3, 51: 0.2, 54: 0.7, 57: 4.9, 60: 2.1, 63: 6.5, 66: 0.2, 69: 6.1, 72: 6.2, 75: 5.4, 78: 5.5, 81: 8.6, 84: 12.1, 87: 13, 90: 16.9, 93: 14.6 };
// How loud a played note's first moments should be at full volume, before the master volume.
const PIANO_PEAK = 0.24;
const pianoSamples = {};
let pianoStarted = false;
function loadPiano(a) {
  if (pianoStarted) return;
  pianoStarted = true;
  // the notes around Middle C load first, so they're ready soonest
  const order = Object.keys(PIANO_FILES).map(Number).sort((x, y) => Math.abs(x - 60) - Math.abs(y - 60));
  (async () => {
    for (const midi of order) {
      try {
        const data = await (await fetch(`piano/${PIANO_FILES[midi]}.mp3`)).arrayBuffer();
        const buffer = await new Promise((ok, no) => a.decodeAudioData(data, ok, no));
        // MP3s begin with a sliver of silence; skipping it keeps notes on the beat
        const ch = buffer.getChannelData(0);
        let start = 0;
        while (start < ch.length && Math.abs(ch[start]) < 0.003) start++;
        // the recordings vary in loudness, so each is scaled by how loud its first moments are, across both channels
        const other = buffer.numberOfChannels > 1 ? buffer.getChannelData(1) : ch;
        let power = 0, end = Math.min(ch.length, start + Math.floor(buffer.sampleRate * .25));
        for (let i = start; i < end; i++) { const v = (ch[i] + other[i]) / 2; power += v * v; }
        const peak = Math.max(.005, Math.sqrt(power / Math.max(1, end - start)));
        pianoSamples[midi] = { buffer, offset: start / buffer.sampleRate, gain: PIANO_PEAK / peak, cents: PIANO_CENTS[midi] || 0 };
      } catch (e) {}  // a note without its recording uses the backup tone
    }
  })();
}
// The closest recording, if it's loaded and near enough to sound natural.
function nearestSample(midi) {
  const base = midi - ((midi % 3) === 0 ? 0 : (midi % 3) === 1 ? 1 : -1);
  return pianoSamples[base] ? { sample: pianoSamples[base], shift: midi - base } : null;
}

let actx = null, masterGain = null, liveNodes = [];
let soundingUntil = 0;  // when the app's own sound has died away, so the microphone can ignore it
function audioReady() {
  if (!actx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    actx = new AC();
    masterGain = actx.createGain(); masterGain.gain.value = 0.7; masterGain.connect(actx.destination);
    loadPiano(actx);
    loadBull(actx);
    loadCounts(actx);
  }
  // an iPad can leave sound 'interrupted', not just suspended, after the microphone starts
  if (actx.state !== 'running') actx.resume();
  return actx;
}
function tone(midi, when = 0, dur = 0.9, vol = 0.6) {
  const a = audioReady();
  if (!a) return;
  soundingUntil = Math.max(soundingUntil, performance.now() + (when + Math.max(.2, dur) + .45) * 1000);
  const found = nearestSample(midi);
  if (found) {
    const t0 = a.currentTime + when + 0.01, ring = Math.max(.2, dur), src = a.createBufferSource(), env = a.createGain();
    src.buffer = found.sample.buffer;
    src.playbackRate.value = Math.pow(2, (found.shift - found.sample.cents / 100) / 12);
    env.gain.setValueAtTime(vol * found.sample.gain, t0);
    env.gain.setValueAtTime(vol * found.sample.gain, t0 + ring);
    env.gain.exponentialRampToValueAtTime(0.0001, t0 + ring + .25);  // like lifting a finger off the key
    src.connect(env); env.connect(masterGain);
    src.start(t0, found.sample.offset);
    src.stop(t0 + ring + .3);
    liveNodes.push(src);
    return;
  }
  // the backup tone, for the moment before the recordings have loaded
  const t0 = a.currentTime + when + 0.01, f = 440 * Math.pow(2, (midi - 69) / 12);
  const env = a.createGain(), lp = a.createBiquadFilter();
  lp.type = 'lowpass'; lp.frequency.value = Math.min(9000, f * 7 + 500);
  env.gain.setValueAtTime(0.0001, t0);
  env.gain.exponentialRampToValueAtTime(vol, t0 + 0.008);
  env.gain.exponentialRampToValueAtTime(vol * .45, t0 + 0.18);
  env.gain.exponentialRampToValueAtTime(0.0001, t0 + Math.max(.2, dur) + 0.25);
  env.connect(lp); lp.connect(masterGain);
  // low notes lean on their upper partials, or small speakers can't sound them
  const low = midi < 48 ? 1.6 : 1;
  [[1, 1 / low], [2, .5 * low], [3, .22 * low], [4, .11 * low], [6, .04]].forEach(([n, g]) => {
    const os = a.createOscillator(), og = a.createGain();
    os.type = 'sine'; os.frequency.value = f * n * (1 + .0003 * n); og.gain.value = g * .5;
    os.connect(og); og.connect(env);
    os.start(t0); os.stop(t0 + Math.max(.2, dur) + 0.3);
    liveNodes.push(os);
  });
  if (liveNodes.length > 200) liveNodes = liveNodes.slice(-100);
}
// Note Beast's sounds are real bulls, from Freesound (all CC0), trimmed and level-matched:
// wrong notes get a Hereford bull's loud bellow (827111 by TheKingOfGeeks360); right notes take turns through five
// shorter bellows from a Yellowstone bison (519594 by Nivatius) and Angus cattle (813363 by NickTayloe).
const BELLOWS = { sad: ['bellow-sad'], happy: ['bellow-happy-1', 'bellow-happy-2', 'bellow-happy-3', 'bellow-happy-4', 'bellow-happy-5'] };
const bellowBuffers = { sad: [], happy: [] };
let happyTurn = 0;
function loadBull(a) {
  for (const [kind, names] of Object.entries(BELLOWS)) names.forEach((n, i) => {
    fetch(`sounds/${n}.m4a`).then(r => r.arrayBuffer()).then(d => new Promise((ok, no) => a.decodeAudioData(d, ok, no))).then(b => { bellowBuffers[kind][i] = b; }).catch(() => {});
  });
}
// 'happy' plays the next success bellow in turn; 'sad' plays the Hereford bellow.
// Until they've loaded, a made-up grunt stands in: two quick rising grunts, or one long sinking groan.
// Either plays alongside other sounds and never stops them.
// Theseus's sword: a whoosh through the air, then a ringing clang and a thump.
function slash(when = 0) {
  const a = audioReady();
  if (!a) return;
  const t0 = a.currentTime + when + .02;
  const n = a.createBuffer(1, Math.ceil(a.sampleRate * .35), a.sampleRate), d = n.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const src = a.createBufferSource(), bp = a.createBiquadFilter(), g = a.createGain();
  src.buffer = n; bp.type = 'bandpass'; bp.Q.value = 2;
  bp.frequency.setValueAtTime(500, t0); bp.frequency.exponentialRampToValueAtTime(3000, t0 + .3);
  g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(.5, t0 + .22); g.gain.exponentialRampToValueAtTime(.0001, t0 + .34);
  src.connect(bp); bp.connect(g); g.connect(masterGain); src.start(t0);
  // the clang: a few bright, unrelated tones that ring and fade, like metal
  const t1 = t0 + .32;
  for (const [f, v] of [[1870, .16], [2630, .1], [3410, .07]]) {
    const os = a.createOscillator(), og = a.createGain();
    os.type = 'sine'; os.frequency.value = f;
    og.gain.setValueAtTime(.0001, t1); og.gain.exponentialRampToValueAtTime(v, t1 + .005); og.gain.exponentialRampToValueAtTime(.0001, t1 + .7);
    os.connect(og); og.connect(masterGain); os.start(t1); os.stop(t1 + .75); liveNodes.push(os);
  }
  // the thump as he hits the ground
  const os = a.createOscillator(), og = a.createGain(), t2 = t0 + 1.1;
  os.type = 'sine'; os.frequency.setValueAtTime(110, t2); os.frequency.exponentialRampToValueAtTime(40, t2 + .3);
  og.gain.setValueAtTime(.0001, t2); og.gain.exponentialRampToValueAtTime(.8, t2 + .01); og.gain.exponentialRampToValueAtTime(.0001, t2 + .4);
  os.connect(og); og.connect(masterGain); os.start(t2); os.stop(t2 + .45);
  liveNodes.push(src, os);
  soundingUntil = Math.max(soundingUntil, performance.now() + (when + 1.7) * 1000);
}
// An oar dipping into the water: a soft splash of noise and a low plunk, for each right answer in Walking Up and Down.
function splash(when = 0) {
  const a = audioReady();
  if (!a) return;
  const t0 = a.currentTime + when + .01, len = .55;
  const n = a.createBuffer(1, Math.ceil(a.sampleRate * len), a.sampleRate), d = n.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const src = a.createBufferSource(), bp = a.createBiquadFilter(), g = a.createGain();
  src.buffer = n; bp.type = 'bandpass'; bp.Q.value = .9;
  bp.frequency.setValueAtTime(1800, t0); bp.frequency.exponentialRampToValueAtTime(500, t0 + len);
  g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(.45, t0 + .03); g.gain.exponentialRampToValueAtTime(.0001, t0 + len);
  src.connect(bp); bp.connect(g); g.connect(masterGain); src.start(t0);
  const os = a.createOscillator(), og = a.createGain();
  os.type = 'sine'; os.frequency.setValueAtTime(260, t0); os.frequency.exponentialRampToValueAtTime(120, t0 + .18);
  og.gain.setValueAtTime(.0001, t0); og.gain.exponentialRampToValueAtTime(.35, t0 + .01); og.gain.exponentialRampToValueAtTime(.0001, t0 + .22);
  os.connect(og); og.connect(masterGain); os.start(t0); os.stop(t0 + .25);
  liveNodes.push(src, os);
  soundingUntil = Math.max(soundingUntil, performance.now() + (when + len + .2) * 1000);
}
// The Hydra's gulp: two quick, low, swallowing blips, then a little burp of a bellow.
function gulp(when = 0) {
  const a = audioReady();
  if (!a) return;
  [0, .22].forEach((dt, i) => {
    const t = a.currentTime + when + .02 + dt, os = a.createOscillator(), g = a.createGain();
    os.type = 'sine'; os.frequency.setValueAtTime(i ? 260 : 340, t); os.frequency.exponentialRampToValueAtTime(70, t + .18);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.7, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .2);
    os.connect(g); g.connect(masterGain); os.start(t); os.stop(t + .22); liveNodes.push(os);
  });
  soundingUntil = Math.max(soundingUntil, performance.now() + (when + .7) * 1000);
}
// A big, sulky sigh: a breath in, then a long breath out that sinks, with a low grumble under it.
function sigh(when = 0) {
  const a = audioReady();
  if (!a) return;
  const t0 = a.currentTime + when + .02, len = 2.1;
  const noise = a.createBuffer(1, Math.ceil(a.sampleRate * len), a.sampleRate), d = noise.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const src = a.createBufferSource(), bp = a.createBiquadFilter(), g = a.createGain();
  src.buffer = noise;
  bp.type = 'bandpass'; bp.Q.value = 1.6;
  bp.frequency.setValueAtTime(700, t0); bp.frequency.linearRampToValueAtTime(1300, t0 + .4);   // in...
  bp.frequency.setValueAtTime(1100, t0 + .55); bp.frequency.exponentialRampToValueAtTime(380, t0 + len);  // ...and out
  g.gain.setValueAtTime(.0001, t0);
  g.gain.exponentialRampToValueAtTime(.12, t0 + .35); g.gain.exponentialRampToValueAtTime(.02, t0 + .5);
  g.gain.exponentialRampToValueAtTime(.55, t0 + .75); g.gain.setValueAtTime(.5, t0 + 1.1);
  g.gain.exponentialRampToValueAtTime(.0001, t0 + len);
  src.connect(bp); bp.connect(g); g.connect(masterGain); src.start(t0); src.stop(t0 + len);
  // the grumble: a low, soft "hmmm" that slides down under the breath out
  const os = a.createOscillator(), lp = a.createBiquadFilter(), hg = a.createGain();
  os.type = 'sawtooth'; os.frequency.setValueAtTime(150, t0 + .6); os.frequency.exponentialRampToValueAtTime(85, t0 + len);
  lp.type = 'lowpass'; lp.frequency.value = 420;
  hg.gain.setValueAtTime(.0001, t0 + .6); hg.gain.exponentialRampToValueAtTime(.09, t0 + .85); hg.gain.exponentialRampToValueAtTime(.0001, t0 + len);
  os.connect(lp); lp.connect(hg); hg.connect(masterGain); os.start(t0 + .6); os.stop(t0 + len);
  liveNodes.push(src, os);
  soundingUntil = Math.max(soundingUntil, performance.now() + (when + len + .3) * 1000);
}
function grunt(kind, when = 0) {
  if (hearing() && !roaring) return roarAtPiano(() => grunt(kind, 0));
  const a = audioReady();
  if (!a) return;
  const happy = kind === 'happy';
  const loaded = bellowBuffers[happy ? 'happy' : 'sad'].filter(Boolean);
  if (loaded.length) {
    const buf = happy ? loaded[happyTurn++ % loaded.length] : loaded[0];
    const t0 = a.currentTime + when + .01, src = a.createBufferSource(), g = a.createGain();
    src.buffer = buf; g.gain.value = .85;  // a touch under the piano, so Tom's note stays the main sound
    src.connect(g); g.connect(masterGain); src.start(t0);
    liveNodes.push(src);
    soundingUntil = Math.max(soundingUntil, performance.now() + (when + buf.duration + .3) * 1000);
    return;
  }
  const parts = happy ? [[0, .16, 105, 128], [.2, .24, 120, 150]] : [[0, .75, 112, 70]];
  soundingUntil = Math.max(soundingUntil, performance.now() + (when + 1.2) * 1000);
  for (const [start, len, f0, f1] of parts) {
    const t0 = a.currentTime + when + start + .01, os = a.createOscillator(), lp = a.createBiquadFilter(), g = a.createGain();
    os.type = 'sawtooth';
    os.frequency.setValueAtTime(f0, t0);
    os.frequency.linearRampToValueAtTime(f1, t0 + len);
    lp.type = 'lowpass'; lp.frequency.value = happy ? 900 : 650; lp.Q.value = 4;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(.3, t0 + .03);
    g.gain.setValueAtTime(.3, t0 + len * .6);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + len);
    os.connect(lp); lp.connect(g); g.connect(masterGain);
    os.start(t0); os.stop(t0 + len + .05);
    liveNodes.push(os);
    // the breath: a short hiss of noise through the same muffled voice
    const n = Math.floor(a.sampleRate * len), buf = a.createBuffer(1, n, a.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * .35;
    const src = a.createBufferSource(), bp = a.createBiquadFilter(), ng = a.createGain();
    src.buffer = buf; bp.type = 'bandpass'; bp.frequency.value = 500; bp.Q.value = .8;
    ng.gain.setValueAtTime(.14, t0); ng.gain.exponentialRampToValueAtTime(0.0001, t0 + len);
    src.connect(bp); bp.connect(ng); ng.connect(masterGain);
    src.start(t0); src.stop(t0 + len);
    liveNodes.push(src);
  }
}
function hush() { for (const n of liveNodes) { try { n.stop(); } catch (e) {} } liveNodes = []; clearSeqTimers(); soundingUntil = Math.min(soundingUntil, performance.now() + 300); }
let seqTimers = [];
const clearSeqTimers = () => { seqTimers.forEach(clearTimeout); seqTimers = []; };
// One metronome tick. The first beat of each bar is higher, so the bar can be felt.
function click(when = 0, accent = false) {
  const a = audioReady();
  if (!a) return;
  soundingUntil = Math.max(soundingUntil, performance.now() + (when + .3) * 1000);
  const t0 = a.currentTime + when + 0.01, os = a.createOscillator(), g = a.createGain();
  os.type = 'square'; os.frequency.value = accent ? 1760 : 1175;
  g.gain.setValueAtTime(accent ? .22 : .14, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + .04);
  os.connect(g); g.connect(masterGain);
  os.start(t0); os.stop(t0 + .05);
  liveNodes.push(os);
}
// A voice counting the beats: one short clip per number, made with macOS's Samantha voice (say -v Samantha -r 200),
// scheduled on the beat through Web Audio, since live speech on an iPad starts too late to keep time.
const COUNT_WORDS = ['one', 'two', 'three', 'four', 'five', 'six', 'and'];
const countBuffers = [];
function loadCounts(a) {
  COUNT_WORDS.forEach((w, i) => fetch(`sounds/count-${w}.m4a`).then(r => r.arrayBuffer()).then(d => new Promise((ok, no) => a.decodeAudioData(d, ok, no))).then(b => { countBuffers[i] = b; }).catch(() => {}));
}
function countWord(n, when = 0) {
  const a = audioReady(), b = countBuffers[n - 1];
  if (!a) return;
  if (!b) return click(when, n === 1);  // not loaded yet: a tick stands in
  const src = a.createBufferSource(), g = a.createGain(), t0 = a.currentTime + when + .01;
  src.buffer = b; g.gain.value = 1.1;
  src.connect(g); g.connect(masterGain); src.start(t0);
  liveNodes.push(src);
  soundingUntil = Math.max(soundingUntil, performance.now() + (when + .5) * 1000);
}
// Plays [{ midi, beats, vol }]; rests have no midi. onNote(i) fires as each one sounds.
// With metro, a metronome counts in for a bar and keeps ticking under the music, so lengths can be heard against the beat.
// metro.tail adds a full bar of ticks after the bar the music ends in, so the beat carries on past the last note.
// metro.count: a voice counts 1, 2, 3… in each bar instead of the ticks; metro.ands adds "and" halfway through each beat.
function playSeq(list, bpm = 96, onNote, metro) {
  hush();
  const beat = 60 / bpm, perBar = metro?.perBar || 4, lead = metro ? perBar * beat : 0;
  let t = lead;
  list.forEach((n, i) => {
    const play = n.reed ? reedTone : tone, len = n.len ?? n.beats * beat * (n.reed ? .86 : .92);
    if (n.midi != null) play(n.midi, t, len, n.vol ?? .6);
    if (n.midi2 != null) play(n.midi2, t, len, n.vol ?? .6);
    if (onNote) seqTimers.push(setTimeout(() => onNote(i), t * 1000));
    t += n.beats * beat;
  });
  if (metro) {
    const bars = Math.ceil(t / beat / perBar - .001) + (metro.tail ? 1 : 0);
    for (let b = 0; b < bars * perBar; b++) metro.count ? (countWord(b % perBar + 1, b * beat), metro.said?.(b % perBar + 1, b * beat)) : metro.hit ? metro.hit(b * beat, b % perBar === 0, b) : click(b * beat, b % perBar === 0);
    if (metro.ands) for (let b = 0; b < bars * perBar; b++) { countWord(7, (b + .5) * beat); metro.said?.(7, (b + .5) * beat); }
  }
  if (onNote) seqTimers.push(setTimeout(() => onNote(-1), t * 1000));
  return t;
}
const playP = (p, beats = 1.4) => playSeq([{ midi: midiOf(p), beats, len: beats }]);
