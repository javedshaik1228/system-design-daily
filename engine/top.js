const N = CARDS.length, START = 20803; // Dec 16, 2026, the day of card 1
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });
const today = now => { const d = new Date(now); return dayAt(d.getFullYear(), d.getMonth() + 1, d.getDate()); };
const placeOf = ctx => Math.max(0, today(ctx.now) - START) + ctx.state.turn;

// ICONS, flat and drawn here, in a field of 48 x 48. B, T, O, P, Y, R, G, D: the colors.
const B = "#3B6FF5", T = "#12A594", O = "#F2803A", P = "#8A5CF0", Y = "#F6BE37", R = "#E5484D", G = "#8B98AD", D = "#25324B", W1 = "#FFFFFF", L = "#D8E3FB";
const box = (d, x, y, w, h, color, r = 3) => d.drawRoundRect({ color, topLeft: Offset(x, y), size: Size(w, h), cornerRadius: CornerRadius(r) });
const dot = (d, x, y, radius, color) => d.drawCircle({ color, radius, center: Offset(x, y) });
const fill = (d, path, color) => d.drawPath({ path: Path(path), color });
const pen = (d, path, color, width = 3) => d.drawPath({ path: Path(path), color, style: Stroke({ width, cap: StrokeCap.Round }) });
const rack = (d, a, b) => [5, 18, 31].forEach((y, i) => { box(d, 6, y, 36, 11, a, 3); dot(d, 13, y + 5.5, 2, W1); box(d, 24, y + 4, 12, 3, b, 1.5); });
const house = (d, roof) => { box(d, 9, 21, 30, 24, W1, 2); fill(d, "M24 4L46 23L2 23Z", roof); box(d, 20, 31, 9, 14, D, 1.5); box(d, 12.5, 27, 5, 6, Y, 1); box(d, 31, 27, 5, 6, Y, 1); };
const ICONS = {
  server: d => rack(d, B, L),
  broken: d => { rack(d, G, "#D5DBE5"); fill(d, "M33 22L46 45L20 45Z", R); box(d, 31.5, 30, 3, 8, W1, 1.5); dot(d, 33, 41.5, 1.7, W1); },
  db: d => { box(d, 8, 10, 32, 30, P, 2); d.drawOval({ color: P, topLeft: Offset(8, 33), size: Size(32, 12) }); pen(d, "M9 20Q24 29 39 20", "#C9B4FA"); pen(d, "M9 30Q24 39 39 30", "#C9B4FA"); d.drawOval({ color: "#C9B4FA", topLeft: Offset(8, 4), size: Size(32, 12) }); },
  browser: d => { box(d, 3, 7, 42, 34, W1, 4); box(d, 3, 7, 42, 10, B, 4); box(d, 3, 13, 42, 4, B, 0); [9, 15, 21].forEach((x, i) => dot(d, x, 12, 2, [R, Y, W1][i])); box(d, 9, 22, 14, 13, T, 2); box(d, 27, 22, 12, 3, B, 1.5); box(d, 27, 28, 12, 3, B, 1.5); },
  phone: d => { box(d, 12, 3, 24, 42, D, 5); box(d, 15, 8, 18, 29, L, 2); box(d, 18, 12, 12, 8, O, 2); box(d, 18, 24, 12, 3, B, 1.5); box(d, 18, 30, 8, 3, B, 1.5); dot(d, 24, 41, 1.8, W1); },
  user: d => { fill(d, "M6 44C6 32 14 27 24 27C34 27 42 32 42 44Z", B); dot(d, 24, 15, 10, "#F7B58A"); fill(d, "M14 15C13 7 18 4 24 4C30 4 35 7 34 15C30 10 20 10 14 15Z", D); },
  clock: d => { dot(d, 24, 25, 19, O); dot(d, 24, 25, 14.5, W1); pen(d, "M24 16L24 25L31 29", D); box(d, 20, 2, 8, 5, O, 2); },
  search: d => { pen(d, "M31 31L42 42", D, 7); dot(d, 20, 20, 16, B); dot(d, 20, 20, 11, L); pen(d, "M14 19Q15 13 21 13", W1); },
  bolt: d => { dot(d, 24, 24, 20, Y); fill(d, "M27 7L13 27L22 27L20 41L35 20L26 20Z", D); },
  key: d => { pen(d, "M22 24L43 24L43 32M35 24L35 30", Y, 5); dot(d, 15, 24, 12, Y); dot(d, 13, 24, 4.5, D); },
  lock: d => { pen(d, "M14 23L14 15Q14 5 24 5Q34 5 34 15L34 23", G, 5); box(d, 8, 21, 32, 23, T, 5); dot(d, 24, 31, 3.5, W1); box(d, 22.5, 31, 3, 8, W1, 1.5); },
  letter: d => { box(d, 3, 10, 42, 29, T, 4); pen(d, "M6 14L24 28L42 14", W1); },
  queue: d => { [4, 15, 26, 37].forEach((x, i) => box(d, x, 14, 9, 20, [P, P, P, Y][i], 2.5)); pen(d, "M6 41L40 41M36 37.5L40 41L36 44.5", G, 2.4); },
  shield: d => { fill(d, "M24 3L42 9L42 23C42 34 34 42 24 46C14 42 6 34 6 23L6 9Z", T); pen(d, "M15 24L22 31L34 17", W1, 4.4); },
  split: d => { pen(d, "M10 24L22 24M22 24L36 10M22 24L36 24M22 24L36 38", G, 3); dot(d, 10, 24, 7, O); [10, 24, 38].forEach(y => dot(d, 38, y, 6, B)); dot(d, 22, 24, 3.4, D); },
  robot: d => { box(d, 22.5, 4, 3, 9, G, 1.5); dot(d, 24, 5, 3.5, O); box(d, 7, 12, 34, 26, P, 8); box(d, 12, 18, 24, 12, D, 6); dot(d, 19, 24, 2.8, Y); dot(d, 29, 24, 2.8, Y); box(d, 18, 33, 12, 2.4, W1, 1.2); box(d, 2, 20, 4, 10, G, 2); box(d, 42, 20, 4, 10, G, 2); },
  folder: d => { box(d, 4, 8, 20, 12, "#E0A51F", 3); box(d, 4, 13, 40, 28, Y, 4); box(d, 10, 31, 16, 3, W1, 1.5); },
  cloud: d => { fill(d, "M14 38C6 38 3 33 3 28C3 23 7 19 12 19C13 12 18 8 25 8C32 8 37 13 38 20C43 20 46 24 46 29C46 34 42 38 37 38Z", B); pen(d, "M17 28L22 28M27 28L32 28", W1); },
  seal: d => { fill(d, "M15 27L11 45L24 38L37 45L33 27Z", B); dot(d, 24, 19, 15, R); dot(d, 24, 19, 10, "#F9C6C8"); pen(d, "M19 19L23 23L30 15", R); },
  ghost: d => { fill(d, "M8 42L8 22Q8 5 24 5Q40 5 40 22L40 42L34.5 37L29.5 42L24 37L18.5 42L13.5 37Z", "#A78BFA"); dot(d, 18, 21, 3, D); dot(d, 30, 21, 3, D); pen(d, "M19 29Q24 33 29 29", D, 2.4); },
  flame: d => { fill(d, "M25 2C27 13 40 17 40 30C40 39 33 46 24 46C15 46 8 39 8 30C8 23 12 19 15 15C16 19 18 21 20 22C19 14 21 7 25 2Z", R); fill(d, "M25 22C26 28 32 30 32 36C32 41 28 44 24 44C20 44 16 41 16 36C16 31 21 29 25 22Z", Y); },
  laptop: d => { box(d, 7, 8, 34, 25, D, 4); box(d, 10, 11, 28, 19, "#BFE0FF", 2); box(d, 14, 15, 13, 3, B, 1.5); box(d, 14, 21, 19, 3, W1, 1.5); fill(d, "M2 35L46 35L43 41L5 41Z", G); },
  spy: d => { fill(d, "M6 46C6 35 14 31 24 31C34 31 42 35 42 46Z", D); dot(d, 24, 22, 11, "#F7B58A"); box(d, 5, 12, 38, 5, D, 2.5); fill(d, "M13 13L16 3L32 3L35 13Z", D); dot(d, 19, 22, 4.4, D); dot(d, 29, 22, 4.4, D); box(d, 19, 21, 10, 2, D, 1); },
  book: d => { fill(d, "M24 14Q14 8 3 11L3 38Q14 35 24 41Z", "#FFF6E0"); fill(d, "M24 14Q34 8 45 11L45 38Q34 35 24 41Z", "#E4ECFB"); pen(d, "M8 18Q14 17 19 20M8 25Q14 24 19 27", G, 2); box(d, 29, 19, 12, 5, Y, 1.5); pen(d, "M30 29Q35 27 40 28", G, 2); pen(d, "M24 14L24 41", D, 2); },
  house: d => house(d, O), house2: d => house(d, T), house3: d => house(d, P),
  pencil: d => { fill(d, "M10 30L31 9L39 17L18 38Z", Y); fill(d, "M31 9L35 5Q37 3 39 5L43 9Q45 11 43 13L39 17Z", R); fill(d, "M10 30L18 38L6 42Z", "#F7D9B5"); fill(d, "M8 36L12 40L6 42Z", D); },
  idcard: d => { box(d, 3, 9, 42, 30, W1, 4); box(d, 3, 9, 42, 8, P, 4); box(d, 3, 13, 42, 4, P, 0); dot(d, 14, 25, 4.6, "#F7B58A"); fill(d, "M7 36C7 31 10 30 14 30C18 30 21 31 21 36Z", B); box(d, 26, 22, 15, 3, G, 1.5); box(d, 26, 29, 10, 3, G, 1.5); },
  eye: d => { fill(d, "M2 24Q12 9 24 9Q36 9 46 24Q36 39 24 39Q12 39 2 24Z", W1); dot(d, 24, 24, 10, B); dot(d, 24, 24, 5, D); dot(d, 27.5, 20.5, 2, W1); },
  mask: d => { fill(d, "M3 16Q14 11 24 17Q34 11 45 16Q45 35 34 35Q27 35 24 28Q21 35 14 35Q3 35 3 16Z", D); fill(d, "M9 22Q14 18 19 23Q14 28 9 22Z", W1); fill(d, "M39 22Q34 18 29 23Q34 28 39 22Z", W1); },
  cart: d => { pen(d, "M4 8L10 8L16 30L38 30", D, 3.4); fill(d, "M12 13L44 13L39 26L16 26Z", O); dot(d, 19, 38, 4, D); dot(d, 35, 38, 4, D); },
};
const picture = (name, size) => Canvas(M.size(size), { viewport: [48, 48] }, ICONS[name]);

