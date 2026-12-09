import type { PageContent } from "../types";

const reviewCallout = (what: string) => ({
  type: "callout" as const,
  heading: "Legal review required before publication",
  body: `This ${what} is a plain-language draft. It must be reviewed by Zorfly's legal counsel before publication, and bracketed details such as the legal entity, jurisdiction and contact route must be completed by the company.`,
});

export const pages: PageContent[] = [
  {
    slug: "overview",
    title: "Legal overview",
    h1: "Legal information for Zorfly",
    seoTitle: "Legal Information and Policies",
    description:
      "An overview of Zorfly's website policies: privacy, terms of use, cookies and accessibility, written in plain language and pending legal review.",
    eyebrow: "Legal",
    lead: "This section gathers the policies that apply to using the Zorfly website, written in plain language so they are easy to read.",
    audience: "Visitors, customers and their legal or procurement teams",
    intent: "Find the right policy page",
    source: "general-guidance",
    layout: "reference",
    blocks: [
      reviewCallout("legal section"),
      {
        type: "text",
        heading: "What you will find here",
        paragraphs: [
          "Zorfly is a multi-tenant SaaS platform for assessing, training and recruiting talent, with a particular focus on Mistake Finding Assessment Test software. The pages in this section explain how the public website treats visitors: what information is handled, what the rules of use are, how cookies are treated and what we aim for in accessibility.",
          "These pages concern the website. Arrangements for companies that use the platform itself are agreed with Zorfly directly and are not set out here.",
          "Each page is a draft in plain English. Where a detail depends on facts that only the company can confirm, the text uses a placeholder rather than guessing.",
        ],
      },
      {
        type: "cards",
        heading: "Policies in this section",
        items: [
          { title: "Privacy policy", body: "What information may be collected when you use the website and what choices you have." },
          { title: "Terms of use", body: "The ground rules for using the website and its content." },
          { title: "Cookie policy", body: "What cookies are, how they may be used here and how to manage them." },
          { title: "Accessibility statement", body: "Our commitment to making the website usable by as many people as possible." },
        ],
      },
      {
        type: "checklist",
        heading: "Who should read what",
        items: [
          "Website visitors: privacy policy and cookie policy.",
          "Anyone using the site content: terms of use.",
          "People using assistive technology: accessibility statement.",
          "Procurement and legal teams: all pages, plus a direct conversation with us.",
        ],
      },
      {
        type: "text",
        heading: "How to read these drafts",
        paragraphs: [
          "Plain language means we have tried to avoid legal jargon, but it does not mean the pages are informal agreements. Treat each page as a statement of how the website is intended to work, and read the bracketed placeholders as items that are still open rather than as promises.",
          "If you are reviewing these pages for your own organisation, for example as part of a supplier check, note which questions concern the public website and which concern the platform. The two are separate, and the second is dealt with in the agreement between a company and Zorfly.",
        ],
      },
      {
        type: "table",
        heading: "Website and platform: what is covered where",
        columns: ["Topic", "Where it is dealt with"],
        rows: [
          ["Browsing the public website", "The policies in this section"],
          ["Use of a company workspace on the platform", "The agreement between the company and Zorfly"],
          ["Pricing and commercial terms", "Direct discussion with Zorfly; not published"],
          ["Questions about any policy", "The contact page"],
        ],
      },
      {
        type: "checklist",
        heading: "Before relying on a policy page",
        items: [
          "Check whether the page still contains bracketed placeholders.",
          "Confirm with Zorfly that the wording has been reviewed by counsel.",
          "Ask in writing about any point your legal team needs confirmed.",
        ],
      },
      {
        type: "text",
        heading: "Asking for something we have not covered",
        paragraphs: [
          "No short policy can anticipate every question. If you need information that is not set out here, such as how a particular feature treats information or what a contract would say, tell us exactly what you need and why. Specific requests are easier to answer accurately than general ones, and we would rather confirm a point in writing than leave you to infer it.",
        ],
      },
    ],
    related: ["privacy-policy", "terms-of-use", "cookie-policy", "accessibility-statement"],
    cta: { label: "Contact us", href: "/company/contact" },
  },
  {
    slug: "privacy-policy",
    title: "Privacy policy",
    h1: "Privacy policy",
    seoTitle: "Privacy Policy (Draft)",
    description:
      "A plain-language draft privacy policy for the Zorfly website covering what information may be collected, how it is used, your choices and how to get in touch.",
    eyebrow: "Legal",
    lead: "This draft explains in plain language how information about website visitors may be handled. It is pending legal review.",
    audience: "Website visitors who want to understand how their information is handled",
    intent: "Read the website privacy policy",
    source: "general-guidance",
    layout: "reference",
    blocks: [
      reviewCallout("privacy policy"),
      {
        type: "text",
        heading: "Who this covers",
        paragraphs: [
          "This policy is about the Zorfly public website. It is written for people who browse the site, read its pages or contact us through it. The organisation responsible for the website is [legal entity name to be confirmed by Zorfly].",
          "It does not describe the handling of data inside customer workspaces. Each company on the platform operates in a fully isolated workspace, and arrangements for that data are covered by the agreement with the customer.",
        ],
      },
      {
        type: "cards",
        heading: "Information that may be handled",
        items: [
          { title: "Information you give us", body: "Details you choose to provide when you contact us, such as your name, work email address and message." },
          { title: "Technical information", body: "Basic information about your visit, such as pages viewed and the type of device or browser, as is usual for websites." },
          { title: "Cookie information", body: "Information stored through cookies, explained on the cookie policy page." },
        ],
      },
      {
        type: "text",
        heading: "How information may be used",
        paragraphs: [
          "We use information to respond to enquiries, to run and improve the website, to keep it secure and to meet our legal obligations. We will not describe uses here that we do not actually carry out; any final list must be confirmed by Zorfly.",
          "Where the law requires a legal basis for handling personal information, the final version of this policy must state it. [Legal basis and applicable jurisdiction to be completed.]",
        ],
      },
      {
        type: "checklist",
        heading: "Your choices",
        intro: "Depending on where you live, you may have rights over your information. The final policy should list them accurately. Typical examples include:",
        items: [
          "Asking what information is held about you.",
          "Asking for corrections or deletion.",
          "Objecting to or restricting certain uses.",
          "Withdrawing consent where consent is the basis.",
          "Complaining to your local data protection authority.",
        ],
      },
      {
        type: "text",
        heading: "Retention, sharing and contact",
        paragraphs: [
          "Retention periods, any service providers who handle information for us, and any transfers between countries must be stated here once confirmed. [To be completed by Zorfly.]",
          "To ask a question about this policy, use the contact page of this website. [A dedicated privacy contact route to be added if one exists.]",
        ],
      },
      {
        type: "steps",
        heading: "Making an enquiry about your information",
        steps: [
          { title: "Say what you want to know", body: "State whether you are asking about access, correction, deletion or something else." },
          { title: "Help us find you", body: "Give the details you used when you contacted us, so a request can be matched to the right record." },
          { title: "Use the contact page", body: "Send your request there. [Response timescales to be confirmed by Zorfly.]" },
        ],
      },
      {
        type: "text",
        heading: "Children and sensitive information",
        paragraphs: [
          "The website is aimed at organisations and working professionals, not at children. The final policy should say so and should explain what happens if information relating to a child is received. Please do not send sensitive personal information through the contact form unless it is necessary for your enquiry.",
        ],
      },
    ],
    related: ["cookie-policy", "terms-of-use", "overview"],
  },
  {
    slug: "terms-of-use",
    title: "Terms of use",
    h1: "Terms of use for the website",
    seoTitle: "Website Terms of Use (Draft)",
    description:
      "Plain-language draft terms for using the Zorfly website: acceptable use, content ownership, links, disclaimers and changes. Pending legal review.",
    eyebrow: "Legal",
    lead: "These draft terms set out the basic rules for using this website. They are pending legal review.",
    audience: "Anyone using the Zorfly website",
    intent: "Read the rules for using the website",
    source: "general-guidance",
    layout: "reference",
    blocks: [
      reviewCallout("terms of use"),
      {
        type: "text",
        heading: "Using the website",
        paragraphs: [
          "By using this website you agree to follow these terms. If you do not agree, please do not use it. The website is provided by [legal entity name to be confirmed by Zorfly].",
          "These terms apply to the public website only. Use of the Zorfly platform by a company and its people is governed by a separate agreement with Zorfly, and by the login at app.zorfly.com for authorised users.",
        ],
      },
      {
        type: "checklist",
        heading: "What we ask of visitors",
        items: [
          "Use the website lawfully and with respect for others.",
          "Do not attempt to disrupt, probe or gain unauthorised access to the website or related systems.",
          "Do not copy, scrape or republish content in bulk without permission.",
          "Do not misrepresent your identity or your connection to a company when contacting us.",
          "Do not upload harmful code or content.",
        ],
      },
      {
        type: "text",
        heading: "Content and ownership",
        paragraphs: [
          "The text, design and other material on this website belong to Zorfly or its licensors, subject to the final wording confirmed by counsel. You may read and share links to pages, but you should not present our material as your own.",
          "Information on the website is general in nature. It describes the platform and offers general guidance; it is not professional advice and is not a quote or an offer. Pricing is not published here.",
        ],
      },
      {
        type: "cards",
        heading: "Other points to be finalised",
        items: [
          { title: "Disclaimers and liability", body: "How far responsibility is limited must be set out by legal counsel and must follow applicable law." },
          { title: "Third-party links", body: "Links may lead to other sites that we do not control; the final text should say how we treat them." },
          { title: "Governing law", body: "[Jurisdiction and governing law to be completed by Zorfly.]" },
          { title: "Changes", body: "We may update these terms, and the final text should say how changes are communicated." },
        ],
      },
      {
        type: "text",
        heading: "Accounts, logins and the platform",
        paragraphs: [
          "Some visitors arrive here to reach the platform. The login at app.zorfly.com is for authorised users only. If you are given access, keep your credentials to yourself, and tell your company administrator or Zorfly if you think someone else has used them.",
          "Access within a company workspace is role- and permission-based, so what you can see depends on the role your company has given you. These website terms do not change those arrangements.",
        ],
      },
      {
        type: "table",
        heading: "Summary of the main points",
        columns: ["Topic", "In brief"],
        rows: [
          ["Who these terms apply to", "Visitors to the public website"],
          ["Acceptable use", "Lawful, respectful use without disruption or bulk copying"],
          ["Content", "Belongs to Zorfly or its licensors, subject to counsel's wording"],
          ["Pricing", "Not published; nothing here is an offer"],
          ["Open items", "Entity, governing law, liability wording, change notice"],
        ],
      },
      {
        type: "text",
        heading: "Reporting a problem with the website",
        paragraphs: [
          "If you notice content that is wrong, a link that does not work or something that looks like a security concern, please tell us through the contact page. Describe what you saw and where. Please do not test the website for weaknesses yourself, as this would fall outside acceptable use.",
          "If you believe material on the website infringes your rights, say which page and what you think is affected so that it can be looked at promptly. [A formal notice route to be confirmed by Zorfly's legal counsel.]",
        ],
      },
    ],
    related: ["privacy-policy", "cookie-policy", "overview"],
  },
  {
    slug: "cookie-policy",
    title: "Cookie policy",
    h1: "Cookie policy",
    seoTitle: "Cookie Policy (Draft)",
    description:
      "A plain-language draft cookie policy for the Zorfly website explaining what cookies are, the types that may be used and how you can manage your choices.",
    eyebrow: "Legal",
    lead: "This draft explains what cookies are and how you can control them. It is pending legal review and technical confirmation.",
    audience: "Website visitors who want to understand and control cookies",
    intent: "Understand cookie use and how to manage it",
    source: "general-guidance",
    layout: "reference",
    blocks: [
      reviewCallout("cookie policy"),
      {
        type: "text",
        heading: "What cookies are",
        paragraphs: [
          "Cookies are small text files that a website stores on your device. Websites use them to work properly, to remember choices and sometimes to understand how a site is used. Similar technologies, such as local storage, can serve the same purposes.",
          "The final version of this policy must list the cookies actually in use on this website. We have not listed specific cookies or providers here because they must be confirmed by the people who operate the site. [Cookie inventory to be completed.]",
        ],
      },
      {
        type: "table",
        heading: "Categories commonly used on websites",
        intro: "Which of these apply to this site must be confirmed before publication.",
        columns: ["Category", "Purpose", "Typical consent position"],
        rows: [
          ["Strictly necessary", "Make the site work, for example remembering a session", "Usually allowed without consent"],
          ["Preference", "Remember choices you have made", "Often requires consent"],
          ["Analytics", "Help understand how pages are used", "Often requires consent"],
          ["Marketing", "Adapt or measure promotions", "Often requires consent"],
        ],
      },
      {
        type: "steps",
        heading: "Managing cookies",
        steps: [
          { title: "Use any cookie choices offered", body: "If the site presents a cookie banner or settings panel, use it to choose what you accept." },
          { title: "Check your browser settings", body: "Most browsers let you block or delete cookies. Instructions vary by browser." },
          { title: "Expect some effects", body: "Blocking all cookies may stop parts of a website from working." },
          { title: "Contact us", body: "If you have a question about cookies on this site, use the contact page." },
        ],
      },
      {
        type: "cards",
        heading: "Questions the final policy should answer",
        intro: "Items for the people who operate the site to confirm before publication.",
        items: [
          { title: "Which cookies are set?", body: "A complete list with the purpose of each and who provides it." },
          { title: "How long do they last?", body: "Whether each is cleared when you close the browser or kept for a period." },
          { title: "How is consent recorded?", body: "Whether a banner or settings panel is offered and how a choice can be changed later." },
          { title: "Who else receives information?", body: "Any third-party provider whose cookies appear on the site." },
        ],
      },
      {
        type: "text",
        heading: "Changing your mind",
        paragraphs: [
          "Cookie choices are not permanent. If you accepted something and later prefer not to, you can delete stored cookies in your browser at any time and, where a settings panel is offered, change your selection there. Clearing cookies may sign you out of sites you use and reset preferences you had saved.",
          "It is also worth knowing that browsers and devices store cookies separately. A choice made on one browser does not carry over to another, so repeat the steps wherever you want the change to apply.",
        ],
      },
      {
        type: "text",
        heading: "Cookies and the platform login",
        paragraphs: [
          "This policy concerns the public website. The application behind the login at app.zorfly.com is a separate environment, and any storage it uses to keep you signed in or remember settings is a matter for the platform and the company that provides your access. If you have questions about that, ask your company administrator or contact us.",
        ],
      },
    ],
    related: ["privacy-policy", "terms-of-use", "overview"],
  },
  {
    slug: "accessibility-statement",
    title: "Accessibility statement",
    h1: "Accessibility statement",
    seoTitle: "Accessibility Statement (Draft)",
    description:
      "Our draft accessibility statement for the Zorfly website: our intent to be usable by everyone, how to report a barrier and what still needs confirmation.",
    eyebrow: "Legal",
    lead: "We want the Zorfly website to be usable by as many people as possible. This draft describes our intent and how to tell us about problems.",
    audience: "Visitors using assistive technology or who face difficulty using the site",
    intent: "Understand accessibility intent and report a barrier",
    source: "general-guidance",
    layout: "reference",
    blocks: [
      reviewCallout("accessibility statement"),
      {
        type: "text",
        heading: "Our intent",
        paragraphs: [
          "We aim to make the website easy to read and operate for people with a range of abilities, including those who use screen readers, keyboard navigation, magnification or other assistive tools.",
          "We have not completed or published a formal accessibility audit, and this statement does not claim conformance with any particular standard. If and when an audit takes place, the result and the standard used must be stated here. [Standard and conformance level to be confirmed by Zorfly.]",
        ],
      },
      {
        type: "checklist",
        heading: "Practices we work towards",
        items: [
          "Clear headings and a logical page structure.",
          "Text that is readable and uses plain language.",
          "Links and buttons that can be used with a keyboard.",
          "Meaningful descriptions for images that carry information.",
          "Sufficient contrast between text and background.",
        ],
      },
      {
        type: "text",
        heading: "Known limitations",
        paragraphs: [
          "Some parts of the website may not yet meet these aims. The platform login at app.zorfly.com is a separate application and may have its own accessibility characteristics. Known limitations must be listed here by Zorfly once they have been identified.",
        ],
      },
      {
        type: "steps",
        heading: "Tell us about a barrier",
        steps: [
          { title: "Describe what happened", body: "Tell us the page, what you tried to do and the difficulty you met." },
          { title: "Mention your tools", body: "If you use assistive technology, the type and browser help us reproduce the problem." },
          { title: "Use the contact page", body: "Send the details through the contact page. [A dedicated accessibility contact route to be added if one exists.]" },
          { title: "Ask for an alternative", body: "If you need information in another format, say so and we will try to help." },
        ],
      },
      {
        type: "text",
        heading: "Tips for a more comfortable visit",
        paragraphs: [
          "Your browser and device already include tools that can help. Most let you enlarge text, zoom the page, switch to a high-contrast display or use a reader view. These general tips may help while we continue to improve the site.",
        ],
      },
      {
        type: "cards",
        heading: "What we will do with your report",
        items: [
          { title: "Acknowledge it", body: "We will read what you send and aim to reply." },
          { title: "Look into it", body: "We will try to reproduce the problem using the details you provide." },
          { title: "Fix or offer an alternative", body: "Where we can, we will correct the issue or provide the information another way. [Response timescales to be confirmed by Zorfly.]" },
        ],
      },
      {
        type: "checklist",
        heading: "Items still to be confirmed",
        items: [
          "The standard, if any, the site is measured against.",
          "The result of any audit and the date it took place.",
          "A list of known limitations.",
          "A dedicated route for accessibility feedback.",
        ],
      },
      {
        type: "text",
        heading: "Accessibility when assessments are taken",
        paragraphs: [
          "People taking an assessment may need adjustments, for example more time or a different way of interacting with a test. Those arrangements are decided by the company running the assessment, not by this website. If you need an adjustment, speak to the person who assigned the assessment before the test date so there is time to agree something suitable.",
        ],
      },
    ],
    related: ["terms-of-use", "privacy-policy", "overview"],
  },
];
