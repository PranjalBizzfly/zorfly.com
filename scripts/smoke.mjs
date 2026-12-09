// Smoke test against a running server: node scripts/smoke.mjs [baseUrl]
import { readFileSync } from "node:fs";

const base = process.argv[2] ?? "http://localhost:4123";
const sm = await (await fetch(base + "/sitemap.xml")).text();
const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
console.log("sitemap urls:", urls.length);

let bad = 0;
const titles = new Set();
let noCanon = 0, noH1 = 0, multiH1 = 0, dupTitle = 0;
for (const p of urls) {
  const res = await fetch(base + p);
  const html = await res.text();
  if (res.status !== 200) { bad++; console.log("BAD", res.status, p); continue; }
  const t = html.match(/<title>([^<]*)<\/title>/)?.[1];
  if (!t || titles.has(t)) dupTitle++;
  titles.add(t);
  if (!/rel="canonical"/.test(html)) noCanon++;
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 === 0) noH1++;
  if (h1 > 1) multiH1++;
  if (/noindex/.test(html)) console.log("NOINDEX", p);
}
console.log({ bad, dupTitle, noCanon, noH1, multiH1 });
console.log("404:", (await fetch(base + "/does-not-exist")).status);
console.log("robots:", (await (await fetch(base + "/robots.txt")).text()).replace(/\n/g, " | "));
const post = (body) => fetch(base + "/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
let r = await post({ name: "", email: "x", message: "hi" });
console.log("contact invalid:", r.status, await r.text());
r = await post({ name: "Test", email: "a@b.co", message: "hello there friend" });
console.log("contact valid (no webhook):", r.status, await r.text());
void readFileSync;
