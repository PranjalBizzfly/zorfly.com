import type { CategoryKey, PageContent } from "@/content/types";

export const pages: Partial<Record<CategoryKey, PageContent[]>> = {
  about: [
    {
      slug: "overview",
      title: "About Zorfly",
      h1: "About Zorfly: assessment software built around attention to detail",
      seoTitle: "About Zorfly | Mistake Finding Assessment Software",
      description:
        "Learn who Zorfly is, what the platform is for and how it helps organisations assess, train and recruit people using Mistake Finding Assessment Tests.",
      eyebrow: "About us",
      lead: "Zorfly is a multi-tenant SaaS platform for assessing, training and recruiting talent, designed specifically as Mistake Finding Assessment Test software.",
      audience: "Prospective customers, candidates, partners and journalists",
      intent: "Understand what Zorfly is and what the company does",
      source: "verified",
      layout: "reference",
      blocks: [
        {
          type: "text",
          heading: "Who we are and what we do",
          paragraphs: [
            "Zorfly builds software that helps organisations find out how well people notice errors. Its tests evaluate common workplace mistakes: grammatical, spelling, formatting and attention-to-detail slips that are easy to overlook and expensive to ignore.",
            "The platform is multi-tenant, which means many companies use the same service while each operates in a fully isolated workspace of its own. Within that workspace a company can build an organisation chart, assign assessments drawn from a shared question bank, and review the results.",
          ],
        },
        {
          type: "cards",
          heading: "Three purposes, one platform",
          intro: "Everything Zorfly offers supports one of three jobs.",
          items: [
            { title: "Assessing", body: "Tests range from multiple-choice questions to practical exercises, such as spotting faults in images, documents or videos, with automated scoring and webcam proctoring." },
            { title: "Training", body: "Where a result highlights a capability gap, targeted learning materials can be delivered to the right employees." },
            { title: "Recruiting", body: "The same proctored assessments can be extended to candidates through public application links." },
          ],
        },
        {
          type: "table",
          heading: "Where to find more",
          columns: ["If you want to know", "Go to"],
          rows: [
            ["How the company came about", "Our story"],
            ["What we are trying to achieve", "Mission and vision"],
            ["How we expect to behave", "Values"],
            ["Who runs the company", "Leadership"],
            ["How to reach us", "Locations"],
            ["Recognition and certifications", "Awards"],
          ],
        },
        {
          type: "text",
          heading: "How we approach this section",
          paragraphs: [
            "Company pages are only useful if they are accurate. For that reason, this section publishes names, dates, places and recognition only once they have been confirmed and approved by the company. Where a page is still waiting for confirmed details, it says so plainly and explains what visitors can do in the meantime.",
            "The product itself is described in detail elsewhere on the site, starting with the assessment platform, mistake finding, learning and recruitment sections.",
          ],
        },
        {
          type: "checklist",
          heading: "Good questions to ask any assessment supplier",
          intro: "General guidance that applies when you compare vendors, Zorfly included.",
          items: [
            "Does the tool test the specific skill your roles depend on, or only general aptitude?",
            "Can each company or team keep its data separate from others?",
            "What happens after a result: is there a route to training, or only a score?",
            "Which anti-cheating controls are in place, and are they configurable?",
            "Can you speak to a person before you commit?",
          ],
        },
        {
          type: "text",
          heading: "Reading the rest of this section",
          paragraphs: [
            "A first visit to a company website usually raises a handful of practical questions. Is this an established, accountable organisation? Does the product do what it says? Who will I deal with if something goes wrong? We have organised the section to answer those in order, starting with purpose and ending with ways to make contact.",
            "Because Zorfly serves companies that handle information about their own employees and candidates, we think it is reasonable for you to expect clarity about who we are before you share anything with us. If a page here does not give you what you need, tell us what is missing. Your question helps us decide what to publish next, and it will be answered by a person rather than by a template.",
          ],
        },
        {
          "type": "cards",
          "heading": "How the platform supports each audience",
          "intro": "Different readers come to this page for different reasons, and the platform answers each in its own way.",
          "items": [
            {
              "title": "Operations and human resources leads",
              "body": "They can assign assessments from the shared question bank, review automatically scored results and use reports to see where attention to detail is weakest across the organisation chart."
            },
            {
              "title": "Learning and development teams",
              "body": "They can take the capability gaps that a result highlights and direct targeted learning materials to the right employees, instead of enrolling everyone in the same programme."
            },
            {
              "title": "Recruiters",
              "body": "They can extend the same proctored assessments to candidates through public application links, or restrict access to invited candidates, and compare ranked results."
            },
            {
              "title": "Platform operators",
              "body": "They can manage tenants, plans, billing and integrations through the Master Panel, while each company keeps its own isolated workspace."
            },
            {
              "title": "Security and procurement reviewers",
              "body": "They can ask how data is isolated at database level, how roles and permissions limit access, and how webcam proctoring and anti-cheating controls are applied."
            }
          ]
        },
        {
          type: "text",
          heading: "Why the mistake finding focus matters",
          paragraphs: [
            "Most assessment tools measure general ability, which tells an employer something but not everything. A person can be intelligent and still send a document with a misspelt client name, or inspect a photograph and miss the fault in the corner. Zorfly narrows its focus to that specific gap, so that the tests resemble the way mistakes happen at work.",
            "Because the formats include practical exercises, such as identifying faults in images, documents or videos, as well as multiple-choice questions, a company can choose how closely a test mirrors the real task. That choice, together with automated scoring and a shared question bank, is what lets assessments be repeated consistently across teams.",
            "The wider platform exists to make the result useful. A score on its own changes nothing; a score that leads to a targeted learning material, a scheduled retake or a recruitment ranking does. That is the logic connecting assessing, training and recruiting, and it is the thread you will find running through every section of this website.",
          ],
        },
      ],
      faqs: [
        { q: "Is Zorfly a general learning or HR suite?", a: "No. It is specifically designed as Mistake Finding Assessment Test software, with learning and recruitment built around the results of those assessments." },
        { q: "What is Zorfly?", a: "A multi-tenant SaaS platform for assessing, training and recruiting talent, designed as Mistake Finding Assessment Test software." },
        { q: "Can several companies use Zorfly at once?", a: "Yes. Each company works in its own fully isolated workspace, and access is controlled by roles and permissions." },
        { q: "How do I talk to someone at Zorfly?", a: "Use the contact page or request a demonstration, and we will respond to discuss your needs." },
      ],
      related: ["our-story", "mission-vision", "values", "leadership"],
      cta: { label: "Contact Zorfly", href: "/company/contact" },
    },
    {
      slug: "our-story",
      title: "Our story",
      h1: "The Zorfly story: how the company's history is told here",
      seoTitle: "Our Story | Zorfly",
      description:
        "Read how Zorfly's history, founding journey and milestones are presented, and why we publish only confirmed dates and events on this page.",
      eyebrow: "Our story",
      lead: "This page is the home for Zorfly's founding journey and milestones, published once the details have been confirmed by the company.",
      audience: "Customers, partners and candidates curious about the company's background",
      intent: "Learn about the company's history and evolution",
      source: "general-guidance",
      layout: "guide",
      blocks: [
        {
          type: "text",
          heading: "What a company story should do",
          paragraphs: [
            "A good company story explains why a product exists. For Zorfly, the thread is clear even without a timeline: many roles depend on people who notice small errors, yet few tools measure that skill directly. Zorfly was designed specifically as Mistake Finding Assessment Test software to address it.",
            "Readers usually want three things from a history page: the problem the founders saw, the choices that shaped the product, and evidence that the company has kept improving. We will publish each of those only when we can stand behind it.",
          ],
        },
        {
          type: "callout",
          heading: "Details still to be supplied by the company",
          body: "The founding date, the names of the people involved, key milestones and any dated product releases are to be supplied and approved by Zorfly before they appear here. Nothing on this page should be read as a statement of dates or events.",
        },
        {
          type: "steps",
          heading: "How the story will be built",
          steps: [
            { title: "Collect", body: "The company gathers the founding narrative, release history and any key moments from its own records." },
            { title: "Verify", body: "Each date and claim is checked against a source document before it is accepted." },
            { title: "Approve", body: "Named individuals confirm that they are happy to be mentioned and that the wording is fair." },
            { title: "Publish", body: "The approved account replaces this explanatory text and is updated as the company develops." },
          ],
        },
        {
          type: "cards",
          heading: "What the product's evolution already shows",
          intro: "Without a timeline, the shape of the platform still tells part of the story.",
          items: [
            { title: "From testing to learning", body: "Results that highlight capability gaps lead naturally to targeted learning materials." },
            { title: "From employees to candidates", body: "The same proctored assessments extend to recruitment through public application links." },
            { title: "From one company to many", body: "Isolated company workspaces and a Master Panel let platform operators manage tenants." },
          ],
        },
        {
          type: "checklist",
          heading: "How to judge any supplier's history page",
          items: [
            "Are dates and names specific, or vague phrases such as years of experience?",
            "Does the story explain the problem, not just the company's size?",
            "Can you ask the supplier to confirm a claim directly?",
            "Does the history match what the product actually does today?",
          ],
        },
        {
          type: "text",
          heading: "Why dates and names wait for confirmation",
          paragraphs: [
            "It would be easy to fill this page with a confident narrative of garage beginnings and rapid growth. We have chosen not to, because an invented story is a poor foundation for a relationship with a customer who will entrust the platform with assessment results and staff information.",
            "Instead, the commitment is simple. When the company confirms its founding details, they will be added with their sources. If you are conducting due diligence and need these facts for a supplier review, ask us directly and we will tell you what can be shared, rather than leaving you to guess from marketing copy.",
          ],
        },
        {
          "type": "steps",
          "heading": "Questions that a founding story should answer",
          "intro": "When the confirmed account is published, we intend it to address these questions in order, so that readers can follow the reasoning and not only the dates.",
          "steps": [
            {
              "title": "What problem was noticed?",
              "body": "Why attention to detail was worth measuring directly, and what existing approaches left out."
            },
            {
              "title": "Why a dedicated product?",
              "body": "Why a tool built around mistake finding, rather than a general quiz feature, was the right response."
            },
            {
              "title": "How did the product take shape?",
              "body": "How assessment, learning, recruitment and reporting came to sit together on one platform, with each company in its own isolated workspace."
            },
            {
              "title": "What did the company learn?",
              "body": "Which early assumptions changed, and what customers asked for as they used the platform."
            },
            {
              "title": "What comes next?",
              "body": "The direction of travel, stated carefully and without promises that cannot be kept."
            }
          ]
        },
        {
          type: "text",
          heading: "Reading between the lines of a product",
          paragraphs: [
            "A company's history is partly written into its product. The choices a team makes about what to include, and what to leave out, reveal what it believed was important. In Zorfly, the decision to centre everything on mistake finding, rather than offering a broad library of generic quizzes, shows a deliberate preference for depth over breadth.",
            "The structure of the platform also shows how its scope grew from a clear core. Assessments came first in the logic of the product: a question bank, a test builder, assignments, scoring and proctoring. Learning followed, because a gap without a remedy is only half a story. Recruitment extended the same assessments to people outside the organisation. Reporting and certificates then gave everyone something to show for the work.",
            "None of this replaces a dated account of the company, and we do not present it as one. It is simply an honest observation that can be checked by looking at the product itself, which is a sound habit when any supplier's story seems too tidy.",
          ],
        },
      ],
      faqs: [
        { q: "Can I see a roadmap?", a: "Roadmap details are not published on this page. Contact us to discuss your requirements and what the platform supports today." },
        { q: "Who approves the story before it is published?", a: "The company confirms every fact and each named person approves how they are described." },
        { q: "When was Zorfly founded?", a: "A confirmed founding date will be published here once approved by the company. Contact us if you need to know sooner." },
        { q: "Why is there no timeline yet?", a: "We publish only verified facts, so the timeline appears after the company has confirmed and approved it." },
      ],
      related: ["overview", "mission-vision", "leadership", "awards"],
      cta: { label: "Ask us a question", href: "/company/contact" },
    },
    {
      slug: "mission-vision",
      title: "Mission and vision",
      h1: "Mission and vision: making small mistakes visible",
      seoTitle: "Mission and Vision | Zorfly",
      description:
        "Understand the purpose behind Zorfly: helping organisations find, learn from and hire for attention to detail through Mistake Finding Assessment Tests.",
      eyebrow: "Mission and vision",
      lead: "Our direction follows from what the platform is built to do: assess people fairly, train them where it matters and recruit with confidence.",
      audience: "Customers, partners and prospective employees",
      intent: "Understand the company's purpose and direction",
      source: "general-guidance",
      layout: "feature",
      blocks: [
        {
          type: "cards",
          heading: "The purpose in three parts",
          items: [
            { title: "Assess", body: "Give organisations a dependable way to measure attention to detail, using tests built around real workplace errors." },
            { title: "Train", body: "Turn a result into action by pointing employees to learning materials that match their gaps." },
            { title: "Recruit", body: "Let employers apply the same proctored standard to candidates who are not yet on the payroll." },
          ],
        },
        {
          type: "text",
          heading: "Why mistake finding",
          paragraphs: [
            "Grammatical, spelling and formatting mistakes, and the quieter slips of attention, rarely appear on a certificate. They appear in contracts, customer emails, reports and records. Zorfly's mission centres on making that skill measurable, so that it can be discussed, practised and improved.",
            "Because tests can use documents, images and videos as well as multiple-choice questions, the assessment can resemble the work people actually do rather than an abstract puzzle.",
          ],
        },
        {
          type: "callout",
          heading: "Formal statements to be confirmed",
          body: "The company's own worded mission and vision statements, and any long-term targets, are to be supplied and approved by Zorfly. The text on this page describes direction implied by the product, not a formal declaration.",
        },
        {
          type: "table",
          heading: "How the purpose shows up in the product",
          columns: ["Intention", "Where you see it"],
          rows: [
            ["Fair, consistent measurement", "Automated scoring and a shared question bank"],
            ["Integrity of results", "Anti-cheating controls and webcam proctoring"],
            ["Learning that follows results", "Learning materials delivered to the right employees"],
            ["Respect for each organisation's data", "Isolated company workspaces with role-based access"],
          ],
        },
        {
          type: "text",
          heading: "Writing your own mission for assessment",
          paragraphs: [
            "If you are introducing assessments in your own organisation, it helps to state a purpose in one sentence before choosing tests. Decide whether the aim is to hire, to develop or to maintain a standard, and say who will see the results. A clear aim makes it easier to choose formats and to explain the programme to the people taking part.",
          ],
        },
        {
          type: "text",
          heading: "Mission, vision and strategy are not the same",
          paragraphs: [
            "People often use these words interchangeably, but they answer different questions. A mission describes what an organisation does and for whom today. A vision describes the future it is working towards. A strategy explains the route between the two, including trade-offs.",
            "When you read any supplier's statements, look for the difference. A mission that could belong to any software company says little. One that names a specific problem, such as spotting mistakes that people routinely overlook, tells you where the supplier will concentrate its effort, and therefore where it is likely to be strongest.",
          ],
        },
        {
          type: "text",
          heading: "What success would look like",
          paragraphs: [
            "Without inventing targets, it is still possible to describe what progress means for a mission like this. Organisations should find it easier to say how well their people notice errors, and to show improvement over time. Employees should be able to see which gaps they have and what to practise. Hiring teams should be able to compare candidates on the same footing.",
            "If you are evaluating Zorfly, those three outcomes make a useful lens. Ask to see how each is supported in the platform, from results and reviews to learning progress and ranked recruitment results, and judge the mission by what you can observe.",
          ],
        },
        {
          "type": "table",
          "heading": "Mission, vision and values compared",
          "intro": "A simple way to keep the three ideas apart when you read any company's statements.",
          "columns": [
            "Concept",
            "Question it answers",
            "How it applies to Zorfly today"
          ],
          "rows": [
            [
              "Mission",
              "What do we do, and for whom?",
              "Assess, train and recruit talent through mistake finding tests, for companies in isolated workspaces."
            ],
            [
              "Vision",
              "What future are we working towards?",
              "Formal wording to be supplied by the company."
            ],
            [
              "Values",
              "How do we behave on the way?",
              "Described on the values page and tied to visible features."
            ],
            [
              "Strategy",
              "How do we get there?",
              "Not published; discussed directly with customers where relevant."
            ]
          ]
        },
        {
          type: "text",
          heading: "Turning a mission into a decision filter",
          paragraphs: [
            "A mission is most valuable when it helps people say no. If a proposed feature does not help organisations assess, train or recruit through mistake finding, a team guided by this mission has a reason to question it. That discipline is what keeps a platform coherent as it grows, and it is why we describe Zorfly as mistake finding software rather than as a general suite for everything about people.",
            "The same filter is useful for customers. When you decide how to use the platform, ask whether each assessment serves a stated purpose: a hiring decision, a training need or a standard you must maintain. Assessments without a purpose tend to create work and anxiety without producing decisions, and people notice.",
            "If you would like to discuss how a clear purpose could shape your first programme, we are happy to talk it through. A few focused questions at the start usually save a great deal of rework later.",
          ],
        },
      ],
      faqs: [
        { q: "Where can I read the company's values?", a: "The values page sets out the principles reflected in how the platform is built." },
        { q: "What is Zorfly's mission?", a: "The formal statement will be published here when approved. In practice the platform exists to assess, train and recruit talent through mistake finding." },
        { q: "Does Zorfly publish long-term targets?", a: "Not at present. Any targets will appear only after the company has approved them." },
      ],
      related: ["overview", "our-story", "values", "leadership"],
    },
    {
      slug: "values",
      title: "Values",
      h1: "Our values, principles and the culture we aim for",
      seoTitle: "Company Values and Principles | Zorfly",
      description:
        "See the principles that guide how Zorfly designs software: accuracy, fairness, privacy and respect for each organisation's data and its people.",
      eyebrow: "Values",
      lead: "Principles are most convincing when you can see them in the product. These are the ones reflected in how Zorfly is built.",
      audience: "Customers, partners and prospective employees",
      intent: "Learn about company values, ethics and culture",
      source: "general-guidance",
      layout: "reference",
      blocks: [
        {
          type: "text",
          heading: "Principles you can see in the platform",
          paragraphs: [
            "Values statements can be vague. We prefer to tie each principle to something concrete, so that you can judge it for yourself rather than take our word for it.",
          ],
        },
        {
          type: "cards",
          heading: "Four working principles",
          items: [
            { title: "Accuracy", body: "A mistake finding test should itself be free of mistakes, and results should be scored consistently through automated scoring." },
            { title: "Integrity", body: "Anti-cheating controls and webcam proctoring help make sure that results reflect the person who took the test." },
            { title: "Privacy by design", body: "Every company's data is isolated at database level, and access is governed by roles and permissions." },
            { title: "Development over judgement", body: "Highlighting capability gaps is meant to lead to learning, not only to a pass or fail outcome." },
          ],
        },
        {
          type: "callout",
          heading: "Culture statements to be supplied",
          body: "Descriptions of internal culture, ethics policies and employee-facing commitments are to be supplied and approved by Zorfly. They will be published here once confirmed.",
        },
        {
          type: "checklist",
          heading: "Using assessments ethically in your organisation",
          intro: "General advice for any employer running tests.",
          items: [
            "Tell people in advance what is being measured and why.",
            "Explain how webcam proctoring is used before the day of the test.",
            "Limit who can view individual results to those who need them.",
            "Review results with context, rather than relying on a single score.",
            "Offer a path to learning when a gap is found.",
          ],
        },
        {
          type: "steps",
          heading: "Turning a value into a habit",
          steps: [
            { title: "Name it", body: "Write the principle in plain language that anyone on the team can repeat." },
            { title: "Attach a behaviour", body: "Decide what someone would do differently because of it." },
            { title: "Check it", body: "Review decisions occasionally against the principle and adjust." },
          ],
        },
        {
          type: "text",
          heading: "Reading values critically",
          paragraphs: [
            "A list of admirable words costs nothing to publish. The more useful test is whether a supplier's behaviour would change if it took the value seriously. If a company says it values privacy, you would expect separation of customer data and controlled access. If it values fairness, you would expect consistent scoring and clear review of results.",
            "We encourage you to hold every vendor to that standard, including us. Ask for demonstrations, not assurances, and ask who inside the company is responsible for each principle. That conversation tells you more than any statement of values could.",
          ],
        },
        {
          type: "text",
          heading: "Ethics in assessment design",
          paragraphs: [
            "Beyond company principles, there is a wider ethical question for anyone who tests people. A test should measure something relevant to the job, be applied consistently and be explained to those who take it. Results should be handled carefully and kept only for as long as there is a purpose.",
            "These are practical commitments rather than slogans. They are easier to keep when the tool supports them through role-based access, clear reviews of results and separation between companies, and we encourage every customer to write down its own rules before the first assessment is run.",
          ],
        },
        {
          "type": "cards",
          "heading": "Values mapped to everyday decisions",
          "intro": "Each principle becomes real when it settles a decision. These are examples of the kind of choices it should guide, framed as advice for any team.",
          "items": [
            {
              "title": "When a result is surprising",
              "body": "Review it in context before acting, rather than treating one score as a verdict on a person."
            },
            {
              "title": "When a request for access arrives",
              "body": "Grant the narrowest role that lets the person do their work, which is how role and permission based access is meant to be used."
            },
            {
              "title": "When a gap is found",
              "body": "Offer learning materials first, so that the assessment feels like support and not only scrutiny."
            },
            {
              "title": "When a candidate asks how they are monitored",
              "body": "Explain webcam proctoring plainly and in advance, and answer questions honestly."
            }
          ]
        },
        {
          type: "text",
          heading: "Culture and how it reaches customers",
          paragraphs: [
            "Culture is often described as how a company behaves when nobody is watching. Customers rarely see inside a company, but they do experience its culture through the clarity of its answers, the consistency of its support and the way it handles a mistake of its own. For a business built around finding errors, handling its own with grace is a fair test.",
            "We therefore think the right way to describe culture on a public page is to be specific about what customers can expect: straightforward answers, no claims that cannot be verified, and a willingness to say when something is not yet available.",
            "Detailed statements about working life, benefits and internal policy belong to the company to supply and approve, and they will be added when confirmed. Until then, we would rather say less and say it truthfully than fill the space with language that cannot be backed up.",
          ],
        },
      ],
      faqs: [
        { q: "How can customers hold Zorfly to its values?", a: "Ask for demonstrations of the relevant features and raise any concern through the contact page." },
        { q: "Does Zorfly publish a code of conduct?", a: "Not at present. Any such document will be published after company approval." },
        { q: "Does Zorfly have a formal code of ethics?", a: "A formal code, if the company adopts one, will be published here after approval." },
        { q: "How does Zorfly treat my company's data?", a: "Each company has a fully isolated workspace with database-level isolation. Contact us for specific questions." },
      ],
      related: ["overview", "mission-vision", "leadership", "team"],
    },
    {
      slug: "leadership",
      title: "Leadership",
      h1: "Zorfly leadership: founders, executives and biographies",
      seoTitle: "Leadership Team | Zorfly",
      description:
        "Where Zorfly's founders and executives will be introduced, how biographies are approved before publication, and how to reach the company in the meantime.",
      eyebrow: "Leadership",
      lead: "This page introduces the people who lead Zorfly, with biographies published only once each person has approved them.",
      audience: "Customers, partners, investors and journalists",
      intent: "Find out who leads the company",
      source: "general-guidance",
      layout: "usecase",
      blocks: [
        {
          type: "callout",
          heading: "Biographies to be supplied by the company",
          body: "Names, titles, photographs and biographies of founders and executives are to be supplied and approved by Zorfly. We do not publish placeholder names or invented profiles.",
        },
        {
          type: "text",
          heading: "Why leadership information matters to buyers",
          paragraphs: [
            "When a company chooses assessment software, it is also choosing a supplier it will rely on. Information about who runs the supplier helps procurement teams judge continuity, accountability and the likelihood of a useful long-term relationship.",
            "Because assessments often involve staff or candidate information, buyers reasonably want to know who is responsible for decisions about the product and the service.",
          ],
        },
        {
          type: "cards",
          heading: "What each profile will include",
          items: [
            { title: "Role and responsibility", body: "What the person is accountable for within Zorfly." },
            { title: "Background", body: "Relevant professional experience, in the person's own approved words." },
            { title: "Contact route", body: "A sensible way to reach the company, rather than a personal inbox, unless the person prefers otherwise." },
          ],
        },
        {
          type: "table",
          heading: "What you can do today",
          columns: ["Need", "Route"],
          rows: [
            ["Speak to a person about the platform", "Contact page"],
            ["See the product in action", "Request a demonstration"],
            ["Ask about the company's direction", "Contact page, stating your question"],
            ["Already a customer", "Sign in to the app"],
          ],
        },
        {
          type: "checklist",
          heading: "Questions worth asking a supplier's leadership",
          items: [
            "How do you decide what to build next?",
            "How do you separate one customer's data from another's?",
            "What support can we expect during setup?",
            "How are customer concerns escalated?",
          ],
        },
        {
          type: "text",
          heading: "Leadership and accountability",
          paragraphs: [
            "Leadership pages sometimes read as decoration, but they serve a real purpose in procurement. They tell you whom the supplier considers accountable and what experience stands behind its decisions. For a service that assesses people, where fairness and data handling matter, that accountability is worth understanding.",
            "While the profiles are being prepared, you do not have to wait to raise a concern. Write to us through the contact page, describe what you would like to know, and we will respond. If you need a named senior contact for a formal supplier review, say so in your message.",
          ],
        },
        {
          type: "text",
          heading: "What buyers can do in the meantime",
          paragraphs: [
            "If leadership details matter to your decision, do not wait for a profile. State in your enquiry that you would like to speak to someone senior, and explain the decision you are making and your timescale. A direct conversation often answers questions that a biography cannot.",
            "You can also ask for a demonstration and bring colleagues from security, procurement or human resources. Hearing how the company answers their questions firsthand says a great deal about how it is run.",
          ],
        },
        {
          type: "text",
          heading: "Continuity and succession",
          paragraphs: [
            "Buyers of platform software often ask what happens if a key person leaves. It is a fair question, and a good supplier can describe how knowledge is shared and how responsibilities are covered. Raise it in your conversation and note how readily it is answered.",
            "The same applies to your own organisation. Make sure more than one person understands how your workspace is configured, so that roles, permissions and scheduled assessments continue smoothly when staff change.",
          ],
        },
        {
          "type": "steps",
          "heading": "Preparing a leadership profile",
          "intro": "The following steps describe how each profile will be prepared, so that you know what to expect when it appears.",
          "steps": [
            {
              "title": "Confirm the role",
              "body": "The company states the person's title and the area they are accountable for."
            },
            {
              "title": "Gather background",
              "body": "The person supplies the experience they wish to share, in their own words."
            },
            {
              "title": "Edit for clarity",
              "body": "The text is shortened and made plain, with no unverifiable superlatives."
            },
            {
              "title": "Obtain approval",
              "body": "The individual signs off the wording and any photograph."
            },
            {
              "title": "Review regularly",
              "body": "Profiles are checked when roles change and corrected promptly."
            }
          ]
        },
        {
          type: "text",
          heading: "How to read a leadership page",
          paragraphs: [
            "When you eventually read a set of executive biographies, whether ours or anyone else's, look past the job titles. The most informative details are the specific kinds of experience a person brings, the problems they have worked on and how clearly they describe their responsibilities. Vague superlatives say little.",
            "Pay attention, too, to what the page does not say. A leadership team with no mention of who is responsible for customer data, for product quality or for support leaves questions open. A thorough page makes clear who owns what, so that you know where to take a concern.",
            "We will aim to meet that standard when profiles are published. In practice that means short, factual biographies, clear areas of accountability and a route for customers to raise questions through the company's normal channels.",
          ],
        },
      ],
      faqs: [
        { q: "Will contact details for executives be listed?", a: "Contact routes will be provided through approved channels. Use the contact page in the meantime." },
        { q: "Will the leadership page include investors or advisers?", a: "Only if the company chooses to publish them with their permission." },
        { q: "Who founded Zorfly?", a: "Founder details will be published here once supplied and approved. Please contact us if you need confirmation sooner." },
        { q: "Can I contact an executive directly?", a: "Use the contact page and say who you would like to reach and why; we will route your message appropriately." },
      ],
      related: ["overview", "our-story", "team", "locations"],
      cta: { label: "Contact Zorfly", href: "/company/contact" },
    },
    {
      slug: "team",
      title: "Team",
      h1: "The Zorfly team and the departments behind the platform",
      seoTitle: "Meet the Zorfly Team",
      description:
        "How Zorfly will introduce its people and departments, including approved profiles only, and what kinds of roles keep an assessment platform running.",
      eyebrow: "Team",
      lead: "A platform that assesses people is only as good as the people behind it. This page will introduce them, with their consent.",
      audience: "Customers, candidates and prospective employees",
      intent: "Learn about the people and departments at Zorfly",
      source: "general-guidance",
      layout: "guide",
      blocks: [
        {
          type: "text",
          heading: "What this page is for",
          paragraphs: [
            "The team page will show the people and departments who build, support and look after Zorfly. It is intended to make the company feel approachable, and to help customers know which kind of person to speak to for a given need.",
            "Profiles will appear only where the individual has approved them. We will not publish staff details that have not been confirmed.",
          ],
        },
        {
          type: "table",
          heading: "Functions an assessment platform depends on",
          intro: "A general picture, not an organisation chart for Zorfly.",
          columns: ["Function", "What it contributes"],
          rows: [
            ["Product and engineering", "Building and maintaining the platform and its question formats"],
            ["Content and assessment design", "Quality of questions in the shared question bank"],
            ["Customer support", "Helping companies set up workspaces and run assessments"],
            ["Operations", "Managing tenants, plans and billing through the Master Panel"],
          ],
        },
        {
          type: "callout",
          heading: "Staff profiles to be supplied",
          body: "Department names, headcount, individual profiles and photographs are to be supplied and approved by Zorfly. None are listed here until confirmed.",
        },
        {
          type: "steps",
          heading: "How a profile reaches this page",
          steps: [
            { title: "Request", body: "The company asks each person whether they wish to be featured." },
            { title: "Draft", body: "A short profile is written in the person's own approved words." },
            { title: "Approve", body: "The individual signs off the text and any image." },
            { title: "Publish and review", body: "The profile is published and checked periodically, and removed on request." },
          ],
        },
        {
          type: "checklist",
          heading: "Working with a vendor's team",
          items: [
            "Ask who your day-to-day contact will be.",
            "Find out how support requests are handled.",
            "Agree who in your organisation owns the workspace.",
          ],
        },
        {
          type: "text",
          heading: "Why teams matter to customers",
          paragraphs: [
            "The people behind a platform affect your experience more than the feature list suggests. Setup questions, unexpected results and requests for new report layouts are all handled by humans. The quality of that support often decides whether a programme succeeds in its first months.",
            "When this page is complete it will help you picture who is on the other side of a support request. Until then, if you are planning a rollout, ask us how setup help is handled and who you would speak to, and agree that before you begin so that nobody is left guessing later.",
          ],
        },
        {
          type: "text",
          heading: "Becoming part of the picture",
          paragraphs: [
            "If you are a candidate or prospective colleague, the team page will help you understand how the company is organised. Until it is published, the careers section is the best place for information about working with Zorfly.",
            "If you are a customer, consider this page a promise as well as a directory: that the people you deal with will be real, identified with their consent and reachable through proper channels. Tell us if you would like a particular function represented, such as support or assessment design.",
          ],
        },
        {
          type: "text",
          heading: "Internal teams on your side",
          paragraphs: [
            "Adopting Zorfly involves your own people too. Human resources may own recruitment drives, learning and development may own materials and paths, and an administrator may manage roles. Agreeing these responsibilities early keeps the programme running smoothly.",
            "Roles and permissions in the platform allow each group to see only what it needs, which is easier to arrange when the responsibilities are already clear.",
          ],
        },
        {
          "type": "cards",
          "heading": "Roles customers meet most often",
          "intro": "A general description of the kinds of contact a customer may have, not a description of Zorfly's own structure.",
          "items": [
            {
              "title": "Setup and onboarding",
              "body": "Helping an administrator create the organisation chart and assign roles."
            },
            {
              "title": "Assessment design",
              "body": "Advising on how tests, built from the shared question bank, can reflect real work."
            },
            {
              "title": "Support",
              "body": "Answering questions about results, reviews, retakes and reports."
            },
            {
              "title": "Account management",
              "body": "Discussing plans and the wider relationship."
            }
          ]
        },
        {
          type: "text",
          heading: "What good support looks like from the customer side",
          paragraphs: [
            "Support is the part of a platform that you only notice when it is missing. A good support relationship has predictable features: you know how to ask for help, you receive a reply within a reasonable and stated time, and the person replying understands your situation without having to be told it again.",
            "For a platform used to run assessments, timing matters. A candidate may be sitting a proctored test at a fixed time, or a manager may be waiting for a scheduled report. Agree in advance what level of response you need for those moments, and who in your own organisation will raise the request.",
            "Zorfly's platform includes an integration with Servexa for support, which operators can manage through the Master Panel. The support section of this website explains how to get help, and the team page will add the human detail once profiles are approved.",
          ],
        },
      ],
      faqs: [
        { q: "Does the team page list every employee?", a: "No. Only people who have approved their profile will appear." },
        { q: "How do I reach the right person?", a: "Contact us and describe your need, and the message will be directed appropriately." },
        { q: "Is Zorfly hiring?", a: "Visit the careers section for current information. This page does not list vacancies." },
        { q: "Who will help me set up my company workspace?", a: "Contact us and we will explain the available support for your situation." },
      ],
      related: ["overview", "leadership", "values", "locations"],
    },
    {
      slug: "locations",
      title: "Locations",
      h1: "Zorfly locations, regions and contact details",
      seoTitle: "Locations and Contact Details | Zorfly",
      description:
        "Find out how to reach Zorfly and where offices, regions and maps will be listed once confirmed, plus the fastest ways to get in touch today.",
      eyebrow: "Locations",
      lead: "Zorfly is delivered as an online service, and this page will list offices and regions once they have been confirmed.",
      audience: "Customers, partners and visitors",
      intent: "Find where Zorfly is based and how to contact it",
      source: "general-guidance",
      layout: "reference",
      blocks: [
        {
          type: "table",
          heading: "Ways to get in touch today",
          columns: ["What you need", "Best route"],
          rows: [
            ["A general enquiry", "Contact page"],
            ["A walkthrough of the platform", "Request a demonstration"],
            ["Commercial discussion", "Contact sales"],
            ["Access to your company workspace", "Sign in at the app"],
          ],
        },
        {
          type: "callout",
          heading: "Addresses and maps to be supplied",
          body: "Office addresses, regional coverage, opening hours, telephone numbers and map embeds are to be supplied and approved by Zorfly. This page does not list any until they are confirmed.",
        },
        {
          type: "text",
          heading: "A service delivered online",
          paragraphs: [
            "Zorfly is a SaaS platform, so companies use it through a web login rather than by visiting an office. A company workspace, its question bank assignments, proctored tests and reports are all reached online, and platform operators manage tenants through the Master Panel.",
            "That means a physical location is rarely essential to using the service, but it can matter to procurement teams who want to know where a supplier operates and which time zones its support covers.",
          ],
        },
        {
          type: "checklist",
          heading: "What a complete locations page will contain",
          items: [
            "The registered and trading addresses, where applicable.",
            "Regions served and support hours.",
            "A map or directions for visitors.",
            "Approved contact routes for sales, support and press.",
          ],
        },
        {
          type: "text",
          heading: "Preparing an enquiry",
          paragraphs: [
            "To get a useful answer quickly, say who you are, which organisation you represent and what you are hoping to achieve, such as assessing current staff or screening candidates. Mention any timing or procurement requirements so that we can respond with the right information.",
          ],
        },
        {
          type: "text",
          heading: "Time zones and support coverage",
          paragraphs: [
            "For an online service, the practical question is rarely where the office is. It is when someone will answer. If your people are spread across several countries, ask which hours are covered, how urgent issues are handled and how long a typical reply takes.",
            "Include your own working pattern in the enquiry. If candidates will sit assessments at different times of day through public application links, tell us, so that the conversation covers support around those windows rather than only standard office hours.",
          ],
        },
        {
          type: "text",
          heading: "Using the contact routes well",
          paragraphs: [
            "Different enquiries go to different people. A general question is best sent through the contact page. If you want to see how mistake finding tests work, ask for a demonstration. If you are discussing commercial terms, use the sales contact. Choosing the right route shortens the reply time.",
            "Customers who already have a workspace should sign in to the app, where the available options reflect their role. Keep details of your workspace handy when writing, so that we can help you promptly.",
          ],
        },
        {
          type: "text",
          heading: "Planning a visit or call",
          paragraphs: [
            "If you would like to meet, propose a few times and tell us who will attend and what you hope to see. A focused agenda, such as a walkthrough of building a test and reviewing results, makes the time useful for everyone.",
            "Remote sessions work well for an online service, and a screen-share demonstration can show everything a visit would.",
          ],
        },
        {
          "type": "cards",
          "heading": "Information we expect to publish",
          "intro": "Each item will be added only once confirmed.",
          "items": [
            {
              "title": "Registered address",
              "body": "For legal and procurement correspondence."
            },
            {
              "title": "Operating locations",
              "body": "Where the team works, if the company wishes to share it."
            },
            {
              "title": "Support coverage",
              "body": "The hours and time zones in which questions are answered."
            },
            {
              "title": "Press and partnership contacts",
              "body": "The best routes for media and partner enquiries."
            }
          ]
        },
        {
          type: "text",
          heading: "Why geography still matters to buyers",
          paragraphs: [
            "Even for an online service, location can influence a decision. Data protection rules vary between countries, working hours determine when support is available, and some organisations prefer suppliers they can reach in their own time zone. These are legitimate considerations and a locations page should help with them.",
            "Where a detail is uncertain, we think it is better to ask than to assume. If your organisation has requirements about where a supplier operates or where information is stored, put them in writing at the start of the conversation, so that the answers you receive are specific and can be recorded.",
            "We will not publish addresses or regional claims until they are confirmed. In the meantime, the contact page and the demonstration request are the quickest ways to reach a person, and either lets you set out your requirements in your own words.",
          ],
        },
      ],
      faqs: [
        { q: "Does Zorfly have a phone number?", a: "None is published on this page yet. Use the contact page." },
        { q: "Is the service available in my country?", a: "Zorfly is delivered online. Contact us to discuss any specific regional requirements." },
        { q: "Where is Zorfly based?", a: "Confirmed office details will be listed here. Contact us if you need this for a procurement process." },
        { q: "Can I visit in person?", a: "Please arrange visits through the contact page so that the right person can be available." },
      ],
      related: ["overview", "leadership", "team", "awards"],
      cta: { label: "Request a demonstration", href: "/company/request-demo" },
    },
    {
      slug: "awards",
      title: "Awards",
      h1: "Awards, certifications and recognition",
      seoTitle: "Awards and Recognition | Zorfly",
      description:
        "How Zorfly will list verified awards and certifications, and a practical guide to checking whether a supplier's recognition claims are genuine.",
      eyebrow: "Awards",
      lead: "Recognition is listed here only when it can be verified. Until then, this page explains how to assess such claims.",
      audience: "Procurement teams, partners and customers",
      intent: "Check awards and certifications",
      source: "general-guidance",
      layout: "guide",
      blocks: [
        {
          type: "callout",
          heading: "Verified recognition to be supplied",
          body: "Any awards, certifications or accreditations must be supplied by Zorfly with evidence before they are listed. None are claimed on this page at present.",
        },
        {
          type: "text",
          heading: "Why we are careful with this page",
          paragraphs: [
            "Badges and logos are easy to display and hard to check. A claim that cannot be traced to an issuing body is worse than no claim, because it undermines trust in everything else on the site.",
            "We therefore treat recognition as something to earn and document, and to list with the name of the issuer, the date and a way to confirm it.",
          ],
        },
        {
          type: "steps",
          heading: "How to verify a supplier's recognition",
          steps: [
            { title: "Identify the issuer", body: "Find out who granted the award or certification, and whether that body is independent." },
            { title: "Check the scope", body: "A certification may cover a process or a product, not the whole business." },
            { title: "Check the date", body: "Many certifications lapse unless renewed." },
            { title: "Ask for evidence", body: "Request a certificate or a reference from the issuer." },
          ],
        },
        {
          type: "cards",
          heading: "What you can assess for yourself",
          intro: "Independent of awards, several features can be evaluated directly.",
          items: [
            { title: "Proctoring and anti-cheating", body: "Ask for a demonstration of the controls." },
            { title: "Data isolation", body: "Ask how each company's data is separated at database level." },
            { title: "Reporting", body: "Review dashboards, exports and certificates in a live demo." },
          ],
        },
        {
          type: "checklist",
          heading: "Information we will publish with each award",
          items: [
            "Name of the award or certification.",
            "Issuing organisation.",
            "Year and, where relevant, expiry.",
            "A link or reference for confirmation.",
          ],
        },
        {
          type: "text",
          heading: "Recognition versus capability",
          paragraphs: [
            "Recognition is a proxy for quality, and an imperfect one. An award may reflect a good year or a good entry, and a certification may describe one process rather than a whole service. Neither replaces seeing the product work with your material.",
            "That is why we invite evaluators to start with a demonstration. Look at how tests are built, how proctoring behaves, how results are scored and how reports are produced. Then decide whether the recognition, when we publish it, adds anything to what you have already seen.",
          ],
        },
        {
          type: "text",
          heading: "A note on certification language",
          paragraphs: [
            "Be wary of vague phrases such as compliant, secure or certified when no standard is named. Each of these words has a precise meaning only when attached to a named scheme, a scope and a date.",
            "If your organisation requires a particular standard from suppliers, name it in your first message. We will tell you plainly whether we can evidence it, and where we cannot, we will say so rather than imply otherwise.",
          ],
        },
        {
          type: "text",
          heading: "When recognition will appear",
          paragraphs: [
            "Once the company has verifiable awards or certifications, each will be listed with its issuer, year and a way to confirm it. Entries without those details will not be published, however flattering they might be.",
            "Until then, rely on direct evaluation, and tell us which assurances your organisation requires so that we can respond precisely.",
          ],
        },
        {
          "type": "table",
          "heading": "Recognition types and what they actually show",
          "intro": "Useful when comparing any supplier's claims.",
          "columns": [
            "Type",
            "What it usually shows",
            "What to check"
          ],
          "rows": [
            [
              "Industry award",
              "Peer or panel opinion in a given year",
              "Who judged it, and on what criteria"
            ],
            [
              "Management certification",
              "That a process meets a named standard",
              "The scope and the expiry date"
            ],
            [
              "Product accreditation",
              "That a product passed specific tests",
              "The tested version and report"
            ],
            [
              "Customer review score",
              "Satisfaction among those who responded",
              "The sample and how it was collected"
            ]
          ]
        },
        {
          type: "text",
          heading: "How to weigh recognition in a procurement decision",
          paragraphs: [
            "In a formal procurement exercise, recognition usually serves as a screening input rather than a deciding factor. It may reduce the number of questions a reviewer needs to ask, but it rarely removes them. A sensible evaluation therefore treats awards and certifications as a starting point and then tests the product directly.",
            "Consider building a short scoring grid before you speak to suppliers. List the things that matter most to you, such as assessment formats, integrity controls, data separation, reporting and support, and score each supplier against them after seeing the same demonstration. This reduces the pull of persuasive presentation.",
            "Zorfly welcomes that approach. We would rather be judged on a clear demonstration of what the platform does than on a badge, and we will list formal recognition on this page when it can be properly evidenced.",
          ],
        },
      ],
      faqs: [
        { q: "Where will awards be listed?", a: "On this page, with issuer, year and a way to confirm." },
        { q: "Does Zorfly use badges it has not earned?", a: "No. Nothing is listed that cannot be evidenced." },
        { q: "Does Zorfly hold any certifications?", a: "None are listed until verified. Please contact us with the specific standard you are asking about." },
        { q: "Can I see Zorfly in action instead?", a: "Yes. Request a demonstration to evaluate the platform directly." },
      ],
      related: ["overview", "our-story", "values", "locations"],
      cta: { label: "Request a demonstration", href: "/company/request-demo" },
    },
  ],
  products: [
    {
      slug: "overview",
      title: "Products",
      h1: "Zorfly products: the platform, its features and how to enquire",
      seoTitle: "Zorfly Products and Platform Overview",
      description:
        "Explore the Zorfly platform for Mistake Finding Assessment Tests: assessment, learning, recruitment, reporting and access control, with enquiry options.",
      eyebrow: "Products",
      lead: "Zorfly is one platform with several connected capabilities, all organised around finding mistakes and acting on the results.",
      audience: "Prospective buyers and evaluators",
      intent: "Understand what the product includes",
      source: "verified",
      layout: "feature",
      blocks: [
        {
          type: "text",
          heading: "One platform, many capabilities",
          paragraphs: [
            "Zorfly is a multi-tenant SaaS platform for assessing, training and recruiting talent. It is designed specifically as Mistake Finding Assessment Test software, and tests can evaluate grammatical, spelling, formatting and attention-to-detail mistakes.",
            "Each company works in a fully isolated workspace, builds its own organisation chart, and runs assessments from a shared question bank.",
          ],
        },
        {
          type: "cards",
          heading: "What is in the platform",
          items: [
            { title: "Assessment", body: "Question bank, test builder, assignments, automatic scoring, proctoring, retakes, results and reviews." },
            { title: "Learning", body: "A material library, learning paths, graded learning tests, practice mode and individual progress tracking." },
            { title: "Recruitment", body: "Recruitment drives, a candidate portal, invite-only access and ranked results, plus public application links." },
            { title: "Reporting", body: "Dashboards, analytics, scheduled report emails, data exports and certificates." },
            { title: "Access control", body: "Role and permission based access, with database-level data isolation for every company." },
            { title: "Master Panel", body: "For platform operators to manage tenants, plans, billing and integrations." },
          ],
        },
        {
          type: "table",
          heading: "Find the right section",
          columns: ["If you are interested in", "See"],
          rows: [
            ["Building and running tests", "Assessment platform"],
            ["The mistake finding approach", "Mistake finding"],
            ["Training after results", "Learning"],
            ["Hiring", "Recruitment"],
            ["Monitoring and exports", "Reporting"],
            ["Use cases by need", "Solutions"],
          ],
        },
        {
          type: "callout",
          heading: "Pricing and plans",
          body: "Pricing is not published on this page. Plans are managed by platform operators, and commercial details are discussed directly. Please contact us to talk through your requirements.",
        },
        {
          type: "checklist",
          heading: "Before you enquire",
          items: [
            "Decide whether your first goal is assessing staff, training them or hiring.",
            "List the roles where attention to detail matters most.",
            "Note any questions your security or procurement team will raise.",
          ],
        },
        {
          type: "text",
          heading: "Choosing where to begin",
          paragraphs: [
            "Most organisations do not adopt every capability at once. A common starting point is a single assessment for a defined group, using the test builder and the question bank, with automated scoring and a review of results. Once the team is comfortable, learning paths and reports follow naturally.",
            "Others begin with recruitment, setting up a drive, inviting candidates and ranking results. Neither route is better; the right one depends on where mistakes currently cost you most. Tell us your starting point and we can suggest which sections of the platform to explore first.",
          ],
        },
        {
          type: "text",
          heading: "How the sections fit together",
          paragraphs: [
            "The assessment sections produce results. Those results feed learning, where gaps are turned into materials and paths. The same assessments can be offered to candidates, and reporting pulls everything into dashboards, exports and certificates. Access control and workspace isolation sit underneath all of it.",
            "Seeing the platform as a connected flow, not a menu of separate tools, helps you plan. You might begin with one stage and extend when the value is clear, without having to change systems.",
          ],
        },
        {
          "type": "steps",
          "heading": "Evaluating the platform in four stages",
          "intro": "A practical route for a buyer who wants to understand the product properly.",
          "steps": [
            {
              "title": "See the assessment flow",
              "body": "Ask for a walkthrough of the question bank, the test builder and an assignment with automatic scoring."
            },
            {
              "title": "Look at integrity controls",
              "body": "Review webcam proctoring and anti-cheating settings from the candidate's point of view."
            },
            {
              "title": "Follow a result",
              "body": "See how a result leads to learning materials and how reports and certificates are produced."
            },
            {
              "title": "Review administration",
              "body": "Look at roles, permissions and the isolation of company workspaces, and ask how the Master Panel is used by operators."
            }
          ]
        },
        {
          type: "text",
          heading: "Matching capabilities to goals",
          paragraphs: [
            "It helps to start with the outcome you want and work backwards to the capabilities. If the aim is to know how careful your current staff are, the assessment sections will matter most: the question bank, test builder, assignments and results. If the aim is to improve that carefulness, the learning sections come into play, with a material library, learning paths, graded learning tests and practice mode.",
            "If the aim is to hire people who already show the skill, the recruitment sections matter: drives, a candidate portal, invite-only access, public application links and ranked results. And if the aim is to prove the programme is working, the reporting sections provide dashboards, analytics, scheduled report emails, exports and certificates.",
            "Access control and workspace isolation apply to all of these, because every company works in a workspace of its own with role and permission based access. Mapping your goals in this way before an enquiry makes the conversation sharper and the demonstration more relevant.",
          ],
        },
      ],
      faqs: [
        { q: "Which question formats are supported?", a: "From multiple-choice to practical exercises, such as identifying faults in images, documents or videos." },
        { q: "What does the Zorfly platform do?", a: "It lets companies assess, train and recruit talent using Mistake Finding Assessment Tests in isolated workspaces." },
        { q: "How much does it cost?", a: "Pricing is discussed directly. Please get in touch with your requirements." },
        { q: "Can I try it?", a: "Request a demonstration to see the platform and discuss your needs." },
      ],
      cta: { label: "Explore the assessment platform", href: "/assessment-platform" },
    },
  ],
  services: [
    {
      slug: "overview",
      title: "Services",
      h1: "Services around the Zorfly platform",
      seoTitle: "Services: Support and Guidance for Zorfly",
      description:
        "How to get the most from Zorfly's mistake finding platform, including enquiry-led guidance, support options and how to plan implementation within your team.",
      eyebrow: "Services",
      lead: "Software works best when it is introduced well. This page explains how to approach implementation and where to ask for help.",
      audience: "Teams planning to adopt assessment software",
      intent: "Understand support and implementation options",
      source: "general-guidance",
      layout: "workflow",
      blocks: [
        {
          type: "steps",
          heading: "A sensible route to adoption",
          intro: "General guidance on introducing assessments, using capabilities the platform provides.",
          steps: [
            { title: "Define the aim", body: "Choose whether your first use is assessing current staff, training or recruitment." },
            { title: "Set up the workspace", body: "Create your organisation chart and decide who holds which role and permissions." },
            { title: "Build the first test", body: "Draw on the shared question bank and the test builder to assemble a focused assessment." },
            { title: "Run and review", body: "Assign the test, use proctoring where appropriate, and review automatically scored results." },
            { title: "Act on gaps", body: "Where a capability gap shows, direct targeted learning materials to the right people." },
          ],
        },
        {
          type: "text",
          heading: "Where help comes from",
          paragraphs: [
            "Zorfly's platform includes an integration with Servexa for support, which platform operators can manage through the Master Panel. For questions about setup and use, the support section of this website explains how to get assistance.",
            "We do not list fixed service packages on this page. If you want consulting, hands-on implementation help or training for your administrators, tell us what you need and we will discuss what is possible.",
          ],
        },
        {
          type: "callout",
          heading: "Scope of services to be confirmed",
          body: "Any named service offerings, delivery models and terms are to be supplied and approved by Zorfly. Until then, services are arranged through direct conversation.",
        },
        {
          type: "cards",
          heading: "Business value, described carefully",
          items: [
            { title: "Clearer picture of capability", body: "Results show where attention to detail is strong and where it is not." },
            { title: "Targeted development", body: "Training can focus on actual gaps rather than everyone doing everything." },
            { title: "Consistent hiring checks", body: "Candidates can be asked to complete the same proctored assessment." },
          ],
        },
        {
          type: "checklist",
          heading: "Prepare for a first conversation",
          items: [
            "Who will own the platform inside your organisation?",
            "Which roles will be assessed first?",
            "Will you use public application links or invite-only access?",
            "What reports will leaders want to see?",
          ],
        },
        {
          type: "text",
          heading: "Setting realistic expectations",
          paragraphs: [
            "Introducing any assessment programme is a change in how people are measured, and people notice. Allow time to explain the purpose, share the format and, where webcam proctoring is used, describe how it works and what it is for. Surprise is the enemy of trust.",
            "Plan a small first group, gather feedback, and adjust before widening the programme. We are happy to discuss how to structure that stage. Because we do not publish fixed packages, the conversation starts from your situation, not from a catalogue.",
          ],
        },
        {
          type: "text",
          heading: "Questions to ask about support",
          paragraphs: [
            "Before committing to any platform, ask what help is available at each stage. Who assists with setting up the organisation chart? How are questions about scoring or reviews handled? What happens if a candidate has a technical problem during a proctored assessment?",
            "Write down the answers and agree them in the same conversation as the commercial terms. Clear support arrangements prevent the frustration that usually arises when expectations were never stated.",
          ],
        },
        {
          "type": "table",
          "heading": "Where support applies across the programme",
          "intro": "General guidance on matching the kind of help to each stage.",
          "columns": [
            "Stage",
            "Typical need",
            "Where to start"
          ],
          "rows": [
            [
              "Before purchase",
              "Understanding fit and planning scope",
              "Request a demonstration"
            ],
            [
              "Setup",
              "Organisation chart, roles, first test",
              "Support section and direct conversation"
            ],
            [
              "Running assessments",
              "Scheduling, reminders, retakes",
              "Platform features and support"
            ],
            [
              "Acting on results",
              "Learning paths and reports",
              "Learning and reporting sections"
            ],
            [
              "Operating at scale",
              "Tenants, plans and billing",
              "Master Panel for operators"
            ]
          ]
        },
        {
          type: "text",
          heading: "Thinking about change management",
          paragraphs: [
            "The technical part of introducing an assessment platform is usually the smaller task. The larger task is helping people understand why they are being asked to take tests and what will happen with the results. Programmes that skip this step often meet resistance that has little to do with the software.",
            "Explain the purpose in plain terms, share what a typical test looks like, and be clear about who will see results. If webcam proctoring will be used, describe what it does and why. Where results lead to learning materials, emphasise that, so that the programme is understood as developmental.",
            "Choose a sponsor who can answer questions and a small group who will give honest feedback. Then adjust and widen the programme step by step. These are general practices that apply to any assessment tool, and we are glad to discuss how they might fit your organisation.",
          ],
        },
      ],
      faqs: [
        { q: "Are services included with the platform?", a: "Arrangements are discussed directly, so please ask about your needs." },
        { q: "Can you train our administrators?", a: "Tell us what you need and we will discuss what is possible." },
        { q: "Does Zorfly offer consulting?", a: "Please contact us with your needs and we will discuss what is available." },
        { q: "Where do I find support?", a: "The support section explains how to get help with the platform." },
      ],
      cta: { label: "Contact Zorfly", href: "/company/contact" },
    },
  ],
  industries: [
    {
      slug: "overview",
      title: "Industries",
      h1: "Industries and workflows where attention to detail matters",
      seoTitle: "Industries Where Mistake Finding Tests Help",
      description:
        "Where careful proofreading and error spotting matter in the workplace, and how Zorfly's mistake finding assessments can be applied across sectors.",
      eyebrow: "Industries",
      lead: "Attention to detail is not confined to one sector. This page looks at the kinds of work where it is critical and how assessment can support it.",
      audience: "Buyers in any sector considering assessment software",
      intent: "See whether Zorfly applies to your industry",
      source: "general-guidance",
      layout: "usecase",
      blocks: [
        {
          type: "text",
          heading: "A skill that crosses sectors",
          paragraphs: [
            "Zorfly is designed as Mistake Finding Assessment Test software. Its tests evaluate grammatical, spelling, formatting and attention-to-detail mistakes, which appear in almost every kind of written and visual work.",
            "We do not list sector customers or claim sector results. Instead, this page describes the kinds of workflow where error spotting matters and how the platform's verified capabilities map to them.",
          ],
        },
        {
          type: "table",
          heading: "Workflows where mistakes carry a cost",
          intro: "Illustrative workflow types, not customer claims.",
          columns: ["Type of work", "Why detail matters", "Relevant capability"],
          rows: [
            ["Document-heavy roles", "Errors in written material reflect on the organisation", "Document-based exercises"],
            ["Customer-facing communication", "Spelling and grammar affect credibility", "Multiple-choice and practical tests"],
            ["Inspection and review", "Faults must be noticed in images or footage", "Image and video fault identification"],
            ["High-volume hiring", "Fair, consistent screening is needed", "Recruitment drives and ranked results"],
          ],
        },
        {
          type: "cards",
          heading: "Common challenges to plan for",
          items: [
            { title: "Variation between teams", body: "A shared question bank helps keep assessments consistent." },
            { title: "Distributed workforces", body: "Online assessments with webcam proctoring can be run remotely." },
            { title: "Separate business units", body: "Isolated workspaces and an organisation chart help each unit manage its own people." },
          ],
        },
        {
          type: "checklist",
          heading: "Mapping your own sector",
          items: [
            "List the documents, images or recordings your staff check.",
            "Identify the most costly mistakes you have seen.",
            "Decide which roles should be tested and how often.",
            "Ask us to show how a test could reflect that work.",
          ],
        },
        {
          type: "callout",
          heading: "Sector-specific material to be supplied",
          body: "If Zorfly later publishes sector pages, they will be written and approved by the company. No sector endorsements or customer claims are made here.",
        },
        {
          type: "text",
          heading: "Questions to bring to a sector conversation",
          paragraphs: [
            "Whatever your sector, a useful first conversation covers three areas. First, what a mistake looks like in your work: a misspelt name, a misaligned table, an overlooked fault in an image. Second, who needs to be tested and how often. Third, what you will do with the results.",
            "Bring sample material if you can. Seeing how an assessment can mirror your documents or images is more convincing than any general description, and it helps us tell you honestly whether Zorfly is a good fit.",
          ],
        },
        {
          type: "text",
          heading: "Beyond the obvious sectors",
          paragraphs: [
            "People sometimes assume mistake finding tests suit only publishing or administration. In practice any role that produces or checks material can benefit, including those that examine images or videos for faults. The test formats range from multiple-choice to practical exercises, so the format can be chosen to suit the work.",
            "The right question is not which sector you are in, but where an unnoticed error is most costly. Start there, and we can talk about how an assessment might reflect it.",
          ],
        },
        {
          "type": "steps",
          "heading": "Matching a test to your workflow",
          "intro": "A general method for building an assessment that reflects real work.",
          "steps": [
            {
              "title": "Gather real material",
              "body": "Collect examples of the documents, images or videos your staff check, with confidential details removed."
            },
            {
              "title": "Identify the mistakes that matter",
              "body": "List the errors that have caused real problems, such as spelling, formatting or overlooked faults."
            },
            {
              "title": "Choose the format",
              "body": "Select multiple-choice, or a practical exercise using an image, document or video."
            },
            {
              "title": "Pilot and refine",
              "body": "Try it with a small group and adjust before wider use."
            }
          ]
        },
        {
          type: "text",
          heading: "Remote and distributed work",
          paragraphs: [
            "Many organisations now operate across several locations, with people who rarely share an office. That makes consistent assessment harder, because the usual methods depend on being in the same room. Online assessments with webcam proctoring and anti-cheating controls offer a way to apply the same standard wherever a person is working.",
            "The shared question bank supports consistency as well, since different teams can draw on the same material rather than inventing their own tests. The organisation chart lets a company reflect its structure, so that assessments and results line up with the real units of the business.",
            "These points describe how verified features can help with a common challenge, not a record of what any customer has achieved. If distributed work is a feature of your organisation, bring it up early in your conversation with us.",
          ],
        },
      ],
      faqs: [
        { q: "Do you list industries with customer proof?", a: "No. Sector customer claims are not made on this page." },
        { q: "Where do I see solutions by need?", a: "The solutions section groups the platform by purpose." },
        { q: "Is Zorfly built for one industry?", a: "No. It tests attention to detail, a skill that matters in many sectors." },
        { q: "Can you fit tests to my sector?", a: "Tests are built from a shared question bank and a test builder. Contact us to discuss your needs." },
      ],
      cta: { label: "Explore solutions", href: "/solutions" },
    },
  ],
  customers: [
    {
      slug: "overview",
      title: "Customers",
      h1: "Zorfly customers and how references are shared",
      seoTitle: "Customers and References | Zorfly",
      description:
        "How Zorfly works with companies in isolated workspaces, how customer references are published with permission, and how to speak to us about your needs.",
      eyebrow: "Customers",
      lead: "Approved customer references are published here when customers give permission, and not before.",
      audience: "Prospective customers and procurement teams",
      intent: "Understand customer relationships and request references",
      source: "general-guidance",
      layout: "reference",
      blocks: [
        {
          type: "text",
          heading: "How customers use Zorfly",
          paragraphs: [
            "Each company that uses Zorfly operates in its own fully isolated workspace. It builds an organisation chart, assigns assessments from a shared question bank and reviews results through dashboards and reports.",
            "Some organisations use it to assess and train current employees; others extend the same proctored assessments to candidates through public application links.",
          ],
        },
        {
          type: "cards",
          heading: "Customer segments by use",
          items: [
            { title: "Employers assessing staff", body: "Run mistake finding tests and follow up with targeted learning." },
            { title: "Employers recruiting", body: "Use recruitment drives, a candidate portal and ranked results." },
            { title: "Platform operators", body: "Manage tenants, plans and billing through the Master Panel." },
          ],
        },
        {
          type: "callout",
          heading: "Customer references to be supplied",
          body: "Customer names, logos and quotations may only be shown with the customer's written permission. Any such references are to be supplied and approved by Zorfly before publication.",
        },
        {
          type: "checklist",
          heading: "How to ask a supplier for a reference",
          items: [
            "Ask for a customer with a similar use case to yours.",
            "Ask what the customer needed to change in their process.",
            "Ask how support was handled during setup.",
            "Prepare questions in advance and keep them specific.",
          ],
        },
        {
          type: "steps",
          heading: "How a reference reaches this page",
          steps: [
            { title: "Permission", body: "The customer agrees to be named." },
            { title: "Review", body: "The customer reads the wording before it goes live." },
            { title: "Publication", body: "The approved reference is added, and removed on request." },
          ],
        },
        {
          type: "text",
          heading: "Relationship and workspace ownership",
          paragraphs: [
            "Every customer relationship starts with a workspace. Someone in your organisation takes responsibility for it, decides who has which role and permission, and keeps the organisation chart up to date. Deciding that owner early avoids confusion later.",
            "From there, the relationship is practical: questions about running assessments, requests to extend to recruitment, and conversations about plans and billing. If you are already a customer, sign in through the app. If you are considering becoming one, contact us and we will explain what the process looks like.",
          ],
        },
        {
          type: "text",
          heading: "What to expect as a new customer",
          paragraphs: [
            "A new company is given its own isolated workspace, builds its organisation chart, assigns roles and permissions and begins with its first assessment. Operators manage plans and billing through the Master Panel, and reporting is available once results begin to arrive.",
            "We suggest starting with a small group and a clear aim, so that you can evaluate results before expanding. Ask us at the outset how onboarding would work for your organisation.",
          ],
        },
        {
          type: "text",
          heading: "Choosing between approaches",
          paragraphs: [
            "Some customers start with assessing employees and later extend to recruitment; others begin with hiring and add training afterwards. Both routes use the same isolated workspace, question bank and reporting, which means the work you do on one side is not wasted on the other.",
            "Discuss your likely path with us. Even an approximate plan helps us explain which parts of the platform to look at first, and which can wait.",
          ],
        },
        {
          "type": "table",
          "heading": "What a customer controls and what Zorfly provides",
          "intro": "A plain summary of responsibilities.",
          "columns": [
            "Area",
            "Customer",
            "Zorfly platform"
          ],
          "rows": [
            [
              "Workspace",
              "Decides who owns and administers it",
              "Provides an isolated workspace"
            ],
            [
              "People",
              "Builds the organisation chart and assigns roles",
              "Enforces role and permission based access"
            ],
            [
              "Assessments",
              "Chooses content and schedules",
              "Provides the question bank, test builder and scoring"
            ],
            [
              "Results",
              "Decides how they are used and shared",
              "Provides reviews, dashboards and exports"
            ]
          ]
        },
        {
          type: "text",
          heading: "Responsible handling of references",
          paragraphs: [
            "Customer references are valuable because they are credible, and they are credible only if they are given freely. A customer who feels pressured into a testimonial, or whose words have been polished beyond recognition, does the supplier no good. We therefore regard permission as a condition for publication, not a formality.",
            "When a customer agrees to be named, we will agree the wording with them, tell them where it will appear and remove it if they ask. We will not publish logos, quotations or results that have not been approved, and we will not imply a relationship that does not exist.",
            "For you as a buyer, the useful thing is to ask directly. A short call with someone who has used a comparable platform, or who has run a similar programme, often tells you more than a page of written praise. Tell us what you would like to ask, and we will discuss what can be arranged.",
          ],
        },
      ],
      faqs: [
        { q: "Does Zorfly name its customers?", a: "Only where a customer has given permission." },
        { q: "How do customers get support?", a: "Through the support routes described in the support section." },
        { q: "Can I speak to an existing customer?", a: "Ask us. References are arranged where customers agree to take part." },
        { q: "Is my company's data visible to other customers?", a: "No. Every company has complete database-level data isolation." },
      ],
      cta: { label: "Request a demonstration", href: "/company/request-demo" },
    },
  ],
  "case-studies": [
    {
      slug: "overview",
      title: "Case studies",
      h1: "Case studies: what to expect and how to judge one",
      seoTitle: "Case Studies and Evidence for Assessments",
      description:
        "How Zorfly will present customer case studies with approval, and a practical guide to judging whether an assessment case study is credible.",
      eyebrow: "Case studies",
      lead: "Case studies are published here only with customer approval. Until then, this page helps you read any case study critically.",
      audience: "Buyers evaluating assessment vendors",
      intent: "Find and evaluate case studies",
      source: "general-guidance",
      layout: "guide",
      blocks: [
        {
          type: "callout",
          heading: "Case studies to be supplied",
          body: "Detailed case studies need the customer's permission and the company's approval. None are published on this page at present, and no example results are shown.",
        },
        {
          type: "text",
          heading: "What a Zorfly case study will cover",
          paragraphs: [
            "When approved studies are available, each will describe the customer's challenge, the approach taken on the platform and the outcomes that the customer is willing to confirm. It will name which capabilities were used, such as the question bank, proctored assessments, learning materials or recruitment drives.",
            "Outcomes will be stated only where the customer has agreed the wording.",
          ],
        },
        {
          type: "steps",
          heading: "How to read any case study",
          steps: [
            { title: "Look for the challenge", body: "A credible study begins with a specific problem, not a general boast." },
            { title: "Check the approach", body: "Does it explain what was actually done, step by step?" },
            { title: "Test the outcomes", body: "Are claims measured and attributed, or simply asserted?" },
            { title: "Compare to your case", body: "Consider whether the context resembles yours." },
          ],
        },
        {
          type: "table",
          heading: "Signs of a trustworthy study",
          columns: ["Sign", "Warning sign"],
          rows: [
            ["Named, approved customer", "Anonymous with no explanation"],
            ["Clear scope and timing", "Vague timeframes"],
            ["Balanced account including limits", "Only positive claims"],
            ["Offer to speak to the customer", "No route to verify"],
          ],
        },
        {
          type: "checklist",
          heading: "Meanwhile, you can",
          items: [
            "Request a demonstration using material that resembles your work.",
            "Ask us how a mistake finding test would reflect your documents or images.",
            "Discuss a pilot with a small group, planned with us.",
          ],
        },
        {
          type: "text",
          heading: "Running your own pilot",
          paragraphs: [
            "If no published study matches your situation, a short pilot can serve as your own case study. Agree a clear question in advance, such as whether a mistake finding test separates strong from weak performers in one role, and decide how you will judge the answer before you begin.",
            "Keep the group small, record what you learn and share the findings with the people who took part. That honest internal evidence is often more persuasive to your leadership than anyone else's story, and we are glad to discuss how to set it up.",
          ],
        },
        {
          type: "text",
          heading: "Evidence you can ask for now",
          paragraphs: [
            "Even without a published study, you are entitled to evidence. Ask to see a test built from material like yours, an example of how automated scoring presents results and how a report is exported. Ask how proctoring appears to a candidate.",
            "Treat the demonstration as your own small case study, and bring a colleague who will challenge what they see. The questions you leave with are usually the most valuable output.",
          ],
        },
        {
          type: "text",
          heading: "Questions a good study answers",
          paragraphs: [
            "Whatever the source, a useful case study answers a few plain questions. What was the situation before? Who decided to change, and why? What exactly was done? What changed afterwards, and how do we know? What would the customer do differently?",
            "If a study leaves most of these unanswered, treat it as marketing, not evidence, and ask the supplier to fill the gaps directly.",
          ],
        },
        {
          "type": "cards",
          "heading": "What each part of a study should contain",
          "intro": "A template of expectations for any case study you read, ours included.",
          "items": [
            {
              "title": "Challenge",
              "body": "The specific problem, described without exaggeration."
            },
            {
              "title": "Approach",
              "body": "The steps taken, including which capabilities were used and by whom."
            },
            {
              "title": "Outcomes",
              "body": "Results the customer has approved, stated precisely and attributed."
            },
            {
              "title": "Lessons",
              "body": "What was difficult and what the customer would change."
            }
          ]
        },
        {
          type: "text",
          heading: "Designing evidence for your own decision",
          paragraphs: [
            "A published case study is one source of evidence among several. A well-designed evaluation combines it with a live demonstration, a conversation with someone who has experience, and ideally a small trial. Together these show whether a platform will work in your circumstances.",
            "If you run a trial, decide what success means before it starts. Perhaps it is that the test distinguishes between people in a role you already understand well, or that candidates find the process clear, or that results lead to a useful learning plan. Write the criteria down and review them at the end.",
            "We are glad to help you plan such an evaluation. Because we do not publish case studies yet, a structured trial, built around your own documents and standards, is the most reliable way to judge how the platform would serve you.",
          ],
        },
      ],
      faqs: [
        { q: "Will case studies include numbers?", a: "Only numbers the customer has approved and can stand behind." },
        { q: "Can I suggest a topic?", a: "Yes. Tell us through the contact page which kind of case you would like to see." },
        { q: "Are there case studies available now?", a: "None are published yet. Approved studies will appear here with customer permission." },
        { q: "How can I evaluate Zorfly without one?", a: "Request a demonstration and ask us to walk through a test that resembles your own work." },
      ],
      cta: { label: "Request a demonstration", href: "/company/request-demo" },
    },
  ],
};
