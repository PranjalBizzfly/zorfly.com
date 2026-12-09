/** Shared text helpers: URL slugs and Title Case. Pure functions, safe on server and client. */

/** "Plans & Pricing" -> "plans-and-pricing". Apostrophes are dropped, everything else becomes a hyphen. */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Title Case: the first letter of every word is a capital ("Book A Free Demo").
 * Words that already carry their own spelling are left alone: anything with a capital after the
 * first letter (iPhone, WhatsApp, API, SaaS, FAQs) and anything that looks like an email, URL or domain.
 */
export function toTitleCase(input: string): string {
  return input
    .split(/(\s+|-)/)
    .map((token) => {
      if (!token || /^(\s+|-)$/.test(token)) return token;
      if (/[@/:]/.test(token) || /\w\.\w/.test(token)) return token;
      const first = token.search(/[A-Za-z]/);
      if (first === -1) return token;
      if (/[A-Z]/.test(token.slice(first + 1))) return token;
      return token.slice(0, first) + token[first].toUpperCase() + token.slice(first + 1);
    })
    .join("");
}
