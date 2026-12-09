import type { CategoryKey, PageContent } from "@/content/types";

const NOTICE =
  "No offer is currently published on this page. Zorfly does not publish prices, plans or discounts on this website. If a dated offer is ever announced, it will be stated on its own page with its scope, duration and terms. Until then, anything commercial is agreed directly with Zorfly.";

const deals: PageContent[] = [
  {
    slug: "overview",
    title: "Deals and campaigns",
    h1: "Deals and campaigns at Zorfly",
    seoTitle: "Deals and Campaigns: How Zorfly Offers Work",
    description:
      "How Zorfly campaign pages work, how to read any offer, how to enquire, and which seasonal, business-growth, limited-time and exclusive themes the hub covers.",
    eyebrow: "Deals",
    lead: "This hub is a framework for seasonal and promotional campaign pages. It explains how to read an offer and how to ask us about one, and it states plainly that no offer is live unless a page says so.",
    audience: "Buyers, procurement teams and administrators who want to know how Zorfly handles promotions",
    intent: "Understand how Zorfly campaign pages work and how to enquire about a commercial offer",
    source: "general-guidance",
    layout: "reference",
    blocks: [
      {
        type: "text",
        heading: "What this section is for",
        paragraphs: [
          "Zorfly is a multi-tenant platform for assessing, training and recruiting talent, with a particular focus on mistake finding assessments. Plans are managed by platform operators and we do not publish prices, so the pages in this section cannot be price lists. They are campaign pages: each one takes a moment in the commercial calendar, such as Black Friday, the new year or the summer hiring season, and explains what that moment means for people who plan assessment and training programmes.",
          "Treat the hub as a framework. It describes the way a campaign would be presented if and when one is announced. It does not itself advertise anything.",
        ],
      },
      {
        type: "callout",
        heading: "No offer is live unless a page says so",
        body: NOTICE,
      },
      {
        type: "table",
        heading: "Campaign themes by type",
        intro: "The campaign pages fall into four themes. A page can belong to more than one.",
        columns: ["Theme", "What it means", "Campaign pages"],
        rows: [
          ["Seasonal", "Tied to a time of year or a holiday.", "Christmas, Easter, Valentine's Day, Summer sale"],
          ["Business-growth", "Tied to planning cycles, budgets and hiring.", "New Year, Year-end clearance, Summer sale"],
          ["Limited-time", "Tied to a shopping event that may be announced for a stated period.", "Black Friday, Cyber Monday, 11.11 Singles' Day, Boxing Day"],
          ["Exclusive", "Arranged directly with Zorfly for a particular organisation.", "Any enquiry made through sales or a demo request"],
        ],
      },
      {
        type: "checklist",
        heading: "How to read any offer",
        intro: "Whatever the source, a trustworthy offer states these things in writing.",
        items: [
          "What is included, described in terms of the platform areas you would actually use.",
          "Who is eligible, for example new or existing companies.",
          "How long the offer runs, with a clear start and end.",
          "What happens afterwards, including renewal terms.",
          "Who to contact to confirm the details before you commit.",
        ],
      },
      {
        type: "steps",
        heading: "How to enquire",
        steps: [
          { title: "Describe your goal", body: "Tell us what you want to assess, and whether learning, certification or recruitment will be involved." },
          { title: "Ask about current terms", body: "Ask whether any dated offer applies to your situation. If none does, we will say so." },
          { title: "Get it in writing", body: "Review a written proposal with your finance and procurement colleagues before deciding." },
        ],
      },
      {
        type: "text",
        heading: "The campaigns in this section",
        paragraphs: [
          "The full list is: Black Friday, Cyber Monday, 11.11 Singles' Day, Christmas, New Year, Boxing Day, Year-end clearance, Easter, Valentine's Day and Summer sale, together with further campaign pages that complete the set. Each is written to be useful on its own, whether or not any offer exists.",
        ],
      },
      {
        type: "cards",
        heading: "How to use each campaign page",
        intro: "Read a campaign page as a planning aid first and a commercial notice second.",
        items: [
          { title: "Start with the planning section", body: "Each page ties its season to a real planning task, such as reviewing capability gaps, setting a training calendar or preparing for a seasonal intake. That advice is useful whether or not an offer ever exists." },
          { title: "Look for the status callout", body: "Every page says whether an offer is published. If it says none is, take that at face value. A dated offer, if one is announced, will state its own start, end and terms." },
          { title: "Use the checklists", body: "The checklists describe what any offer should say in writing. They apply equally to offers from other suppliers, so you can reuse them when comparing options." },
          { title: "Follow the enquiry route", body: "Each page ends with a way to contact sales or request a demo. Describe what you want to assess, and we will explain what applies to you." },
        ],
      },
      {
        type: "text",
        heading: "Why we do not publish prices or discounts",
        paragraphs: [
          "Plans in Zorfly are managed by platform operators through the Master Panel, alongside tenants and billing. A company's arrangement is agreed with Zorfly and applied to its own isolated workspace. A public percentage or price would therefore describe nobody's actual situation, and it could mislead a buyer who then reads it as a quote.",
          "For the same reason, nothing in this section should be read as a commitment. A campaign page may discuss a season, a planning method or a buying checklist, but a commercial term only exists when it is written in a proposal you have received from us. If a page and a proposal ever differ, the proposal is the document to rely on, and you should ask us to clarify the difference.",
          "We would also rather be plain about the absence of offers than imply them. You will not find countdown timers, scarcity claims or invented deadlines in this section, and you should treat any that appear elsewhere with caution.",
        ],
      },
    ],
    faqs: [
      { q: "Why do some campaign pages cover several seasons or themes?", a: "Because a single moment can be seasonal, a planning moment and a time-limited event at once. The theme table shows where each page sits." },
      { q: "Is there a deal running right now?", a: "Only if a campaign page states a dated offer. At present no offer is published, so please contact us to discuss your situation." },
      { q: "Do campaign pages show prices?", a: "No. Zorfly does not publish prices or discounts on this website." },
      { q: "How do I ask about an offer?", a: "Contact our sales team or request a demo, and tell us what you want to assess." },
    ],
    related: ["black-friday", "year-end-clearance", "new-year", "summer-sale"],
    cta: { label: "Talk to sales", href: "/contact/sales" },
  },
  {
    slug: "black-friday",
    title: "Black Friday",
    h1: "Black Friday and software buying: a calmer approach",
    seoTitle: "Black Friday Software Offers: A Buyer's Guide",
    description:
      "Thinking about Black Friday software offers for assessment and training? Use this buyer's checklist to judge any promotion fairly, plus how to ask Zorfly.",
    eyebrow: "Black Friday",
    lead: "Black Friday is noisy, and software is easy to buy in a hurry and regret later. This page is a buyer's guide first and a campaign page second.",
    audience: "Team leads and procurement staff weighing a software promotion for assessment or training",
    intent: "Evaluate Black Friday software offers, including subscriptions and packages, without rushing",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "callout",
        heading: "Current status",
        body: NOTICE,
      },
      {
        type: "text",
        heading: "Why promotions deserve slower decisions",
        paragraphs: [
          "Discounted subscriptions and software packages are attractive because the saving is visible and immediate. The costs that matter are usually less visible: how many people will really use the tool, what the renewal looks like, and whether the scope in the offer matches the problem you have.",
          "A promotion is only a good one if you would have wanted the product at a fair, agreed price anyway. If the main reason to act is the date, pause and write down what you are trying to achieve first.",
        ],
      },
      {
        type: "checklist",
        heading: "A buyer's checklist for any campaign pricing",
        items: [
          "Can you describe, in one sentence, the skill gap you want to measure?",
          "Is the offer's scope stated: which areas of the platform, and for how many people?",
          "Does the discount apply once, or does it carry into renewal?",
          "Is the end date stated, and is there time for legal and finance to review?",
          "Can you get every term in writing before you commit?",
          "Have you compared it with the standard terms rather than with an inflated list price?",
        ],
      },
      {
        type: "cards",
        heading: "Questions specific to assessment software",
        items: [
          { title: "Fit with mistake finding", body: "Check that the product genuinely supports documents, images or video fault-finding if that is your need." },
          { title: "Proctoring and integrity", body: "Decide whether tests need webcam proctoring and anti-cheating controls, and ask how they are covered." },
          { title: "Reporting you will use", body: "Ask who will read the results and in what form, so the data leads to targeted learning." },
          { title: "Isolation and access", body: "Confirm how workspaces, roles and permissions are arranged for your organisation." },
        ],
      },
      {
        type: "text",
        heading: "How Zorfly approaches a Black Friday campaign",
        paragraphs: [
          "If Zorfly announces anything for Black Friday, it will be on a dated page that states scope, duration, eligibility and what follows. We would rather you took a week to decide than signed on the day. In the meantime you can ask us about your situation at any point in the year.",
        ],
      },
      {
        type: "text",
        heading: "Reading the fine print without losing the day",
        paragraphs: [
          "Set aside thirty quiet minutes and read the full terms of any offer, not the summary. Look for conditions that appear only in the small print: minimum numbers of users, restrictions on who may take up the offer, and limits on how the discount applies in later periods. If the terms are not available in writing, treat that as an answer in itself.",
          "It also helps to separate two decisions that promotions try to merge: whether you want the product, and whether this particular price and date suit you. The first decision should be made on the product's merits, ideally after seeing the platform in a demonstration and checking it against your own assessment needs. The second can then be settled calmly, with finance involved.",
          "Finally, agree who is accountable after the purchase. Software bought on a busy shopping day often lacks an owner. Name an administrator, decide how results will be reviewed, and put the first review in the calendar, so the purchase leads to action rather than an unused login.",
        ],
      },
      {
        type: "steps",
        heading: "A two-week evaluation plan for any software promotion",
        intro: "Illustrative advice that works whenever an offer appears, not only in November.",
        steps: [
          { title: "Day one: write the problem down", body: "Describe the skill gap in plain words, for example staff missing formatting or attention-to-detail errors in documents that go to clients. If you cannot describe it, you are not ready to buy." },
          { title: "Days two to three: list requirements", body: "Separate must-haves from nice-to-haves. Must-haves might include automated scoring, a question bank you can extend, proctoring where integrity matters, and reports that identify who needs which learning." },
          { title: "Days four to seven: see the product", body: "Request a demonstration and bring a realistic scenario, not a generic one. Ask the supplier to show how a result leads to targeted learning." },
          { title: "Days eight to ten: involve other teams", body: "Give IT, legal and finance the written terms. Ask them for their questions, not just their approval." },
          { title: "Days eleven to fourteen: decide", body: "Compare the offer with the standard terms, confirm the renewal basis and name the person who will administer the platform. If anything is missing, wait." },
        ],
      },
      {
        type: "table",
        heading: "Signs of a sound offer and signs to pause",
        columns: ["Sound sign", "Reason to pause"],
        rows: [
          ["Scope listed in plain language", "Scope described only as a package name"],
          ["Start and end stated with a time zone", "Countdown with no written dates"],
          ["Renewal basis explained", "Silence about what follows"],
          ["Terms available in writing", "Terms available only by phone or chat"],
        ],
      },
    ],
    faqs: [
      { q: "What is the biggest mistake buyers make on promotion days?", a: "Buying because of the date rather than the need. A written problem statement and a named owner protect against that." },
      { q: "Can I see the platform before deciding?", a: "Yes. Request a demonstration and describe your scenario so that it is relevant." },
      { q: "Does Zorfly run a Black Friday sale?", a: "No offer is published at present. Any future offer would be stated on a dated page." },
      { q: "Can I get a quote outside Black Friday?", a: "Yes. Contact sales at any time to discuss scope and commercial terms." },
    ],
    related: ["cyber-monday", "boxing-day", "overview"],
    cta: { label: "Ask sales about terms", href: "/contact/sales" },
  },
  {
    slug: "cyber-monday",
    title: "Cyber Monday",
    h1: "Cyber Monday: digital products, SaaS and bundles",
    seoTitle: "Cyber Monday SaaS Offers and Bundles: What to Check",
    description:
      "Cyber Monday leans heavily on SaaS packages and digital bundles. Learn what to verify before buying assessment software and how to ask Zorfly about terms.",
    eyebrow: "Cyber Monday",
    lead: "Cyber Monday is the day of digital products, SaaS packages and bundles. Here is how to look past the banner and ask the questions that matter.",
    audience: "Administrators and buyers comparing SaaS and bundled digital products",
    intent: "Understand Cyber Monday SaaS and bundle offers and what to verify for assessment software",
    source: "general-guidance",
    layout: "usecase",
    blocks: [
      {
        type: "text",
        heading: "What makes a SaaS offer different",
        paragraphs: [
          "Unlike a one-off purchase, a software subscription keeps going. The promotion is a moment; the relationship lasts. That is why the terms around a Cyber Monday offer, particularly those covering renewal, change of scope and cancellation, deserve more attention than the headline.",
          "Bundles add another layer. A bundle can be excellent value if you would use every part. It is poor value if you would use one part and pay for several.",
        ],
      },
      {
        type: "table",
        heading: "Bundle questions and why they matter",
        columns: ["Question", "Why it matters"],
        rows: [
          ["Which parts do we need?", "Avoids paying for capabilities that will sit unused."],
          ["Can the bundle be adjusted later?", "Needs change, and the scope should be able to follow."],
          ["Who owns the data in each part?", "Matters for exports and for leaving cleanly."],
          ["What is the renewal basis?", "A first-period promotion may not carry forward."],
        ],
      },
      {
        type: "callout",
        heading: "Honest status",
        body: NOTICE,
      },
      {
        type: "steps",
        heading: "Evaluating a digital offer in an afternoon",
        steps: [
          { title: "Write the requirement", body: "State the one or two outcomes you need, such as spotting spelling, formatting and attention-to-detail errors in staff output." },
          { title: "Map the offer to it", body: "Mark which parts of the bundle serve those outcomes and which do not." },
          { title: "Ask about the edges", body: "Ask about renewal, scope changes, data export and support, and note the answers." },
          { title: "Decide after review", body: "If finance or legal have not seen the terms, the offer is not ready to accept." },
        ],
      },
      {
        type: "text",
        heading: "Where Zorfly fits",
        paragraphs: [
          "Zorfly covers assessment, learning, recruitment and reporting on one platform with isolated company workspaces. Because plans are managed by platform operators, the useful Cyber Monday question is simply which areas you plan to use. Tell us, and we will explain the commercial position, including whether any dated offer applies.",
        ],
      },
      {
        type: "text",
        heading: "A practical test for any bundle",
        paragraphs: [
          "Try this test before accepting a bundle. List every component it contains, then write next to each one the name of the person who would use it in the next three months. Any line left blank is a part you are paying for without need. If most lines are blank, the bundle is the wrong shape, however attractive the headline.",
          "For assessment programmes the relevant components are usually few: building tests, assigning them, scoring, reviewing results and following up with learning. Proctoring matters where integrity is important, and reporting matters where someone must act on the findings. Recruitment features matter only if you hire in volume. Be honest about which of these you really need.",
          "If a bundle is genuinely suitable, ask for the offer in writing, with the scope itemised. That document is useful long after the day itself, because it records what was promised if memories differ at renewal time. Zorfly is happy to explain any commercial position in writing on request.",
        ],
      },
      {
        type: "checklist",
        heading: "Questions about a SaaS subscription to ask in writing",
        intro: "Send these to any supplier, including Zorfly, before accepting terms.",
        items: [
          "How is the subscription period defined, and when does it renew?",
          "If the offer changes the cost of the first period, is the later period stated as well?",
          "Can scope be increased or reduced during the period, and how?",
          "What happens to our data and results if we leave?",
          "Can results be exported, and in what form?",
          "Who in the supplier's team do we contact for support, and how?",
          "Are user roles and permissions configurable, so that only the right people see results?",
          "Is our workspace isolated from other organisations, and how is that described?",
          "What does the supplier need from us to set up, and how long does it normally take?",
        ],
      },
      {
        type: "cards",
        heading: "Digital offers: three habits that save time later",
        items: [
          { title: "Keep a decision record", body: "Write down why you chose a product and what you expected it to achieve. It makes renewal reviews far easier and fairer." },
          { title: "Name an administrator", body: "Software without an owner tends to be under-used. Choose who sets up assessments, assigns them and reads the reports." },
          { title: "Schedule the first review", body: "Set a date, soon after purchase, to ask whether the platform is being used as planned and whether the scope still fits." },
        ],
      },
    ],
    faqs: [
      { q: "Should small teams treat bundles differently?", a: "Small teams usually benefit from the narrowest scope that meets the need, and from a scope that can grow later." },
      { q: "Is there a Cyber Monday bundle?", a: "No bundle or package is currently published. Contact us to discuss what you need." },
      { q: "Does Zorfly publish SaaS package names?", a: "No. Plans are arranged with the platform operator, not listed on this site." },
      { q: "Can I trial before deciding?", a: "Please ask. We do not state trial terms on this page, and you can request a demo to see the platform." },
    ],
    related: ["black-friday", "year-end-clearance", "overview"],
    cta: { label: "Request a demo", href: "/company/request-demo" },
  },
  {
    slug: "11-11-singles-day",
    title: "11.11 Singles' Day",
    h1: "11.11 Singles' Day promotions explained",
    seoTitle: "11.11 Singles' Day Promotions and Software Buying",
    description:
      "Singles' Day on 11 November is a major shopping event. Here is how teams in different regions can handle 11.11 promotions for assessment tools without haste.",
    eyebrow: "11.11",
    lead: "11.11 Singles' Day is one of the world's largest online shopping events. For organisations that operate across regions, it is a prompt to review purchasing, not a reason to rush.",
    audience: "Multi-region teams and buyers who notice promotions around 11 November",
    intent: "Understand 11.11 Singles' Day promotions in the context of assessment and training software",
    source: "general-guidance",
    layout: "reference",
    blocks: [
      {
        type: "cards",
        heading: "Why 11.11 matters to international organisations",
        items: [
          { title: "Different calendars", body: "Teams in different countries plan around different retail moments. A single global team may see offers at unfamiliar times." },
          { title: "Local procurement rules", body: "Some regions need local approval or documentation before a purchase. Allow for that." },
          { title: "Time zones", body: "A date stated without a time zone is ambiguous. Any offer should name the start and end clearly." },
        ],
      },
      {
        type: "text",
        heading: "Planning purchases across offices",
        paragraphs: [
          "Organisations with several offices often assess the same skill, such as careful proofreading of customer-facing documents, in more than one place. A shared platform helps because assessments draw on a common question bank while each company keeps its own isolated workspace.",
          "If you are considering a purchase around 11 November, decide beforehand who holds the budget, who administers the workspace and who needs reports. Those decisions are far easier before a deadline than during one.",
        ],
      },
      {
        type: "callout",
        heading: "No offer is currently published on this page",
        body: "Zorfly is not advertising an 11.11 offer. We do not publish prices, discounts or codes. If an offer is announced it will carry its own dates and terms on this page.",
      },
      {
        type: "checklist",
        heading: "What an 11.11 offer should state",
        items: [
          "Start and end, with a time zone.",
          "Which regions or organisations are eligible.",
          "The currency and tax treatment, confirmed in writing.",
          "What is included and what is not.",
          "Renewal terms for the period after the promotion.",
        ],
      },
      {
        type: "text",
        heading: "Handling the day when your teams are spread out",
        paragraphs: [
          "A team that spans several time zones will meet 11.11 at different hours. If an offer ever carries a deadline, the only safe reading is the one stated in writing, with a named time zone. Do not rely on a countdown displayed on a page, and do not assume the end falls at midnight where you are.",
          "Language and documentation also matter. If staff in different countries will take the same assessment, check that the wording of questions suits all of them, and decide who will review results. Mistake finding exercises on spelling and grammar need particular care: a question that is right in one regional convention may be marked wrong in another, so settle the house style before assessing.",
          "Lastly, keep a single point of contact for the commercial side. When several offices all ask about the same promotion, answers diverge. One named person who asks us the questions, and records our replies, keeps the whole organisation consistent.",
        ],
      },
      {
        type: "text",
        heading: "Before you ask us",
        paragraphs: [
          "Gather three facts first: the number of people you expect to assess, the areas of the platform you want to use, and the date by which a decision is needed. With those, we can give a precise written answer instead of a general one, and you can compare it against any other option on equal terms. Please also say which regions are involved, as that may affect how a proposal is prepared.",
        ],
      },
      {
        type: "steps",
        heading: "A regional purchasing checklist, in order",
        steps: [
          { title: "Identify the decision maker per region", body: "Local managers may hold budgets while a central team owns the platform. Agree who has the final word before any enquiry is made." },
          { title: "Check local requirements", body: "Some organisations need local approval, particular documents or specific invoicing details. Ask early, since these steps take time." },
          { title: "Align assessment content", body: "Decide which language and style conventions the mistake finding exercises should follow, so results are comparable across offices." },
          { title: "Agree on reporting", body: "Decide who sees regional results and who sees the combined picture, and use role and permission settings to match." },
          { title: "Confirm terms centrally", body: "Have one person collect the written terms and circulate them, so every office relies on the same document." },
        ],
      },
      {
        type: "table",
        heading: "Planning questions for multi-region programmes",
        columns: ["Topic", "Question to settle"],
        rows: [
          ["Language", "Which spelling and style convention applies to each exercise?"],
          ["Scheduling", "Do local holidays affect assessment dates?"],
          ["Integrity", "Which tests need proctoring, and are candidates informed?"],
          ["Learning", "Which materials will support each gap, and who assigns them?"],
        ],
      },
    ],
    faqs: [
      { q: "Does the date 11 November carry any special terms with Zorfly?", a: "No. No offer is tied to the date, and any commercial terms are agreed in writing." },
      { q: "How should I ask about a regional arrangement?", a: "Contact sales, list the regions and describe who will administer the platform." },
      { q: "Is Zorfly running an 11.11 promotion?", a: "Not at present. Please contact sales if you would like to discuss commercial terms." },
      { q: "Can several offices share one workspace?", a: "Workspaces are per company. Contact us to discuss how to arrange access across your organisation." },
    ],
    related: ["black-friday", "cyber-monday", "boxing-day"],
    cta: { label: "Contact sales", href: "/contact/sales" },
  },
  {
    slug: "christmas",
    title: "Christmas",
    h1: "Christmas planning for assessment and training teams",
    seoTitle: "Christmas Seasonal Offers and Year-End Planning",
    description:
      "Christmas is a quiet planning window for many teams. See how to use it for budgets and training plans, and what any holiday offer from Zorfly should state.",
    eyebrow: "Christmas",
    lead: "The weeks before Christmas are often where budgets get settled and the next year's training takes shape. This page treats the holiday as a planning moment.",
    audience: "Managers closing out budgets and planning the next training cycle",
    intent: "Use the Christmas period for purchasing and planning, and understand holiday-themed offers",
    source: "general-guidance",
    layout: "workflow",
    blocks: [
      {
        type: "steps",
        heading: "A December planning sequence",
        intro: "Illustrative advice for using a quieter period well.",
        steps: [
          { title: "Close the loop on this year", body: "Review which assessments ran and what the results said about capability gaps." },
          { title: "Decide what carries over", body: "Choose which assessments and learning paths should continue into the new year." },
          { title: "Draft next year's needs", body: "List the groups who will need assessing, including new starters expected after the holidays." },
          { title: "Confirm budget ownership", body: "Know who signs off, and when, before staff are away." },
        ],
      },
      {
        type: "text",
        heading: "Holiday purchasing without the pressure",
        paragraphs: [
          "Budget deadlines and absent colleagues are the genuine risks of December. A purchase approved in a rush may lack input from legal or IT, who are often the first to be out of office. Starting the conversation early in the month avoids that.",
          "Seasonal greetings and festive themes are pleasant, but they do not change the substance of what you are buying. Judge any holiday offer on its scope and terms.",
        ],
      },
      {
        type: "callout",
        heading: "No offer is currently published on this page",
        body: "Zorfly has not announced a Christmas offer and does not publish prices or discounts. Dated offers, if any, will be stated here with their full terms.",
      },
      {
        type: "cards",
        heading: "What a Christmas campaign should spell out",
        items: [
          { title: "Scope", body: "The parts of the platform included, in plain terms." },
          { title: "Duration", body: "Exact start and end, allowing for the holiday closure." },
          { title: "Eligibility", body: "Who can take it up and who cannot." },
          { title: "After the offer", body: "Renewal basis, and what changes next." },
        ],
      },
      {
        type: "text",
        heading: "Keeping January in mind",
        paragraphs: [
          "The decisions you make in December shape the first weeks of the year. If new people join in January, their assessments and learning paths should be ready before they arrive, not drafted the week they start. Using quieter days to prepare questions, review materials and agree reviewers is time well spent.",
          "It is also worth thinking about who will be reachable. Administrators, approvers and anyone who must see the terms may be away for part of the period, so confirm availability before setting any decision date. A calm decision made on the first working day of January is better than a hurried one made on the last day of December.",
          "If you do wish to ask Zorfly about commercial terms before the holidays, describe the groups you expect to assess, the areas of the platform you want to use, and the date by which you need a written answer. We will tell you plainly what applies, including whether any offer exists at that time.",
        ],
      },
      {
        type: "text",
        heading: "A short list for the last working week",
        paragraphs: [
          "Confirm who holds the approval, check that the assessments planned for January are drafted, and make sure any enquiry sent to Zorfly names a realistic date for a reply. Keep a note of every commercial answer you receive, with its date, so that the January team inherits a clear record and not a collection of half-remembered conversations.",
        ],
      },
      {
        type: "table",
        heading: "A December planning calendar",
        intro: "An illustrative structure. Adapt the order to your own year.",
        columns: ["Period", "Focus", "Output"],
        rows: [
          ["Early December", "Review the year's assessment results", "A short list of recurring error types"],
          ["Mid December", "Match gaps to learning material", "A learning path outline per group"],
          ["Late December", "Confirm budget and approvals", "Written terms circulated to approvers"],
          ["First working week of January", "Prepare for new starters", "Assessments and materials ready to assign"],
        ],
      },
      {
        type: "text",
        heading: "Using results to set priorities",
        paragraphs: [
          "Results are most useful when they are turned into a short, ranked list. Look at the kinds of mistake that appeared most often: perhaps formatting inconsistencies in reports, spelling slips in customer messages, or details missed in images. Choose the two or three that carry the greatest risk to your work and plan around them.",
          "Zorfly highlights specific capability gaps so that learning can be targeted at the right people. In planning terms, that means you do not have to put everyone through the same training. Group people by the gaps their results show, and give each group material that is relevant to them.",
          "Resist the urge to plan more than the team can deliver. A modest programme that is carried through teaches more than an ambitious one that is abandoned. Agree dates, name owners and keep the number of priorities small.",
        ],
      },
    ],
    faqs: [
      { q: "Is December a good time to start assessments?", a: "Often the better time is January, when people are back. December suits preparation, review and approvals." },
      { q: "What should I send Zorfly to get a useful answer?", a: "The groups to be assessed, the platform areas you want to use and the date by which you need a written reply." },
      { q: "Does Zorfly have a Christmas deal?", a: "No offer is published at present. Contact us to discuss your needs." },
      { q: "Will support be available over the holidays?", a: "We do not state holiday hours here. Please ask when you get in touch." },
    ],
    related: ["boxing-day", "new-year", "year-end-clearance"],
    cta: { label: "Start a conversation", href: "/company/contact" },
  },
  {
    slug: "new-year",
    title: "New Year",
    h1: "New Year: set up your training and assessment calendar",
    seoTitle: "New Year Offers: Plan Your Assessment Calendar",
    description:
      "Start the year with a clear training and assessment calendar. Guidance for individuals and businesses, plus what any New Year offer from Zorfly should state.",
    eyebrow: "New Year",
    lead: "January is when many people commit to learning and when many businesses set their training plans. A calendar turns that intention into something you can run.",
    audience: "Individuals, team leads and L&D planners starting a new year",
    intent: "Plan a year of assessments and training and understand New Year offers for individuals and businesses",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "Why a calendar beats good intentions",
        paragraphs: [
          "Training plans fail most often because nobody owns the dates. A calendar assigns each assessment, reminder and review to a point in the year, so that capability gaps are found early enough to act on them.",
          "Zorfly supports scheduled assessments, automated reminders and reporting, which suits this approach. The planning itself, however, is yours to do, and it is worth doing before you open any software.",
        ],
      },
      {
        type: "steps",
        heading: "Building the calendar",
        steps: [
          { title: "Start with a baseline", body: "Run an initial mistake finding assessment to see where spelling, formatting and attention-to-detail gaps sit." },
          { title: "Map gaps to learning", body: "Match each gap to learning material and a path someone can follow." },
          { title: "Schedule re-checks", body: "Place follow-up assessments at sensible intervals so progress is visible." },
          { title: "Set review points", body: "Agree when results are read and by whom." },
        ],
      },
      {
        type: "table",
        heading: "Individuals and businesses compared",
        columns: ["Consideration", "Individual", "Business"],
        rows: [
          ["Main aim", "Build and show a personal skill.", "Raise quality across a team."],
          ["Planning owner", "The person themselves.", "A manager or training lead."],
          ["Evidence", "Results and certificates.", "Reports and individual progress."],
        ],
      },
      {
        type: "callout",
        heading: "No offer is currently published on this page",
        body: "There is no New Year offer at present, and Zorfly does not publish prices or discounts. Should a dated offer be announced, this page will state its scope, duration, eligibility and renewal terms.",
      },
      {
        type: "text",
        heading: "Keeping a plan alive past February",
        paragraphs: [
          "Many plans are made with enthusiasm in January and quietly forgotten by February. The remedy is to keep the commitments small and visible. One baseline assessment, one learning path per identified gap and one scheduled re-check are easier to sustain than an ambitious programme with a dozen strands.",
          "Reminders help, and so does ownership. Give each part of the calendar a named owner, and ask them to report briefly on what the results showed. Reports and individual progress tracking give those conversations something factual to rest on, instead of impressions.",
          "Individuals can apply the same idea in a lighter form: choose one habit, such as a final proofreading pass before sending anything, and measure whether it reduces the errors you find. Businesses can ask the same of teams. Whichever you are, treat the first quarter as a trial, adjust what does not work and keep what does.",
        ],
      },
      {
        type: "text",
        heading: "Questions to settle before January ends",
        paragraphs: [
          "Who reads the first set of results? Which gap will you tackle first? What counts as progress at the next checkpoint? When these three questions have named answers, the calendar has a purpose. When they do not, even a well-formatted schedule tends to drift. If you would like to talk through the structure, a demonstration is a good place to begin.",
        ],
      },
      {
        type: "cards",
        heading: "A quarter-by-quarter outline",
        intro: "An illustrative shape for the year, not a fixed Zorfly process.",
        items: [
          { title: "First quarter: baseline", body: "Run the initial assessment, read the results and choose priorities. Keep the first round simple, so that people become familiar with the format." },
          { title: "Second quarter: learn and practise", body: "Assign learning paths matched to the gaps found. Practice mode and graded learning tests give people a safe way to improve before they are re-assessed." },
          { title: "Third quarter: re-assess", body: "Run a follow-up and compare it with the baseline. Offer retakes consistently and review whether the learning material helped." },
          { title: "Fourth quarter: certify and review", body: "Recognise people who have reached the standard, review the year's reports and decide what to change for next year." },
        ],
      },
      {
        type: "checklist",
        heading: "Setting up for a business team",
        items: [
          "Agree which skill the programme targets and why it matters to the business.",
          "Decide who administers assessments and who reads the reports.",
          "Choose whether tests need proctoring and tell participants in advance.",
          "Check that roles and permissions limit results to the right people.",
          "Plan reminders so that nobody misses a scheduled assessment.",
          "Write down what a good result looks like before the first test is taken.",
        ],
      },
    ],
    faqs: [
      { q: "How big should a first programme be?", a: "Small enough to complete. One team, one baseline and one follow-up is a sound starting point." },
      { q: "Is there a New Year promotion?", a: "None is published at the moment. Ask sales about your situation." },
      { q: "Can individuals use Zorfly?", a: "Zorfly is built around company workspaces. Contact us to discuss your circumstances." },
      { q: "When should we run the first assessment?", a: "That depends on your plan. Many teams prefer to wait until the workplace is fully back." },
    ],
    related: ["christmas", "year-end-clearance", "summer-sale"],
    cta: { label: "Request a demo", href: "/company/request-demo" },
  },
  {
    slug: "boxing-day",
    title: "Boxing Day",
    h1: "Boxing Day campaigns and what to do with the quiet days",
    seoTitle: "Boxing Day Campaigns and Software Buying Notes",
    description:
      "Boxing Day brings sales and a quiet working window. Practical advice on using it, reading any software offer carefully, and contacting Zorfly about terms.",
    eyebrow: "Boxing Day",
    lead: "Boxing Day sits between celebration and the return to work. It is a day of sales and, for some teams, a rare uninterrupted moment to think.",
    audience: "Buyers and managers who browse offers during the post-Christmas period",
    intent: "Understand Boxing Day campaigns and use the quiet period sensibly",
    source: "general-guidance",
    layout: "usecase",
    blocks: [
      {
        type: "callout",
        heading: "No offer is currently published on this page",
        body: "Zorfly has not announced a Boxing Day campaign. We do not publish prices, discounts or codes here, and any future offer will be stated with its dates and terms.",
      },
      {
        type: "cards",
        heading: "Three ways teams use the quiet period",
        items: [
          { title: "The reflective reviewer", body: "Reads the year's assessment results at leisure and notes which error types recurred most." },
          { title: "The early planner", body: "Drafts onboarding material for January starters so it is ready when they arrive." },
          { title: "The cautious buyer", body: "Shortlists tools now, but waits for colleagues to return before any commitment." },
        ],
      },
      {
        type: "text",
        heading: "Sales and sensible limits",
        paragraphs: [
          "Retail sales train us to associate this date with bargains. For software the better habit is to keep a written list of what you need and compare any offer against it, not against the discount itself.",
          "Avoid committing on a day when the people who should review the terms are away. A short delay costs little. A badly scoped subscription can cost a great deal more.",
        ],
      },
      {
        type: "checklist",
        heading: "Before you accept a post-Christmas offer",
        items: [
          "Has the person who will administer the platform seen it?",
          "Is the scope written in terms of what you will actually use?",
          "Are duration and renewal conditions stated?",
          "Do you know who to contact if a question arises later?",
        ],
      },
      {
        type: "text",
        heading: "A note on honest urgency",
        paragraphs: [
          "Sales on this date often use language designed to make you feel late. Zorfly does not use countdowns, scarcity claims or invented deadlines, and you should be wary of anyone who does. A real offer has a stated period that can be checked, and it will still be there for you to read carefully.",
          "If you are using the day to think about next year, a useful exercise is to write down three mistakes that cost your organisation time or credibility in the past twelve months. They might be a mislabelled figure, a document sent with the wrong version, or an inconsistent format across a client pack. Ask whether an assessment could have caught the underlying habit earlier.",
          "That list is a better starting point for a conversation with Zorfly than any promotion. It gives us something concrete to discuss, and it gives you a way to judge whether any product, ours or another, is relevant to the problems you actually have.",
        ],
      },
      {
        type: "text",
        heading: "If you want to talk after the break",
        paragraphs: [
          "Send a short note describing what you want to assess and roughly how many people are involved. We will reply with what applies, which may include nothing more than standard terms. Either answer is useful, and neither will be dressed up as a time-limited bargain.",
        ],
      },
      {
        type: "steps",
        heading: "A quiet-day review in four sittings",
        intro: "Illustrative advice for anyone with a few uninterrupted hours.",
        steps: [
          { title: "Read the results", body: "Open the year's assessment reports and note the error types that appear again and again, without yet deciding what to do about them." },
          { title: "Sort by impact", body: "For each recurring error, ask who sees it. A slip in an internal note matters less than one in a client document." },
          { title: "Draft a response", body: "For the top items, outline a learning path or a re-assessment date. Keep the plan short enough to fit on one page." },
          { title: "Share it when people return", body: "Circulate the plan in the first week back, with owners and dates, and invite comments before it is final." },
        ],
      },
      {
        type: "table",
        heading: "Preparing to enquire about commercial terms",
        columns: ["Information", "Why we ask"],
        rows: [
          ["Who will be assessed", "Shapes the scope of any proposal."],
          ["Which areas you will use", "Assessment, learning, recruitment, reporting or a mix."],
          ["Integrity needs", "Whether proctoring is likely to be required."],
          ["Decision date", "Lets us reply in time, without inventing urgency."],
        ],
      },
    ],
    faqs: [
      { q: "Should I wait for post-Christmas prices before buying?", a: "Decide on need, not the date. Ask for written terms and compare them with the standard position." },
      { q: "Is a quiet period a good time for a demo?", a: "It can be, if the people who will use the platform are available to attend." },
      { q: "Does Zorfly run a Boxing Day sale?", a: "No offer is published currently. Contact us to discuss commercial terms." },
      { q: "Can I enquire during the holidays?", a: "You can send an enquiry at any time. We do not state response times on this page." },
    ],
    related: ["christmas", "year-end-clearance", "black-friday"],
    cta: { label: "Contact the team", href: "/company/contact" },
  },
  {
    slug: "year-end-clearance",
    title: "Year-end clearance",
    h1: "Year-end clearance: review gaps before the next cycle",
    seoTitle: "Year-End Clearance: Special Packages and Planning",
    description:
      "Year-end clearance and special packages are limited-period by nature. Use the quarter to review capability gaps and budget wisely; see how to enquire with Zorfly.",
    eyebrow: "Year-end",
    lead: "Year-end is when unspent budget and limited-period packages meet. Used well, it is also the best time to learn from the year's assessment results.",
    audience: "Finance owners, training leads and administrators at year-end",
    intent: "Plan year-end purchasing and review capability gaps found in assessments before a new training cycle",
    source: "general-guidance",
    layout: "workflow",
    blocks: [
      {
        type: "text",
        heading: "Spend with a purpose, not a deadline",
        paragraphs: [
          "Use-it-or-lose-it budgets create pressure to buy something before the year ends. The danger is purchasing a package because it exists. The safer approach is to link any spend to a specific finding from this year.",
        ],
      },
      {
        type: "steps",
        heading: "A year-end review sequence",
        steps: [
          { title: "Gather the year's results", body: "Collect results from mistake finding assessments and see which error types recurred." },
          { title: "Rank the gaps", body: "Decide which gaps affect your work most, such as formatting slips in client documents." },
          { title: "Match to learning", body: "Identify the learning materials and paths that would address each gap." },
          { title: "Cost the plan", body: "Ask for written terms for exactly what the plan needs." },
          { title: "Decide on timing", body: "Confirm whether the purchase must fall in this financial year, and why." },
        ],
      },
      {
        type: "callout",
        heading: "No offer is currently published on this page",
        body: "Zorfly has not published a clearance sale or special package. We do not publish prices or discounts. If a limited-period offer is announced, its dates and terms will appear here.",
      },
      {
        type: "table",
        heading: "Limited-period offers: what to pin down",
        columns: ["Item", "What to ask"],
        rows: [
          ["Scope", "Exactly which capabilities are covered."],
          ["Period", "Start, end and how any unused time is treated."],
          ["Eligibility", "Whether your organisation qualifies."],
          ["Renewal", "What happens when the period finishes."],
        ],
      },
      {
        type: "text",
        heading: "Questions for your finance colleagues",
        paragraphs: [
          "Finance teams can help sharpen a year-end decision with a few direct questions. Does the budget genuinely expire, or can it be carried over? Would a purchase made in the new period cost materially more or less? Is there a procurement process with lead times that makes an end-of-year deadline unrealistic? The answers often show that the deadline matters less than it appeared.",
          "If the purchase must fall in this period, define the scope tightly. Decide which groups will be assessed, which areas of the platform will be used, and how long you expect the first cycle to take. Ask that the written terms say so. Vague scope is the most common source of disagreement at renewal.",
          "Whatever you decide, record the capability gaps that justified it. When next year's review arrives, you will want to compare new results against those findings, and the record turns a purchase into a measurable programme rather than a line in a ledger.",
        ],
      },
      {
        type: "text",
        heading: "After the year turns",
        paragraphs: [
          "Once the new period starts, return to the gap list and check that each item has an owner, learning material and a re-assessment date. A purchase that is followed by this discipline is worth far more than one that is simply recorded as spent. If your situation changes, tell us, and we will discuss terms again. Keep the original written terms with the gap list, so that anyone reviewing the decision later can see both what was bought and why it was bought.",
        ],
      },
      {
        type: "checklist",
        heading: "Evidence to gather before approving any year-end spend",
        items: [
          "A summary of assessment results by error type, such as spelling, formatting and attention to detail.",
          "A note of which gaps were already addressed by learning and which remain.",
          "The number of people who will be assessed in the coming cycle.",
          "A list of the platform areas you expect to use, and why.",
          "A statement of how success will be judged at the next review.",
          "Written terms, with scope, period, eligibility and renewal stated.",
          "The name of the person who will own the programme in the new year.",
        ],
      },
      {
        type: "cards",
        heading: "Reading the findings",
        items: [
          { title: "Recurring errors", body: "Mistakes that appear across many people suggest a process or template problem as well as a skills one. Consider fixing both." },
          { title: "Isolated gaps", body: "Mistakes concentrated in a few individuals call for targeted learning, not a company-wide course." },
          { title: "Improvement over time", body: "Where retakes improved, note what helped. Where they did not, review the learning material itself." },
        ],
      },
    ],
    faqs: [
      { q: "What if no budget remains this year?", a: "Plan now and ask for written terms, so that the proposal is ready when the new period begins." },
      { q: "Can Zorfly provide a written proposal?", a: "Yes. Contact sales with your scope and decision date." },
      { q: "Does Zorfly have a year-end clearance?", a: "No clearance or special package is published at present." },
      { q: "Can unspent budget be used on Zorfly?", a: "That depends on your organisation's rules and on agreed terms. Contact sales to discuss it." },
    ],
    related: ["new-year", "christmas", "boxing-day", "overview"],
    cta: { label: "Talk to sales", href: "/contact/sales" },
  },
  {
    slug: "easter",
    title: "Easter",
    h1: "Easter: a natural checkpoint in the working year",
    seoTitle: "Easter Seasonal Campaigns for Training Teams",
    description:
      "Easter often marks a pause and a checkpoint. Learn how to use it for a mid-term training review and what an Easter campaign from Zorfly would need to state.",
    eyebrow: "Easter",
    lead: "Easter falls close to the end of the first quarter for many organisations. It is a handy moment to check whether a training plan is on course.",
    audience: "Training coordinators and managers reviewing progress after the first quarter",
    intent: "Understand Easter seasonal campaigns and use the period for a mid-year checkpoint",
    source: "general-guidance",
    layout: "feature",
    blocks: [
      {
        type: "cards",
        heading: "Checkpoint questions for the break",
        items: [
          { title: "Are retakes happening?", body: "Check whether people who missed the mark have had the chance to try again." },
          { title: "Is learning being used?", body: "See whether individual progress in learning paths matches expectations." },
          { title: "Are reminders working?", body: "Review whether automated reminders reached the right people on time." },
        ],
      },
      {
        type: "text",
        heading: "Using a short break well",
        paragraphs: [
          "A public holiday period shortens the working weeks around it, which makes deadlines slip. Schedule assessments with that in mind so that nobody sits a test while out of the office or is unfairly marked down for missing it.",
          "Easter is also a sensible time to review whether the assessment content is still relevant. Documents, templates and house styles change, and mistake finding exercises should reflect what people actually handle.",
        ],
      },
      {
        type: "callout",
        heading: "No offer is currently published on this page",
        body: "Zorfly has no Easter offer at present and does not publish prices or discounts. Any future offer will state scope, duration, eligibility and renewal terms on this page.",
      },
      {
        type: "checklist",
        heading: "What a seasonal campaign should tell you",
        items: [
          "The exact dates, allowing for local holidays.",
          "What the offer covers and what it excludes.",
          "Whether it applies to new or existing customers.",
          "What follows once the seasonal period is over.",
        ],
      },
      {
        type: "text",
        heading: "Reviewing content as well as people",
        paragraphs: [
          "Assessment content ages. A mistake finding exercise built on last year's template may test errors nobody now makes, or miss the ones people make most. Use the break to sample a few questions and ask whether they still reflect the documents, images and videos your teams handle.",
          "Look too at how results were used. If a gap was identified in the first quarter, was someone given learning material and a chance to improve? A finding that leads nowhere discourages people, and it undermines trust in the programme. Where a follow-up is missing, schedule it now.",
          "Finally, think about fairness around holidays. People on leave should not be penalised for missing a window, and retakes should be offered consistently. These are matters of programme design which your administrators control, and a short review at this point of the year can prevent complaints later.",
        ],
      },
      {
        type: "text",
        heading: "Keeping the checkpoint lightweight",
        paragraphs: [
          "A checkpoint need not become a project. One page is enough: what was planned, what happened, what changes next. Share it with the people who took the assessments, because they are more likely to engage with a programme when they can see that results lead somewhere useful. Where a deadline has slipped because of the holiday, say so openly and reset it, instead of letting the plan quietly lapse. Credibility depends on the programme being run as promised.",
        ],
      },
      {
        type: "steps",
        heading: "A one-week checkpoint routine",
        steps: [
          { title: "Monday: pull the numbers", body: "Gather completion rates, results and retake activity from your reports for the quarter." },
          { title: "Tuesday: sample the content", body: "Review a handful of questions and exercises and ask whether they still match real work." },
          { title: "Wednesday: talk to participants", body: "Ask a few people what they found useful, confusing or unfair. Their view shows what the data cannot." },
          { title: "Thursday: adjust", body: "Change questions, reminders or schedules where the evidence supports it. Record each change and the reason." },
          { title: "Friday: share the page", body: "Circulate a one-page summary and the date of the next checkpoint." },
        ],
      },
      {
        type: "table",
        heading: "What to look at in each platform area",
        columns: ["Area", "Checkpoint question"],
        rows: [
          ["Assessments", "Are tests being completed on schedule, and are retakes offered fairly?"],
          ["Learning", "Are people using the paths assigned to them?"],
          ["Reporting", "Are the right people reading the reports?"],
          ["Recruitment", "Are drives and candidate links open only for as long as needed?"],
        ],
      },
    ],
    faqs: [
      { q: "Do we need a checkpoint if results look fine?", a: "A short one is still worthwhile, since content and working practices change over time." },
      { q: "Who should attend the review?", a: "The programme owner, an administrator, and a manager who can act on the findings." },
      { q: "Is there an Easter promotion?", a: "No offer is published currently. You are welcome to contact us to discuss terms." },
      { q: "Can assessments be scheduled around holidays?", a: "Zorfly supports scheduled assessments. Your administrators choose the dates." },
    ],
    related: ["summer-sale", "new-year", "valentines-day"],
    cta: { label: "Request a demo", href: "/company/request-demo" },
  },
  {
    slug: "valentines-day",
    title: "Valentine's Day",
    h1: "Valentine's Day: love your details",
    seoTitle: "Valentine's Day Campaign: Love Your Details",
    description:
      "A professional take on Valentine's Day: care about the details. Ideas for attention-to-detail training, plus what a themed Zorfly campaign must state.",
    eyebrow: "Valentine's Day",
    lead: "Valentine's Day is about paying attention. In the workplace, that is also a fair description of what mistake finding assessments measure.",
    audience: "Managers who want a light but professional hook for attention-to-detail training",
    intent: "Understand Valentine's Day themed campaigns and use the occasion for a detail-focused programme",
    source: "general-guidance",
    layout: "usecase",
    blocks: [
      {
        type: "text",
        heading: "A theme, kept professional",
        paragraphs: [
          "Some teams like a seasonal hook for internal communications. \"Love your details\" is a workable one: it invites people to notice a wrong date, an inconsistent heading or a stray typo before a document leaves the building.",
          "We would keep the tone simple. A themed message is a way to start a conversation, not a replacement for a measured assessment.",
        ],
      },
      {
        type: "cards",
        heading: "Detail-focused activities to consider",
        items: [
          { title: "A proofreading challenge", body: "Ask colleagues to find faults in a sample document, then discuss what they noticed." },
          { title: "A spot-the-fault exercise", body: "Use images or documents with deliberate errors to build observation skills." },
          { title: "A short debrief", body: "Review results together and agree one habit to change." },
        ],
      },
      {
        type: "callout",
        heading: "No offer is currently published on this page",
        body: "There is no Valentine's Day offer, and Zorfly does not publish prices, discounts or codes. A themed campaign, if announced, would be dated and fully described here.",
      },
      {
        type: "checklist",
        heading: "If a themed offer is announced",
        intro: "Read it as you would any other.",
        items: [
          "Is the scope clear and free of vague wording?",
          "Does it have a start and an end?",
          "Do you know the renewal basis?",
          "Can you confirm every detail in writing?",
        ],
      },
      {
        type: "text",
        heading: "Why attention to detail is worth measuring",
        paragraphs: [
          "Small errors have outsized effects. A wrong figure in a proposal, an inconsistent heading in a report or a misspelt name in a letter can undermine confidence in otherwise sound work. People rarely make these slips deliberately, which is why they respond well to structured practice and feedback.",
          "A mistake finding assessment gives that practice a form. Participants are asked to find faults in documents, images or videos, and the result shows which kinds of error they tend to miss. Automated scoring removes the burden of marking, and the pattern of misses points to the learning materials that would help each person.",
          "If you use a seasonal theme to launch such a programme, keep the follow-through serious. Tell people what the exercise is for, how results will be used and who will see them. Done that way, a light-hearted hook becomes the start of a sustainable habit rather than a one-day novelty.",
        ],
      },
      {
        type: "text",
        heading: "Contacting Zorfly about a detail-focused programme",
        paragraphs: [
          "If you want to build something around attention to detail, tell us which kinds of mistake matter most in your work, such as spelling, formatting or errors in images and videos. That helps us explain how assessments and learning can be arranged, and whether any dated offer applies at the time. Tell us too who will see the results, because people take an assessment more seriously when they know how it will be used and that it will be handled fairly.",
        ],
      },
      {
        type: "table",
        heading: "Common detail errors and how to practise spotting them",
        columns: ["Error type", "Example of the habit", "Practice idea"],
        rows: [
          ["Spelling", "Accepting the spellchecker's first suggestion", "Read the text aloud, word by word"],
          ["Formatting", "Inconsistent headings or spacing between sections", "Compare against a style sheet"],
          ["Grammar", "Subject and verb disagreeing in long sentences", "Split the sentence and check each part"],
          ["Visual faults", "Mislabelled or mismatched items in an image", "Check each label against its source"],
        ],
      },
      {
        type: "steps",
        heading: "Running a short, fair exercise",
        steps: [
          { title: "Set the purpose", body: "Say whether the exercise is for practice, for a baseline or for a formal result, and make sure participants know which." },
          { title: "Choose realistic material", body: "Use documents and images that resemble the real work, with errors of the kind that matter." },
          { title: "Give clear instructions", body: "State how long people have and how the exercise will be marked, without hidden rules." },
          { title: "Close with feedback", body: "Share the answers and the reasoning, then point people to material that helps with what they missed." },
        ],
      },
    ],
    faqs: [
      { q: "Is a themed exercise as reliable as a formal assessment?", a: "No. Treat it as a prompt and use a structured assessment when you need results you can act on." },
      { q: "Can mistake finding cover images and video?", a: "Yes. Exercises can involve identifying faults in documents, images or videos." },
      { q: "Is there a Valentine's Day offer?", a: "Not at present. Contact sales to discuss your needs." },
      { q: "Is this page about personal gifts?", a: "No. It is about attention to detail at work and how a seasonal theme might frame it." },
    ],
    related: ["easter", "summer-sale", "overview"],
    cta: { label: "Contact the team", href: "/company/contact" },
  },
  {
    slug: "summer-sale",
    title: "Summer sale",
    h1: "Summer promotions and onboarding seasonal and graduate hires",
    seoTitle: "Summer Sale: Onboarding Seasonal and Graduate Hires",
    description:
      "Summer brings seasonal staff and graduate intakes. Plan onboarding assessments and learning, and see what a summer promotion from Zorfly must state clearly.",
    eyebrow: "Summer",
    lead: "For many organisations summer is the hiring and onboarding season. That makes it a practical time to look at how new people are assessed and trained.",
    audience: "Hiring managers and training leads preparing for seasonal and graduate intakes",
    intent: "Plan summer onboarding with assessment and learning and understand summer promotional campaigns",
    source: "general-guidance",
    layout: "workflow",
    blocks: [
      {
        type: "text",
        heading: "Why summer is a busy planning window",
        paragraphs: [
          "Seasonal roles and graduate programmes bring many new people in at once. Each arrival needs a quick and fair view of where their strengths and gaps lie, and a manageable route to the standard the team expects.",
          "Zorfly's recruitment features, including drives, a candidate portal and ranked results, can support the selection stage, and the same proctored assessments can then be used in onboarding.",
        ],
      },
      {
        type: "steps",
        heading: "From offer letter to first month",
        steps: [
          { title: "Screen with a drive", body: "Use a recruitment drive with invite-only access or a public application link." },
          { title: "Baseline on arrival", body: "Give each new starter a mistake finding assessment to show where support is needed." },
          { title: "Assign learning", body: "Point people to learning paths tied to the gaps found." },
          { title: "Check progress", body: "Re-assess near the end of the first period and review individual progress." },
        ],
      },
      {
        type: "callout",
        heading: "No offer is currently published on this page",
        body: "No summer promotion is currently published. Zorfly does not publish prices, discounts or codes, and any offer would be dated and described in full.",
      },
      {
        type: "table",
        heading: "What a summer offer should state",
        columns: ["Detail", "Why it matters"],
        rows: [
          ["Scope", "Hiring drives, assessments or learning: which are included."],
          ["Duration", "A seasonal intake may not match the offer's dates."],
          ["Eligibility", "Whether new and existing customers qualify."],
          ["After the period", "Renewal, and what happens to data."],
        ],
      },
      {
        type: "text",
        heading: "Fairness and consistency for large intakes",
        paragraphs: [
          "When many people start together, consistency becomes the main challenge. Everyone should receive the same baseline assessment under the same conditions, and results should be reviewed against the same criteria. Without that, differences in scores reflect differences in handling rather than differences in ability.",
          "Proctoring and anti-cheating controls can be used where integrity matters, and your administrators decide how strictly to apply them. Be open with candidates and new starters about what is monitored and why, which is both fair and good practice.",
          "Plan the end of the season too. Temporary staff leave, graduates move on to permanent roles and records need to be handled sensibly. Decide beforehand what happens to results, certificates and access when a contract ends, and discuss the platform side with Zorfly so there are no surprises.",
        ],
      },
      {
        type: "text",
        heading: "Starting the conversation early",
        paragraphs: [
          "Intakes are fixed by the calendar, so approval and set-up take longer than expected. Contact us several weeks before your first start date, and describe the number of recruits, the roles and the assessments you would like ready on day one. We will explain what is possible, and state plainly whether any offer exists.",
        ],
      },
      {
        type: "cards",
        heading: "A six-week onboarding outline for seasonal starters",
        intro: "Illustrative advice, to be adapted to your roles.",
        items: [
          { title: "Before day one", body: "Prepare accounts, assessments and materials. Tell starters what to expect so that the first test is not a surprise." },
          { title: "Week one: baseline", body: "Assess the skills the role depends on, such as accuracy in documents, and note where support is needed." },
          { title: "Weeks two to four: targeted learning", body: "Assign material to match each person's gaps. Encourage practice before any further graded test." },
          { title: "Week five: re-assess", body: "Repeat a comparable assessment and review individual progress with the person's manager." },
          { title: "Week six: decide next steps", body: "Confirm who has reached the standard, who needs more support and, where relevant, who might be offered a longer role." },
        ],
      },
      {
        type: "checklist",
        heading: "Roles and responsibilities for the season",
        items: [
          "Name one administrator for assessments and a deputy who can cover absences.",
          "Decide who reviews results and what they are expected to do with them.",
          "Use roles and permissions so managers see only their own teams.",
          "Plan reminders for each starting cohort.",
          "Agree what happens to records when a seasonal contract ends.",
        ],
      },
    ],
    faqs: [
      { q: "Can the same assessment be used for recruitment and onboarding?", a: "The same proctored assessments can be extended to recruitment through public application links, so you can use comparable measures at both stages." },
      { q: "Is there a summer sale?", a: "None is published currently. Contact sales for current commercial terms." },
      { q: "Can we use assessments for temporary staff?", a: "Assessments can be assigned to people in your workspace. Ask us how to arrange access for your intake." },
      { q: "Does Zorfly support graduate recruitment?", a: "Recruitment drives, a candidate portal and ranked results are available. Contact us for details." },
    ],
    related: ["easter", "new-year", "year-end-clearance", "overview"],
    cta: { label: "Talk to sales", href: "/contact/sales" },
  },
];

export const pages: Partial<Record<CategoryKey, PageContent[]>> = {
  deals,
};
