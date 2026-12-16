// The look of all drawings: an illustrated field guide. 13 inks on 4 papers.
export const INKS = { ink: "#1F2A3A", white: "#FFFDF7", blue: "#2A5298", sky: "#8FB3DC", red: "#A83426", coral: "#E08E76", green: "#256B56", leaf: "#8CBF9F", ochre: "#DCA23A", brown: "#6B4526", grey: "#8A94A3", plum: "#5E4389", lilac: "#B7A8D6" };
export const PAPERS = { cream: ["#F6EEDD", "#EADFC6"], sage: ["#E7EFE4", "#D3E1D1"], mist: ["#E5ECF3", "#CFDCE9"], blush: ["#F7E7DA", "#EFD6C5"] }; // paper and its shade
const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
const hsl = hex => { const [r, g, b] = rgb(hex), hi = Math.max(r, g, b), lo = Math.min(r, g, b), d = hi - lo; const h = !d ? 0 : hi === r ? ((g - b) / d + 6) % 6 : hi === g ? (b - r) / d + 2 : (r - g) / d + 4; return [h * 60, d, (hi + lo) / 2]; };
const known = new Set([...Object.values(INKS), ...Object.values(PAPERS).flat()]);
const paperOf = h => h < 35 || h >= 320 ? "blush" : h < 75 ? "cream" : h < 178 ? "sage" : "mist";
const cache = {};
// Any color to the nearest one of the guide, by hue and lightness.
export const inkOf = color => {
  const hex = color.toUpperCase();
  if (known.has(hex) || !/^#[0-9A-F]{6}$/.test(hex)) return hex;
  return cache[hex] ??= (() => {
    const [h, c, l] = hsl(hex);
    if (l > 0.975) return INKS.white;
    if (hex === "#F7B58A") return INKS.coral; // skin
    if (c < 0.03 && l > 0.9) return INKS.white;
    if (l > 0.855 || (l > 0.8 && h >= 33 && h < 70)) return PAPERS[paperOf(h)][l > 0.905 ? 0 : 1];
    if (c < 0.17 && l > 0.3) return l > 0.73 ? PAPERS.mist[1] : l > 0.45 ? INKS.grey : INKS.ink;
    if (l < 0.24 && c < 0.18) return INKS.ink;
    if (l < 0.12) return INKS.ink;
    const deep = l < 0.49 || (c > 0.5 && l < 0.5);
    if (h < 20 && l < 0.5) return INKS.red;
    if (h < 14 || h >= 320) return deep || (l < 0.6 && c > 0.5) ? INKS.red : INKS.coral;
    if (h < 33) return l < 0.5 ? INKS.brown : h < 28 ? INKS.coral : INKS.ochre;
    if (h < 70) return l < 0.36 ? INKS.brown : INKS.ochre;
    if (h < 178) return l < 0.42 ? INKS.green : INKS.leaf;
    if (h < 248) return l < 0.56 ? INKS.blue : INKS.sky;
    return l < 0.56 || (l < 0.68 && c > 0.5) ? INKS.plum : INKS.lilac;
  })();
};
const lum = hex => { const [r, g, b] = rgb(hex).map(x => x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const inside = (points, x, y) => { let odd = false; for (let i = 0, j = points.length - 1; i < points.length; j = i++) { const [xi, yi] = points[i], [xj, yj] = points[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) odd = !odd; } return odd; };
// The color that lies behind a point: words lie over the whole drawing.
const behind = (steps, x, y) => steps.reduce((color, [name, ...a]) => name === "box" && x >= a[0] && x <= a[0] + a[2] && y >= a[1] && y <= a[1] + a[3] ? a[4] : name === "dot" && Math.hypot(x - a[0], y - a[1]) <= a[2] ? a[3] : name === "shape" && inside(a[0], x, y) ? a[1] : color, "#FBF7EC");
// In an icon the palest parts are white, so they show on each paper.
export const iconInk = hex => hsl(hex)[2] > 0.88 ? INKS.white : inkOf(hex);
const isGround = s => s[0] === "box" && s[1] === 0 && s[2] === 0 && s[3] === 346 && s[4] === 304;
// Restyles the steps of one drawing.
export const restyle = steps => {
  const ground = steps.find(isGround), found = ground && inkOf(ground[5]), base = Object.values(PAPERS).find(p => p[1] === found)?.[0] ?? found;
  // A panel in the color of the ground would vanish: it takes the shade of that paper.
  const shade = Object.values(PAPERS).find(p => p[0] === base)?.[1];
  const texts = steps.filter(s => s[0] === "text"), key = texts.find(s => (s[5] ?? 13) >= 15) ?? texts[0];
  return steps.map(s => {
    const out = s.map((x, i) => typeof x === "string" && i > 0 && /^#[0-9A-Fa-f]{6}$/.test(x) && !(s[0] === "text" && i === 1) ? (known.has(x.toUpperCase()) ? x.toUpperCase() : s === ground ? base : shade && inkOf(x) === base ? shade : inkOf(x)) : x);
    if (s[0] === "text") {
      out[1] = out[1].replace(/([^.])\.$/, "$1");
      out[6] = s === key ? "Bold" : s[6] === "Medium" || s[6] === "Normal" ? "Normal" : "Medium";
      if (out[5] == null) out[5] = 13;
    }
    return out;
  }).map((s, i, all) => {
    if (s[0] !== "text") return s;
    const [, words, x, y, width, size, , color = INKS.ink, align] = s, half = Math.min(width, words.length * size * 0.5) / 2, middle = align === "l" ? x + half : x;
    const grounds = [-0.8, 0, 0.8].map(q => behind(all, middle + q * half, y));
    if (Math.min(...grounds.map(g => contrast(color, g))) >= 4.6) return s;
    const least = ink => Math.min(...grounds.map(g => contrast(ink, g))), out = [...s];
    out[7] = least(INKS.ink) >= least(INKS.white) ? INKS.ink : INKS.white;
    return out;
  });
};
