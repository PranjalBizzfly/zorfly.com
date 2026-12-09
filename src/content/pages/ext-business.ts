import type { CategoryKey, PageContent } from "@/content/types";

const legalReview = (what: string) => ({
  type: "callout" as const,
  heading: "Legal review required before publication",
  body: `This ${what} is a plain-language draft. It must be reviewed by Zorfly's legal counsel before publication. Specific terms, such as rates, payment schedules and governing jurisdiction, are to be completed by the company and are deliberately not stated here.`,
});

const base: Partial<Record<CategoryKey, PageContent[]>> = {
  vendors: [
    {
      slug: "overview",
      title: "Vendors overview",
      h1: "Working with Zorfly as a vendor",
      seoTitle: "Vendors and Suppliers at Zorfly",
      description:
        "How Zorfly approaches its vendor ecosystem: what suppliers should expect, where registration and requirements are explained, and how to start a conversation.",
      eyebrow: "Vendors",
      lead: "This section is for businesses that would like to supply products or services to Zorfly. It explains how vendor relationships are intended to work and where to begin.",
      audience: "Prospective suppliers and service providers",
      intent: "Understand how to become a Zorfly supplier",
      source: "general-guidance",
      layout: "reference",
      blocks: [
        {
          type: "text",
          heading: "What this section covers",
          paragraphs: [
            "Zorfly is a multi-tenant SaaS platform for assessing, training and recruiting talent, built around Mistake Finding Assessment Test software. Like any software company, it relies on outside organisations for services that sit around the product.",
            "The vendor pages explain how a business can introduce itself, what a supplier should expect to be asked, and the kind of standards a buyer normally sets. We have not published a supplier directory, a list of categories we buy from, or purchasing volumes, and nothing here should be read as a commitment to buy.",
          ],
        },
        {
          type: "cards",
          heading: "Where to go next",
          items: [
            { title: "Become a vendor", body: "How registration is expected to work and what details a supplier should have ready." },
            { title: "Requirements", body: "The sort of eligibility, documentation and compliance conditions suppliers are usually asked to meet." },
            { title: "Policies", body: "A draft framework of supplier standards and purchasing conditions, pending legal review." },
          ],
        },
        {
          type: "checklist",
          heading: "Is this the right page for you",
          items: [
            "You provide a service or product that a software company might purchase.",
            "You can describe your business, its ownership and its experience clearly.",
            "You are comfortable being asked for evidence of the claims you make.",
            "You want a supplier relationship rather than a reseller or referral arrangement, which are covered under partners and affiliates.",
          ],
        },
        {
          type: "callout",
          heading: "What the company must supply",
          body: "Zorfly's procurement contact route, any supplier categories it wishes to publish, and its formal onboarding steps are not yet confirmed. Until they are published here, the contact page is the single route for introductions.",
        },
        {
          type: "text",
          heading: "How to start",
          paragraphs: [
            "Use the contact page to introduce your business. A short, specific message works best: what you offer, who you have supplied before in general terms, and why you think it is relevant to a company that runs assessments and recruitment tools.",
          ],
        },
      ],
      faqs: [
        { q: "Does Zorfly have a public supplier list?", a: "Not at present. Supplier information is published here when available." },
        { q: "Is there a fee to register as a vendor?", a: "No fee is stated on this website. Any commercial terms would be agreed directly and are not published here." },
        { q: "Where do resellers and referrers go?", a: "Reseller-style relationships are covered under partners, and referral arrangements under affiliates." },
      ],
      related: ["become-a-vendor", "requirements", "policies"],
      cta: { label: "Contact Zorfly", href: "/company/contact" },
    },
    {
      slug: "become-a-vendor",
      title: "Become a vendor",
      h1: "How to apply to become a Zorfly vendor",
      seoTitle: "Become a Vendor: Registration Process Explained",
      description:
        "A plain explanation of how a supplier can introduce itself to Zorfly: the details usually requested, the likely stages, and how to make first contact today.",
      eyebrow: "Vendor registration",
      lead: "There is no online vendor form on this site. This page explains the usual registration process and how to start a conversation through the contact page.",
      audience: "Businesses wishing to supply Zorfly",
      intent: "Register as a supplier",
      source: "general-guidance",
      layout: "workflow",
      blocks: [
        {
          type: "steps",
          heading: "The registration process in outline",
          intro: "Supplier onboarding at software companies tends to follow a similar path. Zorfly's own process will be confirmed when the company publishes it.",
          steps: [
            { title: "Make first contact", body: "Send a short introduction through the contact page, saying what you supply and what you would like to discuss." },
            { title: "Share business details", body: "Expect to be asked who you are as a legal entity, where you operate, and who the right contact is for commercial and technical questions." },
            { title: "Provide supporting documents", body: "A buyer will usually want written evidence of what you state, such as company registration details, relevant qualifications and insurance where applicable." },
            { title: "Review and clarification", body: "The buyer may ask follow-up questions or request references. Quick, honest answers help." },
            { title: "Agreement", body: "If both sides wish to proceed, terms are agreed in writing before any work begins." },
          ],
        },
        {
          type: "text",
          heading: "Why there is no form here",
          paragraphs: [
            "A web form implies somewhere reliable for the information to go, and a team to read it. We would rather route you to the contact page, where a message reaches a real inbox, than offer a form that implies a process we have not published.",
            "That also keeps you in control of what you share early on. A first message does not need attachments or confidential detail.",
          ],
        },
        {
          type: "checklist",
          heading: "Information worth having ready",
          items: [
            "Your legal business name and the country where it is registered.",
            "A clear description of the product or service you supply.",
            "A named contact with a business email address.",
            "Evidence of relevant qualifications or experience.",
            "Any standards or compliance statements you already hold, with documents to back them.",
            "Two or three references you are permitted to share.",
          ],
        },
        {
          type: "callout",
          heading: "What the company must supply",
          body: "Zorfly must confirm who handles supplier introductions, the documents it requires, and how long review takes. None of these are stated here because none has been verified.",
        },
      ],
      faqs: [
        { q: "How do I start the application?", a: "Contact Zorfly through the contact page, introducing your business and what you supply." },
        { q: "Should I attach documents to my first message?", a: "Not necessarily. Introduce yourself first and send documents when they are asked for." },
        { q: "How long does review take?", a: "We have no verified timescale to publish. Ask when you make contact." },
      ],
      related: ["overview", "requirements", "policies"],
      cta: { label: "Start via the contact page", href: "/company/contact" },
    },
    {
      slug: "requirements",
      title: "Vendor requirements",
      h1: "Supplier requirements and onboarding conditions",
      seoTitle: "Vendor Requirements: Eligibility and Documents",
      description:
        "The categories of eligibility, documentation and compliance conditions a software company typically asks suppliers to meet, and how Zorfly will publish its own.",
      eyebrow: "Requirements",
      lead: "Suppliers are usually assessed on who they are, what they can evidence and how they will work. This page sets out those categories without inventing thresholds.",
      audience: "Prospective suppliers preparing documentation",
      intent: "Know what a supplier must satisfy",
      source: "general-guidance",
      layout: "guide",
      blocks: [
        {
          type: "text",
          heading: "How to read this page",
          paragraphs: [
            "Zorfly has not published numerical thresholds, minimum turnover, insurance values or named standards for suppliers, and we will not guess at them. What follows describes the areas a buyer normally examines, so that you can prepare.",
            "Where Zorfly's own requirement exists it will be published here when available. Until then, treat any requirement as something to confirm in writing.",
          ],
        },
        {
          type: "table",
          heading: "Areas a buyer usually examines",
          columns: ["Area", "What is typically asked", "Why it matters"],
          rows: [
            ["Eligibility", "Legal status, ownership and ability to contract", "Confirms who is accountable"],
            ["Qualifications", "Relevant experience, skills and credentials", "Shows capability for the work"],
            ["Documentation", "Registration papers, insurance, references", "Lets claims be checked"],
            ["Compliance", "Applicable laws and any standards you hold", "Reduces regulatory exposure"],
            ["Data handling", "How you treat information you may see", "Zorfly's platform keeps each company's data isolated, so suppliers must respect confidentiality"],
          ],
        },
        {
          type: "checklist",
          heading: "Onboarding conditions to expect",
          items: [
            "Written agreement before work starts.",
            "Confidentiality obligations for anything you see in the course of work.",
            "Named responsibility for each deliverable.",
            "Notice if your circumstances change, for instance a change of ownership.",
            "Willingness to be reviewed again from time to time.",
          ],
        },
        {
          type: "callout",
          heading: "What the company must supply",
          body: "Zorfly must define its actual eligibility criteria, the standards it requires, and any approved-supplier procedure. Add them here once confirmed.",
        },
        {
          type: "text",
          heading: "Making your case",
          paragraphs: [
            "Be precise. A claim such as a standard or qualification is only useful with evidence behind it, and any claim you cannot support is better left out. Buyers value suppliers who say plainly what they cannot do.",
          ],
        },
      ],
      faqs: [
        { q: "What turnover or size must a supplier have?", a: "No such threshold has been published, so none is stated." },
        { q: "Do I need a particular certification?", a: "Zorfly has not named required certifications. Ask when you make contact." },
      ],
      related: ["overview", "become-a-vendor", "policies"],
      cta: { label: "Ask about requirements", href: "/company/contact" },
    },
    {
      slug: "policies",
      title: "Vendor policies",
      h1: "Vendor policy framework and purchasing conditions",
      seoTitle: "Vendor Policies and Supplier Standards (Draft)",
      description:
        "A draft framework of the topics supplier policies normally cover, including standards, ethics and purchasing conditions, pending legal review by Zorfly.",
      eyebrow: "Vendor policies",
      lead: "This draft describes the matters a supplier policy normally addresses. Specific terms are left for the company to complete.",
      audience: "Suppliers and procurement reviewers",
      intent: "Read supplier standards and purchasing conditions",
      source: "general-guidance",
      layout: "reference",
      blocks: [
        legalReview("vendor policy page"),
        {
          type: "text",
          heading: "Purpose of this draft",
          paragraphs: [
            "A vendor policy tells a supplier what is expected of it and what it can expect in return. This page lists the topics such a policy normally covers. It is a framework, not a contract, and it does not bind either party.",
          ],
        },
        {
          type: "cards",
          heading: "Topics a supplier policy usually covers",
          items: [
            { title: "Supplier standards", body: "Quality of work, honesty in statements made, and responsiveness when problems arise." },
            { title: "Ethical requirements", body: "Lawful and fair conduct, avoidance of conflicts of interest, and no improper inducements." },
            { title: "Purchasing conditions", body: "How orders are placed, approved and recorded. Payment schedules are to be completed by the company." },
            { title: "Confidentiality", body: "Treating any information seen in the course of work as confidential." },
            { title: "Subcontracting", body: "Whether and how a supplier may pass work to others, which usually needs written consent." },
            { title: "Ending the relationship", body: "How either side may stop, and what happens to work in progress. Notice periods are to be completed." },
          ],
        },
        {
          type: "table",
          heading: "Items left for the company to complete",
          columns: ["Item", "Status"],
          rows: [
            ["Legal entity and address", "To be completed"],
            ["Payment terms", "To be completed"],
            ["Governing law and jurisdiction", "To be completed"],
            ["Dispute process", "To be completed"],
          ],
        },
        {
          type: "text",
          heading: "Raising a concern",
          paragraphs: [
            "If you are a supplier and believe a purchasing decision or conduct was unfair, say so through the contact page. A concern stated in writing, with the facts, is the easiest to look into.",
          ],
        },
      ],
      related: ["overview", "become-a-vendor", "requirements"],
      cta: { label: "Contact Zorfly", href: "/company/contact" },
    },
  ],
  affiliates: [
    {
      slug: "overview",
      title: "Affiliates overview",
      h1: "The Zorfly affiliate programme",
      seoTitle: "Zorfly Affiliate Programme Overview",
      description:
        "What an affiliate relationship with Zorfly involves, how referrals generally work, and where programme details will be published once confirmed by the company.",
      eyebrow: "Affiliates",
      lead: "Affiliates recommend a product to people who may need it. This page explains the general idea and the state of Zorfly's programme honestly.",
      audience: "Bloggers, consultants and communities in HR, training and assessment",
      intent: "Learn whether an affiliate programme suits you",
      source: "general-guidance",
      layout: "usecase",
      blocks: [
        {
          type: "text",
          heading: "What an affiliate does",
          paragraphs: [
            "An affiliate points an audience to a product and, in many programmes, is rewarded when that introduction leads to a customer. Zorfly is a multi-tenant SaaS platform for assessing, training and recruiting talent, with a focus on Mistake Finding Assessment Test software, so natural audiences include people who write about hiring, workplace training and quality of written work.",
            "Zorfly has not published commission rates, tracking methods or payout terms, and none is stated here. Programme details will be published here when available.",
          ],
        },
        {
          type: "cards",
          heading: "Programme pages",
          items: [
            { title: "Join", body: "How an application is expected to work and what to prepare." },
            { title: "Terms", body: "A draft framework of programme conditions, pending legal review." },
          ],
        },
        {
          type: "callout",
          heading: "What the company must supply",
          body: "Zorfly must confirm whether the programme is open, what the commission structure is, how referrals are tracked, and who may take part. Until then, interested people should use the contact page.",
        },
        {
          type: "checklist",
          heading: "Who tends to do well as an affiliate",
          items: [
            "People with an established, relevant audience rather than a general one.",
            "Writers who explain products accurately and disclose their relationship.",
            "Consultants who already advise on assessment, training or recruitment.",
            "Communities that value a considered recommendation over a hard sell.",
          ],
        },
        {
          type: "text",
          heading: "Honest promotion",
          paragraphs: [
            "Good affiliate work depends on trust. Describe the product only as Zorfly describes itself, avoid promising results, and make clear when a link benefits you. Those habits protect your audience and your reputation.",
          ],
        },
      ],
      faqs: [
        { q: "What commission does Zorfly pay?", a: "No commission has been published. Terms will be confirmed directly if a programme opens." },
        { q: "Can I apply now?", a: "Use the contact page to register interest. No automated application exists on this site." },
        { q: "How is it different from a partnership?", a: "Partnerships involve closer collaboration; affiliates simply refer." },
      ],
      related: ["join", "terms"],
      cta: { label: "Register interest", href: "/company/contact" },
    },
    {
      slug: "join",
      title: "Join as an affiliate",
      h1: "Applying to become a Zorfly affiliate",
      seoTitle: "Join the Affiliate Programme: How to Apply",
      description:
        "How affiliate applications generally work: what details to prepare, which promotional channels to describe, and how to register interest with Zorfly today.",
      eyebrow: "Affiliate application",
      lead: "There is no sign-up form on this page. It explains what a typical affiliate application involves so you can prepare and make contact.",
      audience: "Prospective affiliates",
      intent: "Apply to be an affiliate",
      source: "general-guidance",
      layout: "guide",
      blocks: [
        {
          type: "checklist",
          heading: "Prepare before you write to us",
          items: [
            "Your name or organisation and a business email address.",
            "The website, newsletter, channel or community through which you would promote.",
            "A short description of your audience and why Zorfly fits it.",
            "Your intended promotional methods, described honestly.",
            "Confirmation that you will disclose the relationship to your audience.",
          ],
        },
        {
          type: "steps",
          heading: "What happens after you make contact",
          steps: [
            { title: "Introduce yourself", body: "Write through the contact page, mentioning that you are interested in the affiliate programme." },
            { title: "Describe your channels", body: "Applicants are normally asked to explain where and how they will promote, and to share examples of their existing work." },
            { title: "Review", body: "The company considers whether the channel is a good fit. Criteria have not been published." },
            { title: "Agree terms", body: "If accepted, programme terms are shared in writing before any promotion begins." },
          ],
        },
        {
          type: "text",
          heading: "Choosing channels sensibly",
          paragraphs: [
            "Reviewers usually prefer channels where the audience has a genuine need. An article comparing approaches to workplace proofreading tests, or a newsletter about hiring practice, suits this product better than a general coupon site.",
            "Be ready to say which channels you will not use. Applicants who set their own limits come across as dependable.",
          ],
        },
        {
          type: "callout",
          heading: "What the company must supply",
          body: "Zorfly must confirm whether applications are currently open, who reviews them, and how long a decision takes. This page does not collect applications or personal data of any kind.",
        },
      ],
      faqs: [
        { q: "Where do I send my application?", a: "Through the contact page. This site has no application form." },
        { q: "Do I need a large audience?", a: "No threshold has been published. Relevance matters more than size to most programmes." },
      ],
      related: ["overview", "terms"],
      cta: { label: "Contact Zorfly", href: "/company/contact" },
    },
    {
      slug: "terms",
      title: "Affiliate terms",
      h1: "Affiliate programme terms (draft framework)",
      seoTitle: "Affiliate Programme Terms: Draft Framework",
      description:
        "A plain-language framework of the topics affiliate terms normally cover, including referrals, commission rules and promotional limits, pending legal review.",
      eyebrow: "Affiliate terms",
      lead: "These are the subjects affiliate terms usually address. The figures and legal details are left for Zorfly to complete.",
      audience: "Applicants and affiliates reviewing conditions",
      intent: "Read programme conditions",
      source: "general-guidance",
      layout: "reference",
      blocks: [
        legalReview("affiliate terms page"),
        {
          type: "table",
          heading: "Subjects the terms should settle",
          columns: ["Subject", "What the terms normally say"],
          rows: [
            ["Eligibility", "Who may take part and who may not"],
            ["Referral requirements", "What counts as a valid referral and how it is recorded"],
            ["Commission rules", "How reward is calculated and when it is earned. Rates are to be completed by the company"],
            ["Payment", "When and how payment is made. Schedule to be completed by the company"],
            ["Promotional restrictions", "Methods that are not allowed"],
            ["Termination", "How either party may end the arrangement"],
          ],
        },
        {
          type: "text",
          heading: "Promotional conduct",
          paragraphs: [
            "Terms of this kind commonly require that promotion is truthful, that the affiliate does not describe the product beyond what the company has stated, and that the commercial relationship is disclosed to the audience.",
            "They also commonly prohibit misleading claims, impersonating the company, and any method that would breach advertising or privacy law.",
          ],
        },
        {
          type: "checklist",
          heading: "Questions to ask before accepting any terms",
          items: [
            "How is a referral attributed to me, and what happens in a dispute?",
            "What happens to commission if a customer cancels or is refunded?",
            "Can the programme change, and with how much notice?",
            "Which law governs the agreement?",
          ],
        },
        {
          type: "callout",
          heading: "Why numbers are absent",
          body: "No commission rate, cookie period, minimum payout or payment date appears on this page because none has been verified. Do not rely on third-party claims about them.",
        },
      ],
      related: ["overview", "join"],
      cta: { label: "Ask about terms", href: "/company/contact" },
    },
  ],
  careers: [
    {
      slug: "overview",
      title: "Careers",
      h1: "Careers at Zorfly",
      seoTitle: "Careers at Zorfly: How Recruitment Will Work",
      description:
        "Information on careers at Zorfly: no vacancies are listed here, how recruitment will be handled, and practical advice for applying to software roles.",
      eyebrow: "Careers",
      lead: "We are not listing vacancies on this page. Here is how to get in touch and how to apply well when roles are published.",
      audience: "Job seekers interested in a software company",
      intent: "Find out about working at Zorfly",
      source: "general-guidance",
      layout: "guide",
      blocks: [
        {
          type: "callout",
          heading: "Current position",
          body: "No vacancies, salaries, benefits or team details have been confirmed for publication. Roles will be published here when available. Nothing on this page is an offer or a promise of employment.",
        },
        {
          type: "text",
          heading: "What Zorfly does",
          paragraphs: [
            "Zorfly is a multi-tenant SaaS platform for assessing, training and recruiting talent, specialising in Mistake Finding Assessment Test software. Anyone who applies should understand that focus: attention to detail, clear communication and care for correctness are central to the product.",
          ],
        },
        {
          type: "steps",
          heading: "How recruitment will work",
          intro: "The company has not published its process. This is the usual shape of hiring at a software business.",
          steps: [
            { title: "Roles are published", body: "Vacancies would appear on this page with a description and a way to apply." },
            { title: "Application", body: "You send a CV or profile and a short note about why the role interests you." },
            { title: "Conversations", body: "One or more discussions, which may include a practical exercise relevant to the role." },
            { title: "Decision", body: "The company responds and, if successful, makes a written offer." },
          ],
        },
        {
          type: "checklist",
          heading: "Applying well to a software company",
          items: [
            "Read the role description and answer what it actually asks.",
            "Proofread everything you send. For a company built around spotting errors, this matters.",
            "Show examples of finished work rather than listing duties.",
            "Be ready to explain decisions you made and what you would do differently.",
            "Ask your own questions about the work.",
          ],
        },
        {
          type: "text",
          heading: "Getting in touch",
          paragraphs: [
            "If you would like to be considered for future roles, write through the contact page and say what kind of work you do. We cannot promise a reply on timing, but your message will reach the company.",
          ],
        },
      ],
      faqs: [
        { q: "Are there any open roles?", a: "None is listed on this website at present." },
        { q: "Can I send a speculative application?", a: "You can write through the contact page. No process for handling them has been published." },
        { q: "What benefits does Zorfly offer?", a: "None is stated because none has been confirmed for publication." },
      ],
      cta: { label: "Contact Zorfly", href: "/company/contact" },
    },
  ],
  news: [
    {
      slug: "overview",
      title: "News",
      h1: "Zorfly news and announcements",
      seoTitle: "Zorfly News: Announcements and Milestones",
      description:
        "Where Zorfly will publish company announcements, product updates, partnerships and milestones, and what to do while no news items are available.",
      eyebrow: "News",
      lead: "This is the home for Zorfly announcements. No items are published yet, and we would rather say so than fill the page.",
      audience: "Customers, prospects, partners and journalists",
      intent: "Find Zorfly company news",
      source: "general-guidance",
      layout: "reference",
      blocks: [
        {
          type: "text",
          heading: "What will appear here",
          paragraphs: [
            "When there is something worth reporting, it will be published here with a date. We have no verified announcements, partnerships or milestones to list today, so none are shown.",
            "Zorfly is a multi-tenant SaaS platform for assessing, training and recruiting talent. Product changes that affect how people use it are the sort of item we expect to cover.",
          ],
        },
        {
          type: "table",
          heading: "Types of announcement",
          columns: ["Type", "What it would cover"],
          rows: [
            ["Company", "Organisational developments and milestones"],
            ["Product", "New or changed capabilities of the platform"],
            ["Partnerships", "Agreed collaborations, once both sides are ready to say so"],
            ["Events", "Appearances and webinars, published under their own sections"],
          ],
        },
        {
          type: "checklist",
          heading: "How to judge any news item",
          items: [
            "Is it dated, and does it say who is announcing it?",
            "Does it distinguish what is available now from what is planned?",
            "Are claims supported by something you can check?",
            "Is it published on Zorfly's own site or only quoted elsewhere?",
          ],
        },
        {
          type: "callout",
          heading: "What the company must supply",
          body: "Zorfly must supply approved announcement text, dates and any partner consent before an item is published. Nothing should be added without that sign-off.",
        },
      ],
      faqs: [
        { q: "Why is there no news?", a: "Nothing verified has been approved for publication yet." },
        { q: "Where can I find product updates?", a: "They will be published here when available." },
        { q: "I am a journalist. Who do I ask?", a: "See the media page for the route to contact the company." },
      ],
      cta: { label: "Media enquiries", href: "/media" },
    },
  ],
  media: [
    {
      slug: "overview",
      title: "Media",
      h1: "Media information for journalists",
      seoTitle: "Media Centre: Press Information for Journalists",
      description:
        "Information for journalists covering Zorfly: how to request comment, which facts are verified, and where press releases and brand assets will be published.",
      eyebrow: "Media",
      lead: "If you are writing about Zorfly, this page tells you what is confirmed and how to reach the company.",
      audience: "Journalists, analysts and bloggers",
      intent: "Get press information and contact Zorfly",
      source: "verified",
      layout: "guide",
      blocks: [
        {
          type: "text",
          heading: "About Zorfly, in verified terms",
          paragraphs: [
            "Zorfly is a multi-tenant SaaS platform for assessing, training and recruiting talent. It is specifically designed as Mistake Finding Assessment Test software, and its tests can evaluate common workplace errors: grammatical, spelling, formatting and attention-to-detail mistakes.",
            "Companies work in fully isolated workspaces. The platform includes automated scoring, anti-cheating controls and webcam proctoring, and the same proctored assessments can be extended to recruitment through public application links.",
          ],
        },
        {
          type: "callout",
          heading: "What is not yet published",
          body: "No press releases, approved logos, brand guidelines, media kit, executive biographies or company statistics have been supplied for publication. They will be published here when available. Please do not use third-party copies of the brand as official assets.",
        },
        {
          type: "steps",
          heading: "Making a media enquiry",
          steps: [
            { title: "State your outlet and deadline", body: "A clear deadline helps the company decide whether it can respond." },
            { title: "Ask specific questions", body: "Specific questions can be answered accurately, and the company may decline to answer what it cannot yet confirm." },
            { title: "Use the media contact route", body: "Write via the media contact page." },
            { title: "Check quotes", body: "Ask to confirm any statement attributed to the company before publication." },
          ],
        },
        {
          type: "checklist",
          heading: "Facts you can rely on, and those you cannot",
          items: [
            "Reliable: the product description above.",
            "Not published: customer names, user numbers, funding and revenue.",
            "Not published: company history, location and team.",
            "When in doubt, ask rather than infer.",
          ],
        },
      ],
      faqs: [
        { q: "Is there a downloadable media kit?", a: "Not at present. It will be published here when available." },
        { q: "Can I use the Zorfly logo?", a: "Ask first, using the media contact page, until official assets are published." },
      ],
      cta: { label: "Contact the media team", href: "/contact/media" },
    },
  ],
  investors: [
    {
      slug: "overview",
      title: "Investors",
      h1: "Investor information",
      seoTitle: "Investor Relations: What Zorfly Publishes",
      description:
        "What an investor page normally publishes, how to read financial disclosures critically, and how Zorfly handles investor enquiries while nothing is yet published.",
      eyebrow: "Investors",
      lead: "No financial results, presentations or announcements for investors have been published. This page explains what will belong here and how to ask questions.",
      audience: "Prospective investors, analysts and advisers",
      intent: "Find investor information on Zorfly",
      source: "general-guidance",
      layout: "reference",
      blocks: [
        {
          type: "callout",
          heading: "Nothing financial is stated here",
          body: "Zorfly has not supplied financial figures, ownership information, funding history or forecasts for publication, and none appears on this site. Nothing here is investment advice or an invitation to invest.",
        },
        {
          type: "cards",
          heading: "What this section will hold when available",
          items: [
            { title: "Financial updates", body: "Results and commentary, with the period and basis of preparation stated." },
            { title: "Announcements", body: "Material developments, published in full and dated." },
            { title: "Presentations", body: "Slides prepared for investors, with a date on each." },
            { title: "Company information", body: "Who owns and runs the business, once the company chooses to say." },
          ],
        },
        {
          type: "text",
          heading: "What we can say about the business",
          paragraphs: [
            "Zorfly is a multi-tenant SaaS platform for assessing, training and recruiting talent, with a specific focus on Mistake Finding Assessment Test software. It also includes a Master Panel through which platform operators manage tenants, plans and billing. Those are descriptions of the product, not of its financial performance.",
          ],
        },
        {
          type: "checklist",
          heading: "Reading investor disclosures critically",
          items: [
            "Check the date and the period each figure covers.",
            "Look for the basis of preparation, and whether figures are audited.",
            "Be wary of growth claims without a stated baseline.",
            "Separate facts from forecasts and ambition.",
            "Ask what is missing, not only what is shown.",
          ],
        },
        {
          type: "text",
          heading: "Asking a question",
          paragraphs: [
            "Write through the contact page, saying who you are and what you want to know. The company may not be able to answer everything, and it should not be expected to share confidential information.",
          ],
        },
      ],
      faqs: [
        { q: "Is Zorfly raising money?", a: "We have no verified statement to make on this." },
        { q: "Where will results be published?", a: "Here, when available." },
      ],
      cta: { label: "Contact Zorfly", href: "/company/contact" },
    },
  ],
  sustainability: [
    {
      slug: "overview",
      title: "Sustainability",
      h1: "Sustainability at Zorfly",
      seoTitle: "Sustainability: Our Approach and What We Publish",
      description:
        "An honest account of what Zorfly can currently say about sustainability, what a credible sustainability page should contain, and how to ask the company questions.",
      eyebrow: "Sustainability",
      lead: "Zorfly has not published environmental commitments or targets. This page says plainly what is and is not stated, and what you should expect from any such page.",
      audience: "Customers, procurement teams and the curious",
      intent: "Understand Zorfly's sustainability position",
      source: "general-guidance",
      layout: "guide",
      blocks: [
        {
          type: "text",
          heading: "Where we stand",
          paragraphs: [
            "We have no verified emissions data, targets, offsets or environmental certifications to report, so we make no sustainability claims. A claim without evidence does more harm than silence.",
            "What we can describe is a product design point: Zorfly is software delivered as a service, and each company works in an isolated workspace. That is a description of architecture and does not imply an environmental benefit.",
          ],
        },
        {
          type: "checklist",
          heading: "What a credible sustainability page contains",
          items: [
            "Specific commitments with a date and a measure.",
            "Figures for the past period, and how they were calculated.",
            "An honest account of what has not been achieved.",
            "Named standards, only where the company holds them.",
            "A contact route for questions.",
          ],
        },
        {
          type: "callout",
          heading: "What the company must supply",
          body: "Any initiative, target, measurement or policy must come from Zorfly and be verified before it appears here. Published here when available.",
        },
        {
          type: "steps",
          heading: "Questions a customer might ask any software supplier",
          steps: [
            { title: "Where is the service hosted?", body: "Ask the supplier directly; this site does not state it." },
            { title: "Is there a sustainability policy?", body: "Ask for it in writing and check its date." },
            { title: "What is measured?", body: "Distinguish measured outcomes from intentions." },
          ],
        },
      ],
      faqs: [
        { q: "Is Zorfly carbon neutral?", a: "No such claim is made." },
        { q: "How do I raise a question?", a: "Through the contact page." },
      ],
      cta: { label: "Ask a question", href: "/company/contact" },
    },
  ],
  esg: [
    {
      slug: "overview",
      title: "ESG",
      h1: "Environmental, social and governance information",
      seoTitle: "ESG at Zorfly: Disclosures and How to Read Them",
      description:
        "What ESG disclosures cover, how to read them with care, and what Zorfly can truthfully say today about its approach, with no ratings or targets claimed.",
      eyebrow: "ESG",
      lead: "ESG covers how a company affects the environment, treats people and is run. Zorfly has not published ESG commitments, ratings or policies.",
      audience: "Procurement teams, analysts and investors",
      intent: "Understand Zorfly's ESG disclosures",
      source: "general-guidance",
      layout: "reference",
      blocks: [
        {
          type: "table",
          heading: "The three areas and where Zorfly stands",
          columns: ["Area", "What disclosures usually cover", "Zorfly today"],
          rows: [
            ["Environmental", "Energy, emissions, resource use", "No commitments or data published"],
            ["Social", "Employees, customers, communities", "No programmes or figures published"],
            ["Governance", "Oversight, accountability, ethics", "See the governance page"],
          ],
        },
        {
          type: "text",
          heading: "What we can describe",
          paragraphs: [
            "Zorfly's platform gives companies isolated workspaces and role- and permission-based access, and keeps each company's data separated at database level. These are product features that relate to how customer information is handled. They are not an ESG rating, an audit result or a compliance claim.",
            "We hold no ESG ratings and cite no external standards.",
          ],
        },
        {
          type: "checklist",
          heading: "Reading ESG statements with care",
          items: [
            "Look for measured results rather than values statements.",
            "Check that the reporting period and scope are stated.",
            "Treat ratings as one opinion, and find out who issued them.",
            "Note whether policies are enforced or only aspirational.",
          ],
        },
        {
          type: "callout",
          heading: "What the company must supply",
          body: "Zorfly must provide any ESG policy, measurement or commitment, with evidence, before it is published here.",
        },
      ],
      faqs: [
        { q: "Does Zorfly have an ESG rating?", a: "None is published." },
        { q: "Can I request ESG documents?", a: "Ask through the contact page. We cannot promise any exist." },
      ],
      cta: { label: "Contact Zorfly", href: "/company/contact" },
    },
  ],
  csr: [
    {
      slug: "overview",
      title: "CSR",
      h1: "Corporate social responsibility",
      seoTitle: "Corporate Social Responsibility at Zorfly",
      description:
        "How Zorfly approaches corporate social responsibility: no community projects or charitable activity is claimed, with guidance on evaluating CSR claims.",
      eyebrow: "CSR",
      lead: "Corporate social responsibility is about what a company gives back and how it treats those around it. Zorfly has no verified activities to report yet.",
      audience: "Community groups, customers and charities",
      intent: "Learn about Zorfly's community engagement",
      source: "general-guidance",
      layout: "usecase",
      blocks: [
        {
          type: "text",
          heading: "An honest starting point",
          paragraphs: [
            "No community projects, donations, volunteering or partnerships with charities have been supplied for publication. We would rather leave this page short than describe activity that has not happened.",
          ],
        },
        {
          type: "cards",
          heading: "Areas CSR pages usually address",
          items: [
            { title: "Community engagement", body: "Working with the places and people around the business." },
            { title: "Charitable activity", body: "Giving of money, time or skills, with who benefits stated." },
            { title: "Responsible conduct", body: "Treating staff, suppliers and customers fairly." },
            { title: "Skills and learning", body: "Sharing knowledge. This is an area where a learning-focused company may one day contribute." },
          ],
        },
        {
          type: "callout",
          heading: "What the company must supply",
          body: "Zorfly must name any project, partner, amount or beneficiary before it is mentioned here. Published here when available.",
        },
        {
          type: "checklist",
          heading: "Testing a CSR claim",
          items: [
            "Is the beneficiary named?",
            "Is the contribution described in concrete terms?",
            "Is it ongoing, or a single announcement?",
            "Did the beneficiary agree to be mentioned?",
          ],
        },
        {
          type: "text",
          heading: "Proposing something",
          paragraphs: [
            "If you represent a community organisation or charity and think a collaboration would make sense, write through the contact page and describe the aim. We cannot promise a particular response.",
          ],
        },
      ],
      faqs: [
        { q: "Does Zorfly donate to charity?", a: "No such activity is stated here." },
        { q: "How can a charity approach Zorfly?", a: "Through the contact page." },
      ],
      cta: { label: "Contact Zorfly", href: "/company/contact" },
    },
  ],
  governance: [
    {
      slug: "overview",
      title: "Governance",
      h1: "Corporate governance at Zorfly",
      seoTitle: "Governance: Oversight, Accountability and Policies",
      description:
        "What corporate governance covers, how to assess a company's framework, and what Zorfly can say today about oversight, with no board or committee structures claimed.",
      eyebrow: "Governance",
      lead: "Governance is how a company is directed and held to account. Zorfly has not published a governance framework, and this page explains what one would show.",
      audience: "Customers, investors and regulators",
      intent: "Understand how Zorfly is governed",
      source: "general-guidance",
      layout: "feature",
      blocks: [
        {
          type: "text",
          heading: "What we are able to say",
          paragraphs: [
            "No board members, committees, codes of conduct or decision-making procedures have been supplied for publication, and we do not describe any here.",
            "On the product side, Zorfly provides role- and permission-based access throughout the platform, with audit logs available to platform operators in the Master Panel. Those are product capabilities that support accountability inside a customer's own workspace. They do not describe how Zorfly itself is governed.",
          ],
        },
        {
          type: "cards",
          heading: "Elements of a governance framework",
          items: [
            { title: "Oversight", body: "Who reviews the work of management, and how often." },
            { title: "Accountability", body: "Who answers for decisions and what happens when things go wrong." },
            { title: "Decision making", body: "Which decisions need approval and from whom." },
            { title: "Policies", body: "Written rules on conduct, conflicts and the handling of concerns." },
          ],
        },
        {
          type: "checklist",
          heading: "How to assess a company's governance",
          items: [
            "Are responsibilities named rather than implied?",
            "Is there a route for raising concerns, and is it protected?",
            "Are policies dated and reviewed?",
            "Is disclosure consistent across the company's pages?",
          ],
        },
        {
          type: "callout",
          heading: "What the company must supply",
          body: "Zorfly must supply its governance structure and policies, and approve their wording, before they are published here.",
        },
      ],
      faqs: [
        { q: "Who sits on Zorfly's board?", a: "No such information is published." },
        { q: "How can I raise a concern?", a: "Use the contact page. A dedicated route may be published here when available." },
      ],
      cta: { label: "Contact Zorfly", href: "/company/contact" },
    },
  ],
};

