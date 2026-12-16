// Builds the one-widget version: cards/*.json (the blogs, which the widget loads) and dist/online (the widget).
//   node build-online.mjs                      build all
//   node build-online.mjs --only <id> <dir>    a widget that starts on this blog, for a look at its drawing
import fs from "node:fs";
import crypto from "node:crypto";
import { restyle, inkOf, iconInk, PAPERS, INKS as INKS_OF_GUIDE } from "./online/style.mjs";

const here = new URL("./", import.meta.url);
const read = path => fs.readFileSync(new URL(path, here), "utf8");
const LIMIT = 65536, STEPS = 250;

// 1. Collect the blogs. Those of the 2 offline widgets come first.
const WEIGHTS = { Normal: "Normal", Medium: "Medium", SemiBold: "SemiBold", Bold: "Bold" };
const INKS = { INK: "#1E2A40", RED: "#C7303B", BLUE: "#1F4FC4", GREEN: "#0D7A5F" };
const scenesOf = path => new Function(...Object.keys(WEIGHTS), ...Object.keys(INKS), read(path) + "; return SCENES;")(...Object.values(WEIGHTS), ...Object.values(INKS));
const REDRAWN = {
  joins: g => {
    const pair = (x, y, tint, name, keep, what) => { g.box(x, y, 169, 132, tint, 14); g.text(name, x + 84, y + 16, 150, 15, "Bold", INKS.INK, "c", 1); g.venn(x + 84, y + 66, keep); g.text(what, x + 84, y + 115, 156, 13, "Medium", INKS.INK, "c", 1); };
    [["Users", 20, "#5B8DF6"], ["Orders", 114, "#F2A05F"], ["Match in both", 214, "#12806B"]].forEach(([name, x, color]) => { g.dot(x, 13, 7, color); g.text(name, x + 12, 13, name.length * 9, 13, "SemiBold", INKS.INK, "l", 1); });
    pair(0, 32, "#D3F3E3", "Inner", "", "Only the pairs"); pair(177, 32, "#D5E2FF", "Left", "a", "All users"); pair(0, 172, "#FFE7CF", "Right", "b", "All orders"); pair(177, 172, "#E9DDFF", "Full", "ab", "Everything stays");
  },
};
const blogs = [];
for (const n of [1, 2]) {
  const { CARDS } = await import(new URL(`widgets/${n}/cards.mjs`, here)), scenes = { ...scenesOf(`widgets/${n}/scenes.js`), ...REDRAWN };
  CARDS.forEach(card => blogs.push({ id: card.scene === "index" ? "db-index" : card.scene, ...card, draw: scenes[card.scene] }));
}
for (const name of fs.readdirSync(new URL("topics/", here)).filter(x => x.endsWith(".mjs")).sort()) blogs.push(...(await import(new URL("topics/" + name, here))).default);

// 2. Turn each drawing into data: a list of steps.
const tidy = x => typeof x === "number" ? Math.round(x * 10) / 10 : Array.isArray(x) ? x.map(tidy) : x;
const NAMED = { ...INKS_OF_GUIDE }; for (const [name, [paper, shade]] of Object.entries(PAPERS)) { NAMED[name] = paper; NAMED[name + "2"] = shade; } // "blue", "mist", "mist2"
// The true widths of the letters, as in online/type.js.
const GLYPHS = new Function(read("online/font.js") + "; return GLYPHS;")();
const widthOf = (text, size) => [...text].reduce((w, c) => w + (GLYPHS[c]?.[0] ?? 240), 0) * size / 400;
const linesOf = (text, size, width) => { let n = 1, line = ""; for (const w of text.split(" ")) { const more = line ? line + " " + w : w; if (line && widthOf(more, size) > width) { n++; line = w; } else line = more; } return n; };
const record = draw => {
  const steps = [], g = { s: 1, sx: 1, sy: 1 };
  for (const name of ["box", "frame", "dot", "line", "shape", "icon", "text", "arrow", "venn"]) g[name] = (...a) => { steps.push([name, ...tidy(a)].map((x, i) => x === "sign" ? "signpost" : i > 1 && typeof x === "string" && NAMED[x] ? NAMED[x] : x)); };
  // Short forms for the topics files. Colors by name: an ink, or a paper ("mist") and its shade ("mist2").
  g.paper = name => g.box(0, 0, 346, 304, name, 14);
  g.floor = (y, color) => { g.box(0, y, 346, 304 - y, color, 14); g.box(0, y, 346, 20, color, 0); };
  g.t = (text, x, y, w, color = "ink", size = 13, align = "c") => g.text(text, x, y, w, size, "Medium", color, align, linesOf(text, size, w));
  g.l = (text, x, y, w, color, size = 13) => { const bare = text.trimStart(), shift = (text.length - bare.length) * size * 0.5; g.t(bare, x + shift, y, w - shift, color, size, "l"); };
  g.head = (text, color = "ink") => g.text(text, 173, 20, 330, 15, "Bold", color, "c", 1);
  g.foot = (text, color = "ink") => g.text(text, 173, 287, 334, 13, "Medium", color, "c", 1);
  g.tag = (text, x, y, w, h, color, ink = "ink", size = 13, r = 8) => { g.box(x, y, w, h, color, r); g.t(text, x + w / 2, y + h / 2, w - 4, ink, size); };
  draw(g);
  return restyle(steps);
};

