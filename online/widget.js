// The widget, part 2: it shows blogs that stand as data files in the cards folder of the repo.
const START = 20803, HOME = "https://raw.githubusercontent.com/javedshaik1228/system-design-daily/main/cards/"; // START: Dec 16, 2026, the day of blog 1
const AHEAD = 4, ROOM = 44000; // how many blogs to keep ready, and the most characters for them
const placeOf = ctx => Math.max(0, today(ctx.now) - START) + ctx.state.turn;
const listOf = ctx => ctx.state.list ?? LIST, keyOf = entry => entry[0] + "." + entry[2];
const cardAt = (ctx, place) => { const list = listOf(ctx), entry = list[place % list.length]; return ctx.state.cards[keyOf(entry)] ?? STARTERS[keyOf(entry)]; };
const get = async path => { const r = await fetch(HOME + path); if (!r.ok) throw new Error("status " + r.status); return r.json(); };
const good = c => c && typeof c.t === "string" && typeof c.idea === "string" && [c.draw, c.read, c.ask, c.lanes].every(x => Array.isArray(x) && x.length) && c.lanes.length === 3 && c.lanes.every(l => LANE[l[1]] && ICONS[l[2]]);
// Keeps the blog before, this one and the next few. Drops what is far away.
async function keep(ctx, ahead) {
  const list = listOf(ctx), place = placeOf(ctx), kept = {};
  let room = ROOM;
  for (const step of [0, 1, -1, 2, 3, 4].filter(x => x <= AHEAD && place + x >= 0)) {
    const entry = list[(place + step) % list.length], key = keyOf(entry);
    if (STARTERS[key] || kept[key]) continue;
    let card = ctx.state.cards[key];
    if (!card && step <= ahead) {
      try { card = await get(entry[0] + ".json"); } catch (e) { if (step === 0) throw e; continue; }
      if (!good(card)) { if (step === 0) throw new Error("blog " + entry[0]); continue; }
    }
    const size = card ? JSON.stringify(card).length : 0;
    if (card && size <= room) { kept[key] = card; room -= size; }
  }
  ctx.state.cards = kept;
}
// A drawing is a list of steps: the name of a step of g, then its values.
const STEPS = ["box", "frame", "dot", "line", "shape", "icon", "text", "arrow", "venn"];
const play = steps => g => steps.forEach(([name, ...a]) => {
  if (!STEPS.includes(name) || (name === "icon" && !ICONS[a[0]])) return;
  if (name === "text") a[5] = FontWeight[a[5]] ?? SemiBold;
  g[name](...a.map(x => x ?? undefined));
});
