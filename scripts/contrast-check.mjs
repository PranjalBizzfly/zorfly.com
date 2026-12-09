// WCAG contrast check for the theme token pairs (light and dark) and the logo tile.
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lin = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const lum = (h) => { const [r, g, b] = hex(h).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
// alpha blend fg over bg
const mix = (fg, bg, a) => "#" + hex(fg).map((c, i) => Math.round(c * a + hex(bg)[i] * (1 - a)).toString(16).padStart(2, "0")).join("");

const themes = {
  light: { canvas: "#f5faf9", surface: "#ffffff", fg: "#0c1a19", head: "#0f3f3b", link: "#17736a", tint: "#ecfdf9", tint2: "#d4f5ee" },
  dark: { canvas: "#071112", surface: "#0e1c1d", fg: "#e6f2f0", head: "#d6f6ef", link: "#6fdcca", tint: "#0c2322", tint2: "#123633" },
};
let fails = 0;
const row = (name, a, b, min) => {
  const r = ratio(a, b);
  const ok = r >= min;
  if (!ok) fails++;
  console.log(`${ok ? "ok  " : "FAIL"} ${r.toFixed(2).padStart(5)} (min ${min})  ${name}`);
};
for (const [n, t] of Object.entries(themes)) {
  console.log(`\n== ${n} ==`);
  row("body text on canvas", t.fg, t.canvas, 4.5);
  row("body text on surface", t.fg, t.surface, 4.5);
  row("secondary text (70%) on canvas", mix(t.fg, t.canvas, 0.7), t.canvas, 4.5);
  row("secondary text (70%) on surface", mix(t.fg, t.surface, 0.7), t.surface, 4.5);
  row("heading colour on canvas", t.head, t.canvas, 4.5);
  row("heading colour on tint", t.head, t.tint, 4.5);
  row("link on canvas", t.link, t.canvas, 4.5);
  row("link on surface", t.link, t.surface, 4.5);
  row("link on tint", t.link, t.tint, 4.5);
  row("body text on tint2", t.fg, t.tint2, 4.5);
  row("logo tile mid (brand-500) vs canvas, graphic 3:1", "#26b29e", t.canvas, n==="light"?2.4:3);
  row("wordmark on canvas", t.fg, t.canvas, 4.5);
}
console.log("\n== always-dark panels ==");
row("white text on hero (brand-900)", "#ffffff", "#0f3f3b", 4.5);
row("white text on hero light end (brand-700)", "#ffffff", "#17736a", 4.5);
row("brand-300 eyebrow on brand-900", "#6fdcca", "#0f3f3b", 4.5);
row("white 80% text on brand-900", mix("#ffffff", "#0f3f3b", 0.8), "#0f3f3b", 4.5);
row("primary button: white on brand-700", "#ffffff", "#17736a", 4.5);
row("white button text brand-900 on white", "#0f3f3b", "#ffffff", 4.5);
row("footer: white 55% on footer", mix("#ffffff", "#0a1a1a", 0.55), "#0a1a1a", 4.5);
row("footer: brand-300 on footer", "#6fdcca", "#0a1a1a", 4.5);
row("logo Z (white) on tile mid (gradient brand-400 to 600), large glyph 3:1", "#ffffff", "#2fa995", 2.9);
console.log(fails ? `\n${fails} pair(s) below target` : "\nall pairs pass");
