// Shown while a blog has not reached the phone yet.
const waiting = title => ({ t: title, p: 0, idea: "This blog loads when you are online.", lanes: [["Not on the phone yet", "blue", "cloud"], ["Loads when you are online", "green", "wifi"], ["Next blog still works", "amber", "book"]],
  draw: [["box", 0, 0, 346, 304, "#EAF1FF", 14], ["icon", "cloud", 173, 120, 110], ["text", "This blog loads when you are online", 173, 220, 290, 15, "Bold", "#1F459E", "c", 2]], read: [["This blog has not reached your phone yet.", "It loads when you are online."]], ask: [["This blog has not reached your phone yet.", "It loads when you are online."]] });
// The idea in 3 short rows, where a drawing has no room.
const brief = (card, l, size, room, F, m) => {
  const [name, tint, icon] = card.lanes[l], [pale, deep] = LANE[tint], words = room >= size + 8 + 76 * F, q = Math.floor(size);
  return Row(m.background(pale, RoundedCornerShape(14)).padding({ horizontal: 10 }), { ...mid, horizontalArrangement: words ? Arrangement.spacedBy(8) : Arrangement.Center }, Box(M.size(q).background("#FFFFFF", RoundedCornerShape(10)), { contentAlignment: Alignment.Center }, picture(icon, Math.floor(q * 0.78))), words ? say(name, 13, SemiBold, deep, M.weight(1), { maxLines: 4, lineHeight: 16 }) : null);
};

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
  timeline(ctx) { return midnights(ctx.now); },
  actions: {
    async next(ctx) { ctx.state.turn += 1; ctx.state.view = null; await keep(ctx, 2); },
    async back(ctx) { if (placeOf(ctx) > 0) ctx.state.turn -= 1; ctx.state.view = null; await keep(ctx, 0); },
    async refresh(ctx) { await widget.load(ctx); },
    show(ctx) { ctx.state.view = "read"; },
    open(ctx, a) { ctx.state.view = a?.view === "ask" ? "ask" : "read"; },
    close(ctx) { ctx.state.view = null; },
  },
  render(ctx) {
    const W = ctx.width, H = ctx.height, F = ctx.fontScale, f = ctx.size, place = placeOf(ctx), list = listOf(ctx), N = list.length, i = place % N, card = cardAt(ctx, place) ?? waiting(list[i][1]), next = list[(place + 1) % N][1];
    const E = 14, R = W - 2 * E, root = child => MaterialTheme({ colorScheme: { primary: K.accent, onPrimary: K.onAccent } }, Surface({ color: K.ground, contentColor: K.ink }, child));
    const foot = (room, size, back = true) => Row(M.fillMaxWidth(), { ...mid, horizontalArrangement: Arrangement.spacedBy(8) }, back ? disc("arrowLeft", "Previous blog", action("back"), size, place > 0) : null, pill(room >= (back ? 150 : 104) * F ? "Next blog" : "Next", action("next"), M.weight(1), size));
    const title = (size, m = M, lines = 5) => say(card.t, size, Bold, K.ink, m, { maxLines: lines });

    if (f === "small") {
      const btn = H < 190 ? 36 : 40, size = fitSize(card.t, R, 66 * F, F, [17, 15]), left = H - 2 * E - btn - high(card.t, size, R, F) - 14, s = Math.min(56, left);
      return root(Column(M.fillMaxSize().padding(E), s >= 24 ? Row({ horizontalArrangement: Arrangement.spacedBy(10) }, card.lanes.slice(0, R >= 3 * s + 20 ? 3 : R >= 2 * s + 10 ? 2 : 1).map(l => picture(l[2], s))) : null, Spacer(M.height(6)), title(size), Spacer(M.weight(1)), foot(R, btn, false)));
    }
    if (f === "wide") {
      const low = H < 130, half = low ? 96 : Math.min(230, (R - 12) * 0.5), room = R - half - 12, btn = low ? 34 : 40, size = fitSize(card.t, room, H - 2 * (low ? 10 : E) - btn - 8, F, [20, 17, 15]), left = H - 2 * E - btn - high(card.t, size, room, F) - 14;
      return root(Row(M.fillMaxSize().padding({ horizontal: E, vertical: low ? 10 : E }), { ...mid, horizontalArrangement: Arrangement.spacedBy(12) },
        Column(M.weight(1).fillMaxHeight(), title(size), H >= 240 && left >= high(card.idea, 13, room, F) ? [Spacer(M.height(4)), say(card.idea, 13, Normal, K.soft, M, { maxLines: 6 })] : null, Spacer(M.weight(1)), foot(room, btn)),
        low ? Row(M.width(half), { horizontalArrangement: Arrangement.spacedBy(8) }, card.lanes.slice(0, 2).map(l => picture(l[2], 44)))
          : Column(M.width(half).fillMaxHeight(), { verticalArrangement: Arrangement.spacedBy(6) }, [0, 1, 2].map(l => brief(card, l, H < 190 ? 26 : 34, half - 20, F, M.fillMaxWidth().weight(1))))));
    }
    const large = f === "large", btn = 40, open = ctx.state.view;
    // THE TEXT: 2 tabs, the long read and the interview view, in 1 list.
    if (open) {
      const body = R < 200 ? 13 : W >= 500 ? 17 : 15, listHigh = H - 2 * E - 2 * 36 - btn - 24, most = Math.max(24, Math.floor(Math.max(2, Math.floor(listHigh * (large ? 0.45 : R < 130 ? 0.8 : 0.34) / (body * 1.3 * F))) * R / (0.54 * body) * 0.86));
      const rows = card[open].flatMap(x => Array.isArray(x) ? joined(x, most).map(text => ["p", text]) : [["h", String(x)]]), tabs = R < 200 ? ["Read", "Q&A"] : ["Read", "Interview"];
      return root(Column(M.fillMaxSize().padding(E),
        Row(M.fillMaxWidth().heightIn({ min: 36 }), { ...mid, horizontalArrangement: Arrangement.spacedBy(6) }, pill(tabs[0], action("open", { view: "read" }), M.weight(1), 36, open === "read"), pill(tabs[1], action("open", { view: "ask" }), M.weight(R < 200 ? 1 : 1.3), 36, open === "ask"), R < 130 ? null : disc("x", "Close the text", action("close"), 36)),
        Spacer(M.height(10)),
        LazyColumn(M.weight(1).fillMaxWidth(), item({ key: open + i + "t" }, Column(M.padding({ bottom: 12 }), { verticalArrangement: Arrangement.spacedBy(2) }, title(R < 200 ? 17 : 20), say((card.p ? "PDF page " + card.p + " · " : "") + (i + 1) + " of " + N, 13, Normal, K.soft, M, { maxLines: 3 }))),
          itemsIndexed(rows, { key: k => open + i + "r" + k }, (k, [kind, text]) => Box(M.fillMaxWidth().padding({ top: kind === "h" && k ? 6 : 0, bottom: kind === "h" ? 6 : 12 }), say(text, body, kind === "h" ? Bold : Normal, kind === "h" ? K.accent : K.ink, M, { maxLines: 30, lineHeight: Math.round(body * 1.36) })))),
        Spacer(M.height(8)), R < 130 ? Row(M.fillMaxWidth(), { ...mid, horizontalArrangement: Arrangement.spacedBy(8) }, disc("x", "Close the text", action("close"), btn), pill("Next", action("next"), M.weight(1), btn)) : foot(R, btn)));
    }
    // THE DRAWING. A tap on it opens the text.
    const tap = action("show"), full = large && R >= 310 * F && H >= 375 * F, size = full ? fitSize(card.t, R - 40, 30 * F, F, [20, 17]) : fitSize(card.t, R, 62 * F, F, large ? [20, 17] : [20, 17, 15]);
    const extra = H >= 500, area = H - 2 * E - btn - 8 - 8 - (full ? Math.max(34, 27 * F) : high(card.t, size, R, F)) - (extra ? 70 * F : 0), laneH = (area - 12) / 3;
    const drawing = full ? stage(R, Math.floor(area), F, play(card.draw))
      : [0, 1, 2].map(k => [brief(card, k, Math.max(26, Math.min(large ? 44 : 40, laneH - 10)), R - 20, F, M.fillMaxWidth().weight(1)), k < 2 ? Spacer(M.height(6)) : null]);
    return root(Column(M.fillMaxSize().padding(E),
      full ? Row(M.fillMaxWidth().height(Math.max(34, 27 * F)), mid, title(size, M.weight(1), 1), Box(M.size(34).clickable(action("refresh")).semantics({ contentDescription: "Refresh" }), { contentAlignment: Alignment.CenterEnd }, Icon("arrowClockwise", M.size(18), { tint: K.soft }))) : title(size), Spacer(M.height(8)),
      Column(M.fillMaxWidth().weight(1).clickable(tap), drawing),
      extra ? Column(M.padding({ top: 10 }), { verticalArrangement: Arrangement.spacedBy(2) }, say(card.idea, 15, SemiBold, K.ink, M, { maxLines: 5 }), large ? say("Next: " + next, 13, Normal, K.soft, M, { maxLines: 2 }) : null) : null,
      Spacer(M.height(8)), foot(R, btn)));
  },
};