// 3. Test each blog.
// A heading stays a text, a paragraph becomes the list of its sentences.
const sentences = list => list.map(x => x.startsWith("# ") ? x.slice(2) : x.split(/(?<=[.?!:]["']?) (?=["'A-Z0-9])/));
const iconText = read("engine/top.js") + read("engine/extra-icons.js").replace("  sign:", "  signpost:") + read("online/icons.js");
const icons = new Set([...iconText.matchAll(/^  (\w+): d =>/gm)].map(m => m[1]).concat("house2", "house3")), faults = [], hints = [], seen = new Set(), titles = new Set();
// Finds words that lie on each other, on an icon, on a line, or half on the edge of a shape.
const wrapped = (text, size, width) => { const out = []; let line = ""; for (const w of text.split(" ")) { const more = line ? line + " " + w : w; if (line && widthOf(more, size) > width) { out.push(line); line = w; } else line = more; } return [...out, line]; };
const overlaps = steps => {
  const out = [], rects = steps.map(([name, ...a], i) => {
    if (name === "text") { const [t, x, y, w, size = 13, , , align = "c"] = a, lines = wrapped(t, size, w), wide = Math.max(...lines.map(l => widthOf(l, size))), high = (lines.length - 1) * size * 1.28 + size * 0.8; return { i, t, l: align === "l" ? x : x - wide / 2, r: align === "l" ? x + wide : x + wide / 2, top: y - high / 2, bottom: y + high / 2 }; }
    return null;
  }).filter(Boolean);
  const hit = (a, b, gap = 0) => a.l < b.r - gap && b.l < a.r - gap && a.top < b.bottom - gap && b.top < a.bottom - gap, within = (a, b, gap = 1.5) => a.l >= b.l - gap && a.r <= b.r + gap && a.top >= b.top - gap && a.bottom <= b.bottom + gap;
  const crosses = ([x1, y1], [x2, y2], q) => { for (let k = 0; k <= 40; k++) { const x = x1 + (x2 - x1) * k / 40, y = y1 + (y2 - y1) * k / 40; if (x > q.l + 1 && x < q.r - 1 && y > q.top + 1 && y < q.bottom - 1) return true; } return false; };
  rects.forEach((q, n) => {
    if (q.l < 2 || q.r > 344 || q.top < 0 || q.bottom > 304) out.push(`"${q.t}" leaves the field`);
    rects.slice(n + 1).forEach(o => { if (hit(q, o, -2)) out.push(`"${q.t}" lies on "${o.t}"`); });
    const shape = ([name, ...a]) => name === "box" ? { l: a[0], top: a[1], r: a[0] + a[2], bottom: a[1] + a[3] } : name === "dot" ? { l: a[0] - a[2], r: a[0] + a[2], top: a[1] - a[2], bottom: a[1] + a[2] } : name === "shape" ? { l: Math.min(...a[0].map(p => p[0])), r: Math.max(...a[0].map(p => p[0])), top: Math.min(...a[0].map(p => p[1])), bottom: Math.max(...a[0].map(p => p[1])) } : null;
    const last = steps.reduce((k, s, i) => { const z = shape(s); return z && s[0] !== "shape" && within(q, z) ? i : k; }, -1);
    steps.forEach((s, i) => {
      if (s[0] === "icon") { const [, x, y, z] = s.slice(0); const h = s[4] * 0.4, c = { l: s[2] - h, r: s[2] + h, top: s[3] - h, bottom: s[3] + h }; if (hit(q, c, 1)) out.push(`"${q.t}" lies on the icon ${s[1]}`); return; }
      if (i <= last) return;
      const z = shape(s), tone = s[0] === "dot" ? s[4] : s[5];
      if (s[0] === "box" && (Math.min(s[3], s[4]) <= 2 || (last >= 0 && tone === (steps[last][0] === "dot" ? steps[last][4] : steps[last][5])))) return; // a thin line, or the same color as the ground
      if (s[0] === "dot") { const near = Math.hypot(Math.max(q.l - s[1], 0, s[1] - q.r), Math.max(q.top - s[2], 0, s[2] - q.bottom)), far = Math.hypot(Math.max(Math.abs(q.l - s[1]), Math.abs(q.r - s[1])), Math.max(Math.abs(q.top - s[2]), Math.abs(q.bottom - s[2]))); if (near < s[3] - 1 && far > s[3] + 1) out.push(`"${q.t}" lies half on a dot`); return; }
      if (z && s[0] !== "shape" && hit(q, z, 1.5) && !within(q, z)) out.push(`"${q.t}" lies half on a ${s[0]} at ${Math.round(z.l)}, ${Math.round(z.top)}`);
      if (s[0] === "line" && (s[3] ?? 2) >= 1 && s[1].some((p, k) => k && crosses(s[1][k - 1], p, q))) out.push(`a line runs through "${q.t}"`);
      if (s[0] === "arrow" && crosses([s[1], s[2]], [s[3], s[4]], q)) out.push(`an arrow runs through "${q.t}"`);
    });
  });
  return [...new Set(out)];
};
const words = list => list.join(" ").split(/\s+/).length;
for (const b of blogs) {
  const bad = (what, soft) => (soft ? hints : faults).push(`${b.id}: ${what}`);
  b.steps = record(b.draw);
  if (seen.has(b.id) || titles.has(b.t)) bad("the id or title is there twice");
  seen.add(b.id); titles.add(b.t);
  if (b.id === "index") bad("index.json is the list of the blogs");
  if (!/^[a-z0-9-]+$/.test(b.id)) bad("the id has other signs than a-z, 0-9 and -");
  for (const x of [b.t, b.idea, ...b.lanes.map(l => l[0]), ...b.steps.filter(s => s[0] === "text").map(s => s[1]), ...b.read, ...b.ask]) { const odd = [...x].filter(c => !GLYPHS[c]); if (odd.length) bad(`no letter shape for ${[...new Set(odd)].join(" ")}`); }
  if (widthOf(b.t, 17) > 298) bad(`the title is ${Math.round(widthOf(b.t, 17))} wide, 298 at most`);
  if (b.t.split(" ").some(x => x.length > 12)) bad("a word of the title has over 12 letters");
  for (const x of sentences([...b.read, ...b.ask]).flat()) if (x.length > 230) bad(`a sentence has ${x.length} letters: ${x.slice(0, 50)}`);
  if (b.lanes.length !== 3 || b.lanes.some(l => !["blue", "amber", "green", "pink"].includes(l[1]) || !icons.has(l[2] === "sign" ? "signpost" : l[2]))) bad("lanes");
  if (b.lanes.some(l => l[0].length > 30)) bad("a lane has over 30 letters");
  for (const [name, ...a] of b.steps) {
    if (name === "icon" && !icons.has(a[0])) bad("no icon " + a[0]);
    if (name === "text") { const [t, , , w, size = 13, , , , lines = 2] = a, need = linesOf(t, size, w); if (need > lines) bad(`"${t}" needs ${need} lines of ${w}`); if (Math.max(...t.split(" ").map(x => widthOf(x, size))) > w) bad(`a word of "${t}" is wider than ${w}`); if (size < 12) bad(`"${t}" is too small`); }
    if (name === "dot" || name === "box" || name === "icon") { const x = name === "icon" ? a[1] : a[0], y = name === "icon" ? a[2] : a[1]; if (x < 0 || x > 346 || y < 0 || y > 304 || (name === "box" && (x + a[2] > 346.5 || y + a[3] > 304.5))) bad(`${name} at ${x}, ${y} leaves the field`); }
  }
  overlaps(b.steps).forEach(x => bad(x));
  // TalkBack reads all words of a drawing: none may repeat another one.
  const said = b.steps.filter(s => s[0] === "text").map(s => " " + s[1].toLowerCase().replace(/[^a-z0-9]+/g, " ").trim() + " ");
  said.forEach((x, i) => { if (said.indexOf(x) === i && x.trim().length > 2 && said.filter((y, j) => j !== i && y.includes(x)).length > 1) bad(`the words "${x.trim()}" stand in 3 texts`, true); });
  for (const w of [...b.read, ...b.ask].join(" ").split(/[\s-]+/)) if (w.replace(/[^A-Za-z]/g, "").length > 14) bad(`the word ${w} is too long for a narrow card`, !/^[A-Za-z]+[.,:;!?]?$/.test(w));
  said.forEach((x, i) => { if (said.indexOf(x) !== i && x.trim().length > 3) bad(`"${x.trim()}" stands there twice`, true); });
  if (b.steps.length > STEPS) bad(`${b.steps.length} steps`);
  if (words(b.read) < 220) bad(`the long read has only ${words(b.read)} words`);
  if (words(b.ask) < 60) bad(`the interview has only ${words(b.ask)} words`);
}
if (hints.length && process.argv.includes("--hints")) console.log(hints.join("\n"));
if (faults.length) { console.log(faults.join("\n")); if (!process.argv.includes("--only")) process.exit(1); }

const dataOf = b => ({ t: b.t, p: b.p, idea: b.idea.replace(/([^.])\.$/, "$1"), lanes: b.lanes.map(l => [l[0], l[1], l[2] === "sign" ? "signpost" : l[2]]), draw: b.steps, read: sentences(b.read), ask: sentences(b.ask) });
const version = b => crypto.createHash("sha256").update(JSON.stringify(dataOf(b))).digest("hex").slice(0, 6);
const list = blogs.map(b => [b.id, b.t, version(b)]);

// 4. The widget: the first blogs stand in the code, so it is never empty.
const widget = starters => {
  let top = read("engine/top.js");
  top = top.slice(top.indexOf("const DAY")).replace(/^const placeOf.*\n/m, "");
  const at = top.indexOf("\n};\nconst picture");
  top = top.slice(0, at) + "\n" + read("engine/extra-icons.js").replace("  sign:", "  signpost:") + read("online/icons.js") + "};" + top.slice(at + 3);
  // The icons take the inks of the guide, the card its paper and ink.
  const split = top.indexOf("// COLORS"); top = top.slice(0, split).replace(/#[0-9A-Fa-f]{6}/g, iconInk) + top.slice(split);
  top = top.replace(/^const K = .*$/m, read("online/card.js").trimEnd()).replace(/^const LANE = .*\n/m, "");
  // card.js uses say(), so its helpers stand after it.
  const card = top.match(/^const folio[\s\S]*?^const tabKey.*$/m)[0]; top = top.replace(card + "\n", "").replace("// SCENES.", card + "\n\n// SCENES.");
  // The texts of the offline widgets go, those of type.js come.
  top = top.replace(/^const (say|linesOf|high|fitSize) = .*\n/gm, "").replace(/^    text: \(words.*$/m, read("online/label.js").trimEnd()).replace("say(text, 15, SemiBold)", "say(text, 15, lit ? K.onAccent : K.ink)")
    .replace("return CompositionLocalProvider(", "over.push(Canvas(M.size(w, h), d => labels.forEach(f => f(d))));\n  return CompositionLocalProvider(").replace("under = [], over = [];", "under = [], over = [], labels = [];");
  top = top.replace("    dot: (x, y, r, color)", read("online/venn.js").replace(/#[0-9A-Fa-f]{6}/g, inkOf) + "    dot: (x, y, r, color)");
  return [
    "// System design blogs with a drawing each, a long read and an interview view. The first stand here, the others come from the repo.",
    "// Topics and page numbers come from the person's PDF; words and drawings are new.",
    "const M = Modifier;",
    "const LIST = " + JSON.stringify(starters.map(b => list[blogs.indexOf(b)])) + ";",
    "const STARTERS = {\n" + starters.map(b => `  "${b.id}.${version(b)}": ${JSON.stringify(dataOf(b))}`).join(",\n") + "\n};",
    read("online/font.js") + read("online/type.js"),
  ].join("\n") + top + read("online/widget.js") + read("online/view.js");
};
const only = process.argv.indexOf("--only");
if (only > 0) {
  const b = blogs.find(x => x.id === process.argv[only + 1]), dir = process.argv[only + 2];
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(dir + "/widget.js", widget([b]));
  fs.writeFileSync(dir + "/widget.json", read("online/widget.json"));
} else {
  fs.mkdirSync(new URL("cards/", here), { recursive: true }); fs.mkdirSync(new URL("dist/online/", here), { recursive: true });
  for (const name of fs.readdirSync(new URL("cards/", here))) if (!seen.has(name.replace(".json", "")) && name !== "index.json") fs.rmSync(new URL("cards/" + name, here));
  for (const b of blogs) fs.writeFileSync(new URL(`cards/${b.id}.json`, here), JSON.stringify(dataOf(b)));
  fs.writeFileSync(new URL("cards/index.json", here), JSON.stringify(list));
  const code = widget(blogs.slice(0, 2)), size = Buffer.byteLength(code);
  fs.writeFileSync(new URL("dist/online/widget.js", here), code);
  fs.writeFileSync(new URL("dist/online/widget.json", here), read("online/widget.json"));
  const most = Math.max(...blogs.map(b => JSON.stringify(dataOf(b)).length));
  console.log(`${blogs.length} blogs, the largest has ${most} characters, the list ${JSON.stringify(list).length}. The widget has ${size} of ${LIMIT} bytes.`);
  if (size > LIMIT) process.exit(1);
}
