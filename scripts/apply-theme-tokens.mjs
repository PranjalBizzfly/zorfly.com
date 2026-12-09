// One-off codemod: replace hard-coded light-only color classes with theme-aware semantic tokens.
// Strings that contain both `bg-white` and `text-brand-900` are buttons on always-dark panels and are left untouched.
import { readFileSync, writeFileSync } from "node:fs";

const files = [
  "src/components/PageView.tsx",
  "src/components/Header.tsx",
  "src/components/ContactForm.tsx",
  "src/app/page.tsx",
  "src/app/not-found.tsx",
  "src/app/[category]/[slug]/page.tsx",
  "src/app/[category]/page.tsx",
];

const MAP = {
  "bg-white": "bg-surface",
  "bg-white/90": "bg-canvas/90",
  "text-brand-900": "text-head",
  "text-brand-800": "text-head",
  "text-brand-700": "text-link",
  "text-brand-600": "text-link",
  "hover:text-brand-800": "hover:text-link-hover",
  "hover:text-brand-700": "hover:text-link-hover",
  "bg-brand-50": "bg-tint",
  "bg-brand-50/60": "bg-tint/60",
  "bg-brand-100": "bg-tint2",
  "bg-brand-200": "bg-tintline",
  "hover:bg-brand-50": "hover:bg-tint",
  "hover:bg-brand-100": "hover:bg-tint2",
  "ring-brand-100": "ring-tint2",
  "ring-brand-200": "ring-tintline",
  "border-brand-100": "border-tint2",
  "border-brand-200": "border-tintline",
  "decoration-brand-600": "decoration-link",
};

function mapToken(t) {
  if (MAP[t]) return MAP[t];
  const m = t.match(/^((?:[a-z-]+:)*)text-ink(\/\d+)?$/);
  if (m) return `${m[1]}text-fg${m[2] ?? ""}`;
  return t;
}

function transformString(s) {
  const toks = s.split(/(\s+)/);
  const hasWhite = toks.includes("bg-white");
  const hasBtnText = toks.includes("text-brand-900");
  if (hasWhite && hasBtnText) return s; // dark-panel button
  return toks.map((t) => (/^\s+$/.test(t) ? t : mapToken(t))).join("");
}

let total = 0;
for (const f of files) {
  let src;
  try { src = readFileSync(f, "utf8"); } catch { continue; }
  const out = src.replace(/(["`])((?:\\.|(?!\1)[^\\\n])*?)\1/g, (full, q, body) => {
    if (!/(bg-|text-|ring-|border-|decoration-)/.test(body)) return full;
    const t = transformString(body);
    if (t !== body) total++;
    return q + t + q;
  });
  if (out !== src) writeFileSync(f, out);
}
console.log("strings changed:", total);
