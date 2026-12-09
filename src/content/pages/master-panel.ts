import type { PageContent } from "../types";

export const pages: PageContent[] = [
  {
    slug: "overview",
    title: "Master Panel",
    h1: "Zorfly Master Panel for platform operators",
    seoTitle: "Zorfly Master Panel: Manage Tenants, Plans and Billing",
    description:
      "The Zorfly Master Panel is where platform operators manage companies, plans, billing, email, AI, integrations, audit logs and the Servexa support integration.",
    eyebrow: "Master Panel",
    lead:
      "The Master Panel is the operator-side control area of Zorfly. It is where the people who run the platform manage the companies that use it.",
    audience: "Platform operators, resellers and administrators responsible for running Zorfly for many companies.",
    intent: "Understand what the Zorfly Master Panel is and which operator areas it covers.",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "text",
        heading: "What the Master Panel is",
        paragraphs: [
          "Zorfly is a multi-tenant platform for assessing, training and recruiting talent, and it is built around Mistake Finding Assessment Tests. Every company that uses Zorfly works in its own isolated workspace. Someone has to look after the platform that hosts all of those workspaces, and that is the purpose of the Master Panel.",
          "Where a company administrator manages assessments, learners and results inside one workspace, a platform operator uses the Master Panel to manage the tenants themselves: which companies exist, which plan they are on, how they are billed and which platform services are connected.",
          "This section of the site explains each area of the Master Panel in plain language, and adds practical guidance on running a multi-tenant platform well. Where a detail depends on how your own platform is configured, the pages say so rather than guessing.",
        ],
      },
      {
        type: "cards",
        heading: "Areas the Master Panel covers",
        intro: "Each area below has its own page with more detail.",
        items: [
          { title: "Companies and tenants", body: "Manage the companies on the platform, from first setup through to ongoing administration. See company management and tenant management." },
          { title: "Plans and billing", body: "Handle subscription plans and billing management for the companies you serve." },
          { title: "Email configuration", body: "Operators configure how the platform sends email, such as reminders and report emails." },
          { title: "AI configuration", body: "Operators manage AI configuration for the platform. The page describes the operator's role only." },
          { title: "Integrations", body: "Manage integrations, including the Servexa support integration." },
          { title: "Audit logs", body: "Review a record of activity to support accountability and investigation." },
        ],
      },
      {
        type: "checklist",
        heading: "Who should use it",
        items: [
          "Operators who onboard and look after several companies on one Zorfly platform.",
          "Administrators who own billing and plan decisions across tenants.",
          "Support leads who need an audit trail when investigating a question.",
          "Anyone who wants to understand where operator responsibility ends and company administrator responsibility begins.",
        ],
      },
      {
        type: "callout",
        heading: "Operator area, not the company workspace",
        body: "The Master Panel is separate from the day-to-day company workspace. Company administrators sign in to the app at the usual login address and manage their own assessments, learning and recruitment. Operator tasks belong in the Master Panel.",
      },
      {
        type: "text",
        heading: "How to read this section",
        paragraphs: [
          "If you are new, start with company management and onboarding a new company, then read about plans and billing. If you are already operating a platform, the guidance pages on operating a multi-tenant platform, tenant lifecycle planning and auditing platform changes are written as general practice advice you can adapt.",
          "The FAQ page collects short answers to the questions operators ask most often. For anything not covered here, contact us to discuss your situation.",
        ],
      },
    ],
    faqs: [
      { q: "Who uses the Master Panel?", a: "Platform operators who manage companies, plans, billing and integrations for a Zorfly platform. Company administrators work inside their own workspace instead." },
      { q: "Does the Master Panel show assessment content from companies?", a: "Companies run in isolated workspaces with database-level data isolation. The Master Panel is for managing tenants, not for working inside their assessments." },
      { q: "Where do I sign in to the app?", a: "The app login is at https://app.zorfly.com/log-in." },
    ],
    related: ["company-management", "tenant-management", "subscription-plans", "audit-logs"],
    cta: { label: "Contact us to discuss", href: "/company/contact" },
  },
  {
    slug: "company-management",
    title: "Company management",
    h1: "Company management in the Zorfly Master Panel",
    seoTitle: "Company Management in the Zorfly Master Panel",
    description:
      "See how platform operators manage the companies on Zorfly through the Master Panel, and how that differs from what company administrators do in their own workspace.",
    eyebrow: "Company management",
    lead:
      "In Zorfly, each customer organisation is a company. Operators use the Master Panel to keep track of those companies and manage them as tenants of the platform.",
    audience: "Platform operators and account managers.",
    intent: "Learn what managing companies means in the Master Panel.",
    source: "verified",
    layout: "feature",
    blocks: [
      {
        type: "text",
        heading: "A company is a tenant",
        paragraphs: [
          "Zorfly is multi-tenant: many companies share one platform, yet each company has a fully isolated workspace with complete database-level data isolation. The Master Panel is where operators manage the companies themselves, as distinct from the people and assessments inside each company.",
          "Company management is therefore about the relationship between the platform and the organisation: that the company exists, that it is attached to a plan, that billing is arranged, and that the platform services it needs are available to it.",
        ],
      },
      {
        type: "cards",
        heading: "What operators look after",
        items: [
          { title: "Company records", body: "The operator keeps the platform's list of companies accurate, so that every tenant can be identified and supported." },
          { title: "Plans and billing", body: "Each company is associated with a subscription plan and a billing arrangement, covered on their own pages." },
          { title: "Platform services", body: "Email, integrations and similar services are managed by the operator and made available to companies." },
          { title: "Oversight", body: "Audit logs help operators understand what has changed on the platform and when." },
        ],
      },
      {
        type: "table",
        heading: "Operator and company responsibilities",
        intro: "A simple way to remember the split.",
        columns: ["Topic", "Operator (Master Panel)", "Company administrator (workspace)"],
        rows: [
          ["Existence of the company", "Creates and maintains the tenant", "Works within it"],
          ["Plan and billing", "Manages the arrangement", "Uses what the plan provides"],
          ["Assessments and question content", "Not the operator's day-to-day task", "Builds, assigns and reviews"],
          ["Users and roles inside the company", "Not the operator's day-to-day task", "Manages through role and permission-based access"],
        ],
      },
      {
        type: "checklist",
        heading: "Good habits for managing companies",
        items: [
          "Keep a clear internal owner for every company on the platform.",
          "Record why a company was set up and what was agreed with them.",
          "Review plan and billing arrangements when a company's needs change.",
          "Use audit logs when you need to explain a change to a company.",
          "Direct workspace questions to the company administrator rather than changing things on their behalf.",
        ],
      },
      {
        type: "callout",
        heading: "Respect the isolation boundary",
        body: "Company management should not blur into running a company's assessments for it. Keeping that boundary clear is part of what makes isolated workspaces trustworthy to the organisations that rely on them.",
      },
      {
        type: "steps",
        heading: "A routine for keeping company records trustworthy",
        intro: "General advice for operators, not a description of specific Master Panel screens.",
        steps: [
          { title: "Verify the name and administrator", body: "When a company is added, confirm the exact organisation name and the named administrator with the customer, so support never has to guess who they are speaking to." },
          { title: "Check for duplicates", body: "Before creating a record, look for an existing tenant for the same organisation. Two tenants for one customer split its history and confuse billing." },
          { title: "Review quarterly", body: "Walk through the list of companies at a regular interval and ask whether each is still active, still on the right plan and still has a responsible owner." },
          { title: "Retire deliberately", body: "When a company stops using Zorfly, agree the end of service with them and record the decision rather than letting the tenant quietly go stale." },
        ],
      },
      {
        type: "text",
        heading: "Handling requests that cross the boundary",
        paragraphs: [
          "Operators regularly receive requests that sound simple but sit on the company side of the line: a customer asks you to rebuild a test, reassign a learner or correct a result. The safest response is to explain where the task lives and offer to walk the administrator through it, since the workspace belongs to the company.",
          "Requests that do belong to the operator, such as questions about plan, billing arrangement or platform email behaviour, deserve a quick and documented answer. Keeping a short log of the requests you receive, even informally, reveals patterns. If many companies ask the same question, the right fix is usually clearer onboarding rather than more individual explanations.",
        ],
      },
    ],
    faqs: [
      { q: "How often should I review the list of companies?", a: "Choose a rhythm you can sustain, such as a regular monthly or quarterly review, and record what you checked each time." },
      { q: "Is a company the same as a tenant?", a: "Yes. On Zorfly, a company is a tenant of the platform with its own isolated workspace." },
      { q: "Can operators edit a company's assessments?", a: "Assessment work belongs to company administrators in their workspace. The Master Panel is for tenant-level management." },
    ],
    related: ["tenant-management", "onboarding-a-new-company", "master-panel-and-company-admins"],
    cta: { label: "Talk to us about your platform", href: "/company/contact" },
  },
  {
    slug: "tenant-management",
    title: "Tenant management",
    h1: "Tenant management on Zorfly",
    seoTitle: "Tenant Management for a Multi-Tenant Assessment Platform",
    description:
      "Understand tenant management in the Zorfly Master Panel: how operators oversee isolated company workspaces, plans, billing and platform services across tenants.",
    eyebrow: "Tenant management",
    lead:
      "Tenant management is the operator's view of the platform: many isolated company workspaces, looked after from one place.",
    audience: "Platform operators and technical administrators.",
    intent: "Understand what tenant management involves on a multi-tenant assessment platform.",
    source: "verified",
    layout: "guide",
    blocks: [
      {
        type: "steps",
        heading: "The tenant management cycle",
        intro: "Most operator work follows a repeating cycle, whatever the size of the platform.",
        steps: [
          { title: "Set up the tenant", body: "A company is created as a tenant and given its own isolated workspace. The onboarding page walks through the sequence." },
          { title: "Attach commercial terms", body: "The tenant is linked to a subscription plan and a billing arrangement." },
          { title: "Enable platform services", body: "Email, integrations and other operator-managed services are configured so the tenant can use them." },
          { title: "Hand over to the company", body: "The company administrator takes over day-to-day work in the workspace." },
          { title: "Monitor and adjust", body: "Operators review changes through audit logs and adjust plans or services as needs evolve." },
        ],
      },
      {
        type: "text",
        heading: "Why isolation shapes the work",
        paragraphs: [
          "Every Zorfly company has complete database-level data isolation. For operators this means tenant management is mostly about configuration and relationships, not about moving data between companies. It also means one tenant's activity should not appear in another's workspace.",
          "That separation is a strength to protect. When an operator is tempted to make a change that touches several tenants at once, it is worth pausing to confirm the change is intended for each of them.",
        ],
      },
      {
        type: "cards",
        heading: "What tenant management does not mean",
        items: [
          { title: "Not content authoring", body: "The question bank and test builder belong to the company's own work." },
          { title: "Not candidate handling", body: "Recruitment drives and candidate portals are run by the company." },
          { title: "Not a reporting substitute", body: "Company dashboards and exports are the company's own, produced in its workspace." },
        ],
      },
      {
        type: "checklist",
        heading: "Questions to ask for each tenant",
        items: [
          "Who is the named administrator on the company side?",
          "Which plan are they on, and does it still fit?",
          "Is their billing arrangement current?",
          "Which integrations or email settings do they depend on?",
          "Is there anything in the audit trail that needs follow-up?",
        ],
      },
      {
        type: "table",
        heading: "Platform-wide changes versus single-tenant changes",
        intro: "A way to decide how much care a change needs. This is advice, not a feature list.",
        columns: ["Kind of change", "Who may be affected", "Suggested care"],
        rows: [
          ["Adjusting one company's plan or billing arrangement", "That tenant only", "Confirm with the company and record the reason"],
          ["Changing platform email configuration", "Every tenant that relies on reminders and report emails", "Announce first, test afterwards"],
          ["Changing an integration", "Potentially all tenants", "Name an owner and review the audit trail"],
          ["Changing who has operator access", "The whole platform", "Have someone else review the change"],
        ],
      },
      {
        type: "callout",
        heading: "Think in tenants, not in tickets",
        body: "Support requests arrive one at a time, but the platform is shared. Before fixing a problem for one company, ask whether the same cause could be affecting others, and whether the fix should be applied deliberately everywhere it is needed rather than quietly in one place.",
      },
      {
        type: "text",
        heading: "Keeping a simple tenant profile",
        paragraphs: [
          "Many operators find it useful to keep a short profile for each tenant outside the product: the administrator's name, the agreed plan, the date of onboarding, any special arrangements and the person on your side who owns the relationship. The profile does not need to be elaborate. Its value is that anyone covering for a colleague can understand a tenant in a minute.",
          "Update the profile whenever something material changes, and use the audit logs to confirm dates when memory and notes disagree.",
        ],
      },
    ],
    faqs: [
      { q: "Should I keep notes outside the Master Panel?", a: "A short internal profile per tenant is good practice, so that anyone covering for a colleague has context." },
      { q: "How is tenant management different from company management?", a: "They overlap. Company management emphasises the organisation relationship; tenant management emphasises the isolated workspace and its platform services." },
      { q: "Does tenant management expose company data to other tenants?", a: "No. Each company has complete database-level data isolation." },
    ],
    related: ["company-management", "multi-tenant-workspaces", "tenant-lifecycle-planning", "onboarding-a-new-company"],
  },
  {
    slug: "onboarding-a-new-company",
    title: "Onboarding a new company",
    h1: "How to onboard a new company onto Zorfly",
    seoTitle: "Onboarding a New Company onto Zorfly: Operator Guide",
    description:
      "A practical operator workflow for onboarding a new company onto Zorfly: set up the tenant, agree a plan, arrange billing, configure services and hand over.",
    eyebrow: "Onboarding",
    lead:
      "Bringing a new company onto the platform goes more smoothly when the operator and the company agree who does what before anything is switched on.",
    audience: "Platform operators and customer onboarding teams.",
    intent: "Find a clear process for setting up a new tenant.",
    source: "verified",
    layout: "workflow",
    blocks: [
      {
        type: "steps",
        heading: "An onboarding workflow",
        intro: "Adapt the order to your own process. The exact screens and fields depend on your platform configuration.",
        steps: [
          { title: "Confirm the agreement", body: "Before setting anything up, confirm which plan the company expects and who will be its administrator." },
          { title: "Create the company", body: "Use the Master Panel to create the company as a tenant. This gives it an isolated workspace." },
          { title: "Attach the plan and billing", body: "Link the company to its subscription plan and arrange billing so there is no ambiguity later." },
          { title: "Check platform services", body: "Make sure email and any needed integrations are in place for the company." },
          { title: "Introduce the administrator", body: "Give the company administrator what they need to sign in at https://app.zorfly.com/log-in and begin work." },
          { title: "Record the handover", body: "Note what was set up and when, so support has a reference." },
        ],
      },
      {
        type: "text",
        heading: "What the company does next",
        paragraphs: [
          "Once the workspace exists, the company administrator takes over. They can build org charts, set up role and permission-based access, create questions in the shared question bank and test builder, and begin assigning assessments.",
          "The operator's job at this stage is to be available, not to do the company's setup for it. A short check-in after the first working period often catches gaps early.",
        ],
      },
      {
        type: "checklist",
        heading: "Pre-handover checklist",
        items: [
          "The company is created and identifiable on the platform.",
          "Plan and billing arrangement are agreed and recorded.",
          "The company administrator knows how to sign in.",
          "Email behaviour has been considered, since reminders and reports depend on it.",
          "Support contacts are shared with the company.",
        ],
      },
      {
        type: "callout",
        heading: "Do not share credentials carelessly",
        body: "Never send passwords or secrets in open email or chat during onboarding. Use whatever secure process your organisation already has for sharing access.",
      },
      {
        type: "cards",
        heading: "Common onboarding gaps to avoid",
        items: [
          { title: "No named administrator", body: "If nobody on the company side owns the workspace, early questions have nowhere to land. Agree the name before setup begins." },
          { title: "Unclear billing ownership", body: "A company that does not know who receives billing communication will raise it with whoever they reach first. Settle this during the commercial conversation." },
          { title: "Email assumptions", body: "Reminders, report emails and recruitment invitations all depend on platform email. Check it is working before the company schedules anything." },
          { title: "Skipped support introduction", body: "Tell the administrator how to ask for help, including the Servexa support integration if your platform uses it, so first-week questions reach the right people." },
        ],
      },
      {
        type: "text",
        heading: "The first week after handover",
        paragraphs: [
          "The first few days decide whether a company feels well supported. A brief check-in, framed as an offer of help rather than an inspection, tends to surface practical questions: how to structure the org chart, how roles and permissions should reflect real responsibilities, or what to build first in the test builder.",
          "Resist the urge to configure the workspace on the company's behalf. If you do, the administrator never learns how it works, and you inherit every later question. Instead, point to the relevant guidance on this site and let them do the work, offering to review the result if they ask.",
        ],
      },
    ],
    faqs: [
      { q: "What should I do if a company wants to start straight away?", a: "Confirm the plan, billing arrangement and administrator first. Those three points are quick to settle and prevent awkward corrections later." },
      { q: "How long does onboarding take?", a: "That depends on the agreement and the company's readiness. Contact us to discuss your situation." },
      { q: "Who sets up the company's users?", a: "The company administrator manages users inside the workspace through role and permission-based access." },
    ],
    related: ["company-management", "subscription-plans", "tenant-lifecycle-planning", "master-panel-and-company-admins"],
    cta: { label: "Plan your onboarding with us", href: "/company/contact" },
  },
  {
    slug: "subscription-plans",
    title: "Subscription plans",
    h1: "Subscription plans in the Zorfly Master Panel",
    seoTitle: "Subscription Plans Managed in the Zorfly Master Panel",
    description:
      "Learn how operators manage subscription plans for companies through the Zorfly Master Panel, and how to think about matching a plan to a tenant's needs.",
    eyebrow: "Subscription plans",
    lead:
      "Plans define what a company is entitled to use. Operators manage them in the Master Panel and associate them with each tenant.",
    audience: "Platform operators, account managers and finance contacts.",
    intent: "Understand how plans relate to tenants in Zorfly.",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "text",
        heading: "Plans and tenants",
        paragraphs: [
          "Subscription plans are managed by platform operators through the Master Panel. Each company is associated with a plan, and the plan reflects the commercial arrangement between the operator and that company.",
          "This site does not publish plan names, prices or limits. Those are a matter for the operator and the customer, and can differ. If you want to discuss what suits your organisation, contact us.",
        ],
      },
      {
        type: "cards",
        heading: "Things plans help operators organise",
        items: [
          { title: "Commercial clarity", body: "Everyone can see which arrangement a company is on, which reduces disputes later." },
          { title: "Consistency", body: "Similar companies can be treated in similar ways, which is easier to support." },
          { title: "Change handling", body: "When a company's needs grow or shrink, the plan is the thing to revisit." },
        ],
      },
      {
        type: "checklist",
        heading: "Choosing a plan for a company",
        intro: "General advice for operators.",
        items: [
          "Start from what the company wants to do: assess, train, recruit or a combination.",
          "Consider whether recruitment through public application links is part of their plan of use.",
          "Think about reporting needs, such as scheduled report emails and data exports.",
          "Agree how changes will be handled before they are needed.",
          "Write the agreed arrangement down and keep it with the company record.",
        ],
      },
      {
        type: "callout",
        heading: "No invented specifics",
        body: "Any plan detail you publish to customers, including names and prices, should come from your own commercial decisions. Zorfly content here deliberately avoids stating them.",
      },
      {
        type: "text",
        heading: "Reviewing plans over time",
        paragraphs: [
          "Plans are not set-and-forget. A review at natural points, such as a renewal conversation or after a company launches a recruitment drive, keeps the arrangement aligned with real use. The billing management page covers how plan changes connect to invoicing and payments.",
        ],
      },
      {
        type: "table",
        heading: "Matching intended use to the conversation",
        intro: "Advice for operators preparing a plan discussion. The columns describe what to ask, not what any plan contains.",
        columns: ["If the company wants to", "Ask about", "Worth confirming"],
        rows: [
          ["Assess staff with Mistake Finding tests", "Who will build and assign tests, and how often", "That the arrangement suits the company's expected use"],
          ["Train and develop employees", "Learning materials, paths and progress tracking", "Who maintains the learning content"],
          ["Recruit with public application links", "Whether drives will be invite-only, public or both", "That candidates will be able to receive invitations by email"],
          ["Report to stakeholders", "Dashboards, scheduled report emails and exports", "Who receives reports and how often"],
        ],
      },
      {
        type: "steps",
        heading: "Handling a plan change request",
        steps: [
          { title: "Understand the trigger", body: "Find out why the company wants a change: growth, a new use such as recruitment, or reduced activity." },
          { title: "Check the current arrangement", body: "Read what was agreed before, so the conversation starts from the record rather than from memory." },
          { title: "Agree the new position", body: "Confirm in writing what will change and from when, using your own commercial documents." },
          { title: "Update the tenant and billing together", body: "Apply the change in the Master Panel and make sure billing follows, as described on the billing workflow page." },
        ],
      },
    ],
    faqs: [
      { q: "Can a company change plan later?", a: "Plan arrangements are managed by the operator, so a change is a conversation between the company and the operator. Contact us to discuss how that fits your situation." },
      { q: "What plans does Zorfly offer?", a: "This site does not publish plan names or prices. Contact us to discuss options." },
      { q: "Who assigns a plan to a company?", a: "The platform operator manages this through the Master Panel." },
    ],
    related: ["billing-management", "master-panel-billing-workflow", "company-management"],
    cta: { label: "Discuss plans with us", href: "/company/contact" },
  },
  {
    slug: "billing-management",
    title: "Billing management",
    h1: "Billing management for platform operators",
    seoTitle: "Billing Management in the Zorfly Master Panel",
    description:
      "Understand how billing is managed at operator level in the Zorfly Master Panel, why it sits with the platform, and how to keep billing tidy across many tenants.",
    eyebrow: "Billing",
    lead:
      "Billing is managed by the platform operator, not inside each company workspace. This page explains what that means and offers practical habits for keeping it orderly.",
    audience: "Platform operators and finance teams.",
    intent: "Understand where billing sits in a Zorfly platform.",
    source: "verified",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "Billing sits above the workspace",
        paragraphs: [
          "The Master Panel lets operators manage billing alongside tenants and plans. Because it is an operator function, a company administrator does not need to handle commercial arrangements to run assessments, training or recruitment.",
          "Keeping billing at operator level also means the commercial relationship is visible in one place, even when many companies are on the platform. Specific invoice formats, payment methods and schedules are not described here, as they depend on how you operate.",
        ],
      },
      {
        type: "steps",
        heading: "A tidy billing routine",
        steps: [
          { title: "Link billing to the company", body: "Each tenant should have a clear billing arrangement tied to its plan." },
          { title: "Review on a rhythm", body: "Pick a regular point, for example at the end of each period, to check that billing reflects reality." },
          { title: "Handle changes deliberately", body: "When a plan changes, confirm how and when billing changes with it." },
          { title: "Record decisions", body: "Note exceptions and agreements with the company so they are not lost." },
        ],
      },
      {
        type: "checklist",
        heading: "Billing questions worth answering",
        items: [
          "Does every active company have a billing arrangement?",
          "Does the billing arrangement still match the plan?",
          "Who in your team answers a company's billing query?",
          "How do you handle a company that is winding down?",
        ],
      },
      {
        type: "callout",
        heading: "Keep financial data protected",
        body: "Do not paste payment details or credentials into tickets, chat or documentation. Restrict who on your team can see and change billing settings.",
      },
      {
        type: "cards",
        heading: "Billing situations operators meet in practice",
        intro: "General scenarios and suggested handling. None of this describes specific Master Panel controls.",
        items: [
          { title: "A company disputes a charge", body: "Gather the plan, the billing arrangement and any recorded changes before replying. A calm, evidence-based answer resolves most queries quickly." },
          { title: "A company grows or shrinks", body: "Treat it as a plan review rather than a billing adjustment, so the plan and billing continue to agree." },
          { title: "A company pauses use", body: "Decide what pausing means commercially, tell the company in writing and note it on the tenant's record." },
          { title: "A new finance contact", body: "Update who receives billing communication and confirm it with the company to avoid messages going to someone who has left." },
        ],
      },
      {
        type: "text",
        heading: "Separating duties around money",
        paragraphs: [
          "Because billing involves money and sensitive details, it benefits from the same separation of duties that finance teams use elsewhere. Where your team is large enough, have one person make billing changes and another review them against the agreement. Where it is small, make sure at least the audit logs are reviewed periodically by someone who did not make the changes.",
          "Zorfly uses role and permission-based access throughout, so it is worth asking your platform owner how billing responsibilities map to the access your team members have. This site does not describe specific billing roles or permissions.",
        ],
      },
    ],
    faqs: [
      { q: "Who should be able to change billing settings?", a: "Keep this to a small, named group. Exactly how access is configured is a matter for your platform owner." },
      { q: "Can company administrators see billing?", a: "Billing is an operator function managed through the Master Panel. What a company can see depends on how you run your platform." },
      { q: "Does this page list payment methods?", a: "No. Payment methods are not described because they depend on your arrangements." },
    ],
    related: ["subscription-plans", "master-panel-billing-workflow", "audit-logs"],
  },
  {
    slug: "email-configuration",
    title: "Email configuration",
    h1: "Email configuration in the Master Panel",
    seoTitle: "Email Configuration for the Zorfly Platform",
    description:
      "Learn why email configuration matters on Zorfly and how operators manage it in the Master Panel to support reminders, report emails and invitations.",
    eyebrow: "Email",
    lead:
      "Zorfly sends automated reminders and scheduled report emails. Operators manage email configuration in the Master Panel so those messages work reliably.",
    audience: "Platform operators and technical administrators.",
    intent: "Understand the operator's role in email configuration.",
    source: "verified",
    layout: "feature",
    blocks: [
      {
        type: "text",
        heading: "Why email is an operator concern",
        paragraphs: [
          "Email touches many Zorfly features. Automated reminders prompt people to complete scheduled assessments, scheduled report emails deliver reporting to stakeholders, and invite-only recruitment depends on candidates receiving their invitations.",
          "Because email is shared infrastructure, it is configured at platform level by operators through the Master Panel rather than separately in each company workspace.",
        ],
      },
      {
        type: "cards",
        heading: "Zorfly features that rely on email",
        items: [
          { title: "Automated reminders", body: "People are reminded about assessments that are due." },
          { title: "Scheduled report emails", body: "Reporting can be sent on a schedule to the right people." },
          { title: "Invitations", body: "Invite-only recruitment access depends on messages reaching candidates." },
        ],
      },
      {
        type: "checklist",
        heading: "Good practice for operators",
        intro: "General advice rather than a description of specific settings.",
        items: [
          "Decide which sender identity your platform should use and keep it consistent.",
          "Test messages after any change to email configuration.",
          "Tell company administrators when you change something that could affect their reminders.",
          "Keep any access details for your email service out of tickets and shared documents.",
          "Check the audit trail when a company reports that messages stopped.",
        ],
      },
      {
        type: "callout",
        heading: "Credentials stay private",
        body: "Email service credentials are sensitive. This site never lists them, and your team should treat them like any other secret: limited access, no sharing in plain text.",
      },
      {
        type: "text",
        heading: "When a company says email is not arriving",
        paragraphs: [
          "Start with the simple questions. Was the message actually due to be sent? Is the recipient address correct? Did the problem begin after a recent change? Audit logs help with the last question. If the problem points to platform-level configuration, it is the operator's to resolve; if it points to a company's own settings, direct them to their administrator.",
        ],
      },
      {
        type: "steps",
        heading: "Making an email change safely",
        intro: "General advice for operators.",
        steps: [
          { title: "Pick a quiet moment", body: "Avoid changing email configuration shortly before companies have reminders or report emails scheduled." },
          { title: "Tell administrators", body: "Because the change is platform-wide, let company administrators know what is happening and when." },
          { title: "Test straight afterwards", body: "Trigger a message you can observe and confirm it arrives where and how you expect." },
          { title: "Record it", body: "Note what changed and why, then check that the audit logs reflect the change." },
        ],
      },
      {
        type: "table",
        heading: "Who looks into which email problem",
        columns: ["Symptom", "Likely first question", "Usually handled by"],
        rows: [
          ["No emails reaching anyone", "Did something change in platform email configuration?", "Operator"],
          ["One person never receives reminders", "Is their address recorded correctly in the workspace?", "Company administrator"],
          ["A scheduled report did not arrive", "Is the schedule set up and are recipients correct?", "Company administrator first, then operator"],
          ["Candidates say invitations are missing", "Was the invitation sent, and is the address right?", "Company, with operator support if platform-wide"],
        ],
      },
      {
        type: "text",
        heading: "Setting expectations with companies",
        paragraphs: [
          "Companies tend to assume email simply works. It helps to tell administrators early that reminders, report emails and invitations all depend on shared platform email, and that spam folders and mistyped addresses are the most common reasons a message seems to go missing. A short note in your onboarding material can prevent many avoidable support questions.",
        ],
      },
    ],
    faqs: [
      { q: "What should I do before changing email settings?", a: "Tell company administrators, make the change at a quiet time, test afterwards and record it." },
      { q: "Do companies configure their own email?", a: "Email is an operator-managed platform area in the Master Panel." },
      { q: "Which email providers are supported?", a: "This site does not list providers. Contact us to discuss your needs." },
    ],
    related: ["integration-management", "audit-logs", "operating-a-multi-tenant-platform"],
  },
  {
    slug: "ai-configuration",
    title: "AI configuration",
    h1: "AI configuration managed by platform operators",
    seoTitle: "AI Configuration in the Zorfly Master Panel",
    description:
      "The Zorfly Master Panel lets platform operators manage AI configuration. This page explains the operator's responsibility without making claims about AI features.",
    eyebrow: "AI configuration",
    lead:
      "Platform operators manage AI configuration through the Master Panel. This page describes that responsibility only.",
    audience: "Platform operators and technical administrators.",
    intent: "Know that AI configuration is an operator-managed area and what good stewardship looks like.",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "text",
        heading: "What this page covers, and what it does not",
        paragraphs: [
          "AI configuration is one of the areas operators manage in the Master Panel, alongside tenants, plans, billing, email, integrations and audit logs. It is a platform-level concern, which is why it sits with operators rather than with company administrators.",
          "This page deliberately does not describe specific AI capabilities, models or outcomes. Zorfly is Mistake Finding Assessment Test software, and nothing here should be read as a claim about what AI does inside assessments, scoring or any other feature.",
        ],
      },
      {
        type: "cards",
        heading: "The operator's responsibilities",
        items: [
          { title: "Ownership", body: "Name the person or team who owns AI configuration on your platform." },
          { title: "Change discipline", body: "Make changes deliberately and make sure they can be traced afterwards." },
          { title: "Access control", body: "Limit who may change AI configuration, as with any platform setting." },
          { title: "Communication", body: "Tell company administrators if a platform change could affect them." },
        ],
      },
      {
        type: "checklist",
        heading: "Stewardship checklist",
        items: [
          "Document who is allowed to change AI configuration.",
          "Keep service access details out of shared documents and tickets.",
          "Review the audit trail after changes.",
          "Revisit the configuration when your policies or customer expectations change.",
          "Decide in advance how you would roll back a change that caused problems.",
        ],
      },
      {
        type: "callout",
        heading: "No AI features are claimed here",
        body: "For specifics about how your platform is set up, speak to your platform owner or contact us. This page offers no description of AI behaviour.",
      },
      {
        type: "steps",
        heading: "A cautious approach to any configuration change",
        intro: "General change-management advice, not a description of specific AI settings.",
        steps: [
          { title: "Describe the intent", body: "Write one or two sentences on what you want to change and why, before touching anything." },
          { title: "Identify who is affected", body: "Platform-level settings can reach every tenant. Decide whether any company needs advance notice." },
          { title: "Have a way back", body: "Note the previous state so you can restore it if the change causes problems." },
          { title: "Check and record", body: "Confirm the outcome and verify the change appears in the audit logs." },
        ],
      },
      {
        type: "text",
        heading: "Talking to customers about AI",
        paragraphs: [
          "Customers and prospects sometimes ask what AI does within an assessment product. The responsible answer is to say only what you can verify for your own platform. Avoid promising outcomes, and avoid describing behaviour you have not confirmed with your platform owner.",
          "It is also worth being clear that Zorfly's core purpose is Mistake Finding Assessment Test software: tests that evaluate grammatical, spelling, formatting and attention-to-detail mistakes, with automated scoring and proctoring controls. Configuration at platform level does not change that positioning, and your communications should not imply otherwise.",
        ],
      },
      {
        type: "table",
        heading: "Questions to settle internally",
        columns: ["Question", "Why it matters"],
        rows: [
          ["Who approves a change to AI configuration?", "Prevents unreviewed changes reaching every tenant"],
          ["How will customers be informed of relevant changes?", "Avoids surprises and support queries"],
          ["Where is the decision recorded?", "Gives future operators context"],
          ["Who reviews the audit trail afterwards?", "Provides independent assurance"],
        ],
      },
    ],
    faqs: [
      { q: "Should I tell companies when AI configuration changes?", a: "If a change could reasonably affect them, informing their administrators in advance is good practice." },
      { q: "Who manages AI configuration?", a: "Platform operators, through the Master Panel." },
      { q: "What does the AI do?", a: "This page makes no claims about AI features. Contact us to discuss your questions." },
    ],
    related: ["email-configuration", "integration-management", "platform-operator-roles"],
    cta: { label: "Ask us a question", href: "/company/contact" },
  },
  {
    slug: "integration-management",
    title: "Integration management",
    h1: "Integration management for operators",
    seoTitle: "Integration Management in the Zorfly Master Panel",
    description:
      "How operators manage integrations through the Zorfly Master Panel, including the Servexa support integration, plus advice on controlling and reviewing connections.",
    eyebrow: "Integrations",
    lead:
      "Integrations connect the platform to other services. Operators manage them in the Master Panel, where they can be controlled in one place.",
    audience: "Platform operators and technical administrators.",
    intent: "Understand the operator's role in managing integrations.",
    source: "verified",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "Integrations belong at platform level",
        paragraphs: [
          "The Master Panel gives operators a place to manage integrations. The one integration named on this site is the Servexa support integration, which has its own page. This site does not list other third-party integrations, and you should not assume any exist unless your platform owner confirms them.",
          "Managing integrations centrally has a practical advantage: a connection that affects many tenants is not left to be configured differently in each workspace.",
        ],
      },
      {
        type: "steps",
        heading: "Adding or changing an integration responsibly",
        steps: [
          { title: "State the purpose", body: "Write down why the connection is needed and who benefits." },
          { title: "Check what it touches", body: "Decide whether it affects one tenant or all of them, and tell the right people." },
          { title: "Limit access", body: "Only authorised operators should change integration settings." },
          { title: "Test and observe", body: "Confirm that it behaves as intended, then look at the audit trail." },
          { title: "Review later", body: "Remove connections that are no longer used." },
        ],
      },
      {
        type: "checklist",
        heading: "Hygiene for integrations",
        items: [
          "Keep an inventory of what is connected and why.",
          "Never paste access details into tickets, chat or documentation.",
          "Assign an owner for each integration.",
          "Rehearse what you would do if a connected service became unavailable.",
        ],
      },
      {
        type: "cards",
        heading: "Who is affected by an integration change",
        items: [
          { title: "Operators", body: "The team that manages the connection needs to know what changed so they can support it and explain it later." },
          { title: "Company administrators", body: "They may notice different behaviour in their workspace first, so they benefit from advance notice of anything relevant." },
          { title: "Support staff", body: "Anyone answering customer questions should know which connections exist, including the Servexa support integration." },
          { title: "Reviewers", body: "Whoever reads the audit logs needs to be able to match an entry to an announced change." },
        ],
      },
      {
        type: "table",
        heading: "Keeping an integration inventory",
        intro: "A simple record you maintain yourself. The columns are suggestions.",
        columns: ["Field", "What to note"],
        rows: [
          ["Name and purpose", "What is connected and why it exists"],
          ["Owner", "The person or team responsible for it"],
          ["Scope", "Whether it affects one tenant or the whole platform"],
          ["Last reviewed", "When someone last confirmed it is still needed"],
          ["Fallback", "What to do if the connected service is unavailable"],
        ],
      },
      {
        type: "callout",
        heading: "Do not assume integrations that are not documented",
        body: "If a customer asks whether Zorfly connects to a particular third-party service, check with your platform owner or contact us before answering. Only the Servexa support integration is named on this site.",
      },
      {
        type: "text",
        heading: "Planning for a connected service being unavailable",
        paragraphs: [
          "Any connection to another service can fail for reasons outside your control. Rather than discovering this during a customer complaint, decide in advance what you would do: who would be told, how you would confirm the cause, and what you would say to company administrators who notice something different.",
          "A short written fallback for each integration, kept with your inventory, turns a stressful surprise into a routine procedure. It also tells new team members what is expected of them, which matters when the person who set the integration up has moved on.",
        ],
      },
    ],
    faqs: [
      { q: "How should I decide whether an integration is still needed?", a: "Review your inventory periodically and ask the owner what would break if it were removed. If nothing would, consider retiring it." },
      { q: "Which integrations does Zorfly support?", a: "This site documents the Servexa support integration. For anything else, contact us." },
      { q: "Can company administrators manage integrations?", a: "Integrations are managed by operators in the Master Panel." },
    ],
    related: ["servexa-support-integration", "email-configuration", "audit-logs"],
  },
  {
    slug: "audit-logs",
    title: "Audit logs",
    h1: "Audit logs in the Zorfly Master Panel",
    seoTitle: "Audit Logs for Platform Operators | Zorfly",
    description:
      "Audit logs give Zorfly platform operators a record of platform activity. Learn what they are for, when to use them and how to build good habits around them.",
    eyebrow: "Audit logs",
    lead:
      "Audit logs give operators a record of activity, so questions about what happened and who did it can be answered with evidence rather than memory.",
    audience: "Platform operators, support leads and compliance-minded administrators.",
    intent: "Understand what audit logs are for in the Master Panel.",
    source: "verified",
    layout: "feature",
    blocks: [
      {
        type: "text",
        heading: "What audit logs are for",
        paragraphs: [
          "Audit logs are part of the Master Panel. Their job is to support accountability: when something changes on the platform, there should be a way to look back and understand it.",
          "This page does not enumerate the exact fields or events recorded, because those details depend on your platform. The principles of using a log well apply regardless.",
        ],
      },
      {
        type: "cards",
        heading: "Common reasons to open the log",
        items: [
          { title: "Investigating a change", body: "A company reports that something behaves differently, and you want to see whether a platform change preceded it." },
          { title: "Confirming an action", body: "You need to verify that a planned change was made." },
          { title: "Handing over work", body: "A new operator wants context on recent activity." },
          { title: "Routine review", body: "A periodic look catches unusual patterns before they cause problems." },
        ],
      },
      {
        type: "checklist",
        heading: "Using logs well",
        items: [
          "Review them on a schedule, not only when something goes wrong.",
          "Record the outcome of any investigation alongside the ticket.",
          "Limit who can see the logs, as they may show sensitive operational detail.",
          "Treat the log as read-only evidence and avoid trying to alter history.",
        ],
      },
      {
        type: "callout",
        heading: "Retention and policy",
        body: "How long records are kept and who may view them are policy questions for your organisation. This page does not state retention periods.",
      },
      {
        type: "steps",
        heading: "Investigating a reported problem with the log",
        intro: "General advice on method.",
        steps: [
          { title: "Pin down the time", body: "Ask the company when the problem was first noticed, even roughly." },
          { title: "Look just before it", body: "Read the log entries around that time for platform changes that could plausibly be related." },
          { title: "Match to plans", body: "Compare any entry you find with changes you expected, such as an onboarding or a plan review." },
          { title: "Conclude carefully", body: "A change that preceded a problem is a lead, not proof. Confirm the link before telling the company." },
        ],
      },
      {
        type: "table",
        heading: "Audit logs and other records",
        columns: ["Record", "Purpose", "Where it lives"],
        rows: [
          ["Audit logs", "Operator-level record of platform activity", "Master Panel"],
          ["Company dashboards and exports", "Assessment, learning and recruitment reporting", "The company's own workspace"],
          ["Your internal notes", "Context and reasons behind decisions", "Your own documents"],
        ],
      },
      {
        type: "text",
        heading: "Pairing logs with your own notes",
        paragraphs: [
          "A log can show that something changed, but rarely explains why. Pair it with a short note kept in your ticketing system or shared documents, recording who asked for the change and what was agreed. Months later, the two together make a convincing account; either alone leaves gaps.",
        ],
      },
      {
        type: "checklist",
        heading: "Preparing logs for a handover or review",
        items: [
          "Decide which period the incoming reviewer should read first.",
          "Note any known changes so they are not mistaken for surprises.",
          "Share open questions that are still being investigated.",
          "Confirm who is permitted to view the logs and remove anyone who no longer needs to.",
          "Agree where the outcome of the review will be written down.",
        ],
      },
    ],
    faqs: [
      { q: "Can audit logs explain why a change was made?", a: "They help establish that a change happened. The reason is best captured in your own notes alongside it." },
      { q: "Who can read audit logs?", a: "Operators with access to the Master Panel. Restricting that access is good practice." },
      { q: "Do audit logs replace company reporting?", a: "No. Company dashboards and exports are produced inside each workspace." },
    ],
    related: ["auditing-platform-changes", "platform-operator-roles", "integration-management"],
  },
  {
    slug: "servexa-support-integration",
    title: "Servexa support integration",
    h1: "The Servexa support integration",
    seoTitle: "Servexa Support Integration for Zorfly Operators",
    description:
      "Zorfly's Master Panel includes a Servexa support integration. Read what operators should know about managing it and how to keep support processes organised.",
    eyebrow: "Servexa",
    lead:
      "Servexa is the support service that Zorfly's Master Panel integrates with. Operators manage that connection alongside other platform integrations.",
    audience: "Platform operators and support teams.",
    intent: "Find out what the Servexa support integration is for at a high level.",
    source: "verified",
    layout: "usecase",
    blocks: [
      {
        type: "text",
        heading: "What is verified, and what is not",
        paragraphs: [
          "The Master Panel lets operators manage a Servexa support integration. That is the full extent of what this site states about it. We do not describe specific data flows, features or behaviours, because those are not something to guess at.",
          "If your support process depends on particular behaviour, confirm it with your platform owner or contact us before relying on it.",
        ],
      },
      {
        type: "cards",
        heading: "Why a support integration matters",
        items: [
          { title: "Shorter path to help", body: "Questions from companies can reach the people who handle support through a connected channel." },
          { title: "Operator oversight", body: "Because the integration is managed in the Master Panel, a single team controls it." },
          { title: "Clean separation", body: "Support matters stay distinct from the company's own assessment work." },
        ],
      },
      {
        type: "steps",
        heading: "Keeping the integration healthy",
        steps: [
          { title: "Assign an owner", body: "One named person or team should look after the connection." },
          { title: "Test occasionally", body: "Confirm that the route still works as you expect." },
          { title: "Check the log", body: "Review audit logs after any change to the integration." },
          { title: "Tell the companies", body: "Make sure company administrators know how to ask for help." },
        ],
      },
      {
        type: "callout",
        heading: "Illustrative example",
        body: "Illustrative example: a company administrator is unsure why a reminder did not go out. They contact support, and the operator, using the Master Panel, checks email configuration and recent changes. The scenario shows how support and operator tools work together and does not describe a specific Servexa feature.",
      },
      {
        type: "table",
        heading: "Routing a question: operator, company or Servexa channel",
        intro: "Advice on triage. The support integration's exact behaviour is not described here.",
        columns: ["Kind of question", "First place to look", "Why"],
        rows: [
          ["How do I build a Mistake Finding test?", "Company administrator guidance", "Workspace work belongs to the company"],
          ["Why did platform email stop?", "Operator, in the Master Panel", "Email is configured at platform level"],
          ["Which plan is this company on?", "Operator records", "Plans are managed by the operator"],
          ["Something changed and nobody knows why", "Audit logs", "They record platform activity"],
        ],
      },
      {
        type: "text",
        heading: "Preparing your support team",
        paragraphs: [
          "A support integration is only as useful as the people using it. Make sure everyone who handles customer questions knows the basic division of responsibility between operators and company administrators, and has read the guidance on what belongs in which place. A support agent who can tell quickly whether a question is about the platform or about a company's workspace saves time for everyone.",
          "It also helps to agree how support and operators hand a case to each other. A one-line summary of what has been checked, such as email configuration or recent audit entries, prevents the customer from being asked the same questions twice.",
        ],
      },
      {
        type: "checklist",
        heading: "Before relying on the integration",
        items: [
          "Confirm with your platform owner how support requests reach your team.",
          "Make sure company administrators know how to ask for help.",
          "Agree who responds and who escalates.",
          "Check that nobody is relying on behaviour that has not been verified.",
        ],
      },
    ],
    faqs: [
      { q: "Who should own the support integration?", a: "Name one person or team on the operator side, so questions about it have a clear destination." },
      { q: "What does Servexa do for Zorfly?", a: "The Master Panel includes a Servexa support integration. Further specifics are not described here." },
      { q: "Is Servexa the only integration?", a: "It is the only one named on this site." },
    ],
    related: ["integration-management", "master-panel-and-company-admins", "master-panel-faqs"],
    cta: { label: "Contact us about support", href: "/company/contact" },
  },
  {
    slug: "multi-tenant-workspaces",
    title: "Multi-tenant workspaces",
    h1: "Multi-tenant workspaces in Zorfly",
    seoTitle: "Multi-Tenant Workspaces with Isolated Company Data",
    description:
      "How Zorfly's multi-tenant workspaces work: each company has an isolated workspace with database-level data isolation, managed centrally by platform operators.",
    eyebrow: "Multi-tenancy",
    lead:
      "Many companies, one platform, and none of them sharing data. That is the idea behind Zorfly's multi-tenant workspaces.",
    audience: "Operators, IT reviewers and anyone evaluating how Zorfly separates companies.",
    intent: "Understand how multi-tenancy works at a conceptual level in Zorfly.",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "text",
        heading: "The model in plain terms",
        paragraphs: [
          "Zorfly is a multi-tenant software-as-a-service platform. Each company works in a fully isolated workspace, and every company has complete database-level data isolation. Operators run the platform and manage tenants through the Master Panel; companies run their own assessments, learning and recruitment within their own workspace.",
          "That arrangement lets an operator serve many organisations without building separate systems for each, while the organisations themselves keep their working environment to themselves.",
        ],
      },
      {
        type: "table",
        heading: "What is shared and what is separate",
        columns: ["Aspect", "Description"],
        rows: [
          ["Platform", "Shared. One Zorfly platform hosts many companies."],
          ["Company workspace", "Separate. Each company has its own isolated workspace."],
          ["Company data", "Separate. Database-level isolation for every company."],
          ["Question bank for assessments", "Companies run assessments drawn from a shared question bank within their workspace."],
          ["Operator tools", "Shared at platform level through the Master Panel."],
        ],
      },
      {
        type: "checklist",
        heading: "What this means for operators",
        items: [
          "Changes to platform-level services can reach every tenant, so plan them.",
          "Support requests should be handled with the specific tenant in mind.",
          "Do not copy information from one company's context into another's.",
          "Use audit logs to confirm what changed and when.",
        ],
      },
      {
        type: "callout",
        heading: "Limits of what we claim",
        body: "This page describes isolation as stated in Zorfly's verified description. It makes no claims about encryption, certifications or specific security guarantees.",
      },
      {
        type: "cards",
        heading: "Questions evaluators often ask",
        items: [
          { title: "Do companies share a workspace?", body: "No. Each company has a fully isolated workspace of its own." },
          { title: "Is separation only at the screen level?", body: "Zorfly describes complete database-level data isolation for every company." },
          { title: "Who looks after the platform itself?", body: "Operators, through the Master Panel, which manages tenants, plans, billing and platform services." },
          { title: "What about security detail?", body: "Specifics such as encryption or certifications are not stated on this site. Contact us to discuss your requirements." },
        ],
      },
      {
        type: "text",
        heading: "Explaining multi-tenancy to a customer",
        paragraphs: [
          "Prospective customers sometimes worry that sharing a platform means sharing their information. A clear, calm explanation helps: the platform is shared, but each company works in its own isolated workspace with separate data. Describe it at that level, and avoid adding claims you cannot back up.",
          "If a customer's security team asks for more detail than the verified description provides, say so honestly and offer to discuss it. That openness builds more confidence than an overconfident answer would.",
        ],
      },
      {
        type: "steps",
        heading: "Reviewing a platform-level change with tenants in mind",
        steps: [
          { title: "List what the change touches", body: "Identify whether it reaches one tenant or all of them." },
          { title: "Consider each tenant's dependence", body: "Think about which companies rely on reminders, report emails or recruitment invitations." },
          { title: "Communicate", body: "Tell administrators of affected companies before the change, not after." },
          { title: "Verify", body: "Check afterwards, and review the audit trail." },
        ],
      },
    ],
    faqs: [
      { q: "Does sharing a platform mean sharing data?", a: "No. The platform is shared, but each company has complete database-level data isolation." },
      { q: "Can one company see another's data?", a: "No. Each company has complete database-level data isolation." },
      { q: "Who manages the workspaces?", a: "Operators manage tenants in the Master Panel; company administrators manage work inside their workspace." },
    ],
    related: ["tenant-management", "organisational-charts", "operating-a-multi-tenant-platform"],
  },
  {
    slug: "organisational-charts",
    title: "Organisational charts",
    h1: "Organisational charts inside company workspaces",
    seoTitle: "Organisational Charts in Zorfly Company Workspaces",
    description:
      "Companies on Zorfly can build org charts in their workspace. See how that fits with operator responsibilities in the Master Panel and why structure matters.",
    eyebrow: "Org charts",
    lead:
      "Org charts belong to each company's workspace. Operators do not build them, but understanding them helps when you support tenants.",
    audience: "Company administrators and the operators who support them.",
    intent: "Know where org charts sit relative to the Master Panel.",
    source: "verified",
    layout: "usecase",
    blocks: [
      {
        type: "text",
        heading: "Structure lives with the company",
        paragraphs: [
          "Companies on Zorfly can build org charts within their isolated workspace. This lets an organisation reflect how it is arranged when it assigns assessments, shares learning and reviews results.",
          "The Master Panel does not manage a company's org chart. It manages the company as a tenant. The distinction is worth keeping in mind, because an operator who edits a company's structure would be doing the administrator's job.",
        ],
      },
      {
        type: "cards",
        heading: "Why structure helps",
        items: [
          { title: "Targeted assignment", body: "Assessments and learning can be directed at the right groups of people." },
          { title: "Clearer review", body: "Results can be considered in the context of teams and reporting lines." },
          { title: "Role clarity", body: "Role and permission-based access is easier to reason about when the structure is clear." },
        ],
      },
      {
        type: "steps",
        heading: "How an operator can help a company with structure",
        steps: [
          { title: "Explain, do not do", body: "Point the administrator to where the org chart is built in their workspace." },
          { title: "Suggest starting simple", body: "A modest chart that matches reality is better than an elaborate one that goes stale." },
          { title: "Encourage ownership", body: "Name someone on the company side who keeps the chart accurate." },
        ],
      },
      {
        type: "callout",
        heading: "Illustrative example",
        body: "Illustrative example: a company with several departments wants department heads to review their own team's results. The administrator builds the structure first and then sets role and permission-based access to match. The operator's part is only to make sure the tenant is set up and supported.",
      },
      {
        type: "text",
        heading: "Advice companies often benefit from",
        paragraphs: [
          "Operators are sometimes asked how a company should arrange its org chart. There is no single right answer, but a few principles help. Mirror how the organisation actually works rather than how it appears on a formal diagram, because assignments and reviews are only useful if they reach the right people.",
          "Plan for change. Teams are reorganised, people move and leave. Suggest that the administrator reviews the chart whenever there is a significant change, and that role and permission-based access is checked at the same time, so nobody keeps access they no longer need.",
        ],
      },
      {
        type: "checklist",
        heading: "Questions an administrator can ask before building the chart",
        items: [
          "Who needs to see which teams' results?",
          "Which groups will receive different assessments or learning?",
          "Who will keep the chart up to date?",
          "Does the structure make role and permission-based access easier to manage?",
          "Is the chart simple enough that people will actually maintain it?",
        ],
      },
      {
        type: "table",
        heading: "Org charts: operator and company view",
        columns: ["Question", "Operator", "Company administrator"],
        rows: [
          ["Who builds the chart?", "Does not build it", "Builds it in the workspace"],
          ["Who keeps it accurate?", "Encourages ownership", "Owns it"],
          ["Is it shared between companies?", "No", "No, workspaces are isolated"],
        ],
      },
      {
        type: "text",
        heading: "When structure and access drift apart",
        paragraphs: [
          "A common support story is an administrator who says someone cannot see what they expected. Often the cause is a gap between the structure the company drew and the access it granted. Operators can help by asking the administrator to compare the two, rather than assuming the fault lies with the platform.",
          "If the structure and access agree and the problem persists, then it is reasonable to look at platform-level causes, such as recent changes recorded in the audit logs.",
        ],
      },
    ],
    faqs: [
      { q: "Why do org charts matter for assessments?", a: "They let a company reflect its structure when assigning assessments and learning and reviewing results." },
      { q: "Can operators edit a company's org chart?", a: "Org charts are built by the company in its own workspace." },
      { q: "Are org charts shared across companies?", a: "No. Workspaces are isolated." },
    ],
    related: ["multi-tenant-workspaces", "master-panel-and-company-admins", "company-management"],
  },
  {
    slug: "operating-a-multi-tenant-platform",
    title: "Operating a multi-tenant platform",
    h1: "Operating a multi-tenant platform: practical guidance",
    seoTitle: "How to Operate a Multi-Tenant Assessment Platform",
    description:
      "General guidance for operators running a multi-tenant assessment platform: clear ownership, careful changes, honest communication and regular review habits.",
    eyebrow: "Guidance",
    lead:
      "This is general practice advice for anyone operating a platform that serves many organisations. It is not a description of Zorfly features.",
    audience: "Platform operators and team leads.",
    intent: "Get practical habits for running a multi-tenant platform well.",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "The core tension",
        paragraphs: [
          "A multi-tenant platform serves many customers with one system. The efficiency is real, but so is the risk: a mistake made once can be felt by everyone. Good operators build habits that respect both facts.",
          "The advice below is general. Adapt it to your size, your tools and your commitments to customers.",
        ],
      },
      {
        type: "steps",
        heading: "Habits that work",
        steps: [
          { title: "Name owners", body: "Every area, such as billing, email and integrations, has a named owner." },
          { title: "Make changes small", body: "Smaller changes are easier to understand, test and undo." },
          { title: "Announce what matters", body: "If a change might affect companies, tell their administrators first." },
          { title: "Keep a trail", body: "Use the audit logs and your own notes so that changes can be explained." },
          { title: "Review regularly", body: "A routine look at tenants, plans and integrations finds drift early." },
        ],
      },
      {
        type: "cards",
        heading: "Common pitfalls",
        items: [
          { title: "Shared credentials", body: "Passing secrets around informally creates risk that is hard to unwind." },
          { title: "Silent changes", body: "A change nobody was told about turns into a mystery when a problem appears." },
          { title: "Blurred boundaries", body: "Operators who do company administrators' work make accountability fuzzy." },
          { title: "Neglected tenants", body: "Companies that stop using the platform still need a decision about what happens next." },
        ],
      },
      {
        type: "checklist",
        heading: "A monthly operator routine",
        items: [
          "Look through the list of companies for anything unexpected.",
          "Confirm each active company has a plan and billing arrangement.",
          "Review the audit trail for unusual changes.",
          "Check that email and integrations still behave as expected.",
          "Update your internal notes on anything that changed.",
        ],
      },
      {
        type: "text",
        heading: "Communicating with customers during change",
        paragraphs: [
          "Customers forgive planned changes far more readily than surprises. When you intend to adjust a platform-level service, send a short note to company administrators explaining what is changing, when, and what they might notice. Keep it factual and avoid promising outcomes you cannot guarantee.",
          "After the change, confirm it is complete. A brief follow-up closes the loop and gives administrators a clear point to report anything unexpected.",
        ],
      },
      {
        type: "table",
        heading: "Sorting work by blast radius",
        intro: "Advice for deciding how carefully to proceed.",
        columns: ["Type of work", "Reach", "Suggested approach"],
        rows: [
          ["Answering one company's question", "One tenant", "Respond directly and note the outcome"],
          ["Adjusting one company's plan", "One tenant", "Confirm in writing and update billing"],
          ["Changing email or integrations", "Potentially every tenant", "Announce, test and review the audit trail"],
          ["Changing operator access", "The whole platform", "Second-person review"],
        ],
      },
      {
        type: "callout",
        heading: "Keep the boundary with company administrators",
        body: "It is tempting to fix a workspace problem yourself because you have the access. Resist it. Explaining where the control lives keeps responsibility clear and helps administrators become self-sufficient.",
      },
    ],
    faqs: [
      { q: "What is the most common operator mistake?", a: "Making a platform-wide change without telling anyone. Even a small change can seem mysterious later if it was not announced." },
      { q: "Is this guidance specific to Zorfly?", a: "It is general advice. It is intended to complement, not describe, Zorfly capabilities." },
      { q: "How often should I review tenants?", a: "Pick a rhythm that suits your platform and stick to it." },
    ],
    related: ["tenant-lifecycle-planning", "auditing-platform-changes", "platform-operator-roles"],
  },
  {
    slug: "tenant-lifecycle-planning",
    title: "Tenant lifecycle planning",
    h1: "Tenant lifecycle planning for platform operators",
    seoTitle: "Tenant Lifecycle Planning: From Onboarding to Offboarding",
    description:
      "General guidance for planning a tenant's lifecycle on a multi-tenant platform: onboarding, steady state, change, renewal and an orderly end of service.",
    eyebrow: "Guidance",
    lead:
      "Every tenant has a beginning, a working life and, eventually, an end. Planning for each stage makes the whole experience calmer for operators and customers.",
    audience: "Platform operators and account managers.",
    intent: "Plan the full lifecycle of a tenant.",
    source: "general-guidance",
    layout: "workflow",
    blocks: [
      {
        type: "steps",
        heading: "Stages of a tenant's life",
        intro: "General advice. The exact controls available depend on your platform.",
        steps: [
          { title: "Prepare", body: "Agree scope, plan, billing and who the administrator is." },
          { title: "Onboard", body: "Set up the tenant and hand over to the company administrator." },
          { title: "Settle in", body: "Check in after the first period of use to catch confusion early." },
          { title: "Steady state", body: "Review plan fit and billing from time to time." },
          { title: "Change", body: "Handle growth, new needs or reduced use through deliberate plan reviews." },
          { title: "Wind down", body: "If a company leaves, agree what happens to its workspace and records." },
        ],
      },
      {
        type: "text",
        heading: "The stage most people skip",
        paragraphs: [
          "Winding down is the stage most often left undefined. If a company stops using the platform, you will need to know who decides what happens next, how billing is closed out and what the company has been told. Agreeing this at the start is far easier than improvising later.",
          "Any commitment about data retention or deletion should come from your own policy and, where appropriate, legal advice. This page does not state any.",
        ],
      },
      {
        type: "table",
        heading: "Questions for each stage",
        columns: ["Stage", "Question to answer"],
        rows: [
          ["Prepare", "What exactly has been agreed?"],
          ["Onboard", "Does the administrator know how to sign in and start?"],
          ["Steady state", "Does the plan still match their use?"],
          ["Change", "How will billing follow a plan change?"],
          ["Wind down", "Who decides what happens to the workspace?"],
        ],
      },
      {
        type: "callout",
        heading: "Write it down",
        body: "A one-page lifecycle note for each tenant, stating what was agreed at each stage, saves a great deal of confusion when staff change.",
      },
      {
        type: "cards",
        heading: "Signals that a tenant needs attention",
        intro: "Illustrative signals to watch for, not product alerts.",
        items: [
          { title: "Silence after onboarding", body: "A company that never asks a question may be thriving or may be stuck. A friendly check-in finds out which." },
          { title: "Repeated billing queries", body: "Frequent confusion about charges suggests the plan and billing arrangement are not clearly explained or recorded." },
          { title: "New use cases", body: "A company that starts recruiting after only running assessments may benefit from a plan conversation." },
          { title: "Change of administrator", body: "When the company's named administrator leaves, confirm the replacement and update your records." },
        ],
      },
      {
        type: "checklist",
        heading: "Renewal conversation preparation",
        items: [
          "Re-read what was agreed at the start.",
          "Note any changes in use since the last review.",
          "Check whether billing still matches the plan.",
          "Confirm the named administrator and billing contact.",
          "Prepare to answer questions without promising anything you cannot verify.",
        ],
      },
      {
        type: "text",
        heading: "Planning for staff changes on your side",
        paragraphs: [
          "Lifecycle planning is not only about customers. Operators change too, and a tenant's history can disappear with a departing colleague. Keep a lifecycle note for each tenant in a shared place, review who has operator access whenever staff move, and use audit logs to reconstruct dates and changes where records are thin.",
        ],
      },
    ],
    faqs: [
      { q: "When should I review a tenant's plan?", a: "At renewal, when the company's use changes, or when billing queries suggest the arrangement is unclear." },
      { q: "Does Zorfly set a lifecycle for me?", a: "This is general advice. Lifecycle policy is for you to define." },
      { q: "What should I tell companies about wind-down?", a: "Take advice on your own commitments and share them before they are needed." },
    ],
    related: ["onboarding-a-new-company", "operating-a-multi-tenant-platform", "subscription-plans"],
  },
  {
    slug: "platform-operator-roles",
    title: "Platform operator roles",
    h1: "Platform operator roles and responsibilities",
    seoTitle: "Platform Operator Roles on a Multi-Tenant System",
    description:
      "Who does what on the operator side of Zorfly? A practical way to divide platform operator responsibilities for tenants, billing, integrations and oversight.",
    eyebrow: "Operator roles",
    lead:
      "Zorfly uses role and permission-based access throughout. This page offers a sensible way to think about dividing operator responsibilities.",
    audience: "Platform owners and operations leads.",
    intent: "Decide how to divide operator responsibilities.",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "text",
        heading: "A note on what is specified",
        paragraphs: [
          "Zorfly offers role and permission-based access throughout. This site does not name specific operator roles or their exact permissions. The divisions below are suggestions you can adapt, not a list of built-in roles.",
        ],
      },
      {
        type: "table",
        heading: "Suggested responsibility areas",
        columns: ["Area", "What the person looks after", "Why separate it"],
        rows: [
          ["Tenant administration", "Companies, onboarding and day-to-day questions", "A clear point of contact for customers"],
          ["Commercial", "Plans and billing", "Financial decisions deserve limited access"],
          ["Platform services", "Email, AI configuration and integrations", "Changes here can reach every tenant"],
          ["Oversight", "Reading audit logs and reviewing changes", "Independent review improves accountability"],
          ["Support", "The Servexa support integration and customer queries", "Support needs context but not necessarily change rights"],
        ],
      },
      {
        type: "checklist",
        heading: "Principles for assigning access",
        items: [
          "Give people the access their job needs and no more.",
          "Avoid one person holding every responsibility if you can help it.",
          "Review who has access when staff join, move or leave.",
          "Make sure someone other than the changer can review sensitive changes.",
          "Keep a written record of who is responsible for what.",
        ],
      },
      {
        type: "callout",
        heading: "Confirm what your platform offers",
        body: "How roles are actually configured in your Master Panel is a matter for your platform owner. If you are unsure, contact us.",
      },
      {
        type: "steps",
        heading: "Reviewing operator access",
        intro: "A routine to apply whenever team membership changes.",
        steps: [
          { title: "List who has access", body: "Write down every person who can use the Master Panel and what they are expected to do." },
          { title: "Compare with duties", body: "Check each person's access against their current responsibilities." },
          { title: "Remove what is not needed", body: "Reduce access that no longer matches a duty." },
          { title: "Record the review", body: "Note the date and the outcome so the next reviewer has a baseline." },
        ],
      },
      {
        type: "cards",
        heading: "Roles in a very small team",
        items: [
          { title: "Combine thoughtfully", body: "If one person must cover several areas, write down which hats they wear." },
          { title: "Add a second pair of eyes", body: "Ask someone else, even from outside the operations team, to review billing and access changes." },
          { title: "Rely on the audit trail", body: "When separation of duties is impossible, regular log review becomes the main safeguard." },
        ],
      },
      {
        type: "text",
        heading: "Handover when someone leaves",
        paragraphs: [
          "When an operator moves on, the risk is twofold: knowledge leaves with them, and access may linger. Treat departure as a defined process. Capture what they owned, such as particular tenants, integrations or billing queries, reassign it to named people and review their access promptly.",
          "Because Zorfly uses role and permission-based access throughout, the mechanics depend on your configuration. Ask your platform owner how to apply the review in your Master Panel.",
        ],
      },
      {
        type: "callout",
        heading: "Access is a conversation, not just a setting",
        body: "Explain to each team member why they have the access they do and what is expected of them. People who understand the reason for a limit are far less likely to work around it, and far more likely to flag when their duties and their access no longer match.",
      },
      {
        type: "checklist",
        heading: "Evidence to keep for an access review",
        items: [
          "The list of people with operator access on the review date.",
          "The duty each person's access supports.",
          "Anything removed or changed, and who approved it.",
          "The date of the next planned review.",
        ],
      },
    ],
    faqs: [
      { q: "When should I review operator access?", a: "Whenever someone joins, changes role or leaves, and periodically otherwise." },
      { q: "Does Zorfly define fixed operator roles?", a: "This site does not list them. Access is role and permission based." },
      { q: "Should one person do everything?", a: "In a small team that may be unavoidable, but separating duties where possible is better practice." },
    ],
    related: ["master-panel-and-company-admins", "audit-logs", "operating-a-multi-tenant-platform"],
  },
  {
    slug: "master-panel-and-company-admins",
    title: "Master Panel and company admins",
    h1: "Master Panel and company admins: who does what",
    seoTitle: "Master Panel vs Company Admins: Who Does What",
    description:
      "Clarify the split between platform operators using the Zorfly Master Panel and company administrators working in their own workspaces, with examples of each.",
    eyebrow: "Responsibilities",
    lead:
      "Two groups of administrators work with Zorfly. Knowing where each one's responsibility starts and stops avoids duplicated effort and missed tasks.",
    audience: "Operators and company administrators.",
    intent: "Understand the division of responsibility.",
    source: "verified",
    layout: "usecase",
    blocks: [
      {
        type: "cards",
        heading: "Two perspectives",
        items: [
          { title: "Platform operator", body: "Works in the Master Panel. Manages tenants, plans, billing, email, AI configuration, integrations, audit logs and the Servexa support integration." },
          { title: "Company administrator", body: "Works in the company's isolated workspace. Handles assessments, learning, recruitment, reporting and role and permission-based access." },
        ],
      },
      {
        type: "table",
        heading: "Where tasks belong",
        columns: ["Task", "Operator", "Company admin"],
        rows: [
          ["Create the company as a tenant", "Yes", "No"],
          ["Agree plan and billing", "Yes", "Consulted"],
          ["Build org charts", "No", "Yes"],
          ["Build tests from the question bank", "No", "Yes"],
          ["Run recruitment drives", "No", "Yes"],
          ["Configure platform email", "Yes", "No"],
          ["Review platform audit logs", "Yes", "No"],
        ],
      },
      {
        type: "text",
        heading: "Handing over well",
        paragraphs: [
          "The best operator and administrator relationships have a clear handover. After the tenant is set up, the company administrator knows where to turn for platform questions, and the operator knows not to step into the workspace unless asked.",
          "When something falls between the two, such as a reminder that did not arrive, a short conversation usually settles whether the cause is a platform setting or a company-level one.",
        ],
      },
      {
        type: "callout",
        heading: "Illustrative example",
        body: "Illustrative example: a company administrator asks why scheduled report emails stopped. The operator checks platform email configuration and recent changes in the audit logs. If the platform side is fine, the administrator reviews the schedule in the workspace.",
      },
      {
        type: "steps",
        heading: "Resolving a question that falls between the two",
        intro: "A suggested conversation, step by step.",
        steps: [
          { title: "Clarify the symptom", body: "Ask the administrator exactly what they saw and when." },
          { title: "Check the platform side", body: "The operator checks email configuration, integrations and recent audit entries." },
          { title: "Check the workspace side", body: "If the platform looks fine, the administrator reviews their own schedules, recipients and settings." },
          { title: "Record the cause", body: "Note whether it was a platform or workspace matter, to improve future guidance." },
        ],
      },
      {
        type: "checklist",
        heading: "Agreements worth making at handover",
        items: [
          "How the administrator will contact the operator.",
          "Which kinds of question go to the operator and which stay inside the workspace.",
          "Who tells the other side when something changes.",
          "How quickly each side expects to respond, as agreed between you.",
        ],
      },
      {
        type: "text",
        heading: "Why the separation protects both sides",
        paragraphs: [
          "Keeping the roles apart protects company administrators, whose workspace should not change without their knowledge, and operators, who should not become responsible for decisions that belong to the company. It also protects candidates and learners, since changes to assessments, results and access can then be traced to the people accountable for them.",
        ],
      },
      {
        type: "cards",
        heading: "Signs the boundary is blurring",
        items: [
          { title: "Operators answering workspace questions by editing", body: "If operators routinely change things inside a company's work, accountability is no longer clear." },
          { title: "Administrators asking operators to run their drives", body: "Recruitment drives and assessments are company work. Offer guidance, not delivery." },
          { title: "Nobody sure who to ask", body: "Repeated confusion about where a question belongs usually means the handover agreement needs rewriting." },
        ],
      },
    ],
    faqs: [
      { q: "Who tells the other side when something changes?", a: "Whoever makes the change. Agreeing this at handover avoids surprises." },
      { q: "Who should a candidate contact with a problem?", a: "Usually the company that invited them. The operator supports the company, not its candidates." },
      { q: "Can an operator act as a company admin?", a: "Keeping the roles separate is better practice, even where access allows otherwise." },
    ],
    related: ["platform-operator-roles", "company-management", "servexa-support-integration"],
  },
  {
    slug: "master-panel-billing-workflow",
    title: "Master Panel and billing workflow",
    h1: "A billing workflow using the Master Panel",
    seoTitle: "Master Panel Billing Workflow for Platform Operators",
    description:
      "A practical workflow connecting tenants, plans and billing in the Zorfly Master Panel, from the first agreement through changes, reviews and record keeping.",
    eyebrow: "Billing workflow",
    lead:
      "Plans and billing are most reliable when treated as one connected process rather than two separate chores.",
    audience: "Platform operators and finance teams.",
    intent: "Follow an end-to-end billing process around tenants and plans.",
    source: "verified",
    layout: "workflow",
    blocks: [
      {
        type: "steps",
        heading: "The workflow",
        intro: "Fine details such as invoice layout and payment methods depend on your own arrangements.",
        steps: [
          { title: "Agree commercial terms", body: "Confirm with the company which plan they are taking and how they will be billed." },
          { title: "Create or confirm the tenant", body: "Make sure the company exists in the Master Panel before billing is attached." },
          { title: "Attach the plan", body: "Associate the tenant with its subscription plan." },
          { title: "Arrange billing", body: "Set up billing management for the tenant to match the plan." },
          { title: "Review at intervals", body: "Compare what the company is using with what it is paying for." },
          { title: "Handle changes", body: "When the plan changes, adjust billing and record the reason." },
        ],
      },
      {
        type: "text",
        heading: "Why connect the steps",
        paragraphs: [
          "Billing problems usually come from a gap between the plan someone thinks a company is on and the arrangement actually in place. Treating plan and billing as one workflow, with one owner, closes that gap.",
          "It also helps with conversations. When a company asks about a charge, an operator who can see the plan, the billing arrangement and the recent changes in one place can answer quickly and with confidence.",
        ],
      },
      {
        type: "checklist",
        heading: "Before closing a billing change",
        items: [
          "The plan and billing now agree.",
          "The company has been told what changed.",
          "The reason for the change is recorded.",
          "The audit trail shows the change was made by an authorised person.",
        ],
      },
      {
        type: "callout",
        heading: "No prices on this site",
        body: "The content here never states prices or plan names. Use your own commercial documents for those.",
      },
      {
        type: "table",
        heading: "What to record at each point",
        intro: "A suggested record-keeping pattern, maintained in your own documents.",
        columns: ["Workflow point", "Record", "Why"],
        rows: [
          ["Agreement", "Plan, billing arrangement and named contacts", "Starting point for any later query"],
          ["Setup", "Date the tenant was created and plan attached", "Matches what the Master Panel shows"],
          ["Review", "What was compared and any difference found", "Shows the review actually happened"],
          ["Change", "Reason, date and who approved", "Explains the history"],
        ],
      },
      {
        type: "cards",
        heading: "Where billing workflows go wrong",
        items: [
          { title: "Plan changed, billing forgotten", body: "The plan is updated after a conversation but nobody adjusts billing. Close both in one step." },
          { title: "Verbal agreements", body: "An understanding that exists only in memory becomes a dispute later. Write it down." },
          { title: "No owner", body: "When nobody is responsible, reviews do not happen. Name an owner." },
        ],
      },
      {
        type: "text",
        heading: "A short review conversation",
        paragraphs: [
          "At each review, resist treating billing as a purely internal matter. A brief conversation with the company, asking whether their use has changed and whether the arrangement still suits them, often surfaces needs early. It also demonstrates that the operator is paying attention, which is valuable when a commercial conversation becomes difficult.",
        ],
      },
      {
        type: "checklist",
        heading: "Handling a company that is winding down",
        intro: "General advice for the end of a commercial relationship.",
        items: [
          "Confirm in writing when the arrangement ends.",
          "Close out billing so nothing is left ambiguous.",
          "Tell the company what has been agreed about their workspace and records, using your own policy.",
          "Note the decision on the tenant's record and review the audit trail for the final changes.",
        ],
      },
    ],
    faqs: [
      { q: "How often should plan and billing be reviewed together?", a: "At natural points such as renewal, or whenever the company's use changes materially." },
      { q: "Where do invoices come from?", a: "Invoice formats are not described here. Contact us to discuss." },
      { q: "Who should own billing?", a: "A named person or team on the operator side, with access restricted." },
    ],
    related: ["billing-management", "subscription-plans", "auditing-platform-changes"],
  },
  {
    slug: "auditing-platform-changes",
    title: "Auditing platform changes",
    h1: "Auditing platform changes: a practical guide",
    seoTitle: "How to Audit Platform Changes in a Multi-Tenant System",
    description:
      "General guidance on auditing platform changes: what to look for, how to build a review habit using audit logs and how to document findings for your team.",
    eyebrow: "Guidance",
    lead:
      "Having logs is only half the job. This guide shows how to turn them into a regular practice that actually catches problems.",
    audience: "Platform operators, support leads and reviewers.",
    intent: "Learn how to review platform changes systematically.",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "Why audit at all",
        paragraphs: [
          "The Master Panel provides audit logs. Reading them only when something breaks means you start from a worse position. A modest routine, applied consistently, lets you spot unusual activity early and gives you history to explain any change that matters.",
          "This page is general advice. It does not describe the exact content of Zorfly's logs.",
        ],
      },
      {
        type: "steps",
        heading: "A simple review routine",
        steps: [
          { title: "Set a schedule", body: "Choose how often review happens and who does it." },
          { title: "Know what is expected", body: "Compare the log with planned work, such as onboarding or plan changes." },
          { title: "Flag the unexpected", body: "Note anything nobody can explain and follow it up." },
          { title: "Record the outcome", body: "Write down what you checked and what you concluded." },
          { title: "Close the loop", body: "Where a gap in process is found, fix the process, not only the incident." },
        ],
      },
      {
        type: "checklist",
        heading: "Things worth looking for",
        items: [
          "Changes to platform services made outside normal working patterns.",
          "Changes to plans or billing with no matching agreement.",
          "Integration changes nobody announced.",
          "Access changes after a staff member has moved on.",
        ],
      },
      {
        type: "cards",
        heading: "Good practice for reviewers",
        items: [
          { title: "Independence", body: "Where possible, someone other than the person who made a change reviews it." },
          { title: "Proportion", body: "Spend more attention on changes that could reach every tenant." },
          { title: "Fairness", body: "Treat an unexplained entry as a question first, not a conclusion." },
        ],
      },
      {
        type: "table",
        heading: "A simple review record",
        intro: "A template you can keep outside the product.",
        columns: ["Field", "What to write"],
        rows: [
          ["Date and reviewer", "Who looked and when"],
          ["Period covered", "The span of activity reviewed"],
          ["Unexplained items", "Anything nobody could account for"],
          ["Follow-up", "Who will investigate and by when"],
          ["Process improvement", "Anything that should change so it does not recur"],
        ],
      },
      {
        type: "text",
        heading: "Handling an unexplained entry",
        paragraphs: [
          "When you find an entry nobody can explain, begin with curiosity rather than suspicion. Ask the person whose access made the change, check whether it matches planned work, and look at nearby entries for context. Most unexplained entries turn out to be undocumented routine work, which points to a process improvement rather than a problem.",
          "If an entry still cannot be explained, escalate according to your own policy and keep a note of each step you took.",
        ],
      },
      {
        type: "callout",
        heading: "Keep audits proportionate",
        body: "An audit routine that is too heavy will be abandoned. Start with a short, regular review of the changes that could affect every tenant, and expand only if you can keep it up.",
      },
      {
        type: "text",
        heading: "Sharing findings with the team",
        paragraphs: [
          "A review that stays in one person's head helps nobody. Share a short summary with the wider operator team after each cycle: what was checked, what was found and what will change. Over time, these summaries show whether the platform is becoming calmer or whether the same kinds of surprise keep recurring.",
          "Recurring surprises are valuable information. They usually point to a gap in how changes are announced or approved, which is a process problem worth solving at its source.",
        ],
      },
    ],
    faqs: [
      { q: "What should I do with an entry I cannot explain?", a: "Ask the relevant person, compare it with planned work and escalate under your own policy if it remains unexplained." },
      { q: "How often should we review?", a: "At a rhythm you can sustain. Consistency matters more than frequency." },
      { q: "Should companies see our audit logs?", a: "That is a policy decision for your organisation." },
    ],
    related: ["audit-logs", "operating-a-multi-tenant-platform", "platform-operator-roles"],
  },
  {
    slug: "master-panel-faqs",
    title: "Master Panel FAQs",
    h1: "Master Panel frequently asked questions",
    seoTitle: "Master Panel FAQs: Tenants, Plans, Billing and More",
    description:
      "Quick answers to common questions about the Zorfly Master Panel: who uses it, what it manages, how it relates to company admins, and what this site does not claim.",
    eyebrow: "FAQs",
    lead:
      "Short, honest answers to the questions operators and evaluators ask most. Where something is not verified, we say so.",
    audience: "Operators, evaluators and prospective customers.",
    intent: "Get quick answers about the Master Panel.",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "text",
        heading: "How to use this page",
        paragraphs: [
          "The answers below stick to what is verified about Zorfly: a multi-tenant platform for assessing, training and recruiting talent, designed as Mistake Finding Assessment Test software, with a Master Panel for operators. For anything beyond that, the honest answer is that we would want to discuss it with you.",
        ],
      },
      {
        type: "cards",
        heading: "Where to read more",
        items: [
          { title: "Tenants and companies", body: "See company management, tenant management and onboarding a new company." },
          { title: "Commercial topics", body: "See subscription plans, billing management and the billing workflow." },
          { title: "Platform services", body: "See email configuration, AI configuration and integration management." },
          { title: "Oversight", body: "See audit logs and auditing platform changes." },
        ],
      },
      {
        type: "checklist",
        heading: "What the Master Panel manages",
        items: [
          "Tenants (companies)",
          "Plans",
          "Billing",
          "Integrations",
          "Email",
          "AI configuration",
          "Audit logs",
          "The Servexa support integration",
        ],
      },
      {
        type: "callout",
        heading: "Anything missing?",
        body: "If your question is about a specific control, field or behaviour, we have deliberately not described it here. Contact us and we can discuss your situation.",
      },
      {
        type: "table",
        heading: "Quick reference: where to look first",
        columns: ["If your question is about", "Start with", "Who owns it"],
        rows: [
          ["Creating or looking after a company", "Company management and onboarding pages", "Operator"],
          ["What a company is paying for", "Subscription plans and billing pages", "Operator"],
          ["Missing reminders or report emails", "Email configuration page", "Operator, then company administrator"],
          ["Org charts, tests and recruitment drives", "The company's own workspace", "Company administrator"],
          ["Unexplained changes", "Audit logs and auditing guidance", "Operator"],
        ],
      },
      {
        type: "text",
        heading: "What this site deliberately leaves out",
        paragraphs: [
          "You will not find plan names, prices, named operator roles, field-by-field descriptions of screens, retention periods or lists of third-party integrations here. Those details either depend on how a platform is run or have not been verified, and inventing them would not serve anyone.",
          "What you will find is the verified shape of the product, together with general advice, clearly labelled as advice, on running a multi-tenant platform sensibly.",
        ],
      },
      {
        type: "steps",
        heading: "Getting started as a new operator",
        steps: [
          { title: "Learn the split", body: "Read the page on who does what between operators and company administrators." },
          { title: "Understand tenants", body: "Read about company and tenant management, and about isolated workspaces." },
          { title: "Cover the commercial side", body: "Read subscription plans, billing management and the billing workflow." },
          { title: "Adopt the habits", body: "Use the guidance on operating a platform, planning tenant lifecycles and auditing changes." },
        ],
      },
      {
        type: "callout",
        heading: "Not every answer is on this site",
        body: "Some questions depend on how your own platform is configured. Ask your platform owner first, and contact us if you need to talk something through.",
      },
      {
        type: "text",
        heading: "Questions to bring to a first conversation",
        paragraphs: [
          "If you are evaluating Zorfly as a platform operator, it helps to arrive with a short list: how many companies you expect to serve, which of assessment, learning and recruitment they will use, who on your team will own billing and integrations, and what your customers will expect from support. You do not need final answers, but thinking them through makes the conversation more productive.",
          "Be ready, too, to say which details matter most to your customers, such as data separation between companies or reminder and report emails, so that the discussion can focus on what is relevant to your situation rather than on a general overview.",
        ],
      },
    ],
    faqs: [
      { q: "Does the Master Panel replace the company workspace?", a: "No. Companies run their assessments, learning and recruitment in their own workspaces." },
      { q: "What is the Master Panel?", a: "The operator-side area of Zorfly where platform operators manage tenants, plans, billing, integrations, email, AI configuration, audit logs and the Servexa support integration." },
      { q: "Is it the same as the company admin area?", a: "No. Company administrators work in their own isolated workspace." },
      { q: "Does Zorfly publish plan prices?", a: "No. Contact us to discuss." },
      { q: "Where do users sign in?", a: "The app login is at https://app.zorfly.com/log-in." },
    ],
    related: ["overview", "company-management", "audit-logs", "subscription-plans"],
    cta: { label: "Contact us", href: "/company/contact" },
  },
];