type Extra = PageContent["blocks"];
const t = (heading: string, ...paragraphs: string[]) => ({ type: "text" as const, heading, paragraphs });

const extras: Record<string, Extra> = {
  "vendors/overview": [
    t("What a good supplier relationship looks like",
      "The best supplier relationships are dull in the right ways: requirements are written down, deliveries arrive as described, and problems are raised early rather than late. A software company that sells assessment tools depends on that reliability, because its own customers expect the platform to behave consistently.",
      "For a supplier, that means being clear about scope. Say what is included, what is not, and what you need from the buyer to deliver. Vague promises are the most common cause of disputes, and they are easy to avoid at the start."),
    t("What this section does not do",
      "These pages do not advertise open tenders, set out pricing for suppliers, or name organisations Zorfly already works with. They also do not replace a contract. A conversation that begins on the contact page may lead nowhere, or to a written agreement; either outcome is normal, and no obligation arises from reading or from writing to us."),
  ],
  "vendors/become-a-vendor": [
    t("Common mistakes in supplier applications",
      "The weakest introductions are either too long or too thin. A long message that attaches every brochure the supplier owns tells the reader very little. A one-line message that says only that you would like to work together gives them nothing to act upon.",
      "Aim instead for a short paragraph on what you supply, one on who you have worked with in general terms, and one on what you are asking for. Check names, spellings and links before sending; a company whose product is built around spotting mistakes will notice them."),
    t("After you have made contact",
      "Keep a record of what you send and when. If you have not heard back, a single polite follow-up is reasonable, but repeated messages rarely help. Because Zorfly has not published a response time, we cannot say how long to wait, and it is fair to ask in your first message what the expected timescale is."),
  ],
  "vendors/requirements": [
    t("Preparing evidence",
      "For each requirement area, ask yourself what document would convince a stranger. A registration certificate answers the question of legal status. A reference from a named contact answers the question of past performance. A written description of how you handle confidential information answers the question of data care, though it should be an accurate description of what you really do.",
      "Out-of-date documents are a frequent problem. Check expiry dates on insurance and similar papers before you send them."),
    t("Requirements can change",
      "Expectations rise as a buyer grows or as laws change, so a supplier approved once may be asked for more later. Treat onboarding as the start of a relationship rather than a hurdle that is cleared once. Where the company publishes its own requirements here, those will take precedence over the general descriptions on this page."),
  ],
  "vendors/policies": [
    t("How the policy would be applied",
      "A policy is only useful if it is applied consistently. In practice that means the same standards for every supplier of a similar kind, decisions that can be explained, and a record of what was agreed. Suppliers should be able to ask which standard a decision was based on.",
      "Because this page is a draft, none of its text should be quoted as Zorfly's final position."),
    t("Ethical expectations in plain terms",
      "Ethical clauses typically ask suppliers not to offer gifts or favours to influence a decision, to disclose any personal relationship with a decision-maker, to treat their own staff lawfully, and to be honest about their capacity. They are not onerous for a reputable business, and they protect both sides.",
      "Buyers also have duties. They should not demand free work as a condition of consideration, nor disclose a supplier's confidential information to a competitor."),
  ],
  "affiliates/overview": [
    t("Affiliates compared with other routes",
      "An affiliate recommends and is rewarded for outcomes. A partner works more closely with the company, perhaps combining services. A reseller sells on its own account. A vendor supplies the company. Each relationship has different obligations, and mixing them up is a common source of confusion.",
      "If your interest is in a closer collaboration rather than simple referral, the partners contact route is more appropriate than this section."),
    t("Questions to settle before promoting anything",
      "Before you recommend any product, you should know how a referral is recorded, what you may and may not say, and what happens if your audience has a problem. A responsible affiliate also knows the product well enough to answer questions honestly, which is why we suggest reading the public pages about the platform first."),
  ],
  "affiliates/join": [
    t("Writing a convincing introduction",
      "Reviewers read many messages. The ones that stand out are specific: they name the channel, describe the audience in a sentence, and explain the connection to assessment, training or recruitment. They do not exaggerate reach or promise outcomes.",
      "Include a link to something you have already published so that the reviewer can see your standards. Avoid attachments in a first message."),
    t("What to expect in return",
      "We have no verified commission, payment schedule or tracking method to describe. If the programme is open, those will be shared in writing, and you should read them before promoting. Never begin promotion on the assumption of terms that have not been confirmed."),
  ],
  "affiliates/terms": [
    t("Reading the terms in plain language",
      "Programme terms look long but turn on a few questions. What is a valid referral? When is reward earned, and can it be taken back? What may you say, and what is forbidden? Can either side end the arrangement, and on what notice? If you can answer those four questions after reading, you have understood the essentials.",
      "Pay particular attention to clauses that allow the company to change terms, and to how you would be told of a change."),
    t("Data and privacy in referrals",
      "Referral programmes often involve information about the people referred. Terms should say who is responsible for that information and what the affiliate may not do with it, such as sending unsolicited messages. Specific wording is for the company's legal counsel to settle."),
  ],
  "careers/overview": [
    t("What working on this product might involve",
      "A platform with assessment, learning, recruitment, reporting and access control spans many kinds of work: building and testing software, designing clear interfaces, writing support material, and helping customers. Which of these roles will exist is for the company to decide, and none is promised here.",
      "If you are early in your career, concentrate on building evidence of what you can do. A small project that you finished and can explain is worth more than a long list of tools."),
    t("A note on fairness in hiring",
      "Zorfly's own recruitment tooling emphasises structured, comparable assessment. Applicants should reasonably expect any selection process to be consistent and respectful, and to ask for adjustments if they need them. We cannot describe the company's actual hiring practice, because it has not been published, but you are entitled to ask about it at any stage."),
  ],
  "news/overview": [
    t("How announcements will be written",
      "Each item should say what has changed, who it affects and from when. Language should be plain and free of superlatives, and anything not yet available should be labelled as planned rather than described as if it existed.",
      "Where a statement depends on another organisation, such as a partnership, it should be published only with that organisation's agreement."),
    t("Following developments in the meantime",
      "Until news is published, the product pages remain the best account of what Zorfly does. If you need confirmation of a specific point for your own work, whether as a customer, a partner or a reporter, write through the contact page and state exactly what you need to know."),
  ],
  "media/overview": [
    t("Using Zorfly's name and descriptions",
      "When describing Zorfly, stay within the verified description above. Avoid adding figures, customer names or claims of leadership that the company has not made. If you quote the company, quote it exactly and in context.",
      "If you are reviewing the software itself, tell us; whether a demonstration can be arranged is for the company to decide."),
    t("What the company may be unable to share",
      "Some questions will go unanswered, such as those about customers, finances or plans not yet announced. A declined question is not evidence of anything. Companies at an early stage often have little they are ready to confirm, and an honest reply that something is not yet confirmed is better than a guess."),
  ],
  "investors/overview": [
    t("What investors usually look for",
      "Investors generally want to understand the problem a company addresses, who pays, how revenue is earned, and who runs the business. None of those answers is published here, and we do not offer them in outline, because anything stated without verification would mislead.",
      "A serious enquiry will in any case be handled through direct conversation, under suitable confidentiality, rather than through a public page."),
    t("Disclosure principles we intend to follow",
      "When material is published here, it should be dated, complete enough to be understood, and consistent with what is said elsewhere. Forward-looking statements should be labelled as such. Corrections should be visible rather than quietly made. These are principles, not a regulatory commitment."),
  ],
  "sustainability/overview": [
    t("Why we are cautious",
      "Environmental claims draw close scrutiny, and rightly so. Statements such as green or responsible mean little without a measure behind them. We prefer to publish nothing than to publish something we cannot support.",
      "If and when the company has measurements or commitments, they will be set out with their scope, period and method, and updated on a stated schedule."),
    t("What responsible practice could cover for a software business",
      "Typical topics include the efficiency of hosting arrangements, the working life of devices, travel, procurement choices and the clarity of reporting. They are listed to show what a thorough page might address, not to suggest Zorfly has acted on any of them.",
      "Readers who need information for a supplier questionnaire should ask for it directly and note which answers are documented."),
  ],
  "esg/overview": [
    t("Why ESG questions arrive in procurement",
      "Many organisations now ask suppliers to complete ESG questionnaires. Answers can be useful, but only if they are accurate and sourced. A blank is more honest than an invented answer, and a buyer should treat any enthusiastic answer without evidence with the same caution.",
      "If your questionnaire has specific questions, send them through the contact page. We cannot promise a full response."),
    t("Connecting ESG to product features, carefully",
      "Some product features touch on social and governance topics: role-based access limits who can see what, and results and reviews can be handled consistently. Those matters concern how a customer uses the platform and are decided by the customer. They are not statements about Zorfly's own ESG performance, and should not be quoted as such."),
  ],
  "csr/overview": [
    t("Why we do not list projects",
      "A page of charitable activity is only worth reading if it is true and current. We have nothing verified to list, so we describe no donations, volunteering, sponsorships or community groups. When that changes, each activity will be named with its date and what was given.",
      "We would also avoid presenting routine business practice as social contribution."),
    t("Where a learning company might contribute",
      "The company works in assessment and training, so contributions of knowledge, such as practical guidance on writing clearly or checking work carefully, could one day make sense. That is a possibility, not a plan, and no such programme exists today."),
  ],
  "governance/overview": [
    t("Why governance matters to customers",
      "Customers entrust a supplier with information about their employees and candidates. They reasonably want to know who is accountable, how decisions are reviewed and how concerns are handled. A published framework helps them judge that, and the absence of one is itself worth noting.",
      "We have not yet published such a framework, and we would rather say so than imply one."),
    t("Governance inside a customer workspace",
      "Within the platform, customers can use role- and permission-based access so that the right people see the right things, and reviews and results follow a defined process. How a customer sets those up is its own governance matter. Zorfly's tools support it, but the policy decisions belong to the customer."),
  ],
};

