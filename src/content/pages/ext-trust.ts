import type { CategoryKey, PageContent } from "@/content/types";

const trust: PageContent[] = [
  {
    slug: "overview",
    title: "Trust centre",
    h1: "Trust and transparency at Zorfly",
    seoTitle: "Zorfly Trust Centre: Security, Privacy, Compliance",
    description:
      "One place for Zorfly trust information: what is verified about isolation and access control, what is not claimed, and how to ask security questions.",
    eyebrow: "Trust",
    lead:
      "This centre separates what we can state as fact from what a buyer should still ask about, so you can judge Zorfly on evidence rather than slogans.",
    audience: "Procurement teams, IT reviewers, administrators and security researchers",
    intent: "Find trust, security, privacy and compliance information in one place",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "text",
        heading: "How we approach trust information",
        paragraphs: [
          "Assessment software holds sensitive material: test results, candidate performance and, where proctoring is used, webcam-based monitoring. Anyone responsible for choosing it is right to ask hard questions, and a trust centre should answer them honestly.",
          "For that reason the pages in this section state only what is verified about Zorfly and say plainly where we make no claim. Where a topic needs evidence we do not publish here, such as a formal certificate or an audit report, we say so and explain how you can ask for it. A short list of facts you can rely on is better than a long list you cannot check."
        ]
      },
      {
        type: "table",
        heading: "What is stated, and what is not",
        intro: "A quick map of the position described across this section.",
        columns: ["Topic", "Stated here", "Not claimed here"],
        rows: [
          ["Workspace separation", "Every company works in a fully isolated workspace with complete database-level data isolation", "Hosting, location or infrastructure details"],
          ["Access", "Role- and permission-based access throughout", "Specific authentication methods"],
          ["Assessment integrity", "Anti-cheating controls and webcam proctoring", "Detection accuracy or success rates"],
          ["Operator oversight", "Audit logs are managed in the Master Panel", "Retention periods or monitoring services"],
          ["Certifications", "None are listed", "Any audit, attestation or standard"]
        ]
      },
      {
        type: "cards",
        heading: "What this section covers",
        items: [
          { title: "Security", body: "The safeguards that are verified, and the questions to put to any vendor about the rest." },
          { title: "Privacy", body: "How to think about personal information in assessment software, and where the legal policy lives." },
          { title: "Compliance", body: "How to approach regulatory obligations when you use an assessment platform." },
          { title: "Certifications", body: "How verified certifications will be shown, and how to check one." },
          { title: "Responsible disclosure", "body": "Good practice for researchers who believe they have found a vulnerability." }
        ]
      },
      {
        type: "checklist",
        heading: "Before you ask us a question",
        intro: "A little preparation helps a security conversation move faster.",
        items: [
          "Decide which data you expect the platform to hold, such as results, candidate details or proctoring material.",
          "List the obligations your organisation must meet, such as internal policy or sector rules.",
          "Write down your questionnaire or due-diligence template, if you have one.",
          "Say whether you are assessing employees, candidates or both.",
          "Name the person who will review the answers."
        ]
      },
      {
        type: "callout",
        heading: "Policies sit elsewhere",
        body: "Formal website policies, including the privacy policy and terms, are on the legal pages at /legal. The trust pages explain and guide; they do not replace those documents."
      },
      {
        type: "text",
        heading: "Reading the rest of this section",
        paragraphs: [
          "Start with the security page if your first question is about protection, and with the privacy page if it is about people's information. The compliance and certifications pages are most useful once you know which rules and evidence your organisation requires.",
          "Treat every page here as a starting point for questions rather than a final answer. The company contact page remains the route for anything that needs a direct reply, and a specific question will always be easier to answer than a general one."
        ]
      },
      {
        "type": "steps",
        "heading": "A suggested reading order",
        "intro": "Different readers need different things first.",
        "steps": [
          {
            "title": "Security reviewers",
            "body": "Begin with the security page, then compare its not-claimed table with your own control requirements."
          },
          {
            "title": "Privacy and data protection leads",
            "body": "Read the privacy page for the questions to ask, then the privacy policy in the legal section for the formal text."
          },
          {
            "title": "Compliance and legal teams",
            "body": "Use the compliance page to frame obligations, then confirm with your own advisers what applies."
          },
          {
            "title": "Procurement",
            "body": "Read the certifications page so you know what evidence to request, and from whom."
          },
          {
            "title": "Researchers",
            "body": "Go straight to the responsible disclosure page before you test anything."
          }
        ]
      },
      {
        "type": "text",
        "heading": "Why the not-claimed column matters",
        "paragraphs": [
          "Many vendor pages are written to reassure. A page that lists what is not claimed does something less common: it lets you see the boundary of what has been stated. If a question matters to your decision and the answer is not on these pages, that is a prompt to ask, not a reason to assume.",
          "Asking is normal. Security questionnaires, written due-diligence requests and follow-up calls are routine parts of buying software that holds assessment results and candidate information. Send what you need through the company contact page and say what evidence you would like to see alongside any written answer."
        ]
      },
      {
        "type": "text",
        "heading": "What we ask of you in return",
        "paragraphs": [
          "Trust is a two-way arrangement. The platform can separate companies and offer role-based access, but the organisation using it still decides who holds which role, which settings to apply and how results are used. A well-designed system run carelessly gives weaker protection than a plainer one run carefully.",
          "So alongside questions to us, put questions to yourselves. Who will administer the workspace? How often will roles be reviewed? What will you tell the people being assessed? Who will deal with a concern if one is raised? Answering these before you start is part of building trust, and the same attention applies to any supplier you choose.",
          "If you are reviewing Zorfly as part of a wider comparison, apply the same questions to every candidate product. A consistent list makes differences visible and keeps the discussion focused on evidence."
        ]
      }
    ],
    faqs: [
      { q: "Does Zorfly publish security certifications?", a: "None are listed. The certifications page explains how verified certifications will be shown and how to check them." },
      { q: "Where do I send a security questionnaire?", a: "Use the company contact page and say that your enquiry concerns security due diligence." },
      { q: "Is this section a legal document?", a: "No. It is plain-language information. The legal pages hold the formal policies." }
    ],
    related: ["security", "privacy", "compliance", "certifications"],
    cta: { label: "Send a security question", href: "/company/contact" }
  },
  {
    slug: "security",
    title: "Security",
    h1: "Security practices at Zorfly",
    seoTitle: "Zorfly Security: Isolation, Access and Audit Logs",
    description:
      "The verified security facts about Zorfly: isolated company workspaces, role-based access, proctoring controls and audit logs, plus questions to ask any vendor.",
    eyebrow: "Security",
    lead:
      "Here are the safeguards we can state with confidence, and a clear list of the questions you should still put to us or to any other assessment vendor.",
    audience: "IT and security reviewers, administrators and procurement teams",
    intent: "Understand Zorfly's verified security safeguards and what else to ask",
    source: "verified",
    layout: "feature",
    blocks: [
      {
        type: "cards",
        heading: "Verified safeguards",
        intro: "These four statements describe how the platform is built and managed.",
        items: [
          { title: "Isolated workspaces", body: "Zorfly is multi-tenant, and each company operates in a fully isolated workspace of its own." },
          { title: "Database-level data isolation", body: "Every company has complete database-level data isolation, so one company's records are separated from another's at the data layer." },
          { title: "Role and permission based access", body: "What a person can see and do depends on their role and permissions, throughout the platform." },
          { title: "Integrity controls for assessments", body: "Anti-cheating controls and webcam proctoring help protect the credibility of results where a company chooses to use them." }
        ]
      },
      {
        type: "text",
        heading: "Oversight by platform operators",
        paragraphs: [
          "Platform operators use the Master Panel to manage tenants, plans, billing and integrations. Among the areas it covers are audit logs, which give operators a record to consult when they need to understand what has happened on the platform.",
          "Ordinary company users do not work in the Master Panel. Day-to-day activity, from building tests to reading results, happens inside the company workspace, within the limits of each person's role."
        ]
      },
      {
        type: "table",
        heading: "What we do not claim here",
        intro: "Absence from this page means unverified, not hidden. These are the areas where we publish no claim.",
        columns: ["Area", "Position on this site"],
        rows: [
          ["Encryption methods", "No details published"],
          ["Uptime or availability figures", "No figures published"],
          ["Penetration testing", "No claim made"],
          ["Round-the-clock monitoring", "No claim made"],
          ["Backup and recovery arrangements", "No details published"],
          ["Hosting provider and region", "No details published"]
        ]
      },
      {
        type: "checklist",
        heading: "Due-diligence questions for any assessment vendor",
        intro: "Use this list with us and with every other supplier you evaluate.",
        items: [
          "How is data protected while it is stored and while it travels?",
          "How are staff and operator accesses to customer data limited and recorded?",
          "How are vulnerabilities found, prioritised and fixed, and can you see a summary of the process?",
          "What independent assurance exists, and can you see the evidence itself?",
          "What happens to your data when a contract ends?",
          "How are incidents handled, and how would you be told?",
          "Where is data hosted, and who else processes it?"
        ]
      },
      {
        type: "steps",
        heading: "Raising a security question with us",
        steps: [
          { title: "Prepare your questions", body: "Use the checklist above or your own questionnaire." },
          { title: "Contact us", body: "Use the company contact page and mark the message as a security enquiry." },
          { title: "Describe your context", body: "Say what data your organisation expects to handle and what obligations apply." },
          { title: "Review the answers critically", body: "Ask for documentary evidence when a claim matters to your decision." }
        ]
      },
      {
        type: "callout",
        heading: "Found a vulnerability?",
        body: "If you are a researcher, read the responsible disclosure page before you report anything or test the service."
      },
      {
        "type": "text",
        "heading": "Reading the isolation statement carefully",
        "paragraphs": [
          "Isolation is the most important verified fact about the platform, so it is worth being precise about what it means. Each company operates in its own workspace, and every company has complete database-level data isolation. In plain terms, the structure of the platform is designed so that one company's records are kept apart from those of another, rather than being mixed together and filtered afterwards.",
          "What this statement does not do is describe how the infrastructure is hosted, how data is encrypted, or how the platform is monitored. A reviewer should treat isolation as one verified design property and ask separately about the rest."
        ]
      },
      {
        "type": "table",
        "heading": "Roles and the principle of least access",
        "intro": "General good practice for administrators, framed as advice rather than a feature description.",
        "columns": [
          "Practice",
          "Why it helps"
        ],
        "rows": [
          [
            "Give each person only the role they need",
            "A narrower role limits what a mistaken action or a compromised login can reach"
          ],
          [
            "Review roles when people change jobs",
            "Old permissions often outlive the need for them"
          ],
          [
            "Remove access promptly when someone leaves",
            "Unused access is a quiet risk"
          ],
          [
            "Keep administrator roles few",
            "Fewer powerful accounts are easier to watch"
          ],
          [
            "Tell test takers about proctoring in advance",
            "Clear notice supports fairness and trust"
          ]
        ]
      },
      {
        "type": "text",
        "heading": "Where responsibility sits",
        "paragraphs": [
          "Security in a multi-tenant service is shared. The platform provides separation between companies and a permission model within each one. The company decides how to use that model: who becomes an administrator, who may assign tests, who may read results and who may export data.",
          "Many incidents in any system arise not from clever attacks but from ordinary lapses, such as an account that was never removed, a role that was too broad or a login shared between colleagues. The account and sign-in page recommends entering credentials only on the official address, never sharing access and signing out on shared devices.",
          "Operators have a separate responsibility. They work in the Master Panel, where tenants, plans, billing and integrations are managed and audit logs can be consulted. If you have a question about what operators can and cannot see or do, ask it through the contact page rather than assuming an answer."
        ]
      }
    ],
    faqs: [
      { q: "Can another company see our data?", a: "No. Each company has complete database-level data isolation within its own isolated workspace." },
      { q: "Does Zorfly publish its encryption details?", a: "Not on this site. Ask through the company contact page if encryption matters to your assessment." },
      { q: "Are audit logs available to company users?", a: "Audit logs are managed by platform operators in the Master Panel. Ask us what is available to your organisation." }
    ],
    related: ["overview", "privacy", "compliance", "responsible-disclosure"],
    cta: { label: "Ask a security question", href: "/company/contact" }
  },
  {
    slug: "privacy",
    title: "Privacy",
    h1: "Privacy and personal information",
    seoTitle: "Privacy at Zorfly: Handling Personal Information",
    description:
      "General guidance on personal information in assessment, learning and recruitment software, how to evaluate it, and where Zorfly's privacy policy sits.",
    eyebrow: "Privacy",
    lead:
      "Assessment platforms inevitably handle information about people. This page offers plain guidance on what that can involve and how to question it.",
    audience: "Administrators, candidates, employees and data protection leads",
    intent: "Understand how personal information is generally handled in assessment platforms",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "Where the formal policy is",
        paragraphs: [
          "The binding description of how personal information is handled belongs in the privacy policy at /legal/privacy-policy. This page is different: it is general guidance that helps you ask good questions, and it is not a data inventory or a statement of legal commitments.",
          "What we can state as verified is structural. Each company on Zorfly works in a fully isolated workspace with complete database-level data isolation, and access inside that workspace is role- and permission-based. Beyond that, this page makes no claim about specific data practices."
        ]
      },
      {
        type: "cards",
        heading: "Categories of information such software generally touches",
        intro: "General guidance only. Check the privacy policy and ask your administrator for specifics.",
        items: [
          { title: "Account details", body: "Information that identifies a person and links them to a company and a role." },
          { title: "Assessment activity", body: "Answers, scores, results and reviews connected to a named person." },
          { title: "Learning progress", body: "Records of what a person has completed and how they performed." },
          { title: "Candidate information", body: "Details supplied by people taking part in a hiring assessment." },
          { title: "Proctoring material", body: "Where webcam proctoring is used, material captured to support exam integrity." }
        ]
      },
      {
        type: "checklist",
        heading: "Questions a privacy reviewer should ask",
        items: [
          "What personal information is collected, and is each item necessary?",
          "Who in the customer organisation can see it, and on what basis?",
          "How long is it kept, and who decides when it is removed?",
          "How can people ask to see, correct or delete information about themselves?",
          "Which other parties process it on the supplier's behalf?",
          "How are candidates told about proctoring before they begin?"
        ]
      },
      {
        type: "steps",
        heading: "If you are a person being assessed",
        steps: [
          { title: "Read what you were sent", body: "Invitations should explain how the assessment works and whether proctoring applies." },
          { title: "Ask the organisation", body: "The company or recruiter running the assessment decides how results are used and who sees them." },
          { title: "Read the policy", body: "The privacy policy describes how the website handles personal information." },
          { title: "Raise a concern", body: "Use the company contact page if you have a question the organisation cannot answer." }
        ]
      },
      {
        type: "callout",
        heading: "Organisations decide how results are used",
        body: "Companies configure their own settings, such as retakes, proctoring and who can view results. Questions about those choices are best put to your company administrator."
      },
      {
        type: "text",
        heading: "Reading a privacy notice well",
        paragraphs: [
          "A privacy notice is only useful if you read it against your own situation. Look for the purposes stated, the people or organisations who receive information, and the rights you are given. Be wary of broad wording that could cover almost anything.",
          "If a company asks you to take an assessment, remember that it is also a data controller in its own right in many settings. Its own notices and policies may say more about your results than any platform page can, so ask for them when they are not offered."
        ]
      },
      {
        "type": "cards",
        "heading": "Privacy responsibilities are shared",
        "intro": "Several parties play a part in how personal information is treated.",
        "items": [
          {
            "title": "The platform supplier",
            "body": "Responsible for how the service is built and for what its own policy says about information."
          },
          {
            "title": "The company running assessments",
            "body": "Decides who is assessed, how results are used and who within the organisation can see them."
          },
          {
            "title": "Administrators",
            "body": "Set roles and permissions inside their workspace, which shapes who can see what."
          },
          {
            "title": "The people assessed",
            "body": "Entitled to understand what is happening and to ask questions of the organisation."
          }
        ]
      },
      {
        "type": "text",
        "heading": "Proctoring and privacy",
        "paragraphs": [
          "Webcam proctoring is a verified part of the platform, and it is chosen by the company running an assessment. Because it involves observing people during a test, organisations using it should tell participants clearly beforehand, explain why it is used and say who will see any resulting material.",
          "Participants who are unsure should ask the assessment owner or recruiter before they begin. Concerns that the organisation cannot resolve can be raised through the company contact page, although decisions about how a particular company uses proctoring remain with that company."
        ]
      },
      {
        "type": "text",
        "heading": "Practical steps for administrators",
        "paragraphs": [
          "Administrators shape how much personal information is visible. Start by deciding which roles genuinely need to read individual results, and give those roles to as few people as possible. Review the list when people change jobs, and remove access when someone leaves.",
          "Think too about what you tell participants. A short plain-language note before an assessment, saying what will be assessed, whether webcam proctoring is used, who will see the results and whom to contact with questions, answers most of the concerns people have and reduces the number of complaints later.",
          "For recruitment, give candidates the same clarity. People applying through a public link or invitation often know little about the organisation, so the instructions you send may be their only source of information about how their performance will be used."
        ]
      }
    ],
    faqs: [
      { q: "Is this page the privacy policy?", a: "No. The privacy policy is at /legal/privacy-policy. This page is general guidance." },
      { q: "Does this page list what Zorfly collects?", a: "No. It describes categories such software generally handles and makes no claim about a specific inventory." },
      { q: "Who decides who sees my results?", a: "Your company, through its role- and permission-based access settings." }
    ],
    related: ["overview", "security", "compliance", "certifications"],
    cta: { label: "Ask a privacy question", href: "/company/contact" }
  },
  {
    slug: "compliance",
    title: "Compliance",
    h1: "Compliance when you use assessment software",
    seoTitle: "Compliance Guidance for Assessment Platforms",
    description:
      "How to approach regulatory and policy obligations when adopting assessment software, what Zorfly does and does not claim, and how to start a review.",
    eyebrow: "Compliance",
    lead:
      "Compliance is a shared job between supplier and customer. This page explains how to think about it, and is clear about what Zorfly does not claim.",
    audience: "Compliance officers, legal teams, HR leaders and procurement reviewers",
    intent: "Understand compliance questions to raise before adopting assessment software",
    source: "general-guidance",
    layout: "usecase",
    blocks: [
      {
        type: "text",
        heading: "Our position, stated plainly",
        paragraphs: [
          "Zorfly does not claim compliance with any named regulation, standard or attestation on this website. We do not list a framework and imply that it is met. If your organisation needs that assurance, the honest route is to ask us a direct question and to examine whatever evidence is offered.",
          "What is verified is the platform's structure: companies work in fully isolated workspaces with complete database-level data isolation, access is role- and permission-based, and audit logs are managed in the Master Panel. These features can support an organisation's own controls, but they do not by themselves make any organisation compliant."
        ]
      },
      {
        type: "cards",
        heading: "Where obligations commonly arise",
        intro: "Illustrative areas only. Your own advisers will know which apply to you.",
        items: [
          { title: "Employment and hiring", body: "Using assessments to inform decisions about people may bring fairness, transparency and record-keeping duties." },
          { title: "Data protection", body: "Holding results, learning records or candidate details may engage data protection law." },
          { title: "Monitoring", body: "Webcam proctoring involves observing people, which usually calls for clear notice and a justification." },
          { title: "Sector rules", body: "Some industries set their own requirements for training records and competence checks." }
        ]
      },
      {
        type: "steps",
        heading: "A sensible compliance review",
        steps: [
          { title: "Define the use", body: "State what you will assess, whom you will assess and what decisions the results will inform." },
          { title: "Map the obligations", body: "Ask your legal or compliance adviser which rules apply to that use." },
          { title: "Question the supplier", body: "Put specific questions about controls, evidence and responsibilities in writing." },
          { title: "Decide on settings", body: "Choose proctoring, retakes and who can see results deliberately, and document why." },
          { title: "Inform participants", body: "Tell employees and candidates how the assessment works before they begin." },
          { title: "Review regularly", body: "Revisit the arrangement when the use or the rules change." }
        ]
      },
      {
        type: "table",
        heading: "Who is responsible for what",
        columns: ["Matter", "Typically sits with"],
        rows: [
          ["Deciding to use an assessment and how results inform decisions", "The customer organisation"],
          ["Configuring proctoring, retakes and visibility", "The customer, within the platform's settings"],
          ["Separation between company workspaces", "The platform"],
          ["Evidence of formal assurance", "Whoever claims it; ask for the document"]
        ]
      },
      {
        type: "callout",
        heading: "Not legal advice",
        body: "This page is general information and not legal advice. Take advice suited to your jurisdiction and sector before relying on any platform for regulated activity."
      },
      {
        type: "text",
        heading: "Documenting your decisions",
        paragraphs: [
          "Whatever the rules, a written record helps. Note why you chose a particular assessment approach, which settings you selected and who approved them. When someone later asks why a candidate was proctored or why retakes were limited, a short, dated record answers the question far better than memory.",
          "Keep the record light and current. A one-page summary reviewed whenever the use changes will serve most organisations better than a long document nobody reads."
        ]
      },
      {
        "type": "table",
        "heading": "Questions to put to any assessment supplier",
        "intro": "A starting set for a written request.",
        "columns": [
          "Topic",
          "Question"
        ],
        "rows": [
          [
            "Data location",
            "Where is information stored and processed, and by whom?"
          ],
          [
            "Subprocessors",
            "Which other organisations handle data on the supplier's behalf?"
          ],
          [
            "Retention",
            "How long is information kept, and how is deletion handled?"
          ],
          [
            "Access",
            "Who at the supplier can see customer data, and how is that recorded?"
          ],
          [
            "Incidents",
            "How would a customer be told if something went wrong?"
          ],
          [
            "Exit",
            "What happens to data when the contract ends?"
          ]
        ]
      },
      {
        "type": "text",
        "heading": "Fairness in assessment",
        "paragraphs": [
          "Compliance is not only about data. Using tests to inform decisions about people raises questions of fairness: is the assessment relevant to the job, are all candidates treated consistently, and can a person ask for a decision to be reviewed? Zorfly supports reviews of results and ranked results in recruitment, but how an organisation weighs them is its own responsibility.",
          "A sensible approach is to treat results as one input among several, to explain the process to those assessed, and to keep a record of how decisions were reached."
        ]
      },
      {
        "type": "text",
        "heading": "Working with your advisers",
        "paragraphs": [
          "Most organisations will want their legal or compliance adviser to look at any assessment tool before it is used on staff or candidates. Give them a clear description of the intended use, the verified facts about the platform and the list of areas where nothing is claimed, so that their advice rests on accurate information.",
          "Advisers may ask for documents the supplier has not published. That is normal. Make the request in writing through the company contact page, quote the exact wording of your requirement, and record the reply. If an answer is not forthcoming, you can treat the point as unresolved and decide whether the residual risk is acceptable.",
          "Revisit the review when something changes: a new type of assessment, a different group of participants, or a new rule that applies to you. Compliance is a continuing activity, not a single sign-off."
        ]
      }
    ],
    faqs: [
      { q: "Is Zorfly compliant with a particular regulation?", a: "No such claim is made on this site. Contact us with your specific requirement and ask for evidence." },
      { q: "Can Zorfly complete our compliance questionnaire?", a: "You may send it through the company contact page. We cannot promise outcomes or timelines here." },
      { q: "Does using the platform make us compliant?", a: "No. Compliance depends on how your organisation uses it and on the rules that apply to you." }
    ],
    related: ["overview", "security", "privacy", "certifications"],
    cta: { label: "Send a compliance question", href: "/company/contact" }
  },
  {
    slug: "certifications",
    title: "Certifications",
    h1: "Certifications and how to verify them",
    seoTitle: "Certifications: What Is Listed and How to Verify",
    description:
      "No certifications are listed for Zorfly today. See how verified certifications will be shown and how to check a certificate, from any vendor, properly.",
    eyebrow: "Certifications",
    lead:
      "No certifications are listed here. When that changes, this is how they will be presented, and how you can check any supplier's claim for yourself.",
    audience: "Procurement teams, security reviewers and compliance officers",
    intent: "Find out whether Zorfly holds certifications and how to verify certifications generally",
    source: "general-guidance",
    layout: "reference",
    blocks: [
      {
        type: "callout",
        heading: "Current position",
        body: "Zorfly does not list any certification, attestation or accredited standard on this website. Nothing here should be read as implying one."
      },
      {
        type: "text",
        heading: "Why we say this so directly",
        paragraphs: [
          "Certification claims carry weight in buying decisions, and a vague badge can mislead. We would rather state our position than let a reader assume something that has not been verified.",
          "The facts that are verified concern how the platform is built: each company works in a fully isolated workspace with complete database-level data isolation, and access is role- and permission-based. Those are design statements. They are not certificates."
        ]
      },
      {
        type: "steps",
        heading: "How a verified certification will be shown",
        intro: "If Zorfly obtains one in future, this is the standard we will hold ourselves to.",
        steps: [
          { title: "Named precisely", body: "The exact standard or scheme, not a generic badge." },
          { title: "Scope stated", body: "What the certification covers, since a narrow scope can be easy to overstate." },
          { title: "Issuer identified", body: "The body that issued or audited it." },
          { title: "Dates given", body: "When it was issued and when it expires." },
          { title: "Evidence available", body: "A way to request the certificate or report itself." }
        ]
      },
      {
        type: "checklist",
        heading: "How to verify a certification from any vendor",
        items: [
          "Ask for the certificate or assurance report, not a logo.",
          "Check that the certified legal entity is the one you are contracting with.",
          "Confirm the scope includes the product and services you will use.",
          "Check the dates, and note whether the certificate is current.",
          "Where a public register exists, look the supplier up there.",
          "Contact the issuing body if anything looks doubtful.",
          "Remember that a certificate describes a point in time or a period, not a permanent guarantee."
        ]
      },
      {
        type: "table",
        heading: "Certification claims and what to ask",
        columns: ["Claim you may see", "What to ask next"],
        rows: [
          ["Compliant with a standard", "Has an independent body assessed this, or is it self-declared?"],
          ["Audited", "By whom, over what period and covering which systems?"],
          ["Secure by design", "Which controls, and how are they tested?"],
          ["Trusted by many", "Can you speak to a reference customer?"]
        ]
      },
      {
        type: "text",
        heading: "Why a certificate is not the whole story",
        paragraphs: [
          "Even a genuine certificate says little about how a supplier behaves between audits. Combine it with direct questions about incident handling, change management and how problems are communicated to customers.",
          "Equally, the absence of a certificate does not automatically make a supplier unsafe, and its presence does not make one safe. It is one input to a judgement, best weighed alongside the architecture facts, references and the supplier's willingness to answer detailed questions."
        ]
      },
      {
        type: "text",
        heading: "Questions to put to us",
        paragraphs: [
          "If your organisation requires assurance, ask which independent evidence exists today, whether any is in progress, and what Zorfly can show about how the platform is built and managed. Ask for answers in writing so that you can attach them to your review.",
          "We would rather give you an honest account of what is not in place than a reassuring one that cannot be checked."
        ]
      },
      {
        "type": "table",
        "heading": "Common types of assurance, explained",
        "intro": "General explanations only. None is claimed for Zorfly.",
        "columns": [
          "Type",
          "What it generally means"
        ],
        "rows": [
          [
            "Independent audit report",
            "A qualified outside party examines controls and reports on them, usually for a stated period"
          ],
          [
            "Management system certification",
            "An accredited body confirms an organisation operates to a published standard, within a stated scope"
          ],
          [
            "Penetration test summary",
            "A report of testing for weaknesses, usually shared in summary form"
          ],
          [
            "Self-assessment questionnaire",
            "The supplier's own account of its practices, which is not independent"
          ]
        ]
      },
      {
        "type": "steps",
        "heading": "If you need assurance before signing",
        "intro": "A practical sequence for buyers.",
        "steps": [
          {
            "title": "Write down what you require",
            "body": "Name the standard or evidence your policy demands."
          },
          {
            "title": "Ask the supplier in writing",
            "body": "Use the company contact page and quote your requirement exactly."
          },
          {
            "title": "Ask for the document",
            "body": "A summary statement is not the same as the report."
          },
          {
            "title": "Check scope and dates",
            "body": "Confirm they cover the service you intend to use."
          },
          {
            "title": "Record your decision",
            "body": "Note what was provided, what was missing and how you judged the risk."
          }
        ]
      },
      {
        "type": "text",
        "heading": "A fair way to compare suppliers",
        "paragraphs": [
          "Comparing certifications across suppliers is harder than it looks. Two vendors may both say they are audited, yet one may have a narrow scope covering a single office while the other covers the product itself. A badge on a web page rarely tells you which.",
          "A fair comparison therefore uses the same questions for everyone: what standard, what scope, which issuer, which dates and can I see the document? Suppliers who welcome those questions are usually easy to deal with, and those who avoid them tell you something as well.",
          "Zorfly lists nothing under this heading today. What you can examine now are the verified design facts on the security page, and you can put any further question to us through the contact page."
        ]
      }
    ],
    faqs: [
      { q: "Does Zorfly hold any certification?", a: "None is listed on this website." },
      { q: "Will you add certifications here?", a: "If a verified one is obtained, it will be presented with scope, issuer and dates. No plan or timeline is stated here." },
      { q: "Can I ask about assurance anyway?", a: "Yes. Use the company contact page and describe what evidence your organisation requires." }
    ],
    related: ["overview", "security", "compliance", "privacy"],
    cta: { label: "Ask about assurance", href: "/company/contact" }
  },
  {
    slug: "responsible-disclosure",
    title: "Responsible disclosure",
    h1: "Responsible disclosure for security researchers",
    seoTitle: "Responsible Disclosure Guidelines for Researchers",
    description:
      "Good-practice guidance for security researchers who believe they have found a vulnerability, and how to reach Zorfly until a dedicated channel is published.",
    eyebrow: "Disclosure",
    lead:
      "If you believe you have found a weakness, a careful and considerate report helps everyone. This page describes good practice and the current reporting route.",
    audience: "Security researchers and anyone who suspects a vulnerability",
    intent: "Know how to report a suspected vulnerability responsibly",
    source: "general-guidance",
    layout: "workflow",
    blocks: [
      {
        type: "text",
        heading: "Current reporting route",
        paragraphs: [
          "Zorfly has not published a dedicated security address on this website. Until one is published, the reporting channel is the company contact page at /company/contact. Please state in the first line that your message concerns a suspected security vulnerability.",
          "This page does not offer a bounty, a response timescale or a legal safe-harbour statement, and nothing here should be read as doing so. Those matters need formal decisions that have not been published."
        ]
      },
      {
        type: "steps",
        heading: "Good practice when you find something",
        steps: [
          { title: "Stop at proof", body: "Do only what is needed to show that the issue exists. Do not go further to see how far it extends." },
          { title: "Protect other people's data", body: "If you encounter information belonging to others, do not view, copy, keep or share it beyond the minimum, and say so in your report." },
          { title: "Avoid disruption", body: "Do not run tests that could degrade the service, lock out users or interfere with live assessments." },
          { title: "Write it up clearly", body: "Describe what you found, where, and how it can be reproduced." },
          { title: "Report privately", body: "Use the contact route and keep details confidential." },
          { title: "Allow time", body: "Give a reasonable period before any public discussion, and coordinate on timing." }
        ]
      },
      {
        type: "checklist",
        heading: "What a useful report contains",
        items: [
          "A short summary of the issue and its likely impact.",
          "The affected page, feature or behaviour.",
          "Steps to reproduce, in order.",
          "Any evidence, trimmed to exclude other people's data.",
          "The date and approximate time of your testing.",
          "How we can reach you for follow-up questions."
        ]
      },
      {
        type: "cards",
        heading: "Out of bounds",
        intro: "General conduct that responsible researchers avoid.",
        items: [
          { title: "Other people's accounts", body: "Do not access or alter accounts, assessments or results that are not yours." },
          { title: "Social engineering", body: "Do not try to trick staff or customers into revealing information." },
          { title: "Denial of service", body: "Do not generate load intended to degrade the service." },
          { title: "Extortion", body: "Do not tie a report to demands." }
        ]
      },
      {
        type: "callout",
        heading: "Legal review required",
        body: "The disclosure terms on this page, including any commitments about authorised testing, must be reviewed by Zorfly's legal counsel before they are relied upon or expanded."
      },
      {
        type: "text",
        heading: "What to expect, and what not to assume",
        paragraphs: [
          "Because no dedicated channel or process has been published, please do not assume that a message will be acknowledged within any period, or that any particular outcome will follow. Keep your own copy of what you send and the date you sent it.",
          "If you do not receive a response, avoid escalating by testing further or publishing details. Try the contact route again with a brief reminder, and keep the technical detail confidential until a reasonable discussion about timing has taken place."
        ]
      },
      {
        type: "text",
        heading: "Why good faith matters",
        paragraphs: [
          "Most vulnerability reports are made by people who want a service to be safer. Treating each other as colleagues in that aim, rather than as adversaries, produces better outcomes for researchers, customers and the people whose assessments run on the platform.",
          "Researchers can help most by being proportionate: a small, well-described proof is worth far more than an exhaustive demonstration that puts other people's information at risk."
        ]
      },
      {
        "type": "table",
        "heading": "Describing the severity of a finding",
        "intro": "General guidance to help a reader understand your report.",
        "columns": [
          "Question",
          "Why it matters"
        ],
        "rows": [
          [
            "What could an attacker do?",
            "Shows the likely impact"
          ],
          [
            "Does it need a login?",
            "Shows how widely it could be exploited"
          ],
          [
            "Does it cross company boundaries?",
            "Matters especially in a multi-tenant platform"
          ],
          [
            "Is it easy to repeat?",
            "Helps with prioritisation"
          ],
          [
            "Is real data involved?",
            "Shows whether privacy is at stake"
          ]
        ]
      },
      {
        "type": "text",
        "heading": "Cross-company findings",
        "paragraphs": [
          "Zorfly is multi-tenant, and isolation between companies is a central design property. A finding that suggests one company's information could be reached from another is therefore particularly important. If you believe you have found one, stop as soon as you have enough to demonstrate it, do not look at the other company's data, and say clearly in your report that you did not.",
          "Reports of this kind should be as short and precise as possible, and should avoid public discussion until the matter has been properly considered."
        ]
      },
      {
        "type": "text",
        "heading": "For organisations and customers who find something",
        "paragraphs": [
          "Customers and administrators sometimes notice odd behaviour that might be a weakness, such as seeing information that does not seem to belong to their company or a page that behaves unexpectedly. If that happens, stop, do not explore, and report it as soon as you can through the company contact page, saying it may be a security matter.",
          "Include what you saw, which page or feature it was on, who you were signed in as and when it happened. Do not forward screenshots that contain other people's information; describe them instead. Tell your own administrator as well, so that they are aware.",
          "Reports of this kind are not a sign of wrongdoing. They are exactly what a careful customer should do, and the more precisely you describe what you saw, the easier it is for the matter to be understood and looked at properly."
        ]
      }
    ],
    related: ["overview", "security", "compliance", "certifications"],
    cta: { label: "Report through the contact page", href: "/company/contact" }
  }
];

