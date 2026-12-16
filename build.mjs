// Puts each widget together into dist/<n>/widget.js and widget.json. Needs only Node 18 or later.
//   node build.mjs           build both widgets
//   node build.mjs --check   build in memory and compare with dist, change nothing
import fs from "node:fs";

const here = new URL("./", import.meta.url);
const read = path => fs.readFileSync(new URL(path, here), "utf8");
const LIMIT = 65536; // the most bytes that the Claude app takes for a widget.js
const check = process.argv.includes("--check");

const WIDGETS = [
  { id: 1, intro: "10 system design cards", extraIcons: false },
  // extraIcons: adds engine/extra-icons.js, then drops each icon that no card uses, to stay under LIMIT
  { id: 2, intro: "10 more system design cards", extraIcons: true, keep: ["gear", "shield", "parcel", "rocket"] },
];

const addIcons = (top, cards, scenes, keep) => {
  const at = top.indexOf("\n};\nconst picture");
  if (at < 0) throw new Error("engine/top.js: the end of ICONS was not found");
  top = top.slice(0, at) + "\n" + read("engine/extra-icons.js") + "};" + top.slice(at + 3);
  // g.raw(fn): draws straight on the canvas
  top = top.replace("    dot: (x, y, r, color)", "    raw: fn => under.push(d => fn(d, sx, sy, s)),\n    dot: (x, y, r, color)");
  const used = new Set([
    ...[...scenes.matchAll(/icon\("(\w+)"/g)].map(match => match[1]),
    ...keep, // named in a list in scenes.js, so the search above misses them
    ...cards.flatMap(card => card.lanes.map(lane => lane[2])),
  ]);
  return top.split("\n").filter(line => {
    const icon = line.match(/^  (\w+): d =>/);
    return !icon || used.has(icon[1]) || line.includes("house2:");
  }).join("\n");
};

let failed = false;
for (const { id, intro, extraIcons, keep } of WIDGETS) {
  const { CARDS } = await import(new URL(`widgets/${id}/cards.mjs`, here));
  const scenes = read(`widgets/${id}/scenes.js`);
  let top = read("engine/top.js");
  if (extraIcons) top = addIcons(top, CARDS, scenes, keep);

  const head = [
    `// ${intro}: a drawing of its own kind for each, with a longer read and an interview view. All of it is in this file, nothing is loaded.`,
    "// Topics and page numbers come from the person's PDF; words and drawings are new.",
    "const M = Modifier, { Normal, Medium, SemiBold, Bold } = FontWeight;",
    "const CARDS = [",
    CARDS.map(card => "  " + JSON.stringify(card)).join(",\n"),
    "];",
    "",
  ].join("\n");
  const code = head + top + scenes + read("engine/bottom.js");
  const size = Buffer.byteLength(code);
  const files = { "widget.js": code, "widget.json": read(`widgets/${id}/widget.json`) };

  let state = "built";
  if (size > LIMIT) { state = "TOO BIG"; failed = true; }
  for (const [name, text] of Object.entries(files)) {
    const path = new URL(`dist/${id}/${name}`, here);
    if (check) {
      const same = fs.existsSync(path) && fs.readFileSync(path, "utf8") === text;
      if (same && state === "built") state = "same as dist";
      if (!same) { state = `${name} DIFFERS from dist`; failed = true; }
    } else {
      fs.mkdirSync(new URL("./", path), { recursive: true });
      fs.writeFileSync(path, text);
    }
  }
  console.log(`widget ${id}: ${CARDS.length} cards, ${size} of ${LIMIT} bytes, ${state}`);
}
process.exit(failed ? 1 : 0);
