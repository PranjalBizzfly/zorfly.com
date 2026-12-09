import Link from "next/link";
import { navLinkTo } from "@/lib/nav";

export const metadata = { title: "Page Not Found | Zorfly", robots: { index: false } };

export default function NotFound() {
  const siteMap = navLinkTo("company", "Site Map");
  return (
    <div className="mx-auto max-w-2xl px-4 py-14 text-center sm:py-28">
      <p className="text-sm font-semibold uppercase tracking-wider text-link">404</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">We Could Not Find That Page</h1>
      <p className="mt-4 text-fg/70">It may have moved. Try the site map or head back to the homepage.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded-lg bg-brand-700 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-800">Home</Link>
        <Link href={siteMap.href} className="rounded-lg border border-black/15 px-5 py-3 text-sm font-semibold hover:bg-black/5">{siteMap.label}</Link>
      </div>
    </div>
  );
}
