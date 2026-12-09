import type { Metadata } from "next";
import Link from "next/link";
import { Award, ChartColumn, ClipboardCheck, Heart, Landmark, Star, Target, type LucideIcon } from "lucide-react";
import type { CSSProperties } from "react";
import { TypedText } from "@/components/TypedText";
import "./recognition.css";
import { verifiedAwards, recognitionPlatforms, recognitionThemes } from "@/content/recognition";
import { AwardBadge, Medallion } from "@/components/recognition/AwardBadge";
import { RecognitionSection } from "@/components/recognition/RecognitionSection";

/* Improves the existing /about-zorfly/awards page (it replaces the generic content-driven version). */
export const metadata: Metadata = {
  title: "Recognition",
  description: "Awards and recognition for Zorfly. Verified awards are published here once received, along with the review platforms where Zorfly may be reviewed.",
  alternates: { canonical: "/about-zorfly/awards" },
};

const THEME_ICONS: Record<string, LucideIcon> = {
  "Industry Awards": Award,
  "Best Service Provider": Star,
  "Best Assessment Software Company": Target,
  "B2B Service Excellence": Landmark,
  "Customer Choice Awards": Heart,
  "Industry Rankings": ChartColumn,
  "Software & Platform Review Recognition": ClipboardCheck,
};

const Icon = ({ d: Glyph, size = 20 }: { d: LucideIcon; size?: number }) => <Glyph size={size} strokeWidth={1.7} aria-hidden="true" />;

const idx = (i: number) => ({ "--i": i }) as CSSProperties;

export default function RecognitionPage() {
  const hasVerified = verifiedAwards.length > 0;
  return (
    <div className="rc-page">
      <section className="rc-hero" aria-labelledby="rc-hero-h">
        <div className="rc-hero-light" aria-hidden="true" />
        <div className="rc-hero-grid" aria-hidden="true" />
        <div className="rc-wrap rc-hero-in">
          <div className="rc-hero-medal">
            <div className="rc-float">
              <Medallion tone="gold" size={176}>
                <Star size={38} fill="currentColor" aria-hidden="true" />
              </Medallion>
              <span className="rc-sweep" aria-hidden="true" />
            </div>
            <span className="rc-hero-plinth" aria-hidden="true" />
          </div>
          <p className="rc-eyebrow rc-eyebrow-center"><span aria-hidden="true" />Awards &amp; Recognition<span aria-hidden="true" /></p>
          <h1 id="rc-hero-h"><TypedText text="Recognised For" /> <em><TypedText text="Excellence" /></em></h1>
          <p className="rc-lede">
            Zorfly is building its track record. We never claim awards we have not earned: every verified award or rating
            will be published on this page.
          </p>
          <div className="rc-hero-actions">
            <a className="rc-btn rc-btn-primary" href="#featured">View Verified Awards</a>
            <a className="rc-btn rc-btn-ghost" href="#platforms">Explore Review Platforms</a>
          </div>
          <ul className="rc-principles" aria-label="Our recognition principles">
            <li>Verified Sources Only</li>
            <li>No Invented Ratings</li>
          </ul>
        </div>
      </section>

      <RecognitionSection id="featured" eyebrow="Featured" title="Featured Recognition" intro="Awards appear here only after they are issued and can be checked on the issuing platform.">
        {hasVerified ? (
          <div className="rc-grid rc-stagger">{verifiedAwards.map((a, i) => <div key={a.id} style={idx(i)}><AwardBadge item={a} /></div>)}</div>
        ) : (
          <div className="rc-empty rc-stagger">
            <div className="rc-slots" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <div key={i} className="rc-slot" style={idx(i)}>
                  <span className="rc-slot-ring" />
                  <span className="rc-slot-shimmer" />
                </div>
              ))}
            </div>
            <div className="rc-empty-copy" style={idx(3)}>
              <h3>Verified Awards Will Appear Here</h3>
              <p>These places are reserved for recognition Zorfly earns. Each award will be shown with its year and a link to verify it.</p>
            </div>
          </div>
        )}
      </RecognitionSection>

      <RecognitionSection id="themes" tone="alt" eyebrow="Working Towards" title="Recognition Categories" intro="The kinds of recognition Zorfly is working towards. None of these have been awarded.">
        <div className="rc-themes rc-stagger">
          {recognitionThemes.map((t, i) => (
            <article key={t.title} className="rc-theme" style={idx(i)}>
              <div className="rc-theme-top">
                <span className="rc-theme-ico"><Icon d={THEME_ICONS[t.title] ?? THEME_ICONS["Industry Awards"]} /></span>
                <span className="rc-pill rc-pill-pot"><i aria-hidden="true" />Not Yet Awarded</span>
              </div>
              <h3>{t.title}</h3>
              <p>{t.description}</p>
              <p className="rc-theme-plat"><span>Relevant Platforms</span>{t.platforms.join(" · ")}</p>
            </article>
          ))}
        </div>
      </RecognitionSection>

      <RecognitionSection id="platforms" eyebrow="Customer Ratings" title="Customer Ratings & Review Platforms" intro="Public platforms where customers may review Zorfly in future. No ratings are shown because none have been verified.">
        <ul className="rc-platforms rc-stagger">
          {recognitionPlatforms.map((p, i) => (
            <li key={p.id} style={idx(i)}>
              <span className="rc-mono" aria-hidden="true">{p.mark}</span>
              <span className="rc-platforms-txt"><b>{p.platform}</b><small>{p.category}</small></span>
              <span className="rc-rating">No Rating Yet</span>
            </li>
          ))}
        </ul>
      </RecognitionSection>

      <RecognitionSection id="gallery" tone="alt" eyebrow="Gallery" title="Award Gallery" intro="Badge cards for each platform. Potential platforms are not awards and carry no rating.">
        <div className="rc-grid rc-stagger">
          {[...verifiedAwards, ...recognitionPlatforms].map((a, i) => <div key={a.id} style={idx(i)}><AwardBadge item={a} /></div>)}
        </div>
      </RecognitionSection>

      <section className="rc-cta-wrap" aria-labelledby="rc-cta-h">
        <div className="rc-wrap">
          <div className="rc-cta">
            <h2 id="rc-cta-h">Using Zorfly?</h2>
            <p>Honest feedback helps us improve. Tell us how Zorfly works for your team.</p>
            <Link className="rc-btn rc-btn-primary" href="/company/contact">Share Your Feedback</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
