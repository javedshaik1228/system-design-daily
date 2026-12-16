    // 2 circles that overlap. keep: which circles are filled ("", "a", "b" or "ab"). The overlap is always filled.
    venn: (x, y, keep) => under.push(d => { const r = 31 * s, cy = y * sy, a = x * sx - 19 * s, b = x * sx + 19 * s, ring = cx => Path().addOval(Rect(cx - r, cy - r, cx + r, cy + r)), at = cx => Offset(cx, cy);
      d.drawCircle({ color: keep === "a" || keep === "ab" ? "#5B8DF6" : "#FFFFFF", radius: r, center: at(a) }); d.drawCircle({ color: keep === "b" || keep === "ab" ? "#F2A05F" : "#FFFFFF", radius: r, center: at(b) });
      d.clipPath(ring(a), q => q.drawCircle({ color: "#12806B", radius: r, center: at(b) })); [a, b].forEach(c => d.drawCircle({ color: K.ink, radius: r, center: at(c), style: Stroke({ width: 2 }) })); }),
