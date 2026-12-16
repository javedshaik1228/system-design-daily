    // A text with its middle (or, with "l", its start) at x, y. It shrinks a little when the phone's text size leaves no room.
    text: (words, x, y, width, size = 13, weight, color = K.ink, align = "c", most = 2) => labels.push(d => {
      const room = width * sx; let z = size * Math.min(FS, 1.3), lines = wrap(words, z, room);
      while (z > 8 && (lines.length > most || lines.some(line => widthOf(line, z) > room))) { z *= 0.95; lines = wrap(words, z, room); }
      lines.forEach((line, i) => set(d, line, x * sx - (align === "c" ? widthOf(line, z) / 2 : 0), y * sy + (i - (lines.length - 1) / 2) * z * 1.28 + z * 0.35, z, color));
    }),