// COLORS: a light card in light and in dark mode, as asked. Each lane has its own pale ground and deep ink.
const K = { ground: "#FBF8F3", ink: "#1E2A40", soft: "#55617A", accent: "#2450C8", onAccent: "#FFFFFF", track: "#E3DED3", line: "#8793AB" };
const LANE = { blue: ["#D5E2FF", "#1F459E"], amber: ["#FFE5B0", "#7A4700"], green: ["#C9EDD8", "#0E5C3C"], pink: ["#FFD6DB", "#96253A"] };
const say = (text, size, weight, color, m = M, more) => Text(String(text), m, { fontSize: size, fontWeight: weight, color, letterSpacing: 0, lineHeight: Math.round(size * 1.3), maxLines: 1, overflow: TextOverflow.Ellipsis, ...more });
const linesOf = (text, size, room, wide = 0.57) => { const most = Math.floor(room / (size * wide)); let n = 1, at = 0; for (const w of text.split(" ")) { if (at && at + 1 + w.length > most) { n++; at = w.length; } else at += (at ? 1 : 0) + w.length; } return n; };
const high = (text, size, room, F) => linesOf(text, size, room) * Math.round(size * 1.3) * F;
const fitSize = (text, room, most, F, sizes) => sizes.find(s => Math.max(...text.split(" ").map(w => w.length)) * 0.62 * s <= room && high(text, s, room, F) <= most) ?? 13;
const mid = { verticalAlignment: Alignment.CenterVertically };
const disc = (icon, says, act, size, on = true) => FilledIconButton(M.size(size), { onClick: act, enabled: on, colors: IconButtonDefaults.filledIconButtonColors({ containerColor: K.track, contentColor: K.ink }) }, Icon(icon, M.size(20), { bold: true, contentDescription: says }));
const pill = (text, act, m, size, lit = true) => Button(m.height(size), { onClick: act, shape: CircleShape, colors: ButtonDefaults.buttonColors({ containerColor: lit ? K.accent : K.track, contentColor: lit ? K.onAccent : K.ink }), contentPadding: PaddingValues({ horizontal: 6 }) }, say(text, 15, SemiBold));

