// Makes the files that the app carries: all blogs, the icons as data, and the font.
import fs from "node:fs";
import vm from "node:vm";
const out = new URL("./assets/", import.meta.url), root = new URL("../", import.meta.url);
fs.mkdirSync(out, { recursive: true });
const list = JSON.parse(fs.readFileSync(new URL("cards/index.json", root)));
if (process.env.DROP) list.splice(-process.env.DROP); // for the test that fetches new blogs
const cards = Object.fromEntries(list.map(([id]) => [id, JSON.parse(fs.readFileSync(new URL(`cards/${id}.json`, root)))]));
fs.writeFileSync(new URL("blogs.json", out), JSON.stringify({ list, cards }));
// The icons are drawing functions in the built widget. Run each one against a recorder.
const js = fs.readFileSync(new URL("dist/online/widget.js", root), "utf8"), from = js.indexOf("const B = "), to = js.indexOf("const picture = ");
if (from < 0 || to < from) throw new Error("the icons are not where they were");
const sandbox = { Offset: (x, y) => [x, y], Size: (w, h) => [w, h], CornerRadius: r => r, Path: p => p, Stroke: s => s, StrokeCap: { Round: 1 } };
const ICONS = vm.runInNewContext(js.slice(from, to) + ";ICONS", sandbox), icons = {};
for (const [name, draw] of Object.entries(ICONS)) {
  const ops = [], d = new Proxy({
    drawRoundRect: o => ops.push(["box", ...o.topLeft, ...o.size, o.cornerRadius, o.color]),
    drawRect: o => ops.push(["box", ...o.topLeft, ...o.size, 0, o.color]),
    drawCircle: o => ops.push(["dot", ...o.center, o.radius, o.color]),
    drawOval: o => ops.push(["oval", ...o.topLeft, ...o.size, o.color]),
    drawPath: o => { if (!/^[MLCQZ0-9 .\-]+$/.test(o.path)) throw new Error(name + ": " + o.path); ops.push(o.style ? ["pen", o.path, o.color, o.style.width] : ["fill", o.path, o.color]); },
  }, { get: (t, k) => t[k] ?? (() => { throw new Error(name + " uses " + String(k)); }) });
  draw(d);
  icons[name] = ops;
}
fs.writeFileSync(new URL("icons.json", out), JSON.stringify(icons));
console.log(list.length + " blogs, " + Object.keys(icons).length + " icons");
