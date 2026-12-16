// Shown while a blog has not reached the phone yet.
const waiting = title => ({ t: title, p: 0, idea: "This blog loads when you are online.", lanes: [["Not on the phone yet", "blue", "cloud"], ["Loads when you are online", "green", "wifi"], ["Next blog still works", "amber", "book"]],
  draw: [["box", 0, 0, 346, 304, "#F6EEDD", 14], ["icon", "cloud", 173, 120, 110], ["text", "This blog loads when you are online", 173, 220, 290, 15, "Bold", "#1F2A3A", "c", 2]], read: [["This blog has not reached your phone yet.", "It loads when you are online."]], ask: [["This blog has not reached your phone yet.", "It loads when you are online."]] });
// The idea in 3 short rows, as one inset list, where a drawing has no room.
const inset = (card, size, room, F, m) => Column(m.background(K.group, RoundedCornerShape(16)), card.lanes.map(([name, , icon], l) => {
  const words = room >= size + 36 + 68 * F;
  return [l ? HorizontalDivider(M.padding({ start: words ? size + 24 : 12 }), { thickness: 1, color: K.line }) : null,
    Row(M.fillMaxWidth().weight(1).padding({ horizontal: 12 }), { ...mid, horizontalArrangement: words ? Arrangement.spacedBy(12) : Arrangement.Center }, Box(M.size(size), { contentAlignment: Alignment.Center }, picture(icon, size)), words ? say(name, 13, K.ink, M, { room: room - size - 36 }) : null)];
}));

// Sentences of a paragraph, joined to rows that fit the cell. A sentence is never cut.
const joined = (sentences, most) => sentences.reduce((all, x) => { const last = all[all.length - 1]; if (last && last.length + x.length + 1 <= Math.min(most, 170)) all[all.length - 1] = last + " " + x; else all.push(x); return all; }, []);

