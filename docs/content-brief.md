# Content Brief for Zorfly page writers

You write page content as TypeScript data (see `src/content/types.ts`, type `PageContent`).
Read `src/content/types.ts` and `docs/source-content-inventory.md` first.

## Verified facts about Zorfly (the ONLY product facts you may state)
Zorfly is a multi-tenant SaaS platform for assessing, training and recruiting talent. It is specifically designed as
**Mistake Finding Assessment Test software**; tests can evaluate common workplace errors: grammatical, spelling,
formatting and attention-to-detail mistakes.
- Companies operate in fully isolated workspaces, can build org charts, and run assessments drawn from a shared question bank.
- Formats range from multiple-choice to practical exercises, such as identifying faults in images, documents or videos.
- Automated scoring, anti-cheating controls, webcam proctoring.
- Highlighting specific capability gaps helps deliver targeted learning materials to the right employees.
- The same proctored assessments can be extended to recruitment via public application links.
- Scheduled assessments, certifications, automated reminders, reporting.
- Master Panel lets platform operators manage tenants (companies), plans, billing, integrations (also email, AI, audit logs, Servexa support integration).
- Assessment: question bank, test builder, assignments, auto-scoring, proctoring, retakes, results, reviews.
- Learning: material library, learning paths, graded learning tests, practice mode, individual progress tracking.
- Recruitment: recruitment drives, candidate portal, invite-only access, ranked results (plus public application links).
- Reporting: dashboards, analytics, scheduled report emails, data exports, certificates.
- Access control: role- and permission-based access throughout; complete database-level data isolation for every company.
- App login lives at https://app.zorfly.com/log-in

## Hard rules
1. Do NOT invent: features, AI capabilities, question formats beyond those above, integrations (other than Servexa), pricing or plan names/prices,
   customers, testimonials, statistics, certifications/compliance standards, encryption details, security guarantees, scoring algorithms,
   technical specs, company history, team names, addresses, emails, phone numbers.
2. When a detail is not verified, describe it at the level of the verified fact, or say it is configured by the company/operator, or
   say "contact us to discuss". Never fabricate specifics (no numbers of questions, minutes, percentages, file sizes, limits).
3. You MAY add genuinely useful general-practice guidance (e.g. how to write a good proofreading question, how to plan a training
   programme, how to review results fairly) as long as it is framed as advice, not as a Zorfly capability. Set `source: "general-guidance"` for pages that are mostly advice.
4. Do not turn Zorfly into a generic LMS/HR suite. Keep the Mistake Finding positioning.
5. Never write fake screenshots, fake dashboards data, "trusted by", "X% faster", or example customer stories. Illustrative
   scenarios must be explicitly labelled "illustrative example" and contain no numbers presented as results.
6. Pricing/Legal: no prices. Legal pages are plain-language website policy pages; do not claim specific legal entities, jurisdictions,
   registration numbers or addresses; mark anything needing the company's legal review with a callout block saying the text must be reviewed by Zorfly's legal counsel before publication.

## Quality bar
- Every page is unique in purpose and text. No templated paragraphs with swapped keywords. No filler.
- 450-800 words of body copy per page across blocks (cards/steps/checklist count). At least 4 blocks, vary block types, and vary
  the order of blocks between pages. Include at least one `faqs` array (2-4 Q&As) on most pages (omit on legal).
- `seoTitle` <= 60 chars, unique, ends without brand repetition issues (site appends nothing, so include "Zorfly" in at most half of them).
- `description` 130-160 chars, unique, written for a searcher.
- `h1` unique, natural. `lead` 1-2 sentences. `eyebrow` short label.
- `related`: 2-4 slugs from the SAME category file set you were given (must exist). Cross-category links are added by the app.
- `cta`: optional; href must be one of: "/company/contact", "https://app.zorfly.com/log-in", or a same-site path like "/learning/learning-paths".
  Only link to same-site paths you are certain exist: category hubs `/<category-key>` always exist. Category keys: company,
  assessment-platform, mistake-finding, question-bank-test-builder, proctoring, learning, recruitment, reporting,
  certifications-scheduling, master-panel, access-control, integrations, solutions, resources, support, pricing, legal.
- `layout` choose: feature (capability pages), workflow (step processes), guide (how-to/advice), usecase (scenarios/problems), reference (definitions/lists). Mix them.
- Write in clear professional English (British or American, but consistent). Use only straight double quotes inside TS strings or
  escape properly; prefer template literals if a string contains double quotes. The file MUST compile under `tsc --strict`.
- The first page of each category is the hub with slug "overview" (it introduces the category and its subtopics, cards pointing at what the category covers).
- Slugs: lowercase-kebab-case, descriptive, unique within the category.

## Output
Write one TS file per assignment at the path given, exactly:

```ts
import type { PageContent } from "../types";
export const pages: PageContent[] = [ /* ... */ ];
```
Produce EXACTLY the number of pages requested. After writing, run `npx tsc --noEmit -p .` from the project root and fix errors in your file only.
Do not touch other files. Final reply: list of slugs only.
