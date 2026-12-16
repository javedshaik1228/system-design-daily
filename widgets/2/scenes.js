const SCENES = {
  // 2 roads seen from the side: lorries on the one, a racing car on the other
  roads: g => {
    g.box(0, 0, 346, 304, "#D9F2D0", 14);
    const lorry = (x, y, w, t, c, deep) => { g.box(x, y, w, 32, c, 5); g.box(x + w + 2, y + 10, 18, 22, deep, 4); g.box(x + w + 9, y + 14, 8, 8, "#E8F3FF", 2); [x + 14, x + w - 8, x + w + 11].forEach(q => { g.dot(q, y + 34, 6, "#1E2A40"); g.dot(q, y + 34, 2.4, "#C9D2E0"); }); g.text(t, x + w / 2, y + 16, w, 13, Bold, "#FFFFFF", "c", 1); };
    g.text("TCP road: every parcel is signed for", 12, 17, 320, 13, Bold, "#1F459E", "l", 1);
    g.box(0, 32, 346, 124, "#5A6478", 0); g.line([[8, 94], [338, 94]], "#F3E3A8", 2.5, [14, 12]);
    lorry(16, 44, 124, "HTTP and HTTPS", "#2F5FE0", "#1F459E"); lorry(214, 44, 66, "FTP", "#8A4B1F", "#5E3010"); lorry(40, 106, 66, "SMTP", "#B3324A", "#7C1F31"); lorry(170, 106, 94, "WebSocket", "#6B3FD4", "#47248F");
    g.text("UDP road: fast, nobody signs", 12, 178, 320, 13, Bold, "#8C3B0A", "l", 1);
    g.box(0, 193, 346, 68, "#5A6478", 0); g.line([[8, 252], [338, 252]], "#F3E3A8", 2.5, [14, 12]);
    [212, 222, 232].forEach((y, i) => g.line([[20 + i * 14, y], [100 + i * 8, y]], "#F6BE37", 3)); g.shape([[130, 236], [140, 216], [176, 212], [194, 200], [232, 200], [250, 214], [278, 220], [284, 236]], "#B93E0C"); g.shape([[196, 212], [202, 204], [228, 204], [238, 213]], "#E8F3FF"); [158, 256].forEach(x => { g.dot(x, 237, 9, "#1E2A40"); g.dot(x, 237, 3.6, "#C9D2E0"); }); g.text("HTTP/3", 207, 225, 80, 13, Bold, "#FFFFFF", "c", 1);
    g.text("The newest web traffic takes the fast road", 173, 284, 320, 13, SemiBold, "#27500A", "c", 1);
  },
  // A bar chart of what may come next
  odds: g => {
    g.box(0, 0, 346, 304, "#EAF1FF", 14);
    let x = 14; [["A", 30], ["cat", 40], ["sat", 40], ["on", 36], ["the", 40]].forEach(([t, w]) => { g.box(x, 14, w, 32, "#FFFFFF", 8); g.text(t, x + w / 2, 30, w, 15, SemiBold, INK, "c", 1); x += w + 7; });
    g.frame(x, 15, 60, 30, "#F2803A", 8, 2.5, [5, 5]); g.text("?", x + 30, 30, 40, 17, Bold, "#B3541E", "c", 1);
    g.text("What comes next? (made-up odds)", 14, 70, 290, 15, Bold, "#1F459E", "l", 1);
    [["mat", 0.62, "#F2803A"], ["sofa", 0.2, "#7FA3F2"], ["roof", 0.1, "#7FA3F2"], ["moon", 0.02, "#7FA3F2"]].forEach(([t, v, c], i) => { const y = 92 + i * 36; g.text(t, 14, y + 13, 50, 15, i ? Medium : Bold, INK, "l", 1); g.box(66, y, 210, 26, "#FFFFFF", 7); g.box(66, y, Math.max(8, 210 * v), 26, c, 7); g.text(Math.round(v * 100) + "%", 308, y + 13, 50, 15, i ? Medium : Bold, INK, "c", 1); });
    g.box(0, 240, 346, 64, "#FFE7BD", 14); g.icon("robot", 36, 271, 50); g.text("\"mat\" it is. Now guess the word after that.", 206, 271, 260, 13, SemiBold, "#6B3A0C", "c", 2);
  },
  // 4 pairs of circles
  joins: g => {
    const pair = (x, y, tint, name, keep, what) => {
      g.box(x, y, 169, 132, tint, 14); g.text(name, x + 84, y + 16, 150, 15, Bold, INK, "c", 1);
      g.raw((d, sx, sy, s) => { const r = 31 * s, cy = (y + 66) * sy, a = (x + 84) * sx - 19 * s, b = (x + 84) * sx + 19 * s, ring = cx => Path().addOval(Rect(cx - r, cy - r, cx + r, cy + r)), at = cx => Offset(cx, cy);
        d.drawCircle({ color: keep === "a" || keep === "ab" ? "#5B8DF6" : "#FFFFFF", radius: r, center: at(a) }); d.drawCircle({ color: keep === "b" || keep === "ab" ? "#F2A05F" : "#FFFFFF", radius: r, center: at(b) });
        d.clipPath(ring(a), q => q.drawCircle({ color: "#12806B", radius: r, center: at(b) })); [a, b].forEach(c => d.drawCircle({ color: INK, radius: r, center: at(c), style: Stroke({ width: 2 }) })); });
      g.text(what, x + 84, y + 115, 156, 13, Medium, INK, "c", 1);
    };
    g.dot(20, 13, 7, "#5B8DF6"); g.text("Users", 32, 13, 60, 13, SemiBold, INK, "l", 1); g.dot(114, 13, 7, "#F2A05F"); g.text("Orders", 126, 13, 66, 13, SemiBold, INK, "l", 1); g.dot(214, 13, 7, "#12806B"); g.text("Match in both", 226, 13, 118, 13, SemiBold, INK, "l", 1);
    pair(0, 32, "#D3F3E3", "Inner", "", "Only the pairs"); pair(177, 32, "#D5E2FF", "Left", "a", "All users"); pair(0, 172, "#FFE7CF", "Right", "b", "All orders"); pair(177, 172, "#E9DDFF", "Full", "ab", "Everything stays");
  },
  // A treasure map
  trail: g => {
    g.box(0, 0, 346, 304, "#F7E3B5", 14); g.frame(8, 8, 330, 288, "#C79A4B", 10, 2, [10, 7]);
    g.line([[58, 52], [138, 52], [196, 44], [276, 44], [318, 50], [333, 84], [322, 122], [298, 138], [240, 142], [164, 150], [116, 158], [84, 184], [70, 210]], "#B3541E", 4, [3, 10]);
    g.icon("laptop", 44, 50, 44); g.text("shop.com?", 52, 84, 84, 13, Bold, INK, "c", 1);
    g.icon("user", 156, 46, 40); g.text("Resolver walks", 154, 78, 100, 13, Bold, INK, "c", 1);
    g.icon("sign", 276, 44, 44); g.text("Root: try .com", 266, 78, 98, 13, SemiBold, "#6B3A0C", "c", 1);
    g.icon("sign", 298, 138, 44); g.text(".com: ask their name server", 284, 184, 102, 13, SemiBold, "#6B3A0C", "c", 2);
    g.icon("book", 164, 150, 48); g.text("Name server: here is the number", 168, 194, 122, 13, SemiBold, "#6B3A0C", "c", 2);
    g.line([[52, 218], [84, 250]], "#C7303B", 7); g.line([[84, 218], [52, 250]], "#C7303B", 7); g.icon("house", 120, 246, 54); g.text("Found it", 60, 276, 80, 15, Bold, "#8E2E1B", "c", 1);
    g.box(176, 232, 150, 48, "#FFF6E0", 8); g.text("Save the map for later", 251, 256, 140, 13, SemiBold, INK, "c", 2);
  },
  // 3 ways to pass on 1 letter
  boxes: g => {
    const pc = (x, y) => g.icon("pc", x, y, 32), device = (x, y, c, deep) => { g.box(x - 30, y - 13, 60, 26, c, 6); g.box(x - 30, y + 4, 60, 9, deep, 4); [-18, -8, 2, 12].forEach(q => g.dot(x + q, y - 4, 2.6, "#FFFFFF")); };
    const band = (y, tint, deep, name, what) => { g.box(0, y, 346, 96, tint, 14); g.text(name, 14, y + 22, 100, 17, Bold, deep, "l", 1); g.text(what, 14, y + 58, 104, 13, Medium, INK, "l", 2); };
    band(0, "#FFDDE1", "#96253A", "Hub", "Shouts to everyone"); g.icon("horn", 156, 22, 30); [18, 48, 78].forEach(y => { g.arrow(192, 54, 296, y, "#C7303B", 3); pc(322, y); }); device(168, 58, "#E5636E", "#96253A");
    band(104, "#D5E2FF", "#1F459E", "Switch", "Tells only the right PC"); [122, 152, 182].forEach((y, i) => { if (i === 1) g.arrow(192, 152, 296, 152, "#1F4FC4", 4); else g.line([[192, 152], [300, y]], "#A9BDEB", 2, [4, 6]); pc(322, y); }); device(168, 152, "#5B8DF6", "#1F459E");
    band(208, "#CDEFE2", "#0B5743", "Router", "Finds the way to other networks"); g.line([[148, 264], [294, 264]], "#12806B", 5); g.box(116, 268, 74, 22, "#A9DDA0", 10); g.box(268, 268, 74, 22, "#A9DDA0", 10); g.icon("house2", 148, 254, 38); g.icon("globe", 306, 248, 40); device(228, 262, "#12A594", "#0B5743"); g.text("home", 150, 279, 60, 13, SemiBold, "#27500A", "c", 1); g.text("internet", 305, 279, 70, 13, SemiBold, "#27500A", "c", 1);
  },
  // Cut open: houses beside a block of flats
  homes: g => {
    g.box(0, 0, 346, 304, "#DDF0FF", 14); g.box(0, 222, 346, 82, "#C9B08A", 14); g.box(0, 214, 346, 24, "#C9B08A", 0);
    g.text("Virtual machines", 84, 18, 160, 15, Bold, "#8C3B0A", "c", 1); g.text("Containers", 262, 18, 150, 15, Bold, "#1F459E", "c", 1);
    ["#F2803A", "#E5484D", "#D99A1C"].forEach((c, i) => { const x = 6 + i * 54; g.shape([[x, 104], [x + 25, 70], [x + 50, 104]], c); g.box(x + 3, 104, 44, 50, "#FFFFFF", 2); g.text("App " + (i + 1), x + 25, 129, 44, 13, Bold, INK, "c", 1); g.box(x + 3, 156, 44, 58, "#FFD9BC", 2); g.text("OS " + (i + 1), x + 25, 185, 42, 13, SemiBold, "#6B2A05", "c", 2); });
    g.shape([[180, 70], [192, 52], [332, 52], [344, 70]], "#1F4FC4"); g.box(184, 70, 156, 102, "#A9C3FA", 2); for (let i = 0; i < 6; i++) { const x = 190 + (i % 3) * 50, y = 77 + Math.floor(i / 3) * 47; g.box(x, y, 44, 41, "#FFFFFF", 4); g.text(["Web", "Mail", "Shop", "Chat", "Pay", "Jobs"][i], x + 22, y + 20, 44, 13, Bold, INK, "c", 1); }
    g.box(184, 174, 156, 40, "#5B8DF6", 2); g.text("One shared OS", 262, 194, 150, 13, Bold, "#0A1E4D", "c", 1);
    g.line([[173, 44], [173, 214]], "#9DB9CF", 2, [5, 6]);
    g.text("Thick walls, heavy", 84, 244, 160, 13, Bold, "#4A2A08", "c", 1); g.text("Thin walls, light", 262, 244, 150, 13, Bold, "#4A2A08", "c", 1); g.box(10, 262, 326, 30, "#6B5232", 6); g.text("The same server below", 173, 277, 300, 13, SemiBold, "#FFFFFF", "c", 1);
  },
  // A vault with 2 locks
  vault: g => {
    g.box(0, 0, 346, 304, "#E9E4FF", 14); g.text("One door, two kinds of key", 173, 20, 320, 15, Bold, "#47248F", "c", 1);
    g.box(92, 46, 162, 186, "#7B879C", 14); g.dot(173, 138, 74, "#A9B4C6"); g.dot(173, 138, 62, "#CBD3E0"); for (let i = 0; i < 8; i++) g.dot(173 + 68 * Math.cos(i * 0.785), 138 + 68 * Math.sin(i * 0.785), 3.6, "#5A6478");
    g.icon("lock", 147, 138, 48); g.icon("lock", 199, 138, 48);
    g.icon("key", 44, 112, 60); g.text("You know it: password", 45, 162, 86, 13, SemiBold, INK, "c", 2); g.arrow(76, 126, 116, 134, "#6B3FD4", 3.4);
    g.icon("phone", 302, 106, 62); g.text("You have it: your phone", 301, 162, 86, 13, SemiBold, INK, "c", 2); g.arrow(278, 126, 230, 134, "#6B3FD4", 3.4);
    g.box(10, 246, 326, 48, "#FFFFFF", 12); g.icon("spy", 38, 270, 38); g.text("Stole the password? Still locked out.", 196, 270, 262, 13, Bold, "#96253A", "c", 2);
  },
  // Water: a long thin pipe, a wide one
  pipes: g => {
    g.box(0, 0, 346, 148, "#FFE9C9", 14); g.text("Latency", 14, 20, 120, 17, Bold, "#8C3B0A", "l", 1); g.text("How long until 1 drop arrives?", 110, 21, 226, 13, Medium, INK, "l", 1);
    const path = [[38, 72], [286, 72], [286, 112]]; g.line(path, "#7B879C", 20); g.line(path, "#DDE5F0", 12); g.dot(150, 72, 5.5, "#1F6FE0"); g.line([[100, 72], [136, 72]], "#7FB2F5", 3, [4, 6]); g.box(22, 54, 20, 36, "#C7303B", 5); g.icon("clock", 60, 116, 46); g.text("A longer pipe means a longer wait", 164, 118, 150, 13, SemiBold, "#6B3A0C", "c", 2);
    g.box(264, 122, 44, 22, "#BFE0FF", 4); g.box(268, 138, 36, 4, "#1F6FE0", 1);
    g.box(0, 156, 346, 148, "#D5E2FF", 14); g.text("Throughput", 14, 176, 130, 17, Bold, "#1F459E", "l", 1); g.text("How much per second?", 138, 177, 190, 13, Medium, INK, "l", 1);
    g.box(22, 196, 206, 58, "#7B879C", 10); g.box(22, 203, 206, 44, "#DDE5F0", 0); for (let i = 0; i < 26; i++) g.dot(34 + (i % 13) * 15 + (i > 12 ? 4 : 0), i > 12 ? 236 : 215, 5, "#1F6FE0"); g.shape([[238, 206], [330, 206], [318, 288], [250, 288]], "#5A6478"); g.shape([[243, 222], [325, 222], [315, 284], [253, 284]], "#1F6FE0"); g.text("The width decides, not the length", 124, 276, 206, 13, SemiBold, "#1F459E", "c", 2);
  },
  // A factory belt
  belt: g => {
    g.box(0, 0, 346, 304, "#E3F4EE", 14); g.text("Every change rides the same belt", 173, 20, 320, 15, Bold, "#0B5743", "c", 1);
    [["Build", "#2F5FE0", "gear"], ["Test", "#D9702A", "shield"], ["Pack", "#6B3FD4", "parcel"], ["Ship", "#0D7A5F", "rocket"]].forEach(([t, c, i], k) => { const x = 10 + k * 83; g.box(x, 46, 77, 82, c, 10); g.box(x + 12, 56, 53, 48, "#FFFFFF", 8); g.icon(i, x + 38.5, 80, 40); g.text(t, x + 38.5, 116, 74, 15, Bold, "#FFFFFF", "c", 1); g.shape([[x + 24, 128], [x + 53, 128], [x + 46, 142], [x + 31, 142]], c); });
    [["#A9BDEB", 34], ["#5B8DF6", 117], ["#F2A05F", 200], ["#12A594", 283]].forEach(([c, x], k) => { g.box(x, 154, 30, 28, c, 4); if (k) g.line([[x + 15, 154], [x + 15, 182]], "#FFFFFF", 3); });
    g.box(6, 184, 334, 26, "#3A4560", 13); for (let i = 0; i < 9; i++) { g.dot(24 + i * 37.2, 197, 8, "#8B98AD"); g.dot(24 + i * 37.2, 197, 3, "#3A4560"); }
    g.arrow(120, 214, 120, 238, "#C7303B", 4); g.shape([[88, 242], [152, 242], [144, 294], [96, 294]], "#C7303B"); g.text("Stop", 120, 268, 50, 13, Bold, "#FFFFFF", "c", 1);
    g.text("A failed test stops the belt. Nothing broken goes out.", 250, 262, 176, 13, SemiBold, INK, "c", 3);
  },
  // 2 kitchens with a wall between them
  kitchens: g => {
    const room = (x, w, wall, deep, name) => { g.box(x, 0, w, 238, wall, 14); g.box(x, 190, w, 48, "#D9B98A", 14); g.box(x, 186, w, 24, "#D9B98A", 0); g.text(name, x + w / 2, 20, w - 12, 15, Bold, deep, "c", 1); };
    room(0, 208, "#D5E2FF", "#1F459E", "Process 1"); room(222, 124, "#FFE3C4", "#8C3B0A", "Process 2"); g.box(209, 0, 12, 238, "#8B6A45", 2);
    g.icon("fridge", 36, 118, 78); g.text("Shared memory", 46, 62, 84, 13, SemiBold, INK, "c", 2); g.icon("cook", 92, 168, 56); g.icon("cook", 136, 160, 56); g.icon("cook", 180, 168, 56); g.text("3 threads", 142, 104, 110, 13, SemiBold, INK, "c", 1);
    g.icon("fridge", 254, 118, 78); g.text("Its own memory", 270, 62, 92, 13, SemiBold, INK, "c", 2); g.icon("cook", 312, 168, 56); g.text("1 thread", 306, 222, 76, 13, SemiBold, INK, "c", 1); g.text("One fridge, three cooks", 104, 222, 190, 13, SemiBold, INK, "c", 1);
    g.box(0, 248, 346, 56, "#FFFFFF", 12); g.text("Threads share memory. Processes don't.", 173, 276, 320, 15, Bold, INK, "c", 1);
  },
};
