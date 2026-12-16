const SCENES = {
  // 4 comic panels, 1 mishap each
  caches: g => {
    const panel = (x, y, tint, deep, name, fix) => { g.box(x, y, 169, 148, tint, 14); g.text(name, x + 84, y + 17, 156, 13, Bold, deep, "c", 1); g.box(x + 10, y + 115, 149, 25, "#FFFFFF", 12); g.text(fix, x + 84, y + 127.5, 140, 13, SemiBold, INK, "c", 1); };
    panel(0, 0, "#D5E2FF", "#1F459E", "All expire at once", "Random expiry");
    [[26, 52], [56, 72], [26, 92]].forEach(([x, y]) => { g.line([[x + 14, y], [112, 72]], RED, 2, [5, 5]); g.icon("clock", x, y, 30); }); g.icon("db", 134, 72, 48);
    panel(177, 0, "#E9DDFF", "#5A2FB5", "The key isn't there", "Cache the miss");
    g.icon("ghost", 226, 70, 60); g.text("?", 264, 56, 30, 28, Bold, "#5A2FB5", "c", 1); g.icon("db", 310, 72, 48);
    panel(0, 156, "#FFE0C7", "#8C3B0A", "One key is too hot", "Refresh it early");
    g.icon("flame", 84, 212, 44); g.icon("key", 84, 246, 44); [[18, 206], [14, 230], [22, 252], [150, 206], [155, 230], [146, 252]].forEach(([x, y]) => g.arrow(x, y, x < 84 ? x + 26 : x - 26, y + (230 - y) * 0.35, RED, 2));
    panel(177, 156, "#FFD6DB", "#96253A", "The cache is down", "Circuit breaker");
    g.icon("broken", 222, 229, 56); g.arrow(256, 229, 280, 229, RED, 3); g.icon("db", 310, 229, 48);
  },
  // Above a postcard that all can read, below a sealed tunnel
  https: g => {
    g.box(0, 0, 346, 118, "#FFE3DC", 14); g.text("HTTP is a postcard", 12, 16, 220, 15, Bold, "#8E2E1B", "l", 1);
    g.icon("laptop", 38, 66, 52); g.icon("server", 308, 66, 46); g.line([[68, 62], [280, 62]], "#B98A7E", 2, [4, 6]);
    g.box(118, 40, 110, 44, "#FFFFFF", 5); g.frame(118, 40, 110, 44, "#D9A79A", 5, 1.5); g.text("Meet me at 6", 173, 62, 100, 13, SemiBold, INK, "c", 1);
    g.icon("spy", 138, 100, 30); g.text("reads it all", 206, 102, 100, 13, Medium, "#8E2E1B", "c", 1);
    g.box(0, 126, 346, 178, "#CDEFE2", 14); g.text("HTTPS is a sealed tunnel", 12, 142, 260, 15, Bold, "#0B5743", "l", 1);
    g.icon("laptop", 38, 196, 52); g.icon("server", 308, 196, 46);
    g.box(70, 176, 206, 40, "#12806B", 20); g.box(78, 183, 190, 26, "#0A4F42", 13); g.text("x9$  k2#  7f!  q0&", 173, 196, 170, 13, Bold, "#BFF3E2", "c", 1); g.icon("lock", 244, 166, 34);
    g.line([[58, 250], [288, 250]], "#12806B", 3); [["1", "Say hello", 58], ["2", "Show ID", 173], ["3", "Agree a key", 288]].forEach(([n, t, x]) => { g.dot(x, 250, 12, "#0A4F42"); g.text(n, x, 250, 22, 13, Bold, "#FFFFFF", "c", 1); g.text(t, x, 278, 104, 13, SemiBold, "#0B5743", "c", 1); });
  },
  // A robot in an open-book exam
  rag: g => {
    g.box(0, 0, 346, 304, "#FFF0D2", 14); g.box(0, 196, 346, 108, "#F0CF94", 14); g.box(0, 190, 346, 30, "#F0CF94", 0);
    g.box(12, 12, 132, 176, "#A8682F", 6); [18, 76, 134].forEach(y => g.box(18, y, 120, 48, "#7A4720", 2));
    const spines = ["#3B6FF5", "#E5484D", "#12A594", "#F2803A", "#8A5CF0", "#25324B", "#3B6FF5", "#12A594"];
    [66, 124, 182].forEach((floor, r) => spines.forEach((c, i) => { if (r !== 1 || i !== 5) g.box(21 + i * 14.5, floor - 34 - ((i * 7 + r * 5) % 9), 12, 34 + ((i * 7 + r * 5) % 9), spines[(i + r * 3) % 8], 1.5); }));
    g.box(93, 82, 13, 42, "#F6BE37", 1.5); g.line([[150, 104], [172, 104]], "#B3541E", 3, [6, 6]); g.arrow(172, 104, 206, 172, "#B3541E", 3, [6, 6]);
    g.icon("robot", 254, 130, 92); g.icon("book", 254, 194, 80);
    g.box(160, 12, 176, 46, "#FFFFFF", 12); g.shape([[236, 56], [262, 56], [252, 72]], "#FFFFFF"); g.text("24 days, says page 12", 248, 35, 160, 13, SemiBold, INK, "c", 2);
    g.icon("user", 36, 262, 54); g.box(70, 238, 150, 46, "#FFFFFF", 12); g.shape([[72, 254], [72, 272], [60, 266]], "#FFFFFF"); g.text("How many days off?", 145, 261, 138, 13, SemiBold, INK, "c", 2);
    g.text("Look it up, then answer", 284, 261, 112, 13, Bold, "#6B3A0C", "c", 2);
  },
  // The inside of an index: the path to 1 value is lit
  index: g => {
    g.box(0, 0, 346, 304, "#EAF1FF", 14);
    const link = (a, b, on) => g.line([a, b], on ? "#F2803A" : "#A9BDEB", on ? 5 : 2.4), node = (x, y, t, on, w = 54) => { g.box(x - w / 2, y - 15, w, 30, on ? "#F2803A" : "#FFFFFF", 8); g.text(t, x, y, w, 15, Bold, on ? "#2B1203" : BLUE, "c", 1); };
    link([173, 38], [88, 94]); link([173, 38], [258, 94], true); link([88, 94], [45, 152]); link([88, 94], [128, 152]); link([258, 94], [217, 152], true); link([258, 94], [301, 152]); link([217, 152], [217, 232], true);
    g.icon("search", 24, 26, 34); g.text("Find 60", 46, 26, 80, 15, Bold, INK, "l", 1);
    node(173, 28, "50", true); node(88, 94, "20"); node(258, 94, "80", true); node(45, 152, "10"); node(128, 152, "30"); node(217, 152, "60", true); node(301, 152, "90");
    g.box(14, 190, 318, 104, "#FFFFFF", 10); g.box(14, 190, 318, 10, "#FFFFFF", 10);
    [["30", "Ravi", "Pune"], ["60", "Meera", "Delhi"], ["90", "Tom", "Leeds"]].forEach((r, i) => { const y = 211 + i * 31, on = i === 1; if (on) g.box(20, y - 14, 306, 28, "#FFD9BC", 6); r.forEach((t, k) => g.text(t, [34, 120, 236][k], y, 80, 13, on ? Bold : Medium, INK, "l", 1)); if (i) g.line([[22, y - 15.5], [324, y - 15.5]], "#DCE4F5", 1.2); });
    g.text("3 hops, not every row", 284, 28, 100, 13, SemiBold, "#1F459E", "c", 2);
  },
  // Long tapes of numbered cells, with bookmarks under them
  kafka: g => {
    g.box(0, 0, 346, 304, "#EFE8FF", 14);
    const keys = ["#B79CFB", "#8FD9CC", "#FFC48F"];
    [[0, 8, [[2, "Reports", BLUE], [6, "Billing", RED]]], [1, 6, [[1, "Reports", BLUE], [5, "Billing", RED]]], [2, 9, [[4, "Reports", BLUE], [8, "Billing", RED]]]].forEach(([p, full, marks]) => {
      const y = 12 + p * 98; g.text("Partition " + p, 14, y + 8, 130, 13, Bold, "#4B2A9B", "l", 1);
      for (let i = 0; i < 10; i++) { const x = 14 + i * 32; if (i < full) { g.box(x, y + 20, 29, 32, keys[(i * 2 + p + (i > 3)) % 3], 5); g.text(String(i), x + 14.5, y + 36, 29, 13, Bold, INK, "c", 1); } else g.frame(x + 1, y + 21, 27, 30, "#B7A8DE", 5, 1.5, [4, 4]); }
      marks.forEach(([i, who, c]) => { const x = 14 + i * 32 + 14.5; g.shape([[x, y + 54], [x + 7, y + 64], [x - 7, y + 64]], c); g.text(who + " " + i, x, y + 74, 80, 13, SemiBold, c, "c", 1); });
    });
    g.text("new events join here", 266, 20, 150, 13, Medium, "#4B2A9B", "c", 1);
  },
  // A town wall with 1 gate
  gateway: g => {
    g.box(0, 0, 346, 304, "#D3ECFF", 14); g.dot(312, 34, 18, "#F6BE37"); g.box(0, 226, 346, 78, "#A9DDA0", 14); g.box(0, 220, 346, 30, "#A9DDA0", 0);
    g.box(0, 190, 106, 40, "#BCE6B2", 6); g.box(238, 172, 108, 60, "#BCE6B2", 6); g.box(0, 250, 346, 26, "#E7D3A8", 0); [0, 1, 2, 3, 4].forEach(i => g.box(118 + i * 23.6, 62, 16, 18, "#B98D5B", 1)); g.box(118, 76, 110, 176, "#CFA56F", 2);
    [[126, 130], [204, 150], [126, 200], [204, 216], [204, 118]].forEach(([x, y]) => g.box(x, y, 15, 7, "#B98D5B", 1.5));
    g.box(146, 140, 54, 112, "#5B3A1B", 24); g.box(146, 200, 54, 52, "#5B3A1B", 0); g.icon("shield", 173, 196, 48);
    g.box(110, 88, 126, 28, "#FFFFFF", 6); g.text("API gateway", 173, 102, 120, 15, Bold, INK, "c", 1);
    g.icon("phone", 30, 250, 44); g.icon("laptop", 80, 254, 46); g.icon("robot", 52, 166, 52); g.box(8, 106, 88, 26, RED, 6); g.text("Too many!", 52, 119, 86, 13, Bold, "#FFFFFF", "c", 1);
    g.icon("house", 262, 151, 46); g.icon("house2", 317, 151, 46); g.icon("house3", 290, 247, 48); g.text("Orders", 262, 118, 58, 13, SemiBold, INK, "c", 1); g.text("Users", 317, 118, 56, 13, SemiBold, INK, "c", 1); g.text("Payments", 290, 288, 80, 13, SemiBold, INK, "c", 1);
    g.text("Mobile and web", 62, 288, 110, 13, SemiBold, INK, "c", 1); g.text("Who are you? How often? Where to?", 130, 30, 240, 13, Bold, "#1F459E", "c", 1);
  },
  // Before and after
  mcp: g => {
    g.box(0, 0, 169, 304, "#FFE0E3", 14); g.box(177, 0, 169, 304, "#D3F3E3", 14); g.text("Before", 84, 20, 150, 17, Bold, "#96253A", "c", 1); g.text("With MCP", 261, 20, 150, 17, Bold, "#0B5743", "c", 1);
    const ys = [76, 146, 216], apps = ["browser", "robot", "phone"], tools = ["db", "folder", "cloud"];
    ys.forEach(a => ys.forEach(b => g.line([[50, a], [120, b]], "#D9616B", 2))); ys.forEach((y, i) => { g.icon(apps[i], 28, y, 42); g.icon(tools[i], 142, y, 42); });
    ys.forEach(y => { g.line([[226, y], [250, y]], "#12A594", 5); g.line([[272, y], [297, y]], "#12A594", 5); }); g.box(248, 50, 26, 192, "#0D7A5F", 13); ys.forEach((y, i) => { g.icon(apps[i], 205, y, 42); g.icon(tools[i], 319, y, 42); [248, 274].forEach(x => g.dot(x, y, 6, "#F6BE37")); });
    g.text("9 custom links to write", 84, 274, 150, 13, SemiBold, "#96253A", "c", 2); g.text("6 plugs, one shape", 261, 274, 150, 13, SemiBold, "#0B5743", "c", 2);
  },
  // Anatomy: 1 long token, taken apart
  jwt: g => {
    const parts = [[0, "#3B6FF5", "#DCE6FF", "#1F459E", "Header", "eyJh…"], [119, "#8A5CF0", "#E9DDFF", "#5A2FB5", "Payload", "eyJz…"], [238, "#D93A52", "#FFD9DF", "#96253A", "Signature", "k9Xw…"]];
    parts.forEach(([x, c, pale, deep, name, code], i) => { g.box(x, 8, 108, 40, pale, 8); g.box(x, 8, 108, 7, c, 3); g.text(code, x + 54, 31, 100, 17, Bold, deep, "c", 1); if (i) g.dot(x - 5.5, 40, 3.2, INK); g.line([[x + 54, 50], [x + 54, 74]], c, 2.6, [4, 5]); g.box(x, 76, 108, 148, pale, 12); g.text(name, x + 54, 94, 100, 15, Bold, deep, "c", 1); });
    g.text("How it was signed", 54, 124, 96, 13, Medium, INK, "c", 2); g.icon("pencil", 54, 182, 54);
    g.text("Who you are, until when", 173, 124, 100, 13, Medium, INK, "c", 2); g.icon("idcard", 173, 182, 62);
    g.text("Seal over both parts", 292, 124, 96, 13, Medium, INK, "c", 2); g.icon("seal", 292, 182, 56);
    g.box(0, 236, 227, 68, "#FFF0D2", 12); g.icon("eye", 32, 270, 42); g.text("Readable by anyone", 138, 270, 156, 13, Bold, "#6B3A0C", "c", 2);
    g.box(238, 236, 108, 68, "#D3F3E3", 12); g.text("A change breaks it", 292, 270, 92, 13, Bold, "#0B5743", "c", 2);
  },
  // 3 posters, 1 job each
  trio: g => {
    const poster = (x, c, pale, deep, name, job) => { g.box(x, 0, 110, 304, pale, 14); g.text(name, x + 55, 24, 100, 13, Bold, deep, "c", 2); g.box(x + 8, 264, 94, 30, c, 15); g.text(job, x + 55, 279, 90, 15, Bold, "#FFFFFF", "c", 1); };
    poster(0, "#6B3FD4", "#E9DDFF", "#5A2FB5", "Reverse proxy", "Hides"); poster(118, "#1F4FC4", "#D5E2FF", "#1F459E", "Load balancer", "Spreads"); poster(236, "#0D7A5F", "#CDEFE2", "#0B5743", "API gateway", "Checks");
    [55, 173, 291].forEach(x => g.icon("user", x, 72, 40));
    g.line([[55, 94], [55, 114]], "#5A2FB5", 3.4); g.icon("server", 55, 230, 54); g.box(10, 118, 90, 6, "#5A2FB5", 3); for (let i = 0; i < 6; i++) g.box(13 + i * 14.2, 122, 13, 74 + (i % 2) * 6, i % 2 ? "#B79CFB" : "#9B7BF0", 3); g.icon("mask", 55, 160, 52);
    g.dot(173, 126, 9, "#F2803A"); [[143, 168], [173, 206], [203, 168]].forEach(([x, y]) => g.line([[173, 126], [x, y - 12]], "#F2803A", 3.4)); g.line([[173, 94], [173, 116]], "#F2803A", 3.4); g.icon("server", 141, 178, 36); g.icon("server", 173, 224, 36); g.icon("server", 205, 178, 36);
    g.line([[291, 94], [291, 110]], "#12A594", 3.4); g.icon("shield", 291, 136, 52); g.line([[280, 164], [264, 194]], "#12A594", 3.4); g.line([[302, 164], [318, 194]], "#12A594", 3.4); g.icon("cart", 264, 216, 40); g.icon("letter", 318, 216, 38);
  },
  // A staircase: each step is the next tool
  scaling: g => {
    g.box(0, 0, 346, 304, "#FFF3DC", 14); const steps = [["Server", "#F7B58A", "server"], ["Balance", "#F6C95F", "split"], ["Cache", "#A9DDA0", "bolt"], ["Queue", "#8FD9CC", "queue"], ["Shards", "#B79CFB", "db"]];
    steps.forEach(([t, c, i], k) => { const x = 8 + k * 66, top = 236 - k * 42; g.box(x, top, 66, 270 - top, c, 5); g.icon(i, x + 33, top - 24, 42); g.text(t, x + 33, top + 18, 64, 13, Bold, INK, "c", 2); });
    g.text("Add a step only when you need it", 92, 36, 150, 15, Bold, "#8C3B0A", "c", 2);
    g.arrow(12, 286, 226, 286, "#8C3B0A", 3); g.text("more users", 286, 286, 100, 13, SemiBold, "#8C3B0A", "c", 1);
  },
};
