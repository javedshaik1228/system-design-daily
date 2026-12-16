// TYPE. Android gives a widget no font of its own, so each text is drawn from the outlines of font.js.
let FS = 1; // the person's text size, set at the start of render
const CUT = {}, cut = c => CUT[c] ??= (GLYPHS[c]?.[1].match(/[MLCQZ][^MLCQZ]*/g) ?? []).map(s => [s[0], (s.slice(1).match(/-?\d+/g) ?? []).map(Number)]);
const widthOf = (text, size) => [...text].reduce((w, c) => w + (GLYPHS[c]?.[0] ?? 240), 0) * size / 400;
const wrap = (text, size, room) => { const out = []; let line = ""; for (const w of text.split(" ")) { const more = line ? line + " " + w : w; if (line && widthOf(more, size) > room) { out.push(line); line = w; } else line = more; } return [...out, line]; };
// Draws 1 line. y is the base line. A path takes 200 steps at most, so a long line has several.
const set = (d, text, x, y, size, color) => {
  const k = size / 40, put = path => path && d.scale(0.1, 0.1, Offset(0, 0), () => d.drawPath({ path: Path(path), color })); // in tenths, to keep the paths short
  x *= 10; y *= 10; let path = "", n = 0;
  for (const c of text) { const steps = cut(c); if (n + steps.length > 190) { put(path); path = ""; n = 0; } for (const [op, a] of steps) path += op + a.map((v, i) => Math.round(v * k + (i % 2 ? y : x))).join(" "); n += steps.length; x += (GLYPHS[c]?.[0] ?? 240) * k; }
  put(path);
};
const leadOf = size => Math.round(size * (size > 16 ? 1.22 : 1.34) * FS);
// A text. With more.room it wraps to that width, else it is 1 line.
const say = (text, size, color, m = M, more = {}) => {
  const words = String(text), z = size * FS, lines = more.room ? wrap(words, z, more.room) : [words], lead = leadOf(size);
  return Canvas(m.size(more.room ?? Math.ceil(widthOf(words, z)) + 1, lines.length * lead).semantics({ contentDescription: words }), d => lines.forEach((line, i) => set(d, line, 0, lead * (i + 0.5) + z * 0.35, z, color)));
};
const high = (text, size, room) => wrap(text, size * FS, room).length * leadOf(size);
const fitSize = (text, room, most, sizes) => sizes.find(s => Math.max(...text.split(" ").map(w => widthOf(w, s * FS))) <= room && high(text, s, room) <= most) ?? sizes[sizes.length - 1];