const more: Record<string, Extra> = {
  "vendors/requirements": [
    t("A worked way to self-assess",
      "Before writing to us, list each requirement area from the table and mark it as evidenced, partly evidenced or not evidenced. Be strict with yourself. Where something is partly evidenced, decide whether to close the gap first or to say plainly that you are still working on it. That small exercise saves time on both sides and shows the reader that you take the process seriously.",
      "If an area does not apply to your business, say why, rather than leaving it blank."),
  ],
  "vendors/policies": [
    t("Reading this draft alongside other pages",
      "Supplier policies sit beside the requirements page, which describes what a supplier must show, and the registration page, which describes how to begin. Read the three together. Where they seem to disagree, treat the more cautious reading as correct and ask in writing.",
      "Nothing here changes the terms of any agreement that you sign separately, and any signed agreement would take priority over this summary."),
  ],
  "affiliates/overview": [
    t("Setting realistic expectations",
      "Referral income depends on audience trust, the fit of the product and the time you invest. Nobody should assume a result, and we do not suggest one. People who do well tend to treat promotion as a long-term editorial choice, updating what they write as the product and their audience change.",
      "If a programme opens, read its terms before you plan around it."),
  ],
  "affiliates/join": [
    t("Disclosure and good practice",
      "Whatever the terms eventually say, laws and advertising codes in many places expect a clear statement when you are rewarded for a recommendation. Put it where readers will see it, in plain words, near the link rather than hidden in a footer. It costs nothing and it builds credibility.",
      "Keep your descriptions of Zorfly accurate, and correct them promptly if the product changes."),
  ],
  "affiliates/terms": [
    t("Why placeholders are better than guesses",
      "A draft that quotes a rate or a payment date which later turns out to be wrong creates real problems for people who relied on it. This page therefore describes each subject and leaves values for the company to complete. When the programme terms are final, they will replace this framework in full.",
      "In the meantime, do not treat any figure that you see elsewhere as official unless it is confirmed to you in writing."),
  ],
  "careers/overview": [
    t("Questions worth asking an employer",
      "Whichever company you consider, ask how the role will be measured, who you would work with, how feedback is given and how people progress. A thoughtful employer will welcome the questions. For a role at Zorfly, nothing has been published about these matters, so ask them directly if you make contact.",
      "You should also feel free to ask how your application data will be handled and how long it will be kept."),
  ],
  "news/overview": [
    t("Corrections and updates",
      "If an item is later found to be wrong or out of date, the intention is to correct it visibly and say what changed, rather than to remove it silently. Readers who spot an error can report it through the contact page.",
      "News items will be written for readers outside the company, so jargon will be explained and internal project names avoided."),
  ],
  "media/overview": [
    t("Background for explainers and reviews",
      "Because the platform is built around mistake finding, a useful angle for writers is how organisations check attention to detail in practice: proofreading tests, document review and exercises that ask people to find faults in images or videos. These are general topics rather than Zorfly claims.",
      "When you need Zorfly's own position on a point, ask for it specifically so that what you print is attributable and accurate."),
  ],
  "investors/overview": [
    t("Questions an analyst might send",
      "Useful questions are narrow and answerable, such as which information the company intends to publish and how often, or how it would describe its product in a sentence. Broad requests for a forecast or a valuation are unlikely to be answered here. State your name, your organisation and your purpose in the first message so the company can respond in the right way."),
  ],
  "sustainability/overview": [
    t("How to treat third-party statements",
      "You may find sustainability claims about software companies in directories, review sites and comparison tables. Treat any claim about Zorfly that does not appear on this website, or in writing from the company, as unverified. If you spot an inaccurate statement, let us know through the contact page so that it can be addressed."),
  ],
  "esg/overview": [
    t("What will be published, and how",
      "If Zorfly later publishes ESG material, it should state the scope, the period covered, the method used and the date of the last review. Policies should be given in full rather than summarised, and any external standard should be named only if the company actually holds or follows it.",
      "Until then, this page will stay short, and the absence of data should be read as absence, not as a hidden positive."),
  ],
  "csr/overview": [
    t("Responsibility starts with the basics",
      "Before any charitable activity, a responsible company pays its suppliers on time, treats staff fairly, tells customers the truth about its product and handles information with care. Those basics are easier to judge than a donation, and they matter more day to day. This page makes no claim about how Zorfly performs against them, and invites you to judge by your own experience of dealing with us."),
  ],
  "governance/overview": [
    t("Raising governance questions",
      "If you have a specific question, such as who is accountable for a particular decision or how complaints are handled, write through the contact page and say what you are trying to establish. A precise question is more likely to receive a useful answer than a request for everything. A dedicated route for concerns about conduct will be published under the speak-up section when available."),
  ],
};

