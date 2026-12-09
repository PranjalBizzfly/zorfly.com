import type { PageContent } from "../types";

export const pages: PageContent[] = [
  {
    slug: "overview",
    title: "Reporting overview",
    h1: "Reporting for mistake finding assessments and training",
    seoTitle: "Zorfly Reporting: Dashboards, Analytics and Exports",
    description:
      "See how Zorfly reporting turns assessment and learning activity into dashboards, analytics, scheduled report emails, data exports and certificates.",
    eyebrow: "Reporting",
    lead:
      "Zorfly reporting brings assessment, learning and recruitment activity together so the right people can see where accuracy is strong and where it is slipping. This hub introduces each reporting topic and points you to the detail.",
    audience: "Managers, HR and training leads, hiring teams and administrators evaluating Zorfly",
    intent: "Understand what reporting Zorfly offers and where to read more",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "text",
        heading: "What reporting is for",
        paragraphs: [
          "A mistake finding assessment is only useful if its outcome reaches someone who can act on it. Zorfly assessments measure how well people spot grammatical, spelling, formatting and attention-to-detail errors, and the reporting area is where those outcomes become readable. It covers dashboards, analytics, scheduled report emails, data exports and certificates.",
          "Reporting is not a separate product bolted on at the end. It draws on the same assignments, auto-scored results, reviews, learning progress and recruitment drives that you already run in your company workspace. When a result is recorded, it is available to be reported on, subject to the role and permission settings your company has chosen.",
          "Because every company works in a fully isolated workspace, reporting only ever reflects your own organisation's activity. Nothing is blended with another tenant's data.",
        ],
      },
      {
        type: "cards",
        heading: "What this section covers",
        intro: "Each topic below has its own page. Start with the one closest to your question.",
        items: [
          { title: "Dashboards and analytics", body: "The at-a-glance view of activity and the deeper analysis of assessment outcomes across your people." },
          { title: "Results reporting", body: "Employee assessment results and candidate results, including how reviews fit alongside scored outcomes." },
          { title: "Learning and certificates", body: "Individual progress through learning materials and paths, plus certificates earned." },
          { title: "Scheduled emails and exports", body: "Getting reports to people without a login, and moving data into your own tools." },
          { title: "Role-based guidance", body: "What managers, HR and training leads, and hiring teams each tend to need from reports." },
          { title: "Practice guidance", body: "Reading results, spotting gaps, building a routine, interpreting results fairly and handling data responsibly." },
        ],
      },
      {
        type: "steps",
        heading: "A sensible way to approach reporting",
        steps: [
          { title: "Decide the question first", body: "Is it about a team's accuracy, an individual's progress, or a hiring shortlist? The question determines which report you open." },
          { title: "Start broad, then narrow", body: "Use dashboards for the overall picture, then move into analytics and individual results when something stands out." },
          { title: "Connect findings to action", body: "A capability gap is most valuable when it leads to targeted learning materials for the right employees." },
          { title: "Make it routine", body: "Scheduled report emails and a regular review slot keep reporting from becoming an occasional scramble." },
        ],
      },
      {
        type: "callout",
        heading: "Detail depends on your configuration",
        body: "What a given person can see is governed by role- and permission-based access, which your company configures. If a report you expect is missing for a user, check their role before assuming data is absent.",
      },
      {
        type: "text",
        heading: "How the pieces fit together",
        paragraphs: [
          "Think of reporting as three layers. The first is the summary layer, where dashboards tell you whether anything needs attention. The second is the explanation layer, where analytics and individual results show why. The third is the distribution layer, where scheduled report emails, data exports and certificates carry the findings to people and systems that need them. Most questions are answered by moving down through the layers in order, so resist the urge to jump straight to raw data when a summary would do. If you are unsure where to begin, read the dashboards page first, then the guidance pages on reading results and interpreting fairly.",
        ],
      },
    ],
    faqs: [
      { q: "Does reporting cover recruitment as well as employees?", a: "Yes. Reporting spans employee assessments, learning progress and recruitment, including ranked candidate results from recruitment drives." },
      { q: "Can reports leave the platform?", a: "Zorfly supports data exports and scheduled report emails, so information can reach people and tools outside the dashboard." },
    ],
    related: ["dashboards", "assessment-analytics", "data-exports", "reporting-faqs"],
    cta: { label: "Explore the dashboards", href: "/reporting/dashboards" },
  },
  {
    slug: "dashboards",
    title: "Dashboards",
    h1: "Dashboards that show assessment activity at a glance",
    seoTitle: "Assessment and Learning Dashboards for Teams",
    description:
      "Learn how Zorfly dashboards give managers and administrators a quick view of assessment, learning and recruitment activity before they dig into detail.",
    eyebrow: "Reporting dashboards",
    lead:
      "Dashboards are the front door to Zorfly reporting. They summarise what is happening across assessments, learning and recruitment so you can decide where to look closer.",
    audience: "Managers and administrators who want a quick read on current activity",
    intent: "Find out what a reporting dashboard is for and how to use it well",
    source: "verified",
    layout: "feature",
    blocks: [
      {
        type: "text",
        heading: "The role of a dashboard",
        paragraphs: [
          "A dashboard is a summary surface. It is designed to answer the first question anyone asks when they log in: is anything needing my attention? Rather than opening individual results one by one, you get an overview and then follow what stands out.",
          "In Zorfly, dashboards sit inside your company's isolated workspace and draw on the assessment, learning and recruitment activity recorded there. The exact panels you see depend on your role and permissions, so an administrator, a manager and a recruiter may each land on a different view.",
        ],
      },
      {
        type: "checklist",
        heading: "Questions a dashboard helps you answer",
        items: [
          "Have the assessments I assigned been taken, and what is still outstanding?",
          "Which areas of mistake finding look strong, and which look weaker?",
          "Is learning progress moving for the people who were given training materials?",
          "Are recruitment drives producing candidates ready to review?",
          "Is there anything I should drill into using analytics or individual results?",
        ],
      },
      {
        type: "steps",
        heading: "Using a dashboard effectively",
        steps: [
          { title: "Open it with a purpose", body: "Decide whether you are checking on completion, quality of results or progress in learning before you start scanning." },
          { title: "Note what stands out", body: "Look for items that are different from what you expected, in either direction, rather than reading every figure." },
          { title: "Drill down", body: "Move from the overview into assessment analytics, employee results or candidate results to understand the cause." },
          { title: "Record the decision", body: "Write down the action you take, such as assigning materials or scheduling a retake, so the next review has context." },
        ],
      },
      {
        type: "callout",
        heading: "Dashboards summarise, they do not decide",
        body: "A summary view can hide detail. Treat a dashboard as a pointer to where a conversation or deeper review is needed, not as a verdict on a person.",
      },
      {
        type: "text",
        heading: "Making dashboards part of a routine",
        paragraphs: [
          "Dashboards are most valuable when checked on a predictable rhythm. A weekly look for a manager or a monthly look for an HR lead gives you trend awareness that one-off visits cannot. Pair that with scheduled report emails for people who prefer information to arrive in their inbox.",
        ],
      },
      {
        type: "text",
        heading: "Choosing what to act on",
        paragraphs: [
          "When a dashboard shows several things at once, prioritise by consequence. An overdue assessment for a live recruitment drive usually matters more than a gentle dip in a long-running training programme. Equally, a small change in an area that affects customer-facing documents may deserve more attention than a larger change somewhere low-risk. Judgement about consequence comes from you and your colleagues, not from the screen, so agree in advance which areas are most sensitive. That agreement makes dashboard reviews quicker and keeps attention on the items that genuinely need a decision.",
        ],
      },
      {
        type: "checklist",
        heading: "Questions to ask when you open a dashboard",
        intro: "A dashboard is a prompt for questions, not a verdict. These habits keep a quick glance useful.",
        items: [
          "Which period or group am I looking at, and is it the one I meant?",
          "Is anything unusual, such as a sudden change, an empty area or an activity that has stalled?",
          "Does the pattern match what I already know about recent assignments, deadlines or schedules?",
          "Would a second person reading this reach the same conclusion?",
          "Which single next step, if any, does this justify: open analytics, contact someone, or nothing?",
        ],
      },
    ],
    faqs: [
      { q: "Should I make decisions from the dashboard alone?", a: "Treat it as a starting point. Move into analytics or individual results before acting on anything that affects a person." },
      { q: "Will everyone see the same dashboard?", a: "Not necessarily. Access is role- and permission-based, so what appears depends on how your company has configured each user." },
      { q: "Where do I go after the dashboard?", a: "Typically to assessment analytics for patterns, or to individual employee or candidate results for specifics." },
    ],
    related: ["overview", "assessment-analytics", "scheduled-report-emails", "reporting-for-managers"],
    cta: { label: "Log in to Zorfly", href: "https://app.zorfly.com/log-in" },
  },
  {
    slug: "assessment-analytics",
    title: "Assessment analytics",
    h1: "Assessment analytics: finding patterns in mistake finding results",
    seoTitle: "Assessment Analytics for Mistake Finding Tests",
    description:
      "Understand how assessment analytics in Zorfly help you look across scored results, compare groups and see where accuracy on spotting errors is weakest.",
    eyebrow: "Reporting analytics",
    lead:
      "Where a dashboard summarises, analytics explains. Assessment analytics help you look across many scored results to see patterns in how people find, or miss, workplace mistakes.",
    audience: "Training leads, HR teams and managers analysing assessment outcomes",
    intent: "Learn what assessment analytics are for and how to approach them",
    source: "verified",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "From single scores to patterns",
        paragraphs: [
          "One person's score tells you about one person on one day. Analytics become useful when you step back and ask what is common. If many people struggle with a particular kind of error, such as formatting inconsistencies or subtle spelling slips, the cause may lie in training, process or tooling rather than in individuals.",
          "Zorfly auto-scores assessments drawn from a shared question bank, so results are recorded consistently. Analytics build on that consistency, which makes comparison across people and across time more meaningful than comparing marks assigned by different markers.",
        ],
      },
      {
        type: "cards",
        heading: "Angles worth exploring",
        items: [
          { title: "By assessment", body: "Compare outcomes between different tests to see whether one is unusually hard or easy for the audience." },
          { title: "By group", body: "Where your org chart supports it, look at teams or departments side by side to spot where support is needed." },
          { title: "By error type", body: "Mistake finding covers grammatical, spelling, formatting and attention-to-detail errors. Patterns by type point to specific learning needs." },
          { title: "Over time", body: "Retakes and repeat assessments let you see whether targeted learning is making a difference." },
        ],
      },
      {
        type: "steps",
        heading: "A simple analysis routine",
        steps: [
          { title: "Frame a hypothesis", body: "For example, new starters may find formatting errors harder than experienced staff. Having a question prevents aimless browsing." },
          { title: "Check the basis", body: "Confirm that the people being compared took comparable assessments under comparable conditions." },
          { title: "Look for consistency", body: "A pattern that appears across several assessments is more convincing than one that appears once." },
          { title: "Link to action", body: "Turn the finding into a learning assignment, a process review or a follow-up assessment." },
        ],
      },
      {
        type: "callout",
        heading: "Mind the sample",
        body: "Patterns drawn from a very small group can mislead. Treat small samples as prompts for questions rather than as conclusions.",
      },
      {
        type: "text",
        heading: "Questions to bring to the data",
        paragraphs: [
          "Good analysis is mostly good questions. Ask whether a result is unusual compared with earlier rounds, whether it holds for every group or only one, and whether it matches what supervisors observe in everyday work. Ask also what you would do differently if the answer came out the other way; if nothing would change, the analysis may not be worth the time. Finally, share findings in plain language. A short note saying that formatting errors were the most commonly missed type, and what is being done about it, is far more useful to most readers than a pile of tables.",
        ],
      },
      {
        type: "table",
        heading: "Questions analytics can help you answer",
        intro: "These are general analysis questions, with the kind of follow-up each one usually leads to. They describe how to use analytics, not specific screens.",
        columns: ["Question", "Why it matters", "Typical follow-up"],
        rows: [
          ["Do errors cluster around one mistake type?", "Grammar, spelling, formatting and attention-to-detail slips call for different practice.", "Choose learning materials aimed at that mistake type."],
          ["Is a weakness confined to one team or spread across the company?", "A narrow pattern suggests local coaching; a broad one suggests a gap in general training.", "Decide whether to target a group or run a wider programme."],
          ["Did the assessment itself behave oddly?", "If nearly everyone misses the same item, the item may be unclear rather than the people weak.", "Review the question wording in the question bank."],
          ["Is there movement after training?", "Comparing results before and after learning shows whether the materials helped.", "Keep, adjust or replace the materials."],
        ],
      },
      {
        type: "callout",
        heading: "Analyse in a consistent order",
        body: "Fix the question, the group and the assessment version before you look at any number. Changing all three at once makes it impossible to tell what caused a difference.",
      },
    ],
    faqs: [
      { q: "How much data do I need before drawing conclusions?", a: "Zorfly does not set a threshold for you. As general advice, be cautious with very small groups, where one person can distort the picture." },
      { q: "Is the analytics view the same as the dashboard?", a: "They are related but distinct. Dashboards give a broad summary; analytics support deeper exploration of assessment outcomes." },
      { q: "Can analytics drive learning?", a: "Yes. Highlighting capability gaps is what lets targeted learning materials reach the right employees." },
    ],
    related: ["dashboards", "spotting-capability-gaps", "employee-assessment-results", "interpreting-results-fairly"],
  },
  {
    slug: "employee-assessment-results",
    title: "Employee assessment results",
    h1: "Employee assessment results: what you can review and how",
    seoTitle: "Employee Assessment Results and Review in Zorfly",
    description:
      "Find out how employee assessment results are recorded in Zorfly, from auto-scored outcomes and reviews to retakes, and how to use them with your team.",
    eyebrow: "Employee results",
    lead:
      "Every assessment an employee completes produces a result you can look at. This page explains how those results fit into reporting and how to use them constructively.",
    audience: "Managers, HR and training leads reviewing employee outcomes",
    intent: "Understand how employee results are reported and used",
    source: "verified",
    layout: "usecase",
    blocks: [
      {
        type: "text",
        heading: "Where results come from",
        paragraphs: [
          "When an employee is assigned an assessment and completes it, Zorfly auto-scores the outcome. Assessments may range from multiple-choice questions to practical exercises where the person identifies faults in images, documents or videos. Anti-cheating controls and webcam proctoring can be part of how the assessment is run, depending on how your company set it up.",
          "The resulting records sit in your company workspace and form the basis of employee-level reporting. From there you can review outcomes, consult reviews where they apply, and see whether a retake has been offered.",
        ],
      },
      {
        type: "checklist",
        heading: "What to check when reviewing a result",
        items: [
          "Which assessment was taken and what it was designed to measure.",
          "Whether the result reflects a first attempt or a retake.",
          "Whether any review has been added alongside the automated score.",
          "How this result compares with the person's earlier results, where they exist.",
          "What learning, if any, has already been assigned in response.",
        ],
      },
      {
        type: "text",
        heading: "Illustrative example",
        paragraphs: [
          "This is an illustrative example, not real data. A team lead notices that an employee completed a proofreading assessment and that attention-to-detail items were the weaker area. Rather than drawing conclusions about the person, the lead checks whether the assessment was a first attempt, reads any review notes, and then asks for learning materials aimed at that kind of error to be assigned. A later retake shows whether the targeted practice helped.",
        ],
      },
      {
        type: "cards",
        heading: "Good uses of employee results",
        items: [
          { title: "Targeted development", body: "Use gaps to point people to relevant learning materials instead of generic training." },
          { title: "Recognition", body: "Strong results are worth acknowledging and may feed into certificates." },
          { title: "Role fit conversations", body: "For roles where accuracy matters, results provide a factual starting point for discussion." },
        ],
      },
      {
        type: "text",
        heading: "Sharing results with the employee",
        paragraphs: [
          "People tend to engage better with results they can see and discuss. Where your process allows, walk through the outcome with the employee, explain which kinds of mistakes were missed and what learning is available. Keep the tone practical. The point is to show a route to improvement, such as relevant materials, practice mode and a retake. Avoid comparing the person with colleagues in the conversation. Focus on their own trajectory, and agree when you will look at their results again so the discussion leads somewhere.",
        ],
      },
      {
        type: "checklist",
        heading: "Before you discuss a result with an employee",
        intro: "A result conversation goes better when you have prepared. This is general practice advice.",
        items: [
          "Confirm which assessment and which attempt the result belongs to, especially if retakes are allowed.",
          "Look at the kinds of mistakes missed, not just the overall outcome.",
          "Check whether a review has added context to the automated score.",
          "Note any proctoring observations separately from the score itself and handle them with care.",
          "Decide in advance what support you can offer, such as targeted learning materials.",
          "Keep the conversation about the work, and agree a date to look at progress again.",
        ],
      },
      {
        type: "callout",
        heading: "Results are personal data",
        body: "Treat an individual's results as information about a person. Share them only with people whose role requires it, and use the permission settings your company has configured to enforce that.",
      },
    ],
    faqs: [
      { q: "Should employees see their own results?", a: "That is a policy choice for your company. Many organisations find that sharing results alongside a learning plan makes them more useful, but Zorfly leaves the decision to you." },
      { q: "Who can see an employee's results?", a: "That is governed by role- and permission-based access configured by your company, so visibility can be limited to those who need it." },
      { q: "Do results include reviews?", a: "Zorfly supports reviews as part of the assessment area, so they can accompany automated scoring where your process uses them." },
    ],
    related: ["assessment-reviews-and-reporting", "learning-progress-reports", "reading-results", "reporting-and-data-privacy"],
  },
  {
    slug: "candidate-results-reporting",
    title: "Candidate results reporting",
    h1: "Candidate results reporting for recruitment drives",
    seoTitle: "Candidate Results Reporting and Ranked Shortlists",
    description:
      "See how candidate results from Zorfly recruitment drives are reported, including ranked results from proctored assessments taken via public application links.",
    eyebrow: "Recruitment reporting",
    lead:
      "When candidates take the same proctored assessments used for employees, the outcomes come back as ranked results your hiring team can review side by side.",
    audience: "Recruiters and hiring managers using recruitment drives",
    intent: "Learn how candidate results are reported and used in shortlisting",
    source: "verified",
    layout: "workflow",
    blocks: [
      {
        type: "steps",
        heading: "From application to ranked results",
        steps: [
          { title: "Set up a recruitment drive", body: "A drive groups the candidates for a role and the assessment they will take." },
          { title: "Invite or open access", body: "Candidates arrive through invite-only access or via public application links, then use the candidate portal." },
          { title: "Candidates complete the assessment", body: "The assessment is auto-scored and can use proctoring and anti-cheating controls." },
          { title: "Review ranked results", body: "Results are presented in ranked form so you can see who performed strongest on the test." },
        ],
      },
      {
        type: "text",
        heading: "What ranking tells you, and what it does not",
        paragraphs: [
          "Ranked results are a quick way to orient a shortlist. They show relative performance on a mistake finding assessment, which is a direct signal for roles where accuracy and attention to detail matter, such as editing, administration, quality checks or customer communication.",
          "A ranking is not a hiring decision. It captures performance on one structured exercise. Interviews, experience and role requirements still matter, and a sensible process treats the assessment as one input among several.",
        ],
      },
      {
        type: "checklist",
        heading: "Before you act on candidate rankings",
        items: [
          "Confirm all candidates took the same assessment under the same conditions.",
          "Check whether proctoring flagged anything that needs a human look.",
          "Agree in advance how much weight the assessment carries.",
          "Decide how close scores should be treated as effectively equal.",
          "Keep candidate data handling in line with your own policies.",
        ],
      },
      {
        type: "callout",
        heading: "Candidates are not employees",
        body: "Candidate results belong to a hiring process. Handle them according to your organisation's own retention and privacy practices, and restrict access to those involved in the decision.",
      },
      {
        type: "text",
        heading: "Keeping the candidate experience in mind",
        paragraphs: [
          "Reporting is for the hiring team, but the process behind it shapes how candidates feel about your organisation. Clear instructions, a smooth route through the candidate portal and honest information about proctoring all lead to cleaner results and better impressions. Consider telling candidates in advance what the assessment covers and how it fits into the wider selection process. When results are used consistently and candidates understand the approach, the ranked outcomes you report on are more likely to reflect genuine ability rather than confusion or anxiety about an unfamiliar format.",
        ],
      },
      {
        type: "text",
        heading: "Handling ties and near misses",
        paragraphs: [
          "Rankings imply more precision than an assessment can always deliver. Two candidates separated by a very small margin should usually be treated as equivalent on this measure, and the decision between them made on other evidence. Likewise, a candidate just below a line you drew in advance may deserve a second look at their proctoring record and any review. Deciding how to handle near misses before the results arrive keeps the process even-handed and easier to defend if someone asks how a shortlist was formed.",
        ],
      },
      {
        type: "callout",
        heading: "Compare candidates on equal terms",
        body: "A ranking is only as fair as the conditions behind it. Before you read a ranked list, confirm that candidates took the same assessment under the same proctoring settings, and treat close results as ties worth a second look rather than a strict order.",
      },
    ],
    faqs: [
      { q: "What should we do with candidates who narrowly miss the shortlist?", a: "As general advice, decide the cut-off logic before the drive begins, then apply it consistently. Reviewing borderline cases against the same criteria avoids ad hoc exceptions." },
      { q: "Are candidate results ranked automatically?", a: "Zorfly's recruitment capability includes ranked results, so candidates can be compared on their assessment outcomes." },
      { q: "Can the same test be used for hiring and internal staff?", a: "Yes. The same proctored assessments can be extended to recruitment via public application links." },
    ],
    related: ["reporting-for-hiring-teams", "interpreting-results-fairly", "reporting-and-data-privacy", "data-exports"],
    cta: { label: "See recruitment", href: "/recruitment" },
  },
  {
    slug: "learning-progress-reports",
    title: "Learning progress reports",
    h1: "Learning progress reports: tracking individuals through training",
    seoTitle: "Learning Progress Reports for Individual Tracking",
    description:
      "Learn how Zorfly tracks individual learning progress across materials, learning paths and graded learning tests, and how to use progress reports in practice.",
    eyebrow: "Learning reporting",
    lead:
      "Training only matters if it is completed and absorbed. Learning progress reports show how individuals are moving through the materials and paths they have been given.",
    audience: "Training leads, managers and learners' supervisors",
    intent: "Understand what learning progress reporting offers",
    source: "verified",
    layout: "feature",
    blocks: [
      {
        type: "text",
        heading: "Closing the loop from assessment to learning",
        paragraphs: [
          "Zorfly is built around a loop. An assessment highlights a capability gap, learning materials are directed to the right employees, and progress is tracked as each person works through them. Learning progress reports are where you see that second half of the loop.",
          "The learning area includes a material library, learning paths, graded learning tests and practice mode, with individual progress tracking running across them. Reporting makes that tracking visible to the people responsible for development.",
        ],
      },
      {
        type: "cards",
        heading: "What progress reporting can inform",
        items: [
          { title: "Who has started", body: "See whether assigned learning has actually begun, which is often the first obstacle." },
          { title: "How far along", body: "Follow movement through learning paths so you can offer help before someone stalls." },
          { title: "How learning tests went", body: "Graded learning tests give a measure of whether material was understood." },
          { title: "Practice activity", body: "Practice mode lets people rehearse spotting errors without it counting as a formal attempt, and you may use that engagement as context." },
        ],
      },
      {
        type: "steps",
        heading: "Using progress reports well",
        steps: [
          { title: "Check progress against intent", body: "Compare where someone is with when you expected them to finish, using the timeline your company has chosen." },
          { title: "Support, do not police", body: "A lack of progress often reflects workload or access issues. Ask before assuming disengagement." },
          { title: "Verify with a follow-up", body: "A later assessment or retake shows whether learning translated into better error spotting." },
        ],
      },
      {
        type: "callout",
        heading: "Progress is not proficiency",
        body: "Finishing a learning path shows activity and, with graded tests, some understanding. Confirm real improvement through follow-up assessments.",
      },
      {
        type: "text",
        heading: "Reading stalls and surges",
        paragraphs: [
          "Progress is rarely smooth. A learner may be inactive for a fortnight because of a busy period and then complete several items in a day. Look at the overall direction rather than single data points. Where progress has genuinely stopped, a short conversation usually reveals whether the cause is workload, unclear expectations, difficulty with the material or something else entirely. Fixing the cause is more productive than sending a generic nudge. Where progress is strong, say so; recognition is cheap and encourages the habit you want to see across the team.",
        ],
      },
      {
        type: "text",
        heading: "Connecting progress to the original gap",
        paragraphs: [
          "Progress data is most meaningful when you remember why the learning was assigned. Keep a note of the capability gap that triggered each assignment, for instance repeated spelling misses in documents, and judge progress against that goal rather than against completion alone. When the follow-up assessment arrives, you can then say whether the specific weakness has eased, which is a far more useful statement than saying the learner finished their materials.",
        ],
      },
      {
        type: "checklist",
        heading: "What a healthy progress review looks like",
        intro: "When you review learner progress, these signals are worth checking. They are advice for interpretation, not fixed measures.",
        items: [
          "Learners have started the materials assigned to them, rather than leaving them untouched.",
          "Progress through a learning path is steady instead of stalling at one point.",
          "Graded learning test outcomes reflect the mistake types the path was meant to address.",
          "Practice mode is being used where you encouraged it.",
        ],
      },
    ],
    faqs: [
      { q: "What if someone is not progressing?", a: "Start by asking, not assuming. Materials may be unclear, workload may be the obstacle, or the person may need a different approach." },
      { q: "Does reporting cover practice mode?", a: "Individual progress tracking is part of the learning area. How practice activity appears is shaped by your configuration." },
      { q: "Can I link progress to the original gap?", a: "Yes in practice: look at the assessment result that prompted the learning, then at progress and any retake." },
    ],
    related: ["employee-assessment-results", "spotting-capability-gaps", "reporting-for-hr-and-training-leads", "building-a-reporting-routine"],
    cta: { label: "Explore learning paths", href: "/learning/learning-paths" },
  },
  {
    slug: "scheduled-report-emails",
    title: "Scheduled report emails",
    h1: "Scheduled report emails: reports that come to you",
    seoTitle: "Scheduled Report Emails for Assessment Results",
    description:
      "Find out how scheduled report emails in Zorfly deliver reporting to stakeholders automatically, and how to decide who should receive what and when.",
    eyebrow: "Automated delivery",
    lead:
      "Not everyone wants to log in to check numbers. Scheduled report emails deliver reporting to people on a regular basis, so insight arrives without being chased.",
    audience: "Administrators setting up reporting and stakeholders who prefer email",
    intent: "Understand scheduled report emails and plan their use",
    source: "verified",
    layout: "workflow",
    blocks: [
      {
        type: "text",
        heading: "Why scheduled delivery helps",
        paragraphs: [
          "Reports that depend on someone remembering to look tend to get looked at only when something goes wrong. A scheduled email shifts the effort. The report arrives on a rhythm, and attention follows.",
          "This is especially useful for senior stakeholders, department heads or external-facing leads who care about the outcome but do not work in the platform every day. It also supports consistent review cycles, because everyone is looking at information produced on the same schedule.",
        ],
      },
      {
        type: "steps",
        heading: "Planning a scheduled report",
        steps: [
          { title: "Choose the audience", body: "Decide who needs the report and what decision it supports for them." },
          { title: "Choose the rhythm", body: "Match frequency to how fast things change. Fast-moving recruitment drives and slower training programmes need different cadences." },
          { title: "Keep scope tight", body: "A focused report is read. A sprawling one is ignored." },
          { title: "Check recipients", body: "Confirm each recipient should see the contents, given your access and privacy rules." },
          { title: "Review periodically", body: "Remove reports no one acts on, and add new ones when priorities change." },
        ],
      },
      {
        type: "checklist",
        heading: "Good practice for report emails",
        items: [
          "Send to roles that need the information, not everyone.",
          "Avoid including more individual detail than recipients require.",
          "Treat the email as sensitive, because it may contain people data.",
          "Pair the email with a named person responsible for acting on it.",
          "Ask recipients occasionally whether the report still helps them.",
        ],
      },
      {
        type: "callout",
        heading: "Setup specifics",
        body: "The exact options for frequency, content and recipients are configured in your workspace. If you need to discuss what your plan supports, contact us.",
      },
      {
        type: "text",
        heading: "Making emails worth opening",
        paragraphs: [
          "A scheduled email competes with every other message in an inbox. To earn attention, keep the subject and content tied to a decision the recipient actually makes. Agree what a normal report looks like so that something unusual stands out. If recipients repeatedly ignore the email, treat that as feedback: either the content is wrong, the schedule is wrong, or the recipient does not need it. Remove or redesign it rather than letting it become background noise that trains people to ignore reporting altogether.",
        ],
      },
      {
        type: "text",
        heading: "Handling changes in who needs what",
        paragraphs: [
          "People change roles, projects finish and priorities shift. A report that was important last quarter may be irrelevant now, and a new stakeholder may need one. Build a light review into your routine so the list of scheduled emails and their recipients stays current. Doing so also reduces the chance that someone who has left a role keeps receiving information about people they no longer oversee, which is a common and avoidable privacy slip.",
        ],
      },
      {
        type: "callout",
        heading: "Keep report emails short in purpose",
        body: "A report email works best when each recipient can say in one sentence why they receive it. If nobody acts on a scheduled report for several cycles, ask whether it should be changed, redirected or retired.",
      },
    ],
    faqs: [
      { q: "Who should receive scheduled reports?", a: "As a rule, only people who will act on the content. Restricting the list also limits how widely personal results are circulated." },
      { q: "Do recipients need a Zorfly login?", a: "That depends on how the report is configured and what your company allows. Contact us to discuss your specific requirements." },
      { q: "How does this relate to automated reminders?", a: "Reminders prompt people to complete assessments, while report emails inform stakeholders about outcomes. They serve different audiences." },
    ],
    related: ["dashboards", "building-a-reporting-routine", "reporting-and-data-privacy", "reporting-for-managers"],
    cta: { label: "Talk to us about your needs", href: "/company/contact" },
  },
  {
    slug: "data-exports",
    title: "Data exports",
    h1: "Data exports: taking assessment data into your own tools",
    seoTitle: "Data Exports for Assessment and Training Records",
    description:
      "Learn when and why to use Zorfly data exports to move assessment and training information into your own analysis, records or reporting workflows.",
    eyebrow: "Exports",
    lead:
      "Some questions are best answered in your own tools. Data exports let you take Zorfly information out of the platform for deeper analysis, record keeping or sharing.",
    audience: "HR analysts, administrators and leads who work in their own reporting tools",
    intent: "Understand data exports and how to use them responsibly",
    source: "verified",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "Why export at all",
        paragraphs: [
          "Dashboards and analytics inside Zorfly answer most day-to-day questions. Exports cover the rest: combining assessment outcomes with other organisational information, producing a board paper in your preferred format, or archiving results according to your own records practice.",
          "Export is part of Zorfly reporting alongside dashboards, analytics, scheduled report emails and certificates. The specific data sets and file options available are determined by the platform and your configuration, so check what your workspace offers rather than assuming a format.",
        ],
      },
      {
        type: "checklist",
        heading: "Before you export",
        items: [
          "Define exactly what question the export will answer.",
          "Export only the fields and people you need.",
          "Check your role permits the export and that it is appropriate for the purpose.",
          "Decide where the file will be stored and who can open it.",
          "Plan when the file will be deleted or archived.",
        ],
      },
      {
        type: "cards",
        heading: "Typical reasons teams export",
        items: [
          { title: "Combined analysis", body: "Relating assessment outcomes to other information your organisation holds." },
          { title: "Formal records", body: "Keeping a snapshot for audits, reviews or programme documentation." },
          { title: "Presentations", body: "Preparing summaries for leadership in your usual format." },
          { title: "Hiring reviews", body: "Sharing a shortlist discussion pack with a hiring panel, handled carefully." },
        ],
      },
      {
        type: "callout",
        heading: "Exported data leaves platform controls",
        body: "Inside Zorfly, access follows role- and permission-based rules and company data is isolated. Once exported, the file is governed by your own handling practices, so apply them deliberately.",
      },
      {
        type: "text",
        heading: "Documenting what you export",
        paragraphs: [
          "A file named final-v2 sitting in a shared drive is a common source of confusion. When you export, note the date, the purpose and the scope, either in the file name or in a short companion note. That way, anyone who finds it later can tell what it represents and whether it is still current. Re-run an export rather than editing an old one when you need fresh figures, and keep your analysis steps written down so a colleague can reproduce your conclusions from the same starting data.",
        ],
      },
      {
        type: "text",
        heading: "Checking exports before you share them",
        paragraphs: [
          "Open the file and look at it before it goes anywhere. Confirm it contains only the people and fields you intended, that nothing sensitive slipped in, and that the numbers match what you saw in the platform. A thirty-second check prevents most embarrassing mistakes. If the audience is wider than the original analysts, consider summarising rather than forwarding the raw file, so recipients get the conclusion without receiving personal detail they do not need.",
        ],
      },
      {
        type: "steps",
        heading: "Planning an export before you run it",
        intro: "A little planning keeps exports small, useful and safe. This is general advice on process.",
        steps: [
          { title: "State the purpose", body: "Write down the question the data must answer. An export without a purpose tends to be kept, forgotten and eventually shared by accident." },
          { title: "Choose the narrowest scope", body: "Take only the groups, assessments and fields the purpose needs, rather than everything available." },
          { title: "Decide where it will live", body: "Pick a storage location with suitable access limits before the file exists, and name an owner." },
          { title: "Set a deletion point", body: "Agree when the copy will be removed, so old personal results do not linger in spreadsheets." },
        ],
      },
    ],
    faqs: [
      { q: "Is an export the same as a scheduled report email?", a: "No. An export moves data to your own tools for analysis, while a scheduled report email delivers an update to people on a timetable." },
      { q: "What formats can I export to?", a: "Available formats depend on your workspace. Rather than assume, check in the platform or contact us to discuss your needs." },
      { q: "Should I export everything regularly?", a: "Usually not. Smaller, purposeful exports reduce risk and make analysis easier." },
    ],
    related: ["reporting-and-data-privacy", "candidate-results-reporting", "reporting-for-hr-and-training-leads", "scheduled-report-emails"],
  },
  {
    slug: "certificates-reporting",
    title: "Certificates reporting",
    h1: "Certificates reporting: recording who has qualified",
    seoTitle: "Certificates Reporting for Assessments and Training",
    description:
      "See how certificates fit into Zorfly reporting, helping you track who has earned recognition for assessment or training achievement and when to follow up.",
    eyebrow: "Certificates",
    lead:
      "Certificates give achievement a visible record. Reporting on them shows who has qualified, which supports compliance-style follow-up and recognition.",
    audience: "Training leads and administrators managing certification programmes",
    intent: "Learn how certificates appear in reporting and how to use that view",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "text",
        heading: "Certificates in the reporting picture",
        paragraphs: [
          "Zorfly includes certificates among its reporting capabilities, and certifications are part of the wider scheduling and certification area. A certificate marks that someone has met whatever standard your company has set for an assessment or learning programme.",
          "From a reporting perspective, certificates answer a straightforward question: who has achieved it and who has not yet. That is often exactly what a lead needs to prepare for a review, plan reminders or celebrate progress.",
        ],
      },
      {
        type: "table",
        heading: "Questions certificate reporting helps with",
        columns: ["Question", "Why it matters"],
        rows: [
          ["Who has earned a certificate?", "Shows completed qualification and supports recognition."],
          ["Who is still outstanding?", "Identifies people to remind or support."],
          ["Which programmes lead to certificates?", "Helps you see whether the programme structure is working."],
          ["Has anyone needed a retake before qualifying?", "Suggests where learning materials or difficulty might need review."],
        ],
      },
      {
        type: "steps",
        heading: "Using certificate reports",
        steps: [
          { title: "Define what qualifying means", body: "Decide in advance what standard a certificate represents so the report has a clear meaning." },
          { title: "Review regularly", body: "Check outstanding items on a schedule, and pair with automated reminders where appropriate." },
          { title: "Follow up on gaps", body: "Offer learning materials and retakes to those who have not yet qualified." },
        ],
      },
      {
        type: "callout",
        heading: "Be precise in claims",
        body: "A certificate shows achievement within your own programme. Avoid presenting it as a recognised external qualification or compliance standard unless that is truly the case in your organisation.",
      },
      {
        type: "text",
        heading: "Planning around certificates",
        paragraphs: [
          "Certificates work best when they are part of a deliberate programme rather than an afterthought. Decide who should hold one, how soon after joining, and whether and when it should be renewed through a fresh assessment. Then use reporting to see who is on track. Combine this with scheduled assessments and automated reminders so people are prompted at sensible times. The result is a steady, low-effort cycle in which achievement is recorded, gaps are noticed early and recognition is given when it is earned.",
        ],
      },
      {
        type: "text",
        heading: "Using certificate reports for recognition",
        paragraphs: [
          "Certificate reporting is not only an administrative check. It is a chance to acknowledge effort. A short message from a manager when someone qualifies, or a mention in a team meeting, reinforces that accuracy and attention to detail are valued. Where certificates are linked to retakes, be especially encouraging to those who needed more than one attempt, since persistence often indicates the learning process is working as intended.",
        ],
      },
      {
        type: "checklist",
        heading: "Questions to settle before issuing certificates",
        intro: "Certificates carry weight only when people understand what they represent. These are matters for your company to decide.",
        items: [
          "What the certificate confirms, stated plainly, such as completing a mistake finding assessment to a standard you define.",
          "Who is eligible, and whether the same standard applies to every group.",
          "Whether a certificate should lapse, and how renewal links to scheduled assessments.",
          "Who may view or verify a certificate, and who is allowed to see the underlying result.",
          "How a retake that changes the outcome is reflected in your records.",
        ],
      },
      {
        type: "callout",
        heading: "Reporting on certificates",
        body: "When you review certificate records, look for patterns as well as totals. Groups that rarely reach the standard may need better preparation rather than a different standard, and lapsed certificates are a natural trigger for a reminder or a new schedule.",
      },
    ],
    faqs: [
      { q: "Should certificates be used for hiring decisions?", a: "Use them as supporting evidence at most. An internal certificate reflects one assessment, and a hiring decision should rest on several inputs." },
      { q: "Are certificates tied to assessments?", a: "Certifications are a Zorfly capability linked with assessments and scheduling. How your company awards them is configured by you." },
      { q: "Can I export certificate records?", a: "Data exports are part of reporting. Check what your workspace provides for certificate information." },
    ],
    related: ["learning-progress-reports", "data-exports", "performance-reporting", "reporting-faqs"],
    cta: { label: "View certifications and scheduling", href: "/certifications-scheduling" },
  },
  {
    slug: "performance-reporting",
    title: "Performance reporting",
    h1: "Performance reporting for accuracy and attention to detail",
    seoTitle: "Performance Reporting on Accuracy and Detail",
    description:
      "Understand how to use Zorfly reporting to track performance on mistake finding over time, and how to keep conclusions proportionate and fair.",
    eyebrow: "Performance",
    lead:
      "Performance reporting in Zorfly concerns how well people find mistakes. Used thoughtfully, it shows movement over time rather than a single snapshot.",
    audience: "Managers and HR leads tracking skill development",
    intent: "Learn how to use reporting to follow performance on accuracy tasks",
    source: "verified",
    layout: "usecase",
    blocks: [
      {
        type: "text",
        heading: "What performance means here",
        paragraphs: [
          "In Zorfly, performance reporting reflects results on mistake finding assessments: how reliably people spot grammatical, spelling, formatting and attention-to-detail errors. It is a measure of a specific capability, not a rating of someone's overall contribution.",
          "That focus is a strength. Because assessments are auto-scored from a shared question bank, outcomes are recorded consistently, which makes it easier to see change across attempts, retakes and periods.",
        ],
      },
      {
        type: "cards",
        heading: "Three useful views of performance",
        items: [
          { title: "Individual trajectory", body: "How a person's results change across assessments and retakes after targeted learning." },
          { title: "Team comparison", body: "How groups differ, used to direct support rather than assign blame." },
          { title: "Programme effect", body: "Whether a training initiative is associated with better results afterwards." },
        ],
      },
      {
        type: "text",
        heading: "Illustrative example",
        paragraphs: [
          "This is an illustrative example. A department introduces a learning path after an assessment shows frequent formatting oversights. Some weeks later the same department takes a follow-up assessment. Reporting lets the training lead compare the two rounds and decide whether to extend the programme, adjust its materials, or move on to a different area.",
        ],
      },
      {
        type: "checklist",
        heading: "Keep performance reporting proportionate",
        items: [
          "Use results to support development before using them for evaluation.",
          "Tell people how results will be used before they take assessments.",
          "Avoid reading too much into one result.",
          "Consider conditions such as workload or unfamiliarity with the format.",
          "Combine results with other context before making any decision about a person.",
        ],
      },
      {
        type: "text",
        heading: "Separating development from evaluation",
        paragraphs: [
          "Organisations often want results to serve both development and evaluation. These purposes pull in different directions. If people believe every result will be used against them, they may become anxious or try to game the process, which weakens the data. Where possible, make clear which assessments are developmental and which carry consequences, and keep the former low-stakes. Reporting is then used to guide support, while any evaluative use is limited, transparent and combined with broader evidence about how someone works.",
        ],
      },
      {
        type: "text",
        heading: "Choosing a sensible review period",
        paragraphs: [
          "Looking too often produces noise; looking too rarely misses problems. Align your review period with how often people are assessed and how long learning takes. For a team assessed a couple of times a year, a trend review after each round is plenty. For a new hire's induction programme, shorter checkpoints make sense. Whatever you choose, state it up front so that people know when their progress will be considered.",
        ],
      },
      {
        type: "checklist",
        heading: "Keeping performance reporting honest",
        intro: "Reports about people carry consequences. These practices help keep them fair and useful.",
        items: [
          "Say clearly what the assessment measured and what it did not.",
          "Pair every concern with a route to improvement, such as a learning path or a retake.",
          "Look at trends over time rather than one snapshot.",
          "Compare groups doing similar work with similar preparation.",
          "Separate attention-to-detail accuracy from broader judgements about someone's job.",
        ],
      },
      {
        type: "callout",
        heading: "Scope reminder",
        body: "Zorfly reports on mistake finding results, training progress and recruitment outcomes. Anything beyond that scope needs other evidence, so avoid presenting these reports as a complete picture of how well someone performs.",
      },
    ],
    faqs: [
      { q: "How should we present results to leadership?", a: "Lead with the question and the finding, show the trend, and end with the proposed action. Leave out individual names unless the decision requires them." },
      { q: "Is this a general employee performance system?", a: "No. Zorfly focuses on mistake finding assessment, training and recruitment. Its reporting reflects that scope." },
      { q: "Can I compare people directly?", a: "You can view results side by side, but fairness requires comparing like with like. See the guidance on interpreting results fairly." },
    ],
    related: ["assessment-analytics", "interpreting-results-fairly", "reporting-for-managers", "employee-assessment-results"],
  },
  {
    slug: "assessment-reviews-and-reporting",
    title: "Assessment reviews and reporting",
    h1: "Assessment reviews and how they sit alongside reporting",
    seoTitle: "Assessment Reviews and Reporting Together",
    description:
      "Learn how assessment reviews complement automated scoring in Zorfly, and how combining reviews with results reporting gives a fuller view of performance.",
    eyebrow: "Reviews",
    lead:
      "Automated scores are fast and consistent, but a review adds judgement. Reporting that includes reviews gives a fuller picture than a number alone.",
    audience: "Reviewers, managers and training leads",
    intent: "Understand the relationship between reviews and results reporting",
    source: "verified",
    layout: "workflow",
    blocks: [
      {
        type: "steps",
        heading: "How reviews and reporting connect",
        steps: [
          { title: "Assessment is completed", body: "The person finishes the assessment and automated scoring records the outcome." },
          { title: "Results are available", body: "The scored result becomes part of employee or candidate reporting." },
          { title: "Review adds context", body: "Reviews are part of Zorfly's assessment capability, allowing a person to look more closely at an outcome." },
          { title: "Report reflects the whole picture", body: "When you read results, you read them alongside any review rather than treating the score as the entire story." },
        ],
      },
      {
        type: "text",
        heading: "Why reviews matter",
        paragraphs: [
          "Practical mistake finding exercises, such as finding faults in an image, a document or a video, can raise questions that a score alone does not answer. Was a miss a lack of attention or a misunderstanding of the instruction? Was an unexpected answer actually reasonable? A review is the place to consider those points.",
          "Including reviews in how you read results also helps with fairness. People gain confidence in a process where outcomes can be examined rather than accepted blindly.",
        ],
      },
      {
        type: "checklist",
        heading: "Review practice worth adopting",
        items: [
          "Decide which results warrant review, such as borderline outcomes or disputed items.",
          "Record reasons for any adjustment so decisions are explainable.",
          "Review consistently, applying the same standard to everyone.",
          "Share outcomes with the person concerned where appropriate.",
          "Use review patterns to improve questions in the question bank.",
        ],
      },
      {
        type: "callout",
        heading: "Feedback to question design",
        body: "If reviewers keep finding the same item ambiguous, the item may need rewording. Reviews are a quiet source of improvement for future assessments.",
      },
      {
        type: "text",
        heading: "Documenting review decisions",
        paragraphs: [
          "A review is only as trustworthy as its paper trail. Keep short notes on why a result was left unchanged or why it was reconsidered, and apply the same reasoning to similar cases later. This protects the reviewer, helps the person concerned understand the outcome and gives training leads material to learn from. Over time, the pattern of review notes may reveal systemic issues, such as instructions that confuse people or answer options that overlap, which can be fixed at the source in the question bank.",
        ],
      },
      {
        type: "text",
        heading: "When to involve a second reviewer",
        paragraphs: [
          "Some outcomes carry enough weight that a single opinion is not enough, such as a decision that affects a hiring outcome or a formal certificate. In those cases, a second reviewer working independently adds strength. Compare notes afterwards, and where you disagree, discuss why. These conversations are valuable calibration, and over time they help reviewers apply the same standards, which makes reported results more trustworthy for everyone who reads them.",
        ],
      },
      {
        type: "table",
        heading: "When a review is worth the effort",
        intro: "Reviews add judgement on top of automated scoring. This table offers general guidance on where that extra step pays off.",
        columns: ["Situation", "Why review helps", "What to record"],
        rows: [
          ["A practical exercise with an unusual answer", "A person can judge whether the answer is a legitimate alternative.", "The reasoning behind the decision."],
          ["A result that surprises the manager", "A second look separates a genuine gap from a misread question.", "Whether the original outcome stood."],
          ["A high-stakes outcome such as a hiring shortlist", "Extra scrutiny supports a fairer decision.", "Who reviewed it and when."],
        ],
      },
      {
        type: "callout",
        heading: "Keep reviews consistent",
        body: "If several people review, agree on shared criteria first. Otherwise the same answer may be judged differently depending on who happens to read it.",
      },
    ],
    faqs: [
      { q: "Should every result be reviewed?", a: "Not necessarily. Automated scoring handles routine cases, so reserve reviews for results where judgement adds value." },
      { q: "Do reviews replace automated scoring?", a: "No. Auto-scoring and reviews are both part of the assessment area. Reviews add judgement where you want it." },
      { q: "Who performs reviews?", a: "That depends on the roles and permissions your company has set up." },
    ],
    related: ["employee-assessment-results", "candidate-results-reporting", "reading-results", "interpreting-results-fairly"],
  },
  {
    slug: "reading-results",
    title: "Reading results",
    h1: "How to read assessment results with confidence",
    seoTitle: "How to Read Assessment Results Step by Step",
    description:
      "A practical guide to reading mistake finding assessment results: what to look at first, what to question, and how to avoid common misreadings.",
    eyebrow: "Guidance",
    lead:
      "A result is easy to see and harder to read. This guide offers a sensible order of questions to ask before you decide what a score means.",
    audience: "Anyone reviewing assessment results for the first time",
    intent: "Learn a method for reading results sensibly",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "Start with context, not the number",
        paragraphs: [
          "The most common error in reading results is looking at the score before understanding the situation. A score has meaning only relative to what was tested, who took it and under what conditions. Establishing those facts first saves you from drawing the wrong conclusion confidently.",
          "This page is general practice advice rather than a description of platform features. Apply it to whatever reporting views your workspace provides.",
        ],
      },
      {
        type: "steps",
        heading: "A reading order that works",
        steps: [
          { title: "What was measured", body: "Identify the assessment and the kinds of mistakes it asked people to find." },
          { title: "Who took it", body: "Note whether the group is comparable: similar roles, experience and conditions." },
          { title: "How it was taken", body: "Consider proctoring, time of day, device familiarity and whether it was a first attempt or a retake." },
          { title: "What the score shows", body: "Look at the overall outcome, then at which kinds of items were missed." },
          { title: "What is still unknown", body: "Name the questions the data cannot answer, such as why a mistake was missed." },
        ],
      },
      {
        type: "cards",
        heading: "Common misreadings",
        items: [
          { title: "Treating a score as a character judgement", body: "A result measures performance on one task at one time." },
          { title: "Ignoring the sample", body: "Conclusions from a handful of results are fragile." },
          { title: "Comparing unlike groups", body: "New starters and experienced staff may not be comparable on every measure." },
          { title: "Forgetting the test itself", body: "A badly worded item can depress results as surely as a skills gap." },
        ],
      },
      {
        type: "checklist",
        heading: "Before you act",
        items: [
          "Have I looked at more than the headline score?",
          "Have I considered how the assessment was administered?",
          "Is there a review or earlier result that adds context?",
          "Is the action proportionate to the evidence?",
        ],
      },
      {
        type: "text",
        heading: "A short worked scenario",
        paragraphs: [
          "This is an illustrative example with no real figures. Imagine two teams took the same proofreading assessment. Team A appears to score lower. Before reacting, you check and find Team A took it on a Monday morning during a system migration, while Team B took it in a quiet period. You also notice that one item was widely misread by both teams. The sensible conclusion is not that Team A is weaker, but that conditions differed and one question needs review. A retake in comparable conditions will tell you more.",
        ],
      },
      {
        type: "table",
        heading: "Common reading mistakes and how to avoid them",
        intro: "Results are easy to misread. These are frequent traps, with a simple correction for each.",
        columns: ["Trap", "What goes wrong", "Better habit"],
        rows: [
          ["Reading a score without context", "A score means little without knowing what the test covered and how hard it was.", "Check the assessment content first."],
          ["Ignoring the mistake type", "Two identical scores can hide very different weaknesses.", "Look at which categories of error were missed."],
          ["Treating a single attempt as permanent", "People improve, and a retake may tell a different story.", "Note which attempt you are reading."],
          ["Comparing unlike groups", "Different roles and preparation produce different results.", "Compare like with like."],
        ],
      },
      {
        type: "callout",
        heading: "Write down your interpretation",
        body: "When a result leads to a decision, record in a sentence what you concluded and why. Months later, the note explains the decision far better than the number alone.",
      },
    ],
    faqs: [
      { q: "How do I explain a result to someone who is worried?", a: "Describe what the assessment measured, name the specific mistakes involved, and move quickly to what can be done next." },
      { q: "What should I look at first?", a: "Establish what the assessment measured and who took it before you interpret any score." },
      { q: "Is one result enough to act on?", a: "Usually it is a prompt to look further rather than a basis for a significant decision." },
    ],
    related: ["interpreting-results-fairly", "spotting-capability-gaps", "employee-assessment-results", "assessment-analytics"],
  },
  {
    slug: "spotting-capability-gaps",
    title: "Spotting capability gaps",
    h1: "Spotting capability gaps in your reports",
    seoTitle: "Spotting Capability Gaps in Assessment Reports",
    description:
      "Learn how to identify capability gaps in assessment reports and turn them into targeted learning so the right people get the right support in Zorfly.",
    eyebrow: "Capability gaps",
    lead:
      "Highlighting capability gaps is central to how Zorfly helps organisations improve. This page shows how to spot them in reports and what to do next.",
    audience: "Training leads, managers and HR teams planning development",
    intent: "Learn to identify gaps and connect them to action",
    source: "verified",
    layout: "usecase",
    blocks: [
      {
        type: "text",
        heading: "What a capability gap looks like",
        paragraphs: [
          "A capability gap is a consistent difference between the accuracy a role needs and the accuracy people currently show. In a mistake finding context it might mean repeated misses on spelling in documents, formatting inconsistencies, grammatical slips or small details that are overlooked in images or videos.",
          "Zorfly is built to highlight these gaps so that targeted learning materials can be delivered to the right employees. Reporting is how you see them. The signal to look for is a pattern, not a one-off miss.",
        ],
      },
      {
        type: "cards",
        heading: "Signals worth noticing",
        items: [
          { title: "Repeated misses of one type", body: "Several items of the same error kind missed by the same person or group." },
          { title: "Group-wide weakness", body: "A weakness shared across a team often points to training or process rather than individuals." },
          { title: "Stalled improvement", body: "Retakes that show no change after learning may mean the materials are not fit for purpose." },
          { title: "Uneven results across formats", body: "Strong on multiple-choice but weaker on practical image or video exercises, for example." },
        ],
      },
      {
        type: "steps",
        heading: "From gap to action",
        steps: [
          { title: "Confirm the pattern", body: "Check that it repeats across items and, where possible, across assessments." },
          { title: "Name the gap specifically", body: "Be precise about the kind of mistake, since that decides which materials help." },
          { title: "Assign targeted learning", body: "Direct relevant materials or a learning path to the people concerned." },
          { title: "Re-measure", body: "Use a retake or follow-up assessment to check whether the gap is narrowing." },
        ],
      },
      {
        type: "callout",
        heading: "A gap is not a fault",
        body: "Capability gaps are normal and expected. Treat them as information for development, and talk to people about them in that spirit.",
      },
      {
        type: "text",
        heading: "Avoiding false positives",
        paragraphs: [
          "Not every low result is a capability gap. Sometimes the question was poorly worded, the person was interrupted, or the format was unfamiliar. Before building a development plan, test your reading of the data: does the same weakness show up in practice exercises, in learning tests, in a retake? If it persists across several measures, you can be more confident it is real. If it appears only once, treat it as a hypothesis, give the person a chance to try again and keep the response light until you have better evidence.",
        ],
      },
      {
        type: "table",
        heading: "From gap to action",
        intro: "Illustrative example of how a gap might be framed. It contains no real data and is only a model for your own thinking.",
        columns: ["Observation", "Possible cause", "Sensible response"],
        rows: [
          ["Several people miss formatting errors in documents", "Formatting standards may be unclear or unfamiliar.", "Share a clear style reference through learning materials."],
          ["Spelling errors are caught but small inconsistencies are missed", "Attention drifts on repetitive checking.", "Offer practice mode exercises that build checking discipline."],
          ["One person misses many categories", "May reflect circumstances rather than skill.", "Talk to them before assigning anything."],
        ],
      },
      {
        type: "checklist",
        heading: "Confirming that a gap is real",
        items: [
          "The pattern appears in more than one assessment or attempt.",
          "The questions involved were clear and fairly worded.",
          "The group is comparable to the others you are measuring against.",
          "You can name a concrete learning response.",
        ],
      },
    ],
    faqs: [
      { q: "Is every gap worth addressing?", a: "No. Prioritise the gaps that affect the work people actually do, and accept that some variation is normal." },
      { q: "Does Zorfly assign learning automatically?", a: "Zorfly highlights gaps to help deliver targeted materials to the right employees. How your company assigns them is part of your own process." },
      { q: "How do I know a gap has closed?", a: "Follow-up assessments and retakes provide evidence, alongside learning progress records." },
    ],
    related: ["assessment-analytics", "learning-progress-reports", "reading-results", "reporting-for-hr-and-training-leads"],
    cta: { label: "Explore learning", href: "/learning" },
  },
  {
    slug: "reporting-for-managers",
    title: "Reporting for managers",
    h1: "Reporting for managers: what to look at and when",
    seoTitle: "Reporting for Managers Overseeing Team Accuracy",
    description:
      "A guide to what line managers typically need from Zorfly reporting: team results, outstanding assessments, learning progress and conversations to have.",
    eyebrow: "For managers",
    lead:
      "Managers need reports that save time and prompt useful conversations. This page outlines a lightweight way to use Zorfly reporting with a team.",
    audience: "Line managers and team leaders",
    intent: "Know which reports matter to a manager and how to use them",
    source: "verified",
    layout: "usecase",
    blocks: [
      {
        type: "text",
        heading: "A manager's reporting needs",
        paragraphs: [
          "A manager is usually interested in three things: whether the team has completed what was asked, how accurate the team is on the tasks that matter, and who needs support. Zorfly reporting can inform all three, through dashboards for the overview and results views for detail.",
          "What a manager can see is controlled by role- and permission-based access, so visibility is typically limited to the people they are responsible for, as your company configures it.",
        ],
      },
      {
        type: "checklist",
        heading: "A manager's regular check",
        items: [
          "Are any assigned assessments still outstanding?",
          "Have recent results shown any pattern worth discussing?",
          "Is learning that was assigned actually moving?",
          "Is a retake or follow-up assessment due?",
          "Is there recognition to give where results or progress are strong?",
        ],
      },
      {
        type: "steps",
        heading: "Turning reports into conversations",
        steps: [
          { title: "Prepare from the data", body: "Look at the person's result, any review and learning progress before the conversation." },
          { title: "Start with curiosity", body: "Ask how the assessment felt and what the person found difficult." },
          { title: "Agree the next step", body: "Choose learning materials or practice together, and when to re-measure." },
          { title: "Follow up", body: "Return to the reports at the agreed time and acknowledge progress." },
        ],
      },
      {
        type: "text",
        heading: "What managers should avoid",
        paragraphs: [
          "Reports can tempt managers into ranking their people on one measure. Resist that. Mistake finding results describe one capability, and they are best used to shape development and support rather than as a league table. Where you share team-level figures, keep individual detail private unless there is a clear reason.",
        ],
      },
      {
        type: "text",
        heading: "Using results in team routines",
        paragraphs: [
          "Short, regular touchpoints work better than occasional formal reviews. Add a two-minute reporting check to an existing team meeting: who has outstanding assessments, who has finished learning, and what the team found hardest. Rotate who talks about lessons learned so that spotting mistakes becomes a shared skill rather than an individual burden. Keep any individual detail for one-to-one conversations. In the group setting, speak in terms of themes, such as common formatting slips, and what the team will do about them together.",
        ],
      },
      {
        type: "text",
        heading: "Mind your own role",
        paragraphs: [
          "Managers sometimes see reports as a way to assess individuals more closely, but the stronger use is supportive. Treat reporting as a way to remove obstacles, whether that means freeing time for learning, clarifying expectations or arranging a retake in better conditions. If you are unsure whether you should see a particular result, ask your administrator; role-based permissions exist so that access matches responsibility rather than curiosity.",
        ],
      },
      {
        type: "checklist",
        heading: "A manager's monthly reporting habits",
        intro: "Suggested habits for managers, offered as advice rather than platform behaviour.",
        items: [
          "Open the dashboard at a set time instead of whenever you remember.",
          "Pick one team-level theme to act on rather than many.",
          "Hold a short conversation with anyone whose results suggest they need support.",
          "Follow up on training you recommended and check whether progress has moved.",
          "Pass summary findings upward without circulating individual results unnecessarily.",
        ],
      },
      {
        type: "callout",
        heading: "Support first",
        body: "A result is most useful to a manager as an opening for support. Framing reports as help rather than surveillance encourages people to engage honestly with assessments.",
      },
    ],
    faqs: [
      { q: "What if I disagree with a result?", a: "Ask for a review where your process allows one, and look at the specific questions involved before challenging the outcome." },
      { q: "Can managers get reports by email?", a: "Scheduled report emails are part of Zorfly reporting and suit managers who prefer not to log in often." },
      { q: "Should managers see every employee's results?", a: "Generally only those they are responsible for. Permissions let your company limit access accordingly." },
    ],
    related: ["dashboards", "employee-assessment-results", "scheduled-report-emails", "building-a-reporting-routine"],
  },
  {
    slug: "reporting-for-hr-and-training-leads",
    title: "Reporting for HR and training leads",
    h1: "Reporting for HR and training leads",
    seoTitle: "Reporting for HR and Training Leads in Practice",
    description:
      "How HR and training leads can use Zorfly reporting to evaluate programmes, track certificates, understand capability gaps and plan learning across the company.",
    eyebrow: "For HR and training",
    lead:
      "HR and training leads work across the whole organisation. Their reporting questions are about programmes, coverage and whether development is working.",
    audience: "HR managers, learning and development staff and training coordinators",
    intent: "Plan how an HR or training function uses Zorfly reporting",
    source: "verified",
    layout: "guide",
    blocks: [
      {
        type: "cards",
        heading: "The questions HR and training leads ask",
        items: [
          { title: "Where are the gaps?", body: "Analytics and results across teams highlight where accuracy needs support." },
          { title: "Is training working?", body: "Learning progress and follow-up assessments show whether materials lead to improvement." },
          { title: "Who has qualified?", body: "Certificates reporting shows achievement across programmes." },
          { title: "Are we covering everyone?", body: "Assignment and completion views reveal who has yet to take part." },
        ],
      },
      {
        type: "text",
        heading: "Evaluating a training programme",
        paragraphs: [
          "Zorfly links assessment, learning and reporting, so a training lead can evaluate a programme end to end. An initial assessment highlights gaps, materials and learning paths are assigned, progress is tracked, and a later assessment shows whether results have shifted. Reading those stages together tells you more than any one of them.",
          "Be modest about causation. Improvement after training is encouraging, but other factors may contribute. Where possible, note what else changed during the period.",
        ],
      },
      {
        type: "steps",
        heading: "A programme review cycle",
        steps: [
          { title: "Baseline", body: "Run an assessment to establish where people currently stand." },
          { title: "Intervene", body: "Direct learning materials or paths to the people whose results indicate a need." },
          { title: "Monitor", body: "Use progress reports to catch stalls early and offer help." },
          { title: "Re-assess", body: "Use retakes or a follow-up assessment to see what changed." },
          { title: "Decide", body: "Extend, adjust or conclude the programme based on the evidence you have." },
        ],
      },
      {
        type: "checklist",
        heading: "Governance points for HR",
        items: [
          "Limit access to results to those with a clear need.",
          "Explain to employees how assessment data is used.",
          "Agree how long exported data is kept.",
          "Document how results do and do not feed into decisions.",
        ],
      },
      {
        type: "text",
        heading: "Reporting to leadership",
        paragraphs: [
          "Leaders rarely want detail; they want to know whether the investment is working and what is next. Prepare a short summary covering coverage, headline patterns in capability gaps, learning progress and certificates earned, followed by a clear recommendation. Be honest about limits, including small samples and unknown causes. If you use exports to build the summary, keep the underlying detail aside and share only what the audience needs. A consistent format across reporting periods lets leaders see direction of travel without re-learning the report each time.",
        ],
      },
      {
        type: "table",
        heading: "Matching reporting needs to Zorfly areas",
        intro: "HR and training leads often move between areas. This table links common needs to the part of Zorfly that serves them.",
        columns: ["Need", "Where to look", "Useful companion"],
        rows: [
          ["Show that training happened", "Learning progress and certificates", "Data exports for your records"],
          ["Find which skills need attention", "Assessment analytics", "Targeted learning materials"],
          ["Keep stakeholders informed", "Scheduled report emails", "Dashboards for a live view"],
          ["Support a hiring drive", "Ranked candidate results", "Reviews for borderline cases"],
        ],
      },
      {
        type: "steps",
        heading: "Planning a training cycle with reports",
        steps: [
          { title: "Baseline", body: "Run an assessment to see where people stand before anything else happens." },
          { title: "Target", body: "Use the gaps to choose materials and learning paths for the right employees." },
          { title: "Reassess", body: "Schedule a follow-up so improvement is observed rather than assumed." },
          { title: "Report", body: "Summarise the change and decide what the next cycle should address." },
        ],
      },
      {
        type: "callout",
        heading: "Document your reasoning",
        body: "Keep a short note of why you chose a particular gap to address. It helps when budgets, priorities or colleagues change.",
      },
    ],
    faqs: [
      { q: "How can I show the value of training?", a: "Compare results before and after, and describe what changed. Avoid overstating cause, since other factors also influence outcomes." },
      { q: "Can HR report across the whole company?", a: "Within your company workspace, subject to the role and permission settings you configure." },
      { q: "Can I see other companies' data?", a: "No. Each company works in a fully isolated workspace with database-level data isolation." },
    ],
    related: ["learning-progress-reports", "certificates-reporting", "spotting-capability-gaps", "reporting-and-data-privacy"],
  },
  {
    slug: "reporting-for-hiring-teams",
    title: "Reporting for hiring teams",
    h1: "Reporting for hiring teams running assessments",
    seoTitle: "Reporting for Hiring Teams and Recruiters",
    description:
      "What recruiters and hiring managers can use from Zorfly reporting: ranked candidate results, drive overviews and how to use them fairly in selection.",
    eyebrow: "For hiring",
    lead:
      "Hiring teams need to move quickly without losing fairness. Zorfly reporting gives them ranked results from recruitment drives to support, not replace, their judgement.",
    audience: "Recruiters, hiring managers and interview panels",
    intent: "Understand what hiring teams get from reporting and how to use it",
    source: "verified",
    layout: "workflow",
    blocks: [
      {
        type: "text",
        heading: "What hiring teams see",
        paragraphs: [
          "Recruitment in Zorfly runs through recruitment drives, a candidate portal, invite-only access and public application links. Candidates complete proctored assessments, and the results come back ranked. Reporting is how the hiring team reads that outcome and compares candidates.",
          "For roles where accuracy matters, a mistake finding assessment provides a direct and structured signal. It reduces the reliance on self-description in applications, because candidates demonstrate the skill rather than claim it.",
        ],
      },
      {
        type: "steps",
        heading: "A hiring review sequence",
        steps: [
          { title: "Check the drive overview", body: "See how many candidates have completed the assessment and how many are still pending." },
          { title: "Read the ranked results", body: "Use the ranking to orient the shortlist conversation." },
          { title: "Look beyond the rank", body: "Consider proctoring observations and how close candidates were to one another." },
          { title: "Combine with other evidence", body: "Bring in interviews, experience and role needs before deciding." },
          { title: "Close the loop", body: "Record the outcome and handle candidate data according to your own policy." },
        ],
      },
      {
        type: "callout",
        heading: "Fairness in selection",
        body: "Make sure candidates are assessed under comparable conditions and that your use of results is consistent. Seek your own advice on any legal obligations that apply to your hiring practice.",
      },
      {
        type: "checklist",
        heading: "Hiring team habits",
        items: [
          "Agree the weight of the assessment before opening any results.",
          "Treat close scores as close, rather than forcing a strict order.",
          "Limit who can view candidate results.",
          "Share exports only when necessary and delete them when done.",
        ],
      },
      {
        type: "text",
        heading: "Calibrating with your panel",
        paragraphs: [
          "If several people will read candidate results, spend a few minutes beforehand agreeing how to interpret them. Decide what the assessment is meant to show for this role, how close scores will be treated, and what would justify moving a candidate up or down despite their rank. Writing this down before seeing the results guards against after-the-fact rationalisation. It also makes the process easier to explain to candidates, colleagues and stakeholders who later ask how a decision was reached.",
        ],
      },
      {
        type: "text",
        heading: "After the drive closes",
        paragraphs: [
          "When a recruitment drive finishes, take a few minutes to learn from it. Did the assessment separate candidates in a useful way? Did anyone raise concerns about instructions or access? Were the people you hired among those who performed well, and did the assessment seem relevant to the job? Treat the answers as input for the next drive, and tidy up by removing unnecessary copies of candidate data in line with your own retention practices.",
        ],
      },
      {
        type: "checklist",
        heading: "Before you share a shortlist",
        intro: "Hiring decisions deserve a final check. This is practical advice for hiring teams.",
        items: [
          "Confirm all shortlisted candidates took the same assessment under comparable conditions.",
          "Review any proctoring flags in context rather than treating them as automatic disqualifiers.",
          "Check borderline results with a review where your process supports one.",
          "Combine the assessment with other evidence such as interviews.",
          "Record how the shortlist was produced so the process can be explained later.",
        ],
      },
      {
        type: "callout",
        heading: "Candidate experience matters",
        body: "Candidates notice how clearly a process is explained. Tell them what the assessment covers and what happens next, since a respectful process improves the impression of your organisation.",
      },
    ],
    faqs: [
      { q: "How should we handle a strong candidate with a weak score?", a: "Look at the specifics of the mistakes made and weigh them against the demands of the role. One score should not outweigh all other evidence." },
      { q: "Do candidates need an account?", a: "Candidates use the candidate portal, reached through invite-only access or public application links, depending on how the drive is set up." },
      { q: "Is the assessment the only criterion?", a: "It should not be. Use it as one input alongside other evidence." },
    ],
    related: ["candidate-results-reporting", "interpreting-results-fairly", "reporting-and-data-privacy", "data-exports"],
    cta: { label: "See recruitment", href: "/recruitment" },
  },
  {
    slug: "building-a-reporting-routine",
    title: "Building a reporting routine",
    h1: "Building a reporting routine that people actually follow",
    seoTitle: "Build a Reporting Routine for Assessment Programmes",
    description:
      "A practical guide to setting a reporting rhythm for assessment and training: who looks at what, how often, and how to turn findings into follow-up action.",
    eyebrow: "Guidance",
    lead:
      "Reports only matter when someone acts on them. A simple routine, agreed in advance, is what turns Zorfly reporting from available into useful.",
    audience: "Administrators, HR and training leads, and managers",
    intent: "Design a repeatable reporting cadence",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "Why routines beat good intentions",
        paragraphs: [
          "Most organisations do not lack data. They lack a habit of looking at it. Without a rhythm, reports are opened in a panic after something goes wrong, or not at all. A routine means a named person looks at a defined set of information at a set time, and knows what to do with it.",
          "The advice here is general practice. Tools such as dashboards and scheduled report emails can support it, but the routine itself is a matter of agreement among people.",
        ],
      },
      {
        type: "table",
        heading: "A sample rhythm to adapt",
        intro: "This is a starting suggestion, not a Zorfly default. Adjust to your own pace of change.",
        columns: ["Rhythm", "Who", "Focus"],
        rows: [
          ["Weekly", "Line managers", "Outstanding assessments, learning progress, quick wins"],
          ["Monthly", "HR and training leads", "Patterns, capability gaps, programme effects"],
          ["Per drive", "Hiring teams", "Ranked results and shortlist decisions"],
          ["Quarterly", "Leadership sponsors", "Overall direction, certificates, resourcing"],
        ],
      },
      {
        type: "steps",
        heading: "Setting up your routine",
        steps: [
          { title: "Name an owner", body: "Someone is responsible for making sure reports are reviewed." },
          { title: "Choose a few questions", body: "Pick the handful of questions that actually inform decisions." },
          { title: "Schedule delivery", body: "Use scheduled report emails where people would otherwise forget to look." },
          { title: "Hold a short review", body: "A brief regular conversation beats an occasional long one." },
          { title: "Log actions", body: "Record what was decided so next time starts with context." },
          { title: "Prune", body: "Retire reports that never lead to action." },
        ],
      },
      {
        type: "text",
        heading: "Keeping the routine alive",
        paragraphs: [
          "Routines decay unless they are maintained. Revisit yours every quarter or so: are the right people involved, do the reports still answer live questions, and have actions actually been taken? Celebrate cases where a report led to a real improvement, because that reinforces the habit. When team structure or priorities change, update recipients and focus accordingly. A lighter routine that continues is far better than an ambitious one that quietly lapses after the first month.",
        ],
      },
      {
        type: "text",
        heading: "Starting small",
        paragraphs: [
          "If a full routine feels daunting, begin with a single report and a single owner. Pick the question that matters most to your organisation right now, perhaps whether assigned learning is actually being completed, and review it at the same time each week for a month. Once that feels natural, add a second question. Gradual growth produces a routine people understand and trust, whereas launching everything at once often produces confusion and early abandonment.",
        ],
      },
      {
        type: "checklist",
        heading: "A one-page agenda for each review",
        intro: "Keep review meetings short and consistent with a standing agenda.",
        items: [
          "Look at what changed since the last review.",
          "Name the one finding that most deserves action.",
          "Confirm who owns each follow-up and by when.",
          "Check whether last cycle's actions had an effect.",
          "Decide whether the routine itself needs adjusting.",
        ],
      },
      {
        type: "callout",
        heading: "Start small",
        body: "Simple beats ambitious here. A routine you maintain is better than an ambitious one you abandon. Begin with a single recurring review and add detail only when the habit is solid.",
      },
    ],
    faqs: [
      { q: "What if nobody attends the review?", a: "Shorten it, tie it to an existing meeting, and make sure each attendee has a reason to be there." },
      { q: "How often should we review?", a: "Match it to how quickly the situation changes. Live recruitment drives need closer attention than long training programmes." },
      { q: "Who should own the routine?", a: "Someone with the authority to trigger the follow-up, often a training lead or HR partner." },
    ],
    related: ["scheduled-report-emails", "dashboards", "reporting-for-managers", "reporting-for-hr-and-training-leads"],
  },
  {
    slug: "interpreting-results-fairly",
    title: "Interpreting results fairly",
    h1: "Interpreting assessment results fairly",
    seoTitle: "Interpreting Assessment Results Fairly and Carefully",
    description:
      "Guidance on reading mistake finding assessment results fairly: comparing like with like, allowing for context, avoiding over-reading and communicating clearly.",
    eyebrow: "Guidance",
    lead:
      "Assessment data can inform good decisions or reinforce bad ones. Fair interpretation is about humility regarding what a result can show.",
    audience: "Anyone who uses assessment results to make or influence decisions",
    intent: "Apply fairness principles when reading results",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "Fairness starts before the results",
        paragraphs: [
          "Fair interpretation is easier when the assessment process was itself fair. That means clear instructions, comparable conditions, and an agreed purpose for the results. If those are weak, no amount of careful reading will fully compensate.",
          "This page offers general advice rather than describing platform capabilities. It applies equally to employee assessments and recruitment.",
        ],
      },
      {
        type: "checklist",
        heading: "Principles to apply",
        items: [
          "Compare like with like: similar roles, assessments and conditions.",
          "Treat a single result as one data point.",
          "Allow for retakes and learning, so a past result does not define someone forever.",
          "Look at the test: an unclear item affects everyone who meets it.",
          "Use reviews to examine disputed or borderline outcomes.",
          "Be consistent in how you treat different people.",
        ],
      },
      {
        type: "cards",
        heading: "Factors that can colour a result",
        items: [
          { title: "Familiarity with the format", body: "Practical exercises on images or video may be unfamiliar to some people." },
          { title: "Conditions", body: "Workload, interruptions and stress affect attention-based tasks." },
          { title: "Accessibility", body: "Consider whether anyone needed adjustments, and handle that according to your own policies." },
          { title: "Question quality", body: "Ambiguous wording can mislead capable people." },
        ],
      },
      {
        type: "callout",
        heading: "Explain the use of results",
        body: "Tell people beforehand what the assessment is for and how the results will be used. Transparency is one of the strongest protections against unfair outcomes.",
      },
      {
        type: "text",
        heading: "Communicating results",
        paragraphs: [
          "When sharing a result, describe what it shows and what it does not. Focus on the specific skill measured and the next step available, such as learning materials and a chance to retake. Avoid language that turns a score into a label for the person.",
        ],
      },
      {
        type: "text",
        heading: "Fairness over time",
        paragraphs: [
          "Fairness is not only about a single decision but about patterns. Occasionally look at how results are being used across the organisation. Are the same kinds of people consistently flagged? Are opportunities for retakes and learning evenly offered? Do reviewers apply similar standards? Asking these questions regularly surfaces problems that no individual result would reveal. If something looks uneven, investigate with an open mind, adjust the process, and tell people what you changed so that confidence in the system grows.",
        ],
      },
      {
        type: "text",
        heading: "A brief fairness check before decisions",
        paragraphs: [
          "Before acting on any result, run a short mental checklist. Would I reach the same conclusion if this were someone I know well? Have I considered how the assessment was taken? Is there something in a review or earlier result that points the other way? Am I being proportionate? Pausing for those four questions takes a minute and significantly reduces the chance of a hasty judgement you later regret or struggle to justify.",
        ],
      },
      {
        type: "callout",
        heading: "Explain the method to those assessed",
        body: "People accept results more readily when they know how they were produced. Tell them what the assessment covers, how scoring and reviews work in your process, and how they can raise a concern. Clear explanations also make it easier to spot misunderstandings early, before they harden into disputes.",
      },
    ],
    faqs: [
      { q: "How do we reduce bias when reading results?", a: "Agree the criteria before looking at names, apply them to everyone, and have a second person check decisions that carry real consequences." },
      { q: "Should a low score ever be decisive?", a: "Rarely on its own. Consider the context, any review, and other evidence before making significant decisions." },
      { q: "Can retakes make comparisons unfair?", a: "They can if people have different numbers of attempts. Record which attempt a result refers to and compare consistently." },
    ],
    related: ["reading-results", "assessment-reviews-and-reporting", "performance-reporting", "candidate-results-reporting"],
  },
  {
    slug: "reporting-and-data-privacy",
    title: "Reporting and data privacy",
    h1: "Reporting and data privacy: handling results responsibly",
    seoTitle: "Reporting and Data Privacy Good Practice",
    description:
      "Practical guidance on handling assessment and candidate data responsibly when reporting: limit access, minimise exports and be open with the people involved.",
    eyebrow: "Guidance",
    lead:
      "Reports contain information about people. This page offers practical good-practice advice for handling that information thoughtfully when you use Zorfly reporting.",
    audience: "Administrators, HR leads and anyone sharing reports",
    intent: "Learn sensible habits for protecting people's data in reports",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "What the platform provides and what remains yours",
        paragraphs: [
          "Zorfly uses role- and permission-based access, and each company operates in a fully isolated workspace with database-level data isolation. Those are structural protections inside the platform.",
          "Much of the risk in reporting, however, arises once information is shared: emailed, exported, pasted into slides or discussed. That part depends on your own practice. The guidance below is general advice and is not legal advice. It does not claim that any particular law or standard is satisfied, and you should consult your own advisers on your obligations.",
        ],
      },
      {
        type: "checklist",
        heading: "Habits that reduce risk",
        items: [
          "Give people the minimum access their role needs.",
          "Review who has access from time to time and remove it when roles change.",
          "Export only what a specific task requires.",
          "Store exports in controlled locations and delete them when finished.",
          "Send scheduled report emails only to recipients who need them.",
          "Prefer aggregated team views to named individual detail when either would do.",
        ],
      },
      {
        type: "cards",
        heading: "Be open with participants",
        items: [
          { title: "Employees", body: "Explain what assessments measure, who sees results and how they are used." },
          { title: "Candidates", body: "Be clear about proctoring and how results feed into the hiring decision." },
          { title: "Reviewers", body: "Remind those who handle results that the information is confidential." },
        ],
      },
      {
        type: "callout",
        heading: "Seek proper advice",
        body: "Data protection obligations differ by place and context. Ask your own legal or privacy advisers how they apply to your use of assessment and recruitment data.",
      },
      {
        type: "text",
        heading: "A simple handling policy",
        paragraphs: [
          "Even a one-page internal note helps. State who may view results, who may export them, where exports may be stored, how long they are kept and who to ask when unsure. Share it with everyone who handles reports and revisit it when your process changes. Pair it with occasional reminders, since habits slip. This is general good practice and does not substitute for advice from your own legal or privacy advisers about the rules that apply to your organisation.",
        ],
      },
      {
        type: "text",
        heading: "Handling mistakes openly",
        paragraphs: [
          "Sooner or later someone will send a report to the wrong person. Decide ahead of time what to do: who to tell, how to retrieve or delete the information, and how to prevent a repeat. A calm, known procedure makes it far more likely that mistakes are reported quickly. A culture that blames individuals tends to hide incidents instead. Again, your own advisers can tell you whether specific notification duties apply in your circumstances.",
        ],
      },
      {
        type: "checklist",
        heading: "Handling reports responsibly",
        intro: "These practices are general advice for any organisation handling results about people.",
        items: [
          "Give access only to people who need it, using roles and permissions.",
          "Prefer summaries over individual results when a summary answers the question.",
          "Treat exported files and emailed reports as copies that need protecting.",
          "Remove copies when they have served their purpose.",
          "Tell people how their results will be used.",
          "Have your own policies reviewed against the rules that apply to you.",
        ],
      },
      {
        type: "callout",
        heading: "Your obligations are your own",
        body: "Zorfly provides workspace isolation and permission controls, but what you must do under the rules that apply to your organisation is a question for your own advisers.",
      },
    ],
    faqs: [
      { q: "Who is responsible for how reports are shared?", a: "Your company decides who receives reports and exports, so the policy and its enforcement sit with you." },
      { q: "Does Zorfly mix my data with other companies?", a: "No. Companies operate in fully isolated workspaces with database-level data isolation." },
      { q: "Where do I find the website's policies?", a: "The legal section of this site contains the plain-language policy pages." },
    ],
    related: ["data-exports", "scheduled-report-emails", "reporting-for-hr-and-training-leads", "interpreting-results-fairly"],
    cta: { label: "Read the legal pages", href: "/legal" },
  },
  {
    slug: "reporting-faqs",
    title: "Reporting FAQs",
    h1: "Reporting FAQs: common questions answered",
    seoTitle: "Reporting FAQs: Dashboards, Exports and Results",
    description:
      "Answers to common questions about Zorfly reporting, covering dashboards, analytics, scheduled report emails, exports, certificates and who can see what.",
    eyebrow: "FAQs",
    lead:
      "Quick answers to the questions people ask most about reporting. Where a detail depends on your setup, we say so rather than guess.",
    audience: "Prospective customers and new administrators",
    intent: "Get fast answers about reporting capabilities",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "cards",
        heading: "The five parts of reporting",
        items: [
          { title: "Dashboards", body: "Summary views of activity." },
          { title: "Analytics", body: "Deeper analysis of assessment outcomes." },
          { title: "Scheduled report emails", body: "Automated delivery of reports." },
          { title: "Data exports", body: "Moving information into your own tools." },
          { title: "Certificates", body: "Records of achievement." },
        ],
      },
      {
        type: "text",
        heading: "About the detail on these pages",
        paragraphs: [
          "The pages in this section describe reporting at the level of what Zorfly is known to offer. We do not list specific chart types, metric names or file formats, because those can depend on your configuration and plan. If you need to confirm a particular report or export for your situation, please contact us and we will discuss it with you.",
        ],
      },
      {
        type: "checklist",
        heading: "Where to go next",
        items: [
          "New to reporting: start with the dashboards page.",
          "Comparing results: read assessment analytics and reading results.",
          "Hiring: read candidate results reporting.",
          "Developing people: read learning progress reports and spotting capability gaps.",
          "Handling data: read reporting and data privacy.",
        ],
      },
      {
        type: "text",
        heading: "Getting more help",
        paragraphs: [
          "If your question is not covered here, the best route depends on its nature. For product capabilities that depend on your configuration, contact us and describe what you want to see or send. For questions about reading results, the guidance pages on reading results and interpreting results fairly are a good place to start. For routine and process questions, building a reporting routine offers a framework you can adapt. We would rather confirm a detail with you than leave you to guess.",
        ],
      },
      {
        type: "text",
        heading: "A note on accuracy",
        paragraphs: [
          "Reporting is easiest to trust when you know its limits. Reports reflect the assessments that were run, the people who took them and the settings your company chose. They do not capture everything about a person, and they cannot explain why a mistake was missed. Use them as a well-organised starting point for questions, conversations and decisions, rather than as the final word, and combine them with what you know from everyday work.",
        ],
      },
      {
        type: "table",
        heading: "Which reporting page answers which question",
        columns: ["If you want to", "Start with"],
        rows: [
          ["Get a quick picture of activity", "Dashboards"],
          ["Understand patterns in outcomes", "Assessment analytics"],
          ["Review one person's outcome", "Employee assessment results"],
          ["Compare candidates", "Candidate results reporting"],
          ["Track learning", "Learning progress reports"],
          ["Send updates automatically", "Scheduled report emails"],
          ["Move data elsewhere", "Data exports"],
          ["Look at awards", "Certificates reporting"],
        ],
      },
      {
        type: "text",
        heading: "When to contact us",
        paragraphs: [
          "Some questions depend on how your workspace is configured, including which formats an export offers and how a given report email is set up. Where a page here says that something is configured by your company, the most reliable answer comes from your own settings or from a conversation with us. Contact us to discuss your specific requirements, and describe the outcome you want rather than the feature you assume you need.",
        ],
      },
    ],
    faqs: [
      { q: "Where do I start if I am new to reporting?", a: "Read the dashboards page, then the guidance on reading results, and set up a simple routine before adding more reports." },
      { q: "Does reporting include pricing information?", a: "No. Reporting covers assessment, learning and recruitment results. For commercial questions, contact us." },
      { q: "What does Zorfly reporting include?", a: "Dashboards, analytics, scheduled report emails, data exports and certificates, across assessment, learning and recruitment activity." },
      { q: "Who can see reports?", a: "Visibility follows role- and permission-based access configured by your company." },
      { q: "Can reports include candidates?", a: "Yes. Recruitment drives produce ranked candidate results that can be reviewed in reporting." },
      { q: "Can I get reports without logging in?", a: "Scheduled report emails deliver reporting to inboxes. Exact options depend on your configuration, so contact us to discuss." },
    ],
    related: ["overview", "dashboards", "data-exports", "scheduled-report-emails"],
    cta: { label: "Contact us", href: "/company/contact" },
  },
];
