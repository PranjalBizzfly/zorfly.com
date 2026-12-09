import type { PageContent } from "../types";

export const pages: PageContent[] = [
  {
    slug: "overview",
    title: "Proctoring overview",
    h1: "Proctoring for Mistake Finding Assessments",
    seoTitle: "Online Assessment Proctoring Overview | Zorfly",
    description:
      "See how Zorfly supports proctored assessments with webcam proctoring and anti-cheating controls, and find guides for employees, candidates and certifications.",
    eyebrow: "Proctoring",
    lead:
      "Zorfly combines webcam proctoring and anti-cheating controls with automated scoring so that results from mistake finding tests can be trusted. This hub introduces the capabilities and the guidance that surrounds them.",
    audience: "HR leads, assessment owners, recruiters and training managers evaluating proctored testing",
    intent: "Understand what proctoring means in Zorfly and where to read more",
    source: "verified",
    layout: "feature",
    blocks: [
      {
        type: "text",
        heading: "What proctoring means here",
        paragraphs: [
          "Proctoring is the practice of supervising an assessment so that the result reflects what the person taking it can actually do. In Zorfly, which is built as Mistake Finding Assessment Test software, proctoring sits alongside the test builder, the shared question bank, automated scoring, retakes and results review.",
          "The platform provides webcam proctoring and anti-cheating controls. Which controls you switch on, and how strictly you apply them, is a decision for your company or the operator who manages your workspace. This section explains the options at the level the product supports and adds general advice that applies to any proctored programme.",
          "A test that asks someone to spot grammatical, spelling, formatting or attention-to-detail mistakes is easy to share and easy to look up. Proctoring exists to protect the value of those scores when the outcome matters.",
        ],
      },
      {
        type: "cards",
        heading: "What this section covers",
        intro: "Pages are grouped by the job you are trying to do.",
        items: [
          { title: "The capabilities", body: "Read about webcam proctoring and anti-cheating controls, and how proctored sessions and results are reviewed." },
          { title: "Use cases", body: "Guides for employee assessments, recruitment through public application links, certifications and scheduled assessments." },
          { title: "People and trust", body: "Preparing candidates, being transparent about monitoring, fairness, and communicating the programme to employees." },
          { title: "Planning and policy", body: "A setup checklist, a policy outline, question design that reduces cheating incentives, and guidance on retakes." },
        ],
      },
      {
        type: "checklist",
        heading: "Where proctoring fits in a Zorfly programme",
        items: [
          "Assessments are built from the shared question bank with the test builder.",
          "Proctoring and anti-cheating controls apply to the assessments you choose to protect.",
          "Automated scoring produces results without manual marking.",
          "Retakes, results and reviews let you handle exceptions and follow-up.",
          "The same proctored assessments can be extended to recruitment through public application links.",
        ],
      },
      {
        type: "callout",
        heading: "Honesty about scope",
        body:
          "These pages describe proctoring in general terms. Detailed behaviour of individual controls, retention of any captured material and exact configuration options are agreed with your company or operator, so contact us if you need specifics for your own evaluation.",
      },
      {
        type: "text",
        heading: "A sensible starting point",
        paragraphs: [
          "If you are new to the topic, read why proctoring matters, then the setup checklist, then the page that matches your use case. If you already know you need it, start with webcam proctoring and anti-cheating controls.",
          "Whichever route you take, plan the human side early. People who understand what is monitored and why are far more likely to accept the process and to treat the results as fair.",
        ],
      },
    ],
    faqs: [
      { q: "Does Zorfly include proctoring?", a: "Yes. Zorfly provides webcam proctoring and anti-cheating controls as part of its assessment capabilities." },
      { q: "Is proctoring required for every test?", a: "Not as a general rule. You decide which assessments warrant it based on the stakes involved." },
      { q: "Can proctoring be used for job applicants?", a: "Yes. The same proctored assessments can be extended to recruitment via public application links." },
    ],
    related: ["webcam-proctoring", "anti-cheating-controls", "why-proctoring-matters", "proctoring-setup-checklist"],
    cta: { label: "Talk to us about proctoring", href: "/company/contact" },
  },
  {
    slug: "webcam-proctoring",
    title: "Webcam proctoring",
    h1: "Webcam proctoring for online assessments",
    seoTitle: "Webcam Proctoring for Online Tests | Zorfly",
    description:
      "Learn what webcam proctoring is for in Zorfly assessments, when to use it, and how to introduce it to test takers without damaging trust or completion.",
    eyebrow: "Proctoring capability",
    lead:
      "Webcam proctoring is one of the supervision options Zorfly provides for assessments that need extra assurance. It works best when it is used selectively and explained clearly.",
    audience: "Assessment owners deciding whether to use webcam proctoring",
    intent: "Understand webcam proctoring and when it is worth using",
    source: "verified",
    layout: "feature",
    blocks: [
      {
        type: "text",
        heading: "What webcam proctoring is",
        paragraphs: [
          "Webcam proctoring uses the test taker's webcam to supervise an online assessment remotely, standing in for the invigilator who would walk the room at an in-person exam. Zorfly lists it among its assessment capabilities, alongside automated scoring and anti-cheating controls.",
          "This page deliberately stays at the level of what is verified: the capability exists and is part of the platform. Specifics such as what is captured, how long anything is kept and who can see it are configuration and policy matters that should be confirmed with your company or operator before you commit to a rollout.",
        ],
      },
      {
        type: "cards",
        heading: "When webcam proctoring makes sense",
        items: [
          { title: "High-stakes decisions", body: "Hiring shortlists, certification awards and role eligibility rest on the score, so the score needs to be credible." },
          { title: "Remote or unsupervised settings", body: "When nobody is physically present, a supervision layer replaces the room invigilator." },
          { title: "Public application links", body: "Open recruitment links reach people you have not met, which raises the value of identity-related assurance." },
          { title: "Credential programmes", body: "A certificate is only as respected as the process that earned it." },
        ],
      },
      {
        type: "text",
        heading: "When it may be unnecessary",
        paragraphs: [
          "Not every assessment deserves it. Low-stakes practice, self-development checks and informal team exercises often do better without monitoring, because the point is learning rather than ranking. Using supervision everywhere can make people anxious and can lower participation.",
          "A useful test is to ask what would happen if a score were inflated. If the answer is that someone gets a job, a certificate or a promotion they should not have, supervision is justified. If the answer is that a learner misses a chance to find a gap, it probably is not.",
        ],
      },
      {
        type: "checklist",
        heading: "Before you switch it on",
        items: [
          "Decide which assessments genuinely need it and write down why.",
          "Confirm with your operator exactly how the feature behaves in your workspace.",
          "Tell takers in advance what to expect, in plain language.",
          "Offer a clear route for people who have device or access difficulties.",
          "Agree who reviews sessions and how concerns are handled.",
        ],
      },
      {
        type: "steps",
        heading: "Introducing it to takers",
        intro: "Advice on communication, based on general practice rather than a product feature.",
        steps: [
          { title: "Lead with the reason", body: "Open the message with why the assessment is supervised, such as a shortlist or a credential depending on the result." },
          { title: "Describe the experience", body: "Say that a webcam will be used during the session and what the taker needs to have ready, as confirmed with your operator." },
          { title: "Offer a test run", body: "Where practical, let people check their camera and surroundings before the real attempt so surprises happen early." },
          { title: "Name a person", body: "Give a contact for anyone whose device, home situation or health makes the requirement difficult." },
        ],
      },
      {
        type: "text",
        heading: "Common mistakes to avoid",
        paragraphs: [
          "The most frequent error is turning supervision on for every assessment because it is available. That multiplies support requests and review work without improving any decision that matters.",
          "A second error is promising more than the feature can deliver. Webcam supervision supports confidence in a result; it does not prove honesty, and your communication to leadership and takers should not suggest otherwise.",
          "A third is neglecting the review step. If nobody is responsible for looking at concerns, the supervision becomes decoration. Decide who reviews, how quickly, and by what standard before the first taker starts.",
        ],
      },
      {
        type: "callout",
        heading: "Pair it with good design",
        body:
          "Webcam supervision does not replace well-built questions. Combine it with varied mistake finding items and the other anti-cheating controls for a layered approach.",
      },
    ],
    faqs: [
      { q: "Is webcam proctoring the only way to protect a test?", a: "No. It is one layer. Anti-cheating controls and careful question design contribute as well." },
      { q: "Do all takers need a webcam?", a: "If you enable it for an assessment, takers will need a working webcam. Tell them before the test day." },
      { q: "Can I choose which tests use it?", a: "Proctoring is applied to the assessments you choose to protect, so you can reserve it for important ones." },
    ],
    related: ["anti-cheating-controls", "device-environment-guidance", "candidate-privacy-transparency", "proctoring-setup-checklist"],
  },
  {
    slug: "anti-cheating-controls",
    title: "Anti-cheating controls",
    h1: "Anti-cheating controls in Zorfly assessments",
    seoTitle: "Anti-Cheating Controls for Online Assessments",
    description:
      "Understand how anti-cheating controls fit into Zorfly assessments, why layered protection works better than one measure, and how to use them proportionately.",
    eyebrow: "Proctoring capability",
    lead:
      "Zorfly includes anti-cheating controls so that assessment results stay meaningful. This page explains the role they play and how to apply them in proportion to the stakes.",
    audience: "Assessment administrators and HR teams who want credible results",
    intent: "Learn what anti-cheating controls are for and how to apply them",
    source: "verified",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "What we can and cannot say",
        paragraphs: [
          "Zorfly provides anti-cheating controls as a named part of the platform. We describe them generically here because the precise list of controls and their settings is something to confirm with us or your operator rather than assume from a general web page.",
          "What can be said confidently is the purpose: to discourage and limit dishonest behaviour during an assessment so that automated scores and rankings can be relied upon. No control makes cheating impossible, and nobody should promise that to takers or to leadership.",
        ],
      },
      {
        type: "cards",
        heading: "A layered approach",
        intro: "Think of integrity as several overlapping protections rather than a single switch.",
        items: [
          { title: "Controls on the platform", body: "Anti-cheating controls and webcam proctoring act during the session itself." },
          { title: "Design of the test", body: "Questions drawn from a shared question bank and mixed formats make answers harder to pass around." },
          { title: "Process around the test", body: "Clear rules, invite-only access where suitable and sensible timing reduce opportunity." },
          { title: "Review afterwards", body: "Results and reviews give a human the chance to look at anything that seems unusual." },
        ],
      },
      {
        type: "steps",
        heading: "Applying controls proportionately",
        steps: [
          { title: "Rate the stakes", body: "Classify each assessment as practice, internal evaluation or consequential decision." },
          { title: "Match the protection", body: "Reserve the heaviest controls for the consequential tier." },
          { title: "Announce the rules", body: "State plainly what is expected during the test and why." },
          { title: "Review fairly", body: "Treat any concern as a prompt for human review, not as proof." },
        ],
      },
      {
        type: "checklist",
        heading: "Questions to ask your operator",
        items: [
          "Which anti-cheating controls are available for the assessments we plan to protect?",
          "Can controls be set differently for each assessment, or only across the workspace?",
          "What will takers see and be asked to accept before they begin?",
          "Who in our organisation can see information about a session afterwards?",
          "What does a reviewer see, and how is a concern recorded?",
          "How are controls handled for retakes and for recruitment links?",
        ],
      },
      {
        type: "text",
        heading: "Setting expectations with leadership",
        paragraphs: [
          "Managers sometimes expect integrity measures to deliver certainty. It is more accurate to describe them as raising the effort and risk of dishonest behaviour while giving honest takers confidence that the field is level. That framing is true, defensible and easier to live up to.",
          "It also helps to agree what success looks like before launch. Success might mean fewer disputed results, fewer doubts about shortlists, or simply that people trust the outcome. Pick the measures that matter to your organisation, and review them after the first round rather than assuming the controls worked.",
          "Finally, keep the controls under review. If your assessments change, your takers change or your stakes rise, the proportionate level of protection changes with them.",
        ],
      },
      {
        type: "callout",
        heading: "Controls are not accusations",
        body:
          "An unusual session is a reason to look more closely, not to conclude that someone cheated. Technical problems, shared devices and nervous behaviour can all look odd. Build a review step into your process.",
      },
      {
        type: "text",
        heading: "The cost of overdoing it",
        paragraphs: [
          "Heavy restrictions have costs. They can raise anxiety, create support requests and discourage capable people from finishing. Using the lightest protection that gives you confidence in the result is usually the right balance.",
        ],
      },
    ],
    faqs: [
      { q: "Can anti-cheating controls guarantee honest results?", a: "No. They reduce opportunity and support review, but no measure removes all risk." },
      { q: "Which controls are available?", a: "Zorfly offers anti-cheating controls and webcam proctoring. Contact us for the specific options for your workspace." },
    ],
    related: ["webcam-proctoring", "anti-cheating-question-design", "reviewing-proctored-sessions", "fairness-proctored-assessments"],
  },
  {
    slug: "why-proctoring-matters",
    title: "Why proctoring matters",
    h1: "Why proctoring matters for assessment results",
    seoTitle: "Why Proctoring Matters in Online Assessments",
    description:
      "A plain explanation of why proctored assessments protect the value of results, when the benefit is worth the friction, and what proctoring cannot fix.",
    eyebrow: "Guidance",
    lead:
      "A score is only useful if people believe it. Proctoring is one of the ways organisations protect that belief when an assessment has real consequences.",
    audience: "Decision makers weighing whether to proctor assessments",
    intent: "Understand the reasoning behind proctoring",
    source: "general-guidance",
    layout: "usecase",
    blocks: [
      {
        type: "text",
        heading: "Scores are decisions in disguise",
        paragraphs: [
          "When a mistake finding test result is used to shortlist a candidate, confirm a certification or decide where an employee needs training, the number stands in for a decision. If the number is unreliable, the decision is too.",
          "Unsupervised online tests are convenient, and that convenience carries a risk: answers can be shared, outside help can be sought and a different person can sit the test. Proctoring is the answer organisations reach for when that risk is not acceptable.",
        ],
      },
      {
        type: "cards",
        heading: "What protection buys you",
        items: [
          { title: "Confidence in rankings", body: "If candidates are ranked by score, honest candidates should not lose out to dishonest ones." },
          { title: "Credibility of credentials", body: "A certificate carries weight only if the test behind it was taken fairly." },
          { title: "Accurate gap analysis", body: "Targeted learning depends on knowing the real capability gap, and inflated scores hide it." },
          { title: "Fairness between takers", body: "Everyone is held to similar conditions, which makes comparison more defensible." },
        ],
      },
      {
        type: "text",
        heading: "What proctoring cannot do",
        paragraphs: [
          "Proctoring does not make a poor test good. A badly written assessment is still badly written under supervision. It also does not replace human judgement when something looks off, and it does not remove the need for honest communication with takers.",
          "It carries costs too: setup effort, more support questions and some added stress for takers. Those costs are worth paying for important assessments and not for everything.",
        ],
      },
      {
        type: "table",
        heading: "Risk without it, by situation",
        columns: ["Situation", "What can go wrong unsupervised", "Why it matters"],
        rows: [
          ["Shortlisting applicants", "Someone else completes the test, or answers are passed around", "Honest applicants may be ranked below dishonest ones"],
          ["Awarding a certificate", "The credential does not reflect the holder's skill", "Everyone who relies on the certificate is misled"],
          ["Finding training needs", "Inflated scores hide real gaps", "Learning materials reach the wrong people"],
          ["Promotion or eligibility checks", "Unearned results influence a career decision", "Colleagues lose confidence in the process"],
        ],
      },
      {
        type: "text",
        heading: "The people side of the argument",
        paragraphs: [
          "Proctoring is often framed as a tool against bad actors, but its larger value is reassurance. A candidate who plays fair wants to know that the person ranked above them earned it. A manager who signs a certificate wants evidence that stands up if someone challenges it.",
          "That reassurance depends on visible fairness. If takers feel watched without explanation, the programme creates the distrust it was meant to prevent. Explain the purpose, keep the measures proportionate and give people a route to raise concerns.",
        ],
      },
      {
        type: "checklist",
        heading: "Questions to ask before committing",
        items: [
          "What decision will this score influence?",
          "What happens if the score is wrong in the taker's favour?",
          "Would takers reasonably expect supervision for this purpose?",
          "Can we explain our approach in two or three sentences?",
          "Do we have people ready to review concerns fairly?",
        ],
      },
      {
        type: "callout",
        heading: "Illustrative example",
        body:
          "An illustrative example: a company uses a mistake finding test to shortlist applicants for a proofreading role. Because a place on the shortlist matters, it enables proctoring for that test, while its internal practice quizzes stay unsupervised.",
      },
    ],
    faqs: [
      { q: "Is proctoring only about catching cheaters?", a: "No. It also deters misconduct and gives honest takers confidence that others are held to the same standard." },
      { q: "Should practice tests be proctored?", a: "Usually not. Practice is for learning, and monitoring can get in the way." },
    ],
    related: ["overview", "proctoring-employee-assessments", "proctoring-recruitment", "fairness-proctored-assessments"],
  },
  {
    slug: "proctoring-employee-assessments",
    title: "Proctoring employee assessments",
    h1: "Proctoring for employee assessments",
    seoTitle: "Proctoring Employee Assessments the Right Way",
    description:
      "How to decide when employee assessments should be proctored, how to keep trust with your workforce, and how to link results to targeted learning in Zorfly.",
    eyebrow: "Use case",
    lead:
      "Employees take assessments for different reasons, and the right level of supervision depends on the reason. This page helps you match proctoring to purpose without eroding trust.",
    audience: "L&D managers and HR teams running internal assessments",
    intent: "Decide how to apply proctoring to internal staff testing",
    source: "verified",
    layout: "usecase",
    blocks: [
      {
        type: "text",
        heading: "Internal testing has different goals",
        paragraphs: [
          "Zorfly lets companies run assessments from a shared question bank to find workplace errors such as grammatical, spelling, formatting and attention-to-detail mistakes. When results highlight specific capability gaps, they help deliver targeted learning materials to the right employees.",
          "That purpose changes the proctoring question. If the aim is development, honest results matter because they point to real gaps, but heavy supervision can feel punitive. If the aim is a promotion decision or a role requirement, stricter assurance is easier to justify.",
        ],
      },
      {
        type: "table",
        heading: "Matching supervision to purpose",
        intro: "A starting framework, which you should adapt to your own culture and policy.",
        columns: ["Purpose", "Suggested stance", "Why"],
        rows: [
          ["Practice and self-development", "Light or none", "Learning is the goal, so pressure is counterproductive"],
          ["Team skills baseline", "Moderate", "Honest results guide training, but trust matters"],
          ["Role eligibility or promotion", "Stronger", "The score influences a real outcome"],
          ["Required certification", "Strongest", "The credential must stand up to scrutiny"],
        ],
      },
      {
        type: "steps",
        heading: "Rolling it out to staff",
        steps: [
          { title: "Define the purpose", body: "Write one sentence on why this assessment exists and who sees the results." },
          { title: "Choose controls", body: "Pick the level of webcam proctoring and anti-cheating controls that matches the purpose." },
          { title: "Communicate early", body: "Tell employees what is monitored and why before the assessment is assigned." },
          { title: "Assign and remind", body: "Use assignments and automated reminders so people can prepare." },
          { title: "Follow up", body: "Use results to point people to learning, not only to judge them." },
        ],
      },
      {
        type: "text",
        heading: "Handling sensitive situations",
        paragraphs: [
          "Some employees will be uncomfortable being observed at home, particularly if they share space with family or work from a small flat. Others may use equipment that is old or shared. Decide in advance what alternatives you can offer, such as a quieter slot, a company device or an on-site arrangement, rather than improvising under pressure.",
          "Managers also need guidance on what they should and should not do with the results. A manager who sees a weak score may be tempted to draw conclusions about performance in general. Remind them that a mistake finding test measures specific skills such as attention to detail, and that the purpose of the result is to direct support.",
        ],
      },
      {
        type: "checklist",
        heading: "Fairness checks for staff programmes",
        items: [
          "Have employees been told the purpose before the assessment is assigned?",
          "Is there a stated difference between development tests and decision tests?",
          "Can people who lack suitable equipment or space ask for an alternative?",
          "Do managers know what the results may and may not be used for?",
          "Is there a named person for questions and concerns?",
          "Will employees who score low be offered learning materials, not just a rating?",
        ],
      },
      {
        type: "callout",
        heading: "Employees are not applicants",
        body:
          "Staff have an ongoing relationship with the company. Surprising them with monitoring damages that relationship, so involve managers and representatives early and keep your explanation honest.",
      },
    ],
    faqs: [
      { q: "Should every employee test be proctored?", a: "No. Reserve it for assessments whose results lead to consequential decisions." },
      { q: "Can proctored results feed learning?", a: "Yes. Results that highlight capability gaps help route learning materials to the right people." },
      { q: "Who decides the controls?", a: "Your company decides, working with whoever administers your workspace." },
    ],
    related: ["communicating-proctoring-employees", "proctoring-results-review", "proctoring-policy-template-outline", "fairness-proctored-assessments"],
  },
  {
    slug: "proctoring-recruitment",
    title: "Proctoring for recruitment",
    h1: "Proctoring for recruitment assessments",
    seoTitle: "Proctored Recruitment Assessments | Zorfly",
    description:
      "How proctored assessments extend to recruitment via public application links and ranked results, and how to keep the process fair to applicants.",
    eyebrow: "Use case",
    lead:
      "Zorfly lets the same proctored assessments used inside a company be extended to recruitment through public application links. This page covers when and how to use that with applicants.",
    audience: "Recruiters and hiring managers screening with mistake finding tests",
    intent: "Understand proctoring in a hiring context",
    source: "verified",
    layout: "workflow",
    blocks: [
      {
        type: "text",
        heading: "Why hiring raises the stakes",
        paragraphs: [
          "In recruitment you often cannot see who is on the other end of an online test. A public application link widens your reach and also widens the range of people who may attempt it. Applicants are competing, so the incentive to gain an advantage is real.",
          "Zorfly's recruitment features include recruitment drives, a candidate portal, invite-only access and ranked results, along with public application links. Proctoring and anti-cheating controls can be applied to these assessments so a ranked list is easier to trust.",
        ],
      },
      {
        type: "steps",
        heading: "A typical flow",
        intro: "Details of your own drive will depend on how it is configured.",
        steps: [
          { title: "Build the assessment", body: "Assemble mistake finding questions relevant to the role from the question bank." },
          { title: "Decide on access", body: "Choose between invite-only access and a public application link." },
          { title: "Set protection", body: "Apply webcam proctoring and anti-cheating controls as your policy requires." },
          { title: "Tell applicants", body: "Include a plain note on monitoring in the invitation or application page." },
          { title: "Review ranked results", body: "Use the ranking as an input and look at any concerns before deciding." },
        ],
      },
      {
        type: "checklist",
        heading: "Applicant-facing basics",
        items: [
          "State that the test is proctored before the applicant starts.",
          "Explain in plain words what is monitored and why.",
          "Give practical guidance on device, camera and surroundings.",
          "Provide a contact route for access problems.",
          "Describe what happens if something goes wrong mid-test.",
        ],
      },
      {
        type: "cards",
        heading: "Choosing between access routes",
        intro: "Both routes are part of Zorfly's recruitment features. Which fits depends on your drive.",
        items: [
          { title: "Public application link", body: "Suits a drive where you want broad reach and do not know in advance who will apply. Because anyone with the link can start, the case for supervision is stronger." },
          { title: "Invite-only access", body: "Suits a shortlist where you already know who should sit the test. Supervision may still be worthwhile if the outcome decides who progresses." },
          { title: "Candidate portal", body: "Gives applicants a single place to find their assessments, which is a good home for the monitoring notice and your support contact." },
        ],
      },
      {
        type: "text",
        heading: "Keeping the ranking defensible",
        paragraphs: [
          "Ranked results are only as defensible as the conditions in which they were produced. Before you contact the top of the list, check whether any session raised a concern, and decide by a written rule how such cases are handled so every applicant is treated alike.",
          "Keep a record of the rule you applied. If an unsuccessful applicant asks about the process, a consistent and documented approach lets you answer calmly. It also protects your own team from the suspicion that decisions were made case by case to favour someone.",
        ],
      },
      {
        type: "callout",
        heading: "The score is one input",
        body:
          "A ranked result helps you prioritise, but hiring decisions benefit from other evidence such as interviews and work samples. Do not let one number carry the whole decision.",
      },
      {
        type: "text",
        heading: "Candidate experience matters",
        paragraphs: [
          "Good applicants have options. A confusing or intrusive process may lose them. Be clear, be brief and be respectful. A short explanation before the test often prevents more anxiety than a long policy page.",
        ],
      },
    ],
    faqs: [
      { q: "Can proctoring be used with public application links?", a: "Yes. The same proctored assessments can be extended to recruitment via public application links." },
      { q: "Should I use invite-only access instead?", a: "Invite-only access suits cases where you already know who should take the test. Public links suit wider reach." },
    ],
    related: ["preparing-candidates-proctored-test", "candidate-privacy-transparency", "fairness-proctored-assessments", "proctoring-results-review"],
    cta: { label: "Explore recruitment", href: "/recruitment" },
  },
  {
    slug: "preparing-candidates-proctored-test",
    title: "Preparing candidates",
    h1: "How to prepare candidates for a proctored test",
    seoTitle: "Preparing Candidates for a Proctored Test",
    description:
      "A practical guide to briefing candidates before a proctored assessment so they arrive calm, equipped and clear about the rules, with a message you can adapt.",
    eyebrow: "Guidance",
    lead:
      "Most problems in proctored tests start before the test does. A clear briefing reduces anxiety, technical issues and misunderstandings.",
    audience: "Recruiters and assessment owners writing candidate communications",
    intent: "Write a good pre-test briefing",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "Why the briefing is part of the test",
        paragraphs: [
          "A candidate who is surprised by a webcam request, or who discovers a faulty microphone minutes before the deadline, performs worse than their ability warrants. The result then measures stress and logistics, not skill.",
          "Sending a clear briefing in advance protects the validity of the score as much as any control does. It also shows candidates that you take fairness seriously.",
        ],
      },
      {
        type: "checklist",
        heading: "What to include in the message",
        items: [
          "That the assessment is proctored and what that means in simple terms.",
          "What kind of questions to expect, for example spotting spelling, grammar or formatting mistakes.",
          "What equipment is needed, such as a working webcam and a stable connection.",
          "Whether they may use notes, other devices or reference tools.",
          "Who to contact if something goes wrong, and by when.",
          "What happens after submission and when they can expect to hear back.",
        ],
      },
      {
        type: "steps",
        heading: "A simple timeline",
        steps: [
          { title: "At invitation", body: "Share the format, the proctoring notice and the equipment needs." },
          { title: "A few days before", body: "Send a reminder with practical tips and the support contact." },
          { title: "On the day", body: "Suggest logging in a little early to check the setup." },
          { title: "After the test", body: "Confirm receipt and explain next steps." },
        ],
      },
      {
        type: "cards",
        heading: "Reducing anxiety on the day",
        items: [
          { title: "Explain the format", body: "Candidates relax when they know the test is about spotting mistakes in text, images or other material rather than an unknown trick." },
          { title: "Say what is allowed", body: "Be explicit about notes, extra screens, dictionaries and spell-checkers, because mistake finding tests make this question especially sensitive." },
          { title: "Describe what a hiccup looks like", body: "If a connection drops, tell them whether to reconnect, wait or call, so they do not panic." },
          { title: "Set a tone", body: "A friendly line such as wishing them well costs nothing and reminds them that a person is behind the process." },
        ],
      },
      {
        type: "text",
        heading: "Accessibility and adjustments",
        paragraphs: [
          "Ask in the briefing whether anyone needs an adjustment, and say how to request one. Examples might include extra time, a different setting or an alternative to a requirement the person cannot meet. What you can offer depends on your own policy and on how your workspace is configured, so agree the options with your operator before you promise anything.",
          "Respond to requests quickly and keep them confidential. Someone who discloses a health condition or home circumstance to ask for help should not find that information spread to everyone involved in the hiring decision.",
        ],
      },
      {
        type: "callout",
        heading: "Sample wording",
        body:
          "Illustrative example: This assessment is proctored. You will need a working webcam and a quiet place to sit. We will use the camera during the test to help keep results fair for everyone. If you have any difficulty, contact us before the test and we will help.",
      },
      {
        type: "text",
        heading: "Offer a chance to ask",
        paragraphs: [
          "Invite questions. People with accessibility needs, shared living arrangements or unreliable equipment should have an easy route to tell you, and an equally easy route to receive a sensible adjustment.",
        ],
      },
    ],
    faqs: [
      { q: "Should candidates get a practice run?", a: "Where practical, yes. Familiarity with the format reduces stress and technical errors." },
      { q: "How early should I tell candidates about proctoring?", a: "As early as possible, ideally in the invitation." },
    ],
    related: ["candidate-privacy-transparency", "device-environment-guidance", "proctoring-recruitment", "proctoring-setup-checklist"],
  },
  {
    slug: "candidate-privacy-transparency",
    title: "Privacy and transparency",
    h1: "Candidate privacy and transparency in proctored tests",
    seoTitle: "Privacy and Transparency in Proctored Tests",
    description:
      "Guidance on telling test takers what is monitored, why, and who sees it, so proctoring builds trust instead of suspicion. General advice, not legal advice.",
    eyebrow: "Guidance",
    lead:
      "People accept supervision more readily when they know what it involves. This page offers general advice on being open with takers about proctoring.",
    audience: "HR, recruiters and compliance-minded assessment owners",
    intent: "Communicate monitoring honestly to takers",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "callout",
        heading: "Not legal advice",
        body:
          "This page is general guidance. Privacy and employment rules vary by place and situation, and nothing here states what the law requires. Have your own legal or data protection advisers review your notices and practices.",
      },
      {
        type: "text",
        heading: "Why openness works",
        paragraphs: [
          "Secrecy about monitoring breeds suspicion, and suspicion damages both participation and the reputation of the employer. Plain disclosure does the opposite: it tells people the rules and treats them as adults.",
          "Transparency also helps you. Takers who understand what is expected are more likely to follow the rules, which reduces the number of ambiguous cases you need to review.",
        ],
      },
      {
        type: "checklist",
        heading: "Questions every notice should answer",
        items: [
          "Is this assessment proctored, and what does the proctoring involve?",
          "Why is it proctored, in terms of the decision the result supports?",
          "Who can see anything captured during the session?",
          "How long is any captured material kept, and what happens to it afterwards?",
          "How can a person raise a concern or ask for an adjustment?",
          "Who is the right contact for questions about their data?",
        ],
      },
      {
        type: "cards",
        heading: "Principles to follow",
        items: [
          { title: "Say what you do", body: "Describe the actual behaviour, without exaggeration in either direction." },
          { title: "Keep it proportionate", body: "Monitor only as much as the purpose justifies." },
          { title: "Use plain language", body: "Avoid jargon and make the notice easy to find before the test begins." },
          { title: "Answer honestly", body: "If you do not know how something works, find out before promising anything." },
        ],
      },
      {
        type: "steps",
        heading: "Building a notice",
        intro: "A suggested order of work, framed as advice.",
        steps: [
          { title: "Collect the facts", body: "Ask your operator what the proctoring involves in your workspace, who can see session information and how long it is kept." },
          { title: "Draft in plain words", body: "Write short sentences for a reader who is nervous and has never seen the platform." },
          { title: "Have it reviewed", body: "Ask your legal, privacy or HR advisers to read the notice before it is used." },
          { title: "Place it early", body: "Put it in the invitation, on the portal and on the start page." },
          { title: "Keep it current", body: "Update the notice whenever your configuration or policy changes." },
        ],
      },
      {
        type: "table",
        heading: "Common wording problems",
        columns: ["Problem", "Better approach"],
        rows: [
          ["Vague phrases such as monitoring for security", "State what supervision involves and the decision it protects"],
          ["Promising that nothing is stored without confirming", "Say only what you have verified with your operator"],
          ["Burying the notice in a long policy", "Provide a short summary beside the full text"],
          ["Copying wording from another organisation", "Write from your own configuration and have it reviewed"],
        ],
      },
      {
        type: "text",
        heading: "Get the details from the right place",
        paragraphs: [
          "Retention periods, access rights and similar details depend on how your workspace is configured and on your own policies. Confirm them with your operator and document them before you publish a notice. Do not copy wording from elsewhere without checking that it matches reality.",
        ],
      },
    ],
    faqs: [
      { q: "Do I need to tell candidates about proctoring?", a: "As a matter of good practice, yes. Whether specific notices are legally required should be confirmed with your own advisers." },
      { q: "Where should the notice appear?", a: "Before the test starts, ideally in the invitation and again on the start page." },
    ],
    related: ["proctoring-policy-template-outline", "communicating-proctoring-employees", "preparing-candidates-proctored-test", "fairness-proctored-assessments"],
  },
  {
    slug: "reviewing-proctored-sessions",
    title: "Reviewing proctored sessions",
    h1: "How to review proctored sessions fairly",
    seoTitle: "Reviewing Proctored Sessions Fairly",
    description:
      "A process for reviewing proctored assessment sessions that separates real concerns from technical noise, documents decisions and treats test takers consistently.",
    eyebrow: "Process",
    lead:
      "Supervision produces information, and information needs a fair process. This page sets out a way to review proctored sessions consistently.",
    audience: "Reviewers, HR partners and assessment administrators",
    intent: "Design a review process for sessions that raise questions",
    source: "general-guidance",
    layout: "workflow",
    blocks: [
      {
        type: "text",
        heading: "What review is for",
        paragraphs: [
          "Zorfly's assessment capabilities include results and reviews, and its proctoring features are there to support confidence in those results. Review is the human step that turns a signal into a decision.",
          "What a reviewer can see depends on how proctoring is configured for your workspace, so confirm that with your operator. The process below works regardless of the details because it focuses on judgement, consistency and records.",
        ],
      },
      {
        type: "steps",
        heading: "A review process",
        steps: [
          { title: "Define triggers", body: "Decide in advance what kinds of concern lead to a review, so choices are not made ad hoc." },
          { title: "Gather the facts", body: "Look at the session information available, and at the taker's account if they offer one." },
          { title: "Consider innocent explanations", body: "Poor connections, shared spaces and device faults can all mimic misbehaviour." },
          { title: "Decide consistently", body: "Compare against your policy and against similar earlier cases." },
          { title: "Record the outcome", body: "Write down what you found and why you decided as you did." },
          { title: "Communicate", body: "Tell the taker the outcome and any route to appeal." },
        ],
      },
      {
        type: "table",
        heading: "Possible outcomes",
        columns: ["Outcome", "When it fits"],
        rows: [
          ["No action", "Concern has an innocent explanation or no evidence"],
          ["Retake offered", "Technical or environmental problems undermined the attempt"],
          ["Follow-up conversation", "Evidence is unclear and context is needed"],
          ["Result not accepted", "Evidence clearly shows a breach of stated rules"],
        ],
      },
      {
        type: "text",
        heading: "Signals that deserve care, and signals that usually do not",
        paragraphs: [
          "Reviewers often over-weight things that merely look unusual. Someone who glances away may be thinking, reading the screen carefully or reacting to a noise in the next room. A short connection drop may be a router problem. Looking away from a screen is a very weak basis for concluding anything about honesty.",
          "Stronger concerns tend to involve a pattern rather than a moment: repeated events across the session, an obvious conflict with the rules you stated in advance, or a result that sits oddly against everything else you know about the taker. Even then, treat the evidence as a reason to ask questions.",
          "Write your triggers in terms of rules that takers were told about. Any concern that cannot be tied to a rule you communicated is difficult to act on fairly.",
        ],
      },
      {
        type: "checklist",
        heading: "What a good case record contains",
        items: [
          "The assessment, the date and the person reviewed.",
          "The reason the session was selected for review.",
          "What the reviewer looked at and what was found.",
          "Any explanation offered by the taker.",
          "The rule from your policy that applies.",
          "The outcome, the reviewer and the second person who confirmed it, where relevant.",
          "How and when the taker was informed.",
        ],
      },
      {
        type: "cards",
        heading: "Reviewer habits worth building",
        items: [
          { title: "Stay neutral", body: "Begin from the question of what happened, not from an assumption that something went wrong." },
          { title: "Be timely", body: "Slow decisions leave people anxious about job offers or certificates they are waiting for." },
          { title: "Stay confidential", body: "Share case details only with the people who need them to decide." },
          { title: "Learn from patterns", body: "If one cause keeps recurring, fix the process rather than reviewing the same issue again." },
        ],
      },
      {
        type: "callout",
        heading: "Separate the reviewer from the decision where possible",
        body:
          "For consequential cases, a second person confirming the outcome reduces the risk of bias and improves the credibility of the decision.",
      },
    ],
    faqs: [
      { q: "Should every session be reviewed?", a: "Usually not. Define triggers and sample sensibly according to the stakes." },
      { q: "What if the taker disputes the outcome?", a: "Offer a clear appeal route and have someone independent look again." },
    ],
    related: ["proctoring-results-review", "retakes-and-integrity", "fairness-proctored-assessments", "anti-cheating-controls"],
  },
  {
    slug: "proctoring-results-review",
    title: "Proctoring and results review",
    h1: "Proctoring and results review working together",
    seoTitle: "Proctoring and Results Review in Assessments",
    description:
      "How proctoring information and automated scoring combine in results review, and how to avoid over-reading either one in hiring or training decisions.",
    eyebrow: "Process",
    lead:
      "A score tells you how someone performed. Proctoring helps you judge how much to trust that score. Used together they give a fuller picture.",
    audience: "Managers and recruiters interpreting assessment results",
    intent: "Combine score and supervision context sensibly",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "text",
        heading: "Two kinds of information",
        paragraphs: [
          "Zorfly offers automated scoring, results and reviews on one side, and proctoring and anti-cheating controls on the other. The first answers what the person achieved. The second supports the question of whether the attempt was conducted fairly.",
          "Keeping the two questions separate helps. A high score is not suspicious in itself, and an unusual session is not proof of dishonesty. You need both lenses, applied with care.",
        ],
      },
      {
        type: "table",
        heading: "Reading the combination",
        intro: "A simple way to think about it, not a scoring rule.",
        columns: ["Score", "Session looks normal", "Session raised a concern"],
        rows: [
          ["Strong", "Accept with confidence", "Review before relying on it"],
          ["Middling", "Accept and plan development", "Consider a retake if the concern was technical"],
          ["Weak", "Accept and plan learning support", "Check whether problems affected performance"],
        ],
      },
      {
        type: "checklist",
        heading: "Good review habits",
        items: [
          "Look at results and session context side by side, never in isolation.",
          "Apply the same standard to every taker in the same assessment.",
          "Keep notes on any decision that departs from the default.",
          "Use results to inform learning, not only to rank.",
          "Revisit your thresholds from time to time and adjust if they cause problems.",
        ],
      },
      {
        type: "steps",
        heading: "A review routine for a batch of results",
        steps: [
          { title: "Start with the scores", body: "Look at the distribution of results first, to see who is clearly strong, clearly weak or in the middle." },
          { title: "Check for flagged sessions", body: "Note any attempts where a concern was raised, using the criteria you defined before the assessment." },
          { title: "Resolve concerns", body: "Work through the flagged attempts using your review process before anyone acts on their scores." },
          { title: "Make the decision", body: "Shortlist, certify or plan learning using the confirmed results." },
          { title: "Record and learn", body: "Write down any exceptions and note what the batch taught you about the assessment." },
        ],
      },
      {
        type: "text",
        heading: "Using results to direct learning",
        paragraphs: [
          "Zorfly's results highlight specific capability gaps, which allows targeted learning materials to reach the right employees. That works best when the result is credible, which is where supervision earns its keep. A weak score taken under fair conditions points to a real gap worth addressing.",
          "Be careful with the opposite case. If a weak score came from a session that was disrupted by technical problems, sending someone to remedial learning wastes their time and may feel unfair. Check the context first, offer a retake where that is appropriate, and then plan development on the result you trust.",
        ],
      },
      {
        type: "callout",
        heading: "Do not over-read a single signal",
        body:
          "Neither a score nor a supervision observation is a verdict. They are inputs to a human decision, and the more consequential the decision, the more care it deserves.",
      },
      {
        type: "text",
        heading: "Feeding back into your programme",
        paragraphs: [
          "Patterns across many reviews tell you something about the assessment itself. If many takers have technical trouble at the same point, fix the instructions or the setup. If a particular question seems to be widely shared, replace it in the question bank.",
        ],
      },
    ],
    faqs: [
      { q: "Do scores come automatically?", a: "Zorfly provides automated scoring, so you do not need to mark mistake finding tests by hand." },
      { q: "Can I act on proctoring information alone?", a: "It is wiser to treat it as a prompt for review rather than as a conclusion by itself." },
    ],
    related: ["reviewing-proctored-sessions", "fairness-proctored-assessments", "proctoring-employee-assessments", "retakes-and-integrity"],
    cta: { label: "See reporting", href: "/reporting" },
  },
  {
    slug: "fairness-proctored-assessments",
    title: "Fairness in proctored assessments",
    h1: "Keeping proctored assessments fair",
    seoTitle: "Fairness in Proctored Assessments: A Guide",
    description:
      "Guidance on keeping proctored tests fair: consistent rules, reasonable adjustments, equal access to equipment and a clear route to challenge outcomes.",
    eyebrow: "Guidance",
    lead:
      "Supervision can protect fairness or undermine it, depending on how it is applied. These principles help keep it on the right side.",
    audience: "HR leaders, assessment owners and recruiters",
    intent: "Apply proctoring without creating unfair outcomes",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "Fairness has several parts",
        paragraphs: [
          "People often think of fairness in proctoring as catching cheaters. That is one half. The other half is making sure honest people are not penalised by the process: for their equipment, their home, their disability or their nerves.",
          "A fair process gives equal treatment where circumstances are equal and sensible adjustments where they are not. It is also visible: people can see the rules before they begin.",
        ],
      },
      {
        type: "cards",
        heading: "Principles",
        items: [
          { title: "Consistency", body: "Apply the same rules and the same review standard to everyone taking the same assessment." },
          { title: "Access", body: "Do not assume everyone has an ideal setup. Offer alternatives where a requirement would exclude capable people." },
          { title: "Proportion", body: "Match the strength of supervision to the stakes, and avoid heavy measures for trivial tests." },
          { title: "Challenge", body: "Give people a clear route to question an outcome and have it considered by someone independent." },
        ],
      },
      {
        type: "checklist",
        heading: "Fairness checks for your programme",
        items: [
          "Are the rules written down and shared before the test?",
          "Is there a named contact for adjustments and technical difficulties?",
          "Do reviewers follow the same criteria for every case?",
          "Have you thought about those who share homes or devices?",
          "Do you review outcomes occasionally for unexplained patterns?",
          "Is the test itself relevant to the job or credential?",
        ],
      },
      {
        type: "table",
        heading: "Common barriers and sensible responses",
        columns: ["Barrier", "Possible response"],
        rows: [
          ["No suitable webcam", "Check whether a loan device, a different location or an alternative arrangement is possible"],
          ["Shared or noisy home", "Offer a different time slot within the window"],
          ["Poor connection", "Allow a retake if the problem is documented, and give guidance on improving the setup"],
          ["Disability or health condition", "Agree a documented adjustment that keeps the test measuring the intended skill"],
          ["Language difficulty with instructions", "Provide instructions in plain words and name a contact who can help"],
        ],
      },
      {
        type: "steps",
        heading: "Auditing your programme for fairness",
        steps: [
          { title: "Collect outcomes", body: "Gather the results of review decisions across a round of assessments." },
          { title: "Look for patterns", body: "Check whether particular groups, locations or devices appear far more often than others." },
          { title: "Find the cause", body: "Investigate whether the pattern comes from equipment, connectivity, instructions or the rules themselves." },
          { title: "Change the process", body: "Fix the root cause, for example by improving guidance or offering alternatives." },
          { title: "Re-check later", body: "Look again after the next round to see whether the change helped." },
        ],
      },
      {
        type: "callout",
        heading: "Adjustments are not cheating",
        body:
          "Allowing extra time or an alternative arrangement for a documented need keeps the test measuring skill. Decide in advance how such requests are handled and who approves them.",
      },
      {
        type: "text",
        heading: "Watch for hidden bias",
        paragraphs: [
          "Be cautious if one group seems to trigger more reviews than another. The cause may be equipment, connectivity or living conditions rather than behaviour. Treat that as a design problem to solve, not as a reason to suspect more people.",
        ],
      },
    ],
    faqs: [
      { q: "Is proctoring inherently unfair?", a: "No, but it can be applied unfairly. Consistency, adjustments and review are what keep it fair." },
      { q: "Who should approve adjustments?", a: "Someone with clear authority who is not influenced by the person's score." },
    ],
    related: ["reviewing-proctored-sessions", "device-environment-guidance", "candidate-privacy-transparency", "proctoring-policy-template-outline"],
  },
  {
    slug: "retakes-and-integrity",
    title: "Retakes and integrity",
    h1: "Retakes and test integrity",
    seoTitle: "Retakes and Integrity in Proctored Assessments",
    description:
      "How to handle retakes without weakening assessment integrity: when to allow them, how to vary questions, and how to treat retakes after a flagged session.",
    eyebrow: "Policy",
    lead:
      "Zorfly supports retakes as part of its assessment capabilities. Deciding when and how to allow them is a policy choice with integrity consequences.",
    audience: "Assessment owners setting retake rules",
    intent: "Set a retake approach that stays credible",
    source: "verified",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "Why retakes need thought",
        paragraphs: [
          "Retakes are valuable. They allow for technical failures, bad days and genuine learning. They also create a risk: repeated attempts at an identical test let someone learn the answers rather than the skill.",
          "Zorfly lists retakes among its assessment capabilities, together with the question bank, test builder and automated scoring. How many attempts you allow, and under what conditions, is for your company to decide and configure.",
        ],
      },
      {
        type: "table",
        heading: "Retake situations",
        columns: ["Situation", "Suggested approach"],
        rows: [
          ["Technical failure during the test", "Allow a retake and note the reason"],
          ["Learning follow-up after a weak result", "Allow a retake after learning materials have been completed"],
          ["Concern raised in a session review", "Decide after review and apply the same rule to everyone"],
          ["Credential programmes", "Set clear limits and waiting periods in your policy"],
        ],
      },
      {
        type: "checklist",
        heading: "Protecting integrity on retakes",
        items: [
          "Draw questions from a wide pool so that a retake is not a repeat.",
          "Consider a gap between attempts when the stakes are high.",
          "Keep proctoring in place on retakes of consequential tests.",
          "Record why a retake was granted.",
          "Decide in advance how multiple attempts are reported.",
        ],
      },
      {
        type: "steps",
        heading: "Deciding whether to grant a retake",
        steps: [
          { title: "Establish what happened", body: "Find out whether the first attempt was affected by a technical fault, an interruption or a rules concern." },
          { title: "Apply the written rule", body: "Check the retake policy and avoid making an exception that you would not offer to the next person." },
          { title: "Consider the stakes", body: "For consequential tests, think about whether a gap between attempts or a fresh set of questions is appropriate." },
          { title: "Choose the conditions", body: "Decide whether supervision stays on, which for important tests it normally should." },
          { title: "Record and communicate", body: "Note the decision and the reason, and tell the person what to expect." },
        ],
      },
      {
        type: "cards",
        heading: "Reporting multiple attempts",
        intro: "Decide this before the first retake happens, because changing the rule later looks like favouritism.",
        items: [
          { title: "Latest attempt counts", body: "Simple and forgiving, but can reward people who gamble on repeated tries." },
          { title: "Best attempt counts", body: "Encourages improvement, though it may overstate the skill of someone who memorised answers." },
          { title: "All attempts shown", body: "Gives reviewers the whole picture but may discourage genuine learners." },
          { title: "First attempt for decisions", body: "Keeps selection fair, while later attempts are used only for development." },
        ],
      },
      {
        type: "text",
        heading: "Recording the reason matters",
        paragraphs: [
          "A retake without a recorded reason is hard to defend later. If another taker asks why someone received a second chance, a note that says a connection failed partway through, or that a review found an environmental problem, makes the answer straightforward.",
          "The same applies in reverse. If you refuse a retake, say why, and point to the rule. People accept a firm answer more readily when it is consistent and explained.",
        ],
      },
      {
        type: "callout",
        heading: "Retakes are not a punishment or a reward",
        body:
          "Treat them as a tool for getting an accurate measurement. If a first attempt was compromised by something outside the taker's control, a retake restores fairness.",
      },
      {
        type: "text",
        heading: "Linking retakes to learning",
        paragraphs: [
          "In development settings, a retake after targeted learning is a useful way to show progress. Because Zorfly's results highlight capability gaps, a sensible pattern is to deliver learning for the gap, then retest. That makes the second score meaningful as evidence of improvement.",
        ],
      },
    ],
    faqs: [
      { q: "Does Zorfly support retakes?", a: "Yes. Retakes are part of the assessment capabilities." },
      { q: "How many retakes should I allow?", a: "That depends on the stakes and your policy. Set a clear limit and apply it consistently." },
    ],
    related: ["reviewing-proctored-sessions", "anti-cheating-question-design", "proctoring-certifications", "proctoring-results-review"],
  },
  {
    slug: "anti-cheating-question-design",
    title: "Anti-cheating question design",
    h1: "Designing mistake finding questions that resist cheating",
    seoTitle: "Anti-Cheating Question Design for Assessments",
    description:
      "Practical advice for writing mistake finding questions that are harder to share or look up, using varied formats, fresh material and wider question pools.",
    eyebrow: "Guidance",
    lead:
      "Good question design lowers the incentive to cheat before any control is applied. This page offers general advice for mistake finding tests.",
    audience: "Question authors and assessment designers",
    intent: "Write questions that are harder to game",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "Design is the first line of defence",
        paragraphs: [
          "Controls act during the test. Design acts before it. A test built from fresh, varied material gives dishonest takers less to work with, and gives honest takers a better measure of their skill.",
          "Zorfly draws assessments from a shared question bank and supports formats from multiple-choice to practical exercises such as spotting faults in images, documents or videos. Those options make variety achievable. The advice below is general and applies to any platform.",
        ],
      },
      {
        type: "cards",
        heading: "Design techniques",
        items: [
          { title: "Use original material", body: "Passages copied from public sources can be searched. Write or adapt your own text so the answers cannot simply be looked up." },
          { title: "Vary the format", body: "Mix multiple-choice items with practical tasks where takers locate faults in a document, image or video." },
          { title: "Rotate the pool", body: "Draw from more questions than any single sitting needs, so two takers do not see identical tests." },
          { title: "Refresh regularly", body: "Retire items that seem widely known and add new ones on a schedule." },
        ],
      },
      {
        type: "steps",
        heading: "Writing a harder-to-share question",
        steps: [
          { title: "Start from a realistic task", body: "Base the item on an error someone might really make at work, such as a formatting slip in a report." },
          { title: "Plant the mistakes", body: "Choose errors that need judgement, not just a quick scan, so recall is less useful." },
          { title: "Check one correct answer", body: "Make sure the correct response is unambiguous, so disputes do not arise." },
          { title: "Pilot internally", body: "Have colleagues try it and note which items feel guessable or leaked." },
        ],
      },
      {
        type: "table",
        heading: "Mistake types and design notes",
        intro: "Examples of how the categories Zorfly tests can be written so recall helps less.",
        columns: ["Mistake type", "Design idea"],
        rows: [
          ["Spelling", "Use words that are correct in context but wrong in meaning, which a quick lookup does not settle"],
          ["Grammar", "Embed the error in a longer passage so the taker must read, not skim"],
          ["Formatting", "Use a realistic document with inconsistent styles, rather than a single obvious slip"],
          ["Attention to detail", "Compare two versions of a document or image and ask for differences"],
        ],
      },
      {
        type: "checklist",
        heading: "Question review checklist",
        items: [
          "Is the material original, or can it be found with a search?",
          "Is there exactly one defensible answer?",
          "Does the item reflect a task people actually do at work?",
          "Has someone outside the author team tried it?",
          "Is there a similar item that could replace it if it leaks?",
        ],
      },
      {
        type: "callout",
        heading: "Reduce the reasons to cheat",
        body:
          "Cheating rises when takers feel a test is unfair or irrelevant. Questions that clearly relate to the work, with sensible timing and clear instructions, reduce the temptation more than any rule does.",
      },
      {
        type: "text",
        heading: "Keep the focus on the right skill",
        paragraphs: [
          "Mistake finding is about attention to detail. Avoid trick questions that test obscure trivia, since they reward luck and punish careful people. A fair question rewards the exact skill the job needs.",
        ],
      },
    ],
    faqs: [
      { q: "Can design alone prevent cheating?", a: "No, but it lowers the opportunity and works well alongside controls and supervision." },
      { q: "How often should questions be refreshed?", a: "There is no fixed rule. Refresh when items seem widely known or after high-volume use." },
    ],
    related: ["anti-cheating-controls", "retakes-and-integrity", "why-proctoring-matters", "proctoring-setup-checklist"],
    cta: { label: "Explore the question bank", href: "/question-bank-test-builder" },
  },
  {
    slug: "proctoring-setup-checklist",
    title: "Proctoring setup checklist",
    h1: "A proctoring setup checklist",
    seoTitle: "Proctoring Setup Checklist for Assessments",
    description:
      "A step-by-step checklist for setting up a proctored assessment: decide the stakes, choose controls, brief takers, prepare reviewers and test the experience.",
    eyebrow: "Checklist",
    lead:
      "Use this checklist to prepare a proctored assessment before it reaches takers. It covers decisions, communication and review.",
    audience: "Assessment owners and administrators",
    intent: "Prepare a proctored assessment properly",
    source: "general-guidance",
    layout: "workflow",
    blocks: [
      {
        type: "text",
        heading: "How to use this list",
        paragraphs: [
          "Configuration details depend on your workspace, so this checklist concentrates on the decisions and preparation that surround the settings. Work through it in order, and ask your operator about anything platform-specific.",
        ],
      },
      {
        type: "steps",
        heading: "Setup sequence",
        steps: [
          { title: "Define purpose and stakes", body: "Record what decision the result informs and why proctoring is warranted." },
          { title: "Build the assessment", body: "Assemble questions with the test builder and the shared question bank, using varied formats." },
          { title: "Choose protection", body: "Select webcam proctoring and anti-cheating controls in proportion to the stakes." },
          { title: "Write the notice", body: "Draft a plain explanation of what is monitored and why." },
          { title: "Prepare reviewers", body: "Agree the review process, triggers and appeal route." },
          { title: "Run a trial", body: "Have a colleague take the test under the same conditions to catch problems." },
          { title: "Assign and remind", body: "Assign the test and use automated reminders so takers are ready." },
        ],
      },
      {
        type: "checklist",
        heading: "Final readiness check",
        items: [
          "Purpose and stakes are written down.",
          "Takers have been told about proctoring before they start.",
          "Equipment and environment guidance has been shared.",
          "A support contact is named and reachable during the test window.",
          "Retake and adjustment rules are agreed.",
          "Reviewers know what to do with a concern.",
          "Someone has tried the whole experience end to end.",
        ],
      },
      {
        type: "table",
        heading: "Who does what",
        intro: "Suggested roles. Adapt them to the size of your team.",
        columns: ["Role", "Responsibility"],
        rows: [
          ["Assessment owner", "Decides the purpose, stakes and level of protection"],
          ["Workspace administrator", "Applies the configuration and confirms platform behaviour with your operator"],
          ["Communications lead", "Writes and sends the notice, briefing and reminders"],
          ["Support contact", "Helps takers with technical and access problems during the window"],
          ["Reviewer", "Applies the review process to any concern and records outcomes"],
        ],
      },
      {
        type: "cards",
        heading: "Common setup pitfalls",
        items: [
          { title: "Leaving notice to the last day", body: "People who learn about proctoring at the start page feel ambushed and may withdraw." },
          { title: "Testing only on the best device", body: "Real takers will use older laptops and ordinary connections." },
          { title: "No named reviewer", body: "Concerns pile up and decisions are made hastily, or not at all." },
          { title: "Unclear retake rules", body: "Takers ask the same question repeatedly and answers become inconsistent." },
        ],
      },
      {
        type: "text",
        heading: "After the first round",
        paragraphs: [
          "Hold a short debrief after your first proctored assessment. Ask what questions came into the support line, how many sessions needed review, and which instructions were misunderstood. Treat each answer as a change to make before the next round.",
          "Update your notice, your briefing and your review criteria in one pass, so they stay consistent with each other. Small, regular improvements usually matter more than an elaborate first design.",
        ],
      },
      {
        type: "callout",
        heading: "Do a dry run",
        body:
          "A rehearsal with a colleague catches more problems than any amount of reading. Test with a typical device and an ordinary home or office connection, not just the best equipment.",
      },
    ],
    faqs: [
      { q: "How long before the test should takers be told?", a: "As early as possible. Include the proctoring notice in the invitation." },
      { q: "Who should run the trial?", a: "Someone who has not seen the test before and who is not a technical expert." },
    ],
    related: ["webcam-proctoring", "device-environment-guidance", "proctoring-policy-template-outline", "preparing-candidates-proctored-test"],
  },
  {
    slug: "device-environment-guidance",
    title: "Device and environment guidance",
    h1: "Device and environment guidance for test takers",
    seoTitle: "Device and Environment Tips for Online Tests",
    description:
      "General tips for people taking a proctored online test: prepare your device, camera, connection and room, and know what to do if something goes wrong.",
    eyebrow: "For test takers",
    lead:
      "A little preparation prevents most problems on the day. This is general advice for anyone taking an online proctored assessment.",
    audience: "Test takers, and organisers writing instructions for them",
    intent: "Prepare equipment and surroundings for an online test",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "Treat it like an exam",
        paragraphs: [
          "Online tests feel casual because you take them at home, but the circumstances still affect the result. Taking ten minutes to prepare is one of the best things you can do for your own score.",
          "The advice below is general. Your organiser's own instructions come first, so follow them if they differ.",
        ],
      },
      {
        type: "checklist",
        heading: "Your device",
        items: [
          "Use a laptop or computer that you are comfortable with, with enough battery or a charger plugged in.",
          "Check that the webcam works and is not covered or blocked.",
          "Close programs and windows you do not need.",
          "Restart your device beforehand if it has been running for a long time.",
          "Use an up-to-date browser, as your organiser recommends.",
        ],
      },
      {
        type: "cards",
        heading: "Your surroundings",
        items: [
          { title: "Quiet and private", body: "Choose a place where you will not be interrupted. Let people at home know when you will be testing." },
          { title: "Good lighting", body: "Face a light source so your camera image is clear, and avoid a bright window behind you." },
          { title: "Clear desk", body: "Remove clutter and anything you are not allowed to use, so there is no doubt about the rules." },
          { title: "Stable connection", body: "A wired or strong wireless connection reduces the risk of dropouts." },
        ],
      },
      {
        type: "steps",
        heading: "If something goes wrong",
        steps: [
          { title: "Stay calm", body: "Technical problems are common, and organisers expect them." },
          { title: "Note what happened", body: "Write down the time and what you saw." },
          { title: "Contact the organiser", body: "Use the support contact you were given, as soon as you can." },
          { title: "Do not improvise", body: "Avoid workarounds that break the rules, because they can cause more trouble than the original fault." },
        ],
      },
      {
        type: "text",
        heading: "The day before",
        paragraphs: [
          "Read the instructions again, even if you read them last week. Details such as what you may have on your desk, which browser to use and when the window closes are easy to forget. Check that the device you will use is the one you tested, because a different laptop may behave differently.",
          "Sleep matters more than last-minute revision. Mistake finding tests reward careful attention, and attention is the first thing to suffer when you are tired.",
        ],
      },
      {
        type: "checklist",
        heading: "Ten minutes before you start",
        items: [
          "Silence notifications and close messaging applications.",
          "Tell anyone at home that you should not be disturbed.",
          "Have water nearby and use the bathroom first.",
          "Check your lighting and that your face is clearly visible.",
          "Log in a little early and confirm that you can see the start page.",
          "Keep the support contact somewhere you can reach it.",
        ],
      },
      {
        type: "callout",
        heading: "Ask for help early",
        body:
          "If you cannot meet a requirement, such as having no webcam, tell the organiser before test day. Many problems can be solved when raised early and are hard to solve afterwards.",
      },
    ],
    faqs: [
      { q: "Can I use my phone instead?", a: "Follow your organiser's instructions. If you are unsure, ask before the test." },
      { q: "What if my connection drops?", a: "Reconnect if you can, then contact the organiser and explain what happened." },
    ],
    related: ["preparing-candidates-proctored-test", "webcam-proctoring", "fairness-proctored-assessments", "proctoring-faqs"],
  },
  {
    slug: "proctoring-policy-template-outline",
    title: "Proctoring policy outline",
    h1: "A proctoring policy template outline",
    seoTitle: "Proctoring Policy Template Outline",
    description:
      "An outline of the sections a proctoring policy should cover, from purpose and scope to roles, communication and review, written as a starting point for your team.",
    eyebrow: "Template outline",
    lead:
      "A written policy keeps decisions consistent and gives takers something clear to read. This outline lists the headings to consider.",
    audience: "HR, compliance and assessment owners drafting a policy",
    intent: "Draft a proctoring policy",
    source: "general-guidance",
    layout: "reference",
    blocks: [
      {
        type: "callout",
        heading: "Review before use",
        body:
          "This is a structural outline, not finished policy text and not legal advice. Your legal, privacy and HR advisers should review any policy before you adopt it.",
      },
      {
        type: "table",
        heading: "Suggested sections",
        columns: ["Section", "What it should cover"],
        rows: [
          ["Purpose", "Why the organisation proctors assessments and what it hopes to achieve"],
          ["Scope", "Which assessments, which people and which situations are covered"],
          ["What is monitored", "A plain description of the supervision in use, confirmed with your operator"],
          ["Rules for takers", "What is and is not allowed during a test"],
          ["Roles", "Who configures, who supports, who reviews and who decides"],
          ["Data handling", "Who can see captured material and how long it is kept, as confirmed internally"],
          ["Adjustments", "How takers request and receive reasonable adjustments"],
          ["Concerns and appeals", "How issues are raised, reviewed and resolved"],
          ["Retakes", "When retakes are allowed and any limits"],
          ["Review of the policy", "How often it is revisited and who owns it"],
        ],
      },
      {
        type: "checklist",
        heading: "Drafting tips",
        items: [
          "Write for the people who will read it, in plain language.",
          "State facts you have confirmed, and leave out anything you have not.",
          "Keep rules proportionate to the stakes.",
          "Provide a short summary for takers alongside the full policy.",
          "Name an owner and a review date.",
        ],
      },
      {
        type: "cards",
        heading: "Who should be involved in drafting",
        items: [
          { title: "Assessment owners", body: "They know which tests are consequential and what supervision is realistic." },
          { title: "HR and people teams", body: "They can speak to employee relations, adjustments and appeals." },
          { title: "Legal and privacy advisers", body: "They can say what notices and data handling statements your situation requires." },
          { title: "Platform administrators", body: "They can confirm what the workspace configuration actually does, so the policy does not describe things that are not true." },
        ],
      },
      {
        type: "steps",
        heading: "From draft to adoption",
        steps: [
          { title: "Collect confirmed facts", body: "Gather the configuration details from your operator before writing anything about behaviour." },
          { title: "Draft the sections", body: "Use the outline above and fill in each part in plain language." },
          { title: "Seek review", body: "Ask your advisers to review, and revise in response." },
          { title: "Pilot", body: "Use the policy for one assessment round and note where it was unclear." },
          { title: "Publish and train", body: "Share a short version with takers and brief reviewers and support staff." },
        ],
      },
      {
        type: "text",
        heading: "Make it usable",
        paragraphs: [
          "A policy nobody reads protects nobody. Link a short version in the invitation and on the start page, and train reviewers to apply it. Revisit it after your first few rounds of use, because real cases reveal gaps that drafting cannot.",
          "Keep the policy consistent with what the platform actually does in your workspace. If your configuration changes, update the text at the same time.",
        ],
      },
    ],
    faqs: [
      { q: "Does Zorfly provide a ready-made policy?", a: "This page is a general outline only. You should write and approve your own policy with qualified advice." },
      { q: "How long should a policy be?", a: "As short as it can be while covering the sections above, with a one-paragraph summary for takers." },
    ],
    related: ["candidate-privacy-transparency", "communicating-proctoring-employees", "proctoring-setup-checklist", "fairness-proctored-assessments"],
  },
  {
    slug: "communicating-proctoring-employees",
    title: "Communicating proctoring to employees",
    h1: "Communicating proctoring to employees",
    seoTitle: "Communicating Proctoring to Your Employees",
    description:
      "How to introduce proctored assessments to your workforce: explain the purpose, involve managers early, answer concerns openly and keep the focus on development.",
    eyebrow: "Change communication",
    lead:
      "How you introduce proctoring shapes how people feel about it. Start with the reason and the benefit, then the rules.",
    audience: "HR, L&D and internal communications teams",
    intent: "Announce a proctored assessment to staff",
    source: "general-guidance",
    layout: "workflow",
    blocks: [
      {
        type: "text",
        heading: "Expect concerns",
        paragraphs: [
          "Staff may reasonably wonder whether proctoring signals distrust, who will see what, and whether results will be used against them. Unanswered questions turn into rumours, so answer them first.",
          "The message works best when it connects to something people value. In a Zorfly programme that is often targeted learning: results highlight capability gaps so that the right materials reach the right employees.",
        ],
      },
      {
        type: "steps",
        heading: "A communication plan",
        steps: [
          { title: "Brief managers first", body: "Managers are asked questions first, so give them the facts and the rationale before staff hear anything." },
          { title: "Announce the purpose", body: "Explain what the assessment is for and what decisions, if any, it informs." },
          { title: "Explain the monitoring", body: "Describe in plain words what proctoring involves, as confirmed with your operator." },
          { title: "Open a channel", body: "Offer a Q and A session or a mailbox where people can ask questions." },
          { title: "Share practical tips", body: "Send equipment and environment guidance ahead of the test." },
          { title: "Report back", body: "After the round, share what you learned and what changed." },
        ],
      },
      {
        type: "cards",
        heading: "Messages that help",
        items: [
          { title: "This is about skills", body: "Emphasise that mistake finding tests look at work skills like attention to detail, not personal character." },
          { title: "Everyone is treated alike", body: "Say that the same rules apply across the group." },
          { title: "Help is available", body: "Name the person to contact for problems or adjustments." },
          { title: "Results lead somewhere", body: "Explain how results connect to learning support." },
        ],
      },
      {
        type: "callout",
        heading: "Illustrative example",
        body:
          "Illustrative example: We are introducing a short attention-to-detail assessment for our editorial team. Because it will inform who joins an advanced proofreading track, it will be proctored. Here is what that involves, and here is who to contact with questions.",
      },
      {
        type: "table",
        heading: "Questions staff may ask, and how to answer",
        columns: ["Question", "Approach to the answer"],
        rows: [
          ["Do you not trust us?", "Explain that supervision protects the value of results for everyone, and applies to the assessment rather than to individuals"],
          ["Who sees the information?", "Give the answer you have confirmed with your operator, and say plainly if you are still finding out"],
          ["Will this affect my appraisal?", "State exactly what decisions the result feeds, and what it does not"],
          ["What if my equipment fails?", "Describe the support route and retake approach"],
        ],
      },
      {
        type: "checklist",
        heading: "Before you send the announcement",
        items: [
          "Managers have read it and can answer follow-up questions.",
          "The purpose is stated in the first two sentences.",
          "The description of monitoring has been confirmed with your operator.",
          "A contact and a Q and A route are named.",
          "Dates, reminders and equipment guidance are included or linked.",
        ],
      },
      {
        type: "text",
        heading: "Consult where appropriate",
        paragraphs: [
          "Where your organisation has employee representatives or works councils, involve them early. Whether consultation is required is a question for your own advisers, but early involvement usually makes the rollout smoother in any case.",
        ],
      },
    ],
    faqs: [
      { q: "Should I announce proctoring or just include it in the invitation?", a: "Announce it ahead of time and repeat it in the invitation." },
      { q: "How do I handle objections?", a: "Listen, explain the purpose and proportion of the measure, and offer reasonable alternatives where you can." },
    ],
    related: ["proctoring-employee-assessments", "candidate-privacy-transparency", "proctoring-policy-template-outline", "fairness-proctored-assessments"],
  },
  {
    slug: "proctoring-certifications",
    title: "Proctoring for certifications",
    h1: "Proctoring for certification assessments",
    seoTitle: "Proctoring for Certification Assessments",
    description:
      "Why certification programmes benefit from proctored assessments, how scheduling, retakes and certificates fit together, and what to define before you launch.",
    eyebrow: "Use case",
    lead:
      "A certificate is a promise about what its holder can do. Proctoring helps make that promise believable.",
    audience: "Programme owners running internal or external certifications",
    intent: "Understand proctoring for credential programmes",
    source: "verified",
    layout: "usecase",
    blocks: [
      {
        type: "text",
        heading: "Credibility is the product",
        paragraphs: [
          "Zorfly supports certifications, scheduled assessments, automated reminders and certificates in its reporting. When a certificate leaves your hands, other people rely on it, so the assessment behind it needs to withstand questions.",
          "Proctoring and anti-cheating controls give you a way to answer those questions. They are not the only part of a credible programme, but they are a visible one.",
        ],
      },
      {
        type: "cards",
        heading: "What a certification programme should decide",
        items: [
          { title: "Standard", body: "Define what skill the certificate attests to, for example a level of attention to detail in written work." },
          { title: "Protection level", body: "Choose the proctoring and controls to apply, normally at the stronger end for credentials." },
          { title: "Retake rules", body: "Set limits and gaps between attempts so passing means something." },
          { title: "Renewal", body: "Decide whether and when holders must demonstrate the skill again." },
        ],
      },
      {
        type: "checklist",
        heading: "Before launching",
        items: [
          "Write down what passing means and who decided it.",
          "Tell candidates about proctoring when they enrol.",
          "Plan how concerns will be reviewed and by whom.",
          "Use varied questions so the assessment cannot be memorised.",
          "Agree how certificates are issued and recorded.",
          "Decide what happens after a failed or disputed attempt.",
        ],
      },
      {
        type: "steps",
        heading: "From enrolment to certificate",
        intro: "A general flow. Your own programme may differ.",
        steps: [
          { title: "Enrol", body: "Confirm who is eligible and share the standard, the format and the proctoring notice at the same time." },
          { title: "Prepare", body: "Point candidates to learning materials and practice mode, which are part of Zorfly's learning capabilities." },
          { title: "Schedule", body: "Use scheduled assessments and automated reminders so each candidate knows their window." },
          { title: "Sit the assessment", body: "The proctored attempt takes place with the protection level you chose for credentials." },
          { title: "Review", body: "Work through any concerns before outcomes are confirmed." },
          { title: "Issue", body: "Award certificates to those who meet the standard, and record the outcome." },
        ],
      },
      {
        type: "table",
        heading: "Decisions to document",
        columns: ["Decision", "Why write it down"],
        rows: [
          ["Pass standard", "Candidates and reviewers need one agreed definition of success"],
          ["Allowed resources", "Mistake finding tests make references and tools a sensitive question"],
          ["Retake limits", "Without limits, a pass may reflect persistence rather than skill"],
          ["Dispute process", "A credential programme will eventually face a challenge"],
          ["Validity period", "Skills change, and a certificate should say how long it is relied on"],
        ],
      },
      {
        type: "text",
        heading: "Think about the reader of the certificate",
        paragraphs: [
          "The final audience for a credential is not the candidate but whoever is shown it later, such as a manager, a client or a future employer. Ask what they would need to see to trust it. Often the answer is a short, honest description of the standard and the conditions under which it was tested.",
          "Be careful not to overstate. Describe what the certificate attests to, and avoid implying more than a mistake finding assessment can show. Honest scope is a strength.",
        ],
      },
      {
        type: "callout",
        heading: "Be consistent",
        body:
          "Credentials lose value quickly if some people are held to stricter conditions than others. Apply the same rules to everyone in the same programme.",
      },
      {
        type: "text",
        heading: "Tie it to learning",
        paragraphs: [
          "Zorfly's learning capabilities include material libraries, learning paths and practice mode. Offering practice, ideally unproctored, ahead of a proctored certification test lets people prepare properly and keeps the formal test for the formal decision.",
        ],
      },
    ],
    faqs: [
      { q: "Does Zorfly support certifications?", a: "Yes. Certifications and certificates are among its capabilities." },
      { q: "Should practice before certification be proctored?", a: "Generally not. Keep supervision for the assessment that carries the credential." },
    ],
    related: ["retakes-and-integrity", "proctoring-scheduled-assessments", "anti-cheating-question-design", "why-proctoring-matters"],
    cta: { label: "See certifications and scheduling", href: "/certifications-scheduling" },
  },
  {
    slug: "proctoring-scheduled-assessments",
    title: "Proctoring and scheduled assessments",
    h1: "Proctoring scheduled assessments",
    seoTitle: "Proctoring Scheduled Assessments Effectively",
    description:
      "How scheduling and reminders work with proctoring: plan windows, avoid clashes, support takers on the day and keep the experience smooth for everyone.",
    eyebrow: "Planning",
    lead:
      "Zorfly supports scheduled assessments with automated reminders. When those assessments are proctored, the timing and support around them matter more.",
    audience: "Administrators planning assessment windows",
    intent: "Plan scheduled proctored assessments",
    source: "verified",
    layout: "workflow",
    blocks: [
      {
        type: "text",
        heading: "Why timing matters more with proctoring",
        paragraphs: [
          "An unsupervised test can be taken at any convenient moment. A proctored one asks more of the taker: a working camera, a quiet room and a clear stretch of time. Scheduling is how you make those requirements realistic.",
          "Scheduled assessments and automated reminders are part of the platform. Use them to give takers notice, to nudge those who have not started and to reduce no-shows.",
        ],
      },
      {
        type: "steps",
        heading: "Planning a window",
        steps: [
          { title: "Pick sensible dates", body: "Avoid peak workload periods, holidays and other deadlines." },
          { title: "Allow flexibility", body: "A window that spans several days lets takers choose a time when their environment is suitable." },
          { title: "Notify early", body: "Send the first notice well ahead, including the proctoring information." },
          { title: "Use reminders", body: "Automated reminders keep the date visible without extra effort." },
          { title: "Staff the support line", body: "Make sure someone is available when takers are likely to need help." },
          { title: "Plan catch-up", body: "Decide how to handle those who miss the window for good reasons." },
        ],
      },
      {
        type: "checklist",
        heading: "On the day",
        items: [
          "Support contact is online and aware of the schedule.",
          "Guidance on device and surroundings has already been sent.",
          "Known technical issues have been communicated.",
          "A route for rescheduling is clear.",
          "Anything unusual is recorded for later review.",
        ],
      },
      {
        type: "table",
        heading: "Window length by purpose",
        intro: "General advice rather than a platform rule. Choose lengths that suit your own group.",
        columns: ["Purpose", "Window approach", "Reason"],
        rows: [
          ["Single cohort certification", "A short, fixed window with firm support cover", "Keeps conditions comparable and support concentrated"],
          ["Large workforce baseline", "A longer window, perhaps spread across teams", "Avoids pulling everyone from work at once"],
          ["Recruitment drive", "A window tied to the application deadline", "Applicants expect a clear end date"],
          ["Catch-up sitting", "A separate, smaller window", "Keeps late takers on the same rules as the first group"],
        ],
      },
      {
        type: "text",
        heading: "Handling clashes and absences",
        paragraphs: [
          "Even a well-planned window will meet conflicts: illness, travel, urgent work and technical failures. Decide beforehand how a missed slot is handled, who may grant a new one, and whether the same questions will be used. A written rule avoids the appearance of favouritism.",
          "If late takers see the same questions as earlier ones, there is a chance the content has circulated. Where the stakes justify it, draw late sittings from a wider pool in the question bank so they are not simply a repeat.",
        ],
      },
      {
        type: "checklist",
        heading: "Before sending the schedule",
        items: [
          "Window start, end and time zone are stated clearly.",
          "Proctoring information appears in the first notice.",
          "Reminders are planned for several points before the window closes.",
          "The support line is staffed across the whole window.",
          "A catch-up approach is agreed and documented.",
        ],
      },
      {
        type: "callout",
        heading: "Time zones and shifts",
        body:
          "If takers work in different places or on shifts, state the window clearly with its time zone, and check that people on night or part-time patterns can reasonably take part.",
      },
    ],
    faqs: [
      { q: "Does Zorfly send reminders?", a: "Yes. Automated reminders are part of its scheduled assessment capabilities." },
      { q: "How wide should a window be?", a: "Wide enough that takers can pick a suitable moment, but not so wide that results are delayed for the programme." },
    ],
    related: ["proctoring-certifications", "proctoring-setup-checklist", "preparing-candidates-proctored-test", "proctoring-employee-assessments"],
    cta: { label: "Scheduling and certifications", href: "/certifications-scheduling" },
  },
  {
    slug: "proctoring-faqs",
    title: "Proctoring FAQs",
    h1: "Proctoring frequently asked questions",
    seoTitle: "Proctoring FAQs for Zorfly Assessments",
    description:
      "Answers to common questions about Zorfly proctoring: what is offered, when to use it, how it relates to recruitment, retakes and fairness, and what to confirm first.",
    eyebrow: "FAQ",
    lead:
      "Short, honest answers to the questions we hear most about proctored assessments. Where a detail depends on configuration, we say so.",
    audience: "Anyone evaluating or preparing for proctored testing",
    intent: "Get quick answers about proctoring",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "text",
        heading: "How to read these answers",
        paragraphs: [
          "Zorfly is Mistake Finding Assessment Test software, and its proctoring offering consists of webcam proctoring and anti-cheating controls. These answers keep to what is established about the platform and flag anything that needs confirming for your workspace.",
          "If your question is not covered, contact us. We would rather tell you what we can confirm than guess.",
        ],
      },
      {
        type: "cards",
        heading: "Quick answers by topic",
        items: [
          { title: "What is offered", body: "Webcam proctoring and anti-cheating controls, used alongside automated scoring, retakes, results and reviews." },
          { title: "Who uses it", body: "Companies assessing employees, and recruiters who extend proctored assessments to applicants via public application links." },
          { title: "What it cannot do", body: "It cannot guarantee that nobody cheats, and it does not replace good question design or fair review." },
          { title: "What to confirm", body: "Exact control behaviour, captured material, access and retention in your workspace." },
        ],
      },
      {
        type: "checklist",
        heading: "Before you decide, confirm",
        items: [
          "Which controls apply to the assessments you plan to protect.",
          "What your takers will see and need to do.",
          "Who in your organisation can view session information.",
          "How long anything captured is kept and how it is removed.",
          "How your reviewers will handle concerns.",
        ],
      },
      {
        type: "table",
        heading: "Where to read next",
        columns: ["If you want to", "Start with"],
        rows: [
          ["Understand the capability", "Webcam proctoring and anti-cheating controls"],
          ["Decide whether it is worth it", "Why proctoring matters"],
          ["Prepare people", "Preparing candidates and communicating to employees"],
          ["Handle concerns", "Reviewing proctored sessions and fairness"],
          ["Set rules", "The setup checklist and the policy outline"],
          ["Support test takers", "Device and environment guidance"],
        ],
      },
      {
        type: "text",
        heading: "Common misunderstandings",
        paragraphs: [
          "One frequent assumption is that proctoring is an all-or-nothing choice. In practice you decide which assessments to protect, so practice material can stay relaxed while consequential tests are supervised.",
          "Another is that supervision settles who is honest. It does not. Controls and webcam supervision support confidence in a result, and a person still has to decide what to do with a concern.",
          "A third is that a proctored test needs no preparation. The reverse is true: supervised attempts benefit from earlier notice, equipment guidance and a named contact, because the taker has more to get right on the day.",
        ],
      },
      {
        type: "callout",
        heading: "No guarantees",
        body:
          "Be wary of any claim that proctoring makes cheating impossible. A sound programme combines controls, question design, clear communication and fair review.",
      },
    ],
    faqs: [
      { q: "What proctoring does Zorfly offer?", a: "Webcam proctoring and anti-cheating controls, as part of its assessment capabilities." },
      { q: "Do I have to proctor every assessment?", a: "No. You can reserve it for assessments with meaningful consequences." },
      { q: "Can applicants be proctored?", a: "Yes. The same proctored assessments can be extended to recruitment through public application links." },
      { q: "Are retakes supported?", a: "Yes. Retakes are part of the assessment capabilities, and your policy sets the rules." },
      { q: "Is the proctoring policy written for me?", a: "No. The policy outline in this section is general advice, and you should write and approve your own policy with qualified advisers." },
      { q: "What should I tell takers before the test?", a: "Tell them that the assessment is proctored, why, what equipment they need, who to contact for help and what happens afterwards. Confirm any specifics about captured material with your operator first." },
      { q: "Where can I get specifics for my workspace?", a: "Contact us. Details such as exact control behaviour, access to session information and retention are agreed with your company or operator rather than assumed from these pages." },
    ],
    related: ["overview", "webcam-proctoring", "anti-cheating-controls", "device-environment-guidance"],
    cta: { label: "Contact us", href: "/company/contact" },
  },
];
