import type { PageContent } from "../types";

export const pages: PageContent[] = [
  {
    slug: "overview",
    title: "Certifications and scheduling overview",
    h1: "Certifications and scheduling in Zorfly",
    seoTitle: "Certifications and Scheduled Assessments | Zorfly",
    description:
      "See how Zorfly handles certifications, scheduled assessments and automated reminders so mistake finding skills are tested on time and recognised when achieved.",
    eyebrow: "Certifications and scheduling",
    lead: "Skills fade and standards change, so a one-off test is rarely enough. Zorfly lets companies put assessments on a calendar, nudge people automatically and recognise results with certificates.",
    audience: "Training managers, quality leads and HR teams planning recurring assessment programmes",
    intent: "Understand what Zorfly offers for certifications, scheduling and reminders",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "text",
        heading: "Why timing matters as much as content",
        paragraphs: [
          "A good Mistake Finding assessment tells you whether someone can spot grammatical, spelling, formatting and attention-to-detail errors. But when the test is taken, how often it is repeated and what happens afterwards decide whether the result actually changes behaviour.",
          "Zorfly brings these concerns together in one area of the platform. Scheduled assessments put tests on a calendar, automated reminders keep participants on track, and certifications give people and their managers a recognisable outcome once the standard has been met.",
          "Everything here works inside the isolated workspace of your company. Schedules, reminders and certificates you set up are visible only to the people your role and permission settings allow.",
        ],
      },
      {
        type: "cards",
        heading: "What this section covers",
        intro: "Each topic below has its own page with practical detail.",
        items: [
          { title: "Certifications", body: "How a certification recognises a person who has reached the standard your company defines, and how it relates to assessment results." },
          { title: "Issuing certificates", body: "How certificates are produced once the conditions you set have been met, and what to check before sharing them." },
          { title: "Certificates and learning paths", body: "How certification can sit at the end of a structured learning path so that training leads somewhere concrete." },
          { title: "Scheduled assessments", body: "How tests are planned for a set time rather than launched by hand each time." },
          { title: "Automated reminders", body: "How participants are prompted without someone chasing them manually." },
          { title: "Planning guidance", body: "Advice on windows, reminder habits and annual re-assessment that applies regardless of tooling." },
        ],
      },
      {
        type: "checklist",
        heading: "Before you set up a programme",
        items: [
          "Decide which skill or standard you want to confirm, for example proofreading accuracy in customer-facing documents.",
          "Agree who is responsible for the programme and who may see results.",
          "Choose a sensible cadence, such as once at onboarding and again on a regular cycle.",
          "Decide what a pass means and what happens to someone who does not reach it.",
          "Tell participants early what is coming and why it matters.",
        ],
      },
      {
        type: "text",
        heading: "How it connects to the rest of Zorfly",
        paragraphs: [
          "Scheduled assessments draw on the same question bank and test builder used for ad hoc testing, and they can include proctoring and automated scoring like any other assessment. Results feed into reporting, and capability gaps they reveal can be addressed through the learning materials and learning paths in your workspace.",
          "If you are still deciding how these pieces fit together, the guidance pages in this section are written as practical advice, not product specification, and can be adapted to your own policies.",
        ],
      },
    ],
    faqs: [
      { q: "Do I need to use certifications to use scheduling?", a: "No. Scheduled assessments, reminders and certifications are separate capabilities that work well together but can each be used on their own." },
      { q: "Who controls these settings?", a: "Companies manage them inside their own workspace, subject to the roles and permissions assigned to their users." },
    ],
    related: ["certifications", "scheduled-assessments", "automated-reminders", "scheduling-and-certification-faqs"],
    cta: { label: "Talk to us about your programme", href: "/company/contact" },
  },
  {
    slug: "certifications",
    title: "Certifications",
    h1: "Certifications for mistake finding skills",
    seoTitle: "Skill Certifications in Zorfly Assessments",
    description:
      "Learn how Zorfly certifications recognise people who meet your standard in spotting grammar, spelling, formatting and detail errors, and how to set it.",
    eyebrow: "Certifications",
    lead: "A certification turns an assessment result into something a person can point to. In Zorfly, certification is tied to the assessments and learning your company already runs.",
    audience: "Training managers and quality owners who want a visible outcome for assessments",
    intent: "Understand what certification means in Zorfly and how to define a sensible standard",
    source: "verified",
    layout: "feature",
    blocks: [
      {
        type: "text",
        heading: "What a certification represents",
        paragraphs: [
          "Zorfly lists certifications among its core capabilities alongside scheduled assessments, automated reminders and reporting. A certification is the formal recognition that someone has met the standard a company has set, typically by completing an assessment to the required level.",
          "Because Zorfly is built around Mistake Finding Assessment Tests, the skills being recognised are those that matter in careful, error-free work: noticing grammatical slips, spelling errors, formatting inconsistencies and small details that are easy to overlook.",
          "The value of a certification depends almost entirely on how meaningful the underlying assessment is. A certificate attached to a weak test says little; one attached to a well-designed test with realistic faults says a great deal.",
        ],
      },
      {
        type: "steps",
        heading: "From assessment to certification",
        steps: [
          { title: "Define the standard", body: "Decide what capability you want to confirm and what outcome counts as meeting it. Write this down before building anything." },
          { title: "Build a fitting assessment", body: "Use the test builder and question bank to assemble an assessment that reflects the real work, including practical exercises where useful." },
          { title: "Assign and run it", body: "Assign the assessment to the right people, with scoring and proctoring settings that suit the importance of the result." },
          { title: "Review outcomes", body: "Check results and any reviews before recognition is confirmed, especially for borderline cases." },
          { title: "Recognise the achievement", body: "Issue the certificate and record it so managers and the individual can refer back to it." },
        ],
      },
      {
        type: "cards",
        heading: "Who benefits",
        items: [
          { title: "Employees", body: "Get clear evidence of a skill they have demonstrated rather than a vague sense of having been tested." },
          { title: "Managers", body: "See at a glance who has reached the standard and who may need further learning." },
          { title: "Quality and compliance leads", body: "Maintain a consistent, repeatable way of showing that people have been assessed against the same bar." },
        ],
      },
      {
        type: "callout",
        heading: "Keep claims modest",
        body: "A certificate shows that a person met your company's own standard in a specific assessment. It is not an external qualification unless your organisation separately arranges that.",
      },
      {
        type: "checklist",
        heading: "Writing a standard people can understand",
        intro: "Advice on defining what a certification should mean.",
        items: [
          "Name the skill in plain words, such as spotting errors in customer-facing documents.",
          "State what outcome counts as meeting the standard before anyone sits the test.",
          "Decide whether the standard differs by role, and write down why.",
          "Explain what happens to people who do not meet it first time.",
          "Say how long the certification should be treated as current.",
        ],
      },
      {
        type: "text",
        heading: "Fairness and consistency",
        paragraphs: [
          "People accept a certification scheme when they believe it is applied evenly. Use the same assessment content style, the same conditions and the same review approach for everyone seeking the same recognition, and be ready to explain any exception.",
        ],
      },
    ],
    faqs: [
      { q: "Is a Zorfly certificate an official qualification?", a: "It records achievement against the standard your company defines. It should not be presented as an external accreditation unless that has been arranged separately." },
      { q: "Can certification follow a learning programme?", a: "Yes. Certification can be the natural conclusion of a learning path, which is covered on the page about certificates and learning paths." },
      { q: "How are people who miss the standard handled?", a: "Zorfly supports retakes, and capability gaps can be addressed with targeted learning materials before another attempt." },
    ],
    related: ["issuing-certificates", "certificates-and-learning-paths", "overview", "annual-reassessment-planning"],
    cta: { label: "Explore certifications and scheduling", href: "/certifications-scheduling" },
  },
  {
    slug: "issuing-certificates",
    title: "Issuing certificates",
    h1: "Issuing certificates after an assessment",
    seoTitle: "How to Issue Assessment Certificates",
    description:
      "A practical look at issuing certificates from Zorfly assessments: deciding the conditions, checking results first and keeping a reliable record of who earned what.",
    eyebrow: "Certificates",
    lead: "Certificates are listed among Zorfly's reporting outputs. Issuing them well is about clear conditions, careful review and consistent records.",
    audience: "Administrators and training coordinators responsible for recognising completed assessments",
    intent: "Know what to decide and check before certificates are issued",
    source: "verified",
    layout: "workflow",
    blocks: [
      {
        type: "steps",
        heading: "A sensible issuing routine",
        intro: "The details of configuration are handled inside your workspace; this routine describes the decisions around it.",
        steps: [
          { title: "Confirm the conditions", body: "Be explicit about what earns a certificate: the assessment taken, the outcome required and any reviews that must be finished first." },
          { title: "Check the results", body: "Because Zorfly scores automatically, outcomes arrive quickly. Look at anything unusual, such as proctoring flags, before you recognise a result." },
          { title: "Issue the certificate", body: "Produce the certificate for each person who meets the conditions, using the certificate feature in your workspace." },
          { title: "Tell the recipient", body: "Let the person know they have earned it and what it represents, so it is not a surprise or an anonymous file." },
          { title: "Record it", body: "Keep a record of who was certified and when, so renewal planning later is straightforward." },
        ],
      },
      {
        type: "text",
        heading: "Why review comes first",
        paragraphs: [
          "Automated scoring is fast, but certification is a statement about a person, and mistakes in either direction matter. Wrongly withholding a certificate frustrates a capable employee; wrongly granting one weakens the whole scheme.",
          "Zorfly's assessment features include results and reviews, and its anti-cheating controls and webcam proctoring help you judge whether a result can be relied on. Using these before issuing is a simple way to protect the credibility of what you hand out.",
        ],
      },
      {
        type: "checklist",
        heading: "Pre-issue checklist",
        items: [
          "The assessment reflects real working conditions and faults.",
          "The pass condition was agreed before the test, not after seeing scores.",
          "Any flagged sessions have been looked at by a person.",
          "Borderline results are handled by a consistent rule.",
          "Recipients know who to ask if they disagree with an outcome.",
          "The certificate wording describes the skill without overstating it.",
        ],
      },
      {
        type: "callout",
        heading: "Wording matters",
        body: "Describe what the person demonstrated, for example identifying errors in documents, and avoid implying a legal or professional licence.",
      },
      {
        type: "cards",
        heading: "Handling awkward situations",
        intro: "General advice for cases that do not fit the routine.",
        items: [
          { title: "A disputed result", body: "Offer a clear route for the person to ask for a review, and have someone other than the original reviewer look at it where possible." },
          { title: "A flagged session", body: "Look at what was flagged before deciding. A flag is a prompt for a person to judge, not a verdict." },
          { title: "A late completion", body: "Decide in advance whether certificates are available to those who finish after the window, so you are not deciding case by case." },
          { title: "A correction after issue", body: "If a certificate was issued in error, tell the person promptly and explain what will happen next." },
        ],
      },
      {
        type: "text",
        heading: "Keeping records useful",
        paragraphs: [
          "A certificate is only as helpful as the record behind it. Note the assessment taken, the date and the standard applied, so that a manager can answer a question about it a year later without reconstructing events from memory.",
          "Agree in advance who may see these records. Zorfly uses role- and permission-based access, so your administrators can align what people see with your own policy.",
        ],
      },
    ],
    faqs: [
      { q: "Can certificates be exported or shared?", a: "Reporting includes data exports and certificates. Exactly how your company shares them is up to your own policies and permissions." },
      { q: "Who can issue certificates?", a: "That depends on the roles and permissions your company assigns. Zorfly uses role- and permission-based access throughout." },
    ],
    related: ["certifications", "certificates-and-learning-paths", "scheduled-assessments"],
  },
  {
    slug: "certificates-and-learning-paths",
    title: "Certificates and learning paths",
    h1: "Linking certificates to learning paths",
    seoTitle: "Certificates and Learning Paths Working Together",
    description:
      "Combine learning paths with certification so training has a clear finish line: teach, practise, assess, certify. See how the pieces fit in Zorfly.",
    eyebrow: "Learning and certification",
    lead: "Training feels purposeful when it ends in something recognisable. Zorfly's learning paths and certificates fit together into a simple teach, practise, prove loop.",
    audience: "Learning designers and managers building structured development for teams",
    intent: "Understand how learning paths and certification can be combined",
    source: "verified",
    layout: "usecase",
    blocks: [
      {
        type: "text",
        heading: "The idea",
        paragraphs: [
          "Zorfly highlights specific capability gaps and helps deliver targeted learning materials to the right employees. Its learning area includes a material library, learning paths, graded learning tests, practice mode and individual progress tracking.",
          "Certification supplies the missing last step. Once someone has worked through the materials and practised, a proctored assessment shows whether the learning landed, and a certificate marks the outcome.",
        ],
      },
      {
        type: "steps",
        heading: "A typical flow",
        steps: [
          { title: "Find the gap", body: "An initial assessment shows where a person or group struggles, for instance with formatting consistency or spotting spelling errors." },
          { title: "Assign a learning path", body: "Give the person a path made of the relevant materials from your library." },
          { title: "Practise", body: "Use practice mode so people can try tasks without the pressure of a recorded result." },
          { title: "Take the graded test", body: "Graded learning tests check understanding along the way." },
          { title: "Sit the certifying assessment", body: "A formal assessment, with proctoring if you wish, confirms the standard." },
          { title: "Certify", body: "Issue the certificate and record the achievement." },
        ],
      },
      {
        type: "cards",
        heading: "Illustrative example",
        intro: "This is an illustrative example only, not a customer story.",
        items: [
          { title: "The situation", body: "A team that prepares customer documents notices recurring formatting and spelling slips." },
          { title: "The response", body: "The manager assigns a short learning path, lets people practise, then schedules a certifying assessment." },
          { title: "The result", body: "People who meet the standard are certified; those who do not return to targeted materials and retake." },
        ],
      },
      {
        type: "checklist",
        heading: "Design tips",
        items: [
          "Make sure the certifying assessment matches what the path teaches.",
          "Keep the path focused on one skill rather than many.",
          "Allow retakes after learning so certification is achievable, not punitive.",
          "Review progress tracking to spot people who stall midway.",
        ],
      },
      {
        type: "text",
        heading: "Keeping learning and testing honest",
        paragraphs: [
          "The strongest programmes avoid teaching to the test in a narrow sense. If the path only drills the exact items that appear in the certifying assessment, a pass shows memory, not skill. Draw on a broad question bank and use varied faults so people have to apply what they learned.",
          "Equally, avoid making the path so long that people lose motivation before they reach the assessment. A focused path with a visible end point tends to hold attention better than an open-ended curriculum.",
        ],
      },
      {
        type: "table",
        heading: "Matching stage to purpose",
        columns: ["Stage", "What it tells you", "Pressure on the person"],
        rows: [
          ["Initial assessment", "Where gaps exist", "Moderate"],
          ["Practice mode", "Whether skills are improving", "Low"],
          ["Graded learning test", "Whether the material was understood", "Moderate"],
          ["Certifying assessment", "Whether the standard is met", "Higher"],
        ],
      },
      {
        type: "text",
        heading: "Supporting people who stall",
        paragraphs: [
          "Some learners will stop part-way through a path. Rather than treating this as disengagement, look for the cause: the material may be too hard, too long or poorly placed in their working week. A short conversation often reveals a fixable obstacle, and individual progress tracking gives you a starting point for that conversation.",
          "Where several people stall at the same step, the issue is probably the material, not the learners. Revise that step before blaming effort, and let people who already passed it know what changed.",
        ],
      },
    ],
    faqs: [
      { q: "Must every learning path end in a certificate?", a: "No. Some paths are for general development and need no formal recognition." },
      { q: "Can I use practice mode before certifying?", a: "Yes, practice mode exists for exactly that sort of low-pressure preparation." },
    ],
    related: ["certifications", "issuing-certificates", "annual-reassessment-planning"],
    cta: { label: "See how learning works", href: "/learning" },
  },
  {
    slug: "scheduled-assessments",
    title: "Scheduled assessments",
    h1: "Scheduled assessments that run on your calendar",
    seoTitle: "Scheduled Assessments for Recurring Testing",
    description:
      "Plan assessments ahead instead of launching them by hand. Understand why scheduled assessments help recurring mistake finding programmes and how they fit Zorfly.",
    eyebrow: "Scheduling",
    lead: "Scheduled assessments let you decide in advance when a test happens, so recurring programmes run on a rhythm instead of relying on someone remembering.",
    audience: "Administrators and training managers running recurring or time-bound testing",
    intent: "Understand what scheduled assessments are and when to use them",
    source: "verified",
    layout: "feature",
    blocks: [
      {
        type: "text",
        heading: "What scheduling gives you",
        paragraphs: [
          "Scheduled assessments are one of Zorfly's named capabilities. Instead of manually opening a test each time, you plan it for a chosen time, so people receive it when you intend.",
          "This matters most for anything that repeats: onboarding checks, periodic re-testing, or a quality drive held at a particular time of year. A schedule makes the programme predictable for administrators and participants alike.",
          "Scheduled tests draw on the same assessment features as any other: the question bank, the test builder, automated scoring, anti-cheating controls and webcam proctoring.",
        ],
      },
      {
        type: "table",
        heading: "When to schedule and when to launch ad hoc",
        columns: ["Situation", "Better approach", "Reason"],
        rows: [
          ["Regular re-testing of a team", "Schedule", "Predictable and repeatable"],
          ["Onboarding check for each new starter", "Schedule or assign", "Consistent timing relative to start"],
          ["One-off pilot of a new test", "Ad hoc", "You want to watch and adjust"],
          ["Company-wide quality drive", "Schedule", "Everyone gets the same window"],
          ["Quick retake after learning", "Ad hoc", "Timing depends on the individual"],
        ],
      },
      {
        type: "checklist",
        heading: "What to settle before scheduling",
        items: [
          "Who the assessment is for and who is responsible for it.",
          "The test content, reviewed for accuracy and fairness.",
          "Whether proctoring applies and whether participants know about it.",
          "How reminders will work.",
          "What happens afterwards: results, retakes, certificates.",
        ],
      },
      {
        type: "callout",
        heading: "Timing details are configured by your company",
        body: "Dates, windows and audiences are set within your workspace. This page describes the concept without stating specific limits.",
      },
      {
        type: "steps",
        heading: "Rolling out a first scheduled assessment",
        intro: "Advice on introducing scheduling to a team for the first time.",
        steps: [
          { title: "Pilot with a small group", body: "Run the test with a few colleagues to catch unclear questions before the wider date." },
          { title: "Announce the date", body: "Tell participants what is coming, why, and what support exists." },
          { title: "Prepare the audience", body: "Check that the right people are assigned and that managers know who is included." },
          { title: "Watch the window", body: "Look at progress while the test is open so problems can be fixed early." },
          { title: "Debrief afterwards", body: "Review what worked and adjust the plan for the next scheduled run." },
        ],
      },
      {
        type: "text",
        heading: "Scheduling and fairness",
        paragraphs: [
          "A schedule treats everyone alike, which is its main strength. It also removes the temptation to launch tests only for people a manager is worried about, which can feel targeted. Where possible, apply the same schedule to everyone in a given role.",
          "Where a person cannot take part on the planned date, have a documented alternative ready. Exceptions handled consistently are easier to defend than ones improvised under pressure.",
        ],
      },
      {
        type: "text",
        heading: "Reviewing a schedule over time",
        paragraphs: [
          "A schedule is not something to set once and forget. After each run, look at who completed the test, who needed extra time and whether the chosen date helped or hindered. Small adjustments, such as moving away from a month that is always busy, can improve participation noticeably without changing the test itself.",
          "Keep a short note of each run: the date, the audience and any problems. Over a few cycles this record becomes the most useful input for planning the next one.",
        ],
      },
    ],
    faqs: [
      { q: "Can scheduled assessments include proctoring?", a: "Zorfly provides webcam proctoring and anti-cheating controls for assessments, which you can use according to your needs." },
      { q: "Do scheduled tests work with reminders?", a: "Yes. Automated reminders are designed to support scheduled assessments." },
      { q: "Can I schedule recruitment assessments?", a: "Recruitment uses its own drives and candidate access; see the recruitment section for details." },
    ],
    related: ["scheduling-an-assessment-window", "automated-reminders", "annual-reassessment-planning", "overview"],
    cta: { label: "Ask about scheduling", href: "/company/contact" },
  },
  {
    slug: "scheduling-an-assessment-window",
    title: "Scheduling an assessment window",
    h1: "How to choose an assessment window that works",
    seoTitle: "Choosing an Assessment Window: Practical Guide",
    description:
      "Advice on picking a start, end and length for an assessment window so participants can finish fairly without leaving tests open indefinitely.",
    eyebrow: "Guidance",
    lead: "A window is the span during which people may take a test. Getting it right is a matter of fairness and practicality, whatever tool you use.",
    audience: "Anyone planning when and for how long an assessment will be open",
    intent: "Learn how to decide on a sensible assessment window",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "Think about the people first",
        paragraphs: [
          "A window that suits the administrator is not always one that suits participants. Shift workers, people on leave, part-timers and those in other time zones all need a realistic chance to take the test under proper conditions.",
          "The aim is to make non-participation a real choice or a real problem, not an accident of the calendar. Look at working patterns before you pick dates, and avoid placing a window across a known busy period.",
        ],
      },
      {
        type: "steps",
        heading: "Choosing a window step by step",
        steps: [
          { title: "Start from the purpose", body: "A compliance check may need everyone done by a particular date, while a development check can be more relaxed." },
          { title: "Work back from the deadline", body: "Place the closing date first, then leave room before it for people to start and for follow-up." },
          { title: "Allow for absence", body: "Make the window long enough that a person on leave for a few days can still take part." },
          { title: "Allow time for proctoring needs", body: "If webcam proctoring applies, people need a quiet place and working equipment, so avoid very short windows." },
          { title: "Plan the aftermath", body: "Leave time between closing and any certification or reporting commitments." },
        ],
      },
      {
        type: "table",
        heading: "Trade-offs at a glance",
        columns: ["Choice", "Advantage", "Risk"],
        rows: [
          ["Short window", "Creates focus and a clear deadline", "Excludes people who are absent or busy"],
          ["Long window", "Flexible and fair to all", "Procrastination; uneven timing between participants"],
          ["Fixed start for everyone", "Comparable conditions", "Harder to organise across teams"],
          ["Staggered groups", "Reduces load on managers", "Question exposure between groups"],
        ],
      },
      {
        type: "callout",
        heading: "Protect test content",
        body: "The longer a window stays open and the more groups take it at different times, the more chance that test questions are discussed. Consider drawing from a broad question bank to reduce this risk.",
      },
      {
        type: "checklist",
        heading: "Window readiness checklist",
        items: [
          "Dates have been checked against holidays, shutdowns and busy periods.",
          "People who need adjustments have been identified and told how to ask.",
          "Participants know the opening date, closing date and how to start.",
          "Anyone who will be proctored knows what equipment and space they need.",
          "Someone is named to answer questions while the window is open.",
        ],
      },
      {
        type: "text",
        heading: "What to do when the window closes",
        paragraphs: [
          "Decide in advance how people who missed the window will be treated. A short follow-up opening for genuine absences is often fairer than treating every non-completion alike, but it should be offered openly and on stated terms.",
          "Closing is also the moment to review, not just to count. Note how many people struggled with timing or access, and use what you learn to set the next window better.",
        ],
      },
    ],
    faqs: [
      { q: "How long should a window be?", a: "There is no universal answer. Base it on working patterns, absence levels and how time-sensitive the result is." },
      { q: "Should I tell people when the window will open?", a: "Yes. Advance notice improves participation and reduces the need for chasing." },
    ],
    related: ["scheduled-assessments", "automated-reminders", "reminders-best-practice"],
  },
  {
    slug: "automated-reminders",
    title: "Automated reminders",
    h1: "Automated reminders for assessments and learning",
    seoTitle: "Automated Assessment Reminders in Zorfly",
    description:
      "Find out how automated reminders in Zorfly nudge participants about upcoming and outstanding assessments, saving administrators from chasing people by hand.",
    eyebrow: "Reminders",
    lead: "Most missed assessments are forgotten, not refused. Automated reminders close that gap without adding to anyone's workload.",
    audience: "Administrators and managers who currently chase participants manually",
    intent: "Understand what automated reminders do and when they help",
    source: "verified",
    layout: "feature",
    blocks: [
      {
        type: "text",
        heading: "What reminders are for",
        paragraphs: [
          "Zorfly lists automated reminders among its core capabilities. They let the platform prompt participants about assessments they need to take, so administrators do not have to send messages one by one.",
          "Reminders are especially useful alongside scheduled assessments. The schedule decides when a test is available; reminders help make sure the right people actually notice and complete it.",
          "Reporting also includes scheduled report emails, which serve a related purpose for managers who need regular summaries rather than individual prompts.",
        ],
      },
      {
        type: "cards",
        heading: "Where reminders help most",
        items: [
          { title: "Upcoming assessments", body: "Participants hear about a test before it opens, which gives them time to prepare or arrange their day." },
          { title: "Outstanding assessments", body: "People who have not yet started are prompted while the window is still open." },
          { title: "Retakes", body: "Someone who is meant to try again after learning can be reminded so it does not slip." },
          { title: "Recurring programmes", body: "Regular re-testing becomes routine rather than something a person has to remember." },
        ],
      },
      {
        type: "steps",
        heading: "A simple set-up approach",
        steps: [
          { title: "Decide who needs to hear", body: "Participants first, and managers where oversight is part of their role." },
          { title: "Decide the rhythm", body: "Pick a small number of reminders tied to the window rather than a constant stream." },
          { title: "Write for clarity", body: "Say what the assessment is, why it matters, when it closes and how to start." },
          { title: "Check the outcome", body: "Look at completion across the window and adjust for next time." },
        ],
      },
      {
        type: "callout",
        heading: "Configuration stays with your company",
        body: "Timing, wording and recipients are decided inside your workspace. No specific intervals or limits are implied here.",
      },
      {
        type: "table",
        heading: "Reminders and reports compared",
        columns: ["Tool", "Aimed at", "Purpose"],
        rows: [
          ["Automated reminders", "Participants", "Prompt people to take or finish an assessment"],
          ["Scheduled report emails", "Managers and stakeholders", "Deliver regular summaries of results"],
          ["Dashboards and analytics", "Administrators and analysts", "Explore results when needed"],
        ],
      },
      {
        type: "text",
        heading: "Making reminders part of a programme",
        paragraphs: [
          "Reminders work best when they are one part of a clear plan rather than a substitute for one. People respond when they know why an assessment matters, who asked for it and what happens with the result. A message that arrives without that context is easy to ignore.",
          "Before you switch reminders on, tell participants to expect them and who they will come from. This reduces confusion and avoids the impression of a message being unsolicited or suspicious.",
        ],
      },
      {
        type: "checklist",
        heading: "Reviewing how reminders performed",
        intro: "Questions worth asking once a window has closed.",
        items: [
          "Did completion rise noticeably after each reminder, or only after the last one?",
          "Did any group respond far less than others, and might the wording or sender explain it?",
          "Were there complaints about volume or timing?",
          "Did people ask questions that the reminder should have answered?",
          "Would fewer, better-timed messages have done the same job?",
        ],
      },
      {
        type: "text",
        heading: "Accessibility of reminders",
        paragraphs: [
          "Reminders reach people in different circumstances: on a phone between meetings, on a shared computer, or with assistive technology. Plain wording, short sentences and a single clear action help everyone, and make it easier for people to start the assessment without confusion.",
        ],
      },
    ],
    faqs: [
      { q: "Can reminders replace manager follow-up?", a: "They reduce routine chasing, but a personal conversation is still worthwhile for people who repeatedly miss deadlines." },
      { q: "Do reminders also apply to learning?", a: "They support the assessment and training activity your company configures; check your workspace settings for specifics." },
    ],
    related: ["reminders-best-practice", "scheduled-assessments", "scheduling-an-assessment-window", "overview"],
    cta: { label: "Log in to Zorfly", href: "https://app.zorfly.com/log-in" },
  },
  {
    slug: "reminders-best-practice",
    title: "Reminders best practice",
    h1: "Reminder best practice: helpful, not annoying",
    seoTitle: "Assessment Reminder Best Practice and Tone",
    description:
      "Guidance on how often to remind, what to say and whom to copy so assessment reminders raise completion without irritating participants or their managers.",
    eyebrow: "Guidance",
    lead: "A reminder is a small piece of communication that can be useful or wearing. This guidance applies to any reminder system.",
    audience: "Administrators writing and timing reminders for assessments and training",
    intent: "Learn how to write and time reminders that people respond to",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "checklist",
        heading: "The essentials of a good reminder",
        items: [
          "It states plainly what needs doing.",
          "It gives the deadline in a clear form.",
          "It tells the person how to begin, ideally with one obvious action.",
          "It explains in a sentence why this matters.",
          "It is short enough to read on a phone.",
          "It comes from a name or role people recognise.",
        ],
      },
      {
        type: "text",
        heading: "Frequency and tone",
        paragraphs: [
          "Too few reminders and people forget; too many and they learn to ignore them. A small number tied to meaningful moments, such as the opening of a window, its midpoint and shortly before it closes, usually works better than a steady drip.",
          "Tone matters as much as timing. Assessments can make people anxious, especially when proctored. A calm, supportive message that explains what to expect lands better than an alarming one. Avoid language that implies suspicion or threatens consequences unless a real policy requires it.",
        ],
      },
      {
        type: "table",
        heading: "Choosing the moment",
        columns: ["Moment", "Purpose", "Tone"],
        rows: [
          ["Before the window opens", "Preparation and awareness", "Informative"],
          ["At opening", "Call to action", "Direct and friendly"],
          ["Midway", "Catch those who have not started", "Gentle nudge"],
          ["Near closing", "Last chance", "Clear about the deadline"],
          ["After closing", "Follow-up for missed tests", "Practical, offering next steps"],
        ],
      },
      {
        type: "text",
        heading: "Involving managers sensibly",
        paragraphs: [
          "Managers can help, but not everyone benefits from a flood of copies. Consider giving managers a summary of who is outstanding near the end of the window rather than copying every individual message.",
          "Remember that participants may have reasons for delay. Make it easy to ask for help or an extension through a named contact.",
        ],
      },
      {
        type: "cards",
        heading: "Sample message elements",
        intro: "An illustrative example of how the parts of a reminder might read.",
        items: [
          { title: "Subject line", body: "Name the assessment and the closing date so the purpose is clear before the message is opened." },
          { title: "Opening sentence", body: "Say what is needed and by when, in plain words." },
          { title: "Reason", body: "One sentence on why the assessment matters to the person or the team." },
          { title: "Support", body: "Tell people who to contact if they need help or an adjustment." },
        ],
      },
      {
        type: "callout",
        heading: "Respect people's time",
        body: "If someone has already completed the assessment, they should not receive further prompts. Check that your set-up stops reminders once a test is done, and apologise quickly if one slips through.",
      },
      {
        type: "text",
        heading: "Handling replies and objections",
        paragraphs: [
          "Reminders sometimes prompt replies: someone is on leave, a person says they have already finished, or a participant is worried about being proctored. Decide beforehand who will answer, and prepare a few short, kind replies. A quick, human response turns a possible complaint into reassurance.",
          "Pay attention to patterns in what people say. If many ask the same question, put the answer in the next reminder so that it does not need to be asked again.",
        ],
      },
    ],
    faqs: [
      { q: "How many reminders are right?", a: "Few and well-timed. Three or four moments across a window is a common pattern, but adapt it to your culture and the importance of the test." },
      { q: "Should reminders mention proctoring?", a: "It helps to mention it once clearly, so people can prepare a suitable space and equipment." },
    ],
    related: ["automated-reminders", "scheduling-an-assessment-window", "scheduled-assessments"],
  },
  {
    slug: "annual-reassessment-planning",
    title: "Annual re-assessment planning",
    h1: "Planning annual re-assessment of mistake finding skills",
    seoTitle: "Planning Annual Re-Assessment for Teams",
    description:
      "A guide to planning yearly re-assessment: why skills drift, how to set a cycle, what to keep consistent and how to link results to learning and certificates.",
    eyebrow: "Guidance",
    lead: "Attention to detail is a habit that can drift. A regular cycle of re-assessment keeps standards visible and gives people a reason to keep their skills sharp.",
    audience: "Quality, training and HR leads planning a recurring programme",
    intent: "Plan a repeating re-assessment cycle that stays useful over time",
    source: "general-guidance",
    layout: "workflow",
    blocks: [
      {
        type: "text",
        heading: "Why repeat at all",
        paragraphs: [
          "A single assessment shows ability at one moment. Standards, style guides, tools and teams all change, and people's habits shift when work becomes routine. Re-assessing on a regular cycle shows whether performance is holding, improving or slipping.",
          "Annual is a common starting point because it is frequent enough to catch drift and infrequent enough not to feel burdensome. Your own rhythm may differ according to risk, role and how quickly your standards change.",
        ],
      },
      {
        type: "steps",
        heading: "Building the yearly cycle",
        steps: [
          { title: "Fix the calendar early", body: "Pick the window well in advance and avoid known busy periods. Scheduled assessments help make the plan concrete." },
          { title: "Refresh the content", body: "Vary the questions drawn from your question bank so the test is not identical each year, while keeping difficulty comparable." },
          { title: "Prepare people", body: "Offer learning materials or practice mode ahead of the window, so the test measures skill rather than surprise." },
          { title: "Run and remind", body: "Use reminders sparingly and consistently across the window." },
          { title: "Review results", body: "Compare against the previous cycle at the level of groups and roles, taking care with individual comparisons." },
          { title: "Close the loop", body: "Send people with gaps to targeted learning and recognise those who meet the standard with certification." },
        ],
      },
      {
        type: "checklist",
        heading: "Keep consistent year to year",
        items: [
          "The standard for passing, unless there is a documented reason to change it.",
          "The conditions of testing, including proctoring practice.",
          "The way results are reported to people and managers.",
          "The support offered to those who do not pass first time.",
        ],
      },
      {
        type: "callout",
        heading: "Be careful with comparisons",
        body: "Changes in questions, cohorts and conditions all affect results. Treat year-on-year differences as prompts for questions, not as proof of cause.",
      },
      {
        type: "table",
        heading: "Deciding who is re-assessed and when",
        columns: ["Group", "Possible approach", "Consideration"],
        rows: [
          ["Roles handling external documents", "More frequent cycle", "Errors are visible outside the company"],
          ["Internal support roles", "Annual cycle", "Balanced effort and benefit"],
          ["New starters", "At onboarding, then join the main cycle", "Baseline first"],
          ["People returning from long absence", "Assess on return", "Standards may have changed"],
        ],
      },
      {
        type: "text",
        heading: "Using the results well",
        paragraphs: [
          "The purpose of re-assessment is to improve work, not to rank people. Share group-level findings with managers, and use individual results mainly to direct support. If people believe the cycle is punitive, they will look for ways around it, and the data becomes less reliable.",
          "Reporting and analytics in Zorfly can help show patterns across teams, and the same findings can guide which learning materials to prepare before the next cycle begins.",
        ],
      },
      {
        type: "text",
        heading: "Communicating the programme",
        paragraphs: [
          "Annual re-assessment goes better when it is explained. Say at the start of the year that it is coming, what it is for and how results will be used. People who understand that the aim is to keep standards visible, not to catch them out, engage more honestly and tend to prepare sensibly.",
          "Share a short summary after each cycle too. Telling people what the group found, and what will be done about it, shows that the effort leads somewhere.",
        ],
      },
    ],
    faqs: [
      { q: "Does everyone need the same cycle?", a: "Not necessarily. Higher-risk roles may be re-assessed more often than others." },
      { q: "What if someone joins mid-year?", a: "Assess at onboarding, then bring them into the next regular cycle, or give them their own date based on their start." },
    ],
    related: ["scheduled-assessments", "certifications", "certificates-and-learning-paths", "automated-reminders"],
  },
  {
    slug: "scheduling-and-certification-faqs",
    title: "Scheduling and certification FAQs",
    h1: "Scheduling and certification: frequently asked questions",
    seoTitle: "Scheduling and Certification FAQs",
    description:
      "Quick answers about scheduled assessments, certificates, automated reminders and re-assessment in Zorfly, including what is configured by your company.",
    eyebrow: "FAQ",
    lead: "Short answers to the questions people most often ask about calendars, reminders and certificates.",
    audience: "Prospective and current customers looking for quick clarification",
    intent: "Find direct answers about scheduling and certification",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "text",
        heading: "How to read these answers",
        paragraphs: [
          "Zorfly confirms that it offers scheduled assessments, certifications, automated reminders and reporting. Specific settings are chosen by each company within its own workspace, so where an answer depends on configuration it says so rather than stating a figure.",
          "If your question is not answered here, the contact page is the best route to a clear answer for your situation.",
        ],
      },
      {
        type: "cards",
        heading: "Quick answers",
        items: [
          { title: "Can tests be planned ahead?", body: "Yes. Scheduled assessments let you plan tests for a chosen time." },
          { title: "Are reminders automatic?", body: "Yes. Automated reminders prompt participants without manual chasing." },
          { title: "Can people earn certificates?", body: "Yes. Certificates are part of Zorfly's reporting and recognition capabilities." },
          { title: "Does proctoring apply to scheduled tests?", body: "Webcam proctoring and anti-cheating controls are available as part of the assessment capability." },
        ],
      },
      {
        type: "checklist",
        heading: "Things to confirm for your own set-up",
        items: [
          "Which roles may schedule assessments and issue certificates.",
          "How reminders should be worded and timed for your culture.",
          "What counts as a pass for each certification.",
          "How long you will retain records of certification.",
          "Whether participants need to be told about proctoring in advance.",
        ],
      },
      {
        type: "text",
        heading: "Still unsure?",
        paragraphs: [
          "Guidance pages in this section cover assessment windows, reminders and annual re-assessment planning in more depth. For questions about how a specific setup would work for your organisation, get in touch and we can talk it through.",
        ],
      },
      {
        type: "table",
        heading: "Which page to read next",
        columns: ["If you are wondering about", "Read"],
        rows: [
          ["What a certification means", "Certifications"],
          ["What to check before issuing", "Issuing certificates"],
          ["Choosing dates and lengths", "Scheduling an assessment window"],
          ["Tone and frequency of messages", "Reminders best practice"],
          ["Running a yearly programme", "Annual re-assessment planning"],
        ],
      },
      {
        type: "callout",
        heading: "Advice versus capability",
        body: "Pages marked as guidance offer general advice that applies to any assessment programme. Statements about what Zorfly provides are limited to its confirmed capabilities, and anything else is configured by your company.",
      },
      {
        type: "steps",
        heading: "Getting a programme started",
        intro: "A short route from a first idea to a running programme.",
        steps: [
          { title: "Pick one skill", body: "Start with a single, clearly described mistake finding skill rather than a broad list." },
          { title: "Build and test the assessment", body: "Use the test builder and question bank, then try it with a few colleagues." },
          { title: "Plan the calendar", body: "Choose the window, the audience and the reminder moments." },
          { title: "Decide on recognition", body: "Agree the standard that will earn a certificate." },
          { title: "Review and repeat", body: "Look at the results, address gaps with learning materials and plan the next cycle." },
        ],
      },
      {
        type: "text",
        heading: "Who to involve",
        paragraphs: [
          "Programmes succeed when a small group shares ownership: someone who understands the skill, someone who administers the platform and a manager who will act on results. Bringing in participants' representatives early also helps, since they can warn you about timing or wording that will not work.",
        ],
      },
    ],
    faqs: [
      { q: "Can I schedule recurring assessments?", a: "Scheduled assessments support planned testing. How you structure recurrence is part of how your company configures its programme." },
      { q: "Can people retake an assessment?", a: "Zorfly includes retakes as part of its assessment capabilities." },
      { q: "Are certificates linked to learning?", a: "They can be. Certification can follow a learning path, as described on the certificates and learning paths page." },
      { q: "Who sees certification data?", a: "Access is role- and permission-based, and each company's data is isolated at database level." },
    ],
    related: ["overview", "scheduled-assessments", "certifications", "automated-reminders"],
    cta: { label: "Contact us", href: "/company/contact" },
  },
];
