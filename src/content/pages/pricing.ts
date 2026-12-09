import type { PageContent } from "../types";

export const pages: PageContent[] = [
  {
    slug: "overview",
    title: "Pricing overview",
    h1: "How Zorfly plans and pricing work",
    seoTitle: "Zorfly Pricing: How Plans Work",
    description:
      "Zorfly plans are managed by platform operators through the Master Panel. We do not publish prices here; find out how plans work and how to get a quote.",
    eyebrow: "Pricing",
    lead: "Zorfly is a multi-tenant platform, and plans are managed centrally by platform operators. We do not publish prices on this website, so the quickest route to an answer is to talk to us.",
    audience: "Buyers and evaluators wanting to understand how Zorfly is packaged and priced",
    intent: "Understand how plans work and how to find out what applies to your company",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "text",
        heading: "How plans work",
        paragraphs: [
          "Zorfly serves many companies from one platform, each in its own fully isolated workspace. The people who run the platform manage companies, known as tenants, along with their plans and billing through the Master Panel.",
          "That means a plan is not something a company assembles from a public price list. It is arranged with the platform operator and applied to the company's tenant. This website does not list plan names, tiers or prices, because we would rather give you an accurate answer for your situation than a generic figure.",
          "If you need numbers to compare options or build a business case, contact us and describe what you want to do.",
        ],
      },
      {
        type: "cards",
        heading: "In this section",
        items: [
          { title: "Plans and tenants", body: "How a company's workspace relates to the plan applied to it." },
          { title: "Billing management", body: "What platform operators handle when it comes to billing, and what to ask about it." },
          { title: "Choosing a plan", body: "A list of questions to work through before you speak to us." },
          { title: "Pricing FAQ", body: "Short answers to the questions we hear most about cost." },
        ],
      },
      {
        type: "checklist",
        heading: "What helps us give you a useful answer",
        items: [
          "What you want to assess: for example, mistake finding in documents, images or videos.",
          "Whether you will also use learning, certification or recruitment features.",
          "Roughly how many people will take assessments and how often.",
          "Whether you need proctoring for some or all tests.",
          "Any questions about data isolation or access control.",
        ],
      },
      {
        type: "callout",
        heading: "No published prices",
        body: "Nothing on this site should be read as a quote or a commitment. Any commercial terms are agreed directly with Zorfly.",
      },
      {
        type: "text",
        heading: "Why a conversation beats a price list",
        paragraphs: [
          "Assessment software is rarely bought in a vacuum. A team that wants to check proofreading skills across one department has very different needs from an organisation that wants proctored tests, learning paths, certificates and recruitment drives all running at once. A single published figure would mislead one of them.",
          "Talking first lets us understand the scope, tell you plainly which parts of the platform are relevant, and avoid selling you capabilities you will not use. It also gives your finance and procurement colleagues a written proposal they can review, rather than a web page that may have changed since they last read it.",
        ],
      },
      {
        type: "steps",
        heading: "What to expect after you get in touch",
        intro: "A typical evaluation, described as advice on how to run it rather than a fixed process.",
        steps: [
          { title: "Share your goal", body: "Describe what you want to assess and who will be involved." },
          { title: "Clarify scope together", body: "Agree which areas of the platform matter to you and which can wait." },
          { title: "Review the proposal", body: "Compare what is offered against your own list and raise any gaps in writing." },
          { title: "Involve the right people", body: "Bring in IT, legal and finance early so that approval is not the slowest step." },
        ],
      },
    ],
    faqs: [
      { q: "Where can I see prices?", a: "Prices are not published on this website. Contact us to discuss what applies to your organisation." },
      { q: "Who sets up my plan?", a: "Platform operators manage plans for companies through the Master Panel." },
    ],
    related: ["plans-and-tenants", "billing-management", "choosing-a-plan", "pricing-faq"],
    cta: { label: "Contact us about pricing", href: "/company/contact" },
  },
  {
    slug: "plans-and-tenants",
    title: "Plans and tenants",
    h1: "Plans and tenants: how companies are set up",
    seoTitle: "Plans and Tenants in a Multi-Tenant Platform",
    description:
      "Understand how Zorfly tenants relate to plans: each company has its own isolated workspace, with plans managed by platform operators in the Master Panel.",
    eyebrow: "Pricing",
    lead: "In Zorfly, a tenant is a company workspace. A plan is attached to that tenant by platform operators, and the two are managed together.",
    audience: "Evaluators and administrators trying to understand the structure behind plans",
    intent: "Learn how tenants and plans relate in Zorfly",
    source: "verified",
    layout: "feature",
    blocks: [
      {
        type: "text",
        heading: "What a tenant is",
        paragraphs: [
          "Zorfly is a multi-tenant SaaS platform. Each company that uses it operates in a fully isolated workspace, with complete database-level data isolation. That workspace is the tenant.",
          "Inside a tenant, the company can build org charts, run assessments drawn from a shared question bank, and use the learning, recruitment and reporting tools. Access within the tenant is role- and permission-based.",
          "Platform operators, who work in the Master Panel rather than inside a single company's workspace, are the ones who manage tenants as a whole.",
        ],
      },
      {
        type: "steps",
        heading: "How the pieces relate",
        steps: [
          { title: "A company is added as a tenant", body: "Platform operators create and manage the company in the Master Panel." },
          { title: "A plan is applied", body: "The operator associates a plan with the tenant. Plan details are agreed with the company; they are not published here." },
          { title: "The company uses its workspace", body: "People in the company work within their isolated environment according to the roles they have been given." },
          { title: "Billing follows the arrangement", body: "Billing for the tenant is managed by operators, as covered on the billing management page." },
          { title: "Changes are handled centrally", body: "If needs change, the arrangement is reviewed with the operator rather than self-assembled." },
        ],
      },
      {
        type: "table",
        heading: "Who does what",
        columns: ["Party", "Typical responsibility"],
        rows: [
          ["Platform operator", "Manages tenants, plans and billing in the Master Panel"],
          ["Company administrator", "Configures the company's own workspace, org chart and users"],
          ["Assessors and managers", "Build and assign assessments, review results"],
          ["Participants", "Take assessments and learning, according to their access"],
        ],
      },
      {
        type: "callout",
        heading: "Details are not listed here",
        body: "What a given plan includes is a matter for your discussion with us. We do not describe plan contents on this site.",
      },
      {
        type: "checklist",
        heading: "Planning your tenant structure",
        intro: "General advice to settle before your workspace is configured.",
        items: [
          "Decide who will act as the company administrator and who will back them up.",
          "Sketch the org chart you want: departments, teams and reporting lines.",
          "List the roles you expect, such as assessors, reviewers, managers and participants.",
          "Decide whether recruitment will run in the same workspace as internal assessment.",
          "Agree who in your organisation is the point of contact for the platform operator.",
        ],
      },
      {
        type: "text",
        heading: "Why the separation matters",
        paragraphs: [
          "Separating the operator's responsibilities from the company's keeps day-to-day work simple. Your administrators never need to think about plan or billing mechanics while building a test or assigning a learning path, and operators do not need access to your assessment content to manage the commercial side.",
          "For a buyer, this also clarifies who to ask. Questions about how people use the workspace belong with your own administrators; questions about the arrangement itself belong with us.",
        ],
      },
    ],
    faqs: [
      { q: "Is my data shared with other companies?", a: "No. Each company works in a fully isolated workspace with database-level data isolation." },
      { q: "Can I change plan later?", a: "Plans are managed by platform operators, so any change is discussed with us." },
    ],
    related: ["overview", "billing-management", "choosing-a-plan"],
    cta: { label: "Discuss your setup", href: "/company/contact" },
  },
  {
    slug: "billing-management",
    title: "Billing management",
    h1: "Billing management for Zorfly tenants",
    seoTitle: "Billing Management for Zorfly Tenants",
    description:
      "How billing fits into the Zorfly platform: handled by platform operators in the Master Panel alongside tenants and plans, with no prices published online.",
    eyebrow: "Pricing",
    lead: "Billing is part of what platform operators manage in the Master Panel, together with companies and plans.",
    audience: "Finance contacts and administrators wondering how billing is handled",
    intent: "Understand where billing sits and what to ask about it",
    source: "verified",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "Where billing lives",
        paragraphs: [
          "Zorfly's Master Panel is the operators' console. It covers companies (tenants), plans and billing, along with platform-level matters such as integrations, email, AI settings and audit logs. Billing therefore sits alongside plan management, not inside each company's day-to-day workspace.",
          "For customers, this means billing arrangements are agreed with Zorfly and handled by operators. Company administrators focus on running assessments and training, while commercial and invoicing matters are handled through the relationship with the platform.",
          "We do not publish specific billing terms, currencies, invoice schedules or payment methods on this website. Those are discussed directly.",
        ],
      },
      {
        type: "checklist",
        heading: "Questions worth asking about billing",
        items: [
          "Who in your organisation should be the billing contact?",
          "How and when will you be invoiced?",
          "What happens to billing if your needs change during the term?",
          "How are changes to users or usage handled commercially?",
          "What documentation will your finance team need for approval and audit?",
          "How are queries about an invoice raised and resolved?",
        ],
      },
      {
        type: "cards",
        heading: "Billing and the audit trail",
        intro: "The Master Panel includes audit logs as part of its operator tooling.",
        items: [
          { title: "Why it matters", body: "Commercial changes to a tenant are the kind of event organisations like to be able to trace." },
          { title: "What to ask", body: "If auditability is important to you, ask us how changes to your tenant are recorded and what you can request to see." },
        ],
      },
      {
        type: "callout",
        heading: "No invented terms",
        body: "Any billing terms you receive come from Zorfly directly. Please rely on written confirmation rather than assumptions drawn from this page.",
      },
      {
        type: "steps",
        heading: "Preparing for a billing set-up conversation",
        intro: "Advice on getting the administrative side ready before you talk to us.",
        steps: [
          { title: "Name the owner", body: "Pick one person who will receive commercial correspondence and can answer questions quickly." },
          { title: "Gather procurement requirements", body: "Find out whether your organisation needs purchase orders, vendor forms or specific approvals." },
          { title: "Note internal review dates", body: "Budget cycles and renewal reviews can shape when you want arrangements to start or be revisited." },
          { title: "Agree how to record decisions", body: "Keep written confirmations together so that finance and administrators work from the same record." },
        ],
      },
      {
        type: "table",
        heading: "Who to ask about what",
        columns: ["Question", "Best place to ask"],
        rows: [
          ["How do I add a team or build an assessment?", "Your own company administrator"],
          ["What does our arrangement include?", "Zorfly, in writing"],
          ["Why does an invoice look different?", "Zorfly, via your billing contact"],
          ["Who can see our results?", "Your administrator, through role and permission settings"],
        ],
      },
      {
        type: "text",
        heading: "Keeping billing and usage aligned",
        paragraphs: [
          "Over time, how a company uses the platform can drift from what was first discussed. A new department may join, a recruitment drive may begin, or a scheduled programme may grow. Build a habit of reviewing usage with the people who manage your arrangement, so that commercial terms keep matching reality.",
          "A short review at a regular point in the year, held jointly by your administrator and finance contact, is usually enough to avoid surprises on either side.",
        ],
      },
    ],
    faqs: [
      { q: "Can company admins manage billing themselves?", a: "Billing is part of what platform operators manage in the Master Panel. Ask us about how your own arrangements work." },
      { q: "Where can I see payment methods?", a: "We do not list them here. Contact us and we will explain what applies." },
    ],
    related: ["plans-and-tenants", "overview", "pricing-faq"],
    cta: { label: "Ask about billing", href: "/company/contact" },
  },
  {
    slug: "choosing-a-plan",
    title: "Choosing a plan",
    h1: "How to approach choosing a plan",
    seoTitle: "Choosing a Plan: Questions to Ask First",
    description:
      "A neutral checklist of questions to answer before you discuss a plan for assessment, learning and recruitment software, so you get a quote that fits.",
    eyebrow: "Guidance",
    lead: "You will get a better answer if you arrive with clear needs. This page lists the questions worth working through, without naming plans or prices.",
    audience: "Buyers preparing for a conversation about plans",
    intent: "Prepare to choose a plan that fits actual needs",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "Start with the outcome, not the feature list",
        paragraphs: [
          "It is tempting to compare tools by ticking off features. A better start is to describe the outcome. Do you want to find out whether staff can catch errors in documents? To train people where they are weak? To screen applicants fairly? Each answer points to different parts of the platform.",
          "Once you can describe the outcome in a sentence or two, the conversation with us can focus on whether and how Zorfly supports it and on what arrangement would suit your organisation.",
        ],
      },
      {
        type: "checklist",
        heading: "Questions about your needs",
        items: [
          "Which areas will you use: assessment, learning, recruitment, reporting, certification?",
          "How many people will take part, and will that number change over the year?",
          "Will assessments be occasional, scheduled on a cycle, or continuous?",
          "Do you need webcam proctoring and anti-cheating controls for every test or only some?",
          "Do you have several departments or locations that need an org chart structure?",
          "Do you need data exports or scheduled report emails for stakeholders?",
        ],
      },
      {
        type: "checklist",
        heading: "Questions to put to us",
        items: [
          "What does the arrangement include and exclude in plain terms?",
          "How is the arrangement reviewed if our usage grows or shrinks?",
          "What support can we expect during set-up?",
          "How are data isolation and access control explained for our compliance team?",
          "What is the process for ending or changing the arrangement?",
        ],
      },
      {
        type: "steps",
        heading: "A sensible sequence",
        steps: [
          { title: "Write down the goal", body: "One short statement of what you are trying to achieve." },
          { title: "List the stakeholders", body: "Who approves, who administers, who takes tests." },
          { title: "Contact us", body: "Share the goal and the answers above." },
          { title: "Review in writing", body: "Compare the proposal with your list and ask about any gap." },
        ],
      },
      {
        type: "cards",
        heading: "Common ways to frame a need",
        intro: "Illustrative example framings, not plans or packages.",
        items: [
          { title: "Skills check", body: "You mainly want to find out how well people spot grammatical, spelling, formatting or attention-to-detail mistakes." },
          { title: "Assess and train", body: "You want to find capability gaps and send the right learning materials to the right people." },
          { title: "Screening", body: "You want proctored assessments for applicants, using public application links or invite-only access." },
          { title: "Ongoing programme", body: "You want scheduled assessments, reminders, certificates and regular reporting for stakeholders." },
        ],
      },
      {
        type: "text",
        heading: "Common mistakes when evaluating",
        paragraphs: [
          "The most frequent error is sizing a purchase on the first pilot. A small trial group can tell you whether the test content is right, but it says little about what happens when several departments adopt the platform. Describe where you expect to be in a year as well as where you start.",
          "Another is leaving out the people who will administer the platform. Those who build tests, review results and manage users will live with the decision every week, so let them see the proposal before it is signed.",
        ],
      },
    ],
    faqs: [
      { q: "Is there a free trial?", a: "We do not state trial terms on this website. Ask us what is available." },
      { q: "Should I involve IT or legal early?", a: "It usually saves time, especially for questions about data isolation, access control and contracts." },
    ],
    related: ["overview", "plans-and-tenants", "pricing-faq"],
    cta: { label: "Start the conversation", href: "/company/contact" },
  },
  {
    slug: "pricing-faq",
    title: "Pricing FAQ",
    h1: "Pricing: frequently asked questions",
    seoTitle: "Zorfly Pricing FAQ: Plans, Billing and Quotes",
    description:
      "Answers to common questions about Zorfly plans, billing and quotes: why there are no published prices, who manages plans and how to get an accurate figure.",
    eyebrow: "FAQ",
    lead: "Straight answers to the questions people ask about cost, plans and billing.",
    audience: "Evaluators who want a quick answer on pricing",
    intent: "Find direct answers about how Zorfly pricing works",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "text",
        heading: "The short version",
        paragraphs: [
          "Zorfly does not publish prices on this website. Plans are managed by platform operators through the Master Panel, together with tenants and billing. To learn what applies to your organisation, contact us.",
          "Below are the questions that come up most often, answered only with what we can state with confidence.",
        ],
      },
      {
        type: "cards",
        heading: "Common questions at a glance",
        items: [
          { title: "Are there published plan names?", body: "Not on this site. Plan details are discussed directly." },
          { title: "Who manages plans?", body: "Platform operators, in the Master Panel." },
          { title: "Does each company get its own workspace?", body: "Yes, a fully isolated workspace with database-level data isolation." },
          { title: "Where do I start?", body: "Use the contact page and tell us what you want to achieve." },
        ],
      },
      {
        type: "checklist",
        heading: "Have these ready when you contact us",
        items: [
          "The purpose of your assessments.",
          "An estimate of participants and frequency.",
          "Which features matter most to you.",
          "Any approval or procurement process we should know about.",
        ],
      },
      {
        type: "callout",
        heading: "About this page",
        body: "This page is informational. It is not an offer, and nothing here should be read as a commitment on price or terms.",
      },
      {
        type: "table",
        heading: "Where to find related information",
        columns: ["If you want to know", "Go to"],
        rows: [
          ["How tenants and plans relate", "Plans and tenants page"],
          ["Where billing is handled", "Billing management page"],
          ["How to prepare for a quote", "Choosing a plan page"],
          ["Whether we can discuss your case", "The contact page"],
        ],
      },
      {
        type: "text",
        heading: "What this page cannot answer",
        paragraphs: [
          "Some questions will always need a direct answer: what an arrangement covers, how long it runs, how changes are handled and what support looks like. We keep those out of public pages on purpose, so that nothing you read here is out of date or taken out of context.",
          "If a question is not covered above, send it to us as it stands. A short, specific question usually gets a faster and more useful reply than a general request for pricing.",
        ],
      },
      {
        type: "cards",
        heading: "Points people often raise",
        items: [
          { title: "Comparing with other tools", body: "Compare on the outcome you need, such as finding attention-to-detail errors, rather than on feature counts alone." },
          { title: "Internal approval", body: "Ask early what your organisation needs to see in writing, so the proposal can be shaped to fit." },
          { title: "Growth", body: "Tell us if you expect to add teams, assessments or recruitment drives later, so that any arrangement can reflect it." },
          { title: "Security questions", body: "Zorfly gives each company a fully isolated workspace with role- and permission-based access; ask us for anything beyond that." },
        ],
      },
      {
        type: "text",
        heading: "A note on trials and demonstrations",
        paragraphs: [
          "People often ask to see the platform before committing. We do not state trial or demonstration terms on this website, so please ask directly. When you do, say what you would like to see, such as how a mistake finding test is built or how results are reviewed, so that the conversation is focused on your real questions.",
          "Where possible, include the colleague who will build the tests. Their questions are often the most revealing about whether the platform fits.",
        ],
      },
    ],
    faqs: [
      { q: "Why are prices not listed?", a: "Plans are arranged with platform operators for each company, so we discuss pricing directly rather than publishing a generic list." },
      { q: "Can I see the platform before buying?", a: "Ask us what is available. The app login is at https://app.zorfly.com/log-in for existing users." },
      { q: "Does the plan affect data isolation?", a: "No statement is made here that ties isolation to a plan. Every company operates in an isolated workspace." },
      { q: "How do I get a quote?", a: "Contact us with a short description of your needs." },
    ],
    related: ["overview", "plans-and-tenants", "billing-management", "choosing-a-plan"],
    cta: { label: "Request a conversation", href: "/company/contact" },
  },
];
