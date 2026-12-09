import type { CategoryKey, PageContent } from "@/content/types";

const reviewCallout = (what: string) => ({
  type: "callout" as const,
  heading: "Legal review required before publication",
  body: `This ${what} is a plain-language draft. It must be reviewed by Zorfly's legal counsel before publication, and bracketed details such as the legal entity, jurisdiction and contact route must be completed by the company.`,
});

export const pages: Partial<Record<CategoryKey, PageContent[]>> = {
  contact: [
    {
      slug: "overview",
      title: "Contact Zorfly",
      h1: "Find the right way to contact Zorfly",
      seoTitle: "Contact Zorfly: Which Route Fits Your Enquiry",
      description:
        "Choose the right route to reach Zorfly: sales and demos, media, partnerships, locations or support. A routing guide to get your enquiry to the right place.",
      eyebrow: "Contact",
      lead: "Different questions are best answered by different people. This page explains which route fits which need, so your message reaches the right place the first time.",
      audience: "Anyone deciding how to get in touch with Zorfly",
      intent: "Find the correct contact route",
      source: "general-guidance",
      layout: "guide",
      blocks: [
        {
          type: "text",
          heading: "How contacting Zorfly works",
          paragraphs: [
            "Zorfly is a multi-tenant SaaS platform for assessing, training and recruiting talent, designed in particular as Mistake Finding Assessment Test software. Because enquiries range from a first product question to a request from a journalist, we separate the routes so each one can be handled by the right person.",
            "This page is a signpost. The general enquiry form itself lives on the company contact page, and the other routes each have their own page describing what to include. Choose the route below that is closest to your need; if you are unsure, the general form is always a safe starting point.",
          ],
        },
        {
          type: "table",
          heading: "Which route fits your need",
          columns: ["If you want to", "Use this route"],
          rows: [
            ["Ask a general question or send a message", "The general contact form on the company contact page"],
            ["See the platform and discuss an assessment use case", "Request a demo"],
            ["Ask about products, consultations or quotations", "Sales enquiries"],
            ["Write a story or request a comment", "Media enquiries"],
            ["Propose a collaboration", "Partnership enquiries"],
            ["Find where the company is based", "Locations"],
            ["Get help with an existing workspace", "Support"],
          ],
        },
        {
          type: "cards",
          heading: "The routes in this section",
          items: [
            { title: "Sales", body: "Product enquiries, consultation requests and quotation requests, with guidance on preparing a use-case brief." },
            { title: "Media", body: "A route for journalists and publishers, including what to include and what can be provided." },
            { title: "Partners", body: "How to put forward a collaboration proposal and what makes one easy to assess." },
            { title: "Locations", body: "Where office details will be published, and how to reach the company in the meantime." },
          ],
        },
        {
          type: "checklist",
          heading: "Make any enquiry easier to answer",
          items: [
            "State who you are and which organisation you represent.",
            "Say in one sentence what you would like to happen as a result.",
            "Mention any date by which you need a reply, and why.",
            "Include only what is needed; do not send sensitive personal information.",
            "Say how you would prefer to be reached, such as by email or a call.",
          ],
        },
        {
          type: "callout",
          heading: "Existing users and support",
          body: "If you already use a Zorfly workspace and need help, start with your company administrator, who manages roles and permissions, or visit the support section. The login for authorised users is at app.zorfly.com.",
        },
        {
          type: "steps",
          heading: "Choosing a route in four steps",
          intro: "If the table above leaves you undecided, work through these questions in order.",
          steps: [
            { title: "Are you already a user?", body: "If you have a workspace and a login, begin with your company administrator or the support section. They can see your roles, permissions and settings, which we cannot judge from a general enquiry." },
            { title: "Are you evaluating Zorfly?", body: "If you are weighing the platform for assessment, training or recruitment, go to sales, or request a demo directly if you already know you want to see it." },
            { title: "Are you writing or collaborating?", body: "Journalists and publishers should use the media route. Organisations proposing joint work should use the partnership route." },
            { title: "Is it something else?", body: "Use the general contact form and describe it. Messages that do not fit a category are read and directed by a person." },
          ],
        },
        {
          type: "text",
          heading: "What a good first message looks like",
          paragraphs: [
            "The most helpful messages are short and specific. A sentence on who you are, a sentence on what you need and a sentence on what you would like to happen next is usually enough. If you are asking about assessments, say what kind of mistakes you care about, such as spelling, formatting or attention to detail in documents, because that lets us answer in terms of your work rather than in general.",
            "Avoid sending passwords, candidate records or confidential documents. None of these routes needs them, and anything of that kind should be handled through the secure workspace once you are a customer. If you are unsure whether something is appropriate to send, leave it out and ask.",
            "Finally, tell us if you are speaking for a larger group. Procurement, legal and technical reviewers often need different information, and knowing who else will read the answer helps us respond in one go instead of in several rounds.",
          ],
        },
        {
          type: "text",
          heading: "What we do not publish here",
          paragraphs: [
            "We do not list phone numbers, addresses or response times on this page because they have not been confirmed for publication. Where a route needs such detail, it is stated on the relevant page once available. Please do not rely on third-party listings for contact details; use the routes on this website.",
          ],
        },
      ],
      faqs: [
        {
          q: "Is this the page with the contact form?",
          a: "No. This page helps you pick a route. The general contact form is on the company contact page, and the demo request form is on the request-a-demo page.",
        },
        {
          q: "I am not sure which route applies to me. What should I do?",
          a: "Use the general contact form and describe what you need. Your message can be passed to the right team from there.",
        },
        {
          q: "Will I get a reply within a set time?",
          a: "We have not published a response time. Say in your message if a deadline matters, and we will tell you what is realistic.",
        },
        {
          q: "Where do I find the demo form?",
          a: "On the request-a-demo page. The sales page explains how to prepare for the conversation that follows.",
        },
      ],
      related: ["sales", "media", "partners", "locations"],
      cta: { label: "Talk to sales", href: "/contact/sales" },
    },
    {
      slug: "sales",
      title: "Sales enquiries",
      h1: "Sales enquiries, consultations and quotations",
      seoTitle: "Sales Enquiries and Quotation Requests",
      description:
        "Talk to Zorfly about Mistake Finding assessments: what to include in a sales enquiry, how a demo conversation can go and how to prepare a use-case brief.",
      eyebrow: "Contact: Sales",
      lead: "If you are considering Zorfly for assessment, training or recruitment, this is the route for product questions, consultations and quotations.",
      audience: "Teams evaluating Zorfly for assessments, learning or hiring",
      intent: "Start a sales conversation and prepare for it",
      source: "general-guidance",
      layout: "workflow",
      blocks: [
        {
          type: "text",
          heading: "What the sales route is for",
          paragraphs: [
            "Zorfly lets companies run assessments from a shared question bank in fully isolated workspaces, with automated scoring, webcam proctoring and anti-cheating controls. It is built around Mistake Finding: tests that check whether people spot grammatical, spelling, formatting and attention-to-detail errors.",
            "Use the sales route when you want to know whether that fits your situation. Typical reasons include a product question, a request for a consultation about how to structure assessments, or a request for a quotation. Pricing is not published on this website, so a quotation request is the way to get figures for your circumstances.",
          ],
        },
        {
          type: "steps",
          heading: "How a sales conversation can go",
          intro: "The exact sequence is agreed with you, but a first conversation commonly follows this shape.",
          steps: [
            { title: "You describe the need", body: "Send the enquiry form with a short account of what you want to assess and why." },
            { title: "We clarify", body: "We may ask follow-up questions so that what we show you is relevant to your use case." },
            { title: "A demo conversation", body: "You see the parts of the platform that matter to you, such as the question bank, test builder, proctoring or reporting, and can ask questions." },
            { title: "Next steps are agreed", body: "If it looks like a fit, we discuss scope, a quotation and how a pilot could be set up. [Process and timings to be confirmed by Zorfly.]" },
          ],
        },
        {
          type: "checklist",
          heading: "What to include in your enquiry",
          items: [
            "Your organisation and role.",
            "Whether the aim is assessing staff, training them, recruiting, or a mix.",
            "The kinds of mistakes that matter most in your work.",
            "Roughly how many people would be assessed, if known.",
            "Whether webcam proctoring is likely to be needed.",
            "Any decision date or internal review you are working towards.",
          ],
        },
        {
          type: "cards",
          heading: "Preparing an assessment use-case brief",
          intro: "A short written brief makes a demo far more useful. One page is plenty.",
          items: [
            { title: "The problem", body: "Describe the errors that cost you time or credibility, for example inaccurate documents or missed details in reports." },
            { title: "The people", body: "Say who would be assessed and who would review the results." },
            { title: "The material", body: "Note the types of document, image or video you would want tests to be based on." },
            { title: "The outcome", body: "State what you would do with results, such as targeted learning or ranking candidates." },
          ],
        },
        {
          type: "callout",
          heading: "Keep real data out of the first message",
          body: "Describe your documents rather than attaching confidential ones. We can discuss how material would be handled once a conversation is under way.",
        },
        {
          type: "table",
          heading: "Matching your goal to what a demo can show",
          intro: "Tell us your goal and we can focus the conversation on the relevant parts of the platform.",
          columns: ["Your goal", "Areas worth discussing"],
          rows: [
            ["Check staff for careless errors", "Question bank, test builder, assignments, automated scoring"],
            ["Reduce cheating on remote tests", "Anti-cheating controls and webcam proctoring"],
            ["Turn results into training", "Capability gaps, material library, learning paths"],
            ["Hire with a practical test", "Recruitment drives, candidate portal, public application links, ranked results"],
            ["Prove competence", "Certifications, scheduled assessments, reminders"],
            ["Report to managers", "Dashboards, analytics, scheduled report emails, exports"],
          ],
        },
        {
          type: "text",
          heading: "Questions worth asking in a demo conversation",
          paragraphs: [
            "A demo is as much your chance to question us as ours to present. Ask how a test based on your own kind of document would be built, how results are reviewed and who in your organisation would see them. Ask how roles and permissions would be arranged for your managers and assessors, and how each company stays separate from others on the platform, which is handled through complete database-level data isolation.",
            "If you are deciding between approaches, ask what the platform does not do. Zorfly is built around Mistake Finding assessment rather than being a general human resources suite, and a frank discussion of fit serves you better than a broad promise. We would rather tell you a need is outside scope than have you discover it later.",
            "Finally, agree what happens next before the call ends: who will send what, by when, and what you would need internally to move to a quotation or pilot.",
          ],
        },
      ],
      faqs: [
        {
          q: "Do you publish prices?",
          a: "No. Pricing is not published on this website. Ask for a quotation and describe your use case so it can be discussed properly.",
        },
        {
          q: "Where do I submit a demo request?",
          a: "Use the request-a-demo page, which holds the form. This page explains how to prepare.",
        },
        {
          q: "Can I use Zorfly for recruitment as well as staff assessment?",
          a: "Yes. The same proctored assessments can be extended to recruitment through public application links, and recruitment drives can use invite-only access.",
        },
        {
          q: "How long does a demo take?",
          a: "That is agreed with you. Tell us how much time you have and what you want to see, and we will plan around it.",
        },
      ],
      related: ["overview", "partners", "locations"],
      cta: { label: "Request a demo", href: "/company/request-demo" },
    },
    {
      slug: "media",
      title: "Media enquiries",
      h1: "Media enquiries for journalists and publishers",
      seoTitle: "Media Enquiries for Journalists and Publishers",
      description:
        "A contact route for journalists and publishers writing about Zorfly: what to include in a media enquiry, what we can provide and general guidance.",
      eyebrow: "Contact: Media",
      lead: "Journalists, editors and publishers can use this route to ask about Zorfly, request background or put a question to the company.",
      audience: "Journalists, editors, bloggers and publishers",
      intent: "Make a media enquiry",
      source: "general-guidance",
      layout: "reference",
      blocks: [
        {
          type: "text",
          heading: "Who this route is for",
          paragraphs: [
            "This page is for people who write, edit or publish content and want to cover Zorfly or draw on it for a piece. Zorfly is a multi-tenant SaaS platform for assessing, training and recruiting talent, with a particular focus on Mistake Finding Assessment Test software.",
            "If you are a customer, a prospective customer or a supplier, one of the other routes will serve you better. Media requests are kept separate so they can be handled with the deadlines of publishing in mind.",
          ],
        },
        {
          type: "checklist",
          heading: "What to include in a media enquiry",
          items: [
            "Your name, outlet or publication, and role.",
            "The topic or angle of the piece, in a sentence or two.",
            "What you need from us: background, a written answer, an interview or a clarification.",
            "Your deadline and the planned publication date, if any.",
            "Whether you would like to see quotations or descriptions of the product before publication.",
            "The best way to reach you.",
          ],
        },
        {
          type: "table",
          heading: "What can be provided",
          intro: "What is available depends on the request. Nothing below is a commitment to a particular format or timescale.",
          columns: ["Request", "General approach"],
          rows: [
            ["Product background", "A description of the platform based on what is published on this website"],
            ["Written answers to questions", "Considered, in writing, so that you can quote accurately"],
            ["Interview", "Discussed case by case"],
            ["Logos and images", "Ask which materials are available for your purpose"],
            ["Customer introductions", "Not assumed; customers decide for themselves whether to take part"],
          ],
        },
        {
          type: "text",
          heading: "Guidance for accurate coverage",
          paragraphs: [
            "Zorfly is specific in what it does. It is not a general learning management suite; it is built for assessments in which people find mistakes in text, images, documents and videos, with automated scoring, proctoring and reporting. Describing it in those terms avoids confusion with broader products.",
            "If you intend to refer to figures, customers or technical specifications, please ask us to confirm them in writing first. We would rather check a point than see an error repeated in print, and we will say plainly when we are not able to provide something.",
          ],
        },
        {
          type: "steps",
          heading: "How to send your request",
          steps: [
            { title: "Use the contact form", body: "Select or state that your enquiry is from the media, and complete the checklist above." },
            { title: "Flag your deadline", body: "Put the date at the start of your message." },
            { title: "Expect a clarifying question", body: "We may ask what you need before sending anything." },
          ],
        },
        {
          type: "cards",
          heading: "Types of coverage we can help with",
          intro: "Different pieces need different things. These are common examples.",
          items: [
            { title: "News and announcements", body: "Short factual items about Zorfly. We can confirm wording so that the description of the platform is correct." },
            { title: "Features and reviews", body: "Longer pieces examining how Mistake Finding assessments work. Ask for clarification on any capability before describing it." },
            { title: "Trade and industry commentary", body: "Pieces on workplace accuracy, proofreading or assessment practice, where general guidance rather than a company statement may serve best." },
            { title: "Educational and training publications", body: "Writing for learning and development readers about testing attention to detail and targeting training." },
          ],
        },
        {
          type: "checklist",
          heading: "Before you publish",
          items: [
            "Check that you describe Zorfly as assessment, training and recruitment software with a Mistake Finding focus.",
            "Confirm any claim about customers, scale or results with us; none is published here.",
            "Use the login address app.zorfly.com only for the platform, not as a general contact point.",
            "Tell us if a correction is needed after publication, and we will respond promptly.",
          ],
        },
        {
          type: "text",
          heading: "Working to a deadline",
          paragraphs: [
            "Publishing runs to deadlines, and we understand that a late answer is often no use. Put the deadline at the top of your message and say whether it is firm. If we cannot meet it, we will tell you early so that you can plan around it, rather than letting the time pass without a reply.",
            "Where a question needs input from more than one person, a written answer may take longer than a quick call. If you need only a fact checked, such as whether a feature exists or how something is described, say so; narrow questions can often be answered more quickly than open requests for comment.",
            "We do not publish statistics, customer names or results on this website, and we will not supply figures unless they can be stated accurately. If a figure is essential to your piece, ask early so that we can say whether it can be confirmed.",
          ],
        },
      ],
      faqs: [
        {
          q: "Is there a press office or press email address?",
          a: "None is published on this website. Use the company contact form and state that you are writing as a journalist or publisher.",
        },
        {
          q: "Can I quote the website directly?",
          a: "General descriptions of the platform may be quoted with attribution. For anything beyond that, please ask us to confirm it first.",
        },
        {
          q: "Will you comment on a competitor or on market trends?",
          a: "That is considered case by case. Send your question and the context, and we will tell you whether we can help.",
        },
        {
          q: "Can you supply product images or screenshots?",
          a: "Ask which materials are available for your purpose. None is assumed, and we will tell you plainly what we can provide.",
        },
      ],
      related: ["overview", "partners", "locations"],
      cta: { label: "Send a media enquiry", href: "/company/contact" },
    },
    {
      slug: "partners",
      title: "Partnership enquiries",
      h1: "Partnership and collaboration proposals",
      seoTitle: "Partnership Enquiries and Proposals",
      description:
        "How to propose a partnership or collaboration with Zorfly: what a good proposal contains, how it is considered and what to prepare before you write to us.",
      eyebrow: "Contact: Partners",
      lead: "If you think your organisation and Zorfly could work together, this page explains how to put the idea to us clearly.",
      audience: "Organisations proposing a partnership or collaboration",
      intent: "Submit a collaboration proposal",
      source: "general-guidance",
      layout: "usecase",
      blocks: [
        {
          type: "text",
          heading: "What we mean by a partnership enquiry",
          paragraphs: [
            "Collaboration can take many forms: a training provider that wants to complement its courses with Mistake Finding assessments, a consultancy advising clients on quality and attention to detail, or a technology business whose product sits near ours. Zorfly is a SaaS platform for assessing, training and recruiting talent, and the only integration we describe publicly is with Servexa for support.",
            "We do not assume any partner programme, terms or benefits exist beyond what is agreed in conversation. This page does not set out commercial terms; it helps you present a proposal we can evaluate quickly.",
          ],
        },
        {
          type: "cards",
          heading: "What a good proposal contains",
          items: [
            { title: "Who you are", body: "A short description of your organisation, what it does and who it serves." },
            { title: "The idea", body: "What you propose to do together, in plain terms, without assuming features that may not exist." },
            { title: "The benefit to both sides", body: "Why the collaboration is worth doing for your organisation and for Zorfly." },
            { title: "The audience", body: "Who would use or see the result, such as learners, employers or candidates." },
            { title: "What you would contribute", body: "Expertise, access, content or resources you would bring." },
          ],
        },
        {
          type: "steps",
          heading: "From first message to decision",
          intro: "The process below is an expectation rather than a promise of timing.",
          steps: [
            { title: "Send the proposal", body: "Use the contact form and mark it as a partnership enquiry." },
            { title: "Initial review", body: "We consider whether the idea fits what Zorfly does and where it is headed." },
            { title: "A conversation", body: "If there is a fit, we talk through scope, responsibilities and what would need to be agreed formally." },
            { title: "A written agreement", body: "Anything that proceeds is put in writing. [Process to be confirmed by Zorfly.]" },
          ],
        },
        {
          type: "checklist",
          heading: "Before you write",
          items: [
            "Check that your idea relates to assessment, learning or recruitment.",
            "Decide what outcome you would count as success.",
            "Be ready to say what you would need from us in terms of access or support.",
            "Avoid sending confidential material in the first message.",
          ],
        },
        {
          type: "callout",
          heading: "Not a fit for this route",
          body: "Customer support requests, sales quotations and media questions have their own routes. Choosing the right one saves everyone time.",
        },
        {
          type: "text",
          heading: "What happens to your proposal",
          paragraphs: [
            "Please do not assume an exclusivity or confidentiality arrangement exists before one is agreed in writing. Share what is needed to explain the idea and keep commercially sensitive detail for later conversations.",
            "It also helps to be realistic about timing. A proposal that arrives with a clear idea, a named contact and a sense of what you would like to happen next is far easier to consider than a general invitation to talk. If we cannot proceed, we will aim to say so plainly rather than leave you waiting.",
          ],
        },
        {
          type: "table",
          heading: "Illustrative collaboration types",
          intro: "These are illustrative examples of the shapes a proposal could take, not existing programmes.",
          columns: ["Type", "What it might involve", "What to explain in your proposal"],
          rows: [
            ["Training provider", "Pairing courses with Mistake Finding assessments", "Your learners, and how results would inform teaching"],
            ["Consultancy", "Advising clients on quality and attention to detail", "How assessments would sit within your service"],
            ["Technology business", "A product that works alongside the platform", "What data or access would be involved and why"],
            ["Professional body", "Assessing a skill relevant to its members", "Who would take the tests and who would review them"],
          ],
        },
        {
          type: "text",
          heading: "Points to settle early",
          paragraphs: [
            "Some matters are easiest to resolve at the start. Who owns anything created jointly? Who is responsible for supporting users? How would either side end the arrangement? You do not need final answers in a first message, but showing that you have thought about them tells us the proposal is serious.",
            "Where a collaboration would involve personal data, for instance results of people taking assessments, say so early. Data handling is a matter for written agreement, and each company on the platform works in an isolated workspace, so any arrangement that touches other companies' information needs careful discussion.",
          ],
        },
      ],
      faqs: [
        {
          q: "Is there a formal partner programme?",
          a: "None is described on this website. Ask in your proposal, and we will tell you what exists.",
        },
        {
          q: "Can I propose an integration?",
          a: "Yes, you can describe it. Please note that the only integration published here is Servexa support, so anything else would be a matter for discussion.",
        },
        {
          q: "Will you keep my proposal confidential?",
          a: "Do not assume so until it is agreed in writing. Share enough to explain the idea and hold sensitive detail back.",
        },
        {
          q: "Who should I address the proposal to?",
          a: "Use the company contact form and mark it as a partnership enquiry. It will be directed to whoever can consider it.",
        },
      ],
      related: ["overview", "sales", "media"],
      cta: { label: "Send a proposal", href: "/company/contact" },
    },
    {
      slug: "locations",
      title: "Locations",
      h1: "Locations, addresses and how to reach us",
      seoTitle: "Zorfly Locations and Business Hours",
      description:
        "Where Zorfly office addresses, maps and business hours will be published once confirmed, and how to reach the company through this website in the meantime.",
      eyebrow: "Contact: Locations",
      lead: "Zorfly operates as a web platform. Office details will appear here when they are confirmed.",
      audience: "Visitors looking for an address, map or opening hours",
      intent: "Find where Zorfly is based and how to reach it",
      source: "general-guidance",
      layout: "reference",
      blocks: [
        {
          type: "text",
          heading: "A web platform first",
          paragraphs: [
            "Zorfly is a multi-tenant SaaS platform for assessing, training and recruiting talent. Customers use it through a browser: authorised users sign in at app.zorfly.com, and each company works in its own fully isolated workspace. You do not need to visit an office to use the platform or to have a demo.",
            "For that reason this website does not rely on a street address to do business, and we do not want to publish one that has not been confirmed.",
          ],
        },
        {
          type: "table",
          heading: "What will be published here",
          intro: "None of the following is published yet. Each will be added once the company confirms it.",
          columns: ["Detail", "Status"],
          rows: [
            ["Registered or office address", "To be published when confirmed"],
            ["Map and directions", "To be published when confirmed"],
            ["Business hours and time zone", "To be published when confirmed"],
            ["Telephone contact", "To be published if offered"],
            ["Visiting arrangements", "To be published if offered"],
          ],
        },
        {
          type: "steps",
          heading: "How to reach the company in the meantime",
          steps: [
            { title: "Choose a route", body: "Use the contact overview to pick sales, media, partnerships or general enquiries." },
            { title: "Send the form", body: "Complete the form on the company contact page, including how you would like to be reached." },
            { title: "Ask for a call or meeting", body: "If you would prefer to talk, say so and propose a time. A demo conversation can be arranged through the request-a-demo page." },
          ],
        },
        {
          type: "checklist",
          heading: "If you need an address for a formal reason",
          intro: "Some purposes, such as supplier onboarding or legal notices, require a formal address.",
          items: [
            "Say exactly which document or process needs it.",
            "Tell us who is asking and by when.",
            "Do not rely on addresses from third-party directories.",
          ],
        },
        {
          type: "callout",
          heading: "Beware of look-alike contact details",
          body: "Only trust contact routes published on this website. If someone claiming to represent Zorfly asks you for payment or login details through another channel, check with us through the contact form first.",
        },
        {
          type: "text",
          heading: "Time zones and arranging a call",
          paragraphs: [
            "Because the platform is accessed online, conversations with customers and prospects commonly take place by video or telephone rather than in person. When you write, mention your time zone and a few windows that suit you, so that a call can be arranged without a long exchange of messages.",
            "If you need accessible arrangements for a call, such as a written follow-up or a different format, say so in your message. We will do what we reasonably can, and we will tell you honestly if something is not possible. Details of any visiting arrangements will be added to this page if they are ever offered.",
            "For companies already using the platform, remember that your own administrator is usually the quickest first contact, because they manage roles, permissions and day-to-day questions inside your workspace.",
          ],
        },
        {
          type: "cards",
          heading: "Common reasons people look for a location",
          items: [
            { title: "Supplier onboarding", body: "Procurement forms often ask for an address. Tell us which form, and we will confirm the details required for it directly." },
            { title: "Contracts and invoices", body: "Agreements need correct party details. These are confirmed in writing as part of any agreement, not taken from a web page." },
            { title: "Meeting in person", body: "Most conversations happen online. If a meeting in person matters to you, ask and we will tell you what is possible." },
            { title: "Checking legitimacy", body: "Reasonable due diligence is welcome. Ask us for what you need to verify, and we will respond through the contact form." },
          ],
        },
        {
          type: "text",
          heading: "Working with a platform that has no front door",
          paragraphs: [
            "Many customers of web platforms never visit the provider. Everything they need is available online: product information on this website, a demo through the request page, and day-to-day use through the login at app.zorfly.com. Support and account questions go through the routes described in the support section and, inside a company, to the administrator who manages roles and permissions.",
            "When the company confirms office details, this page will be updated with the address, a map, business hours and the time zone they refer to. Until that happens, please treat any address you see elsewhere as unverified, and use the routes published on this website.",
          ],
        },
      ],
      faqs: [
        {
          q: "Does Zorfly have a physical office I can visit?",
          a: "No office details are published at the moment. Ask through the contact form if you would like to meet, and we will advise.",
        },
        {
          q: "When are you available?",
          a: "Business hours have not been confirmed for publication. Tell us when suits you and we will respond with what is possible.",
        },
        {
          q: "Where do I log in to the platform?",
          a: "Authorised users sign in at app.zorfly.com. This page is for contacting the company, not for access.",
        },
        {
          q: "Can I get a postal address for sending documents?",
          a: "Not yet. Tell us what you need to send and why, and we will confirm how to do it.",
        },
      ],
      related: ["overview", "sales", "media"],
      cta: { label: "Contact us", href: "/company/contact" },
    },
  ],
  legal: [
    {
      slug: "notices",
      title: "Legal notices",
      h1: "Legal notices and intellectual property statements",
      seoTitle: "Legal Notices and Copyright Statements (Draft)",
      description:
        "A plain-language draft of Zorfly's official legal notices, copyright statements and intellectual property notices, with placeholders still to be completed.",
      eyebrow: "Legal",
      lead: "This draft sets out the kind of notices a website of this type carries: who runs it, who owns its content and how to raise a rights concern.",
      audience: "Visitors, procurement and legal teams",
      intent: "Read official notices and IP statements",
      source: "general-guidance",
      layout: "reference",
      blocks: [
        reviewCallout("legal notices page"),
        {
          type: "table",
          heading: "Notice details",
          intro: "The details below are placeholders. None has been confirmed for publication.",
          columns: ["Item", "Entry"],
          rows: [
            ["Website operator", "[Legal entity name to be completed by Zorfly]"],
            ["Registered office", "[To be completed by Zorfly]"],
            ["Registration details", "[To be completed by Zorfly]"],
            ["Governing law and jurisdiction", "[To be completed by Zorfly]"],
            ["Contact route for notices", "[To be completed by Zorfly]"],
          ],
        },
        {
          type: "text",
          heading: "Copyright",
          paragraphs: [
            "Unless stated otherwise, the text, layout, graphics and other material on this website are owned by Zorfly or used with permission, subject to wording confirmed by counsel. A copyright line with the correct owner and year range must be added once the entity is confirmed. [Copyright holder to be completed.]",
            "You may read the site and share links to its pages. Copying, republishing or adapting material beyond that requires permission, which can be requested through the contact page.",
          ],
        },
        {
          type: "cards",
          heading: "Intellectual property notices",
          items: [
            { title: "Names and marks", body: "The name Zorfly and any logos are the property of their owner. Whether any is registered must be confirmed by counsel. [Trade mark status to be completed.]" },
            { title: "Platform and software", body: "The platform, its design and underlying software are protected by intellectual property rights of Zorfly or its licensors." },
            { title: "Customer content", body: "Material that companies place in their workspaces remains theirs, as set out in the agreement with each customer." },
            { title: "Third-party material", body: "Other organisations' names or content are used only for identification and remain their owners' property." },
          ],
        },
        {
          type: "steps",
          heading: "Raising a rights concern",
          intro: "If you believe material on the website infringes your rights:",
          steps: [
            { title: "Identify the material", body: "Give the page address and describe what you think is affected." },
            { title: "Explain your interest", body: "Say what right you hold and how you are connected to it." },
            { title: "Send it to us", body: "Use the contact page until a formal notice route is confirmed. [Formal notice procedure to be set by counsel.]" },
          ],
        },
        {
          type: "text",
          heading: "How these notices relate to other pages",
          paragraphs: [
            "These notices complement the terms of use, which cover acceptable use, and the privacy and cookie policies, which cover information about visitors. For disclaimers about the accuracy and use of website information, see the disclaimer page. Use of a company workspace on the platform is governed by the customer's agreement with Zorfly instead.",
          ],
        },
        {
          type: "text",
          heading: "Keeping these notices current",
          paragraphs: [
            "Notices only help if they are accurate. When the legal entity, registered office, trade mark status or governing law is confirmed, this page must be updated to match, and the same details should be checked against the terms of use, privacy policy and any customer agreement so that the documents do not contradict one another.",
            "Until then, treat every bracketed placeholder as an open item. If you need a confirmed name or address for a contract, an invoice check or a regulatory form, ask through the contact page rather than inferring it from other sources, and keep the reply for your records.",
          ],
        },
        {
          type: "checklist",
          heading: "Checks for the team completing this page",
          items: [
            "Insert the correct legal entity name wherever a placeholder appears.",
            "Add the registered office and registration details if the law requires them for a website of this kind.",
            "Confirm the owner and year range for the copyright line.",
            "Confirm whether the name Zorfly or any logo is registered, and where.",
            "Set up a monitored route for formal notices and rights concerns.",
            "Align the governing law wording with the terms of use and customer agreements.",
            "Record the date of the last legal review.",
          ],
        },
        {
          type: "text",
          heading: "Using material from this website",
          paragraphs: [
            "If you want to refer to Zorfly in your own material, such as a report or a presentation, a short factual description with attribution is generally the safest approach, but whether further use is permitted depends on the final wording confirmed by counsel. For anything involving logos, long extracts or commercial use, ask first through the contact page and state how and where the material would appear.",
            "Please do not suggest an endorsement or partnership that does not exist. Where an organisation is named on this website, it is named for identification only.",
          ],
        },
      ],
      related: ["overview", "terms-of-use", "disclaimer", "licenses"],
    },
    {
      slug: "disclaimer",
      title: "Disclaimer",
      h1: "Website disclaimer",
      seoTitle: "Website Disclaimer (Draft)",
      description:
        "A plain-language draft disclaimer for the Zorfly website covering general information, third-party content, limits of responsibility and liability statements.",
      eyebrow: "Legal",
      lead: "This draft explains the limits of what the Zorfly website can promise about the information it contains.",
      audience: "Website visitors and their advisers",
      intent: "Understand the limits of website information",
      source: "general-guidance",
      layout: "reference",
      blocks: [
        reviewCallout("disclaimer"),
        {
          type: "text",
          heading: "General information only",
          paragraphs: [
            "The pages on this website describe Zorfly, a multi-tenant SaaS platform for assessing, training and recruiting talent, and offer general guidance on topics such as assessment design. They are provided for information. They are not professional, legal, employment or other advice, and they are not a quotation, offer or contract.",
            "Before relying on anything here for an important decision, such as how to assess candidates, take advice suited to your own circumstances.",
          ],
        },
        {
          type: "checklist",
          heading: "What this disclaimer covers",
          items: [
            "The accuracy and completeness of the information on the website.",
            "General guidance articles and how far they apply to you.",
            "Descriptions of features, which may change as the platform develops.",
            "Content and links provided by third parties.",
            "Availability of the website and the absence of interruptions or errors.",
          ],
        },
        {
          type: "cards",
          heading: "Specific points",
          items: [
            { title: "Changes without notice", body: "Content may be updated, corrected or removed. The platform you use may differ from a description on a page." },
            { title: "Third-party information", body: "Where the site links to or mentions other organisations, we do not control and are not responsible for their content or practices." },
            { title: "Assessment outcomes", body: "A platform can support assessment and learning, but how results are used and the decisions made from them rest with the company using them." },
            { title: "Availability", body: "The website is provided as available, and may occasionally be unavailable for maintenance or other reasons." },
          ],
        },
        {
          type: "text",
          heading: "Liability statements",
          paragraphs: [
            "The extent to which Zorfly accepts or excludes responsibility for loss arising from use of the website depends on applicable law and must be worded by counsel. Nothing in this disclaimer is intended to exclude liability that cannot lawfully be excluded. [Liability wording and governing law to be completed by Zorfly.]",
            "Liability in respect of the platform itself, as used by a company, is a separate matter dealt with in the customer's agreement.",
          ],
        },
        {
          type: "steps",
          heading: "If you think something is wrong",
          steps: [
            { title: "Note the page", body: "Record the page and the statement you question." },
            { title: "Tell us", body: "Send details via the contact page." },
            { title: "Confirm before relying", body: "For any point that matters to your decision, ask us to confirm it in writing." },
          ],
        },
        {
          type: "text",
          heading: "Reading the website sensibly",
          paragraphs: [
            "A disclaimer is not a reason to distrust the site. It recognises that a website describes a product at one moment in time, and that readers have different needs. Descriptions of what Zorfly does, such as Mistake Finding assessments, automated scoring and proctoring, are intended to be accurate, but your own evaluation, demo and agreement are what you should rely on for a purchasing decision.",
            "If a particular statement matters to you, ask us to confirm it in writing. That is the most reliable way to turn a general description into something you can depend on.",
          ],
        },
        {
          type: "table",
          heading: "Website information and what to rely on",
          columns: ["Type of information", "How to treat it"],
          rows: [
            ["Description of platform capabilities", "A summary; confirm specifics in a demo or in writing"],
            ["General guidance and advice pages", "Starting points to adapt to your own circumstances"],
            ["Pricing", "Not published; nothing on the site is an offer or quotation"],
            ["Links to other organisations", "Outside our control; check them yourself"],
            ["Legal drafts such as this one", "Pending review; not final until bracketed items are completed"],
          ],
        },
        {
          type: "text",
          heading: "Guidance pages and professional judgement",
          paragraphs: [
            "Some pages offer general advice, for instance on writing assessment questions or reviewing results fairly. This advice reflects common practice, not a guarantee of any outcome, and it is not written for your organisation. Employment, equality and data protection rules differ between places, so seek advice suited to where you operate before using any assessment in decisions about people.",
            "Likewise, when a company uses the platform to assess staff or candidates, it remains responsible for how it designs tests, how it interprets results and what it decides as a result. Zorfly provides the software; the choices belong to the organisation using it.",
          ],
        },
      ],
      related: ["overview", "terms-of-use", "notices", "dpa"],
    },
    {
      slug: "licenses",
      title: "Software licences",
      h1: "Software licensing and third-party notices",
      seoTitle: "Software Licences and Open Source Notices (Draft)",
      description:
        "How Zorfly will publish its software licensing information, third-party software notices and open source disclosures, and what the register will contain.",
      eyebrow: "Legal",
      lead: "This page explains how software licensing information and third-party notices will be presented. The register itself is published here when completed.",
      audience: "Legal, procurement and engineering teams",
      intent: "Understand how licensing and open source information will be disclosed",
      source: "general-guidance",
      layout: "reference",
      blocks: [
        reviewCallout("licensing page"),
        {
          type: "callout",
          heading: "Engineering review also required",
          body: "The register of third-party components and their licences must be compiled and checked by the engineering team, then reviewed by counsel. No component or licence is listed on this page because none has yet been verified for publication.",
        },
        {
          type: "text",
          heading: "Why this information matters",
          paragraphs: [
            "Modern software is built from many components, some written by the company and some by others. Each third-party component comes with a licence setting out what may be done with it, and some licences ask that a notice be shown to users. Publishing that information shows respect for the authors and helps customers' own supplier checks.",
            "The Zorfly platform is a multi-tenant SaaS service accessed through a browser, so customers do not install it. How licences apply to a hosted service can differ from distributed software, which is one reason counsel should review the final wording.",
          ],
        },
        {
          type: "table",
          heading: "Planned structure of the register",
          columns: ["Column", "What it will state"],
          rows: [
            ["Component", "The name of the third-party software"],
            ["Version", "The version in use, where relevant"],
            ["Licence", "The licence under which it is used"],
            ["Source", "Where the original work and licence text can be found"],
            ["Notice", "Any attribution or copyright wording the licence requires"],
          ],
        },
        {
          type: "steps",
          heading: "How the register will be prepared",
          steps: [
            { title: "Inventory", body: "Engineering lists the components used by the website and platform." },
            { title: "Identify licences", body: "Each component's licence is identified from its source, not assumed." },
            { title: "Review", body: "Counsel checks that obligations, such as attribution, are met." },
            { title: "Publish and maintain", body: "The register is published here and updated as components change. [Review cycle to be set by Zorfly.]" },
          ],
        },
        {
          type: "checklist",
          heading: "Asking a licensing question now",
          intro: "Until the register is published, you can ask us directly. It helps to say:",
          items: [
            "Which component or area of the product concerns you.",
            "Whether you need a full list or an answer on one point.",
            "Why you need it, for example a supplier or security review.",
          ],
        },
        {
          type: "text",
          heading: "What this page will not say",
          paragraphs: [
            "This page will not claim that software is free of obligations, that every component has been audited, or that a particular licence applies, unless that has been verified and documented. It will also not make security claims. Its purpose is narrow: to disclose which third-party components are used and under which licences.",
            "Where a component's licence requires its full text to be reproduced, the register can link to or include that text. Where a licence imposes conditions on the company, those conditions are for counsel and engineering to track, and customer questions about them can be raised through the contact page.",
            "Customers who need the register for their own records, for example when reviewing a supplier, should say so when they ask, so that it can be supplied in a form that suits their review.",
          ],
        },
        {
          type: "cards",
          heading: "Categories the register may need to cover",
          intro: "Which of these apply must be established by engineering. None is asserted here.",
          items: [
            { title: "Website components", body: "Software used to build and serve the public website." },
            { title: "Platform components", body: "Software used inside the hosted application at app.zorfly.com." },
            { title: "Development tools", body: "Tools used to build the product that may carry their own notices." },
            { title: "Content and assets", body: "Fonts, icons, images or other assets that have their own licence terms." },
          ],
        },
        {
          type: "text",
          heading: "Open source in plain terms",
          paragraphs: [
            "Open source software is software whose source code is shared under a licence that lets others use it, usually with conditions. Some licences are permissive and ask mainly for attribution. Others attach conditions to how modified or combined software is shared. Because the conditions differ, each component needs to be checked individually; it is not safe to treat open source as a single category.",
            "When the register is published, readers will be able to see which components are used and the licence for each. If your organisation requires a software bill of materials or similar document as part of a supplier review, ask for it through the contact page, and we will say what can be provided.",
          ],
        },
      ],
      related: ["overview", "notices", "terms-of-use", "dpa"],
    },
    {
      slug: "dpa",
      title: "Data Processing Agreement",
      h1: "Data Processing Agreements: what they are and how to request one",
      seoTitle: "Data Processing Agreement (DPA) Information (Draft)",
      description:
        "A general explanation of Data Processing Agreements, the roles of controller and processor, and how a company can ask Zorfly about its DPA arrangements.",
      eyebrow: "Legal",
      lead: "A Data Processing Agreement sets out how a service provider handles personal data for a customer. This page explains the idea and how to ask Zorfly about it.",
      audience: "Customers' legal, privacy and procurement teams",
      intent: "Understand DPAs and request Zorfly's",
      source: "general-guidance",
      layout: "reference",
      blocks: [
        reviewCallout("data processing page"),
        {
          type: "text",
          heading: "What a DPA is",
          paragraphs: [
            "A Data Processing Agreement is a contract between an organisation that decides why and how personal data is handled and a provider that handles it on that organisation's behalf. Data protection laws in many places require such a contract where one party processes personal data for another.",
            "Zorfly is a multi-tenant SaaS platform in which each company works in a fully isolated workspace. When a company assesses its people or candidates there, personal data such as names and results may be involved, so customers often ask how it is governed.",
          ],
        },
        {
          type: "cards",
          heading: "Roles in general terms",
          intro: "The names of roles vary between laws. Which role Zorfly holds in a given situation must be confirmed by counsel.",
          items: [
            { title: "Controller", body: "The organisation that decides the purposes and means of handling personal data. A customer company is often in this position for data about its own people and candidates." },
            { title: "Processor", body: "An organisation that handles personal data on the controller's instructions. A service provider may act in this role for customer data." },
            { title: "Sub-processor", body: "A further provider engaged by the processor. Any list must be confirmed by Zorfly; none is stated here." },
          ],
        },
        {
          type: "checklist",
          heading: "What a DPA typically covers",
          items: [
            "The subject matter, duration and purpose of the handling.",
            "The types of personal data and the people they relate to.",
            "That the processor acts only on the customer's documented instructions.",
            "Confidentiality duties for people with access to the data.",
            "Security measures and how breaches are reported.",
            "Rules on using sub-processors and on transfers between countries.",
            "Help with requests from individuals about their data.",
            "Return or deletion of data when the service ends.",
            "Audit and information rights.",
          ],
        },
        {
          type: "steps",
          heading: "How to ask Zorfly about a DPA",
          intro: "We make no claim here that a standard executed template is available. Ask, and we will say what exists.",
          steps: [
            { title: "Contact us", body: "Use the company contact page and say you are asking about a Data Processing Agreement." },
            { title: "Describe your situation", body: "State your organisation, the jurisdictions relevant to you and whether you have your own template." },
            { title: "Discuss and agree", body: "Terms are discussed directly with Zorfly and agreed in writing. [Process and terms to be confirmed by Zorfly's legal counsel.]" },
          ],
        },
        {
          type: "text",
          heading: "What this page does not do",
          paragraphs: [
            "This page is explanatory. It is not a DPA, does not create obligations and does not describe Zorfly's actual security or data practices beyond the verified fact that company data is isolated at database level and access is role- and permission-based. Specific commitments belong in the agreement itself.",
          ],
        },
        {
          type: "text",
          heading: "Preparing before you ask",
          paragraphs: [
            "A request goes faster if you have thought about what you need. Check whether your organisation has its own standard DPA, because many do, and bring it. Identify who in your team will review it, and note any questions about where data is handled or who else may receive it. Zorfly must answer those from confirmed facts, not from assumption.",
            "It also helps to separate questions about the public website, which are covered by the privacy policy, from questions about data in a company workspace, which belong in the agreement and any DPA. Keeping them apart avoids confusion and speeds up review on both sides.",
          ],
        },
        {
          type: "table",
          heading: "Questions customers commonly raise",
          intro: "These are prompts for your own review. Answers must come from Zorfly in writing.",
          columns: ["Topic", "Question to ask"],
          rows: [
            ["Roles", "Which role does Zorfly hold for the data in our workspace?"],
            ["Sub-processors", "Does Zorfly use any, and how would we be told of changes?"],
            ["Location", "Where is our data handled, and are there transfers between countries?"],
            ["Security", "What measures apply, and how would an incident be reported to us?"],
            ["Individuals' rights", "How would a request from a candidate or employee be handled?"],
            ["End of service", "What happens to our data when the agreement ends?"],
          ],
        },
        {
          type: "text",
          heading: "Isolation is not the whole answer",
          paragraphs: [
            "It is verified that every company on the platform has complete database-level data isolation and role- and permission-based access. That is a useful fact for a privacy review, but it is not a substitute for a DPA, which deals with obligations, instructions and accountability, not only with how data is separated.",
            "A sound DPA review therefore looks at both: how the service is built and what the parties have agreed. Ask us for the former in a demo conversation and the latter through the process above.",
          ],
        },
      ],
      related: ["overview", "privacy-policy", "disclaimer", "licenses"],
    },
  ],
};