const more2: Record<string, Extra> = {
  "affiliates/join": [
    t("If you are not accepted",
      "Not every application will fit, and a refusal is not a judgement on your work. Programmes often decline channels that overlap with existing arrangements or that sit outside the product's audience. If you are declined, you may ask for the reason and apply again when your circumstances change. Keep your own records of what you were told, since nothing on this page creates a right to join."),
  ],
  "affiliates/terms": [
    t("Changes and notice",
      "Terms that can change without notice put the affiliate at a disadvantage, so it is reasonable to ask how updates are communicated and whether you may leave without penalty if you disagree with them. Keep a copy of the version you accepted, with its date, so that any later dispute can be resolved by reference to the words that applied at the time."),
  ],
  "news/overview": [
    t("For partners and customers",
      "If your organisation is named in an announcement, you should expect to have seen and agreed the wording beforehand. If you believe you have been described inaccurately, tell us through the contact page and we will look at it promptly. Mentions of third parties will be kept factual and brief, and will not suggest an endorsement unless one has been given."),
  ],
  "media/overview": [
    t("Images and logos",
      "Screenshots of the live product, logos and other brand material should not be reproduced as if they were officially supplied unless the company has confirmed that they are. Where the company later publishes approved assets, usage notes will accompany them. Until that happens, ask before publishing anything that shows the interface or the brand, so that what appears is current and approved."),
  ],
  "investors/overview": [
    t("Confidentiality and conduct",
      "Information given to a prospective investor in confidence should stay confidential, and information published here is public for everyone at the same time. We do not intend to give any one reader an advantage over another through this page. If you are unsure whether something you have been told is public, ask before you rely on it."),
  ],
  "sustainability/overview": [
    t("What may be published later",
      "If the company decides to publish, we would expect a short statement of approach, followed by dated measures and a named contact. Early reports are often modest, and that is acceptable if they are accurate. The value of a sustainability page lies in whether its claims can be checked, and how plainly it admits what has not yet been done."),
  ],
  "esg/overview": [
    t("Supplier assessments and questionnaires",
      "If your organisation needs Zorfly to complete a questionnaire, send it in full, state the deadline, and say how the answers will be used. Where a question asks for data we have not published, the honest answer may be that it is not available. We would rather give that answer than a guess that you later find was wrong."),
  ],
  "csr/overview": [
    t("Learning from other organisations",
      "When you evaluate any company's social responsibility, look for consistency over several years instead of one headline gesture. Ask who decides what is supported, whether staff are involved, and whether results are reported honestly, including when something did not work. Those questions apply equally to Zorfly, and we welcome them."),
  ],
  "governance/overview": [
    t("Documents that may follow",
      "A full governance page might in time include a statement of how decisions are made, a conduct policy, a conflicts-of-interest policy and a description of how risks are reviewed. Each would be published only once approved, with a date. They are listed so that readers know what to look for, not as a statement that these documents exist today."),
  ],
};

