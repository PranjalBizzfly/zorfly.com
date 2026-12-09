import type { CategoryKey, PageContent } from "@/content/types";

export const pages: Partial<Record<CategoryKey, PageContent[]>> = {
  deals: [
    {
      slug: "back-to-business",
      title: "Back to Business",
      h1: "Back to Business: Planning Assessment Programmes for the New Working Cycle",
      seoTitle: "Back to Business Offers and Planning | Zorfly",
      description:
        "How a back-to-business campaign could support startups, teams and professionals who want to restart assessment, training and hiring with fewer avoidable errors.",
      eyebrow: "Deals",
      lead: "Business cycles restart after holidays, budget resets and quiet periods. This page explains how Zorfly would frame a back-to-business campaign and how to prepare for one.",
      audience: "Operations leads, HR and learning managers, startup founders",
      intent: "Understand whether a back-to-business offer exists and how to plan assessment work around a new business cycle",
      source: "general-guidance",
      layout: "guide",
      blocks: [
        {
          type: "callout",
          heading: "No offer is currently published on this page",
          body: "Zorfly does not publish prices, plans or discounts on this website. A back-to-business offer exists only if a dated announcement says so. Until then, this page describes the theme and the questions worth settling before you buy anything.",
        },
        {
          type: "text",
          heading: "What a back-to-business campaign is for",
          paragraphs: [
            "The start of a new working cycle is when many organisations reset routines: new hires arrive, training calendars are drawn up and quality checks are reviewed. A campaign built around this moment would speak to startups, established businesses and independent professionals who want their operations to run with fewer avoidable slips.",
            "Zorfly is Mistake Finding Assessment Test software. Its tests evaluate common workplace errors, including grammatical, spelling, formatting and attention-to-detail mistakes. That makes it relevant to anyone whose daily output is documents, communications or reviewed material.",
          ],
        },
        {
          type: "steps",
          heading: "A sensible restart sequence",
          intro: "Whatever commercial terms apply, the work itself follows a similar order.",
          steps: [
            { title: "Decide which errors matter most", body: "List the mistakes that cost your team time or credibility, such as inconsistent formatting in client documents or spelling slips in outbound messages." },
            { title: "Set up the workspace", body: "Each company works in a fully isolated workspace and can build an org chart so assessments reach the right groups." },
            { title: "Build a first set of assessments", body: "Draw from the shared question bank and choose formats that fit the task, from multiple-choice to finding faults in documents, images or videos." },
            { title: "Close the gaps", body: "Results highlight specific capability gaps, which helps direct targeted learning materials to the right employees." },
          ],
        },
        {
          type: "checklist",
          heading: "What any business offer should state in writing",
          items: [
            "Which product scope is included and what is not",
            "Exactly how long the offer runs and when it ends",
            "Who is eligible, for example new or existing customers",
            "Renewal terms, including what happens when the offer period finishes",
            "Support arrangements during and after the offer",
            "Who to contact if the terms are unclear",
          ],
        },
        {
          type: "cards",
          heading: "Who benefits from planning now",
          items: [
            { title: "Startups", body: "A small team can establish a quality baseline early, before habits set in." },
            { title: "Growing businesses", body: "Onboarding waves are easier to assess consistently when the process is already built." },
            { title: "Professionals and consultancies", body: "Document-heavy work benefits from a repeatable way to check attention to detail." },
          ],
        },
        {
          type: "text",
          heading: "Planning your first quarter back",
          paragraphs: [
            "Treat the restart as a planning exercise first and a purchasing decision second. Many teams find that the hardest part is not the software but agreeing what good looks like: which errors count, who is assessed and how results will be used. Settling this early makes any later conversation about terms far more productive.",
            "Share the plan with the people who will be assessed. Explain that the aim is to find capability gaps and offer targeted learning, not to catch people out. Assessments feel fairer when staff understand the purpose, and results are more useful when retakes and follow-up learning are part of the design from the start. Consider starting with one department, learning from it, and extending the approach once the process is proven.",
          ],
        },
        {
          "type": "table",
          "heading": "Matching business situations to assessment needs",
          "intro": "Different organisations restart in different ways. This table pairs common situations with the part of the platform that tends to be relevant. It is planning guidance, not a package.",
          "columns": [
            "Situation",
            "Where to focus"
          ],
          "rows": [
            [
              "A new team has just formed",
              "Assessments from the shared question bank to establish a shared baseline for attention to detail"
            ],
            [
              "New staff are about to start",
              "Assigned assessments with automated scoring, followed by learning paths for any gaps found"
            ],
            [
              "Quality complaints have risen",
              "Document, image or video fault-finding tasks that mirror the real errors"
            ],
            [
              "Hiring is planned for the new cycle",
              "Recruitment drives with public application links or invite-only access, and ranked results"
            ],
            [
              "Managers want visibility",
              "Dashboards, scheduled report emails and data exports"
            ]
          ]
        },
        {
          "type": "text",
          "heading": "Budget conversations without a published price",
          "paragraphs": [
            "Because Zorfly publishes no prices, procurement cannot start from a rate card. That is not an obstacle if you prepare. Bring a short brief that sets out the number of people to be assessed, the formats you expect to use, whether recruitment is in scope and how long you intend to run the programme.",
            "Ask the team to respond with a written proposal that covers scope, duration, eligibility, renewal terms and support. Compare it with the checklist above. If a seasonal or business-focused offer exists at that moment, it should appear in that proposal with its own dates and conditions, not as a verbal promise."
          ]
        },
        {
          "type": "text",
          "heading": "Keeping operations steady after the restart",
          "paragraphs": ["The first weeks of a new cycle are busy, so keep the assessment work light. Fix a single owner, a single calendar slot and a single place where results are reviewed. Use role- and permission-based access so managers see their own teams and administrators see the whole picture.", "Revisit the plan after the first round. If the gaps found were narrow, a short learning path may be enough; if they were broad, consider a wider set of assessments next cycle. Either way, record the decision so the next restart begins from evidence rather than memory."]
        },
      ],
      faqs: [
        { q: "What should I bring to a first conversation?", a: "A short brief: who will be assessed, which kinds of mistakes matter, whether you will also recruit, and the time frame you have in mind." },
        { q: "Is there a back-to-business discount today?", a: "None is published. Any offer would be announced with its dates and terms." },
        { q: "Can I ask about commercial arrangements now?", a: "Yes. Contact the sales team and describe your team size and goals; terms are discussed directly rather than listed online." },
        { q: "Does this apply to recruitment as well?", a: "Recruitment drives with public application links are part of the platform, so hiring plans can be included in your discussion." },
      ],
      related: ["startup-small-business", "spring-sale", "flash-sale"],
      cta: { label: "Talk to sales", href: "/contact/sales" },
    },
    {
      slug: "spring-sale",
      title: "Spring Sale",
      h1: "Spring Sale: What a Seasonal Subscription Offer Should Tell You",
      seoTitle: "Spring Sale at Zorfly: Seasonal Offer Guidance",
      description:
        "Spring is a natural time to refresh assessment and training plans. See how a seasonal offer or bundle should be described and what to check before you commit.",
      eyebrow: "Deals",
      lead: "Spring often brings a fresh look at team development. This page explains how a seasonal offer would be framed and how to judge one fairly.",
      audience: "Buyers comparing subscriptions, learning and HR managers",
      intent: "Find out whether a spring promotion exists and how to evaluate seasonal subscription offers",
      source: "general-guidance",
      layout: "reference",
      blocks: [
        {
          type: "text",
          heading: "Why a spring campaign makes sense",
          paragraphs: [
            "Many teams review training plans at the turn of the season, when the winter workload has eased and new projects begin. A spring campaign would be an invitation to use that window to set up or refresh mistake finding assessments.",
            "The theme is renewal rather than pressure. Nothing about assessing attention to detail has to happen by a particular date, so any seasonal offer should be judged on its terms and not on its timing.",
          ],
        },
        {
          type: "callout",
          heading: "No offer is currently published on this page",
          body: "No spring discount, subscription price or bundle is live. Zorfly does not publish pricing, so any seasonal offer would be announced separately with dates and conditions.",
        },
        {
          type: "table",
          heading: "How to read a seasonal offer",
          intro: "A clear offer answers each of these points. If one is missing, ask before you agree.",
          columns: ["Question", "Why it matters"],
          rows: [
            ["What is included?", "A subscription and a bundle can differ widely in scope; confirm which modules and roles are covered."],
            ["How long does it last?", "Distinguish the offer window from the length of the commitment it creates."],
            ["Who is eligible?", "Some offers apply only to new customers or specific team types."],
            ["What happens at renewal?", "Know the terms that apply once the seasonal period ends."],
            ["How is support handled?", "Confirm whether support terms change during the offer."],
          ],
        },
        {
          type: "cards",
          heading: "What a bundle could sensibly combine",
          intro: "These are areas of the platform that work well together, not a published package.",
          items: [
            { title: "Assessment and question bank", body: "Build tests from the shared question bank and assign them to staff." },
            { title: "Learning follow-up", body: "Material library and learning paths turn results into next steps." },
            { title: "Reporting", body: "Dashboards, scheduled report emails and exports show progress over a season." },
          ],
        },
        {
          type: "checklist",
          heading: "Before you take any seasonal offer",
          items: [
            "Agree an internal goal, such as a first assessment for one department",
            "Confirm who will own the workspace and assessments",
            "Ask for the terms in writing",
            "Check how data and results are handled after the period ends",
          ],
        },
        {
          type: "text",
          heading: "A calm way to use the season",
          paragraphs: [
            "A seasonal review works best when it is small and specific. Pick one team, one type of error and one set of assessments, and treat the first cycle as a trial of the process. Use scheduled assessments and automated reminders to keep participation steady, and review the reports at the end of the period.",
            "If you later decide to widen the programme, the evidence from the first cycle gives you a reasoned basis for the conversation. Whether a promotion happens to be running at that moment should be a minor consideration beside whether the platform fits your goals and your team's working pattern.",
          ],
        },
        {
          "type": "steps",
          "heading": "Setting up a seasonal refresh",
          "intro": "Whatever commercial terms apply, a refresh follows a sensible order that you can complete at your own pace.",
          "steps": [
            {
              "title": "Review last cycle",
              "body": "Look at which errors recurred in documents and communications over the past months."
            },
            {
              "title": "Choose the audience",
              "body": "Decide whether the refresh covers one team, a department or the whole organisation, using the org chart to group people."
            },
            {
              "title": "Select questions",
              "body": "Pick questions from the shared question bank and add document, image or video tasks that reflect real work."
            },
            {
              "title": "Schedule and remind",
              "body": "Use scheduled assessments and automated reminders so people have a clear window."
            },
            {
              "title": "Review and follow up",
              "body": "Read results, identify capability gaps and assign learning materials to the right employees."
            }
          ]
        },
        {
          "type": "text",
          "heading": "Comparing subscription and bundle language",
          "paragraphs": [
            "Offers use words loosely. A subscription normally means ongoing access that renews, whereas a bundle means several things grouped together. Neither word tells you the price, the duration or the renewal position, and Zorfly does not publish any of those. When someone describes an offer as a spring subscription or a spring bundle, ask them to define the term.",
            "Also ask whether the arrangement covers people who join later in the year, whether additional workspaces or administrators are treated differently, and how the arrangement ends. A good answer is specific and arrives in writing."
          ]
        },
        {
          "type": "text",
          "heading": "Questions worth settling before spring ends",
          "paragraphs": ["Ask who will use the platform after the seasonal period, whether the same arrangement continues and who will be responsible for keeping assessments current. A refresh that is never repeated loses most of its value, so think about the autumn review while you plan the spring one.", "It also helps to decide how you will judge success. Examples include a clearer picture of common errors, a completed learning path for those who needed it, or a hiring process that now includes an attention-to-detail check. None of these depend on a promotion."]
        },
      ],
      faqs: [
        { q: "What is the difference between a bundle and a subscription?", a: "A subscription is ongoing access; a bundle groups items together. Neither implies a price. Ask for the definition and scope in writing." },
        { q: "Should I wait for a seasonal offer?", a: "Only if waiting suits your plans. Assessment work can start whenever your team is ready, and terms can be discussed at any time." },
        { q: "When does the spring sale start?", a: "No dates are published. An offer, if one is made, would carry its own start and end dates." },
        { q: "Can I request a bundle now?", a: "You can describe what you need to the sales team and discuss what is possible." },
      ],
      related: ["back-to-business", "anniversary", "flash-sale"],
      cta: { label: "Ask about seasonal terms", href: "/contact/sales" },
    },
    {
      slug: "anniversary",
      title: "Anniversary Offers",
      h1: "Anniversary Campaigns: Celebrating Milestones Without the Hype",
      seoTitle: "Zorfly Anniversary Offers: How They Would Work",
      description:
        "Learn what an anniversary campaign would include, why clear terms matter more than celebration, and how to ask about any milestone offer from Zorfly.",
      eyebrow: "Deals",
      lead: "Anniversary campaigns mark a milestone and often come with special terms. Here is how Zorfly would approach one and what to look for.",
      audience: "Existing and prospective customers, procurement teams",
      intent: "Check whether an anniversary offer exists and understand what a trustworthy one contains",
      source: "general-guidance",
      layout: "usecase",
      blocks: [
        {
          type: "text",
          heading: "The idea behind a milestone campaign",
          paragraphs: [
            "A company or product anniversary is a chance to thank users and invite new ones. This page does not state any anniversary date or founding year, and none should be inferred from it. It describes the pattern only.",
            "A good milestone campaign is short on slogans and long on specifics. It tells you what you receive, for how long and under what conditions.",
          ],
        },
        {
          type: "steps",
          heading: "How an anniversary offer would be built",
          steps: [
            { title: "Announce the occasion", body: "A dated announcement names the campaign, its period and who it applies to." },
            { title: "Define the scope", body: "State which parts of the platform the terms cover, such as assessment, learning, recruitment or reporting." },
            { title: "Separate thanks from terms", body: "Any message of appreciation sits apart from the commercial conditions so the conditions are easy to find." },
            { title: "Explain what follows", body: "Spell out renewal terms and what happens once the campaign period ends." },
          ],
        },
        {
          type: "callout",
          heading: "No offer is currently published on this page",
          body: "No anniversary discount, bonus or perk is currently live. If one is announced, its details will be dated and specific.",
        },
        {
          type: "cards",
          heading: "Illustrative example of a sensible approach",
          intro: "This is an illustrative example, not an announced offer.",
          items: [
            { title: "Existing customers", body: "A team already running mistake finding assessments could be offered a way to extend its programme to another department." },
            { title: "New customers", body: "A team new to the platform could be invited to a guided conversation about getting started with a compact set of assessments." },
          ],
        },
        {
          type: "checklist",
          heading: "Signs an offer is genuine",
          items: [
            "It appears on zorfly.com or arrives from a contact you already recognise",
            "It names exact dates and conditions",
            "It never asks for sign-in details by message",
            "It lets you take time to decide",
          ],
        },
        {
          type: "text",
          heading: "Questions to put to the team",
          paragraphs: [
            "If you are an existing customer, it is reasonable to ask whether any future milestone terms will affect your current arrangement, and to ask for that answer in writing. If you are a new prospect, ask what a typical onboarding conversation covers and what information the team needs from you.",
            "Whatever the occasion, the same discipline applies: a campaign is only as useful as its terms are clear. Anniversary messaging is pleasant, but your decision should rest on scope, duration, eligibility, renewal and support. If any of those are missing from a message, ask before you act. Also keep in mind that Zorfly states no founding year or anniversary date on this site, so any message quoting one should be checked.",
          ],
        },
        {
          type: "text",
          heading: "How to ask about a milestone offer",
          paragraphs: [
            "Write to the team with your organisation type, the number of people you expect to assess and the outcome you want, such as a first assessment for a department or a wider rollout. Ask whether any milestone terms are planned and request that any answer states scope, duration and renewal.",
            "If nothing is planned, you lose nothing by asking. The team can still talk through how the platform would fit your training or hiring plans, and you will know what to look for if an offer appears later. Keep your own notes on who said what and when.",
          ],
        },
        {
          "type": "table",
          "heading": "Existing customers and new prospects: what each should ask",
          "intro": "The same milestone message reaches two audiences with different concerns.",
          "columns": [
            "Audience",
            "Useful questions"
          ],
          "rows": [
            [
              "Existing customer",
              "Does any milestone term affect my current arrangement, and can I extend assessments to another team?"
            ],
            [
              "New prospect",
              "What would an onboarding conversation cover and what do you need from me?"
            ],
            [
              "Procurement",
              "Are scope, duration, renewal and support set out in one document?"
            ],
            [
              "Administrator",
              "Who will manage the workspace and the roles and permissions?"
            ]
          ]
        },
        {
          "type": "checklist",
          "heading": "Information to keep on record",
          "intro": "Whenever any offer is accepted, keep a short record.",
          "items": [
            "The date of the message and who sent it",
            "The scope and the users covered",
            "The period the terms apply to",
            "The renewal position",
            "The contact for questions"
          ]
        },
        {
          "type": "text",
          "heading": "Gratitude and terms should not be confused",
          "paragraphs": [
            "A milestone is a reasonable occasion for thanks, and thanks costs nothing. Commercial terms are different: they bind both sides. A trustworthy campaign keeps the two apart, so a warm message never becomes a substitute for a plain statement of what you will receive."
          ]
        },
        {
          "type": "text",
          "heading": "Reading an anniversary message critically",
          "paragraphs": ["Look for what is concrete. A message that says thank you and nothing else is simply friendly. A message that describes terms should be treated like any commercial communication: check the sender, find the terms on zorfly.com and ask the team to confirm anything unclear.", "If you are comparing suppliers, note that anniversary language is not evidence of quality. The verified facts about the product, such as isolated workspaces, proctored assessments, automated scoring and reporting, are a firmer basis for comparison."]
        },
      ],
      faqs: [
        { q: "Does the platform change during an anniversary campaign?", a: "No change to the product is implied. Any campaign concerns terms, and the verified capabilities stay as described." },
        { q: "When is the anniversary?", a: "This site does not publish an anniversary date, so none is stated here." },
        { q: "Will existing customers receive anything?", a: "That depends on any future announcement. Contact the team to ask about your own account." },
        { q: "Where do I sign in?", a: "Sign-in is only at app.zorfly.com/log-in." },
      ],
      related: ["founders-day", "spring-sale", "secret-deal"],
      cta: { label: "Contact the team", href: "/company/contact" },
    },
    {
      slug: "founders-day",
      title: "Founders Day",
      h1: "Founders Day: Pairing Company Storytelling with a Considered Offer",
      seoTitle: "Founders Day Campaign: What It Would Contain",
      description:
        "A founder-themed campaign combines the story behind a company with an offer. See what such a campaign should contain and how to judge the offer itself.",
      eyebrow: "Deals",
      lead: "Founder-themed campaigns mix narrative with commercial terms. This page explains what a responsible version would include.",
      audience: "Prospective customers, marketing and procurement readers",
      intent: "Understand what a founder-themed campaign is and whether any such offer is available",
      source: "general-guidance",
      layout: "reference",
      blocks: [
        {
          type: "callout",
          heading: "No offer is currently published on this page",
          body: "This page does not name any founder, tell a company story or announce an offer. It explains what a founder-themed campaign would contain.",
        },
        {
          type: "cards",
          heading: "The two halves of a founder-themed campaign",
          items: [
            { title: "The narrative", body: "Why the company exists and what problem it set out to address. For Zorfly, the verified focus is assessing, training and recruiting talent through mistake finding assessments." },
            { title: "The offer", body: "A defined set of terms covering scope, duration, eligibility and renewal. The narrative should never replace these." },
          ],
        },
        {
          type: "text",
          heading: "Why story and offer should stay separate",
          paragraphs: [
            "A founder message can be useful context for a buyer who wants to know what a company stands for. It should not be used to create urgency or to disguise missing detail. If the terms are unclear, an emotional story does not make them clearer.",
            "That is why any campaign of this type should present its story in one section and its terms in another, so a reader can check the commercial conditions without wading through the narrative.",
          ],
        },
        {
          type: "table",
          heading: "What each section of the campaign should contain",
          columns: ["Section", "Content"],
          rows: [
            ["Story", "Purpose of the company and the problem it addresses, written truthfully and without invented history"],
            ["Product link", "How the platform supports mistake finding assessment, learning and recruitment"],
            ["Offer scope", "Which modules and users the terms cover"],
            ["Duration and eligibility", "Dates, who qualifies and how to claim"],
            ["After the campaign", "Renewal terms and support arrangements"],
          ],
        },
        {
          type: "steps",
          heading: "How to evaluate one",
          steps: [
            { title: "Read the terms first", body: "Start with the conditions and treat the story as secondary." },
            { title: "Compare with your needs", body: "Ask whether the scope matches the assessments you actually plan to run." },
            { title: "Ask questions in writing", body: "Send any uncertainty to the team and keep the reply." },
          ],
        },
        {
          type: "text",
          heading: "What readers actually need from this theme",
          paragraphs: [
            "Most buyers do not need a founding story to make a good decision. They need to know what the product does, how it fits their workflow and what the terms are. A founder-themed page can add warmth, but it should lead the reader towards these practical answers rather than away from them.",
            "If you would like to understand the company's perspective on mistake finding assessment, the best route is a conversation. Describe your team and your goals, and ask the questions you would put to any supplier: how data is isolated between companies, how assessments are proctored, how results are reported and how support works. Verified answers on these points matter more than any narrative.",
          ],
        },
        {
          type: "text",
          heading: "Checking claims in founder messaging",
          paragraphs: [
            "Founder messages sometimes include claims about history, scale or results. Zorfly pages do not state customer numbers, statistics or testimonials, so treat any such figure attributed to the company with care. Ask where it comes from before relying on it.",
            "The verified description of the product is plain: a multi-tenant platform for assessing, training and recruiting talent, designed as Mistake Finding Assessment Test software. A campaign page that stays within that description is likely to be trustworthy; one that stretches beyond it deserves a question.",
          ],
        },
        {
          "type": "steps",
          "heading": "Designing a responsible founder campaign",
          "intro": "If Zorfly were to run one, these would be the stages.",
          "steps": [
            {
              "title": "Agree the facts",
              "body": "Only verified statements about the company and product appear. Nothing is dramatised or invented."
            },
            {
              "title": "Draft the narrative separately",
              "body": "The story sits in its own section and stays brief."
            },
            {
              "title": "Write the terms",
              "body": "Scope, dates, eligibility, renewal and support are set out in plain language."
            },
            {
              "title": "Review for pressure",
              "body": "Remove anything that creates false urgency, such as countdowns or invented limits."
            },
            {
              "title": "Publish with a contact route",
              "body": "Readers are told where to ask questions."
            }
          ]
        },
        {
          "type": "checklist",
          "heading": "What a reader should be able to find in under a minute",
          "intro": "A quick test for any campaign page.",
          "items": [
            "What the product does, in one sentence",
            "What the offer covers",
            "How long it lasts",
            "What happens at the end",
            "How to ask a question"
          ]
        },
        {
          "type": "text",
          "heading": "How to engage with the company directly",
          "paragraphs": [
            "If the story matters to your decision, say so when you contact the team. Ask what the company is trying to achieve with mistake finding assessment and how that goal shapes the way support, onboarding and product decisions are handled. A transparent answer is more valuable than a polished narrative, and it gives you something concrete to weigh up against your own requirements."
          ]
        },
        {
          "type": "text",
          "heading": "Why storytelling still has a place",
          "paragraphs": ["Done well, a company story helps a buyer understand intent. It can explain why mistake finding assessment is worth doing and what the company hopes customers will achieve. The caution is simply that it should be accurate, modest and clearly separate from terms.", "For readers who value this context, the practical step is to ask. Request a conversation, describe your use case and listen to how the team talks about assessment, training and recruitment. You will learn more from that than from any campaign banner."]
        },
      ],
      faqs: [
        { q: "Will this page tell a founder story?", a: "No. It explains what such a campaign would contain and avoids inventing history." },
        { q: "Does a founder-themed offer cost less?", a: "Nothing is published about pricing, so no such statement can be made." },
        { q: "Who founded Zorfly?", a: "This page does not name founders or describe company history. Contact the team for company information." },
        { q: "Is a Founders Day offer running?", a: "No offer is published. A dated announcement would be needed." },
      ],
      related: ["anniversary", "secret-deal", "lifetime-deal"],
      cta: { label: "Ask the team", href: "/company/contact" },
    },
    {
      slug: "flash-sale",
      title: "Flash Sale",
      h1: "Flash Sales: Keeping Short-Term Offers Honest",
      seoTitle: "Flash Sale Guidance: Short-Term Offers Done Fairly",
      description:
        "Flash sales are short by design. Learn how Zorfly would approach a limited-time offer and which details protect you from rushed, poorly informed decisions.",
      eyebrow: "Deals",
      lead: "A short offer should still give you everything you need to decide calmly. This page sets out how a limited-time campaign should behave.",
      audience: "Buyers who want clarity before committing to a time-limited offer",
      intent: "Learn whether a flash sale is running and how to assess short-duration offers",
      source: "general-guidance",
      layout: "workflow",
      blocks: [
        {
          type: "steps",
          heading: "How to handle any limited-time offer",
          steps: [
            { title: "Find the exact dates", body: "A genuine offer states when it starts and ends. If you cannot find them, treat the message with caution." },
            { title: "Read the scope", body: "Check which parts of the platform and which users are covered." },
            { title: "Check the aftermath", body: "Work out the renewal terms and what happens when the offer period closes." },
            { title: "Compare with your plan", body: "Decide whether you need the product regardless of the deadline." },
            { title: "Ask before you decide", body: "A short window is not a reason to skip questions." },
          ],
        },
        {
          type: "callout",
          heading: "No offer is currently published on this page",
          body: "No flash sale is running. Zorfly does not publish prices, discounts or countdowns, and nothing here should be read as an offer.",
        },
        {
          type: "text",
          heading: "Our position on urgency",
          paragraphs: [
            "Short campaigns can be legitimate, but they are sometimes used to push people into choices they have not thought through. Zorfly pages avoid fake countdowns, invented stock limits and pressure language, and any future campaign should follow the same standard.",
            "Assessment programmes take planning. You will need to decide what to test, who will take the assessments and how results will be used. A deadline never changes that work, so build the plan first and let the offer, if any, follow.",
          ],
        },
        {
          type: "checklist",
          heading: "What a flash offer must state",
          items: [
            "Start and end date and time, including time zone",
            "Scope of what is covered",
            "Eligibility and how to claim",
            "Renewal and cancellation terms",
            "Support terms",
          ],
        },
        {
          type: "cards",
          heading: "Preparing so you are never rushed",
          items: [
            { title: "Draft your assessment goals", body: "Know the mistakes you want to measure, whether in documents, images or videos." },
            { title: "Identify the owner", body: "Decide who will manage the workspace and assignments." },
            { title: "Gather questions to discuss", body: "Keep a list ready for the sales team." },
          ],
        },
        {
          type: "text",
          heading: "What to do if you receive a flash offer message",
          paragraphs: [
            "Pause before you click. Look at the sender, the address of any link and whether the message names its terms. If the message claims to be from Zorfly, remember that Zorfly pages live only at zorfly.com and that sign-in is only at app.zorfly.com/log-in.",
            "Then take your time. Write down what you would need the product to do, compare that with what the message offers, and send your questions to the team. A legitimate vendor will answer them. If a response never arrives, or the offer disappears when you ask a simple question about renewal, that tells you something useful about whether to proceed.",
          ],
        },
        {
          type: "text",
          heading: "Why we avoid countdown pressure",
          paragraphs: [
            "Countdown timers and stock warnings are designed to speed decisions. For software that supports hiring and training, speed is rarely helpful. A hasty purchase can leave a team with the wrong scope, unclear renewal terms or no plan for who runs assessments.",
            "If a time-limited offer is ever announced, it should be possible to read it, question it and decide at a normal pace. A fair short offer states a clear end point and nothing more dramatic than that.",
          ],
        },
        {
          "type": "table",
          "heading": "A calm checklist versus a rushed decision",
          "intro": "How the same offer looks when handled two ways.",
          "columns": [
            "Rushed",
            "Considered"
          ],
          "rows": [
            [
              "Clicks the first link",
              "Types zorfly.com into the browser and finds the official page"
            ],
            [
              "Pays to avoid missing out",
              "Asks for terms in writing first"
            ],
            [
              "Assumes scope",
              "Confirms which modules and users are included"
            ],
            [
              "Ignores renewal",
              "Asks what happens after the offer period"
            ],
            [
              "Decides alone",
              "Checks with the person who will manage assessments"
            ]
          ]
        },
        {
          "type": "text",
          "heading": "A worked illustrative example",
          "paragraphs": [
            "This is an illustrative example. Imagine a team lead sees a message about a limited-time offer. Instead of acting at once, the lead lists what the team needs: a few assessments in document fault-finding, results the manager can review and a learning follow-up for any gaps. The lead then contacts the sales team, describes those needs and asks whether any current terms apply.",
            "Whatever the reply, the lead now has a written scope and can decide without a countdown. If the offer ends before the decision is made, the conversation can simply continue on standard terms. Nothing essential has been lost."
          ]
        },
        {
          "type": "text",
          "heading": "Alternatives to waiting for an offer",
          "paragraphs": ["If a short deadline does not suit you, ignore it. You can request a demonstration, discuss your needs with the sales team and receive a proposal on ordinary terms. Assessment programmes are rarely helped by haste, and an unhurried start usually gives better results.", "Use the time to involve the people who will be assessed or who will review the results. Their input often surfaces practical points, such as which documents to use for fault-finding tasks, that improve the programme from the first day."]
        },
      ],
      faqs: [
        { q: "What if a message says the offer ends in hours?", a: "Treat it with caution, verify it through zorfly.com and ask the team for the terms. Genuine offers can withstand a question." },
        { q: "Is a flash sale happening now?", a: "No. This page does not announce any live offer." },
        { q: "How will I know about a real one?", a: "Check zorfly.com or contact the team directly. Do not sign in through links in unexpected messages." },
        { q: "Can I get a quote outside a sale?", a: "You can contact sales to discuss your needs at any time." },
      ],
      related: ["back-to-business", "spring-sale", "secret-deal"],
      cta: { label: "Contact sales", href: "/contact/sales" },
    },
    {
      slug: "lifetime-deal",
      title: "Lifetime Deal",
      h1: "Lifetime Deals: What to Ask Before You Trust the Word Lifetime",
      seoTitle: "Lifetime Deal: Conditions, Risks and Questions",
      description:
        "No lifetime plan is currently offered by Zorfly. Learn what any lifetime offer must define, how to evaluate one and the risks hidden in the word lifetime.",
      eyebrow: "Deals",
      lead: "Zorfly does not currently offer or publish a lifetime plan. This page explains what such an offer would need to define and how to test any you meet elsewhere.",
      audience: "Buyers weighing one-off purchases against subscriptions",
      intent: "Find out whether a lifetime plan exists and how to assess lifetime offers in general",
      source: "general-guidance",
      layout: "guide",
      blocks: [
        {
          type: "callout",
          heading: "No lifetime plan is currently offered",
          body: "No lifetime plan exists in Zorfly's published information and no lifetime price is stated. Anything claiming otherwise should be checked with the team through the official contact route.",
        },
        {
          type: "text",
          heading: "Why the word lifetime needs a definition",
          paragraphs: [
            "Lifetime can mean the life of the customer, the life of the product or the life of the vendor's chosen plan. These are very different promises. Without a written definition, the word tells you almost nothing.",
            "For software that is updated continuously, the sensible question is what exactly remains available, to whom and for how long.",
          ],
        },
        {
          type: "table",
          heading: "Conditions a lifetime offer should define",
          columns: ["Condition", "What to look for"],
          rows: [
            ["Access scope", "Which modules, users and workspaces are included"],
            ["Duration", "What lifetime means in writing, and how it ends"],
            ["Limitations", "Caps on users, assessments or storage, and whether they can change"],
            ["Pricing", "The one-off amount, taxes and any later charges"],
            ["Support terms", "Whether support is included and for how long"],
            ["Future changes", "How new features and changes to existing ones are treated"],
            ["Transfer and cancellation", "Whether access can be moved or refunded"],
          ],
        },
        {
          type: "checklist",
          heading: "How to evaluate a lifetime offer",
          items: [
            "Ask for the full terms in writing before payment",
            "Check whether the term refers to a named plan that could be changed or retired",
            "Consider what your team needs from proctored assessments and reporting over several years",
            "Confirm what happens to your data if the arrangement ends",
            "Compare against the total cost of a conventional subscription over a realistic period",
          ],
        },
        {
          type: "cards",
          heading: "Risks hidden behind the wording",
          items: [
            { title: "Ambiguity", body: "Undefined terms leave room for disagreement later." },
            { title: "Scope creep on the vendor side", body: "A fixed fee against ongoing obligations can strain the arrangement." },
            { title: "Support gaps", body: "Access without support may not suit a programme that depends on assessments running smoothly." },
          ],
        },
        {
          type: "text",
          heading: "A fair way to compare with a subscription",
          paragraphs: [
            "If you are choosing between a one-off arrangement and an ongoing subscription, build a simple comparison over the period you realistically expect to run assessments. Include everything you would need: the number of people assessed, whether you will recruit as well as train, how many administrators you need and what level of support you expect.",
            "Remember that assessment programmes change. A company may begin with a few tests and later add proctoring, certifications, scheduled reports or recruitment drives. An arrangement that looks economical for your first use may be restrictive for your third. Ask how future modules, additional users and new workspaces would be handled, and make sure the answer is part of the written terms.",
          ],
        },
        {
          "type": "steps",
          "heading": "A due-diligence routine for any lifetime offer",
          "intro": "Use this sequence for offers from any supplier, including any that might one day be announced for Zorfly.",
          "steps": [
            {
              "title": "Obtain the definition",
              "body": "Ask what lifetime means in a signed document: whose life, which plan, which version."
            },
            {
              "title": "Map the scope",
              "body": "List the modules you need, for example assessment, proctoring, learning, recruitment and reporting, and confirm each is included."
            },
            {
              "title": "Test the limits",
              "body": "Ask about caps on users, assessments, storage and retakes, and whether they can change."
            },
            {
              "title": "Check the support terms",
              "body": "Confirm how long support lasts and what it covers."
            },
            {
              "title": "Plan the exit",
              "body": "Establish what happens to your data and results if the arrangement ends."
            }
          ]
        },
        {
          "type": "checklist",
          "heading": "Red flags worth pausing on",
          "intro": "Any of these suggests you should ask more questions before agreeing.",
          "items": [
            "Terms that exist only as a headline",
            "No written definition of lifetime",
            "Pressure to pay immediately",
            "Vague support promises",
            "No description of what happens if the supplier changes its plans"
          ]
        },
        {
          "type": "text",
          "heading": "Why subscriptions are common for platforms like this",
          "paragraphs": ["Assessment software is maintained continuously. Hosting, support, security work and new features carry ongoing costs, which is why recurring arrangements are the usual model. A one-off arrangement has to answer how those obligations will be met, and the answer should be in the contract.", "None of this makes a long-term arrangement wrong. It simply means you should ask direct questions and read the answers closely. If a long-term commitment suits your organisation, ask the sales team what could be agreed and request it in writing, with each of the conditions above addressed."]
        },
      ],
      faqs: [
        { q: "Why is the word lifetime risky?", a: "It can mean very different things. Without a written definition it does not tell you how long access lasts or what it includes." },
        { q: "Does Zorfly sell lifetime access?", a: "No lifetime plan is currently offered or published." },
        { q: "Could one appear in future?", a: "That is not stated. Any offer would be announced with full conditions." },
        { q: "How do I ask about long-term arrangements?", a: "Contact sales and describe the term and scope you want to discuss." },
      ],
      related: ["founders-day", "secret-deal", "startup-small-business"],
      cta: { label: "Discuss long-term needs", href: "/contact/sales" },
    },
    {
      slug: "startup-small-business",
      title: "Startups and Small Business",
      h1: "A Practical Start for Startups and Small Teams",
      seoTitle: "Zorfly for Startups and Small Business Teams",
      description:
        "Small teams can begin mistake finding assessment with a compact question bank and a few focused tests. Advice on starting small, with no prices published.",
      eyebrow: "Deals",
      lead: "You do not need a large programme to begin. A small team can start with a handful of assessments and grow once it sees what the results tell it.",
      audience: "Founders, office managers and small-team leads",
      intent: "Learn how a small team can start and how to ask about affordable arrangements",
      source: "general-guidance",
      layout: "workflow",
      blocks: [
        {
          type: "text",
          heading: "Starting small is a valid plan",
          paragraphs: [
            "Small teams often write client emails, proposals and documents with no separate reviewer. Avoidable slips in spelling, grammar, formatting or detail can reach customers unnoticed. A mistake finding assessment makes that risk visible.",
            "Zorfly does not publish packages or prices, so affordability is discussed directly. What follows is advice on how a small team can shape its first use sensibly.",
          ],
        },
        {
          type: "steps",
          heading: "A compact starting plan",
          steps: [
            { title: "Pick one concern", body: "Choose a single type of error that hurts you most, for example inconsistent formatting in documents." },
            { title: "Select a compact question bank", body: "Use a small set of questions from the shared question bank rather than building a large library." },
            { title: "Run a few assessments", body: "Assign two or three short assessments and use mixed formats, such as multiple-choice and a document fault-finding task." },
            { title: "Review results together", body: "Look for shared gaps rather than ranking individuals." },
            { title: "Follow up with learning", body: "Use the learning material library for the gaps found." },
          ],
        },
        {
          type: "callout",
          heading: "No offer is currently published on this page",
          body: "No startup or small business package, price or discount is listed. Ask the sales team about arrangements that suit your size.",
        },
        {
          type: "checklist",
          heading: "What to prepare for the conversation",
          items: [
            "Approximate number of people who would take assessments",
            "The kinds of documents or material your team works with",
            "Whether you also plan to hire using assessments",
            "Who will manage the workspace",
            "Your preferred contract length",
          ],
        },
        {
          type: "cards",
          heading: "Why the foundations suit small teams",
          items: [
            { title: "Isolated workspace", body: "Your company data sits in its own workspace." },
            { title: "Automated scoring", body: "Results are scored automatically, so no one needs to mark papers by hand." },
            { title: "Hiring extension", body: "The same proctored assessments can extend to recruitment through public application links." },
          ],
        },
        {
          type: "text",
          heading: "Growing from the first assessments",
          paragraphs: [
            "After the first round, look at what the results show. If most of the team struggles with one kind of error, a short piece of learning material may fix it. If the gap is individual, a practice mode and a retake may be enough. Either way, you now have evidence to guide the next step.",
            "As the team grows, you can add roles and permissions so the right people manage assessments and view results, and you can use scheduled assessments to repeat the exercise at sensible intervals. Because every company has an isolated workspace, your set-up stays separate from anyone else's, which is a comfortable position for a small organisation handling client material.",
          ],
        },
        {
          type: "text",
          heading: "Mistakes small teams commonly make when starting",
          paragraphs: [
            "Some teams build too many assessments at once and then struggle to review the results. Others skip the follow-up, so findings never become learning. A third group uses assessments only for hiring and misses the chance to improve the existing team.",
            "Keep the first cycle modest, decide in advance who will review results and what action will follow, and write down the lessons for the next cycle. A small, repeated process is more valuable than a large one that is never finished.",
          ],
        },
        {
          "type": "table",
          "heading": "A compact first assessment set",
          "intro": "This is an illustrative example of how a small team might shape a first set. It does not describe a package or fix any numbers.",
          "columns": [
            "Element",
            "Purpose"
          ],
          "rows": [
            [
              "Short multiple-choice assessment",
              "Tests grammar and spelling awareness quickly"
            ],
            [
              "Document fault-finding task",
              "Mirrors errors found in real proposals and reports"
            ],
            [
              "Image or video task",
              "Builds attention to visual detail where relevant"
            ],
            [
              "Retake or practice option",
              "Lets people improve after seeing results"
            ]
          ]
        },
        {
          "type": "checklist",
          "heading": "Signs it is time to expand",
          "intro": "A first cycle has done its job when you can say yes to most of these.",
          "items": [
            "Results were easy to read and discuss",
            "People understood the purpose",
            "A learning follow-up was assigned",
            "You know who owns the programme",
            "You can name the next team or use case"
          ]
        },
        {
          "type": "text",
          "heading": "Using assessments in your first hires",
          "paragraphs": [
            "Small teams often hire without a formal check on attention to detail. The same assessments can be extended to recruitment through public application links or invite-only access, with ranked results to help compare candidates. Keep it proportionate: one focused assessment is often enough to add a useful data point alongside interviews and references."
          ]
        },
        {
          "type": "text",
          "heading": "Choosing who owns the programme",
          "paragraphs": ["In a small team the owner is often a founder or an office manager with many other duties. Keep the role light: a single person sets the assessments, a single person reviews the results and the team discusses findings together.", "As the organisation grows, delegate through roles and permissions, so new managers see only their own teams. Because the structure is built on an org chart, adding people later does not mean starting again."]
        },
      ],
      faqs: [
        { q: "Do we need a large question bank?", a: "No. Start compact and add questions as you learn what your team needs." },
        { q: "Is there a startup price?", a: "No pricing is published. Contact sales to discuss what suits your team." },
        { q: "How many questions should we start with?", a: "There is no fixed number. Begin with a small set that matches one concern and expand as needed." },
        { q: "Can we use it for hiring?", a: "Yes, recruitment drives and candidate portals are part of the platform." },
      ],
      related: ["back-to-business", "spring-sale", "lifetime-deal"],
      cta: { label: "Request a demo", href: "/company/request-demo" },
    },
    {
      slug: "world-productivity-day",
      title: "World Productivity Day",
      h1: "World Productivity Day: Fewer Avoidable Workplace Mistakes",
      seoTitle: "World Productivity Day and Avoidable Workplace Errors",
      description:
        "A productivity-themed campaign should focus on practical steps. See how finding and fixing avoidable mistakes supports better workflow, without inflated claims.",
      eyebrow: "Deals",
      lead: "Productivity is often discussed in terms of tools. A quieter factor is the rework caused by small errors that could have been caught.",
      audience: "Operations, quality and team managers",
      intent: "Understand how a productivity campaign connects to mistake finding and whether any offer exists",
      source: "general-guidance",
      layout: "usecase",
      blocks: [
        {
          type: "text",
          heading: "Productivity through fewer slips",
          paragraphs: [
            "When a document goes out with a spelling error or broken formatting, someone usually has to correct it, resend it or explain it. That is time spent on work that should not have been needed. Zorfly makes no claim about how much time can be saved; the point is simply that avoidable errors cost effort.",
            "A productivity campaign would therefore focus on practice, not promises: helping teams spot where such errors arise and train for them.",
          ],
        },
        {
          type: "cards",
          heading: "Where avoidable mistakes tend to arise",
          items: [
            { title: "Written communication", body: "Grammar and spelling in emails and client messages." },
            { title: "Documents", body: "Formatting inconsistencies and missed details in reports or contracts." },
            { title: "Visual material", body: "Faults in images or videos that go unnoticed until late." },
          ],
        },
        {
          type: "steps",
          heading: "A workflow-minded approach",
          steps: [
            { title: "Identify repeating errors", body: "Look at corrections your team makes most often." },
            { title: "Assess", body: "Use mistake finding assessments to measure attention to detail across the relevant group." },
            { title: "Target learning", body: "Capability gaps help route targeted learning materials to the right employees." },
            { title: "Reassess", body: "Retakes and scheduled assessments show whether habits have changed." },
          ],
        },
        {
          type: "callout",
          heading: "No offer is currently published on this page",
          body: "No productivity-day promotion is live, and this page does not state the date of the day. Any commercial terms would be announced separately.",
        },
        {
          type: "checklist",
          heading: "Questions to ask of any productivity offer",
          items: [
            "Does it say what is included and for how long",
            "Are claims backed by something you can verify",
            "Is the renewal position stated plainly",
            "Does it fit a process you already follow",
          ],
        },
        {
          type: "text",
          heading: "Measuring progress without inflated claims",
          paragraphs: [
            "Be wary of any campaign that promises a precise productivity improvement. Improvements depend on the team, the work and how the findings are used. A more honest measure is internal: compare the results of an assessment before and after targeted learning, and track whether the corrections your team makes to its own documents become less frequent.",
            "Reporting dashboards, data exports and scheduled report emails can support that review, and individual progress tracking in learning helps managers see who has completed the material assigned. Keep the measurement modest, share it with the team and let it shape the next cycle of training. That is a sound way to mark a productivity theme without relying on slogans.",
          ],
        },
        {
          type: "text",
          heading: "Planning a team activity around the theme",
          paragraphs: [
            "A productivity-themed day can be used for a short team session. Share a handful of mistake finding questions, ask people to complete them, and talk about the errors they noticed or missed. The discussion often reveals habits, such as skipping a final read-through, that no test could show.",
            "Afterwards, agree one small practice change, such as a second look at formatting before sending. Revisit it at the next review. This keeps the theme practical and avoids turning it into a one-day gesture.",
          ],
        },
        {
          "type": "table",
          "heading": "From avoidable error to practical action",
          "intro": "This table links common sources of rework to the planning steps that address them.",
          "columns": [
            "Source of rework",
            "Planning step"
          ],
          "rows": [
            [
              "Inconsistent document formatting",
              "Include formatting questions and a document fault-finding task"
            ],
            [
              "Spelling slips in outgoing messages",
              "Run a short assessment and assign targeted learning"
            ],
            [
              "Missed details in visual material",
              "Use image or video fault-finding"
            ],
            [
              "Errors recurring after training",
              "Schedule reassessment and track individual progress"
            ]
          ]
        },
        {
          "type": "checklist",
          "heading": "A simple team routine for the day",
          "intro": "Five steps that need no special preparation.",
          "items": [
            "Ask each person to note one correction they made last week",
            "Group the notes by type",
            "Choose one type to address",
            "Assign or create a short assessment on it",
            "Agree when to review the result"
          ]
        },
        {
          "type": "text",
          "heading": "Keeping the theme honest",
          "paragraphs": [
            "Productivity messages attract exaggeration. Zorfly makes no claim about hours saved or output gained, and this page states no date for the day. The offer, if there is one, will be described in its own terms and nothing more. What this page can responsibly say is that fewer avoidable mistakes mean less time spent undoing them, and that mistake finding assessment is a structured way to find where they arise."
          ]
        },
        {
          "type": "text",
          "heading": "Where workflow tools fit",
          "paragraphs": ["Workflow and automation tools reduce manual steps, but they cannot catch a spelling slip or an inconsistent format that a person introduced. Mistake finding assessment addresses the human side of the same problem: it trains attention to detail where tools do not reach.", "The two approaches complement each other. Fix what can be automated, and train for what cannot. When you review your processes on this theme, consider both lists and decide where assessment can help."]
        },
      ],
      faqs: [
        { q: "Can I measure improvement?", a: "Compare results before and after learning, and review reports over time. Keep the measurement internal and modest." },
        { q: "Does this page give a date for the day?", a: "No. It does not state one." },
        { q: "Does Zorfly claim a productivity gain?", a: "No. The platform helps find and address capability gaps; it does not publish productivity percentages." },
        { q: "Is there an offer for this day?", a: "None is published at present." },
      ],
      related: ["back-to-business", "startup-small-business", "halloween"],
      cta: { label: "See the platform in a demo", href: "/company/request-demo" },
    },
    {
      slug: "halloween",
      title: "Halloween",
      h1: "Halloween: A Spot-the-Mistake Theme for Serious Skills",
      seoTitle: "Halloween Spot the Mistake: Fault-Finding Campaign",
      description:
        "A tasteful Halloween campaign built around spotting mistakes in documents, images and videos. See the theme, the formats involved and what an offer would state.",
      eyebrow: "Deals",
      lead: "Hidden faults are a natural fit for a spooky season. This page shows how a restrained Halloween theme could introduce fault-finding assessment.",
      audience: "Learning teams, trainers and curious first-time visitors",
      intent: "See how Halloween could theme a campaign and whether any offer exists",
      source: "general-guidance",
      layout: "feature",
      blocks: [
        {
          type: "cards",
          heading: "Spot the mistake, seasonally",
          intro: "Fault-finding in documents, images or videos are verified formats on the platform. A seasonal theme can frame them lightly.",
          items: [
            { title: "Documents", body: "A short exercise hunting for spelling, grammar or formatting errors planted in a document." },
            { title: "Images", body: "Identify the faults hiding in an image." },
            { title: "Videos", body: "Notice the detail that does not belong in a clip." },
          ],
        },
        {
          type: "text",
          heading: "Keeping the tone professional",
          paragraphs: [
            "A themed campaign should not undermine the seriousness of the subject. Attention to detail matters in real work, and a playful frame is only a way in. The content stays practical, with no scare tactics and no fear-based selling.",
            "A team activity can use the theme for a light introduction, while the underlying assessment follows the same scoring, proctoring and reporting the platform offers all year.",
          ],
        },
        {
          type: "steps",
          heading: "Running a themed team exercise",
          steps: [
            { title: "Choose a format", body: "Select a document, image or video task from the question bank or your own material." },
            { title: "Set it as an assessment", body: "Assign it through the test builder and assignments tools." },
            { title: "Review the results", body: "Use results to start a discussion about common misses." },
          ],
        },
        {
          type: "callout",
          heading: "No offer is currently published on this page",
          body: "No Halloween promotion, discount or bundle is live. The theme described here is an idea, and any offer would be announced with dates and conditions.",
        },
        {
          type: "checklist",
          heading: "What a seasonal offer should say",
          items: [
            "The exact period it covers",
            "Which features and users it applies to",
            "How it renews or ends",
            "Where to ask questions",
          ],
        },
        {
          type: "text",
          heading: "Why fault-finding suits a playful frame",
          paragraphs: [
            "Spotting what is wrong is a skill that most people enjoy exercising when the stakes are low. A themed exercise lets staff practise noticing small errors in a relaxed setting, which can make the later, more serious assessments feel less daunting.",
            "Keep the content appropriate for a workplace audience. Avoid anything frightening, graphic or exclusionary, and make sure the exercise is optional where it is used purely for fun. When it is used as a formal assessment, apply the same fairness you would at any other time: clear instructions, a stated purpose and a sensible route to review results and retake where the programme allows.",
          ],
        },
        {
          type: "text",
          heading: "Turning the theme into a lasting habit",
          paragraphs: [
            "The seasonal frame is temporary, but the habit of checking work carefully is not. After a themed exercise, consider scheduling regular short assessments so attention to detail stays in view, and use automated reminders to keep participation steady.",
            "Results can then feed targeted learning materials for the people who need them. In that way a light seasonal idea can become a dependable part of a training calendar.",
          ],
        },
        {
          type: "table",
          heading: "Matching the theme to a format",
          columns: ["Format", "A suitable seasonal framing"],
          rows: [
            ["Document fault-finding", "Find the errors that crept into an otherwise ordinary report"],
            ["Image fault-finding", "Identify what is wrong in a picture that looks fine at first glance"],
            ["Video fault-finding", "Watch a short clip and note the detail that does not belong"],
            ["Multiple-choice", "Choose the correct version of a sentence from several near-identical options"],
          ],
        },
        {
          "type": "steps",
          "heading": "Building a short themed assessment",
          "intro": "A restrained approach that keeps the work professional.",
          "steps": [
            {
              "title": "Define the purpose",
              "body": "Decide whether the exercise is a light introduction or a formal assessment."
            },
            {
              "title": "Choose the material",
              "body": "Use a document, image or video with deliberate faults relevant to your work."
            },
            {
              "title": "Write clear instructions",
              "body": "Tell participants what to find and how it will be scored."
            },
            {
              "title": "Assign and schedule",
              "body": "Use assignments and scheduled assessments with automated reminders."
            },
            {
              "title": "Debrief",
              "body": "Discuss what was missed and why, then link to learning materials."
            }
          ]
        },
        {
          "type": "checklist",
          "heading": "Keeping it appropriate for work",
          "intro": "Points to check before you publish a themed exercise.",
          "items": [
            "No frightening or graphic imagery",
            "Participation is optional where the exercise is purely for fun",
            "Instructions are accessible to everyone",
            "The scoring is explained",
            "Formal results follow your usual fairness practices"
          ]
        },
        {
          "type": "text",
          "heading": "What this campaign is not",
          "paragraphs": [
            "It is not a promise of a discount, a bundle or a limited-time deal. It is an idea for presenting fault-finding in a seasonal way, with a clear note that any commercial terms would be announced separately and contain their own dates and conditions."
          ]
        },
        {
          "type": "text",
          "heading": "Sharing the exercise afterwards",
          "paragraphs": ["Once the themed exercise is finished, share the answers in a short debrief. Explain why each fault matters in real work, for example how a missed date format could confuse a client. This turns a light activity into a learning moment.", "Consider recording which types of fault were most often missed and use that to decide whether a longer assessment or a learning path would be worthwhile. Treat the seasonal exercise as a pilot for a more regular programme."]
        },
      ],
      faqs: [
        { q: "Can we use proctoring for a themed exercise?", a: "Webcam proctoring is a platform feature, though a light-hearted exercise rarely needs it. Use it when the assessment is formal." },
        { q: "Is the theme only for training?", a: "It can also be a light way to introduce the format to a team." },
        { q: "Are there Halloween discounts?", a: "No offer is published on this page." },
        { q: "Can I use the theme in my own training?", a: "Yes. A company can design assessments in verified formats with whatever framing suits its audience." },
      ],
      related: ["world-productivity-day", "flash-sale", "anniversary"],
      cta: { label: "Explore mistake finding", href: "/mistake-finding" },
    },
    {
      slug: "secret-deal",
      title: "Secret Deal",
      h1: "Secret and Invitation-Only Offers: How to Tell What Is Genuine",
      seoTitle: "Secret Deals: Invite-Only Offers and Phishing Checks",
      description:
        "How invitation-based or referral offers could work, how to confirm that an exclusive message is genuine, and where Zorfly pages and sign-in actually live.",
      eyebrow: "Deals",
      lead: "Exclusive messages are a common phishing lure. This page explains how invite-only access could work and how to check a message before you act on it.",
      audience: "Anyone who receives an exclusive offer message",
      intent: "Learn how invitation-based offers work and how to verify an exclusive message",
      source: "general-guidance",
      layout: "guide",
      blocks: [
        {
          type: "callout",
          heading: "No offer is currently published on this page",
          body: "There is no secret deal, promo code or referral reward published. If a message quotes a code attributed to Zorfly, treat it with suspicion and contact the team first.",
        },
        {
          type: "text",
          heading: "How invite-only access could work in general",
          paragraphs: [
            "An exclusive offer is usually limited by invitation, by referral or by targeting a specific group. Invitation-based access is a familiar concept on the platform itself: recruitment drives can be invite-only for candidates. A commercial offer could follow a similar principle, reaching only people who were asked.",
            "No referral programme or reward is described here, and none should be assumed.",
          ],
        },
        {
          type: "steps",
          heading: "Verifying an exclusive message",
          steps: [
            { title: "Check the address of the page", body: "Zorfly pages live only at zorfly.com. Treat lookalike domains as unsafe." },
            { title: "Check where sign-in happens", body: "The sign-in page is app.zorfly.com/log-in. Never enter credentials from an emailed link; type the address yourself." },
            { title: "Look for specifics", body: "A real offer names its scope, dates and conditions. Vague excitement with no terms is a warning sign." },
            { title: "Notice pressure", body: "Demands for quick payment or secrecy are not how a trustworthy campaign behaves." },
            { title: "Confirm independently", body: "Contact the team through the official page and ask whether the message is genuine." },
          ],
        },
        {
          type: "table",
          heading: "Genuine versus suspicious signs",
          columns: ["Genuine", "Suspicious"],
          rows: [
            ["Terms stated in full", "Only a headline and a button"],
            ["Links to zorfly.com", "Shortened or unfamiliar links"],
            ["Time to ask questions", "Immediate action demanded"],
            ["Official contact route", "Request to reply to a private address"],
          ],
        },
        {
          type: "checklist",
          heading: "How to ask about eligibility",
          items: [
            "Use the sales contact page, not a reply to the message",
            "Describe who you are and what you hope to use the platform for",
            "Ask for the offer terms in writing",
            "Keep a copy of the reply",
          ],
        },
        {
          type: "text",
          heading: "If you think you have received a phishing message",
          paragraphs: [
            "Do not click links, open attachments or enter any details. Report the message to the team through the official contact page on zorfly.com so it can be looked at, and delete it. If you have already entered sign-in details somewhere you are unsure about, go to app.zorfly.com/log-in by typing the address yourself and change your password.",
            "Share the warning with colleagues, especially anyone who manages assessments or has administrator access. Role- and permission-based access means administrators carry more responsibility, so their accounts are the more attractive target. A short reminder about where Zorfly pages and sign-in actually live is a simple and effective protection.",
          ],
        },
        {
          type: "text",
          heading: "Why genuine exclusivity is rare and specific",
          paragraphs: [
            "A real invitation tends to name the person or organisation it is for and to explain why. It does not rely on secrecy to hold your attention. If an offer is described as secret but says nothing about its terms, the secrecy is doing the work that detail should do.",
            "Ask yourself whether the message would still make sense if it were public. If the answer is yes, there is little need for it to be hidden; if the answer is no, be cautious.",
          ],
        },
        {
          "type": "steps",
          "heading": "What to do the moment an exclusive message arrives",
          "intro": "A short routine you can follow every time.",
          "steps": [
            {
              "title": "Stop",
              "body": "Do not click, reply or forward yet."
            },
            {
              "title": "Inspect",
              "body": "Look at the sender and hover over any link to see where it leads."
            },
            {
              "title": "Compare",
              "body": "Check whether the claims match what zorfly.com says."
            },
            {
              "title": "Verify",
              "body": "Contact the team through the official page."
            },
            {
              "title": "Record",
              "body": "Keep the message and the reply in case you need them later."
            }
          ]
        },
        {
          "type": "cards",
          "heading": "Who should be told",
          "intro": "Sharing a suspicious message protects others.",
          "items": [
            {
              "title": "Your administrator",
              "body": "Administrators hold wider permissions and are likely targets."
            },
            {
              "title": "Your IT contact",
              "body": "They can filter similar messages."
            },
            {
              "title": "Colleagues",
              "body": "A short warning helps them avoid the same message."
            }
          ]
        },
        {
          "type": "text",
          "heading": "Invitation-only does not mean unverified",
          "paragraphs": [
            "If you are invited to something, you are entitled to verify it. A legitimate sender expects questions and has no reason to discourage them. Ask for the terms in writing and use only the official contact route to confirm."
          ]
        },
        {
          "type": "text",
          "heading": "How to ask for an invitation honestly",
          "paragraphs": ["If you are curious about whether exclusive terms exist, ask plainly. Contact the sales team, say who you are and what you want to use the platform for, and ask whether any invitation-based terms are available to you.", "Do not pay for a code from a third party or accept one from an unknown source. Zorfly publishes none, so any code on the internet purporting to be official should be treated as unverified until the team confirms it."]
        },
      ],
      faqs: [
        { q: "Can I forward an exclusive offer?", a: "Be careful. Genuine invitations may be intended for one recipient, so confirm with the team before sharing." },
        { q: "Is there a secret promo code?", a: "No. Zorfly does not publish codes or hidden discounts." },
        { q: "How can I confirm a message is real?", a: "Contact the team through zorfly.com and do not use links in the message." },
        { q: "Is there a referral reward?", a: "None is described or published." },
      ],
      related: ["anniversary", "flash-sale", "lifetime-deal"],
      cta: { label: "Contact sales to confirm", href: "/contact/sales" },
    },
  ],
};