const feedback: PageContent[] = [
  {
    slug: "overview",
    title: "Feedback",
    h1: "Tell us what you think",
    seoTitle: "Share Feedback, Ideas and Experiences with Zorfly",
    description:
      "A starting point for sharing suggestions, product ideas, customer experiences and improvement requests, and for choosing the right route for each.",
    eyebrow: "Feedback",
    lead:
      "Ideas, experiences and requests for improvement are welcome. Choose the route that matches what you want to say.",
    audience: "Customers, test takers, candidates and website visitors",
    intent: "Find the right way to share feedback or an improvement request",
    source: "general-guidance",
    layout: "usecase",
    blocks: [
      {
        type: "text",
        heading: "Why feedback matters here",
        paragraphs: [
          "Assessment software is used by very different people: administrators who build tests, employees who take them, recruiters who read ranked results and candidates who meet the platform for the first time. Each sees something the others do not.",
          "That is why we want to hear from all of them. A confusing step noticed by a first-time candidate is as useful as a suggestion from a long-standing administrator."
        ]
      },
      {
        type: "cards",
        heading: "Choose your route",
        items: [
          { title: "A suggestion or product idea", body: "See the feedback and suggestions page in the support section for how to make one that can be acted on." },
          { title: "A customer experience", body: "Share what went well or badly, in specific terms, through the company contact page." },
          { title: "A formal complaint", body: "Use the complaints page if something went wrong and you want it looked into." },
          { title: "A technical problem", body: "Follow the reporting-an-issue guide instead, since it asks for the details needed." }
        ]
      },
      {
        type: "table",
        heading: "Feedback, complaint or issue",
        columns: ["What you want to say", "Best route"],
        rows: [
          ["I wish the platform did this", "Feedback and suggestions"],
          ["This step confused me", "Feedback and suggestions"],
          ["I am unhappy with how something was handled", "Complaints"],
          ["Something is broken", "Reporting an issue"],
          ["I have a concern about conduct or ethics", "Speak up"]
        ]
      },
      {
        type: "steps",
        heading: "Sending feedback in practice",
        steps: [
          { title: "Decide what kind it is", body: "Use the table above so it reaches the right place." },
          { title: "Be specific", body: "Say what you were doing and what you expected." },
          { title: "State your role", body: "Administrator, learner, candidate or visitor, since each sees things differently." },
          { title: "Send it", body: "Use the company contact page." }
        ]
      },
      {
        type: "callout",
        heading: "No promises on outcomes",
        body: "We read feedback with interest, but no timescale for a reply is given and we cannot promise that any idea will be built."
      },
      {
        type: "text",
        heading: "What makes feedback useful",
        paragraphs: [
          "The most helpful feedback names a situation, not just an opinion. Saying where you were, what you were trying to do and what happened next lets a reader picture it, even if they were not there.",
          "Praise counts too. Knowing which parts of the experience worked for you helps make sure they are protected when other things change, and it keeps the picture balanced."
        ]
      },
      {
        type: "checklist",
        heading: "A good message in brief",
        items: ["Say who you are in broad terms, such as administrator, learner or candidate.","Name the page or task you are writing about.","Describe what happened and what you expected.","Keep to one idea per message so that it can be understood and discussed, and include any context that explains why it matters to you.","Leave out passwords and other private credentials.","Say whether you would welcome a reply, knowing that none can be promised, and how you would prefer to be contacted."]
      },
      {
        "type": "table",
        "heading": "Examples of useful feedback",
        "intro": "Illustrative wording only.",
        "columns": [
          "Less helpful",
          "More helpful"
        ],
        "rows": [
          [
            "The test builder is confusing",
            "I was trying to assemble a test from the question bank and could not tell where to start"
          ],
          [
            "Reports need improving",
            "As an administrator I wanted to share results with a manager and was unsure how"
          ],
          [
            "The candidate experience is poor",
            "As a candidate I was not sure whether webcam proctoring applied before I began"
          ],
          [
            "The website is unclear",
            "The page on learning paths did not explain how it differs from practice mode"
          ]
        ]
      },
      {
        "type": "cards",
        "heading": "Who tends to notice what",
        "intro": "Each group sees a different side of the platform.",
        "items": [
          {
            "title": "Administrators",
            "body": "Setup, roles, assignments and reporting."
          },
          {
            "title": "Employees",
            "body": "Taking tests, receiving learning and viewing progress."
          },
          {
            "title": "Recruiters",
            "body": "Drives, invitations and ranked results."
          },
          {
            "title": "Candidates",
            "body": "The first impression and the clarity of instructions."
          },
          {
            "title": "Visitors",
            "body": "Whether the website answers their questions."
          }
        ]
      },
      {
        "type": "text",
        "heading": "What happens to your feedback",
        "paragraphs": [
          "No process is published here, and no response time is promised. In general, well-run teams read feedback, group similar points together and weigh them against other priorities. A single message may not change anything on its own, but patterns across many messages often do.",
          "That is why specificity matters, and why it is worth sending feedback even if you think others will have said the same. It is also why repeating the same message several times adds little: one clear account is better than many identical ones.",
          "If your message is really a complaint about how something was handled, or a concern about conduct, use the complaints page or the speak-up section so that it is considered in the appropriate way."
        ]
      }
    ],
    faqs: [
      { q: "Will I receive a reply?", a: "No response time is stated here, and we cannot promise an individual reply to every message." },
      { q: "Can I give feedback on the website itself?", a: "Yes. Say which page and what was unclear, missing or wrong." },
      { q: "Should I include passwords or private details?", a: "No. Describe the matter without them." }
    ],
    related: ["complaints"],
    cta: { label: "Contact us", href: "/company/contact" }
  },
  {
    slug: "complaints",
    title: "Complaints",
    h1: "Making a complaint",
    seoTitle: "How to Make a Complaint About Zorfly Services",
    description:
      "How to raise a formal complaint about a service or operation: what to include, who handles what, and what a fair process generally involves.",
    eyebrow: "Complaints",
    lead:
      "If something has gone wrong and you want it formally looked at, this is how to set out your complaint clearly and send it to the right place.",
    audience: "Customers, test takers, candidates and other people affected by a service",
    intent: "Know how to raise a formal complaint and what to include",
    source: "general-guidance",
    layout: "workflow",
    blocks: [
      {
        type: "text",
        heading: "What this channel is for",
        paragraphs: [
          "A complaint is an expression of dissatisfaction about a service, an action or a failure to act, where you would like the matter looked into. It differs from a suggestion, which looks forward, and from a technical issue report, which asks for a fault to be fixed.",
          "Many matters are decided by the organisation that runs your assessment rather than by Zorfly. Examples include whether a retake is allowed, what counts as a pass, or the outcome of a hiring decision. If that is your concern, begin with your company administrator or the recruiter, since they hold the decision."
        ]
      },
      {
        type: "steps",
        heading: "How to raise a complaint",
        steps: [
          { title: "Check who owns the decision", body: "If a company or recruiter made the decision, approach them first." },
          { title: "Gather the facts", body: "Note dates, what happened and who was involved, in the order it occurred." },
          { title: "State what you want", body: "Say what outcome would resolve the matter, such as a review, a correction or an explanation." },
          { title: "Send it in writing", body: "Use the company contact page and label the message as a complaint." },
          { title: "Keep a record", body: "Save a copy of what you sent and note when you sent it." }
        ]
      },
      {
        type: "checklist",
        heading: "What to include",
        items: [
          "Your name and how you are connected, for example employee, candidate or administrator.",
          "The company or recruitment drive concerned.",
          "A plain account of what happened, with dates.",
          "What you have already done to resolve it.",
          "The outcome you are seeking.",
          "How you would like to be contacted."
        ]
      },
      {
        type: "table",
        heading: "Who handles which concern",
        columns: ["Concern", "First stop"],
        rows: [
          ["A test rule or result set by your company", "Your assessment owner or administrator"],
          ["A recruitment outcome", "The recruiter"],
          ["How the platform behaved", "Reporting an issue, then support"],
          ["The service or conduct of Zorfly itself", "This complaints route via the contact page"],
          ["Suspected misconduct or fraud", "The speak-up section"]
        ]
      },
      {
        type: "cards",
        heading: "What a fair process generally involves",
        intro: "General good practice, not a published commitment.",
        items: [
          { title: "Acknowledgement", body: "You are told the complaint has been received." },
          { title: "Impartial look", body: "Someone considers the facts without prejudging them." },
          { title: "A reasoned answer", body: "You receive an explanation, not just a verdict." },
          { title: "Learning", body: "Where something went wrong, it informs improvements." }
        ]
      },
      {
        type: "callout",
        heading: "No response times promised",
        body: "No response time or outcome is promised on this page. Please do not send passwords or other private credentials with a complaint."
      },
      {
        type: "text",
        heading: "Keeping the conversation constructive",
        paragraphs: [
          "Complaints are easier to resolve when they are factual and calm. Describe what happened rather than characterising people, and say clearly which part you consider unfair or wrong.",
          "If you are not satisfied with a reply, say why in a short follow-up and refer to the earlier message. Avoid sending the same complaint through several routes at once, as that tends to slow things down rather than speed them up."
        ]
      },
      {
        "type": "text",
        "heading": "When a complaint concerns an individual",
        "paragraphs": [
          "Complaints sometimes involve how a person behaved rather than how a service worked. In that situation, describe the behaviour and its effect, and avoid guessing at motive. If the concern is about misconduct, fraud or harassment, the speak-up section explains routes designed for those matters, which may suit you better than a service complaint.",
          "If you are unsure which applies, begin with the page that best fits what happened and explain in your message that you were not certain. Reasonable readers will redirect a message if necessary."
        ]
      },
      {
        "type": "checklist",
        "heading": "Before you send",
        "intro": "Check these points once more.",
        "items": [
          "Have I separated facts from opinion?",
          "Is my timeline in the right order?",
          "Have I said what I would like to happen?",
          "Have I removed passwords and private credentials?",
          "Have I kept a copy?"
        ]
      },
      {
        "type": "text",
        "heading": "Remedies and expectations",
        "paragraphs": [
          "Before you write, think about what would satisfy you. Some people want an explanation, some a correction, some a review of a decision and some simply want to know that the matter has been noted. Saying which it is makes it far easier for a reader to respond appropriately.",
          "Be realistic as well. A complaint about a decision made by your employer or a recruiter cannot be reversed by a software supplier, and a complaint about a rule set by a company may be best resolved by that company. Zorfly can look into how its own service behaved, but no outcome is promised on this page.",
          "If matters are not resolved to your satisfaction, you may have other options outside the supplier relationship, such as an employer's grievance procedure or an independent advice service. Seek advice suited to your own circumstances."
        ]
      }
    ],
    faqs: [
      { q: "Can I complain about my test result?", a: "Start with the company that ran the test, since results and pass marks are its decisions." },
      { q: "Is there a complaints phone number?", a: "None is listed. Use the company contact page." },
      { q: "Is a complaint the same as feedback?", a: "No. Feedback offers ideas and impressions. A complaint asks for a matter to be looked into." }
    ],
    related: ["overview"],
    cta: { label: "Contact us", href: "/company/contact" }
  }
];