more2["sustainability/overview"].push(
  t("Customers with their own commitments",
    "Many organisations have environmental commitments of their own and ask suppliers to support them. If that applies to you, tell us which information you need and in what form. We will say what we can confirm and what we cannot, and you can then decide whether it meets your needs."),
);
more2["esg/overview"].push(
  t("Keeping expectations proportionate",
    "ESG expectations of a young software supplier should be proportionate to its size and stage. A short, accurate statement is worth more than a long document of aspirations. We would encourage readers to ask for what matters to their decision, and to be sceptical of anything that sounds impressive but cannot be traced to evidence."),
);
more2["csr/overview"].push(
  t("Staying in touch",
    "Community groups sometimes need an answer quickly, and we cannot promise one. A message that explains who you are, what you need and by when allows the company to reply honestly, even if the reply is that it cannot help. Please do not read silence from this page as a lack of interest."),
);
more2["governance/overview"].push(
  t("Reading governance as a customer",
    "When you assess any supplier, compare what its governance page says with how it behaves in practice: whether it answers questions directly, corrects errors openly and keeps promises on small matters. Those habits are the best evidence of sound governance, and we hope to be judged by them."),
);

const more3: Record<string, Extra> = {
  "vendors/overview": [
    {
      type: "table",
      heading: "Supplier, partner, affiliate or reseller",
      intro: "People often write to the wrong section. This comparison describes the general difference between the relationships, not Zorfly's contracts.",
      columns: ["Relationship", "Main idea", "Where to start"],
      rows: [
        ["Vendor or supplier", "You provide goods or services that the company buys", "This section, then the contact page"],
        ["Partner", "You work alongside the company, for example by combining services", "The partners contact route"],
        ["Affiliate", "You recommend the product and may be rewarded for referrals", "The affiliates section"],
        ["Customer", "You use the platform for assessment, learning or recruitment", "The demo or sales routes"],
      ],
    },
    {
      type: "steps",
      heading: "What a sensible first conversation covers",
      steps: [
        { title: "Scope", body: "What you would deliver, and what you would not. Written scope prevents most later disagreement." },
        { title: "Evidence", body: "What you can show about past work, qualifications and how you operate." },
        { title: "Confidentiality", body: "How you would treat anything you see. The platform keeps each company's data isolated, so a supplier should never expect access to customer information." },
        { title: "Next step", body: "Who will reply, by when, and what happens if either side decides not to proceed." },
      ],
    },
  ],
  "vendors/become-a-vendor": [
    {
      type: "table",
      heading: "Who is responsible for what",
      columns: ["Stage", "Supplier's part", "Company's part (to be confirmed)"],
      rows: [
        ["Introduction", "Send a clear, brief message", "Acknowledge and route it"],
        ["Details", "Provide accurate business information", "State which documents are needed"],
        ["Review", "Answer follow-up questions promptly", "Explain the outcome"],
        ["Agreement", "Read and understand written terms", "Provide those terms in writing"],
      ],
    },
    {
      type: "cards",
      heading: "Points to settle early",
      items: [
        { title: "Who can sign", body: "Know who in your organisation has authority to agree terms, and say so." },
        { title: "Who to contact", body: "Name one person for commercial matters and, if different, one for delivery." },
        { title: "Confidential material", body: "Mark anything sensitive, and ask how it will be stored before you send it." },
        { title: "Conflicts", body: "Disclose any relationship with the company's staff or customers that might affect a decision." },
      ],
    },
  ],
  "vendors/requirements": [
    {
      type: "steps",
      heading: "A preparation routine",
      steps: [
        { title: "Gather the basics", body: "Registration details, ownership, a contact and a description of what you supply." },
        { title: "Match evidence to claims", body: "For each statement you make about quality or standards, find a document that supports it." },
        { title: "Check currency", body: "Dates on insurance, licences and references. Out-of-date papers weaken a good application." },
        { title: "Write a short cover note", body: "Explain anything that does not apply to you, and anything you cannot yet evidence." },
      ],
    },
    {
      type: "cards",
      heading: "Things that rarely help an application",
      items: [
        { title: "Unsupported superlatives", body: "Words such as leading or best without evidence invite doubt." },
        { title: "Bulk attachments", body: "Every document you own, sent unasked, hides the ones that matter." },
        { title: "Silence about limits", body: "If you cannot meet a condition, say so. It is better than being found out." },
      ],
    },
  ],
  "vendors/policies": [
    {
      type: "checklist",
      heading: "Questions a supplier may reasonably ask",
      intro: "These are questions to put to the company, because the draft cannot answer them.",
      items: [
        "Which version of the policy applies to my agreement, and how will I be told of changes?",
        "How are purchasing decisions approved and recorded?",
        "What is the process if I disagree with a decision or a payment?",
        "How is my confidential information stored and who can see it?",
        "How can either side end the relationship, and on what notice?",
        "Which law and which courts or forum would apply?",
      ],
    },
    {
      type: "cards",
      heading: "What a finished policy should add",
      items: [
        { title: "Named owner", body: "A role responsible for keeping the policy current." },
        { title: "Date and version", body: "So that readers know which text applied at a given time." },
        { title: "Plain structure", body: "Short headings, defined terms and no hidden conditions." },
      ],
    },
  ],
  "affiliates/overview": [
    {
      type: "steps",
      heading: "How a referral relationship usually runs",
      steps: [
        { title: "Application", body: "You describe your channel and audience." },
        { title: "Acceptance", body: "The company agrees written terms with you." },
        { title: "Promotion", body: "You recommend the product within the rules set out." },
        { title: "Referral", body: "A person you introduced becomes a customer, and the introduction is recorded by a method the company defines." },
        { title: "Reward", body: "Any reward is calculated and paid under the agreed terms." },
      ],
    },
    {
      type: "table",
      heading: "Questions and where they are answered",
      columns: ["Question", "Answer today"],
      rows: [
        ["How much is commission?", "Not published"],
        ["How are referrals tracked?", "Not published"],
        ["Is the programme open?", "Ask through the contact page"],
        ["What may I say about the product?", "Only what the public product pages say"],
      ],
    },
  ],
  "affiliates/join": [
    {
      type: "table",
      heading: "Examples of promotional channels and how a reviewer may see them",
      intro: "This is general guidance and not an approval list.",
      columns: ["Channel", "Reviewer's likely question"],
      rows: [
        ["Blog or articles", "Is the content relevant to hiring, training or assessment, and is it accurate?"],
        ["Newsletter", "Who subscribes, and did they agree to receive recommendations?"],
        ["Community or forum", "Do the rules of that community allow referral links?"],
        ["Consulting practice", "How will you disclose the relationship to clients?"],
        ["Video or podcast", "How will disclosure be made clearly in the content itself?"],
      ],
    },
    {
      type: "cards",
      heading: "Signs of a good fit",
      items: [
        { title: "Relevant audience", body: "People who actually make decisions about testing or training staff." },
        { title: "Editorial care", body: "Content that is proofread and factually sound, which suits a product about catching mistakes." },
        { title: "Transparency", body: "A habit of disclosing commercial relationships without being asked." },
      ],
    },
  ],
  "affiliates/terms": [
    {
      type: "steps",
      heading: "How a dispute over a referral would normally be handled",
      steps: [
        { title: "Raise it in writing", body: "Describe the referral, the date and what you expected." },
        { title: "Provide records", body: "Share links, messages or tracking evidence you hold." },
        { title: "Company review", body: "The company checks its own records and explains its decision." },
        { title: "Escalation", body: "The terms should say what happens next. That process is to be completed by the company." },
      ],
    },
    {
      type: "cards",
      heading: "Promotional behaviour usually restricted",
      items: [
        { title: "Misleading claims", body: "Promising results or features the company has not stated." },
        { title: "Impersonation", body: "Presenting yourself as the company or as an official representative." },
        { title: "Unsolicited messages", body: "Sending bulk messages in breach of marketing or privacy rules." },
        { title: "Confusing links", body: "Using wording or design that hides that a link is a referral." },
      ],
    },
  ],
  "careers/overview": [
    {
      type: "cards",
      heading: "Preparing your materials",
      items: [
        { title: "CV or profile", body: "Short, accurate and written for the role. Lead with what is most relevant to the role." },
        { title: "Cover note", body: "Two or three paragraphs on why this work and what you would bring." },
        { title: "Work samples", body: "Finished pieces that you can discuss, with your own contribution made clear." },
        { title: "References", body: "People who agree in advance to speak about you." },
      ],
    },
    {
      type: "table",
      heading: "What is and is not published",
      columns: ["Topic", "Status"],
      rows: [
        ["Open vacancies", "None listed"],
        ["Salary and benefits", "Not published"],
        ["Team size and locations", "Not published"],
        ["Recruitment process", "General outline only, above"],
        ["Contact route", "The contact page"],
      ],
    },
  ],
  "news/overview": [
    {
      type: "steps",
      heading: "How an item would be prepared for publication",
      steps: [
        { title: "Draft", body: "A short factual account of what has changed." },
        { title: "Verify", body: "Every claim checked against what the company can support." },
        { title: "Approve", body: "Sign-off by the company, and by any third party named." },
        { title: "Publish and date", body: "Posted here with the date, and corrected openly if needed." },
      ],
    },
    {
      type: "cards",
      heading: "What this page will not contain",
      items: [
        { title: "Rumour", body: "Plans that have not been confirmed." },
        { title: "Invented statistics", body: "Figures without a source and a period." },
        { title: "Borrowed claims", body: "Statements from other sites that the company has not checked." },
      ],
    },
  ],
  "media/overview": [
    {
      type: "table",
      heading: "What journalists commonly ask for, and the current position",
      columns: ["Request", "Position"],
      rows: [
        ["Press releases", "None published; will appear here when available"],
        ["Logos and brand assets", "Not yet published; ask first"],
        ["Company facts and figures", "Only the product description above is verified"],
        ["Spokesperson", "Ask through the media contact page"],
        ["Product demonstration", "Ask; no arrangement is promised"],
      ],
    },
    {
      type: "cards",
      heading: "Topics where the product gives useful context",
      items: [
        { title: "Workplace errors", body: "Tests can look at grammatical, spelling, formatting and attention-to-detail mistakes." },
        { title: "Proctoring", body: "Webcam proctoring and anti-cheating controls support assessments." },
        { title: "Recruitment", body: "The same proctored assessments can be used through public application links." },
      ],
    },
  ],
  "investors/overview": [
    {
      type: "table",
      heading: "Investor topics and the current position",
      columns: ["Topic", "Position"],
      rows: [
        ["Financial results", "Not published"],
        ["Ownership and funding", "Not published"],
        ["Presentations", "None available"],
        ["Announcements", "None available; see the news page when items exist"],
        ["Product description", "Available on the product pages"],
      ],
    },
    {
      type: "steps",
      heading: "How a serious enquiry might proceed",
      steps: [
        { title: "Introduce yourself", body: "Who you are, whom you represent and what you want to understand." },
        { title: "Agree what can be shared", body: "Confidential material is normally shared only under an agreement." },
        { title: "Receive information", body: "In writing, with dates and the basis of any figures." },
        { title: "Take your own advice", body: "Independent financial and legal advice should always be sought." },
      ],
    },
  ],
  "sustainability/overview": [
    {
      type: "table",
      heading: "Sustainability topics and what is published",
      columns: ["Topic", "Published by Zorfly today"],
      rows: [
        ["Emissions data", "None"],
        ["Targets and commitments", "None"],
        ["Environmental certifications", "None claimed"],
        ["Supplier expectations", "None"],
        ["Contact for questions", "The contact page"],
      ],
    },
    {
      type: "cards",
      heading: "Warning signs in sustainability claims",
      items: [
        { title: "Vague language", body: "Terms such as eco-friendly with no measure." },
        { title: "Offsets without detail", body: "Claims of neutrality that do not say what was offset and how." },
        { title: "Selective facts", body: "A single favourable figure with no context or period." },
      ],
    },
  ],
  "esg/overview": [
    {
      type: "steps",
      heading: "How to ask a supplier for ESG information",
      steps: [
        { title: "Be specific", body: "Name the topics and the form you need, rather than asking for everything." },
        { title: "Give a deadline", body: "Say when you need the answer and why." },
        { title: "Ask for sources", body: "Request documents behind any figure given." },
        { title: "Record the answer", body: "Keep what you receive with its date, and note anything not provided." },
      ],
    },
    {
      type: "cards",
      heading: "Product facts that are sometimes asked about",
      items: [
        { title: "Data isolation", body: "Each company's data is separated at database level." },
        { title: "Access control", body: "Role- and permission-based access applies throughout." },
        { title: "Audit logs", body: "Platform operators can use audit logs in the Master Panel." },
      ],
    },
  ],
  "csr/overview": [
    {
      type: "table",
      heading: "CSR topics and what is published",
      columns: ["Topic", "Position"],
      rows: [
        ["Community projects", "None published"],
        ["Donations and sponsorship", "None published"],
        ["Volunteering", "None published"],
        ["Partnerships with charities", "None published"],
        ["Enquiries", "Contact page"],
      ],
    },
    {
      type: "steps",
      heading: "How an organisation might approach us",
      steps: [
        { title: "Describe your work", body: "What you do and whom you serve." },
        { title: "Say what you are asking", body: "Money, expertise, a platform or something else." },
        { title: "Explain the benefit", body: "Who gains, and how that would be known." },
        { title: "Allow time", body: "A considered answer may take longer than an immediate one." },
      ],
    },
  ],
  "governance/overview": [
    {
      type: "table",
      heading: "Governance topics and what is published",
      columns: ["Topic", "Position"],
      rows: [
        ["Board and committees", "Not published"],
        ["Code of conduct", "Not published"],
        ["Decision-making procedures", "Not published"],
        ["Route for concerns", "Contact page now; dedicated route may follow"],
        ["Product access controls", "Described on the access control pages"],
      ],
    },
    {
      type: "cards",
      heading: "Governance at the customer level",
      items: [
        { title: "Roles", body: "Customers decide who can administer, assess and review." },
        { title: "Separation", body: "Each company works in an isolated workspace." },
        { title: "Records", body: "Audit logs are available to platform operators." },
      ],
    },
  ],
};

