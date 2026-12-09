import type { PageContent } from "../types";

export const pages: PageContent[] = [
  {
    slug: "overview",
    title: "Integrations",
    h1: "Integrations and connectivity for Zorfly",
    seoTitle: "Integrations and Connectivity | Zorfly",
    description:
      "An overview of how Zorfly connects: integration management in the Master Panel, the Servexa support integration, email and AI configuration, and data exports.",
    eyebrow: "Integrations",
    lead: "Integrations in Zorfly are managed by platform operators in the Master Panel. This hub explains what is managed there and how to plan for connectivity.",
    audience: "IT teams, platform operators and buyers asking about connectivity",
    intent: "Understand how integrations work in Zorfly",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "text",
        heading: "How integrations fit the platform",
        paragraphs: [
          "Zorfly is a multi-tenant platform for assessing, training and recruiting talent, built around Mistake Finding Assessment Test software. Around that core sit a few platform-level services that operators configure: integrations in general, email, AI and the Servexa support integration. All of them are managed by platform operators through the Master Panel, alongside tenants, plans, billing and audit logs.",
          "The only named integration is Servexa, used for support. This section does not list other connectors, because none are stated. Instead it helps you ask the right questions, plan any connectivity you need and understand the data exports Zorfly offers as a way to move information elsewhere.",
          "If you need a specific connection that is not described here, the best step is to contact us to discuss it rather than assume it exists.",
        ],
      },
      {
        type: "cards",
        heading: "What this section covers",
        items: [
          { title: "Integration management", body: "How platform operators oversee integrations in the Master Panel." },
          { title: "Servexa support", body: "The named support integration managed at platform level." },
          { title: "Email and AI configuration", body: "Platform-level configuration areas for email and AI." },
          { title: "Planning and exports", body: "Guidance on planning an integration, questions to ask and data exports as a connectivity path." },
        ],
      },
      {
        type: "checklist",
        heading: "Good first questions",
        items: [
          "What are we trying to connect, and why?",
          "Is the need met by an existing platform-level configuration?",
          "Would a scheduled data export be enough?",
          "Who in our organisation owns the connection?",
        ],
      },
      {
        type: "steps",
        heading: "A sensible way to approach connectivity",
        intro: "This is advice for planning, not a description of a product workflow.",
        steps: [
          { title: "Write down the outcome", body: "Describe what should happen for the people involved, for example support requests reaching the right team, or results reaching the people who review them. A clear outcome stops a project from drifting into a long list of technical wishes." },
          { title: "Check what already exists", body: "Review the platform-level areas described in this section first: integration management, the Servexa support integration, email configuration, AI configuration and data exports. Many needs are met without anything new." },
          { title: "Decide who owns it", body: "Integrations are managed by platform operators in the Master Panel, while each company works in its own isolated workspace. Agree who speaks for your company and who acts for the platform, so requests are not lost between the two." },
          { title: "Raise anything unlisted with us", body: "If a connection you need is not described here, contact us and ask. Treat it as an open question until it is confirmed, and do not build plans that depend on it before then." },
        ],
      },
      {
        type: "callout",
        heading: "Integrations and company data",
        body: "Every company on Zorfly has complete database-level data isolation. When you discuss any connection, ask how it relates to that isolation and to the role and permission based access your company uses, so that your own security and privacy reviewers get a clear answer before anything is switched on.",
      },
      {
        type: "text",
        heading: "Where to go next",
        paragraphs: [
          "Start with integration management to see what platform operators oversee, then read the Servexa support integration page if support routing matters to you. The planning page and the list of questions to ask are written for the conversations that happen before a project starts.",
          "If your goal is simply to get results into the hands of managers, the reporting section describes scheduled report emails and data exports, which are often enough on their own.",
        ],
      },
    ],
    faqs: [
      { q: "Which integrations does Zorfly have?", a: "The named integration is Servexa for support. Email and AI are platform-level configuration areas, and data exports are available through reporting." },
      { q: "Who manages integrations?", a: "Platform operators, through the Master Panel." },
    ],
    related: ["integration-management", "servexa-support-integration", "planning-an-integration", "integrations-faqs"],
    cta: { label: "Discuss your needs", href: "/company/contact" },
  },
  {
    slug: "integration-management",
    title: "Integration management",
    h1: "Integration management in the Master Panel",
    seoTitle: "Integration Management in the Master Panel",
    description:
      "Platform operators manage integrations from the Zorfly Master Panel, next to tenants, plans, billing, email, AI configuration and audit logs.",
    eyebrow: "Master Panel",
    lead: "Integrations are a platform-level concern in Zorfly. Operators oversee them from the Master Panel rather than each company configuring its own.",
    audience: "Platform operators and IT stakeholders",
    intent: "Learn where and by whom integrations are managed",
    source: "verified",
    layout: "feature",
    blocks: [
      {
        type: "text",
        heading: "One place for platform-level connections",
        paragraphs: [
          "The Master Panel is where platform operators manage tenants (companies), plans, billing and integrations, together with email, AI and audit logs. Placing integration management there keeps connections consistent across the platform and out of the hands of individual company users.",
          "For a company using Zorfly, the effect is that platform-level services are provided and maintained for it. Your administrators run assessments, learning and recruitment in your isolated workspace, while the operator maintains the services that sit across tenants.",
        ],
      },
      {
        type: "cards",
        heading: "Alongside integrations in the Master Panel",
        items: [
          { title: "Tenants", body: "Companies are managed as tenants." },
          { title: "Plans and billing", body: "Commercial arrangements are managed by operators." },
          { title: "Email and AI", body: "Platform-level configuration areas." },
          { title: "Audit logs", body: "A record of activity relevant to platform operation." },
        ],
      },
      {
        type: "steps",
        heading: "A sensible operator routine",
        steps: [
          { title: "Know what is connected", body: "Keep a simple list of each integration and who owns it." },
          { title: "Change deliberately", body: "Treat a change to a platform-level connection as something to plan, since it affects every tenant that relies on it." },
          { title: "Review the record", body: "Use audit logs as part of regular platform review." },
        ],
      },
      {
        type: "callout",
        heading: "Operator-only area",
        body: "The Master Panel is for platform operators. Company administrators do not manage integrations from their own workspace. To request a connection, contact us to discuss.",
      },
      {
        type: "table",
        heading: "Who does what around platform services",
        intro: "A summary of the split between operators and companies.",
        columns: ["Topic", "Platform operators", "Company administrators"],
        rows: [
          ["Integrations, email and AI", "Manage them in the Master Panel", "Request or discuss needs with us"],
          ["Tenants, plans and billing", "Manage them in the Master Panel", "Use the workspace their plan provides"],
          ["Roles, people and org charts", "Not their day-to-day concern", "Manage them inside the workspace"],
          ["Assessments and results", "Not their day-to-day concern", "Run them within the isolated workspace"],
        ],
      },
      {
        type: "text",
        heading: "Communicating changes to tenants",
        paragraphs: [
          "Because a platform-level change can touch many companies, advice for operators is to announce it before it happens and describe it in terms that tenant administrators understand. A message that says reminders may be briefly affected is more useful than one that names an internal setting.",
          "After a change, ask a few tenant administrators to confirm that the features they rely on, such as scheduled reminders and report emails, still behave as expected. Real confirmation from the people affected is a more reliable check than assuming everything went well.",
        ],
      },
      {
        type: "text",
        heading: "Keeping a simple register",
        paragraphs: [
          "As advice, operators benefit from a plain register of platform-level services: what each one is for, who owns it, when it was last reviewed and which features depend on it. Reminders, report emails and support routing all rely on platform areas, so a register shows quickly what could be affected by a change.",
        ],
      },
    ],
    faqs: [
      { q: "Can my company configure integrations itself?", a: "Integrations are managed by platform operators in the Master Panel. Contact us to discuss what you need." },
      { q: "What else is in the Master Panel?", a: "Tenants, plans, billing, email, AI configuration and audit logs, as well as the Servexa support integration." },
    ],
    related: ["integrations-and-tenants", "servexa-support-integration", "email-configuration", "ai-configuration"],
  },
  {
    slug: "servexa-support-integration",
    title: "Servexa support integration",
    h1: "Servexa support integration as an integration to plan around",
    seoTitle: "Servexa Support Integration | Zorfly",
    description:
      "Zorfly includes a Servexa support integration managed by platform operators in the Master Panel. Read what is stated and what to ask for more detail.",
    eyebrow: "Support integration",
    lead: "Servexa is the support integration named in Zorfly's Master Panel. It is managed by platform operators as part of platform administration.",
    audience: "Platform operators and support leads",
    intent: "Find out what the Servexa integration is",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "text",
        heading: "What is stated",
        paragraphs: [
          "Zorfly's Master Panel lets platform operators manage integrations, and the Servexa support integration is one of the areas it covers. That is the whole of the verified description, and this page stays within it.",
          "We do not describe how the integration behaves, what data it exchanges or what features it offers, because those details are not part of what is stated here. If you need that level of detail for planning or review, contact us to discuss.",
        ],
      },
      {
        type: "table",
        heading: "At a glance",
        columns: ["Item", "Detail"],
        rows: [
          ["Name", "Servexa"],
          ["Purpose", "Support"],
          ["Managed by", "Platform operators"],
          ["Managed in", "The Master Panel"],
        ],
      },
      {
        type: "checklist",
        heading: "Questions to ask before relying on it",
        items: [
          "What support scenarios do we expect to route through it?",
          "What information would we expect to leave or enter the platform?",
          "Who owns the relationship with the support tool on our side?",
          "How will we confirm it works before we depend on it?",
        ],
      },
      {
        type: "callout",
        heading: "No other named integrations",
        body: "Servexa is the only integration named for Zorfly. If you are looking for any other connection, ask us before planning around it.",
      },
      {
        type: "steps",
        heading: "Preparing to rely on a support integration",
        intro: "General advice for operators and support leads, not a description of how Servexa behaves.",
        steps: [
          { title: "Describe the support journey", body: "Write down how a person with a problem should reach help, and who responds." },
          { title: "Agree what may be shared", body: "Decide which information is appropriate to pass to a support tool, bearing in mind that people data and assessment results are sensitive." },
          { title: "Brief your support team", body: "Make sure the people who will use it know what it is for and what falls outside it." },
          { title: "Check it with a real request", body: "Raise a harmless test request and follow it through before launching a large assessment." },
        ],
      },
      {
        type: "text",
        heading: "Where support fits in an assessment programme",
        paragraphs: [
          "Support questions tend to cluster around the busiest moments: a scheduled assessment that has just opened, a candidate who cannot find an invitation, a reviewer asking about a proctoring flag. Knowing in advance where such questions will go reduces stress for everyone.",
          "It also pays to tell test takers and candidates how to ask for help, in the invitation or reminder itself, so problems reach the right place before the deadline rather than after it.",
        ],
      },
      {
        type: "text",
        heading: "Documenting your own arrangement",
        paragraphs: [
          "Whatever your support arrangement turns out to be, write it down in a place your team can find. Note who in your organisation owns the relationship, what kinds of issue should go through support, and what should be handled internally. A short document spares new colleagues from guessing and makes handovers smoother.",
        ],
      },
      {
        type: "cards",
        heading: "What to settle on your side",
        intro: "General advice, since only the existence of the integration is stated.",
        items: [
          { title: "Ownership", body: "Name the person who will liaise with the platform operator about the integration." },
          { title: "Boundaries", body: "Decide which kinds of question belong in support and which belong with your own administrators." },
          { title: "Expectations", body: "Tell colleagues what they can expect when they ask for help, without promising anything not confirmed." },
        ],
      },
    ],
    faqs: [
      { q: "What is Servexa used for?", a: "It is the support integration managed in the Master Panel." },
      { q: "Can company users configure Servexa?", a: "Platform operators manage it. Company users do not configure it from their workspaces." },
    ],
    related: ["integration-management", "integrations-and-tenants", "integrations-faqs", "overview"],
    cta: { label: "Ask about Servexa", href: "/company/contact" },
  },
  {
    slug: "email-configuration",
    title: "Email configuration",
    h1: "Email configuration at platform level",
    seoTitle: "Email Configuration for Zorfly Platform Operators",
    description:
      "Email is a platform-level configuration area in the Zorfly Master Panel. Learn why it matters for reminders and scheduled report emails, and how to plan it.",
    eyebrow: "Platform email",
    lead: "Zorfly sends automated reminders and scheduled report emails. The underlying email configuration is managed by platform operators in the Master Panel.",
    audience: "Platform operators and IT",
    intent: "Understand where email is configured and what depends on it",
    source: "verified",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "Why email configuration matters",
        paragraphs: [
          "Several parts of Zorfly depend on email reaching people. Scheduled assessments rely on automated reminders, reporting includes scheduled report emails, and recruitment involves inviting candidates. When messages do not arrive, people miss assessments and reports go unread.",
          "Email configuration is one of the platform areas that operators manage in the Master Panel, alongside integrations, AI, tenants, plans, billing and audit logs. We do not describe specific settings here, since only the area itself is stated.",
        ],
      },
      {
        type: "cards",
        heading: "Features that rely on email",
        items: [
          { title: "Automated reminders", body: "Nudges for scheduled assessments and certifications." },
          { title: "Scheduled report emails", body: "Reports delivered on a schedule to those who need them." },
          { title: "Candidate invitations", body: "Invite-only recruitment access relies on people receiving their invitations." },
        ],
      },
      {
        type: "steps",
        heading: "General advice for operators",
        steps: [
          { title: "Test before launch", body: "Send test messages before a large assessment so problems appear early." },
          { title: "Warn recipients", body: "Tell people which sender to expect so messages are not mistaken for junk." },
          { title: "Check delivery after changes", body: "Whenever the configuration changes, confirm reminders still arrive." },
        ],
      },
      {
        type: "callout",
        heading: "General guidance",
        body: "The steps above are general good practice, not a statement about particular settings. For details of your setup, contact us to discuss.",
      },
      {
        type: "checklist",
        heading: "A pre-assessment email checklist",
        intro: "General good practice for the days before a large assessment.",
        items: [
          "Confirm the recipient list is current, including newly joined staff.",
          "Send a test message and check it arrives in the main inbox.",
          "Tell recipients which sender to expect and what the message will ask of them.",
          "Check that invited candidates know to look for their invitation.",
          "Decide who will answer if someone reports a missing message.",
        ],
      },
      {
        type: "text",
        heading: "Writing messages people act on",
        paragraphs: [
          "Reminders only work if people read them. As advice, keep the purpose of a message obvious from its first line, say plainly what the person has to do, and avoid burying the key action in a long explanation. A short, calm message is likelier to be opened than an urgent one.",
          "For scheduled report emails, think about the reader. A manager who receives a report they do not need will soon ignore all of them. Send each report to the people who act on it, and review the audience when responsibilities change.",
        ],
      },
      {
        type: "text",
        heading: "When messages seem to go missing",
        paragraphs: [
          "Before assuming a fault, check the simple things. Was the address entered correctly? Did the message land in a junk folder? Does the recipient work behind a mail filter that holds unfamiliar senders? Collecting these answers makes any later conversation with us far more productive.",
        ],
      },
      {
        type: "table",
        heading: "Who needs to know what about email",
        intro: "Illustrative example of communication around email, framed as advice.",
        columns: ["Audience", "What they should be told"],
        rows: [
          ["Test takers", "Which sender to expect and what to do if a reminder does not arrive"],
          ["Candidates", "That invitations are sent by email and where to check if one is missing"],
          ["Managers", "That scheduled report emails will arrive and who to ask about changing them"],
          ["Administrators", "Who to contact if delivery seems wrong"],
        ],
      },
    ],
    faqs: [
      { q: "Who configures email?", a: "Platform operators, through the Master Panel." },
      { q: "What if reminders are not arriving?", a: "Ask your recipients to check their spam folders, then contact us to discuss the configuration." },
    ],
    related: ["integration-management", "ai-configuration", "integrations-and-tenants", "overview"],
  },
  {
    slug: "ai-configuration",
    title: "AI configuration",
    h1: "AI configuration at platform level",
    seoTitle: "AI Configuration as a Platform Integration | Zorfly",
    description:
      "AI is a platform-level configuration area in the Zorfly Master Panel, managed by operators. See what is stated and the questions worth asking before relying on it.",
    eyebrow: "Platform AI",
    lead: "The Master Panel includes an AI configuration area managed by platform operators. This page states what is known and avoids guessing at the rest.",
    audience: "Platform operators and IT reviewers",
    intent: "Find out where AI is configured",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "text",
        heading: "What we can say",
        paragraphs: [
          "Platform operators manage several areas in the Master Panel: tenants, plans, billing, integrations, email, AI and audit logs. AI configuration is among them. That is the extent of what is stated.",
          "We do not describe what AI does in the platform, which models are used or how it behaves. Those details are not part of the verified description, so this page does not speculate. If AI is important to your evaluation, contact us to discuss what you need to know.",
        ],
      },
      {
        type: "checklist",
        heading: "Questions to ask when AI is part of your review",
        items: [
          "Which parts of the platform would use AI, if any?",
          "What data would be involved, and where does it stay?",
          "Can it be controlled or limited, and by whom?",
          "How are outcomes checked by a person?",
          "What does your organisation's policy on AI require?",
        ],
      },
      {
        type: "table",
        heading: "At a glance",
        columns: ["Item", "Detail"],
        rows: [
          ["Where configured", "The Master Panel"],
          ["Configured by", "Platform operators"],
          ["Detailed behaviour", "Not described here; contact us to discuss"],
        ],
      },
      {
        type: "callout",
        heading: "Human judgement still matters",
        body: "As general advice, treat any automated assistance as an input to a person's decision rather than a replacement for it, especially where results affect people's work or hiring.",
      },
      {
        type: "steps",
        heading: "Preparing an internal position on AI",
        intro: "General advice for organisations that want a clear stance before relying on any AI area.",
        steps: [
          { title: "Check your policy", body: "Find out whether your organisation has rules about automated assistance in people decisions." },
          { title: "Involve the right people", body: "Bring in privacy, security and HR representatives early, rather than at sign-off." },
          { title: "Write down your questions", body: "Use the checklist above to prepare specific questions, then send them to us." },
          { title: "Decide how outcomes are reviewed", body: "Name the people who will check any assisted outcome before it affects someone." },
        ],
      },
      {
        type: "cards",
        heading: "Principles for fair use of automated assistance",
        intro: "General guidance, not a description of any Zorfly feature.",
        items: [
          { title: "Transparency", body: "Tell people when automated help contributes to something that affects them." },
          { title: "Accountability", body: "A named person should own each decision, whatever assistance contributed." },
          { title: "Challenge", body: "People should have a route to question an outcome and have it looked at again by a person." },
        ],
      },
      {
        type: "text",
        heading: "Keeping the conversation specific",
        paragraphs: [
          "Broad questions about AI tend to produce broad answers. Narrow them. Name the area of the platform you care about, the kind of data in question and the decision it could influence. Specific questions are easier to answer accurately, and they let your reviewers record exactly what was confirmed.",
        ],
      },
      {
        type: "text",
        heading: "Why Zorfly does not guess",
        paragraphs: [
          "It would be easy to fill this page with plausible statements about what AI might do in an assessment platform. We deliberately do not. Evaluators rely on published pages to separate what is stated from what is assumed, and an invented capability would undermine that trust. Where a detail is not stated, the right step is to ask.",
          "That approach also protects you. If your organisation records a requirement based on a guess, you may discover the mismatch late. Asking first and recording the answer keeps your own documentation accurate.",
        ],
      },
    ],
    faqs: [
      { q: "Where is AI configured?", a: "In the Master Panel, by platform operators." },
      { q: "What does the AI do?", a: "We do not describe specifics here. Contact us to discuss your questions." },
    ],
    related: ["integration-management", "email-configuration", "integrations-faqs", "overview"],
  },
  {
    slug: "integrations-and-tenants",
    title: "Integrations and tenants",
    h1: "How integrations relate to tenants and isolation",
    seoTitle: "Integrations and Tenants: How They Relate",
    description:
      "Integrations are managed at platform level while each company works in an isolated workspace. Understand how the two ideas fit together when you plan connectivity.",
    eyebrow: "Tenancy",
    lead: "Integrations are run at platform level, yet every company has its own isolated workspace and data. This page explains how to think about both together.",
    audience: "IT and security reviewers",
    intent: "Understand the relationship between platform integrations and tenant isolation",
    source: "verified",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "Two levels, one platform",
        paragraphs: [
          "Zorfly separates responsibilities between two levels. Within a company, administrators control access using roles and permissions, and the company's data enjoys complete database-level isolation from every other company. At platform level, operators use the Master Panel to manage tenants, plans, billing and integrations, as well as email, AI and audit logs.",
          "When you consider an integration, it helps to ask which level it belongs to. Servexa, email and AI configuration are platform-level areas, so your company does not set them up from its own workspace. A data export, by contrast, is something produced from within your reporting.",
          "This distinction keeps expectations realistic. It also gives your reviewers a clear way to separate what your own administrators control from what the platform operator controls.",
        ],
      },
      {
        type: "table",
        heading: "Which level owns what",
        columns: ["Area", "Level", "Managed by"],
        rows: [
          ["Servexa support integration", "Platform", "Platform operators"],
          ["Email configuration", "Platform", "Platform operators"],
          ["AI configuration", "Platform", "Platform operators"],
          ["Roles and permissions", "Company", "Company administrators"],
          ["Data exports", "Company reporting", "Authorised company users"],
        ],
      },
      {
        type: "checklist",
        heading: "Points to confirm in your review",
        items: [
          "Which platform-level services touch our tenant?",
          "How is our data kept separate from other tenants while those services run?",
          "Which of our own staff may produce exports?",
        ],
      },
      {
        type: "steps",
        heading: "Walking an integration request through the two levels",
        steps: [
          { title: "Place it", body: "Decide whether the need is platform-level, like email, or company-level, like an export from reporting." },
          { title: "Find the owner", body: "For platform-level needs the owner is the platform operator. For company-level needs it is your administrators." },
          { title: "Check the data involved", body: "List which of your information is touched, and confirm your own policies allow it." },
          { title: "Raise it with us", body: "Contact us to discuss anything that does not clearly fit either level." },
        ],
      },
      {
        type: "callout",
        heading: "Do not assume a connector exists",
        body: "Servexa is the only integration named for Zorfly. When a review document lists other systems, treat each as a question to put to us rather than something that can be taken for granted.",
      },
      {
        type: "text",
        heading: "A note for security reviewers",
        paragraphs: [
          "Reviewers sometimes want one diagram showing every service that touches a tenant. Until you have written confirmation, avoid drawing connections that have not been stated. Mark each box as stated, asked or assumed, and update the picture as answers arrive. An honest diagram with open questions is more useful than a tidy one that guesses.",
        ],
      },
      {
        type: "cards",
        heading: "Questions each level should be able to answer",
        items: [
          { title: "Company administrators", body: "Who holds which role, who may export data and which staff can see results." },
          { title: "Platform operators", body: "What is connected at platform level, who owns each area and how changes are announced." },
          { title: "Your reviewers", body: "Which statements are published, which questions are open and where the written answers are kept." },
        ],
      },
      {
        type: "text",
        heading: "Why the distinction pays off in practice",
        paragraphs: [
          "Teams that understand the two levels route requests correctly the first time. A manager who wants a scheduled report talks to company administrators. An administrator who suspects a platform-wide reminder problem raises it with us. A reviewer who needs written assurance about tenant separation asks for it directly and files the reply.",
          "Without that clarity, requests bounce between people, each assuming another owns the answer. A simple one-page note describing who handles what can prevent much of that delay.",
        ],
      },
    ],
    faqs: [
      { q: "Does an integration break tenant isolation?", a: "Zorfly states complete database-level isolation for every company. For details on a specific integration, contact us to discuss." },
      { q: "Who controls export access in my company?", a: "Your administrators, through roles and permissions." },
    ],
    related: ["integration-management", "servexa-support-integration", "data-exports-as-a-connectivity-path", "planning-an-integration"],
  },
  {
    slug: "planning-an-integration",
    title: "Planning an integration",
    h1: "How to plan an integration with Zorfly",
    seoTitle: "Planning an Integration | Practical Guidance",
    description:
      "General guidance for planning a connection between Zorfly and other systems: define the goal, name an owner, consider exports first and test before you depend on it.",
    eyebrow: "Guidance",
    lead: "Before asking for a connection, work out what you want it to achieve. These general steps help you decide and prepare.",
    audience: "IT leads and project owners",
    intent: "Prepare a sensible integration plan",
    source: "general-guidance",
    layout: "workflow",
    blocks: [
      {
        type: "callout",
        heading: "General guidance only",
        body: "This page does not describe connectors that exist. Servexa is the only named integration. Use these steps to shape a conversation, and contact us to discuss what is possible.",
      },
      {
        type: "steps",
        heading: "A planning sequence",
        steps: [
          { title: "State the outcome", body: "Describe the result in plain words, such as results reaching another team on a schedule, rather than naming a technology." },
          { title: "Identify the data", body: "List which information is involved: people, results, certificates or reports. Be specific so you can judge sensitivity." },
          { title: "Check lighter options", body: "Consider whether a scheduled report email or a data export already meets the need before seeking anything more." },
          { title: "Name an owner", body: "Someone must be responsible for the connection on your side, including its upkeep and any queries." },
          { title: "Agree success criteria", body: "Decide how you will know it works, and who will check." },
          { title: "Pilot first", body: "Try it with a small group before relying on it for a whole assessment cycle." },
        ],
      },
      {
        type: "text",
        heading: "Think about data protection early",
        paragraphs: [
          "Assessment results are personal information about employees and candidates. Any plan that moves them elsewhere should be reviewed against your organisation's policies before it begins, not after. Involve whoever handles privacy and security in your company at the planning stage.",
          "Also consider what happens when people leave, and whether copies of data in other systems will be removed too. Planning for the end of a connection is as important as planning its start.",
        ],
      },
      {
        type: "checklist",
        heading: "Ready to talk to us?",
        items: [
          "A one-sentence goal.",
          "A list of data involved.",
          "A named owner.",
          "A privacy review under way.",
        ],
      },
      {
        type: "table",
        heading: "A one-page integration brief",
        intro: "Illustrative template to fill in before you contact us.",
        columns: ["Heading", "What to write"],
        rows: [
          ["Goal", "One sentence describing the result you want"],
          ["Data", "Which information moves and how sensitive it is"],
          ["People", "Who owns the connection and who approves it"],
          ["Alternatives considered", "Whether an export or report email could do the job"],
          ["Success", "How you will judge that it works"],
        ],
      },
      {
        type: "cards",
        heading: "Common planning mistakes",
        items: [
          { title: "Starting with a technology", body: "Naming a tool before describing the outcome often hides that a simpler route exists." },
          { title: "No owner", body: "A connection nobody owns quietly degrades until someone notices a gap." },
          { title: "Skipping the pilot", body: "Discovering a problem during a live assessment cycle is far more costly than during a trial." },
        ],
      },
      {
        type: "text",
        heading: "Planning for the end of a connection",
        paragraphs: [
          "Every connection should have an exit plan. Decide in advance how you would stop using it, where copies of data would need to be removed, and who would tell the affected people. Thinking about this at the start costs little, whereas unpicking an undocumented arrangement later can be slow and uncertain.",
        ],
      },
      {
        type: "text",
        heading: "Involving the right colleagues",
        paragraphs: [
          "Integration work is rarely only technical. The people who care about the outcome, such as HR or learning leads, should help define the goal. The people who guard personal data, such as privacy or security colleagues, should review the data involved. The person who will maintain the connection should be present from the start.",
          "A short meeting with all three groups, ahead of any request to us, usually saves several rounds of clarification later.",
        ],
      },
    ],
    faqs: [
      { q: "How do I request a connection?", a: "Contact us to discuss your goal and the data involved." },
      { q: "Is an export enough?", a: "Often it can be for reporting needs. See the data exports page." },
    ],
    related: ["integration-roadmap-questions", "data-exports-as-a-connectivity-path", "integrations-and-tenants", "overview"],
    cta: { label: "Start a conversation", href: "/company/contact" },
  },
  {
    slug: "integration-roadmap-questions",
    title: "Integration roadmap questions",
    h1: "Integration roadmap: what to ask, and what not to assume",
    seoTitle: "Integration Roadmap Questions to Ask a Vendor",
    description:
      "A list of questions to ask about future integrations, with advice on separating existing capability from plans. No roadmap promises are made on this page.",
    eyebrow: "Questions",
    lead: "If you need a connection that is not described in this section, these are the questions that turn a vague hope into a clear answer.",
    audience: "Buyers and IT evaluators",
    intent: "Know what to ask about integration plans",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "callout",
        heading: "No promises here",
        body: "This page makes no commitment about future integrations. Today, Servexa is the only integration named for Zorfly. Treat anything else as a matter to confirm with us in writing.",
      },
      {
        type: "text",
        heading: "Separate what exists from what is hoped for",
        paragraphs: [
          "When evaluating any platform, the most useful habit is distinguishing between what is available now, what is under discussion and what is merely assumed. Written answers help you do that, and so does recording the date and the person who gave them.",
          "If a connection matters to your decision, make it a condition of your evaluation rather than an afterthought. That way, disappointments surface before commitment rather than after.",
        ],
      },
      {
        type: "checklist",
        heading: "Questions worth asking",
        items: [
          "Is the connection available today, or is it being considered?",
          "If it is being considered, what is the basis for that, and who can confirm it?",
          "What would the connection need from our side?",
          "Is there an interim route, such as a data export?",
          "Who maintains the connection once it exists?",
          "How would a change be communicated to us?",
          "Can the answer be provided in writing?",
        ],
      },
      {
        type: "cards",
        heading: "Alternatives while you wait",
        items: [
          { title: "Data exports", body: "Move reporting information to other tools on your own schedule." },
          { title: "Scheduled report emails", body: "Deliver reports to the people who need them automatically." },
          { title: "Process workarounds", body: "A simple manual handover can be enough for a small team." },
        ],
      },
      {
        type: "steps",
        heading: "Keeping a decision record",
        steps: [
          { title: "Write the requirement", body: "State what the connection must do, in plain words, and why it matters to your decision." },
          { title: "Log each answer", body: "Note the date, the person who answered and exactly what they said." },
          { title: "Classify it", body: "Mark each item as available now, under discussion or assumed, so nothing blurs together." },
          { title: "Decide on a fallback", body: "Choose the interim route you will use if the connection is not available when you need it." },
        ],
      },
      {
        type: "text",
        heading: "Weighing a missing connection",
        paragraphs: [
          "Not every missing connection is a reason to walk away. Ask how often the work would be done, how many people it affects and what the manual route costs in time. For a small team that reviews results once per assessment cycle, a handover from an export may be perfectly sensible.",
          "If the connection is central, for example because a whole process depends on it, then say so clearly at the start. Being specific about importance helps everyone give honest answers and prevents unwelcome surprises later.",
        ],
      },
      {
        type: "text",
        heading: "Handling optimistic answers",
        paragraphs: [
          "A hopeful reply such as it should be possible is not the same as confirmation. When you receive one, ask what would make it certain, who can confirm that, and by when. Record the reply as under discussion, and avoid making commitments to your own colleagues that depend on it.",
        ],
      },
    ],
    faqs: [
      { q: "Is there a published integration roadmap?", a: "None is published here. Contact us to discuss your needs." },
      { q: "Can you promise a specific integration?", a: "No promises are made on this page. Anything else must be confirmed with us directly." },
    ],
    related: ["planning-an-integration", "data-exports-as-a-connectivity-path", "integrations-faqs", "overview"],
    cta: { label: "Ask us directly", href: "/company/contact" },
  },
  {
    slug: "data-exports-as-a-connectivity-path",
    title: "Data exports as a connectivity path",
    h1: "Data exports as a way to connect Zorfly with other tools",
    seoTitle: "Data Exports as a Connectivity Path",
    description:
      "Zorfly reporting includes data exports. See how exports can feed other tools and teams, plus good practice for handling exported assessment data.",
    eyebrow: "Exports",
    lead: "When a direct connection is not available, a data export can still carry information to other tools and teams. Zorfly's reporting includes data exports for this purpose.",
    audience: "Analysts, HR and IT teams",
    intent: "Use exports to share Zorfly data elsewhere",
    source: "verified",
    layout: "usecase",
    blocks: [
      {
        type: "text",
        heading: "Exports in the reporting toolkit",
        paragraphs: [
          "Zorfly reporting includes dashboards, analytics, scheduled report emails, data exports and certificates. Data exports let authorised people take assessment information out of the platform for use elsewhere, such as in an analysis your team already runs.",
          "We do not describe file formats, size limits or scheduling options for exports, since those are not part of the stated facts. Contact us to discuss anything specific you need.",
        ],
      },
      {
        type: "cards",
        heading: "Illustrative ways teams use exports",
        intro: "These are illustrative examples, not statements of fixed features.",
        items: [
          { title: "Combined analysis", body: "An analyst might bring results alongside other workforce information for a wider view." },
          { title: "Management packs", body: "A team might prepare a periodic summary for leadership using exported figures." },
          { title: "Record keeping", body: "An HR team might retain a copy of outcomes for its own records, within its policies." },
        ],
      },
      {
        type: "steps",
        heading: "Handling exported data responsibly",
        steps: [
          { title: "Limit who can export", body: "Use roles and permissions so only people with a need can take data out." },
          { title: "Store it properly", body: "Keep exports in a location with appropriate access rules, not on shared drives or personal devices." },
          { title: "Remove what you no longer need", body: "Delete outdated copies in line with your retention policy." },
        ],
      },
      {
        type: "callout",
        heading: "Exports leave the isolated workspace",
        body: "Once data is exported, the isolation described for your workspace no longer protects that copy. Its protection becomes your responsibility.",
      },
      {
        type: "checklist",
        heading: "Before you export",
        intro: "General advice for anyone about to take data out of the platform.",
        items: [
          "State the purpose, so you export only what the purpose needs.",
          "Check that your policies allow the data to be held in the destination tool.",
          "Choose a storage location with controlled access.",
          "Decide how long the copy will be kept and who will delete it.",
          "Tell people whose results are included how they will be used.",
        ],
      },
      {
        type: "table",
        heading: "Choosing between exports and report emails",
        columns: ["Need", "Likely route"],
        rows: [
          ["Combine results with other data for analysis", "Data export"],
          ["Keep a regular audience informed", "Scheduled report email"],
          ["Check progress on screen", "Dashboards and analytics"],
          ["Prove completion to a person", "Certificates"],
        ],
      },
      {
        type: "text",
        heading: "Keeping exported results meaningful",
        paragraphs: [
          "Results taken out of context can mislead. When you share exported figures, include a note on what the assessment measured, which group took it and when. Mistake finding results describe how carefully people spotted errors in a given exercise, so a clear description prevents readers from drawing conclusions the data cannot support.",
        ],
      },
      {
        type: "text",
        heading: "Who should be allowed to export",
        paragraphs: [
          "Exports are powerful because they let information leave the platform. As advice, keep the group of people who can export small and tie the permission to a clear job need, such as analysis or reporting. Review that group on your access review routine, and remove the permission from anyone whose work no longer requires it.",
          "Consider keeping a simple log of what was exported, when and for which purpose. Even an informal note makes it far easier to answer a later question about where a copy of the data went.",
        ],
      },
    ],
    faqs: [
      { q: "Does Zorfly offer data exports?", a: "Yes. Data exports are part of Zorfly reporting." },
      { q: "Can exports replace an integration?", a: "For many reporting needs they can. For anything else, contact us to discuss." },
    ],
    related: ["planning-an-integration", "integration-roadmap-questions", "integrations-and-tenants", "integrations-faqs"],
    cta: { label: "Explore reporting", href: "/reporting" },
  },
  {
    slug: "integrations-faqs",
    title: "Integrations FAQs",
    h1: "Integrations questions, answered",
    seoTitle: "Integrations FAQs | Servexa, Email, AI, Exports",
    description:
      "Quick answers about Zorfly integrations: who manages them, what Servexa is, how email and AI are configured and where data exports fit in.",
    eyebrow: "FAQs",
    lead: "Short answers to the questions people ask most about connecting Zorfly, kept to what is actually stated.",
    audience: "Anyone evaluating connectivity",
    intent: "Get quick answers about integrations",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "text",
        heading: "The short version",
        paragraphs: [
          "Platform operators manage integrations in the Master Panel, together with tenants, plans, billing, email, AI and audit logs. Servexa is the named support integration. Data exports sit in reporting. We do not list other integrations, because none are stated.",
        ],
      },
      {
        type: "table",
        heading: "Where to find each topic",
        columns: ["Topic", "Page"],
        rows: [
          ["Where integrations are managed", "Integration management"],
          ["The named support integration", "Servexa support integration"],
          ["Email setup area", "Email configuration"],
          ["AI setup area", "AI configuration"],
          ["Moving data elsewhere", "Data exports as a connectivity path"],
        ],
      },
      {
        type: "checklist",
        heading: "Before you ask us for a connection",
        items: [
          "Write down your goal in one sentence.",
          "List the data involved.",
          "Name an owner on your side.",
        ],
      },
      {
        type: "cards",
        heading: "Quick guidance by situation",
        items: [
          { title: "You need results elsewhere", body: "Look at data exports and scheduled report emails first, then talk to us about anything further." },
          { title: "You need support routed", body: "Servexa is the named support integration, managed by platform operators." },
          { title: "Reminders are not arriving", body: "Email is configured at platform level, so contact us to discuss it." },
          { title: "You have AI questions", body: "AI configuration is a platform-level area. Send us your specific questions." },
        ],
      },
      {
        type: "callout",
        heading: "Ask before you assume",
        body: "These pages deliberately avoid listing connectors that are not stated. If a system matters to your decision, ask us in writing and keep the reply with your evaluation notes.",
      },
      {
        type: "text",
        heading: "How to use this section well",
        paragraphs: [
          "Read the overview first, then the page for the area you care about. If your question involves moving information, read the data exports page and the planning guidance together. If it involves a system not named here, use the roadmap questions page to frame what to ask.",
          "Whatever you decide, keep the answers you receive. A short file of questions, replies and dates is the most dependable record of what has been confirmed for your organisation.",
        ],
      },
      {
        type: "steps",
        heading: "If your question is not answered here",
        steps: [
          { title: "Write it down", body: "Put the question in one clear sentence, including the system or area involved." },
          { title: "Add context", body: "Say why it matters to your decision and what you would do if the answer were no." },
          { title: "Send it to us", body: "Contact us to discuss, and ask for the reply in writing." },
          { title: "File the answer", body: "Keep the reply with your evaluation records." },
        ],
      },
      {
        type: "text",
        heading: "Why the answers stay short",
        paragraphs: [
          "Integration pages are easy to inflate with promises, so these answers stay at the level of what is stated. When a topic needs more detail, we would rather say so plainly and invite a conversation than fill the gap with speculation. For a buyer, that candour is itself useful information about how the rest of the material should be read.",
        ],
      },
    ],
    faqs: [
      { q: "Does Zorfly integrate with my HR system?", a: "No such integration is stated. Contact us to discuss your needs." },
      { q: "What is Servexa?", a: "It is the support integration managed in the Master Panel." },
      { q: "Who sets up email and AI?", a: "Platform operators, through the Master Panel." },
      { q: "How can I move results into another tool?", a: "Data exports are part of reporting and can carry information elsewhere." },
    ],
    related: ["overview", "servexa-support-integration", "data-exports-as-a-connectivity-path", "planning-an-integration"],
    cta: { label: "Contact us", href: "/company/contact" },
  },
];
