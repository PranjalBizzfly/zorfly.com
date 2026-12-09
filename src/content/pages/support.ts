import type { PageContent } from "../types";

export const pages: PageContent[] = [
  {
    slug: "overview",
    title: "Help centre",
    h1: "Zorfly help centre",
    seoTitle: "Zorfly Help Centre: Answers and Support",
    description:
      "Find answers about assessments, learning, recruitment and the platform, plus how to sign in, contact support, report an issue and send feedback.",
    eyebrow: "Support",
    lead:
      "Start here for quick answers, sign-in help and the right way to reach support when something does not look right.",
    audience: "Employees, candidates, company administrators and platform operators",
    intent: "Find the right help page quickly",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "text",
        heading: "How the help centre is organised",
        paragraphs: [
          "Zorfly is a multi-tenant platform for assessing, training and recruiting talent, built specifically as mistake finding assessment software. Because different people use it in different ways, the help centre is split by what you are trying to do rather than by feature name.",
          "If you are taking an assessment, you will mostly want the assessment FAQs and the account and sign-in page. If you administer a company workspace, the platform FAQs and the reporting-an-issue guide are likely to be most useful. If you are a candidate in a recruitment drive, the recruitment FAQs speak to your situation directly.",
          "Where an answer depends on how your company has configured things, such as retake rules, schedules or who can see results, the pages say so plainly. In those cases your company's administrator is the best first contact, because those settings belong to them."
        ]
      },
      {
        type: "cards",
        heading: "Choose a topic",
        items: [
          { title: "General FAQs", body: "What the platform is and how it fits together." },
          { title: "Assessment FAQs", body: "Tests, scoring, proctoring, retakes and results." },
          { title: "Learning FAQs", body: "Materials, learning paths, graded tests and practice." },
          { title: "Recruitment FAQs", body: "Drives, candidate access and ranked results." },
          { title: "Platform and Master Panel FAQs", body: "Workspaces, access control and operator tools." },
          { title: "Account and sign-in help", body: "Where to log in and what to try if you cannot." }
        ]
      },
      {
        type: "steps",
        heading: "If you are not sure where to go",
        steps: [
          { title: "Check the FAQs", body: "Most questions about how things work are answered in one of the topic pages." },
          { title: "Ask your administrator", body: "For questions about your company's settings, assignments or results, start with whoever manages your workspace." },
          { title: "Contact support", body: "If you still need help, use the route described on the contacting support page." },
          { title: "Report what you saw", body: "If something is broken, follow the reporting-an-issue guide so the problem can be understood quickly." }
        ]
      },
      {
        type: "table",
        heading: "Which page suits which person",
        intro: "Roles differ across the platform, so the quickest route depends on why you are here.",
        columns: ["If you are", "Start with", "Then"],
        rows: [
          ["A test taker", "Assessment FAQs", "Account and sign-in help if access fails"],
          ["A learner", "Learning FAQs", "Your manager for deadlines and requirements"],
          ["A candidate", "Recruitment FAQs", "The recruiter who invited you"],
          ["A company administrator", "Platform and Master Panel FAQs", "Contacting support for product behaviour"],
          ["A platform operator", "Platform and Master Panel FAQs", "Reporting an issue with full details"],
          ["A visitor with an idea", "Feedback and suggestions", "The company contact page"]
        ]
      },
      {
        type: "checklist",
        heading: "Before you ask for help",
        intro: "A few minutes of preparation usually shortens the whole conversation.",
        items: [
          "Note whether you are an employee, a candidate, an administrator or an operator.",
          "Write down the company or recruitment drive you belong to.",
          "Check whether the question is really about a setting your company chose, such as retakes or schedules.",
          "Keep any on-screen message exactly as it appeared.",
          "Decide whether you need an answer, a fix or simply want to share an idea, because each has its own page."
        ]
      },
      {
        type: "callout",
        heading: "Ready to sign in",
        body: "The app login is at https://app.zorfly.com/log-in. Use the access your company or recruiter gave you."
      }
    ],
    faqs: [
      { q: "Who can use the help centre?", a: "Anyone. You do not need to sign in to read it." },
      { q: "Is there a phone number?", a: "No phone number is listed here. See the contacting support page for the available route." },
      { q: "Why do the answers often say to ask my administrator?", a: "Many behaviours, such as retakes, schedules and who can view results, are configured by each company. Only your administrator knows how yours is set up." },
      { q: "Does the help centre show pricing?", a: "No. Pricing and plan details are not published here. Use the company contact page to discuss them." }
    ],
    related: ["general-faqs", "account-and-sign-in-help", "contacting-support", "reporting-an-issue"],
    cta: { label: "Go to sign in", href: "https://app.zorfly.com/log-in" }
  },
  {
    slug: "general-faqs",
    title: "General FAQs",
    h1: "General questions about Zorfly",
    seoTitle: "General FAQs About Zorfly",
    description:
      "Answers to broad questions about what Zorfly is, who uses it, how workspaces stay isolated and how assessments, learning and recruitment connect.",
    eyebrow: "FAQs",
    lead:
      "Short, direct answers to the questions people ask first when they meet the platform.",
    audience: "New users, evaluators and administrators",
    intent: "Get quick answers about what Zorfly is and does",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "cards",
        heading: "The essentials",
        items: [
          { title: "What is Zorfly?", body: "A multi-tenant SaaS platform for assessing, training and recruiting talent, designed specifically as Mistake Finding Assessment Test software." },
          { title: "What mistakes can tests cover?", body: "Common workplace errors: grammatical, spelling, formatting and attention-to-detail mistakes." },
          { title: "What formats exist?", body: "From multiple-choice to practical exercises, such as identifying faults in images, documents or videos." },
          { title: "Who runs the assessments?", body: "Companies, in their own workspaces, using a shared question bank." }
        ]
      },
      {
        type: "text",
        heading: "How the pieces fit together",
        paragraphs: [
          "The platform has three connected sides. On the assessment side, companies build tests from the question bank, assign them, and rely on automated scoring, anti-cheating controls and webcam proctoring. On the learning side, a material library, learning paths, graded learning tests and practice mode support improvement. On the recruitment side, the same proctored assessments can be extended to candidates through public application links or invite-only access.",
          "What links them is the finding of capability gaps. When assessments show where specific people are weak, targeted learning materials can be sent to the right employees rather than to everyone. Reporting then ties it up with dashboards, analytics, scheduled report emails, data exports and certificates.",
          "Throughout, access is role- and permission-based, and every company has complete database-level data isolation from every other company."
        ]
      },
      {
        type: "checklist",
        heading: "Things people often want to know",
        items: [
          "Companies can build org charts to mirror their structure.",
          "Assessments can be scheduled, with automated reminders.",
          "Certifications are part of the platform.",
          "Platform operators use the Master Panel to manage tenants, plans, billing and integrations.",
          "Pricing and plan details are not listed in the help centre."
        ]
      },
      {
        type: "steps",
        heading: "A typical journey through the platform",
        intro: "Illustrative sequence only; each company configures its own version.",
        steps: [
          { title: "Set up the workspace", body: "A company works in its own isolated workspace and can build an org chart that mirrors its structure." },
          { title: "Assess", body: "Tests are drawn from the shared question bank, assigned, proctored where chosen and scored automatically." },
          { title: "Find the gaps", body: "Results highlight specific capability gaps for individual people." },
          { title: "Train", body: "Targeted learning materials go to the employees who need them, through learning paths and practice mode." },
          { title: "Report and certify", body: "Dashboards, analytics, scheduled report emails, data exports and certificates record what happened." }
        ]
      },
      {
        type: "table",
        heading: "Who typically uses what",
        columns: ["Person", "Typical contact with the platform"],
        rows: [
          ["Employee", "Takes assessments and completes assigned learning"],
          ["Assessment owner", "Builds, assigns and reviews tests"],
          ["Recruiter", "Runs recruitment drives and reads ranked results"],
          ["Candidate", "Takes an assessment through the candidate portal"],
          ["Platform operator", "Manages tenants, plans, billing and integrations in the Master Panel"]
        ]
      },
      {
        type: "callout",
        heading: "Not covered here",
        body: "For questions about what suits your organisation, or to discuss pricing and plans, contact us through the company contact page."
      }
    ],
    faqs: [
      { q: "Is Zorfly only for proofreading?", a: "No. It is mistake finding software, which includes spelling and grammar but also formatting and attention to detail in documents, images and video." },
      { q: "Can one person belong to two companies?", a: "Companies are separate isolated workspaces. Ask your administrator how access is arranged." },
      { q: "Does it replace our LMS?", a: "Zorfly focuses on assessing, training and recruiting around mistake finding rather than being a general-purpose suite." },
      { q: "What does multi-tenant mean?", a: "Many companies share one platform, but each is a separate tenant with its own isolated workspace." },
      { q: "What kinds of mistakes can a test cover?", a: "Grammatical, spelling, formatting and attention-to-detail mistakes, in formats from multiple-choice to finding faults in images, documents or videos." },
      { q: "Can assessments be used in hiring?", a: "Yes. The same proctored assessments can be extended to recruitment through public application links or invite-only access." },
      { q: "How do I sign in?", a: "Use https://app.zorfly.com/log-in with the access your company or recruiter gave you." },
      { q: "Does Zorfly have reporting?", a: "Yes: dashboards, analytics, scheduled report emails, data exports and certificates." },
      { q: "Is support built into the platform?", a: "The Master Panel includes a Servexa support integration. See the contacting support page for how to reach us." }
    ],
    related: ["assessment-faqs", "learning-faqs", "recruitment-faqs", "platform-and-master-panel-faqs"],
    cta: { label: "Contact us", href: "/company/contact" }
  },
  {
    slug: "assessment-faqs",
    title: "Assessment FAQs",
    h1: "Assessment questions answered",
    seoTitle: "Assessment FAQs: Tests, Scoring and Proctoring",
    description:
      "Common questions about taking and running assessments: the question bank, scoring, webcam proctoring, anti-cheating, retakes, results and reviews.",
    eyebrow: "FAQs",
    lead:
      "Answers for people who take tests and for those who set them up.",
    audience: "Test takers and assessment owners",
    intent: "Resolve questions about assessments, scoring and proctoring",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "steps",
        heading: "What happens in an assessment",
        steps: [
          { title: "A test is built", body: "An assessment owner draws questions from the shared question bank and arranges them with the test builder." },
          { title: "It is assigned", body: "The test is assigned to people, with scheduling and automated reminders where configured." },
          { title: "You take it", body: "Questions range from multiple-choice to practical exercises like finding faults in images, documents or videos." },
          { title: "It is scored", body: "Responses are scored automatically." },
          { title: "Results and reviews", body: "Results are available, and reviews allow a closer look at answers." }
        ]
      },
      {
        type: "text",
        heading: "Proctoring and fairness",
        paragraphs: [
          "Assessments can include anti-cheating controls and webcam proctoring. Whether a particular test uses them is decided by the company running it, so if you are unsure, check the instructions you were sent or ask the person who assigned the test.",
          "Retakes are also part of the assessment system. Whether you can retake a test, and how many times, is a setting chosen by your organisation rather than a fixed platform rule."
        ]
      },
      {
        type: "table",
        heading: "Who decides what",
        columns: ["Question", "Who decides"],
        rows: [
          ["Whether a test is proctored", "The company running it"],
          ["Whether retakes are allowed", "The company running it"],
          ["Who can see results", "The company, through roles and permissions"],
          ["When the test opens and closes", "The assessment owner, through scheduling"],
          ["What counts as a pass", "The company"]
        ]
      },
      {
        type: "cards",
        heading: "Question formats you may meet",
        intro: "Formats range from simple to practical; which ones appear depends on how the test was built.",
        items: [
          { title: "Multiple-choice", body: "Pick the answer you judge correct from the options given." },
          { title: "Faults in images", body: "Practical exercises where you identify what is wrong in a picture." },
          { title: "Faults in documents", body: "Spot spelling, grammar, formatting or attention-to-detail errors in text." },
          { title: "Faults in videos", body: "Identify mistakes shown in a video." }
        ]
      },
      {
        type: "checklist",
        heading: "Before you start a test",
        items: [
          "Read every instruction the assessment owner sent.",
          "Find out whether webcam proctoring applies and whether your device has a camera.",
          "Check your connection and close anything that could distract you.",
          "Note the opening and closing times if the test is scheduled.",
          "Know who to tell if something goes wrong."
        ]
      },
      {
        type: "text",
        heading: "For people who set tests",
        paragraphs: [
          "Assessment owners combine the question bank, the test builder, assignments, auto-scoring, proctoring, retakes, results and reviews. A good habit is to tell test takers in advance what the test covers, whether it is proctored and whether retakes are allowed, since those choices are yours and people cannot guess them.",
          "When reading results, remember that automated scoring gives a consistent first view, while reviews let a person look more closely at individual answers before drawing conclusions."
        ]
      },
      {
        type: "callout",
        heading: "Trouble during a test",
        body: "If something fails mid-test, note what you saw and tell the person who assigned it. See the reporting-an-issue page for what to include."
      }
    ],
    faqs: [
      { q: "Is scoring done by a person?", a: "Scoring is automated. Reviews allow people to look at answers more closely." },
      { q: "Can I see why I lost marks?", a: "Whether you see detail depends on how your company shares results and reviews." },
      { q: "Do I need a webcam?", a: "Only if your assessment uses webcam proctoring. The instructions should say." },
      { q: "Where do the questions come from?", a: "Assessment owners draw them from a shared question bank and arrange them with the test builder." },
      { q: "What kinds of questions are there?", a: "Multiple-choice and practical exercises, such as identifying faults in images, documents or videos." },
      { q: "Can I retake a test?", a: "Retakes are part of the system, but whether they are allowed is decided by your organisation." },
      { q: "Who decides the pass mark?", a: "The company running the assessment." },
      { q: "Can tests be scheduled?", a: "Yes. Assessments can be scheduled, with automated reminders." },
      { q: "What if my test fails to load?", a: "Note what you saw, tell the assessment owner and see the reporting-an-issue page." }
    ],
    related: ["general-faqs", "learning-faqs", "reporting-an-issue", "account-and-sign-in-help"],
    cta: { label: "Sign in to the app", href: "https://app.zorfly.com/log-in" }
  },
  {
    slug: "learning-faqs",
    title: "Learning FAQs",
    h1: "Learning questions answered",
    seoTitle: "Learning FAQs: Paths, Materials and Practice Mode",
    description:
      "Answers about the learning side: the material library, learning paths, graded learning tests, practice mode and how individual progress is tracked.",
    eyebrow: "FAQs",
    lead:
      "How learning connects to assessment, and what to expect if learning has been assigned to you.",
    audience: "Learners, managers and learning administrators",
    intent: "Understand how learning materials, paths and practice work",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "text",
        heading: "Why you may have been given learning",
        paragraphs: [
          "Assessments can highlight specific capability gaps, and that helps deliver targeted learning materials to the right employees. If you have been assigned learning, it is usually because an assessment or your manager indicated a particular area to strengthen, not because everyone is receiving the same programme.",
          "The learning side of the platform has a material library, learning paths, graded learning tests, practice mode and individual progress tracking. Each has a distinct role, explained below."
        ]
      },
      {
        type: "cards",
        heading: "The learning pieces",
        items: [
          { title: "Material library", body: "Where learning content is kept so it can be assigned or placed in paths." },
          { title: "Learning paths", body: "An ordered route through learning items toward an outcome." },
          { title: "Graded learning tests", body: "Scored checks that show whether learning has landed." },
          { title: "Practice mode", body: "A way to rehearse without the pressure of a formal result." },
          { title: "Progress tracking", body: "Individual progress is tracked so learners and managers can see how far along each person is." }
        ]
      },
      {
        type: "checklist",
        heading: "Tips for learners",
        items: [
          "Do the practice before the graded test.",
          "Work through a path in order.",
          "Ask your manager if the purpose of an item is unclear.",
          "Treat missed items as information about where to focus."
        ]
      },
      {
        type: "steps",
        heading: "A sensible way to work through assigned learning",
        steps: [
          { title: "Read the assignment", body: "Find out what you were given and who assigned it." },
          { title: "Open the material", body: "Items come from the material library, either alone or as part of a learning path." },
          { title: "Rehearse in practice mode", body: "Use practice to find what you still miss without a formal result." },
          { title: "Take the graded learning test", body: "This is the scored check that shows whether the learning has landed." },
          { title: "Review your progress", body: "Individual progress tracking shows where you are and what is left." }
        ]
      },
      {
        type: "table",
        heading: "Practice mode compared with graded tests",
        columns: ["Aspect", "Practice mode", "Graded learning test"],
        rows: [
          ["Purpose", "Rehearsal", "Checking that learning has landed"],
          ["Pressure", "Lower, no formal result", "A scored outcome"],
          ["Best used", "Before the graded test", "After working through the material"]
        ]
      },
      {
        type: "text",
        heading: "For managers and learning administrators",
        paragraphs: [
          "Because assessments highlight specific capability gaps, you can send targeted learning materials to the right employees instead of enrolling everyone. This keeps learning relevant and spares people from content they do not need.",
          "Individual progress tracking gives you a view of how far each person has come. Treat it as a conversation starter rather than a verdict, and check which roles and permissions allow you to view it."
        ]
      },
      {
        type: "callout",
        heading: "Settings belong to your company",
        body: "Deadlines, whether learning is required and who can see your progress are decided by your organisation. Ask your administrator for specifics."
      }
    ],
    faqs: [
      { q: "Is practice mode graded?", a: "Practice mode is for rehearsing. Graded checks are the graded learning tests." },
      { q: "Can managers see my progress?", a: "Progress is tracked individually. Who can view it depends on roles and permissions set by your company." },
      { q: "Where do I find learning guidance?", a: "The resources section has a guide to designing learning paths." },
      { q: "Why was I assigned this learning?", a: "Usually because an assessment or your manager pointed to a specific area to strengthen." },
      { q: "What is a learning path?", a: "An ordered route through learning items toward an outcome." },
      { q: "What is the material library?", a: "The place where learning content is kept so it can be assigned or placed in paths." },
      { q: "Do I have to finish by a deadline?", a: "Deadlines and whether learning is required are set by your organisation." },
      { q: "Does learning connect to assessments?", a: "Yes. Capability gaps found in assessments help deliver targeted materials to the right employees." },
      { q: "Can I repeat practice mode?", a: "Practice mode exists for rehearsal. Any limits are set by your company." }
    ],
    related: ["assessment-faqs", "general-faqs", "feedback-and-suggestions", "contacting-support"],
    cta: { label: "See learning", href: "/learning" }
  },
  {
    slug: "recruitment-faqs",
    title: "Recruitment FAQs",
    h1: "Recruitment questions answered",
    seoTitle: "Recruitment FAQs for Candidates and Recruiters",
    description:
      "Answers for candidates and recruiters: recruitment drives, public application links, invite-only access, the candidate portal and ranked results.",
    eyebrow: "FAQs",
    lead:
      "Clear answers for people invited to take an assessment as part of a hiring process, and for those running one.",
    audience: "Candidates and recruiters",
    intent: "Understand how recruitment drives and candidate assessments work",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "text",
        heading: "For candidates",
        paragraphs: [
          "If a company has asked you to take an assessment, it is likely part of a recruitment drive. The same proctored assessments companies use internally can be extended to recruitment, and you may have arrived through a public application link or through an invitation. Candidates use a candidate portal.",
          "The assessment looks for attention to detail: errors in spelling, grammar and formatting, and sometimes faults in images, documents or videos. Read the instructions sent by the company carefully, since details such as proctoring and timing are set by them.",
          "Questions about the hiring decision, timelines or next steps belong with the recruiter rather than with support, because they are the ones who make those decisions."
        ]
      },
      {
        type: "cards",
        heading: "For recruiters",
        items: [
          { title: "Recruitment drives", body: "A drive groups candidates taking an assessment for a particular hiring effort." },
          { title: "Public application links", body: "Open the assessment to people you have not individually invited." },
          { title: "Invite-only access", body: "Restrict access to those you invite." },
          { title: "Ranked results", body: "Candidates are ranked by results to help you order your review." }
        ]
      },
      {
        type: "checklist",
        heading: "Candidate readiness",
        items: [
          "Read the full invitation.",
          "Check your device and connection beforehand.",
          "Find out whether webcam proctoring is used.",
          "Choose a quiet place.",
          "Note who to contact if something goes wrong."
        ]
      },
      {
        type: "table",
        heading: "Public link or invite only",
        columns: ["Access type", "Who can take part", "Typical reason to choose it"],
        rows: [
          ["Public application link", "Anyone who has the link", "Reaching people you have not individually invited"],
          ["Invite-only access", "Only people the recruiter invites", "Keeping a drive restricted to a known group"]
        ]
      },
      {
        type: "steps",
        heading: "How a drive usually runs",
        intro: "The details are chosen by each recruiting company.",
        steps: [
          { title: "The drive is created", body: "A recruiter sets up a recruitment drive for a hiring effort." },
          { title: "Candidates are given access", body: "Through a public application link or an invitation." },
          { title: "Candidates take the assessment", body: "They use the candidate portal, with proctoring where the company chose it." },
          { title: "Results are ranked", body: "Ranked results help the recruiter order their review." },
          { title: "The company decides", body: "Hiring decisions and next steps stay with the recruiting company." }
        ]
      },
      {
        type: "callout",
        heading: "Rankings are a guide",
        body: "Ranked results help organise review, but hiring decisions rest with the recruiting company and should consider other evidence too."
      }
    ],
    faqs: [
      { q: "Who sees my results?", a: "The company that invited you decides, through its roles and permissions." },
      { q: "Do I need an account?", a: "You will use the candidate portal. The instructions you were sent explain how to get in." },
      { q: "Can I retake it?", a: "That is up to the company running the drive." },
      { q: "Is my assessment proctored?", a: "Proctored assessments can be used in recruitment, but whether yours is depends on the company. Check your invitation." },
      { q: "What is a public application link?", a: "A link that opens the assessment to people who were not individually invited." },
      { q: "What is invite-only access?", a: "Access restricted to the people the recruiter invites." },
      { q: "Will I be ranked against others?", a: "Ranked results are part of recruitment, used by the company to order its review." },
      { q: "Who do I ask about the outcome?", a: "The recruiter, since hiring decisions and timelines are theirs." },
      { q: "What should I do if my link fails?", a: "Tell the recruiter, then see account and sign-in help and the reporting-an-issue page." }
    ],
    related: ["assessment-faqs", "account-and-sign-in-help", "contacting-support", "general-faqs"],
    cta: { label: "See recruitment", href: "/recruitment" }
  },
  {
    slug: "platform-and-master-panel-faqs",
    title: "Platform and Master Panel FAQs",
    h1: "Platform and Master Panel questions answered",
    seoTitle: "Platform and Master Panel FAQs",
    description:
      "Answers on workspaces, data isolation, roles and permissions, and how platform operators use the Master Panel for tenants, plans, billing and integrations.",
    eyebrow: "FAQs",
    lead:
      "Questions about how the platform is structured and what operators can do from the Master Panel.",
    audience: "Company administrators and platform operators",
    intent: "Understand workspaces, access control and the Master Panel",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "cards",
        heading: "Platform foundations",
        items: [
          { title: "Multi-tenant", body: "Many companies use the same platform, each as a tenant." },
          { title: "Isolated workspaces", body: "Each company works in a fully isolated workspace." },
          { title: "Database-level isolation", body: "Every company has complete database-level data isolation." },
          { title: "Role and permission based access", body: "What each user can see and do depends on their role and permissions." },
          { title: "Org charts", body: "Companies can build org charts to reflect their structure." }
        ]
      },
      {
        type: "text",
        heading: "What the Master Panel is",
        paragraphs: [
          "The Master Panel is where platform operators manage the platform itself rather than any single company's tests. From it, operators manage tenants (the companies), plans, billing and integrations. The integrations area includes email, AI, audit logs and the Servexa support integration.",
          "Ordinary company users never need it. Their work, from building tests to reading results, happens inside their own workspace. If you are a company administrator and something seems to need an operator, say so when you contact support."
        ]
      },
      {
        type: "table",
        heading: "Who does what",
        columns: ["Task", "Where it happens"],
        rows: [
          ["Build and assign tests", "Company workspace"],
          ["Review results and reports", "Company workspace"],
          ["Manage companies and plans", "Master Panel"],
          ["Handle billing", "Master Panel"],
          ["Configure integrations", "Master Panel"],
          ["Review audit logs", "Master Panel"]
        ]
      },
      {
        type: "steps",
        heading: "When a company administrator needs an operator",
        steps: [
          { title: "Try the workspace first", body: "Most tasks, such as roles, assignments and reports, happen inside your own workspace." },
          { title: "Identify what is operator-level", body: "Items like tenant setup, plans, billing or integrations sit in the Master Panel." },
          { title: "Gather details", body: "Note your company name, what you tried and what you saw." },
          { title: "Contact support", body: "Follow the contacting support page and say that an operator may be needed." }
        ]
      },
      {
        type: "checklist",
        heading: "Good habits for administrators",
        items: [
          "Review who holds which role and what permissions each role carries.",
          "Keep your org chart aligned with how your organisation really works.",
          "Remove access for people who no longer need it.",
          "Tell test takers about proctoring and retake settings before they start.",
          "Know who your platform operator contact is."
        ]
      },
      {
        type: "callout",
        heading: "Plans and pricing",
        body: "Plan details and pricing are not published in the help centre. Contact us to discuss what suits your organisation."
      }
    ],
    faqs: [
      { q: "Can another company see our data?", a: "No. Every company has complete database-level data isolation." },
      { q: "Who controls who can see results?", a: "Your company, through role- and permission-based access." },
      { q: "Is Servexa the only integration?", a: "The support integration with Servexa is the one named here. Others are discussed on request." },
      { q: "What does multi-tenant mean?", a: "Many companies share one platform, each as a separate tenant." },
      { q: "Can companies build an org chart?", a: "Yes. Companies can build org charts to reflect their structure." },
      { q: "What can operators manage in the Master Panel?", a: "Tenants, plans, billing and integrations, including email, AI, audit logs and the Servexa support integration." },
      { q: "Do ordinary users use the Master Panel?", a: "No. Company users work inside their own workspace." },
      { q: "Where are audit logs?", a: "Audit logs are among the areas operators manage in the Master Panel." },
      { q: "Where do I find plan prices?", a: "They are not published here. Contact us to discuss." }
    ],
    related: ["general-faqs", "contacting-support", "account-and-sign-in-help", "reporting-an-issue"],
    cta: { label: "See the Master Panel", href: "/master-panel" }
  },
  {
    slug: "account-and-sign-in-help",
    title: "Account and sign-in help",
    h1: "Account and sign-in help",
    seoTitle: "Account and Sign-In Help",
    description:
      "Where to log in to the Zorfly app at app.zorfly.com, what to check if you cannot sign in, and who to ask about access, roles and invitations.",
    eyebrow: "Account help",
    lead:
      "Signing in happens at one address. If it does not work as expected, these checks usually point to the cause.",
    audience: "Employees, candidates and administrators",
    intent: "Find where to log in and what to check if sign-in fails",
    source: "verified",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "Where to sign in",
        paragraphs: [
          "The login page for the app is https://app.zorfly.com/log-in. Use the access that your company or recruiter provided. Your access depends on your role and permissions, so what you see after signing in may differ from a colleague with another role.",
          "This page does not describe account recovery steps, since they are not documented here. If you are locked out or your credentials are not accepted, the next step is to ask your company administrator or to contact support."
        ]
      },
      {
        type: "steps",
        heading: "If you cannot sign in",
        steps: [
          { title: "Check the address", body: "Confirm you are on https://app.zorfly.com/log-in and not on a look-alike page." },
          { title: "Check your invitation", body: "Make sure you are using the access that was sent to you, and that it was meant for you." },
          { title: "Ask your administrator", body: "They can confirm that your access exists and that your role is set up." },
          { title: "Note what happened", body: "Write down what you saw, including any message shown on screen." },
          { title: "Contact support", body: "Follow the contacting support page and share what you noted." }
        ]
      },
      {
        type: "checklist",
        heading: "Staying safe",
        items: [
          "Only enter credentials on the official login address.",
          "Do not share your access with colleagues.",
          "Tell your administrator if you suspect someone else used your access.",
          "Sign out on shared devices."
        ]
      },
      {
        type: "text",
        heading: "Why what you see can differ from a colleague",
        paragraphs: [
          "Zorfly is multi-tenant, so every company works in its own isolated workspace, and inside it access is role- and permission-based. An administrator, an assessment owner, a learner and a recruiter can all sign in at the same address and still see quite different things.",
          "If something you expect is missing after you sign in, that is usually a question about your role rather than a fault. Ask your administrator what your role includes before assuming something is broken, and mention the answer if you later contact support.",
          "Candidates in a recruitment drive have a narrower experience by design: they come in to take their assessment through the candidate portal, not to administer anything."
        ]
      },
      {
        type: "table",
        heading: "Who to ask for what",
        columns: ["Situation", "Who can help"],
        rows: [
          ["Your access does not exist or the role looks wrong", "Your company administrator"],
          ["A recruitment invitation does not work", "The recruiter who invited you"],
          ["Credentials are not accepted", "Your administrator, then support"],
          ["You suspect someone else used your access", "Your administrator straight away"],
          ["The page looks unfamiliar or suspicious", "Support, after leaving the page"]
        ]
      },
      {
        type: "cards",
        heading: "Common causes to rule out",
        items: [
          { title: "Wrong address", body: "A look-alike or outdated link instead of the official login page." },
          { title: "Wrong access", body: "Using details meant for another person, role or company." },
          { title: "Access not yet set up", body: "Your administrator may not have created or finished your access." },
          { title: "Role limits", body: "You can sign in but cannot see a feature because your role does not include it." }
        ]
      },
      {
        type: "callout",
        heading: "Candidates",
        body: "If you are taking a recruitment assessment, follow the instructions in your invitation. If they do not work, ask the recruiter who invited you."
      }
    ],
    faqs: [
      { q: "Why can I not see a feature my colleague can?", a: "Access is role- and permission-based. Ask your administrator about your role." },
      { q: "Who creates my access?", a: "Your company's administrators or, for recruitment, the recruiting company." },
      { q: "What is the login address?", a: "https://app.zorfly.com/log-in" },
      { q: "Are recovery steps described here?", a: "No. Ask your administrator or contact support." },
      { q: "Can I share my access with a colleague?", a: "No. Access is tied to roles and permissions for each person." },
      { q: "Do candidates use the same login?", a: "Candidates use a candidate portal and should follow their invitation." },
      { q: "What should I tell support?", a: "What you were doing, what you saw and any message shown on screen." }
    ],
    related: ["contacting-support", "reporting-an-issue", "general-faqs", "platform-and-master-panel-faqs"],
    cta: { label: "Go to sign in", href: "https://app.zorfly.com/log-in" }
  },
  {
    slug: "contacting-support",
    title: "Contacting support",
    h1: "How to contact support",
    seoTitle: "Contacting Zorfly Support",
    description:
      "How to reach Zorfly support, what the Servexa support integration is for, who to ask first and how to get a faster answer to your question.",
    eyebrow: "Support",
    lead:
      "Know who to ask first, and prepare what you will say, and you will usually get an answer sooner.",
    audience: "Anyone needing help from the Zorfly team",
    intent: "Find out how to get in touch for help",
    source: "verified",
    layout: "workflow",
    blocks: [
      {
        type: "text",
        heading: "How support works",
        paragraphs: [
          "Zorfly's Master Panel includes a Servexa support integration, which is how support is connected into the platform. This page does not list a phone number or an email address. For general enquiries, the company contact page is the right starting point.",
          "Many questions are best answered closer to home. If your question is about your company's settings, such as retake rules, schedules, who sees results or why a test was assigned, your workspace administrator will know more than anyone else."
        ]
      },
      {
        type: "steps",
        heading: "Getting help in order",
        steps: [
          { title: "Search the help centre", body: "A topic FAQ may answer the question straight away." },
          { title: "Ask your administrator", body: "For company-specific settings, they are the first contact." },
          { title: "Prepare your details", body: "Gather what you were doing, what happened and what you expected." },
          { title: "Contact us", body: "Use the company contact page for general enquiries." },
          { title: "Follow up with new information", body: "If you find more details, add them to the same conversation." }
        ]
      },
      {
        type: "table",
        heading: "Who to ask",
        columns: ["Topic", "First contact"],
        rows: [
          ["Test schedule or rules", "Your assessment owner"],
          ["Access and roles", "Your workspace administrator"],
          ["Hiring decisions", "The recruiter"],
          ["Product behaviour that looks wrong", "Support"],
          ["Plans and pricing", "The company contact page"]
        ]
      },
      {
        type: "cards",
        heading: "Different needs, different routes",
        items: [
          { title: "A how-to question", body: "Try the topic FAQs first, since they cover assessments, learning, recruitment and the platform." },
          { title: "Something seems broken", body: "Follow the reporting-an-issue page so the details are complete." },
          { title: "An idea", body: "Use the feedback and suggestions page." },
          { title: "A sales or planning question", body: "Use the company contact page to discuss plans and what suits your organisation." }
        ]
      },
      {
        type: "text",
        heading: "What support cannot decide for you",
        paragraphs: [
          "Support can explain how the platform behaves, but it does not make decisions that belong to your organisation. Whether a retake is allowed, what counts as a pass, who sees results and which learning is mandatory are company choices.",
          "In recruitment, hiring outcomes belong to the recruiter. Asking the right person first saves time, and support can then focus on anything that looks like genuine product behaviour."
        ]
      },
      {
        type: "checklist",
        heading: "Make your message easy to answer",
        items: [
          "Say who you are and which company or drive you belong to.",
          "Describe the problem in a few plain sentences.",
          "Say when it happened.",
          "Mention what you have already tried.",
          "Attach a description of any message you saw on screen."
        ]
      }
    ],
    faqs: [
      { q: "Is there a support phone line?", a: "No phone number is listed. Use the company contact page." },
      { q: "Can I get help with a sign-in problem?", a: "Yes. See account and sign-in help first, then contact support if needed." },
      { q: "What is the Servexa support integration?", a: "A support integration managed from the Master Panel, which connects support into the platform." },
      { q: "Is there a support email address listed?", a: "No. Use the company contact page." },
      { q: "Who answers questions about my test rules?", a: "Your assessment owner, since those rules are set by your company." },
      { q: "Can support promise a response time?", a: "No response times are stated here." }
    ],
    related: ["reporting-an-issue", "account-and-sign-in-help", "feedback-and-suggestions", "overview"],
    cta: { label: "Contact us", href: "/company/contact" }
  },
  {
    slug: "reporting-an-issue",
    title: "Reporting an issue",
    h1: "How to report an issue so it can be fixed",
    seoTitle: "How to Report an Issue: What to Include",
    description:
      "What to include when you report a problem: who you are, what you did, what happened, what you expected, when it occurred and what you saw on screen.",
    eyebrow: "Support",
    lead:
      "A good report lets someone understand a problem without asking you ten follow-up questions. These are the details that matter most.",
    audience: "Users who have met a problem or unexpected behaviour",
    intent: "Know what information to include when reporting an issue",
    source: "verified",
    layout: "guide",
    blocks: [
      {
        type: "checklist",
        heading: "What to include",
        items: [
          "Your company or recruitment drive, so the right workspace can be found.",
          "Your role: employee, candidate, administrator or operator.",
          "The page or task you were on, such as taking a test or reading a report.",
          "The steps you took before the problem appeared.",
          "What happened and what you expected instead.",
          "The date and approximate time.",
          "Any message shown on screen, copied as exactly as you can.",
          "Your browser and device, in general terms.",
          "Whether it happens every time or only sometimes."
        ]
      },
      {
        type: "text",
        heading: "Why the detail matters",
        paragraphs: [
          "The platform is multi-tenant, and each company works in its own isolated workspace with role- and permission-based access. That means a problem can depend on which company you belong to and what your role allows. Without that context, a report like it does not work forces the reader to guess.",
          "Describe what you saw rather than what you think caused it. Your guess may be right, but the raw observation is the part that cannot be reconstructed later."
        ]
      },
      {
        type: "steps",
        heading: "Reporting well",
        steps: [
          { title: "Pause and note", body: "As soon as the problem appears, write down what you see before you click away." },
          { title: "Try once more", body: "Repeat the action once, if safe, to see whether it recurs. Do not retry high-stakes steps like submitting a test repeatedly." },
          { title: "Tell the right person", body: "If it affects an assessment, tell the assessment owner. Then use the contacting support page for the product itself." },
          { title: "Stay available", body: "Be ready to answer follow-up questions." }
        ]
      },
      {
        type: "table",
        heading: "Weak report and strong report",
        columns: ["Weak", "Stronger"],
        rows: [
          ["It does not work", "The Submit button on my assigned test did nothing after I clicked it"],
          ["Error", "A message appeared reading as exactly as copied from the screen"],
          ["Yesterday sometime", "The date and approximate time it happened"],
          ["Broken for everyone", "It happened to me; I do not know if others are affected"]
        ]
      },
      {
        type: "cards",
        heading: "Who needs to know first",
        items: [
          { title: "During a live assessment", body: "Tell the assessment owner so they can decide how to handle your attempt." },
          { title: "During a recruitment drive", body: "Tell the recruiter as well as support." },
          { title: "With reports or data", body: "Tell your workspace administrator, who knows who can see what." },
          { title: "With platform setup", body: "Mention that an operator may be needed, since tenants, plans and integrations are managed in the Master Panel." }
        ]
      },
      {
        type: "callout",
        heading: "Never share secrets",
        body: "Do not include passwords or other private credentials in a report. Describe the problem without them."
      }
    ],
    faqs: [
      { q: "Should I report during a live test?", a: "Tell your assessment owner immediately, then submit a fuller report afterwards." },
      { q: "Does a screenshot help?", a: "A description of the screen helps. Make sure it contains nothing private before sharing." },
      { q: "What if the problem only happens sometimes?", a: "Say so, and note when it did and did not happen." },
      { q: "Should I include my role?", a: "Yes. Access is role- and permission-based, so your role affects what you should see." },
      { q: "Is a feature request an issue?", a: "No. Use the feedback and suggestions page for ideas." },
      { q: "Do I need technical knowledge?", a: "No. Plain description of what you saw is enough." }
    ],
    related: ["contacting-support", "account-and-sign-in-help", "assessment-faqs", "feedback-and-suggestions"],
    cta: { label: "Contact us", href: "/company/contact" }
  },
  {
    slug: "feedback-and-suggestions",
    title: "Feedback and suggestions",
    h1: "Share feedback and suggestions",
    seoTitle: "Send Feedback and Suggestions",
    description:
      "How to share ideas, praise and criticism about the platform or this website, and how to make a suggestion specific enough to be useful.",
    eyebrow: "Feedback",
    lead:
      "Good products are shaped by the people who use them. Here is how to make your feedback count.",
    audience: "Users, administrators and visitors with ideas or concerns",
    intent: "Know how to send useful feedback or product suggestions",
    source: "verified",
    layout: "usecase",
    blocks: [
      {
        type: "text",
        heading: "We want to hear it",
        paragraphs: [
          "Feedback comes in several kinds. You might like something and want it to stay. You might find a step confusing, or have an idea for something that would suit your assessment, learning or recruitment work. You might notice that this website says something unclear. All of these are useful.",
          "Feedback is not the same as a problem report. If something is broken or not working as expected, use the reporting-an-issue page, which asks for the details needed to investigate. Use this page for suggestions and general impressions."
        ]
      },
      {
        type: "cards",
        heading: "Kinds of feedback",
        items: [
          { title: "Ideas", body: "Something you wish the platform did, or did differently." },
          { title: "Friction", body: "A task that felt harder than it should have." },
          { title: "Content", body: "Something on this website that was unclear, missing or wrong." },
          { title: "Praise", body: "What worked well, so it can be protected." }
        ]
      },
      {
        type: "steps",
        heading: "Making a suggestion that helps",
        steps: [
          { title: "Start with the situation", body: "Describe what you were trying to do and why." },
          { title: "Describe the difficulty", body: "Say what got in the way or what was missing." },
          { title: "Offer your idea", body: "Suggest a change if you have one, but keep the problem in view." },
          { title: "Say how it affects you", body: "Explain how often it comes up and whom it affects." },
          { title: "Send it", body: "Use the company contact page." }
        ]
      },
      {
        type: "text",
        heading: "Writing feedback that can be acted on",
        paragraphs: [
          "Specific feedback travels further than general feedback. Saying the test builder was confusing is hard to use; saying which task you were attempting, where you hesitated and what you expected to find gives a reader something to work with.",
          "Say who you are in broad terms, such as an administrator, a learner or a candidate, because the same feature feels different from each side. Keep the message focused on one idea so it is easy to understand and discuss."
        ]
      },
      {
        type: "table",
        heading: "Feedback or problem report",
        columns: ["You want to say", "Use"],
        rows: [
          ["Something is not working", "Reporting an issue"],
          ["I wish it did this", "Feedback and suggestions"],
          ["This page on the website is unclear", "Feedback and suggestions"],
          ["I cannot sign in", "Account and sign-in help"]
        ]
      },
      {
        type: "checklist",
        heading: "Ideas worth sending from each side of the platform",
        items: [
          "Assessment: how tests were built, taken, scored or reviewed.",
          "Learning: how paths, materials, practice mode or progress tracking felt in use.",
          "Recruitment: the candidate portal experience or how drives were run.",
          "Reporting: whether dashboards, exports or certificates gave you what you needed.",
          "Help centre: topics you searched for and did not find."
        ]
      },
      {
        type: "callout",
        heading: "What to expect",
        body: "We read suggestions with interest, but we cannot promise that any idea will be built or give timelines. Thank you for taking the time."
      }
    ],
    faqs: [
      { q: "Can I suggest a new help topic?", a: "Yes. Tell us what you were looking for and could not find." },
      { q: "Will I get a reply?", a: "We cannot promise an individual reply to every suggestion." },
      { q: "Where do I report a bug?", a: "Use the reporting-an-issue page." },
      { q: "Can I give feedback about this website?", a: "Yes. Say which page and what was unclear, missing or wrong." },
      { q: "Should I include personal details in feedback?", a: "Only what is needed. Never include passwords." },
      { q: "Can I send praise?", a: "Yes. Knowing what works helps protect it." }
    ],
    related: ["contacting-support", "reporting-an-issue", "general-faqs", "overview"],
    cta: { label: "Contact us", href: "/company/contact" }
  }
];