// SCENES. Each card has a picture of its own kind, on a field of 346 x 304. Places stretch with the cell, sizes keep their shape.
// g: box, line, dot, shape (a path given as steps), icon, text. Words and icons lie over the drawing.
function stage(w, h, F, draw) {
  const sx = w / 346, sy = h / 304, s = Math.min(sx, sy), under = [], over = [];
  const g = {
    s, sx, sy,
    box: (x, y, bw, bh, color, r = 8) => under.push(d => box(d, x * sx, y * sy, bw * sx, bh * sy, color, r * s)),
    frame: (x, y, bw, bh, color, r = 8, width = 2, dash) => under.push(d => d.drawRoundRect({ color, topLeft: Offset(x * sx, y * sy), size: Size(bw * sx, bh * sy), cornerRadius: CornerRadius(r * s), style: Stroke({ width, ...(dash ? { pathEffect: PathEffect.dashPathEffect(dash) } : {}) }) })),
    dot: (x, y, r, color) => under.push(d => dot(d, x * sx, y * sy, r * s, color)),
    line: (points, color, width = 2.4, dash) => under.push(d => d.drawPath({ path: Path(points.map(([x, y], i) => (i ? "L" : "M") + x * sx + " " + y * sy).join("")), color, style: Stroke({ width, cap: StrokeCap.Round, ...(dash ? { pathEffect: PathEffect.dashPathEffect(dash) } : {}) }) })),
    shape: (points, color) => under.push(d => d.drawPath({ path: Path(points.map(([x, y], i) => (i ? "L" : "M") + x * sx + " " + y * sy).join("") + "Z"), color })),
    icon: (name, x, y, size) => { const z = Math.round(size * s); over.push(Box(M.absoluteOffset(x * sx - z / 2, y * sy - z / 2), picture(name, z))); },
    text: (words, x, y, width, size = 13, weight = SemiBold, color = K.ink, align = "c", lines = 2) => { const tw = width * sx, th = lines * size * 1.3 * F; over.push(Box(M.absoluteOffset((align === "c" ? x * sx - tw / 2 : x * sx), y * sy - th / 2).size(tw, th), { contentAlignment: align === "c" ? Alignment.Center : Alignment.CenterStart }, say(words, size, weight, color, M, { maxLines: lines, lineHeight: Math.round(size * 1.22), textAlign: align === "c" ? TextAlign.Center : TextAlign.Start }))); },
    arrow: (x1, y1, x2, y2, color, width = 2.6, dash) => { g.line([[x1, y1], [x2, y2]], color, width, dash); under.push(d => { const a = Math.atan2((y2 - y1) * sy, (x2 - x1) * sx), X = x2 * sx, Y = y2 * sy, q = 7 * s; d.drawPath({ path: Path(`M${X - q * Math.cos(a - 0.55)} ${Y - q * Math.sin(a - 0.55)}L${X} ${Y}L${X - q * Math.cos(a + 0.55)} ${Y - q * Math.sin(a + 0.55)}`), color, style: Stroke({ width, cap: StrokeCap.Round }) }); }); },
  };
  draw(g);
  return CompositionLocalProvider(LocalLayoutDirection.provides(LayoutDirection.Ltr), Box(M.size(w, h), Canvas(M.size(w, h), d => under.forEach(f => f(d))), over));
}
const INK = "#1E2A40", RED = "#C7303B", BLUE = "#1F4FC4", GREEN = "#0D7A5F";
