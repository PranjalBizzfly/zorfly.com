import type { CategoryKey, PageContent } from "@/content/types";

export const pages: Partial<Record<CategoryKey, PageContent[]>> = {
  testimonials: [
    {
      slug: "overview",
      title: "Testimonials",
      h1: "Customer testimonials and how we handle them",
      seoTitle: "Customer Testimonials and Reviews | Zorfly",
      description:
        "Where authorised Zorfly customer testimonials and feedback will appear, how we treat them, and how to judge any testimonial you read before you buy software.",
      eyebrow: "Testimonials",
      lead:
        "This section is reserved for testimonials that customers have explicitly approved. Until they are published here, we would rather show nothing than show something we cannot stand behind.",
      audience: "Buyers and evaluators comparing assessment software",
      intent: "Find genuine customer feedback and learn how to weigh testimonials",
      source: "general-guidance",
      layout: "guide",
      blocks: [
        {
          type: "text",
          heading: "Our approach to customer voices",
          paragraphs: [
            "A testimonial is only worth reading if the person who gave it agreed to be quoted, the words are theirs and the context is clear. For that reason Zorfly will publish testimonials on this page only when a customer has approved the exact wording, the name or role attribution they are comfortable with, and the use of any company name.",
            "No testimonials are listed here at the moment. We do not paraphrase private feedback into quotations, and we do not use composite or anonymous praise dressed up as a customer. When approved testimonials are available, they will be published here with the context in which they were given.",
            "Zorfly is a multi-tenant platform built as mistake finding assessment software, so the feedback we expect to feature will relate to assessing, training and recruiting, and to the reporting that follows."
          ]
        },
        {
          type: "checklist",
          heading: "How to judge any testimonial, ours included",
          intro: "Use these questions on every vendor page you read.",
          items: [
            "Is the speaker named, with a role you can understand, or is the praise anonymous?",
            "Does the quote describe a specific task or outcome, or only general enthusiasm?",
            "Is it clear how long the person used the product and in what setting?",
            "Are any numbers sourced and explained, or simply asserted?",
            "Does the vendor also show limitations or trade-offs, not only praise?",
            "Can you ask to speak with the customer, or run your own pilot?"
          ]
        },
        {
          type: "cards",
          heading: "What approved feedback will cover",
          items: [
            { title: "Running assessments", body: "How teams found building tests from the question bank, assigning them and reading results." },
            { title: "Proctoring experience", body: "How candidates and administrators found webcam proctored sessions in practice." },
            { title: "Learning follow-up", body: "How capability gaps were turned into targeted learning for the right people." },
            { title: "Recruitment use", body: "How public application links and ranked results fitted into a hiring process." }
          ]
        },
        {
          type: "callout",
          heading: "Content required from Zorfly",
          body: "Zorfly must supply customer testimonials together with written permission from each speaker before any are added to this page. Do not add placeholder quotes, invented names or unattributed praise."
        },
        {
          type: "table",
          heading: "Testimonial, review or case study",
          columns: ["Format", "What it tells you", "What to check"],
          rows: [
            ["Testimonial", "A short, approved opinion from one person", "Attribution and permission"],
            ["Review", "An independent opinion, often on a third-party site", "Whether it is verified and recent"],
            ["Documented project outcome", "A longer account of a deployment", "Scope, method and who wrote it"]
          ]
        },
        {"type":"steps","heading":"If a customer wants to give feedback","intro":"Giving feedback should be easy and low-risk for the person doing it.","steps":[{"title":"Tell us what you would like to say","body":"Write to us in your own words. A rough note is fine; we do not need polished copy."},{"title":"Say how it may be used","body":"State whether it is for internal learning only, or whether you are happy for it to be considered for publication."},{"title":"Review any proposed wording","body":"If we suggest a quotation, you see the exact text and can change or refuse it."},{"title":"Withdraw at any time","body":"A customer can ask for approved feedback to be removed, and we will act on the request."}]},
        {"type":"text","heading":"Why we do not show star ratings or counts","paragraphs":["A star rating without a source is a number that invites trust it has not earned. Because we cannot yet point to verified reviews, we do not display scores, review counts or badges. Showing them would imply a body of evidence that does not exist.","Independent reviews on third-party sites are a different matter. When we know of reviews that are genuine and current, we may point to them, but we will not copy selected lines out of them, since extracts can change the meaning of the whole."]},
        {"type":"cards","heading":"What good feedback sounds like","intro":"When you give or read feedback, these qualities make it useful.","items":[{"title":"Specific","body":"It names a task, such as building an assessment or reading results, instead of saying the product is good."},{"title":"Balanced","body":"It mentions what was hard as well as what worked."},{"title":"Dated","body":"It says roughly when and for how long the product was used."},{"title":"Attributable","body":"It comes from someone who can be identified by role or name."}]},
        {"type":"text","heading":"Using testimonials in your own buying process","paragraphs":["Treat testimonials as a prompt for questions, not as proof. If a quotation says the reporting was clear, ask to see the reporting. If it praises proctoring, ask how sessions are explained to test takers and how issues are reviewed. A vendor who welcomes these questions is showing confidence in the product, while one who deflects them is telling you something too.","A pilot with a small group of your own staff remains the most reliable test of any assessment software, because it uses your material, your people and your standards."]}
      ],
      faqs: [
        {"q":"What if I only have criticism to share?","a":"Please send it. Critical feedback helps us improve, and it is not published unless you agree."},
        { q: "Why are there no testimonials listed yet?", a: "We publish only feedback that customers have approved in writing. Nothing is listed here until that approval exists." },
        { q: "Can I share feedback about Zorfly?", a: "Yes. Contact us and tell us whether you are happy for your comments to be considered for publication. Sharing feedback does not commit you to being quoted." },
        { q: "Can I speak to a customer before deciding?", a: "Ask when you contact us. Whether a conversation is possible depends on the customer, so we cannot promise it in advance." }
      ],
      cta: { label: "Share your feedback", href: "/company/contact" }
    }
  ],

  "success-stories": [
    {
      slug: "overview",
      title: "Success stories",
      h1: "Success stories: what they will contain and how to read them",
      seoTitle: "Customer Success Stories Standards",
      description:
        "How Zorfly will document customer implementations and project outcomes, the standards each story must meet, and how to evaluate any success story you read.",
      eyebrow: "Success stories",
      lead:
        "Documented implementations will be published here once customers approve them. Until then, this page explains the standard each story has to meet.",
      audience: "Prospective customers planning an assessment, training or recruitment rollout",
      intent: "Understand what a credible implementation story contains",
      source: "general-guidance",
      layout: "workflow",
      blocks: [
        {
          type: "text",
          heading: "Why this page is currently a framework",
          paragraphs: [
            "A success story is a claim about what happened inside another organisation. We can only make that claim with the customer's agreement and with facts they have confirmed. No customer stories have been approved for publication yet, so none appear here.",
            "Rather than leave the page empty, we set out the structure every story will follow, so you know what to expect and can hold us to it."
          ]
        },
        {
          type: "steps",
          heading: "How a story will be produced",
          steps: [
            { title: "The customer agrees", body: "A customer chooses to take part and confirms whether the company may be named." },
            { title: "Facts are gathered", body: "We record the problem, the approach and the features used, such as assessments, proctoring, learning paths or recruitment drives." },
            { title: "The customer reviews the draft", body: "Every statement, and any figure, is checked by the customer before publication." },
            { title: "The story is published with context", body: "The page states what was done and over what period, and says where results are not measurable." }
          ]
        },
        {
          type: "cards",
          heading: "Sections each story will include",
          items: [
            { title: "The starting point", body: "What the organisation was trying to improve, for example consistency in proofreading or document checking." },
            { title: "The set-up", body: "How workspaces, org charts and assessments from the question bank were arranged." },
            { title: "What changed", body: "Observations from reporting and results, described honestly and with sources." },
            { title: "Lessons learned", body: "What the customer would do differently next time." }
          ]
        },
        {
          type: "callout",
          heading: "Content required from Zorfly",
          body: "Zorfly must supply approved implementation accounts, including customer sign-off and any verified figures. Until then this page must not name customers or state outcomes."
        },
        {
          type: "text",
          heading: "Why documented outcomes are hard to get right",
          paragraphs: ["Measuring the effect of an assessment programme is genuinely difficult. People improve for many reasons at once: they receive training, managers change how they review work, and simply knowing that a test exists changes behaviour. A fair account therefore describes what was done and what was observed, and avoids claiming that a tool alone produced a change.","When Zorfly publishes stories, we will prefer modest, well-sourced observations to impressive but unverifiable claims. A story that says the team now has a shared view of which errors matter, and a way to see where help is needed, is more truthful and often more useful than one promising dramatic gains. If a customer cannot confirm a figure, it will not appear. If an outcome is a judgement rather than a measurement, the text will say so plainly, and readers will be able to ask us how a statement was reached."]
        },
        {
          type: "checklist",
          heading: "Red flags when reading any success story",
          items: [
            "Percentages without a baseline or a time period.",
            "No mention of effort, cost or difficulty.",
            "A customer who cannot be identified or contacted.",
            "Results attributed to software alone, with no mention of training or process changes.",
            "A story that reads exactly like a brochure."
          ]
        },
        {"type":"table","heading":"What a documented project could show, by area","intro":"The areas below are the ones a customer account would draw on. Which apply varies by organisation.","columns":["Area","Possible content of a story","Evidence expected"],"rows":[["Assessments","How tests were built from the question bank and assigned","Customer confirmation of the set-up"],["Proctoring","How webcam proctoring was explained to test takers","Description of the process, not guesses about behaviour"],["Learning","How capability gaps led to learning materials","Examples of material chosen"],["Recruitment","How a drive used public links or invite-only access","Customer description of the drive"],["Reporting","Which reports were reviewed and how often","Customer confirmation"]]},
        {"type":"text","heading":"Illustrative example of the format","paragraphs":["Illustrative example, not a real customer: an organisation wants staff who check documents to apply a consistent standard. The story would explain how they defined the errors that matter, built an assessment around them, ran it with a pilot group and used the results to point people towards suitable learning materials. It would then describe what the team learned about its own process, in words rather than figures.","A real story would add the detail that makes it credible: the customer's own description of what was hard, what they changed along the way and what they would advise others to do."]},
        {"type":"checklist","heading":"Facts a reader should be able to find in any story","intro":"Look for these before trusting a customer account.","items":["The type of organisation, even if unnamed.","What problem the customer started with.","Which parts of the platform were used.","How long the work took.","Who approved the text."]},
        {"type":"text","heading":"How this section will grow","paragraphs":["We will add stories one at a time, as each is agreed, and mark each with the date it was approved. Older stories will be reviewed, and where the customer's circumstances have changed we will say so or remove the story at the customer's request.","We will not publish quotations attributed to unnamed customers to suggest breadth. A short list of honest accounts is better than a long list of vague ones."]}
      ],
      faqs: [
        {"q":"Will stories include numbers?","a":"Only numbers the customer has confirmed, with a baseline and period. Otherwise we will describe outcomes in words."},
        {"q":"How do I know a story is not invented?","a":"Each story will say who approved it and what the customer reviewed. If that is missing, treat it with caution."},
        { q: "Will you publish customer names?", a: "Only where the customer has agreed. Some stories may be anonymised, and they will say so clearly." },
        { q: "Can my organisation be featured?", a: "Contact us to discuss it. Taking part is optional and subject to your review of the final text." }
      ],
      related: undefined,
      cta: { label: "Talk to the team", href: "/company/contact" }
    }
  ],

  blog: [
    {
      slug: "overview",
      title: "Blog",
      h1: "The Zorfly blog: articles on assessment and attention to detail",
      seoTitle: "Zorfly Blog: Assessment and Training Articles",
      description:
        "What the Zorfly blog will cover: tutorials, product updates and industry commentary on mistake finding assessments, training and recruitment, and how we write.",
      eyebrow: "Blog",
      lead:
        "The blog will carry articles, tutorials and product updates for people who assess, train and hire. Posts are published here when they are ready.",
      audience: "Learning managers, recruiters, quality owners and administrators",
      intent: "Find articles and updates on assessment, training and recruitment",
      source: "general-guidance",
      layout: "reference",
      blocks: [
        {
          type: "cards",
          heading: "Types of post",
          intro: "Each post will fall into one of these groups.",
          items: [
            { title: "Tutorials", body: "Step-by-step help with tasks such as building a test, assigning it and reading the results." },
            { title: "Product updates", body: "Plain descriptions of what has changed in Zorfly and who is affected." },
            { title: "Industry commentary", body: "Short opinions on assessment practice, with sources where facts are cited." },
            { title: "Practice notes", body: "Practical advice on writing fair questions and running proctored sessions responsibly." }
          ]
        },
        {
          type: "text",
          heading: "Editorial standards",
          paragraphs: [
            "Every post is written to answer a question a reader might actually search for. We state what is known, label advice as advice, and avoid describing features that do not exist. Product statements are limited to what Zorfly verifiably does.",
            "We do not publish invented statistics, anonymous customer quotes or made-up case studies. Where an article uses an example, it is labelled as an illustrative example and carries no numeric results.",
            "No posts are listed at the moment. The index will populate as articles are published, and we will not backfill it with filler."
          ]
        },
        {
          type: "table",
          heading: "Topic areas we expect to write about",
          columns: ["Topic", "Typical question answered"],
          rows: [
            ["Mistake finding", "What do spelling, grammar, formatting and attention-to-detail tests reveal?"],
            ["Question design", "How should a fault-finding item in an image, document or video be written?"],
            ["Proctoring", "How do we explain webcam proctoring to test takers?"],
            ["Learning", "How should capability gaps lead to learning materials?"],
            ["Recruitment", "How can a public application link fit a hiring process?"],
            ["Reporting", "Which results should be reviewed, and how often?"]
          ]
        },
        {
          type: "text",
          heading: "Writing for a specific reader",
          paragraphs: ["Each post names the person it is written for, whether that is an administrator setting up a workspace, a recruiter planning a drive or a learning manager reviewing capability gaps. This keeps articles focused and lets you decide in a few seconds whether to read on.","We also keep posts short enough to be used. A tutorial should be followable while you work, an opinion should make its point and stop, and a product update should say what changed before it says why it matters. Corrections will be marked on the post rather than silently made, so a reader who acted on earlier advice can see what changed. If a post contains something that does not match what you see in your own workspace, tell us and we will review it."]
        },
        {
          type: "checklist",
          heading: "How to get the most from the blog",
          items: [
            "Pick the topic nearest to your current task rather than reading in date order.",
            "Check whether a post is a tutorial or an opinion before acting on it.",
            "Compare advice with your own policies, since every organisation differs.",
            "Send us a topic request if your question is not covered."
          ]
        },
        {
          type: "callout",
          heading: "Content required from Zorfly",
          body: "Zorfly must supply the published posts, authors and dates. This page deliberately lists no article titles because none have been confirmed."
        },
        {"type":"steps","heading":"How a post goes from idea to publication","intro":"Posts follow the same path so readers know what to expect.","steps":[{"title":"Choose a real reader question","body":"Topics come from questions people ask about assessing, training and recruiting."},{"title":"Draft from verified facts","body":"Product statements are checked against what Zorfly is known to offer."},{"title":"Edit for clarity","body":"Plain language, short paragraphs and no unexplained jargon."},{"title":"Review and publish","body":"A second reader checks facts and tone before release."},{"title":"Update when things change","body":"Posts that go out of date are revised or retired, with a note."}]},
        {"type":"text","heading":"Writing about mistake finding","paragraphs":["Mistake finding is the heart of what Zorfly does, and it rewards careful writing. We will explain what an attention-to-detail test looks like, the kinds of workplace errors it can target, such as grammatical, spelling and formatting mistakes, and the formats available, from multiple-choice to practical exercises in which a person identifies faults in images, documents or videos.","We will also be frank about its limits. Spotting errors is one skill among many. A strong article says what a result can and cannot tell you."]},
        {"type":"cards","heading":"Series we may run","intro":"Possible formats once there is enough to say. None is scheduled.","items":[{"title":"Getting started notes","body":"Short pieces on first steps in a new workspace."},{"title":"Reader questions","body":"Answers to questions sent to us, with permission."},{"title":"Feature explainers","body":"Clear descriptions of one capability and the decisions around it."},{"title":"Practice corner","body":"Advice on writing questions and reviewing results."}]},
        {"type":"text","heading":"Search and navigation","paragraphs":["Posts will carry plain titles that describe their content, such as the question they answer, not teasers. Each will link to related posts and to the relevant section of the site, so a reader who arrives from a search can find the next step without returning to the results page.","We will also avoid republishing the same advice under new headlines. If a topic has been covered, we will update the earlier post instead of adding a near duplicate."]}
      ],
      faqs: [
        {"q":"Will the blog include customer stories?","a":"Not unless a customer has approved them. Those belong in the success stories section."},
        { q: "How often will new posts appear?", a: "We have not committed to a schedule. Posts are published when they meet the editorial standards above." },
        { q: "Can I suggest a topic?", a: "Yes. Contact us with the question you want answered and we will consider it." },
        { q: "Are the tutorials product documentation?", a: "They are practical guidance. For hands-on help with your workspace, use the support section or contact us." }
      ],
      cta: { label: "Suggest a topic", href: "/company/contact" }
    }
  ],

  insights: [
    {
      slug: "overview",
      title: "Insights",
      h1: "Insights on assessment, accuracy and workplace capability",
      seoTitle: "Insights on Assessment and Technology Trends",
      description:
        "Expert perspectives and industry analysis on assessment technology, attention to detail and skills development, and how Zorfly separates analysis from opinion.",
      eyebrow: "Insights",
      lead:
        "Insights is where longer, reasoned perspectives on assessment and capability will be published. It differs from the blog in being argued rather than instructional.",
      audience: "Senior learning, HR and operations leaders",
      intent: "Read considered analysis on assessment and talent technology",
      source: "general-guidance",
      layout: "usecase",
      blocks: [
        {
          type: "text",
          heading: "What belongs here",
          paragraphs: [
            "An insight is an argument supported by reasoning. It might examine why small errors in documents matter to a business, how organisations decide what to test, or what to consider when moving from classroom checks to online proctored assessment.",
            "No insight pieces are currently published. We will not present borrowed research as our own, and where a piece relies on external evidence it will cite the source so you can read it yourself."
          ]
        },
        {
          type: "cards",
          heading: "Themes we intend to explore",
          items: [
            { title: "Attention to detail as a skill", body: "Whether and how it can be assessed, and why spelling, grammar and formatting errors are a fair proxy in some roles." },
            { title: "From results to learning", body: "How a capability gap should lead to targeted materials rather than a generic course." },
            { title: "Fairness in proctored testing", body: "Balancing integrity controls with candidate experience." },
            { title: "Assessment in hiring", body: "The strengths and limits of ranking candidates by test results." }
          ]
        },
        {
          type: "callout",
          heading: "An illustrative example",
          body: "Illustrative example: a team leader notices that customer-facing documents keep going out with formatting slips. The insight is not that people are careless; it is that nobody has defined or measured the standard. A mistake finding assessment turns that standard into something testable, and the results show where support is needed."
        },
        {
          type: "steps",
          heading: "How we keep analysis honest",
          steps: [
            { title: "State the claim", body: "Each piece begins with a single clear claim the reader can accept or reject." },
            { title: "Separate fact from opinion", body: "Facts are cited. Opinions are labelled as ours." },
            { title: "Show the limits", body: "We say where the argument does not apply." },
            { title: "Review before release", body: "A second person checks every product statement against what Zorfly verifiably offers." }
          ]
        },
        {
          type: "text",
          heading: "Why we separate insights from sales",
          paragraphs: ["Analysis from a software company always carries a commercial interest, and pretending otherwise helps nobody. Our commitment is to mark where a piece discusses Zorfly and where it discusses the wider field, so a reader can take the general argument without the product pitch.","Pieces that concern Zorfly will be limited to what is known: that it is multi-tenant software for assessing, training and recruiting, designed as mistake finding assessment software, with isolated company workspaces, proctoring and reporting. Pieces on the wider field will not rely on Zorfly's own data unless that data is published with its method. We would also like to hear disagreement. If you think an argument is weak, contact us; thoughtful challenge is the best way for this section to improve."]
        },
        {
          type: "checklist",
          heading: "Questions to ask of any industry analysis",
          items: [
            "Who funded or wrote it, and what do they sell?",
            "Is the evidence primary or second-hand?",
            "Would the conclusion change if a contrary example were shown?"
          ]
        },
        {"type":"table","heading":"Insight, blog post or report","intro":"The three can look alike but do different jobs.","columns":["Format","Purpose","Evidence"],"rows":[["Insight","Make a reasoned argument about practice","Reasoning, with cited sources"],["Blog post","Help with a practical task","Verified product facts and plain advice"],["Report","Present findings from gathered data","Documented method and sample"]]},
        {"type":"steps","heading":"Turning an insight into action","intro":"If a piece persuades you, test it before changing anything.","steps":[{"title":"Name the claim","body":"Write it as a single sentence."},{"title":"Check it against your own situation","body":"Does your workplace resemble the one the author describes?"},{"title":"Run a small trial","body":"Try the idea with one team before extending it."},{"title":"Review what you saw","body":"Compare notes with colleagues and decide what to keep."}]},
        {"type":"text","heading":"Who writes insights","paragraphs":["We would like perspectives from people with real experience of assessment, learning and recruitment, including voices from outside Zorfly. Every named author will be a real person who has agreed to be named, and their role and any interest in the subject will be stated at the top of the piece."]},
        {"type":"cards","heading":"Questions an insight should help you answer","intro":"Good analysis leaves you better able to decide.","items":[{"title":"Should we assess this skill?","body":"Is the error type common and costly enough to justify measuring?"},{"title":"How should we assess it?","body":"Which format fits, from multiple-choice to fault-finding in documents, images or video?"},{"title":"What do we do with results?","body":"Who acts on a gap and how quickly?"},{"title":"How do we treat people fairly?","body":"What expectations and appeals exist for test takers?"}]},
        {"type":"text","heading":"Technology trends, carefully handled","paragraphs":["Technology commentary ages quickly and is often overstated. When we discuss trends, we will distinguish between what is already in use, what is being tried and what is speculation. We will not describe AI capabilities in Zorfly or any other product unless they are confirmed.","Readers should expect cautious wording, such as may or in some settings, rather than confident predictions. If a prediction is made, we will say what would show it to be wrong."]}
      ],
      faqs: [
        {"q":"Can outside experts contribute?","a":"Contact us with a proposal. Contributions are reviewed for accuracy and are published only with the author's agreement."},
        {"q":"Are insights updated?","a":"Where the facts behind a piece change, we will add a dated note."},
        { q: "How do insights differ from blog posts?", a: "Blog posts are mainly practical and instructional. Insights are reasoned perspectives on direction and practice." },
        { q: "Will insights contain survey data?", a: "Only where the source is cited and the method can be explained. We will not publish unsourced figures." }
      ],
      cta: { label: "Discuss a topic with us", href: "/company/contact" }
    }
  ],

  guides: [
    {
      slug: "overview",
      title: "Guides",
      h1: "Guides, tutorials and checklists for assessment teams",
      seoTitle: "Assessment Guides, Tutorials and Checklists",
      description:
        "A signpost to practical guides, tutorials and checklists for running mistake finding assessments, training and recruitment, kept in the Resources hub.",
      eyebrow: "Guides",
      lead:
        "Our practical guidance lives in one place so it stays consistent. This page explains how it is organised and points you to it.",
      audience: "Anyone setting up or improving assessments, learning or recruitment",
      intent: "Find step-by-step help and checklists",
      source: "general-guidance",
      layout: "workflow",
      blocks: [
        {
          type: "steps",
          heading: "Finding the right help",
          intro: "Work through these in order when you are new.",
          steps: [
            { title: "Decide what you are measuring", body: "Write down the errors that matter in your roles, such as spelling, grammar, formatting or missed faults in images and documents." },
            { title: "Open the Resources hub", body: "The Resources section holds the full set of guides, tutorials and glossaries. We link to it rather than duplicate it, so each guide has one current version." },
            { title: "Pilot with a small group", body: "Run a first assessment with a handful of people before wider rollout." },
            { title: "Review and adjust", body: "Read the results with your team and refine questions and learning follow-up." }
          ]
        },
        {
          type: "text",
          heading: "Why guides are kept in one hub",
          paragraphs: [
            "Duplicated guidance drifts apart. By keeping the full library in the Resources hub, a correction made once is correct everywhere. This Guides section exists so that people who look for it by that name still reach the right place.",
            "Guides are general practice advice. Where they mention Zorfly they stay with what is verified: a multi-tenant platform for assessing, training and recruiting, built as mistake finding assessment software, with a question bank, test builder, assignments, automated scoring, webcam proctoring, learning, recruitment and reporting."
          ]
        },
        {
          type: "cards",
          heading: "Kinds of material in the library",
          items: [
            { title: "Guides", body: "Longer explanations of decisions, such as how to prepare candidates." },
            { title: "Tutorials", body: "Walkthroughs of a complete task from start to finish." },
            { title: "Checklists", body: "Short lists to use before launch day." },
            { title: "Glossaries", body: "Definitions so everyone reads reports the same way." }
          ]
        },
        {
          type: "text",
          heading: "A short note on adapting advice",
          paragraphs: ["Guidance is written for a typical case, and yours may not be typical. A short test of fault-finding in a document may suit a proofreading role but be wrong for a design role, where visual consistency in images matters more. Equally, a rule about retakes or scheduling should reflect how often the skill is actually used.","Treat each guide as a draft policy. Discuss it with the people who will take the assessments, because they will notice problems that planners miss, such as unclear instructions or material that does not look like their real work. Keep what works, remove what does not, and write down the reason. That record becomes your own internal guide and is more valuable than any generic one, since it reflects your workplace and the way your teams actually operate."]
        },
        {
          type: "checklist",
          heading: "Before you follow any guide",
          items: [
            "Check it against your organisation's policies on testing and data.",
            "Note which parts are advice and which describe the product.",
            "Try it with a small group first.",
            "Record what you changed for the next person."
          ]
        },
        {
          type: "callout",
          heading: "Where to go next",
          body: "The full library is in the Resources hub at /resources. If the answer you need is missing, tell us and we will consider adding it."
        },
        {"type":"table","heading":"Where to look in the Resources hub","intro":"The hub holds the fuller library. This table is only a signpost.","columns":["Your task","Type of material to look for"],"rows":[["Planning your first assessment","A step-by-step guide plus a launch checklist"],["Writing questions","Guidance on fair fault-finding items"],["Explaining proctoring","Advice on setting expectations with test takers"],["Linking results to learning","Guidance on capability gaps and learning paths"],["Preparing a hiring round","Guidance on recruitment drives and candidate communication"]]},
        {"type":"text","heading":"How to use a checklist well","paragraphs":["A checklist works best when it is short, specific and owned by one person. Copy it into your own planning document, delete anything that does not apply and add the steps unique to your organisation. After each launch, ask what was missed and add it.","Checklists should help judgement rather than replace it. If an item no longer makes sense, say so and remove it, so the list stays trusted."]},
        {"type":"text","heading":"A suggested way to organise your own guide library","paragraphs":["Many teams keep their guides in a shared folder that nobody can navigate. A simple structure helps: one page per task, a short title that begins with a verb, an owner and a review date. Link to the Resources hub for general guidance and keep your own notes for local decisions, such as which roles take which assessments and when.","Review the library after each assessment cycle. Ask the people who used it which page helped and which page confused them, and fix the confusing ones first."]},
        {"type":"steps","heading":"Reading a guide in five minutes","intro":"A quick method when you are short of time.","steps":[{"title":"Read the heading and first paragraph","body":"This tells you whether the page is for your task."},{"title":"Scan the steps","body":"Check you can do each one."},{"title":"Note the cautions","body":"Look for advice about what could go wrong."},{"title":"Pick one action","body":"Do one thing today, then return."}]}
      ],
      faqs: [
        {"q":"Do I need an account to read the guides?","a":"The Resources hub is a website section. Check each page for any access notes."},
        {"q":"How are guides kept up to date?","a":"Corrections are made in the hub so there is one current version."},
        { q: "Why does this page link elsewhere?", a: "To avoid two versions of the same guide. The Resources hub is the single source." },
        { q: "Are the guides product manuals?", a: "No. They are general guidance. For help with your own workspace, contact support." }
      ],
      cta: { label: "Open the Resources hub", href: "/resources" }
    }
  ],

  reports: [
    {
      slug: "overview",
      title: "Reports",
      h1: "Research reports and how to read them critically",
      seoTitle: "Research Reports and Industry Studies",
      description:
        "Where Zorfly research reports and industry studies will be published, the standards we apply to survey findings, and how to read any report with a critical eye.",
      eyebrow: "Reports",
      lead:
        "This section is intended for research reports, market analysis and survey findings. None are published yet, and we will not fill the space with unverified numbers.",
      audience: "Analysts, buyers and leaders who rely on evidence",
      intent: "Find research and learn how to assess it",
      source: "general-guidance",
      layout: "guide",
      blocks: [
        {
          type: "text",
          heading: "What reports will be published here",
          paragraphs: [
            "Reports will be released when we have findings that we can document properly, including how the data was gathered, who was asked, when, and what the limitations are. We will publish the method alongside any result.",
            "At present there are no reports, no survey results and no market figures on this page. We would rather you read an honest empty section than invented statistics."
          ]
        },
        {
          type: "steps",
          heading: "How to read a report critically",
          steps: [
            { title: "Find the method", body: "Look for the sample, the dates and the questions asked. If they are missing, treat findings as opinion." },
            { title: "Ask who commissioned it", body: "A study by a vendor can still be useful, but note the interest." },
            { title: "Check what is being compared", body: "A change needs a baseline and a comparison group." },
            { title: "Separate finding from interpretation", body: "The data and the author's conclusion are different things." },
            { title: "Look for limitations", body: "Good reports state them without being asked." }
          ]
        },
        {
          type: "text",
          heading: "What honest reporting looks like in practice",
          paragraphs: ["Finally, we will date every report and say when it should be treated as out of date, because assessment practice and the workplace change over time and old findings can mislead.","Readers can help too. If you spot a claim that seems to go further than its evidence, tell us, and we will review the report and add a clarification where one is needed.","A credible report states its question before its answer. It says how many people took part, how they were chosen, which questions were asked and when. It reports results that do not support the author's preferred story. It also distinguishes between what people said they do and what was observed.","Where Zorfly reports on assessment practice, we will hold ourselves to the same list. We will not extrapolate from a small group to an industry, and we will not present results from our own customers' workspaces without permission, since each company's data is isolated and belongs to that company. If a result is uncertain, the report will describe the uncertainty in words instead of hiding it behind a precise-looking number. Readers should expect conclusions that are cautious, with caveats placed next to the claims they affect."]
        },
        {
          type: "table",
          heading: "Report types and what they can support",
          columns: ["Type", "Can support", "Cannot support"],
          rows: [
            ["Survey findings", "Views and reported practice", "Proof of cause and effect"],
            ["Market analysis", "Context and trends", "Predictions of your results"],
            ["Industry study", "Comparisons across organisations", "Claims about a single employer"]
          ]
        },
        {
          type: "callout",
          heading: "Content required from Zorfly",
          body: "Zorfly must supply the reports themselves, with method notes, dates and permission to publish. No report titles, figures or findings should be added until they exist."
        },
        {"type":"cards","heading":"Sections a report will contain","intro":"Every report will follow the same outline.","items":[{"title":"Summary","body":"What was asked, what was found and how confident we are."},{"title":"Method","body":"Who took part, how they were chosen and when."},{"title":"Findings","body":"Results presented plainly, without ranking them for effect."},{"title":"Limitations","body":"Where the data cannot be stretched."},{"title":"Appendix","body":"Questions asked and definitions used."}]},
        {"type":"text","heading":"Possible research areas","paragraphs":["Topics of interest include how organisations define workplace accuracy, how they use assessments to find gaps, and how test takers experience proctored sessions. These are areas of interest, not commitments, and no study on them has been completed.","Any research involving customers would use their data only with consent, and results would be aggregated so no company could be identified."]},
        {"type":"cards","heading":"Typical research questions","intro":"Illustrative of areas of interest; no study has been completed.","items":[{"title":"Definitions","body":"How do organisations define and measure accuracy in documents?"},{"title":"Practice","body":"How often do teams assess attention to detail, and how?"},{"title":"Experience","body":"How do test takers feel about proctored sessions?"},{"title":"Follow-up","body":"What happens after a gap is found?"}]},
        {"type":"text","heading":"How to compare two reports on the same topic","paragraphs":["If two reports disagree, do not average them. Compare their samples first: who was surveyed, in which sectors and regions, and when. Compare how each defined its terms, since a word like assessment can mean very different things. Then read the limitations section of each. Often the disagreement turns out to reflect different questions rather than different realities.","If you still cannot reconcile them, treat both as partial and run a small check in your own organisation."]}
      ],
      faqs: [
        {"q":"Will you publish raw data?","a":"We will say, for each report, what can be shared and in what form."},
        { q: "Will reports be free to read?", a: "We have not decided access terms. They will be stated on each report's page." },
        { q: "Can I take part in future research?", a: "Contact us to say you are interested. Participation would always be voluntary." },
        { q: "Can I cite a Zorfly report?", a: "When reports exist, each will include a suggested citation and the date of publication." }
      ],
      cta: { label: "Ask about research", href: "/company/contact" }
    }
  ],

  whitepapers: [
    {
      slug: "overview",
      title: "Whitepapers",
      h1: "Whitepapers on assessment technology and strategy",
      seoTitle: "Whitepapers: Technical and Strategic Papers",
      description:
        "Planned in-depth technical, business and strategy whitepapers from Zorfly, what each type should contain, and how to judge a whitepaper before you rely on it.",
      eyebrow: "Whitepapers",
      lead:
        "Whitepapers are long-form papers for readers who need depth. This page describes what we intend to publish and the quality we hold ourselves to.",
      audience: "Technical evaluators, procurement teams and strategy leads",
      intent: "Find detailed papers and judge their quality",
      source: "general-guidance",
      layout: "reference",
      blocks: [
        {
          type: "cards",
          heading: "Three kinds of paper",
          items: [
            { title: "Technical", body: "How a capability works in principle, written for evaluators who need detail." },
            { title: "Business", body: "The case for a change in assessment practice, including costs and risks to weigh." },
            { title: "Strategic", body: "Longer-term thinking on skills, accuracy and talent processes." }
          ]
        },
        {
          type: "text",
          heading: "Current status",
          paragraphs: [
            "No whitepapers have been published. We will not announce titles before they are written, and we will not describe technical details, such as encryption or scoring methods, that have not been confirmed.",
            "A technical paper about Zorfly will be limited to verified facts: isolated company workspaces with database-level data isolation, role- and permission-based access, a shared question bank, automated scoring, webcam proctoring and reporting. Anything beyond that requires confirmation from the company."
          ]
        },
        {
          type: "text",
          heading: "Writing for evaluators, not for show",
          paragraphs: ["A whitepaper should also be easy to navigate, with a summary at the start, numbered sections and a glossary, so that a busy reviewer can find the part relevant to them without reading everything.","People who read whitepapers are usually making a decision and need to understand risks as well as benefits. A strong paper helps them structure that decision: it states assumptions, lists what would have to be true for the approach to work, and names the situations in which it is a poor choice.","For assessment software this might mean being direct that an automated test measures one thing, the ability to spot errors in the material shown, and is not a complete picture of a person. Scoring and proctoring outputs are inputs to human judgement, not replacements for it. We intend our papers to say so. They will be reviewed for accuracy against what the product does, and statements we cannot verify will be removed instead of softened. Where something is configured by the company or operator, the paper will say it is configured rather than implying a fixed behaviour."]
        },
        {
          type: "checklist",
          heading: "What a good whitepaper includes",
          items: [
            "A clear question it sets out to answer.",
            "Definitions of every term used.",
            "Sources for external facts.",
            "A section on limitations and alternatives.",
            "The date, the author and a version number.",
            "A balance between argument and marketing."
          ]
        },
        {
          type: "callout",
          heading: "Content required from Zorfly",
          body: "Zorfly must supply authored whitepapers, with technical review for any system description. Do not add titles, download links or technical specifications until approved documents exist."
        },
        {
          type: "steps",
          heading: "How you can request a paper",
          steps: [
            { title: "Describe your question", body: "Tell us the decision you are trying to make." },
            { title: "Say who will read it", body: "A technical reviewer and a finance lead need different detail." },
            { title: "We reply directly", body: "If a suitable paper exists, we will say so. If not, we will tell you honestly." }
          ]
        },
        {"type":"table","heading":"Reading a whitepaper by role","intro":"Different readers should look for different things.","columns":["Reader","Look for","Ask"],"rows":[["Technical evaluator","Descriptions of how capabilities work","Is each statement verified?"],["Procurement","Scope, responsibilities and assumptions","What is not included?"],["Learning lead","Links between results and learning","How is a gap acted on?"],["Security reviewer","Statements about data isolation and access","Which claims are documented?"]]},
        {"type":"text","heading":"A note on security statements","paragraphs":["Security is an area where vague claims cause the most damage. What we can say is limited to the verified picture: each company works in an isolated workspace with database-level data isolation, and access is role- and permission-based. We will not publish further specifics, such as encryption methods or compliance standards, until Zorfly confirms and documents them.","If your review requires more, contact us with your questions, and we will tell you what can be provided."]},
        {"type":"cards","heading":"Business questions a paper can inform","intro":"Possible subjects, not confirmed titles.","items":[{"title":"Why assess accuracy","body":"The case for testing attention to detail in selected roles."},{"title":"Planning a rollout","body":"Phasing, communication and review."},{"title":"Governance","body":"Who owns questions, who sees results and how retakes are handled."},{"title":"Measuring value","body":"How to judge a programme without overclaiming."}]},
        {"type":"text","heading":"Questions to put to any vendor paper","paragraphs":["Does it define its terms? Does it separate product statements from opinion? Does it name what the product does not do? Is there a date and a version? Can you ask the author a question? Papers that fail these checks are marketing, which is fine if you know that is what you are reading.","We would like our own papers to pass the same test, and we welcome readers who point out where they do not."]}
      ],
      faqs: [
        {"q":"Do whitepapers replace a product demo?","a":"No. A paper explains a position; a demonstration shows the product."},
        {"q":"Can I share a whitepaper?","a":"Terms will be stated on each paper when published."},
        { q: "Will whitepapers require registration?", a: "That has not been decided. Any requirement will be stated before you download." },
        { q: "Can I get technical detail now?", a: "Contact us with your specific questions and we will say what can be confirmed." }
      ],
      cta: { label: "Request a paper", href: "/company/contact" }
    }
  ],

  webinars: [
    {
      slug: "overview",
      title: "Webinars",
      h1: "Webinars, demos and expert discussions",
      seoTitle: "Webinars and Live Product Demos",
      description:
        "How Zorfly webinars and online demos will be announced, what sessions will cover, and practical advice for using a webinar to train a team or evaluate software.",
      eyebrow: "Webinars",
      lead:
        "Webinars and demonstrations will be listed here when they are scheduled. Until then, you can ask for a private demonstration at a time that suits you.",
      audience: "Teams evaluating Zorfly and anyone seeking training on assessment practice",
      intent: "Join or request an online session",
      source: "general-guidance",
      layout: "usecase",
      blocks: [
        {
          type: "text",
          heading: "What is available now",
          paragraphs: [
            "No public webinars are scheduled and no recordings are available, so this page lists no dates, speakers or titles. When sessions are confirmed, the details will be published here with the time zone, format and how to join.",
            "In the meantime, a one-to-one or small-group demonstration can be requested. It is the quickest way to see how mistake finding assessments, the question bank, proctoring and reporting fit your situation."
          ]
        },
        {
          type: "cards",
          heading: "Session types we expect to offer",
          items: [
            { title: "Product demonstrations", body: "A guided look at building a test, assigning it and reviewing results." },
            { title: "Expert discussions", body: "Conversations on practice, such as writing fair fault-finding questions." },
            { title: "Online presentations", body: "Shorter talks on a single topic with time for questions." }
          ]
        },
        {
          type: "steps",
          heading: "Running a webinar-based training session",
          intro: "If you use a webinar to train your own staff, this approach works well.",
          steps: [
            { title: "Set one clear aim", body: "Choose one thing people should be able to do afterwards." },
            { title: "Keep it interactive", body: "Pause for questions and short exercises, such as spotting errors in a sample paragraph." },
            { title: "Check understanding", body: "Follow with a short assessment so you learn what landed." },
            { title: "Share notes promptly", body: "Send a summary and any materials the same day." }
          ]
        },
        {
          type: "callout",
          heading: "Content required from Zorfly",
          body: "Zorfly must supply confirmed dates, speakers, registration links and any recordings. Do not add placeholder sessions or speaker names."
        },
        {
          type: "text",
          heading: "After the session: turning a webinar into a decision",
          paragraphs: ["If a session was recorded, watch the sections you missed at your own pace and note timestamps for anything you want to revisit with your team.","A demonstration is easy to enjoy and hard to compare. Within a day, write down what you saw against your three tasks and mark each as shown, described but not shown, or not covered. Gaps are normal; they simply tell you what to ask next.","Share the notes with colleagues who were absent and ask them to challenge them. If a feature seemed to match your need, ask how it would work with your org chart, your question bank and your reporting needs, because the details of your setup are what decide success. A good vendor will welcome follow-up questions and will tell you plainly when something is not available. If you are evaluating Zorfly, bring those follow-ups to our team and we will answer what can be confirmed, and say clearly what cannot."]
        },
        {
          type: "checklist",
          heading: "Before joining a vendor demo",
          items: [
            "List three real tasks you want to see.",
            "Bring a colleague who will use the product daily.",
            "Ask what is available today and what is planned.",
            "Note any claim to confirm in writing."
          ]
        },
        {"type":"table","heading":"Choosing a session format","intro":"Different goals suit different formats.","columns":["Goal","Suitable format","Why"],"rows":[["See the product","Demonstration","Shows tasks end to end"],["Learn a practice","Workshop-style webinar","Allows exercises"],["Hear opinions","Expert discussion","Encourages debate"],["Get a quick answer","Short presentation","Easy to fit in"]]},
        {"type":"text","heading":"Making recordings useful","paragraphs":["If a recording is available, it helps to add a few labelled sections so people can find what they need. Provide a short written summary alongside, since many people will read it rather than watch. For training, include the exercise material and answers separately so colleagues can try it without being shown the solution first."]},
        {"type":"steps","heading":"Planning a Zorfly demonstration for your team","intro":"A short plan makes the session more useful.","steps":[{"title":"Write your scenarios","body":"Choose realistic examples from your roles."},{"title":"Agree who attends","body":"Include the person who will administer and one who will take a test."},{"title":"Prepare sample material","body":"Documents or images in which errors could be found."},{"title":"Decide what you need after","body":"Questions, a follow-up call or a pilot."}]},
        {"type":"text","heading":"What a demonstration will and will not cover","paragraphs":["A demonstration can show how assessments are built from the question bank, how they are assigned, how proctoring and reporting work and how learning and recruitment features fit. It cannot guarantee that a feature meets a requirement we have not seen described. Bring specifics and we will tell you what can be confirmed.","If something is configured by the company or the platform operator, we will say so, rather than describing it as a fixed behaviour."]}
      ],
      faqs: [
        {"q":"Will sessions be accessible?","a":"We will state accessibility arrangements when sessions are announced."},
        {"q":"Is there a cost?","a":"Not yet stated. Any charge would be shown before registration."},
        { q: "How will I hear about webinars?", a: "They will be published on this page when confirmed. You can also contact us to ask to be told." },
        { q: "Can I request a private demo?", a: "Yes. Use the demo request page and describe what you would like to see." }
      ],
      cta: { label: "Request a demo", href: "/company/request-demo" }
    }
  ],

  events: [
    {
      slug: "overview",
      title: "Events",
      h1: "Events: conferences, workshops and seminars",
      seoTitle: "Events, Workshops and Seminars",
      description:
        "Where Zorfly conferences, workshops and networking events, online or in person, will be listed, and how to prepare so you get real value from any event.",
      eyebrow: "Events",
      lead:
        "Events we host or attend will be listed here with full details once confirmed. No events are announced at present.",
      audience: "Learning, HR and recruitment professionals interested in meeting the team",
      intent: "Find out where to meet Zorfly and how to plan",
      source: "general-guidance",
      layout: "workflow",
      blocks: [
        {
          type: "steps",
          heading: "How events will be listed",
          steps: [
            { title: "Announcement", body: "Each event will show its name, format (online or in person), place and date only after confirmation." },
            { title: "Registration", body: "Where registration is needed, the link and any conditions will be shown." },
            { title: "After the event", body: "Where appropriate, a short summary or materials will follow." }
          ]
        },
        {
          type: "text",
          heading: "Types of event",
          paragraphs: [
            "We expect to take part in conferences, run workshops and seminars, and hold networking sessions, in person and online. A workshop might be hands-on, for example practising writing mistake finding questions. A seminar might look at assessing attention to detail across a team.",
            "This page currently lists no events, venues, dates or speakers. If you meet someone who says they represent Zorfly at an event that is not listed here, please check with us through the contact page."
          ]
        },
        {
          type: "text",
          heading: "Online or in person: choosing the format",
          paragraphs: ["Ask the organiser how questions are taken, since a good event leaves room for discussion as well as presentation, and tell us in advance if you need any adjustment to take part fully.","Whichever you choose, check the practical details early, such as joining instructions, accessibility arrangements and what to bring, so that logistics do not distract from the content.","In-person events suit relationship building and hands-on workshops, while online sessions suit people who cannot travel and topics that benefit from a recording. Neither is better in general. The right question is what you need to leave with.","If you want to practise something, such as writing fault-finding questions or planning a proctored session, choose a workshop and expect to work. If you want to understand a whole field, choose a talk and expect to listen. Consider accessibility and time zones when choosing, and be wary of events that promise too many outcomes in too little time. When Zorfly confirms an event, we will describe the format honestly, including whether it is a presentation, a workshop or a conversation, so you can decide whether it is worth your time."]
        },
        {
          type: "checklist",
          heading: "Getting value from any event",
          items: [
            "Write down two questions before you arrive.",
            "Decide who in your organisation should attend, not just who is free.",
            "Take notes on what you could test at work within a month.",
            "Follow up within a few days while the conversation is fresh.",
            "Ask for materials in writing rather than relying on memory."
          ]
        },
        {
          type: "callout",
          heading: "Content required from Zorfly",
          body: "Zorfly must supply confirmed event names, dates, venues and registration links. Until then this page must not list or imply any events."
        },
        {
          type: "cards",
          heading: "Other ways to meet us",
          items: [
            { title: "Request a demonstration", body: "A private online session built around your use." },
            { title: "Contact the team", body: "Ask questions or propose a workshop for your organisation." }
          ]
        },
        {"type":"table","heading":"Choosing between event types","intro":"A quick guide.","columns":["Type","Best for","Expect"],"rows":[["Conference","Broad awareness","Many talks, limited depth"],["Workshop","Hands-on skills","Exercises and discussion"],["Seminar","Focused topic","One theme explored in depth"],["Networking","Meeting peers","Informal conversation"]]},
        {"type":"text","heading":"If you want us at your event","paragraphs":["Organisers are welcome to contact us. Tell us the audience, the format and the theme, and we will say whether we can take part. We cannot promise attendance, and nothing here should be read as a commitment to any specific event.","If we do take part, we will aim to speak plainly about mistake finding assessment, and to answer questions, including ones about what the product does not do."]},
        {"type":"steps","heading":"Preparing to host a workshop","intro":"Planning advice if you organise your own workshop with colleagues.","steps":[{"title":"Set the outcome","body":"Write one sentence describing what attendees will leave able to do."},{"title":"Prepare materials","body":"Samples of text with errors, and a marked version."},{"title":"Keep groups small","body":"Pairs or threes allow everyone to contribute."},{"title":"Leave time for review","body":"End with a short debrief."}]},
        {"type":"text","heading":"After an event","paragraphs":["Follow-up matters more than attendance. Send notes within a week, record the actions agreed and name the person responsible for each. If a conversation with us was part of the event, send us a short message that recalls what was discussed. It helps us respond properly and avoids misunderstandings about what was said.","If you thought an event was poor value, tell the organiser. Honest feedback is how events improve."]}
      ],
      faqs: [
        {"q":"Do you sponsor events?","a":"We have not published any sponsorship information. Ask us directly."},
        {"q":"Can I get materials from an event I missed?","a":"Where materials exist, they will be provided or linked after the event."},
        { q: "Can you run a workshop for my organisation?", a: "Contact us to discuss. Whether it is possible depends on the topic and timing, so we cannot promise it here." },
        { q: "Will events be recorded?", a: "That will be stated per event when it is announced." }
      ],
      cta: { label: "Contact the team", href: "/company/contact" }
    }
  ],

  partners: [
    {
      slug: "overview",
      title: "Partners",
      h1: "The Zorfly partner ecosystem",
      seoTitle: "Zorfly Partner Programme and Ecosystem",
      description:
        "An overview of how partnering with Zorfly works: the kinds of organisation we expect to work with, how to apply or find a partner, and what to discuss first.",
      eyebrow: "Partners",
      lead:
        "Partners help organisations adopt mistake finding assessment software. Eligibility, benefits and terms are agreed directly with Zorfly rather than listed here.",
      audience: "Consultancies, training providers, recruiters and technology firms",
      intent: "Understand partnership options and next steps",
      source: "general-guidance",
      layout: "reference",
      blocks: [
        {
          type: "text",
          heading: "How we think about partnerships",
          paragraphs: [
            "Zorfly is a multi-tenant platform for assessing, training and recruiting talent. A partner is an organisation that works alongside it, whether by advising customers, delivering training, supporting recruitment or connecting other tools.",
            "We have not published partner tiers, commission rates or programme terms, and we will not describe any here. Each conversation starts with what you do and what your clients need."
          ]
        },
        {
          type: "cards",
          heading: "Partnership models we are open to discussing",
          intro: "These are conversation starters, not formal programme tiers.",
          items: [
            { title: "Advisory partners", body: "Consultancies that help organisations decide what to assess and how." },
            { title: "Training partners", body: "Providers that deliver learning alongside the learning features of the platform." },
            { title: "Recruitment partners", body: "Agencies and hiring teams interested in proctored assessments through public application links." },
            { title: "Technology partners", body: "Software firms interested in working with Zorfly. Integrations beyond Servexa support have not been confirmed." }
          ]
        },
        {
          type: "callout",
          heading: "Content required from Zorfly",
          body: "Zorfly must supply the partner programme's structure, eligibility, benefits and terms, and a verified list of partners. None are published, so none appear here."
        },
        {
          type: "text",
          heading: "What partners and customers can expect from each other",
          paragraphs: ["Neither side should treat this section as a contract. It describes the spirit in which conversations will begin, and the formal position is always whatever is agreed in writing with Zorfly.","Both sides should also agree how problems are raised and who responds, so that an issue with an assessment or a workspace is never passed back and forth.","A good partnership is built on plain expectations. For customers, that means a partner describes Zorfly accurately, says what they will do and charges for it transparently. For Zorfly, it means partners do not promise features, integrations or results that have not been confirmed.","Mistake finding assessment is a precise offering. A partner who calls it a general learning system, or who claims capabilities such as particular integrations, would mislead customers and damage trust for everyone. We will therefore talk to prospective partners about how they plan to describe the product, and we will correct inaccuracies when we see them.","Customers should feel able to ask a partner what Zorfly itself provides and what the partner adds. Zorfly runs company workspaces that are fully isolated, so questions about who can see which data should be answerable by either party. If they are not, ask us. Clear separation of responsibilities protects customers and lets partners focus on what they do best, whether advice, training or recruitment support."]
        },
        {
          type: "table",
          heading: "Where to go next",
          columns: ["If you want to", "Go to"],
          rows: [
            ["Apply to work with Zorfly", "Become a partner"],
            ["Find an organisation to help you", "Find a partner"],
            ["Discuss a specific idea", "Contact the partnerships team"]
          ]
        },
        {"type":"steps","heading":"What a first conversation covers","intro":"Expect an open, practical discussion.","steps":[{"title":"Your organisation","body":"What you do and who your clients are."},{"title":"Your idea","body":"How you would work with Zorfly."},{"title":"Our questions","body":"How you would describe the product accurately."},{"title":"Next steps","body":"Whether to continue and what would follow."}]},
        {"type":"cards","heading":"Ways a partner might add value","intro":"Possible, not promised.","items":[{"title":"Knowledge of an industry","body":"Helping customers choose what to assess."},{"title":"Delivery","body":"Running workshops or training."},{"title":"Hiring support","body":"Helping with a drive."},{"title":"Local presence","body":"Being close to customers."}]},
        {"type":"text","heading":"What we will not do","paragraphs":["We will not publish a partner list without permission, and we will not advertise partnership levels or rewards until they exist and have been agreed. We will not suggest that a partner is endorsed beyond what has been confirmed."]},
        {"type":"steps","heading":"Preparing for a partnership conversation","intro":"A little groundwork saves time on both sides.","steps":[{"title":"Gather client examples","body":"Describe three, in general terms, without names."},{"title":"List your gaps","body":"Where would you need support from us?"},{"title":"Check your claims","body":"Be able to say how you will describe Zorfly."},{"title":"Agree your goals","body":"Decide what a good result would be in a year."}]},
        {"type":"text","heading":"Why accuracy in description matters","paragraphs":["Customers choose software on the strength of what they are told. If a partner describes Zorfly inaccurately, the customer is disappointed and both Zorfly and the partner are harmed. We therefore treat accurate description as the first condition of any relationship. In practice that means using the verified wording: Zorfly is software for assessing, training and recruiting talent, designed for mistake finding assessments.","Any further claims should be checked with us first."]}
      ],
      faqs: [
        {"q":"Do partners get access to customer data?","a":"No assumption should be made. Each company's data is isolated, and access is role-based and set by the company."},
        {"q":"Who do I contact?","a":"Use the partnerships contact page."},
        { q: "Is there a fixed partner programme?", a: "Terms are discussed with Zorfly directly. Nothing on this page should be read as a published programme." },
        { q: "Can customers recommend a partner?", a: "Yes. Tell us who supports you well and we may approach them." }
      ],
      related: ["become-a-partner", "find-a-partner"],
      cta: { label: "Contact partnerships", href: "/contact/partners" }
    },
    {
      slug: "become-a-partner",
      title: "Become a partner",
      h1: "Becoming a Zorfly partner: how to apply",
      seoTitle: "Become a Partner: Application Process",
      description:
        "How to apply to partner with Zorfly: the general application steps, how to prepare a strong enquiry, and what is agreed directly with the team before any start.",
      eyebrow: "Apply",
      lead:
        "Applying starts with a conversation. This page sets out the general process and how to prepare, without promising terms that have not been agreed.",
      audience: "Organisations considering a formal relationship with Zorfly",
      intent: "Apply to become a partner and prepare well",
      source: "general-guidance",
      layout: "guide",
      blocks: [
        {
          type: "steps",
          heading: "The application process in general terms",
          steps: [
            { title: "Make contact", body: "Send an enquiry through the partnerships contact page describing your organisation and what you propose." },
            { title: "Initial discussion", body: "We talk through your clients, your services and how they relate to assessing, training or recruiting." },
            { title: "Fit review", body: "Both sides consider whether a partnership would serve customers well." },
            { title: "Terms discussed directly", body: "Eligibility, benefits and terms are agreed with Zorfly directly and in writing." }
          ]
        },
        {
          type: "checklist",
          heading: "Prepare before you write to us",
          items: [
            "A short description of your organisation and the clients you serve.",
            "The services you offer that sit alongside assessments, learning or recruitment.",
            "Examples of the problems your clients bring, described in general terms.",
            "Who in your organisation would be the main contact.",
            "What you hope to gain, and what you can offer in return.",
            "Any existing tools you use that clients might expect to work with."
          ]
        },
        {
          type: "text",
          heading: "Preparing a convincing first message",
          paragraphs: ["A brief note on timing is also useful, such as whether you are exploring options or working to a deadline, so we can respond in a way that fits.","Keep it short and specific. Say who you are, which clients you work with, what Zorfly would help them do and what you would like from us. A message that says exactly how a client problem connects to assessing, training or recruiting is far more useful than one listing every service you offer.","Avoid statistics you cannot support, and avoid describing your plans as certainties. Be ready to talk about gaps in your own offering; honesty about limits is a sign of a reliable partner. If you have worked with assessment or recruitment tools before, say which and what you learned. Finally, tell us how you prefer to be contacted and when, so the first reply reaches the right person in good time."]
        },
        {
          type: "text",
          heading: "What we look for, in general",
          paragraphs: [
            "We are interested in organisations that understand the value of detail and accuracy, and that can explain Zorfly honestly to their own clients. That means describing it as mistake finding assessment software, not as something broader or different.",
            "We expect partners to avoid making claims about Zorfly that Zorfly has not confirmed, including claims about integrations, security or results. Qualifications beyond this are discussed individually, and no checklist here should be treated as a guarantee of acceptance or rejection."
          ]
        },
        {
          type: "callout",
          heading: "Content required from Zorfly",
          body: "Zorfly must supply the formal qualification criteria, application form fields and review timeline. No eligibility rules or tiers are stated on this page."
        },
        {"type":"table","heading":"Application stages and what you will do","intro":"General only; specifics are agreed directly.","columns":["Stage","Your task","Our task"],"rows":[["Enquiry","Describe your organisation","Acknowledge and read"],["Discussion","Explain your proposal","Ask about fit"],["Review","Answer questions","Consider carefully"],["Agreement","Review terms","Confirm in writing"]]},
        {"type":"text","heading":"Common mistakes in applications","paragraphs":["Being vague about the client problem is the commonest. Others include listing services with no link to assessing, training or recruiting, promising capabilities Zorfly has not confirmed, and asking about rewards before describing what you offer. A clear and modest application is stronger than an ambitious one."]},
        {"type":"text","heading":"Pitfalls in the first months","paragraphs":["Partnerships can stall when roles are unclear. Decide early who answers customer questions, who raises issues with Zorfly and how you will update each other. Avoid committing to customers on timetables or capabilities that have not been confirmed, and keep a record of what you promised.","Review the arrangement after a short period and be willing to adjust or end it if it is not working. That is a normal part of a healthy relationship."]},
        {"type":"cards","heading":"What we will ask you","intro":"Expect questions like these.","items":[{"title":"Clients","body":"Who do you serve today?"},{"title":"Approach","body":"How do you work with them?"},{"title":"Description","body":"How will you explain Zorfly?"},{"title":"Support","body":"What help would you need?"}]}
      ],
      faqs: [
        {"q":"Can individuals apply?","a":"Ask us. Eligibility is discussed directly."},
        { q: "How long does an application take?", a: "We cannot state a timeline here. We will tell you what to expect when we reply to your enquiry." },
        { q: "Is there a fee to apply?", a: "Any commercial terms are discussed directly with Zorfly. None are listed on this page." },
        { q: "Do I need to be an existing customer?", a: "Not necessarily stated. Ask us when you make contact." }
      ],
      related: ["overview", "find-a-partner"],
      cta: { label: "Start an enquiry", href: "/contact/partners" }
    },
    {
      slug: "find-a-partner",
      title: "Find a partner",
      h1: "Finding a Zorfly partner who suits you",
      seoTitle: "Find a Zorfly Partner by Need",
      description:
        "How to find a Zorfly partner by location, industry, expertise or service, what to ask a partner before you engage them, and how the team can help you now.",
      eyebrow: "Find",
      lead:
        "A searchable partner directory is not published yet. Until it is, tell us what you need and we will say honestly whether a partner can help.",
      audience: "Organisations looking for help adopting Zorfly",
      intent: "Locate a partner by location, industry, expertise or service",
      source: "general-guidance",
      layout: "usecase",
      blocks: [
        {
          type: "callout",
          heading: "Current status",
          body: "No partners are listed on this page and none are endorsed here. Zorfly must supply a verified partner list, including each partner's permission to be named, before a directory is added."
        },
        {
          type: "cards",
          heading: "What a directory will let you filter by",
          items: [
            { title: "Location", body: "Where the partner is based and where they can work." },
            { title: "Industry", body: "The sectors the partner has experience in." },
            { title: "Expertise", body: "For example assessment design, training delivery or recruitment process." },
            { title: "Services", body: "What the partner will actually do for you, such as workshops or support." }
          ]
        },
        {
          type: "text",
          heading: "How we can help you meanwhile",
          paragraphs: [
            "Send a short note describing your location, your industry and what you want help with. We will tell you whether a suitable partner is available, or whether the best next step is to work with us directly.",
            "An illustrative example: an organisation wants to introduce proctored assessments for new hires and needs someone to help write fault-finding questions. They describe that need, and we advise whether support is available and how to proceed."
          ]
        },
        {
          type: "text",
          heading: "Comparing two partners fairly",
          paragraphs: ["Be wary of any partner who cannot say what happens if the engagement is not working, since a clear exit and review point is a sign of professionalism and protects your budget and your team's time.","Keep a short written record of your comparison so colleagues can see how the decision was reached and revisit it later if circumstances change.","When two partners both seem suitable, compare them on the same footing. Give each the same brief, ask for the same type of example, and note who asks better questions about your situation. A partner who asks about your roles, your risks and your people is usually thinking about your outcome rather than their own sales.","Look at how each describes Zorfly. A partner who says it is mistake finding assessment software for assessing, training and recruiting is on firm ground. One who attributes capabilities to it that you cannot find described elsewhere deserves a follow-up question, and you are welcome to check any claim with us directly. Finally, agree in writing what the partner will deliver, the dates involved and how you will judge whether it worked."]
        },
        {
          type: "checklist",
          heading: "Questions to ask any partner before engaging them",
          items: [
            "What experience do you have with assessment or recruitment processes?",
            "Which Zorfly features have you worked with, and how recently?",
            "Who would do the work, and who is accountable?",
            "How do you handle personal data about test takers?",
            "Can I speak to a client with a similar need?",
            "What would you need from my team?"
          ]
        },
        {"type":"table","heading":"Matching your need to a partner type","intro":"Illustrative guide, not a directory.","columns":["Need","Partner type to ask about"],"rows":[["Choosing what to assess","Advisory"],["Training staff","Training"],["Running a hiring round","Recruitment"],["Linking another tool","Technology"]]},
        {"type":"text","heading":"What to send us","paragraphs":["A useful note names your region, your sector, your team size in general terms and the outcome you want. Mention timing and any constraints, such as languages. The more precisely you describe the need, the better we can say whether a partner is the right route."]},
        {"type":"text","heading":"When no partner is the right answer","paragraphs":["Some needs are best met by working with Zorfly directly, or by using your own staff. If you already have in-house people who run training and recruitment, a partner may add little. If your need is a simple trial, a direct demonstration may be quicker. We will say so plainly instead of steering you towards a partner for its own sake.","If your need is specialised, such as support in a particular language, we will tell you whether we know of a suitable route."]},
        {"type":"checklist","heading":"Information that helps us help you","intro":"Include these in your note.","items":["Your location and where you need support.","Your sector, described in general terms.","The service or expertise you need.","Your timing and any deadline.","Whether you already use Zorfly."]}
      ],
      faqs: [
        {"q":"Do you recommend one partner?","a":"Not unless we can verify it. We would tell you honestly what we know."},
        {"q":"Is the directory coming?","a":"We have not committed to a date."},
        { q: "Is a partner required to use Zorfly?", a: "No. You can work with Zorfly directly. A partner is an optional extra." },
        { q: "Does Zorfly guarantee a partner's work?", a: "Terms between you and a partner are a matter for you and them. Ask us what Zorfly can confirm." }
      ],
      related: ["overview", "become-a-partner"],
      cta: { label: "Ask us to help", href: "/contact/partners" }
    }
  ]
};
