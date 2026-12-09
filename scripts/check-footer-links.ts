import { ALL_PAGES } from "../src/content/index";
import { routeFor } from "../src/lib/routes";
import { buildFooter } from "../src/lib/footer-links";

const routes = new Set(ALL_PAGES.map((e) => routeFor(e.category, e.page.slug)));
const f = buildFooter();
const links = [
  ...(f.badge ? [f.badge] : []),
  ...(f.contact ? [f.contact] : []),
  ...[f.insights, ...f.flow, f.solutions].flatMap((c) => [c.hub, ...c.links]),
  ...f.site.flatMap((g) => g.links),
  ...(f.dealsHub ? [f.dealsHub] : []),
  ...f.deals,
  ...f.bottom,
].filter((l) => !l.external);
const missing = links.filter((l) => !routes.has(l.href));
console.log(`footer links checked: ${links.length}, missing: ${missing.length}`);
missing.forEach((l) => console.log("  MISSING " + l.href));
process.exit(missing.length ? 1 : 0);
