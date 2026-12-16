// Builds the one-widget version: cards/*.json (the blogs, which the widget loads) and dist/online (the widget).
//   node build-online.mjs                      build all
//   node build-online.mjs --only <id> <dir>    a widget that starts on this blog, for a look at its drawing
import fs from "node:fs";
import crypto from "node:crypto";
import { restyle, inkOf, iconInk } from "./online/style.mjs";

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
const record = draw => {
  const steps = [], g = { s: 1, sx: 1, sy: 1 };
  for (const name of ["box", "frame", "dot", "line", "shape", "icon", "text", "arrow", "venn"]) g[name] = (...a) => { steps.push([name, ...tidy(a)].map(x => x === "sign" ? "signpost" : x)); };
  draw(g);
  return restyle(steps);
};

// 3. Test each blog.
// A heading stays a text, a paragraph becomes the list of its sentences.
const sentences = list => list.map(x => x.startsWith("# ") ? x.slice(2) : x.split(/(?<=[.?!:]["']?) (?=["'A-Z0-9])/));
const iconText = read("engine/top.js") + read("engine/extra-icons.js").replace("  sign:", "  signpost:") + read("online/icons.js");
const icons = new Set([...iconText.matchAll(/^  (\w+): d =>/gm)].map(m => m[1]).concat("house2", "house3")), faults = [], seen = new Set(), titles = new Set();
const linesOf = (text, size, width) => { const most = Math.floor(width / (size * (size > 13 ? 0.52 : 0.49))); let n = 1, at = 0; for (const w of text.split(" ")) { if (at && at + 1 + w.length > most) { n++; at = w.length; } else at += (at ? 1 : 0) + w.length; } return n; };
const words = list => list.join(" ").split(/\s+/).length;
for (const b of blogs) {
  const bad = what => faults.push(`${b.id}: ${what}`);
  b.steps = record(b.draw);
  if (seen.has(b.id) || titles.has(b.t)) bad("the id or title is there twice");
  seen.add(b.id); titles.add(b.t);
  if (b.id === "index") bad("index.json is the list of the blogs");
  if (!/^[a-z0-9-]+$/.test(b.id)) bad("the id has other signs than a-z, 0-9 and -");
  if (b.t.length > 27) bad(`the title has ${b.t.length} letters, 27 at most`);
  if (b.t.split(" ").some(x => x.length > 12)) bad("a word of the title has over 12 letters");
  for (const x of sentences([...b.read, ...b.ask]).flat()) if (x.length > 230) bad(`a sentence has ${x.length} letters: ${x.slice(0, 50)}`);
  if (b.lanes.length !== 3 || b.lanes.some(l => !["blue", "amber", "green", "pink"].includes(l[1]) || !icons.has(l[2] === "sign" ? "signpost" : l[2]))) bad("lanes");
  if (b.lanes.some(l => l[0].length > 30)) bad("a lane has over 30 letters");
  for (const [name, ...a] of b.steps) {
    if (name === "icon" && !icons.has(a[0])) bad("no icon " + a[0]);
    if (name === "text") { const [t, , , w, size = 13, , , , lines = 2] = a, need = linesOf(t, size, w); if (need > lines) bad(`"${t}" needs ${need} lines of ${w}`); if (Math.max(...t.split(" ").map(x => x.length)) * size * 0.54 > w) bad(`a word of "${t}" is wider than ${w}`); if (size < 12) bad(`"${t}" is too small`); }
    if (name === "dot" || name === "box" || name === "icon") { const x = name === "icon" ? a[1] : a[0], y = name === "icon" ? a[2] : a[1]; if (x < 0 || x > 346 || y < 0 || y > 304 || (name === "box" && (x + a[2] > 346.5 || y + a[3] > 304.5))) bad(`${name} at ${x}, ${y} leaves the field`); }
  }
  if (b.steps.length > STEPS) bad(`${b.steps.length} steps`);
  if (words(b.read) < 220) bad(`the long read has only ${words(b.read)} words`);
  if (words(b.ask) < 60) bad(`the interview has only ${words(b.ask)} words`);
}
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
  top = top.replace("    dot: (x, y, r, color)", read("online/venn.js").replace(/#[0-9A-Fa-f]{6}/g, inkOf) + "    dot: (x, y, r, color)");
  return [
    "// System design blogs with a drawing each, a long read and an interview view. The first stand here, the others come from the repo.",
    "// Topics and page numbers come from the person's PDF; words and drawings are new.",
    "const M = Modifier, { Normal, Medium, SemiBold, Bold } = FontWeight;",
    "const LIST = " + JSON.stringify(starters.map(b => list[blogs.indexOf(b)])) + ";",
    "const STARTERS = {\n" + starters.map(b => `  "${b.id}.${version(b)}": ${JSON.stringify(dataOf(b))}`).join(",\n") + "\n};",
    "",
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
  const code = widget(blogs.slice(0, 3)), size = Buffer.byteLength(code);
  fs.writeFileSync(new URL("dist/online/widget.js", here), code);
  fs.writeFileSync(new URL("dist/online/widget.json", here), read("online/widget.json"));
  const most = Math.max(...blogs.map(b => JSON.stringify(dataOf(b)).length));
  console.log(`${blogs.length} blogs, the largest has ${most} characters, the list ${JSON.stringify(list).length}. The widget has ${size} of ${LIMIT} bytes.`);
  if (size > LIMIT) process.exit(1);
}