const more4: Record<string, Extra> = {
  "vendors/overview": [
    t("Why we describe process rather than promise outcomes",
      "Suppliers often lose time because a company implies a pipeline that does not exist. We would rather tell you that no supplier directory, tender list or procurement calendar is published, and that the contact page is the only route we can point to. That lets you decide quickly whether to invest effort in an introduction.",
      "It also means you should not read any silence as a decision. A message may simply have arrived at a time when no relevant need existed. If your offer is genuinely relevant, a short, well-judged follow-up after a reasonable interval is acceptable, and keeping your details accurate makes later contact easier."),
  ],
  "vendors/become-a-vendor": [
    t("A sample structure for a first message",
      "Start with one sentence saying who you are and what you supply. Follow with two or three sentences on the problem you solve for organisations that build or run assessments, training or recruitment tools, avoiding claims you cannot document. Then state the single thing you are asking for, such as a conversation about whether your service is relevant.",
      "Close with a business contact name and a way to reach you. Keep the whole message short enough to read at a glance. Send any longer material only when requested, and never send personal or confidential data in a first approach."),
  ],
  "vendors/requirements": [
    t("Proportionality and fairness",
      "Requirements should be proportionate to the risk of the work. A supplier of a minor service would reasonably face lighter checks than one who might handle sensitive information or whose failure could disrupt customers. If you are asked for something that seems out of proportion, you may ask why it is needed and whether an alternative would be accepted.",
      "Equally, suppliers should understand that a buyer cannot waive a requirement for one party and enforce it against another without a reason. Consistent treatment is a feature of a fair process, even when it feels demanding. The company must state its own list before you can judge whether it is proportionate."),
  ],
  "vendors/policies": [
    t("How this draft relates to the platform itself",
      "The platform keeps each customer company in a fully isolated workspace with database-level data separation and role-based access. A supplier policy is a separate matter: it concerns the relationship between Zorfly and the businesses it buys from, not the way customers use the product.",
      "Even so, the two connect in one place. Any supplier given a role that touches customer-facing systems should be bound by clear confidentiality terms and limited to what they need. Those details, including how access is granted and removed, are for the company to specify and for its counsel to approve before this page is published."),
  ],
  "affiliates/overview": [
    t("Why a considered recommendation works best",
      "Readers can tell when a recommendation is made for the sake of a link. The strongest affiliate content explains a problem first, such as how to check that staff can spot errors in documents, and then describes how a tool could help, with its limits stated. That approach respects the audience and tends to last longer than short-lived promotion.",
      "Because Zorfly is specialised software for mistake finding assessment, the clearest fit is content aimed at people who must evaluate attention to detail. General audiences with no interest in hiring or training are unlikely to benefit, and a mismatch reflects badly on everybody."),
  ],
  "affiliates/join": [
    t("What a reviewer cannot judge from your message",
      "A short introduction cannot show how you behave when something goes wrong, so be ready for questions about how you handle corrections and complaints from your audience. If a reader says your recommendation misled them, how would you respond? Having a straightforward answer, such as correcting the content and apologising, is reassuring.",
      "Likewise, think about how you would handle a change in the product or in programme terms. A dependable affiliate keeps descriptions current, removes outdated claims promptly and tells the company when something in their audience suggests a problem."),
  ],
  "affiliates/terms": [
    t("Terms that affect you most in practice",
      "Of all the clauses, those on attribution, reversal of rewards and termination tend to matter most. Attribution decides whether a referral counts. Reversal decides what happens if a customer later cancels. Termination decides whether pending rewards survive when the relationship ends.",
      "Because none of these has been decided in public, do not assume any default. When the company completes this framework, read those three clauses first and ask for clarification in writing about anything that could be read two ways. Keep the reply with your records, because it may later help to settle a disagreement."),
  ],
  "careers/overview": [
    t("How to approach an interview for a software role",
      "Prepare by learning what the company does and thinking through how your experience applies. For a product like this, be ready to talk about attention to detail: how you check your own work, what you do when you find an error late, and how you give feedback to colleagues.",
      "Prepare two or three accounts of real work, each with the problem, your part, the result and what you would change. Practical exercises, if set, are usually judged on clarity of thinking as much as on the answer. If you need adjustments for any reason, ask in advance, and ask about next steps before you leave."),
  ],
  "news/overview": [
    t("Reading company news sensibly",
      "Company announcements are written by the company, and so they naturally emphasise good news. Reading them well means noticing what is stated precisely and what is only suggested. A dated, specific change to the product is solid; a phrase such as a major milestone with no detail is not.",
      "We will aim to keep announcements specific, and to avoid describing as available something that is only planned. If you rely on an announcement for a decision, such as a purchase, confirm the detail with us directly and keep a copy of the version you read."),
  ],
  "media/overview": [
    t("What makes a request easy to answer",
      "Requests that name the publication, the angle and the deadline are easiest to handle. Questions that can be answered with a fact are quicker than invitations to comment on a trend. If you need a quotation, say so, and say how it will be used.",
      "We also suggest separating questions about the product, which can be checked against verified descriptions, from questions about the business, which may not be answerable yet. Putting them in separate paragraphs lets the company respond to what it can and say plainly what it cannot, without delaying the whole reply."),
  ],
  "investors/overview": [
    t("Reading early-stage company information",
      "Where a company is young, numbers can be small, volatile and heavily influenced by a few events, so the useful questions are often qualitative. Who needs the product, how clearly is the problem defined, and what evidence is there that customers keep using it? None of this is answered on this page, because the company has not published it.",
      "When information is published, read the basis of preparation, the dates and any caveats, and treat unaudited figures with care. If a document uses terms you do not recognise, ask what they mean rather than assuming. Independent professional advice is essential before any investment decision."),
  ],
  "sustainability/overview": [
    t("A realistic way to think about software and the environment",
      "Software has an environmental footprint through the infrastructure it runs on, the devices people use and the travel or events a company undertakes. Those factors depend on choices that the company has not described publicly, and so this page does not describe them either.",
      "What a reader can reasonably do is ask direct questions: what is measured, what is not, who is responsible, and when will it be reviewed? An honest answer may be that measurement has not started. That answer, supplied in writing, is more useful to a procurement team than a general statement of good intent."),
  ],
  "esg/overview": [
    t("Why separating the three letters helps",
      "Environmental, social and governance topics are often discussed together, but they call for different evidence. Environmental claims need measurements. Social claims need information about how people are treated. Governance claims need descriptions of structures and accountability.",
      "Reading each separately prevents a strong showing in one area from hiding a gap in another. On this site, each is currently handled with the same plain statement: nothing has been published beyond the product facts above. When the company chooses to publish more, each topic should be able to stand on its own evidence, with its own dates, scope and contact route."),
  ],
  "csr/overview": [
    t("What genuine community engagement looks like",
      "Good engagement is usually specific and local, built over time, and shaped with the people it is meant to help. It is not measured by the size of a gesture but by whether it meets a real need and continues after the announcement.",
      "Because Zorfly has nothing verified to report, this page makes no claim to that standard. If the company later takes part in a project, we would expect the description to include who benefits, what was contributed, who decided and what the company learned, including where something fell short. Until then, the sensible reading of this page is that the work has not yet begun."),
  ],
  "governance/overview": [
    t("Why plain governance statements are valuable",
      "A good governance statement answers simple questions in simple terms. Who makes the final decision on a significant matter? Who checks that the decision was sound? What happens when someone disagrees or raises a concern? Documents that answer them clearly help customers, staff and regulators alike.",
      "We recognise that this page does not yet do so. We would prefer readers to see an honest gap than to find a polished statement that cannot be verified. When the company completes its framework, the aim is to write it in the same direct way, with dates, named roles and a visible route for concerns."),
  ],
};