const speakUp: PageContent[] = [
  {
    slug: "overview",
    title: "Speak up",
    h1: "Speaking up about ethical concerns",
    seoTitle: "Speak Up: Raising Ethical Concerns Safely",
    description:
      "A guide to raising concerns about misconduct, fraud or unethical behaviour, how confidentiality works in general terms, and where to go in an emergency.",
    eyebrow: "Speak up",
    lead:
      "If something seems wrong, saying so matters. This section explains how to raise a concern thoughtfully and what to expect, in general terms.",
    audience: "Employees, candidates, customers, partners and suppliers",
    intent: "Understand how to raise an ethical concern and which page applies",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "callout",
        heading: "Emergencies and crimes",
        body: "If anyone is in immediate danger, contact the emergency services. If you believe a crime has been committed, you can also contact the relevant authorities directly. Nothing in this section replaces that."
      },
      {
        type: "text",
        heading: "What this section is, and is not",
        paragraphs: [
          "This section describes, in general terms, how people can raise concerns about misconduct, fraud and unethical behaviour. It gives honest, generic guidance on preparing a report and on how such reports are usually handled.",
          "It does not advertise a hotline, a dedicated mailbox or a case-management system, because none is verified. Until a dedicated channel is published, concerns can be raised through the company contact page at /company/contact. It also does not describe the legal protections of any particular country, which depend on where you are and your circumstances."
        ]
      },
      {
        type: "cards",
        heading: "Which page applies",
        items: [
          { title: "Anonymous reports", body: "How anonymity can work, where it is supported, and its limits." },
          { title: "Ethics concerns", body: "Fraud, bribery, conflicts of interest and policy violations." },
          { title: "Workplace conduct", body: "Harassment, discrimination and other inappropriate behaviour." },
          { title: "Whistleblowing", body: "Procedures, confidentiality and protections in general terms." }
        ]
      },
      {
        type: "steps",
        heading: "Raising a concern step by step",
        steps: [
          { title: "Make sure you are safe", body: "If there is danger, call the emergency services first." },
          { title: "Write down what you know", body: "Facts, dates and who was involved, separated from what you merely suspect." },
          { title: "Choose a route", body: "Pick the page that best fits the nature of your concern." },
          { title: "Submit through the contact page", body: "Say that it is a speak-up matter and keep the description factual." },
          { title: "Keep your own record", body: "Note what you sent and when." }
        ]
      },
      {
        type: "checklist",
        heading: "What helps a report be understood",
        items: [
          "What happened, in order.",
          "When and where it happened.",
          "Who was involved, described factually.",
          "Whether anyone else knows.",
          "Any documents that exist, without attaching private credentials.",
          "Whether you want to be contacted, and how."
        ]
      },
      {
        type: "callout",
        heading: "Legal review required",
        body: "The wording of this section, including any statements about confidentiality or protection, must be reviewed by Zorfly's legal counsel before publication."
      },
      {
        type: "text",
        heading: "Before you decide",
        paragraphs: [
          "Raising a concern is a serious step, and it is reasonable to take time over it. Consider whether an informal conversation could settle the matter, whether others are affected, and what outcome you are realistically hoping for.",
          "Whatever you decide, treat the facts carefully. A report that is accurate, calm and specific is more likely to be taken seriously and examined fairly, and it is kinder to everyone named in it."
        ]
      },
      {
        type: "checklist",
        heading: "Things to keep in mind",
        items: ["Report what you know, and say clearly what you only suspect.","Do not confront people or investigate on your own, since that can put you or others at risk and may compromise a fair examination.","Keep your own dated notes, stored safely.","Think about whether anonymity or confidentiality suits you better.","Do not include passwords or other private credentials.","Remember that outcomes cannot be promised, that fair processes take time, and that you may wish to take independent advice."]
      },
      {
        "type": "cards",
        "heading": "Principles behind a good speak-up process",
        "intro": "General principles, not published Zorfly commitments.",
        "items": [
          {
            "title": "Seriousness",
            "body": "Every concern is considered on its merits."
          },
          {
            "title": "Fairness",
            "body": "The person raising a concern and the person it concerns both deserve a fair hearing."
          },
          {
            "title": "Confidentiality",
            "body": "Information is shared only with those who need it."
          },
          {
            "title": "No retaliation",
            "body": "Raising a concern in good faith should not lead to punishment."
          }
        ]
      },
      {
        "type": "table",
        "heading": "Matching a concern to a page",
        "intro": "A quick guide.",
        "columns": [
          "If your concern is about",
          "Go to"
        ],
        "rows": [
          [
            "Wanting to stay unnamed",
            "Anonymous reports"
          ],
          [
            "Fraud, bribery or conflicts of interest",
            "Ethics concerns"
          ],
          [
            "Harassment or discrimination",
            "Workplace conduct"
          ],
          [
            "Serious wrongdoing and what protects you",
            "Whistleblowing"
          ]
        ]
      },
      {
        "type": "text",
        "heading": "What confidentiality means in general",
        "paragraphs": [
          "In general, confidentiality means that the people who receive a concern keep it to themselves and share it only with those who need to know to look into it. It is a practical commitment, not an absolute guarantee, since the law or the needs of an examination can sometimes require wider disclosure.",
          "What cannot be promised here is any specific level of protection, since none has been published. If confidentiality is very important to you, say so in your message, and consider taking independent advice before you go further.",
          "The same applies to outcomes. A concern that is raised fairly and examined carefully may or may not lead to action, and fair processes take time. Expecting honest treatment rather than a particular result is the most realistic starting point."
        ]
      }
    ],
    related: ["anonymous-report", "ethics", "workplace", "whistleblower"],
    cta: { label: "Raise a concern", href: "/company/contact" }
  },
  {
    slug: "anonymous-report",
    title: "Anonymous reports",
    h1: "Making an anonymous report",
    seoTitle: "Anonymous Reports: Confidentiality and Procedure",
    description:
      "What anonymous reporting means, where it may be supported, how it differs from confidentiality, and how to write a useful report without identifying yourself.",
    eyebrow: "Anonymous",
    lead:
      "Some people prefer not to be named when they raise a concern. Here is what that means in practice, and what cannot be promised.",
    audience: "Anyone considering raising a concern without giving their name",
    intent: "Understand anonymous reporting, its limits and how to do it well",
    source: "general-guidance",
    layout: "reference",
    blocks: [
      {
        type: "callout",
        heading: "Safety first",
        body: "In an emergency, contact the emergency services. For suspected crimes you may also contact the authorities directly."
      },
      {
        type: "text",
        heading: "Anonymous and confidential are different",
        paragraphs: [
          "An anonymous report is one where the person making it is not identified at all. A confidential report is one where the reader knows who you are but agrees to restrict who else learns it. People often mix the two up, and the difference affects how a matter can be looked into.",
          "Anonymity is offered only where supported. Zorfly has not published a dedicated anonymous channel, so this page cannot promise that your identity will be hidden. The company contact page is the current route, and a message sent through any form or address may carry information about you that you did not intend to share. Think about that before you rely on it."
        ]
      },
      {
        type: "table",
        heading: "Anonymous compared with confidential",
        columns: ["Aspect", "Anonymous", "Confidential"],
        rows: [
          ["Is your name known to the reader?", "No", "Yes"],
          ["Can the reader ask you follow-up questions?", "Usually not", "Yes, if you agree"],
          ["How easily can the matter be looked into?", "Depends on the detail you give", "Easier, because questions can be put to you"],
          ["Can anonymity be guaranteed?", "Not on this page", "Not applicable"]
        ]
      },
      {
        type: "steps",
        heading: "Writing a useful report without your name",
        steps: [
          { title: "Focus on facts", body: "Describe what happened, when and where, in a neutral tone." },
          { title: "Avoid identifying details about yourself", body: "Leave out personal details that could point to you, unless they are essential." },
          { title: "Give enough detail to act on", body: "A vague report is hard to examine. Specific times, places and documents help." },
          { title: "Decide how to be reached", body: "If you want a reply, think carefully about a contact route that does not reveal you." },
          { title: "Keep your own record", body: "Store a note of what you reported and when." }
        ]
      },
      {
        type: "checklist",
        heading: "Think before you submit",
        items: [
          "Could the content itself reveal who you are?",
          "Do you want a reply, and is that compatible with staying anonymous?",
          "Could a different route, such as a confidential one, serve you better?",
          "Have you separated fact from suspicion?"
        ]
      },
      {
        type: "callout",
        heading: "Legal review required",
        body: "Any statement about anonymity, confidentiality or protection on this page must be reviewed by Zorfly's legal counsel before it is published or relied upon."
      },
      {
        type: "text",
        heading: "Limits worth understanding",
        paragraphs: [
          "Even when a report is sent without a name, the way it is written can point to its author. Unusual phrases, details only a few people know, or the timing of events may all narrow the field. That is not a reason to stay silent, but it is a reason to read your message once more before sending it.",
          "Anonymous reports can also be harder to act on, since questions cannot be put to the author. Where you are comfortable doing so, a confidential report, in which your name is known but protected, often allows a fuller and fairer look at the matter."
        ]
      },
      {
        "type": "cards",
        "heading": "Channels and what they can reveal",
        "intro": "General observations. Check any channel before you rely on it.",
        "items": [
          {
            "title": "A web form",
            "body": "May record technical details about your device or connection."
          },
          {
            "title": "A message you write",
            "body": "Its style or content may identify you to people who know you."
          },
          {
            "title": "A document you attach",
            "body": "May carry hidden information about its author."
          },
          {
            "title": "A phone call",
            "body": "Voice and number may be recognisable."
          }
        ]
      },
      {
        "type": "steps",
        "heading": "If you want a reply without revealing yourself",
        "intro": "Possible ways to keep a conversation open.",
        "steps": [
          {
            "title": "Think about what you need",
            "body": "Decide whether you need answers or only want the matter looked into."
          },
          {
            "title": "Consider a neutral route",
            "body": "A contact method not linked to your name may help."
          },
          {
            "title": "State your wishes clearly",
            "body": "Say that you want to remain anonymous and why."
          },
          {
            "title": "Accept the limits",
            "body": "A reader may be unable to ask questions or report back."
          }
        ]
      },
      {
        "type": "text",
        "heading": "Alternatives to anonymity",
        "paragraphs": [
          "If you are worried about being identified, a confidential report may be an alternative. Here, the reader knows who you are but agrees to limit who else is told. This allows follow-up questions, which often makes it possible to examine the matter properly.",
          "Another option is to start with a smaller step, such as asking a trusted person for informal advice about whether something is worth raising. This does not commit you to anything, and it may help you decide how to proceed.",
          "Whichever you choose, be honest with yourself about the risks. No channel can remove them entirely, and this page deliberately avoids promising what cannot be verified. Take independent advice if the stakes for you are high."
        ]
      }
    ],
    related: ["overview", "whistleblower", "ethics", "workplace"],
    cta: { label: "Go to the contact page", href: "/company/contact" }
  },
  {
    slug: "ethics",
    title: "Ethics concerns",
    h1: "Raising ethics concerns: fraud, bribery and conflicts",
    seoTitle: "Report Ethical Concerns: Fraud, Bribery, Conflicts",
    description:
      "What counts as an ethical concern, from fraud and bribery to conflicts of interest and policy violations, and how to describe one clearly and fairly.",
    eyebrow: "Ethics",
    lead:
      "Ethical concerns are not always obvious wrongdoing. This page helps you recognise what may be worth raising and describe it responsibly.",
    audience: "Employees, customers, partners and suppliers",
    intent: "Recognise ethical concerns and report them clearly",
    source: "general-guidance",
    layout: "usecase",
    blocks: [
      {
        type: "callout",
        heading: "Danger and crime",
        body: "If someone is in immediate danger, call the emergency services. If you believe a crime is taking place, contact the relevant authorities directly."
      },
      {
        type: "cards",
        heading: "Examples of concerns",
        intro: "General illustrations, not a complete or official list.",
        items: [
          { title: "Fraud", body: "Deliberately deceiving someone for gain, such as falsifying records or results." },
          { title: "Bribery", body: "Offering, giving or accepting something of value to influence a decision improperly." },
          { title: "Conflicts of interest", body: "A personal interest that could influence, or appear to influence, a professional decision." },
          { title: "Policy violations", body: "Ignoring rules that exist to keep conduct fair and honest." },
          { title: "Assessment integrity", body: "Attempts to manipulate tests, scoring or recruitment rankings." }
        ]
      },
      {
        type: "text",
        heading: "An illustrative example",
        paragraphs: [
          "Illustrative example: a person involved in selecting suppliers notices that a relative runs one of the businesses being considered, and that this has not been mentioned. No wrongdoing has been proved, but the situation is the kind of conflict of interest that is usually better disclosed than hidden.",
          "In a case like that, the useful report states the facts as known, such as who, what and when. It leaves out conclusions about motive. A reader can then look into it fairly, and the person concerned has a chance to explain."
        ]
      },
      {
        type: "steps",
        heading: "How to raise an ethics concern",
        steps: [
          { title: "Separate fact from belief", body: "Write what you saw or know first, then what you suspect." },
          { title: "Do not investigate alone", body: "Avoid confronting people or gathering evidence in ways that could cause harm or break rules." },
          { title: "Choose a route", body: "Use the company contact page, or the anonymous or whistleblower pages if they suit you better." },
          { title: "Describe it clearly", body: "Include dates, places, people and any documents that exist." },
          { title: "Expect fairness, not instant answers", body: "Matters of this kind need careful, impartial examination." }
        ]
      },
      {
        type: "checklist",
        heading: "Ask yourself first",
        items: [
          "Is this a rule being broken, or a decision I simply disagree with?",
          "Do I have facts, or only a feeling?",
          "Is there a safe and obvious person to ask first, such as a manager?",
          "Would raising it formally be the better course?"
        ]
      },
      {
        type: "callout",
        heading: "Legal review required",
        body: "This guidance and any statement about how reports are handled must be reviewed by Zorfly's legal counsel before publication."
      },
      {
        type: "text",
        heading: "When to speak to someone first",
        paragraphs: [
          "Not every uncomfortable situation needs a formal report. If you are unsure whether something breaches a rule, a quiet conversation with a manager, a compliance contact or another trusted person can clarify matters. Choose someone who is not involved in the conduct you are worried about.",
          "If that feels unsafe, or if the person you would normally approach is involved, move directly to a formal route. Concerns about serious wrongdoing should not be left because the obvious person to tell is the wrong one."
        ]
      },
      {
        type: "text",
        heading: "Protecting the people involved",
        paragraphs: [
          "Concerns about conduct affect real people, including those who are named. Keep your description to what you know, avoid sharing it beyond the people who need it, and resist the urge to discuss it publicly while it is being considered.",
          "A fair process protects both the person raising the concern and the person it concerns, and that is the reason to stay factual even when you feel strongly."
        ]
      },
      {
        "type": "table",
        "heading": "Fact, inference and opinion",
        "intro": "Separate these three when you write a report.",
        "columns": [
          "Kind",
          "Example form"
        ],
        "rows": [
          [
            "Fact",
            "On a given date I saw a document that had been altered"
          ],
          [
            "Inference",
            "I believe the alteration was made to change a result"
          ],
          [
            "Opinion",
            "I think the person involved cannot be trusted"
          ]
        ]
      },
      {
        "type": "checklist",
        "heading": "Gathering information safely",
        "intro": "General cautions.",
        "items": [
          "Only record what you are properly entitled to see.",
          "Do not copy confidential material you are not authorised to hold.",
          "Do not access systems or accounts that are not yours.",
          "Do not pressure others to talk.",
          "If unsure whether you may keep something, say so when you report."
        ]
      },
      {
        "type": "text",
        "heading": "What happens after a report, in general",
        "paragraphs": [
          "Good practice varies, but a report is usually acknowledged, assessed for seriousness and then either examined or referred to someone better placed to deal with it. People who are named normally have a chance to respond, and the examination looks at evidence rather than reputation.",
          "If the concern is substantiated, action may follow, which might include changes to controls, further training or disciplinary steps. If it is not, the person who raised it should still not suffer for raising it in good faith.",
          "Because Zorfly has not published a dedicated process, the points above describe general practice rather than commitments. The most useful thing you can do is to give a clear, factual report, and to keep your own notes of what you sent and when."
        ]
      }
    ],
    related: ["overview", "whistleblower", "workplace", "anonymous-report"],
    cta: { label: "Raise a concern", href: "/company/contact" }
  },
  {
    slug: "workplace",
    title: "Workplace conduct",
    h1: "Raising concerns about workplace conduct",
    seoTitle: "Report Harassment, Discrimination and Misconduct",
    description:
      "How to raise concerns about harassment, discrimination and inappropriate workplace behaviour, what to record and what a careful process generally looks like.",
    eyebrow: "Workplace",
    lead:
      "Everyone should be treated with dignity at work. If that has not happened, this page explains how to record and raise the matter.",
    audience: "Employees, contractors, candidates and others affected by workplace behaviour",
    intent: "Understand how to raise harassment, discrimination or misconduct concerns",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "callout",
        heading: "If you are in danger",
        body: "Contact the emergency services if you or anyone else is at immediate risk. For criminal matters, you can also contact the police or other authorities directly."
      },
      {
        type: "text",
        heading: "What this covers",
        paragraphs: [
          "Workplace misconduct includes harassment, discrimination, bullying, threatening behaviour and other conduct that makes it unreasonable or unsafe for someone to do their job. It can occur between colleagues, towards candidates, or involve customers and suppliers.",
          "Zorfly has not published a dedicated workplace conduct channel. This page is generic guidance, and the current route for raising a concern with Zorfly is the company contact page at /company/contact. If the behaviour happened within your own employer, your employer's policies and procedures usually apply first."
        ]
      },
      {
        type: "cards",
        heading: "Kinds of behaviour people raise",
        items: [
          { title: "Harassment", body: "Unwanted conduct that violates dignity or creates an intimidating, hostile or offensive environment." },
          { title: "Discrimination", body: "Less favourable treatment connected to personal characteristics." },
          { title: "Bullying", body: "Repeated behaviour that undermines, humiliates or isolates a person." },
          { title: "Inappropriate behaviour", body: "Conduct that falls below reasonable professional standards, even if it does not fit a neat label." }
        ]
      },
      {
        type: "steps",
        heading: "Recording and raising the matter",
        steps: [
          { title: "Write it down promptly", body: "Note what happened, when, where and who was present, while it is fresh." },
          { title: "Keep what exists", body: "Save relevant messages or documents, taking care not to breach any rules about confidential material." },
          { title: "Consider an informal route", body: "Some matters are resolved by a conversation with a manager or another trusted person." },
          { title: "Raise it formally if needed", body: "Use your employer's procedure, or the contact page for matters involving Zorfly." },
          { title: "Look after yourself", body: "Seek support from people you trust or from independent advice services." }
        ]
      },
      {
        type: "checklist",
        heading: "What to put in a report",
        items: [
          "The date, time and place of each incident.",
          "What was said or done, in as plain terms as you can manage.",
          "Anyone who witnessed it.",
          "Whether it has happened before.",
          "How it affected you or others.",
          "What outcome you are hoping for."
        ]
      },
      {
        type: "callout",
        heading: "Legal review required",
        body: "Statements on this page about process, confidentiality or protection must be reviewed by Zorfly's legal counsel before publication."
      },
      {
        type: "text",
        heading: "Support beyond a report",
        paragraphs: [
          "Raising a formal concern is one option, and not the only one. Many people find it helps to talk to someone outside the situation, such as a trusted colleague, a representative body, an independent advice service or a health professional.",
          "Whatever you decide, there is no obligation to put up with behaviour that makes you feel unsafe. Take the time you need, and remember that the order in which you take steps is your choice, within any deadlines that your employer's procedures or the law may set."
        ]
      },
      {
        type: "text",
        heading: "Bystanders and witnesses",
        paragraphs: [
          "You do not have to be the target of behaviour to raise a concern about it. Witnesses often notice patterns that individuals cannot see for themselves, and a calm account of what you observed can be valuable.",
          "If you are a manager and someone tells you about a concern, listen without judgement, record what you are told, and pass it on through the proper route rather than trying to resolve it privately."
        ]
      },
      {
        "type": "table",
        "heading": "Informal and formal routes compared",
        "intro": "General comparison.",
        "columns": [
          "Aspect",
          "Informal",
          "Formal"
        ],
        "rows": [
          [
            "Speed",
            "Often quicker",
            "May take longer"
          ],
          [
            "Record",
            "Usually none",
            "Written record"
          ],
          [
            "Outcome",
            "Agreed informally",
            "Reasoned decision"
          ],
          [
            "Best when",
            "Behaviour is minor and the person may change",
            "Behaviour is serious, repeated or unsafe"
          ]
        ]
      },
      {
        "type": "cards",
        "heading": "Impact worth describing",
        "intro": "Mention the effects, not only the events.",
        "items": [
          {
            "title": "On work",
            "body": "Whether you have been unable to do your job properly."
          },
          {
            "title": "On wellbeing",
            "body": "How you feel and whether your health has been affected."
          },
          {
            "title": "On others",
            "body": "Whether colleagues or candidates have been affected."
          },
          {
            "title": "On attendance",
            "body": "Whether you have avoided work or places because of it."
          }
        ]
      },
      {
        "type": "text",
        "heading": "What a careful response looks like",
        "paragraphs": [
          "In general, a careful response to a conduct concern takes it seriously, protects the person who raised it from further harm while the matter is looked into, gives those involved a chance to be heard and decides on proportionate action. It also keeps information confidential as far as possible.",
          "Delays and silence are common frustrations. If you do not hear back, it is reasonable to ask politely what is happening, and to keep your own record of when you asked.",
          "These are general points, not promises from Zorfly. If your concern relates to your own employer, its policies will normally apply first, and you may also wish to seek independent advice about your rights, which vary by country."
        ]
      }
    ],
    related: ["overview", "ethics", "anonymous-report", "whistleblower"],
    cta: { label: "Raise a concern", href: "/company/contact" }
  },
  {
    slug: "whistleblower",
    title: "Whistleblowing",
    h1: "Whistleblowing: procedure and confidentiality",
    seoTitle: "Whistleblowing Procedure and Confidentiality",
    description:
      "A general explanation of whistleblowing: what it is, how a careful procedure works, what confidentiality means and why protections depend on where you are.",
    eyebrow: "Whistleblowing",
    lead:
      "Blowing the whistle means raising a serious concern about wrongdoing. This page explains the general idea and is honest about what it cannot promise.",
    audience: "Anyone who has seen serious wrongdoing and is deciding what to do",
    intent: "Understand whistleblowing procedure, confidentiality and protections in general terms",
    source: "general-guidance",
    layout: "workflow",
    blocks: [
      {
        type: "callout",
        heading: "Immediate danger or crime",
        body: "If anyone is in immediate danger, call the emergency services. If you believe a crime has been committed, you can report it to the authorities yourself."
      },
      {
        type: "text",
        heading: "What whistleblowing means",
        paragraphs: [
          "Whistleblowing is the disclosure of information about serious wrongdoing, such as fraud, corruption, danger to others or a deliberate cover-up, made by someone who has come across it, often through work. It is usually distinguished from an ordinary grievance, which concerns a person's own treatment.",
          "Zorfly has not published a dedicated whistleblowing channel, case-management tool or named reviewer. Until one is published, the route is the company contact page at /company/contact. Legal protection for people who raise concerns varies between countries and depends on circumstances, so this page does not state or promise any."
        ]
      },
      {
        type: "steps",
        heading: "How a careful procedure generally works",
        intro: "General description of good practice, not a published Zorfly commitment.",
        steps: [
          { title: "Receipt", body: "The concern is received and recorded, and the person raising it is told it has arrived, where a way to reach them exists." },
          { title: "Initial assessment", body: "Someone suitably independent decides whether the concern falls within the procedure and what needs to happen next." },
          { title: "Examination", body: "The facts are looked into fairly, including hearing from those concerned." },
          { title: "Outcome", body: "Action is taken where it is justified, and feedback is given as far as confidentiality allows." },
          { title: "Protection from retaliation", body: "Good procedures make clear that raising a concern in good faith must not lead to punishment." }
        ]
      },
      {
        type: "table",
        heading: "Confidentiality in plain terms",
        columns: ["Meaning", "In practice"],
        rows: [
          ["Your identity is restricted", "Only those who need to know are told who raised the concern"],
          ["It is not an absolute promise", "The law, or the needs of an investigation, can in some cases require disclosure"],
          ["Your own conduct matters too", "Sharing a concern widely yourself can undermine confidentiality"]
        ]
      },
      {
        type: "checklist",
        heading: "Before you raise a serious concern",
        items: [
          "Check whether you hold information you are legally or contractually bound to protect.",
          "Consider independent legal advice about protections in your jurisdiction.",
          "Be clear about what you know first-hand.",
          "Keep notes of what you disclose and to whom.",
          "Avoid collecting evidence in ways that break rules or the law."
        ]
      },
      {
        type: "callout",
        heading: "Legal review required",
        body: "Any statement about procedure, confidentiality or protection on this page must be reviewed by Zorfly's legal counsel before it is published or relied upon."
      },
      {
        type: "text",
        heading: "Choosing between routes",
        paragraphs: [
          "People who see serious wrongdoing often have several possible places to go: an internal channel, a regulator or another outside body, or a lawyer. Each has different consequences for confidentiality and for any legal protection that may apply.",
          "Independent legal advice before you act is usually wise, particularly where you may owe duties of confidentiality. Public disclosure, such as going to the media, is generally a last resort and can affect protections, so understand the rules in your own jurisdiction first."
        ]
      },
      {
        type: "text",
        heading: "If you have already raised it",
        paragraphs: [
          "If you have raised a concern and feel that nothing has happened, record the dates and what you were told, and consider the next appropriate route. Do not assume that silence means the matter is closed, but do not assume bad faith either.",
          "Throughout, keep your notes factual and separate from any commentary, so that if you later need advice, you can show clearly what you knew and when."
        ]
      },
      {
        "type": "table",
        "heading": "Whistleblowing compared with a grievance",
        "intro": "General distinction.",
        "columns": [
          "Aspect",
          "Whistleblowing",
          "Grievance"
        ],
        "rows": [
          [
            "Concerns",
            "Wrongdoing affecting others or the public",
            "Your own treatment or conditions"
          ],
          [
            "Typical examples",
            "Fraud, danger, cover-ups",
            "Pay, workload, personal disputes"
          ],
          [
            "Typical route",
            "A designated disclosure route",
            "An employer's grievance procedure"
          ]
        ]
      },
      {
        "type": "checklist",
        "heading": "What to record",
        "intro": "Keep a careful, factual note.",
        "items": [
          "What you saw or heard, and when.",
          "Who was present.",
          "Any documents involved, described but not carelessly copied.",
          "Who you told, when and what they said.",
          "Any changes in how you have been treated since."
        ]
      },
      {
        "type": "text",
        "heading": "Protection against retaliation",
        "paragraphs": [
          "One of the biggest worries for anyone considering blowing the whistle is what might happen to them afterwards. Many legal systems offer some protection to people who raise concerns in good faith, but the details differ, and some apply only in particular circumstances or to particular routes.",
          "Because this page makes no claim about any jurisdiction, it cannot tell you what protects you. What it can say is that you should find out before acting, ideally with independent advice, and that you should keep records of any adverse treatment that follows.",
          "Good faith matters. Concerns raised honestly on reasonable grounds are generally treated very differently from those made maliciously, so take care to be accurate and to distinguish what you know from what you suspect."
        ]
      }
    ],
    related: ["overview", "anonymous-report", "ethics", "workplace"],
    cta: { label: "Raise a concern", href: "/company/contact" }
  }
];