widget = {
  initialState: { turn: 0, view: null, list: null, cards: {} },
  refreshMinutes: 360,
  leftOut: { small: ["back", "show", "open", "close", "refresh"], wide: ["show", "open", "close", "refresh"], tall: ["refresh"] },
  async load(ctx) {
    const list = await get("index.json");
    if (!Array.isArray(list) || !list.length || !list.every(x => Array.isArray(x) && x.length === 3)) throw new Error("index");
    ctx.state.list = list.slice(0, 400);
    await keep(ctx, AHEAD);
  },
  timeline(ctx) { return midnights(ctx.now, 1); },
  actions: {
    async next(ctx) { ctx.state.turn += 1; ctx.state.view = null; await keep(ctx, 2); },
    async back(ctx) { if (placeOf(ctx) > 0) ctx.state.turn -= 1; ctx.state.view = null; await keep(ctx, 0); },
    async refresh(ctx) { await widget.load(ctx); },
    show(ctx) { ctx.state.view = "read"; },
    open(ctx, a) { ctx.state.view = a?.view === "ask" ? "ask" : "read"; },
    close(ctx) { ctx.state.view = null; },
  },
  render(ctx) {
    FS = ctx.fontScale;
    const W = ctx.width, H = ctx.height, F = ctx.fontScale, f = ctx.size, place = placeOf(ctx), list = listOf(ctx), N = list.length, i = place % N, card = cardAt(ctx, place) ?? waiting(list[i][1]), next = list[(place + 1) % N][1];
    const E = 16, R = W - 2 * E, root = child => MaterialTheme({ colorScheme: { primary: K.accent, onPrimary: K.onAccent } }, Surface({ color: K.ground, contentColor: K.ink }, child));
    const foot = (room, size, back = true) => Row(M.fillMaxWidth(), { ...mid, horizontalArrangement: Arrangement.spacedBy(8) }, back ? disc("arrowLeft", "Previous blog", action("back"), size, place > 0) : null, pill(room >= (back ? 150 : 104) * F ? "Next blog" : "Next", action("next"), M.weight(1), size));
    const title = (size, room = R) => say(card.t, size, K.ink, M, { room });

    if (f === "small") {
      const btn = H < 190 ? 36 : 40, size = fitSize(card.t, R, 66 * F, [20, 17, 15, 13]), left = H - 2 * E - btn - high(card.t, size, R) - 12 - 20 * F, s = Math.min(52, left);
      return root(Column(M.fillMaxSize().padding(E), s >= 24 ? Row({ horizontalArrangement: Arrangement.spacedBy(12) }, card.lanes.slice(0, R >= 3 * s + 24 ? 3 : R >= 2 * s + 12 ? 2 : 1).map(l => picture(l[2], s))) : null, Spacer(M.height(4)), title(size), left >= 0 ? folio(card) : null, Spacer(M.weight(1)), foot(R, btn, false)));
    }
    if (f === "wide") {
      const low = H < 130, half = low ? 96 : Math.min(230, (R - 12) * 0.5), room = R - half - 12, btn = low ? 34 : 40, size = fitSize(card.t, room, H - 2 * (low ? 8 : E) - btn - 8 - (H < 190 ? 0 : 20 * F), [22, 20, 17, 15, 13]), left = H - 2 * E - btn - high(card.t, size, room) - 12;
      return root(Row(M.fillMaxSize().padding({ horizontal: E, vertical: low ? 8 : E }), { ...mid, horizontalArrangement: Arrangement.spacedBy(12) },
        Column(M.weight(1).fillMaxHeight(), title(size, room), H < 190 ? null : folio(card), Spacer(M.weight(1)), foot(room, btn)),
        low ? Row(M.width(half), { horizontalArrangement: Arrangement.spacedBy(8) }, card.lanes.slice(0, 2).map(l => picture(l[2], 44)))
          : inset(card, H < 190 ? 24 : 28, half, F, M.width(half).fillMaxHeight())));
    }
    const large = f === "large", btn = 40, open = ctx.state.view;
    // THE TEXT: 2 tabs, the long read and the interview view, in 1 list.
    if (open) {
      const body = R < 130 ? 12 : R < 200 ? 13 : W >= 500 ? 17 : 15, listHigh = H - 2 * E - 2 * 36 - btn - 28, most = Math.max(24, Math.floor(Math.max(2, Math.floor(listHigh * (large ? 0.45 : R < 130 ? 0.8 : 0.34) / (body * 1.3 * F))) * R / (0.54 * body) * 0.86));
      const rows = card[open].flatMap(x => Array.isArray(x) ? joined(x, most).map(text => ["p", text]) : [["h", String(x)]]), tabs = R < 200 ? ["Read", "Q&A"] : ["Read", "Interview"];
      return root(Column(M.fillMaxSize().padding(E),
        Row(M.fillMaxWidth().heightIn({ min: 36 }), { ...mid, horizontalArrangement: Arrangement.spacedBy(R < 200 ? 4 : 8) }, Row(M.weight(1).background(K.track, RoundedCornerShape(10)).padding(2), tabKey(tabs[0], action("open", { view: "read" }), open === "read", R < 200 ? 0.9 : 1), tabKey(tabs[1], action("open", { view: "ask" }), open === "ask", R < 200 ? 0.9 : 1)), R < 130 ? null : disc("x", "Close the text", action("close"), 36)),
        Spacer(M.height(12)),
        LazyColumn(M.weight(1).fillMaxWidth(), item({ key: open + i + "t" }, Column(M.padding({ bottom: 16 }), { verticalArrangement: Arrangement.spacedBy(4) }, title(fitSize(card.t, R, 999, R < 200 ? [17, 15, 13] : [22])), say((card.p ? "PDF page " + card.p + " · " : "") + (i + 1) + " of " + N, 13, K.soft, M, { room: R }))),
          itemsIndexed(rows, { key: k => open + i + "r" + k }, (k, [kind, text]) => Box(M.fillMaxWidth().padding({ top: kind === "h" && k ? 8 : 0, bottom: kind === "h" ? 4 : 12 }), kind === "h" ? say(text, body + 2, K.ink, M, { room: R }) : Text(text, { fontSize: body, letterSpacing: 0, lineHeight: Math.round(body * 1.45), color: K.text })))),
        Spacer(M.height(8)), R < 130 ? Row(M.fillMaxWidth(), { ...mid, horizontalArrangement: Arrangement.spacedBy(8) }, disc("x", "Close the text", action("close"), btn), pill("Next", action("next"), M.weight(1), btn)) : foot(R, btn)));
    }
    // THE DRAWING. A tap on it opens the text.
    const tap = action("show"), full = large && R >= 310 * F && H >= 375 * F, size = full ? fitSize(card.t, R - 44, 28 * F, [22, 20, 17, 15]) : fitSize(card.t, R, 62 * F, large ? [22, 20, 17] : [20, 17, 15, 13]);
    const extra = H >= 500, area = H - 2 * E - btn - 8 - 8 - (full ? 44 * F : high(card.t, size, R) + 20 * F) - (extra ? 72 * F : 0), laneH = (area - 16) / 3;
    const drawing = full ? stage(R, Math.floor(area), F, play(card.draw))
      : inset(card, Math.max(24, Math.min(R < 200 ? 28 : 36, laneH - 12)), R, F, M.fillMaxSize());
    return root(Column(M.fillMaxSize().padding(E),
      full ? Row(M.fillMaxWidth().height(44 * F), mid, Column(M.weight(1), title(size, R - 44), folio(card)), Box(M.size(32).background(K.track, CircleShape).clickable(action("refresh")).semantics({ contentDescription: "Refresh" }), { contentAlignment: Alignment.Center }, Icon("arrowClockwise", M.size(16), { tint: K.ink, bold: true }))) : [title(size), folio(card)], Spacer(M.height(8)),
      Column(M.fillMaxWidth().weight(1).clickable(tap).semantics({ contentDescription: "Read the blog. " + card.idea }), drawing),
      extra ? Column(M.padding({ top: 12 }), { verticalArrangement: Arrangement.spacedBy(4) }, say(card.idea, 15, K.ink, M, { room: R }), large ? say("Next: " + next, 13, K.soft, M, { room: R }) : null) : null,
      Spacer(M.height(8)), foot(R, btn)));
  },
};