const moreFaqs: Record<string, { q: string; a: string }[]> = {
  "vendors/overview": [{ q: "Can I tender for work through this site?", a: "No tender process is published here. Introduce your business through the contact page." }],
  "vendors/become-a-vendor": [{ q: "Is my information stored when I read this page?", a: "This page has no form and collects nothing from you. Anything you send reaches us only when you contact us." }],
  "vendors/requirements": [
    { q: "Do requirements differ by supplier type?", a: "They normally do. Zorfly has not published categories, so ask when you make contact." },
    { q: "What if I cannot meet a requirement?", a: "Say so plainly; some conditions may be discussed, but nothing is promised here." },
  ],
  "affiliates/overview": [{ q: "Do affiliates need to buy the product?", a: "No requirement has been published. Ask when you make contact." }],
  "affiliates/join": [{ q: "Can I promote before I am accepted?", a: "No. Wait for written terms before promoting." }, { q: "Is the application free?", a: "No fee is stated here." }],
  "careers/overview": [{ q: "Do I need experience with assessment software?", a: "No requirement is published. Roles will state their own needs." }],
  "news/overview": [{ q: "Can I subscribe to updates?", a: "No subscription is offered here at present." }],
  "media/overview": [{ q: "Will you confirm facts I have found elsewhere?", a: "We will try to, but only what the company can verify." }, { q: "Do you respond to every enquiry?", a: "We cannot promise a reply or a timescale." }],
  "investors/overview": [{ q: "Is any of this investment advice?", a: "No. Nothing on this site is investment advice." }, { q: "Will there be presentations?", a: "They will be published here when available." }],
  "sustainability/overview": [{ q: "Does Zorfly hold environmental certifications?", a: "None is claimed on this site." }, { q: "Will targets be published?", a: "Published here when available." }],
  "esg/overview": [{ q: "Are product features an ESG disclosure?", a: "No. They describe the platform, not Zorfly's ESG performance." }, { q: "Will ESG policies be published?", a: "Published here when available." }],
  "csr/overview": [{ q: "Does Zorfly run volunteering days?", a: "None is stated here." }, { q: "Will projects be listed?", a: "Published here when available, with dates." }],
  "governance/overview": [{ q: "Is there a code of conduct?", a: "None has been published here." }, { q: "Where can I report misconduct?", a: "Use the contact page; a dedicated route may be published under speak-up." }],
};

export const pages: Partial<Record<CategoryKey, PageContent[]>> = Object.fromEntries(
  Object.entries(base).map(([cat, list]) => [
    cat,
    (list ?? []).map((p) => {
      const key = `${cat}/${p.slug}`;
      const add = [...(extras[key] ?? []), ...(more[key] ?? []), ...(more2[key] ?? []), ...(more3[key] ?? []), ...(more4[key] ?? [])];
      const blocks = [...p.blocks];
      blocks.splice(Math.max(2, blocks.length - 1), 0, ...add);
      const extraFaqs = moreFaqs[key];
      const faqs = extraFaqs ? [...(p.faqs ?? []), ...extraFaqs].slice(0, 4) : p.faqs;
      return { ...p, blocks, faqs };
    }),
  ]),
) as Partial<Record<CategoryKey, PageContent[]>>;