const support: PageContent[] = [
  {
    slug: "faq",
    title: "Quick answers",
    h1: "Quick answers across Zorfly topics",
    seoTitle: "Quick Answers: Billing, Accounts, Products, Operations",
    description:
      "Short cross-topic answers on products, services, billing, accounts and operations, with pointers to the pages that go deeper on each subject.",
    eyebrow: "Quick answers",
    lead:
      "A fast reference for questions that cut across topics. Each answer points you to the page that goes further.",
    audience: "Customers, administrators and evaluators",
    intent: "Get short answers across products, billing, accounts and operations",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "table",
        heading: "Quick answers by subject",
        columns: ["Subject", "Short answer", "Go deeper"],
        rows: [
          ["Products", "Assessment, learning, recruitment and reporting around mistake finding", "/products"],
          ["Services", "Described in the services section", "/services"],
          ["Billing", "Managed by platform operators in the Master Panel; no prices are published here", "/pricing"],
          ["Accounts", "Sign in at app.zorfly.com/log-in with the access you were given", "/support/account-and-sign-in-help"],
          ["Operations", "Companies are isolated; operators manage tenants and plans", "/master-panel"]
        ]
      },
      {
        type: "text",
        heading: "Billing and plans",
        paragraphs: [
          "Billing and plans are handled by platform operators through the Master Panel, alongside tenants and integrations. No prices or plan names are published in the help section, so a question about cost is best taken to the company contact page.",
          "If you are a company administrator and a billing question arises, say so when you contact us, because operator-level matters are dealt with differently from everyday workspace questions."
        ]
      },
      {
        type: "cards",
        heading: "Cross-topic answers",
        items: [
          { title: "Who sees our data?", body: "Companies work in fully isolated workspaces with database-level isolation, and within a company access follows roles and permissions." },
          { title: "Can we run hiring tests?", body: "Yes. Proctored assessments can be extended to recruitment through public application links or invite-only access." },
          { title: "Do tests need a webcam?", body: "Only where the company running the test has chosen webcam proctoring." },
          { title: "What if we need a certificate?", body: "Certificates are part of the reporting side of the platform." }
        ]
      },
      {
        type: "steps",
        heading: "Finding the right person",
        steps: [
          { title: "Decide what kind of question it is", body: "Product behaviour, company settings, billing or an idea." },
          { title: "Try the topic pages", body: "The existing general and assessment FAQs cover the basics in more depth." },
          { title: "Ask your administrator", body: "Company settings are theirs to answer." },
          { title: "Use the contact route", body: "For anything else, go through the company contact page." }
        ]
      },
      {
        type: "checklist",
        heading: "Things not covered here",
        items: [
          "Prices and plan names.",
          "Uptime or response-time figures.",
          "Named certifications or standards.",
          "A phone number or support mailbox."
        ]
      },
      {
        type: "text",
        heading: "A note on the limits of quick answers",
        paragraphs: [
          "Short answers necessarily leave out detail, and many aspects of the platform depend on how each company has configured it. Where an answer depends on a company decision, the quickest correct reply comes from your own administrator.",
          "If your question touches security or compliance, the trust section explains what is and is not claimed. For anything that needs a person, the contact page is the verified route."
        ]
      },
      {
        type: "text",
        heading: "How to read the table above",
        paragraphs: [
          "The table is a signpost, not a contract. Where it names a page, that page holds the fuller description, and where it names a Master Panel function, that function is managed by platform operators rather than by ordinary company users.",
          "Anything the table does not mention is simply not covered here, and should be raised with us through the company contact page."
        ]
      },
      {
        "type": "cards",
        "heading": "Short answers on operations",
        "intro": "Cross-topic points that are easily missed.",
        "items": [
          {
            "title": "Workspaces",
            "body": "Each company has its own isolated workspace."
          },
          {
            "title": "Reporting",
            "body": "Dashboards, analytics, scheduled report emails, data exports and certificates are part of the platform."
          },
          {
            "title": "Scheduling",
            "body": "Assessments can be scheduled, with automated reminders."
          },
          {
            "title": "Integrations",
            "body": "Operators manage integrations in the Master Panel, including the Servexa support integration."
          }
        ]
      },
      {
        "type": "checklist",
        "heading": "Questions best sent to an administrator",
        "intro": "These depend on company settings.",
        "items": [
          "Can I retake this test?",
          "Is my assessment proctored?",
          "Who can see my results?",
          "Why was this learning assigned to me?",
          "When does this assessment close?"
        ]
      },
      {
        "type": "text",
        "heading": "When to use which page",
        "paragraphs": [
          "This page is meant for speed. If you already know your topic, jump to the matching deeper page: general FAQs for what the platform is, assessment FAQs for tests and proctoring, learning FAQs for materials and paths, recruitment FAQs for drives and candidates, and platform FAQs for workspaces and the Master Panel.",
          "If you need to do something rather than learn something, the account and sign-in page covers access, the reporting page covers faults and the feedback page covers ideas. Questions that need a person go through the contact routes.",
          "If a topic is not covered anywhere, that is useful to know. Tell us through the feedback route so the gap can be considered."
        ]
      }
    ],
    faqs: [
      { q: "Where do I find a price?", a: "Prices are not published. Ask through the company contact page." },
      { q: "Is there one page for everything?", a: "This page gives short answers. The help centre and topic pages go deeper." },
      { q: "Who handles billing queries?", a: "Billing is managed by platform operators, so mention it when you contact us." }
    ],
    related: ["general-faqs", "account-and-sign-in-help", "contacting-support"],
    cta: { label: "Contact us", href: "/company/contact" }
  },
  {
    slug: "help-centre",
    title: "Find help",
    h1: "Finding help and self-service guidance",
    seoTitle: "Find Help: Guides, Troubleshooting and Self-Service",
    description:
      "How to find help without contacting anyone: which support pages to try, how to troubleshoot, where tutorials and guides live and when to escalate.",
    eyebrow: "Self-service",
    lead:
      "Most questions can be answered without waiting for a reply. This page shows where to look and in what order.",
    audience: "Employees, candidates, administrators and operators",
    intent: "Know how to find help articles, troubleshooting and guides on the site",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "How the help material is arranged",
        paragraphs: [
          "Help is arranged by the task you have in mind rather than by feature name. There is no search box on these pages, so browsing by topic is the way to find things. The support section holds topic FAQs, sign-in help, an issue-reporting guide and a feedback page, while longer how-to material sits in the resources section.",
          "That arrangement rewards a moment of thought about what you are actually trying to do. Naming the task, such as taking a test, assigning learning or reading ranked results, usually leads you to the right page quickly."
        ]
      },
      {
        type: "cards",
        heading: "Where to look first",
        items: [
          { title: "General FAQs", body: "What the platform is and how its parts connect. Found at /support/general-faqs." },
          { title: "Account and sign-in help", body: "Login address and checks if access fails. Found at /support/account-and-sign-in-help." },
          { title: "Reporting an issue", body: "What to note when something misbehaves. Found at /support/reporting-an-issue." },
          { title: "Resources", body: "Guides, explainers and longer reading. Found at /resources." }
        ]
      },
      {
        type: "steps",
        heading: "A simple troubleshooting routine",
        steps: [
          { title: "Describe the problem in one sentence", body: "If you cannot, note the steps you took instead." },
          { title: "Check the basics", body: "Confirm you are on the official login address and using the access intended for you." },
          { title: "Consider your role", body: "A missing feature is often a role or permission matter, not a fault." },
          { title: "Check company settings", body: "Retakes, proctoring and visibility are chosen by the company." },
          { title: "Escalate with detail", body: "If the problem persists, report it using the guidance on the issue-reporting page." }
        ]
      },
      {
        type: "table",
        heading: "Types of help and where they sit",
        columns: ["You want", "Look at"],
        rows: [
          ["A quick factual answer", "Topic FAQs in the support section"],
          ["Step-by-step explanation", "Guides in the resources section"],
          ["Help with signing in", "Account and sign-in help"],
          ["To report a fault", "Reporting an issue"],
          ["A person to talk to", "Contacting support and the company contact page"]
        ]
      },
      {
        type: "checklist",
        heading: "Habits that make self-service work",
        items: [
          "Start from the task, not the feature name.",
          "Read the whole answer, since many depend on company settings.",
          "Keep any on-screen message exactly as shown.",
          "Note what you tried so you do not repeat it.",
          "Move to a person when an answer does not fit your situation."
        ]
      },
      {
        type: "text",
        heading: "When self-service is not enough",
        paragraphs: [
          "Self-service has limits. If your situation is unusual, if the answer depends on contract terms, or if something appears to be wrong with the platform itself, a person will serve you better than another search.",
          "Before you move on, jot down what you have already tried. It saves everyone time, and it often reveals the answer on the way."
        ]
      },
      {
        type: "text",
        heading: "Helping us improve this help",
        paragraphs: [
          "If you looked for something and could not find it, tell us. The feedback and suggestions page explains how, and a note saying what you searched for and where you expected it to be is especially useful.",
          "Small gaps often matter most, since they are the things only a new reader notices."
        ]
      },
      {
        "type": "table",
        "heading": "Questions to ask yourself before you search",
        "intro": "Each leads to a different page.",
        "columns": [
          "Question",
          "If yes"
        ],
        "rows": [
          [
            "Am I trying to sign in?",
            "Account and sign-in help"
          ],
          [
            "Is something not working?",
            "Reporting an issue"
          ],
          [
            "Do I want to understand a feature?",
            "General FAQs, then resources"
          ],
          [
            "Do I have an idea?",
            "Feedback and suggestions"
          ],
          [
            "Do I need a person?",
            "Contacting support"
          ]
        ]
      },
      {
        "type": "steps",
        "heading": "Reading an answer well",
        "intro": "A few habits that avoid false starts.",
        "steps": [
          {
            "title": "Check who the answer is for",
            "body": "Employees, candidates and administrators see different things."
          },
          {
            "title": "Look for company-set details",
            "body": "Retakes, proctoring and visibility depend on the company."
          },
          {
            "title": "Try one change at a time",
            "body": "So you know what helped."
          },
          {
            "title": "Record what you did",
            "body": "It helps if you contact someone afterwards."
          }
        ]
      },
      {
        "type": "text",
        "heading": "Matching the help to the reader",
        "paragraphs": [
          "Employees and candidates generally need help with access and with understanding what they have been asked to do. Administrators need help with roles, assignments and reports. Operators need help with tenants, plans, billing and integrations in the Master Panel.",
          "Because each group sees a different part of the platform, the same words can mean different things to each. A page about results, for example, may describe something an employee cannot see at all. If you cannot find something that others seem able to, check your role before concluding that anything is missing.",
          "Start with the page that matches your role, and move outward from there. Most people find what they need within two or three pages, and anything beyond that is a good moment to contact a person."
        ]
      }
    ],
    faqs: [
      { q: "Is there a search box?", a: "No. Browse by topic using the pages listed above." },
      { q: "Are there video tutorials?", a: "None are listed on this page. Check the resources section for current guides." },
      { q: "What if I cannot find an answer?", a: "Use the contacting support page and the company contact page." }
    ],
    related: ["general-faqs", "account-and-sign-in-help", "reporting-an-issue", "contacting-support"],
    cta: { label: "Browse resources", href: "/resources" }
  },
  {
    slug: "contact",
    title: "Support routes",
    h1: "Support routes and escalation",
    seoTitle: "Support Routes: Requests and Escalation Path",
    description:
      "Which route to use for which support need, how to frame a request, and how to escalate when a question has not been resolved at the first step.",
    eyebrow: "Support routes",
    lead:
      "Different needs call for different first steps. This page maps them and explains how to move up a level when you need to.",
    audience: "Administrators, operators and users with unresolved questions",
    intent: "Choose the right support route and escalate a request sensibly",
    source: "general-guidance",
    layout: "workflow",
    blocks: [
      {
        type: "text",
        heading: "What exists, and what does not",
        paragraphs: [
          "The verified contact routes are the company contact page at /company/contact and the guidance on /support/contacting-support, which is where the details of how support works are kept. Platform operators also have a Servexa support integration in the Master Panel. This page does not list a phone line, a support mailbox or a request form beyond those, because none is verified.",
          "What this page adds is structure: how to choose a route and how to escalate, so that a request reaches someone who can act on it."
        ]
      },
      {
        type: "table",
        heading: "Choosing a route",
        columns: ["Need", "Route"],
        rows: [
          ["Company-specific rule or setting", "Your administrator or assessment owner"],
          ["Hiring outcome", "The recruiter"],
          ["Cannot sign in", "Account and sign-in help, then the contact page"],
          ["Product behaviour looks wrong", "Reporting an issue, then the contact page"],
          ["Plans, pricing or demonstration", "The contact page, or request a demo"],
          ["Dissatisfaction with a service", "The complaints page"]
        ]
      },
      {
        type: "steps",
        heading: "Escalating a request",
        steps: [
          { title: "First level: self-service", body: "Use the topic pages and your own administrator." },
          { title: "Second level: a clear request", body: "Send a complete message through the contact page, with the details described in the issue-reporting guide." },
          { title: "Third level: add information", body: "If your situation changes, add the new detail to the same conversation rather than starting another." },
          { title: "Fourth level: a formal complaint", body: "If the service itself has fallen short, use the complaints route." }
        ]
      },
      {
        type: "cards",
        heading: "Framing a request well",
        items: [
          { title: "Lead with the impact", body: "Say what you cannot do and how urgent it is for you." },
          { title: "Be complete", body: "Include your role, company and what you saw." },
          { title: "Be one topic at a time", body: "Separate unrelated questions so each can be answered." },
          { title: "Be patient about timing", body: "No response times are stated, so plan around that for time-sensitive events such as live assessments." }
        ]
      },
      {
        type: "callout",
        heading: "Live assessments",
        body: "If a problem occurs during a live test, tell the person who assigned it straight away. They decide how to handle your attempt."
      },
      {
        type: "text",
        heading: "Keeping your request moving",
        paragraphs: [
          "A request moves faster when it can be understood on one reading. Put the key point in the first sentence, add the supporting detail below it, and avoid forwarding long chains of earlier messages without a summary.",
          "Where several people are affected, say so, but describe your own experience rather than guessing at theirs. A single clear case is easier to investigate than a general statement that something is wrong."
        ]
      },
      {
        type: "text",
        heading: "Who should not be contacted",
        paragraphs: [
          "Support routes are for product and service matters. They are not the right place to report emergencies or crimes, for which you should contact the relevant authorities.",
          "Concerns about misconduct, fraud or workplace behaviour have their own pages in the speak-up section, which explain how to raise them with appropriate care."
        ]
      },
      {
        "type": "table",
        "heading": "What to have ready",
        "intro": "A short checklist as a table.",
        "columns": [
          "Item",
          "Why"
        ],
        "rows": [
          [
            "Your role",
            "Access depends on it"
          ],
          [
            "Company or drive",
            "So the right workspace can be found"
          ],
          [
            "Steps taken",
            "Shows what has been tried"
          ],
          [
            "Exact message",
            "Cannot be reconstructed later"
          ],
          [
            "Date and time",
            "Helps locate what happened"
          ]
        ]
      },
      {
        "type": "steps",
        "heading": "After you have sent a request",
        "intro": "What sensible follow-up looks like.",
        "steps": [
          {
            "title": "Keep your copy",
            "body": "Save what you sent."
          },
          {
            "title": "Wait a reasonable period",
            "body": "No time is stated here, so judge by urgency."
          },
          {
            "title": "Add new facts to the same thread",
            "body": "This keeps the history together."
          },
          {
            "title": "Try a different route if needed",
            "body": "For example, your administrator or the complaints page."
          }
        ]
      },
      {
        "type": "text",
        "heading": "Why we ask for detail",
        "paragraphs": [
          "Requests that arrive without detail often need a round of questions before anyone can help, and that costs time on both sides. Telling us who you are, which company or drive you belong to, what you were doing and what you saw usually saves a whole exchange.",
          "It also protects you. In a multi-tenant platform where access is role- and permission-based, the right answer can depend on which workspace you are in and what your role allows. Without that context, a general reply may not apply to you.",
          "If you are not sure what is relevant, include more rather than less, but keep it organised. A short summary at the top followed by supporting detail is easy to read and easy to act on."
        ]
      }
    ],
    faqs: [
      { q: "Is there a support phone number?", a: "None is listed. Use the company contact page." },
      { q: "Can I request a demo here?", a: "Use the demo request page for that, or the contact page for general enquiries." },
      { q: "Where are the contact details explained?", a: "On the contacting support page, which is the place for how support works." }
    ],
    related: ["contacting-support", "reporting-an-issue", "feedback-and-suggestions", "overview"],
    cta: { label: "Contact us", href: "/company/contact" }
  }
];

export const pages: Partial<Record<CategoryKey, PageContent[]>> = {
  trust,
  feedback,
  "speak-up": speakUp,
  support
};
