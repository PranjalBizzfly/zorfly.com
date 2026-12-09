import type { Metadata } from "next";
import { EyeOff, MessageCircleQuestion, ShieldCheck, Sparkles } from "lucide-react";
import { AskForm } from "@/components/ama/AskForm";
import { PublicQAList } from "@/components/ama/PublicQA";
import { listPublished } from "@/lib/ama/db";
import { SITE_URL } from "@/lib/site";

const TITLE = "Ask Me Anything (AMA) | Zorfly";
const DESCRIPTION =
  "Ask your question about experience, expertise, business and careers. Browse the answers that have been reviewed and published.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/ama" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/ama`, type: "website" },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
};

// Published content changes at runtime, so this page is rendered per request (and reads the database).
export const dynamic = "force-dynamic";

export default function AmaPage() {
  let initial: ReturnType<typeof listPublished>;
  try {
    initial = listPublished({ limit: 10 });
  } catch (e) {
    console.error("AMA list failed", e);
    initial = { items: [], total: 0, page: 1, limit: 10, hasMore: false };
  }

  // FAQPage fits here: the answers are written by the site owner, not by visitors.
  const jsonLd = initial.items.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: initial.items.map((i) => ({
          "@type": "Question",
          name: i.question,
          acceptedAnswer: { "@type": "Answer", text: i.answer },
        })),
      }
    : null;

  return (
    <>
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />}

      <section className="relative overflow-hidden bg-linear-to-br from-brand-700 via-brand-900 to-brand-950 text-white">
        <div className="bg-grid absolute inset-0" />
        <div className="relative mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:py-24">
          <p className="rise inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-200">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Ask Me Anything
          </p>
          <h1 className="rise mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Ask Me Anything</h1>
          <p className="rise mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/80">
            Curious about knowledge, expertise, experiences, insights or anything in between? Send your question. Selected
            questions are answered and published here for everyone to read.
          </p>
          <div className="rise mt-8 flex flex-wrap justify-center gap-3">
            <a href="#ask" className="rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-brand-900 shadow hover:bg-brand-50">Ask your question</a>
            <a href="#answers" className="rounded-lg border border-white/30 px-6 py-3.5 text-sm font-semibold hover:bg-white/10">Read the answers</a>
          </div>
        </div>
      </section>

      <section id="ask" className="mx-auto grid max-w-6xl scroll-mt-24 gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[1.6fr_1fr] lg:px-8">
        <AskForm />
        <aside aria-label="How it works" className="space-y-4 lg:pt-2">
          {[
            { i: MessageCircleQuestion, t: "How it works", b: "You submit a question. It is reviewed, and selected questions are answered and published on this page." },
            { i: EyeOff, t: "What anonymous means", b: "We do not collect or store your name or email, and nothing that identifies you is shown. The question appears as “Anonymous”." },
            { i: ShieldCheck, t: "Nothing is published automatically", b: "Every question is reviewed first. Your name is shown publicly only if you gave one, did not choose anonymous, and it is approved." },
          ].map((x) => (
            <div key={x.t} className="rounded-2xl bg-tint p-5 ring-1 ring-tint2">
              <x.i className="h-6 w-6 text-link" aria-hidden="true" />
              <h2 className="mt-3 font-semibold">{x.t}</h2>
              <p className="mt-1 text-sm leading-relaxed text-fg/70">{x.b}</p>
            </div>
          ))}
        </aside>
      </section>

      <section id="answers" aria-labelledby="answers-h" className="mx-auto max-w-3xl scroll-mt-24 px-4 pb-10 sm:px-6">
        <h2 id="answers-h" className="text-3xl font-bold tracking-tight">Questions and answers</h2>
        <p className="mb-6 mt-2 text-fg/70">Search or filter the published answers by category.</p>
        <PublicQAList initial={initial} />
      </section>
    </>
  );
}
