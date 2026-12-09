import type { PageContent } from "../types";

export const pages: PageContent[] = [
  {
    slug: "overview",
    title: "Recruitment overview",
    h1: "Recruitment with Zorfly: assess candidates on real mistake-finding skill",
    seoTitle: "Recruitment Assessment Software | Zorfly",
    description: "Use Zorfly recruitment to run proctored mistake-finding tests for applicants through drives, a candidate portal, invite-only access and ranked results.",
    eyebrow: "Recruitment",
    lead: "Zorfly extends the same proctored assessments you use for your workforce to people who are not yet employees. Run a recruitment drive, let candidates take the test, and review ranked results.",
    audience: "Hiring managers, recruiters and HR teams",
    intent: "Understand what Zorfly offers for recruitment and where to start",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "text",
        heading: "What recruitment means in Zorfly",
        paragraphs: [
          "Zorfly is Mistake Finding Assessment Test software. Companies already use it to measure how well employees spot grammatical, spelling, formatting and attention-to-detail errors. The recruitment area takes that same capability and points it at applicants, so a hiring team can see how a person performs on a practical task before the interview stage.",
          "Because recruitment builds on the shared assessment engine, you do not learn a second product. Tests come from the same question bank and test builder, scoring is automated, and the same anti-cheating controls and webcam proctoring can apply. What changes is who takes the test and how they reach it: through a recruitment drive, a candidate portal, a public application link or an invitation.",
          "This hub introduces each part of the recruitment category. Use the cards below to jump to the topic you need, whether that is setting up your first drive or understanding how ranked results help you shortlist."
        ]
      },
      {
        type: "cards",
        heading: "What this category covers",
        intro: "Pages are grouped by the job they help you do.",
        items: [
          { title: "Core concepts", body: "Recruitment assessment, recruitment drives and the candidate portal explain the building blocks you work with." },
          { title: "Access and delivery", body: "Public application links and invite-only candidate access let you decide who can reach a test." },
          { title: "Integrity", body: "Proctored recruitment tests describe how webcam proctoring and anti-cheating controls extend to applicants." },
          { title: "Decisions", body: "Candidate ranking and candidate results show how scored outcomes support a shortlist." },
          { title: "Roles", body: "Dedicated pages speak to hiring teams, recruiters and the candidates themselves." },
          { title: "Practical guidance", body: "Advice pages cover hiring for specific roles, screening at volume, fairness and communication." }
        ]
      },
      {
        type: "checklist",
        heading: "Why teams add assessment to hiring",
        items: [
          "Test the skill the job actually needs rather than inferring it from a CV.",
          "Give every applicant the same exercise so comparisons are consistent.",
          "Reduce the time spent reading applications that cannot be distinguished on paper.",
          "Keep one platform for assessing, training and recruiting talent.",
          "Carry what you learn about a hire into their later learning and development."
        ]
      },
      {
        type: "callout",
        heading: "What recruitment in Zorfly is not",
        body: "Zorfly is not a full applicant tracking system or a job board. It focuses on the assessment part of hiring: drives, the candidate portal, invite-only access, proctored tests and ranked results."
      },
      {
        type: "steps",
        heading: "The shortest path to a first drive",
        steps: [
          { title: "Choose the skill to test", body: "Decide whether the role calls for proofreading, data accuracy, formatting care or general attention to detail." },
          { title: "Build or pick a test", body: "Assemble a test from the question bank using the test builder." },
          { title: "Create a recruitment drive", body: "Attach the test to a drive and choose how candidates will reach it." },
          { title: "Invite or publish", body: "Send invitations or share a public application link, then review ranked results." }
        ]
      }
    ],
    faqs: [
      { q: "Do candidates need a Zorfly account?", a: "Candidates reach a test through the candidate portal, using the access route you configure. The exact sign-in experience depends on how your company sets up the drive." },
      { q: "Can I use the same tests for staff and candidates?", a: "Yes. Recruitment uses the same assessments, so a test you trust for employees can be extended to applicants." },
      { q: "Where do I log in?", a: "Team members sign in at https://app.zorfly.com/log-in." }
    ],
    related: ["recruitment-assessment", "recruitment-drives", "candidate-portal", "recruitment-faqs"],
    cta: { label: "Log in to Zorfly", href: "https://app.zorfly.com/log-in" }
  },
  {
    slug: "recruitment-assessment",
    title: "Recruitment assessment",
    h1: "Recruitment assessment: testing applicants on the work itself",
    seoTitle: "Recruitment Assessment for Mistake-Finding Skills",
    description: "Learn how a recruitment assessment in Zorfly tests applicants on spotting spelling, grammar, formatting and detail errors, with automated scoring and proctoring.",
    eyebrow: "Core concept",
    lead: "A recruitment assessment is a test given to applicants so you can compare how they perform on a task close to the real job. In Zorfly it is built from the same question bank as your internal tests.",
    audience: "Hiring managers and recruiters",
    intent: "Understand what a recruitment assessment is and how Zorfly delivers one",
    source: "verified",
    layout: "feature",
    blocks: [
      {
        type: "text",
        heading: "From CV claims to observed skill",
        paragraphs: [
          "A CV says a candidate has strong attention to detail. A recruitment assessment shows whether that is true. By asking applicants to find errors in a document, an image or a video, you move from self-reported ability to something observed under the same conditions for everyone.",
          "Zorfly is specifically designed for mistake finding. Tests can evaluate common workplace errors: grammatical, spelling, formatting and attention-to-detail mistakes. That makes the platform a natural fit for roles where accuracy matters and where a small missed error has a real cost."
        ]
      },
      {
        type: "cards",
        heading: "What a recruitment assessment can include",
        items: [
          { title: "Multiple-choice questions", body: "Quick, consistent questions suited to checking knowledge of rules and conventions." },
          { title: "Practical exercises", body: "Tasks such as identifying faults in images, documents or videos, which resemble real working material." },
          { title: "Automated scoring", body: "Responses are scored automatically so reviewers are not marking by hand." },
          { title: "Proctoring and anti-cheating", body: "Webcam proctoring and anti-cheating controls can be applied to protect the integrity of results." }
        ]
      },
      {
        type: "steps",
        heading: "How an assessment reaches candidates",
        steps: [
          { title: "Build the test", body: "Use the test builder to select questions from the shared question bank and shape the exercise to the role." },
          { title: "Attach it to a drive", body: "A recruitment drive groups the candidates who will take that test." },
          { title: "Control access", body: "Choose a public application link, invite-only access, or both, depending on how open the role is." },
          { title: "Candidates sit the test", body: "They complete it through the candidate portal." },
          { title: "Review outcomes", body: "Scored results are ranked so you can see who performed strongest." }
        ]
      },
      {
        type: "checklist",
        heading: "Signs an assessment is well designed",
        items: [
          "It tests a skill the job genuinely uses.",
          "Every candidate receives the same exercise under the same rules.",
          "Instructions are clear enough that confusion does not affect scores.",
          "It does not ask for knowledge the role would train after hiring.",
          "It is one input to the decision, not the only one."
        ]
      },
      {
        type: "callout",
        heading: "A note on test content",
        body: "The number of questions, time allowed and passing expectations are decisions your company makes when building the test. Zorfly does not prescribe them."
      },
      {
        type: "text",
        heading: "Matching the assessment to the vacancy",
        paragraphs: [
          "The most common design mistake is building one generic test and using it for every role. A mistake-finding assessment works best when its material resembles what the new hire will handle. For a customer-support role that may be a reply with a wrong name and a tone slip; for a finance assistant it may be a schedule with a mismatched total.",
          "Start from the vacancy and work backwards. Ask which two or three kinds of error would hurt most in the first month, and give those the most weight in the exercise. Fewer, well-chosen items usually say more about a candidate than a long test of everything."
        ]
      },
      {
        type: "table",
        heading: "Choosing the right format",
        intro: "Format suggestions are general advice; your team decides the final mix.",
        columns: ["If you want to see", "Consider"],
        rows: [
          ["Knowledge of spelling, grammar or style rules", "Multiple-choice questions"],
          ["Whether errors are noticed in realistic material", "A practical exercise on a document, image or video"],
          ["Both rule knowledge and applied noticing", "A blend of the two formats in one test"]
        ]
      }
    ],
    faqs: [
      { q: "Who should write the questions?", a: "Ideally someone who does the job or manages it, since they know which errors really matter. A recruiter can then handle drive setup and candidate communication." },
      { q: "Is a recruitment assessment different from an employee assessment?", a: "The underlying test engine is shared. The difference is the audience and the route into the test, which for applicants is a drive and the candidate portal." },
      { q: "Can I reuse questions I already wrote?", a: "Yes, questions live in the shared question bank and can be used when building new tests." }
    ],
    related: ["recruitment-drives", "proctored-recruitment-tests", "candidate-ranking", "recruitment-assessment-workflow"],
    cta: { label: "Explore recruitment drives", href: "/recruitment/recruitment-drives" }
  },
  {
    slug: "recruitment-drives",
    title: "Recruitment drives",
    h1: "Recruitment drives: one organised container for each hiring round",
    seoTitle: "Recruitment Drives: Organise Hiring Rounds | Zorfly",
    description: "A recruitment drive in Zorfly groups the test, the candidates and the results for a single hiring round, so every applicant is assessed the same way.",
    eyebrow: "Core concept",
    lead: "A recruitment drive is the unit you create for a hiring round. It brings together the assessment, the way candidates enter, and the results you review afterwards.",
    audience: "Recruiters and hiring teams",
    intent: "Learn what a recruitment drive is and when to create one",
    source: "verified",
    layout: "feature",
    blocks: [
      {
        type: "text",
        heading: "Why a drive exists",
        paragraphs: [
          "Hiring tends to happen in rounds: a graduate intake, a seasonal team, a single open role that attracts many applicants. Without structure, test links, candidate lists and scores end up scattered across inboxes and spreadsheets. A recruitment drive keeps everything for one round in a single place.",
          "Each drive is tied to an assessment. Because everyone in the drive takes the same test, the results can be compared fairly and ranked together. A new round gets a new drive, which keeps old results separate and easy to look back on."
        ]
      },
      {
        type: "cards",
        heading: "What lives inside a drive",
        items: [
          { title: "The assessment", body: "The test candidates will take, built from the question bank." },
          { title: "The access route", body: "A public application link, invite-only access, or a combination." },
          { title: "The candidates", body: "People who have applied or been invited to take part." },
          { title: "The results", body: "Scored outcomes presented as ranked results for the drive." }
        ]
      },
      {
        type: "checklist",
        heading: "When to create a separate drive",
        items: [
          "You are hiring for a different role with a different skill profile.",
          "You want a clean set of results for a new intake or season.",
          "Two groups need different access rules, such as one public and one invite-only.",
          "A different hiring manager owns the outcome and needs their own view.",
          "You want to compare a revised test against an earlier version without mixing candidates."
        ]
      },
      {
        type: "steps",
        heading: "The life of a drive",
        steps: [
          { title: "Plan", body: "Agree the role, the skills to test and who will review results." },
          { title: "Configure", body: "Attach the assessment and select how candidates reach it." },
          { title: "Open", body: "Share the link or send invitations so candidates can take the test." },
          { title: "Review", body: "Work through ranked results and decide who progresses." },
          { title: "Close", body: "Stop new entries once you have the candidates you need." }
        ]
      },
      {
        type: "callout",
        heading: "Setup details",
        body: "The page on setting up a drive walks through configuration in more detail, including the decisions to make before you open it to candidates."
      },
      {
        type: "text",
        heading: "Naming and organising drives",
        paragraphs: [
          "A drive name is the first thing a reviewer sees, so make it self-explanatory. Include the role, the intake or season and, if relevant, the access route. Something like a role title followed by a month and a note that it is invite-only is far easier to find a year later than a vague label.",
          "Consistent naming also helps when several people share the workspace. Because access in Zorfly is role- and permission-based, you can decide who may create drives and who may only review them, and a clear naming habit keeps the list tidy as it grows."
        ]
      },
      {
        type: "checklist",
        heading: "Questions to settle before you create a drive",
        items: [
          "Which single role or intake does this round cover?",
          "Who owns the drive and who only needs to view results?",
          "Will candidates arrive through a public link, invitations or both?",
          "When will the round open and when will you stop accepting entries?",
          "Where will the final decision be recorded once the drive is closed?"
        ]
      }
    ],
    faqs: [
      { q: "What happens to a drive once the round is finished?", a: "Closing a drive stops new entries while the results remain available for review, so you can look back on the round later if your permissions allow." },
      { q: "Can one test be used in more than one drive?", a: "The assessment comes from your shared question bank and test builder, so you can build tests that suit each drive. Your team decides how to reuse them." },
      { q: "Is a drive the same as a job posting?", a: "No. A drive organises the assessment stage of hiring. It is not a job board or a place to advertise roles." }
    ],
    related: ["setting-up-a-drive", "public-application-links", "invite-only-candidate-access", "candidate-results"],
    cta: { label: "Set up a drive", href: "/recruitment/setting-up-a-drive" }
  },
  {
    slug: "setting-up-a-drive",
    title: "Setting up a drive",
    h1: "Setting up a recruitment drive: decisions to make before you open it",
    seoTitle: "How to Set Up a Recruitment Drive in Zorfly",
    description: "A practical walk-through for setting up a Zorfly recruitment drive: choose the skill, build the test, pick the access route and prepare reviewers.",
    eyebrow: "How-to",
    lead: "Setting up a drive is mostly about decisions made in advance. Get the test, the access route and the review plan right, and the rest runs itself.",
    audience: "Recruiters and hiring managers",
    intent: "Learn the steps and decisions involved in configuring a drive",
    source: "verified",
    layout: "workflow",
    blocks: [
      {
        type: "steps",
        heading: "Setup, step by step",
        intro: "Exact screens may differ by company configuration, but the sequence is consistent.",
        steps: [
          { title: "Define the role and skill", body: "Write down what the person will actually do and which errors they must catch. This keeps the test relevant." },
          { title: "Prepare the assessment", body: "Open the test builder and assemble questions from the question bank. Include practical exercises such as spotting faults in a document or image where they reflect the job." },
          { title: "Create the drive", body: "Give the drive a clear name that identifies the role and round, so it is easy to find later." },
          { title: "Attach the test", body: "Link the assessment to the drive so every candidate sits the same exercise." },
          { title: "Choose the access route", body: "Select a public application link, invite-only access, or a mix, depending on how widely you want to recruit." },
          { title: "Confirm proctoring", body: "Decide which anti-cheating and webcam proctoring controls apply, and make sure candidates are told about them." },
          { title: "Brief your reviewers", body: "Agree who sees results and how decisions will be made before the first candidate takes the test." }
        ]
      },
      {
        type: "checklist",
        heading: "Pre-launch checklist",
        items: [
          "The test has been reviewed by someone who knows the job.",
          "You have taken the test yourself as a candidate would.",
          "Instructions explain what candidates will need, such as a working webcam where proctoring applies.",
          "The access route matches your intended audience.",
          "Reviewers know how ranked results will be used.",
          "A message to candidates is ready explaining what happens next."
        ]
      },
      {
        type: "text",
        heading: "Think about the candidate before launch",
        paragraphs: [
          "The best setup decisions come from imagining the candidate's side. They will arrive at the portal with limited context, perhaps on a short break from another job. Clear naming, plain instructions and an honest description of what the test measures all reduce drop-off and confusion.",
          "Run a private trial first. Ask a colleague who has not seen the test to complete it. Their questions will reveal unclear wording faster than any review meeting."
        ]
      },
      {
        type: "callout",
        heading: "Settings are configured by your company",
        body: "Details such as test length, timing and pass expectations are chosen by your company when building the assessment. This page describes the decisions to make, not fixed values."
      },
      {
        type: "cards",
        heading: "Common setup mistakes to avoid",
        items: [
          { title: "Testing too much", body: "A sprawling test tires candidates and blurs the signal. Keep to the skills the role needs." },
          { title: "Skipping the trial run", body: "Typos in your own instructions undermine a mistake-finding test faster than anything else." },
          { title: "Unclear ownership", body: "If nobody is named as the contact for access problems, candidates will email whoever they can find." },
          { title: "Late reviewer briefing", body: "Agreeing what a strong result looks like after seeing scores invites bias towards favourites." }
        ]
      },
      {
        type: "text",
        heading: "Planning the closing date",
        paragraphs: [
          "Decide up front how long the drive will stay open and tell candidates. A clear closing point keeps the result set complete and comparable, and it lets reviewers plan their time. Leaving a drive open indefinitely means rankings keep shifting and decisions are delayed.",
          "If you are using a public application link, think about whether you will close on a date, or once you have enough candidates to fill your interview slots. Whichever you choose, say so in your advert so applicants are not surprised."
        ]
      }
    ],
    faqs: [
      { q: "How early should I prepare candidate messages?", a: "Draft them before the drive opens. Having the invitation, reminder and outcome messages ready means you can respond quickly once candidates begin to arrive." },
      { q: "Can I change a drive after it opens?", a: "Treat the test as fixed once candidates begin, because changing it mid-round makes results hard to compare. Plan carefully, and create a new drive if you need a different test." },
      { q: "Who should be involved in setup?", a: "Ideally the hiring manager for subject knowledge and a recruiter for process and candidate communication." }
    ],
    related: ["recruitment-drives", "public-application-links", "invite-only-candidate-access", "recruitment-assessment-workflow"],
    cta: { label: "Log in to set up a drive", href: "https://app.zorfly.com/log-in" }
  },
  {
    slug: "candidate-portal",
    title: "Candidate portal",
    h1: "The candidate portal: where applicants take their test",
    seoTitle: "Candidate Portal for Online Recruitment Tests",
    description: "The Zorfly candidate portal is where applicants reach and complete a recruitment test, kept separate from your internal workspace and employee tools.",
    eyebrow: "Core concept",
    lead: "The candidate portal is the applicant-facing side of Zorfly recruitment. It is where people arrive, access the assessment you assigned, and complete it.",
    audience: "Hiring teams and candidates",
    intent: "Understand the role of the candidate portal",
    source: "verified",
    layout: "feature",
    blocks: [
      {
        type: "text",
        heading: "A separate front door for applicants",
        paragraphs: [
          "Employees and candidates have different needs. Employees live in a workspace with assignments, learning materials and results. Candidates need something much narrower: a way to reach one test, take it, and finish. The candidate portal provides that focused entry point.",
          "Zorfly companies operate in fully isolated workspaces with role-based access throughout. The portal is the route through which external applicants take part without being treated as members of your organisation."
        ]
      },
      {
        type: "cards",
        heading: "What the portal is for",
        items: [
          { title: "Reaching the test", body: "Candidates arrive through a public application link or an invitation and are taken to the assessment." },
          { title: "Completing the assessment", body: "The same proctored test format used elsewhere in Zorfly is presented to the candidate." },
          { title: "Consistency", body: "Every applicant in a drive sees the same exercise, which supports fair comparison." }
        ]
      },
      {
        type: "checklist",
        heading: "What hiring teams should prepare",
        items: [
          "A clear message telling candidates what to expect before they open the portal.",
          "Guidance on practical needs, such as a quiet space and a working webcam where proctoring applies.",
          "A named contact for candidates who have trouble accessing the test.",
          "A plan for what happens after a candidate submits.",
          "A decision on how and when candidates will hear back."
        ]
      },
      {
        type: "steps",
        heading: "A candidate's route through the portal",
        steps: [
          { title: "Arrive", body: "The candidate follows a link or invitation." },
          { title: "Read instructions", body: "They review what the test involves and any proctoring rules." },
          { title: "Take the test", body: "They complete the mistake-finding exercise." },
          { title: "Finish", body: "Their responses are submitted and scored automatically." }
        ]
      },
      {
        type: "callout",
        heading: "Experience details vary",
        body: "The exact wording and screens a candidate sees depend on how your company configures the drive. Preview the experience yourself before launch."
      },
      {
        type: "text",
        heading: "Why a narrow experience is a strength",
        paragraphs: [
          "A candidate who has never heard of your company's tools does not want a tour of a platform. They want to know where to start, what is expected and when they are done. Keeping the portal focused on one test reduces the chances of confusion and helps people concentrate on the exercise rather than on navigating.",
          "For the hiring team, the separation is just as useful. Applicants are not mixed in with employees, so assignments, learning materials and staff results stay in the workspace where they belong. Because every company has its own isolated workspace, one company's candidates are never presented alongside another's."
        ]
      },
      {
        type: "table",
        heading: "Portal versus workspace",
        columns: ["Aspect", "Candidate portal", "Employee workspace"],
        rows: [
          ["Who uses it", "Applicants taking a recruitment test", "Employees and team members"],
          ["Purpose", "Reach and complete one assessment", "Assignments, learning, results and reports"],
          ["How people arrive", "Public application link or invitation", "Sign in through the app login"],
          ["Scope", "Narrow and task-focused", "Broader, governed by roles and permissions"]
        ]
      },
      {
        type: "callout",
        heading: "Preview before you publish",
        body: "Open the drive the way a candidate would, on a device and connection similar to theirs. Many applicants will sit the test on a laptop at home rather than on a managed office machine."
      }
    ],
    faqs: [
      { q: "What should I tell candidates about the portal?", a: "Tell them it is where they will take the test, how they will reach it, and who to contact if the link does not work. Keep the message short and specific." },
      { q: "Is the candidate portal the same as the employee workspace?", a: "No. It is the applicant-facing route to a recruitment test, distinct from the workspace your employees use." },
      { q: "Can candidates see other applicants?", a: "Zorfly applies role- and permission-based access and database-level isolation per company. Candidate visibility is controlled by your configuration." }
    ],
    related: ["candidate-experience", "public-application-links", "invite-only-candidate-access", "for-candidates"],
    cta: { label: "See the candidate experience", href: "/recruitment/candidate-experience" }
  },
  {
    slug: "candidate-experience",
    title: "Candidate experience",
    h1: "Designing a candidate experience that is clear, fair and respectful",
    seoTitle: "Candidate Experience in Online Skills Testing",
    description: "How to shape the candidate experience when you test applicants with Zorfly: clear instructions, honest expectations, smooth access and timely follow-up.",
    eyebrow: "Candidate experience",
    lead: "An assessment is often the first real interaction a candidate has with your company. How it feels shapes how they see you, whether or not they are hired.",
    audience: "Recruiters and employer-brand owners",
    intent: "Improve how candidates experience a skills assessment",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "The test is part of your reputation",
        paragraphs: [
          "Candidates talk. A confusing link, a surprise requirement or silence after submission will be remembered long after the role is filled. A well-run assessment, by contrast, signals that your organisation is organised and values people's time.",
          "Zorfly gives you the delivery mechanics: a candidate portal, proctored tests and clear access routes. The quality of the experience still depends on the choices you make around them, and the advice below is general practice rather than a product feature."
        ]
      },
      {
        type: "checklist",
        heading: "Before the candidate starts",
        items: [
          "Explain why you are asking them to take a test and what skill it measures.",
          "Say whether webcam proctoring applies, and why, before they open the portal.",
          "List practical needs such as a stable connection, a quiet space and a working webcam.",
          "Tell them how long they should set aside, using the figure your own test design gives you.",
          "Give them someone to contact if something goes wrong."
        ]
      },
      {
        type: "cards",
        heading: "Principles to design around",
        items: [
          { title: "Clarity", body: "Plain-language instructions, with an example of the kind of mistake they will be asked to find." },
          { title: "Respect", body: "Ask only for what the role needs. A test that mirrors real work feels fair; one that feels like a trick does not." },
          { title: "Accessibility", body: "Consider candidates who need adjustments and give them a way to ask before the test, not after." },
          { title: "Closure", body: "Everyone who completes the test deserves to know what happens next, even if the answer is no." }
        ]
      },
      {
        type: "steps",
        heading: "After the candidate submits",
        steps: [
          { title: "Acknowledge", body: "Confirm that the test was received so candidates are not left wondering." },
          { title: "Set a timeline", body: "Give an honest window for hearing back, and keep to it." },
          { title: "Decide and communicate", body: "Tell progressing candidates their next step and unsuccessful ones that the process has ended." }
        ]
      },
      {
        type: "callout",
        heading: "Try it yourself",
        body: "Take your own drive as a candidate. Anything that confuses you will confuse applicants who have far less context."
      },
      {
        type: "text",
        heading: "Seeing the test from the candidate's chair",
        paragraphs: [
          "Candidates usually take a test while managing a full life: a current job, family, other applications. They may squeeze it into a lunch break or an evening. Anything that makes the process feel longer or more uncertain than it needs to be will cost you completions, and the people who drop out are often the ones with the most options.",
          "Think about the questions they cannot ask you in the moment. Will I be able to pause? What happens if my connection drops? Can I ask for a different arrangement? Answer what you can in advance, and be honest where the answer depends on how your company has configured the drive."
        ]
      },
      {
        type: "table",
        heading: "Small touches and what they signal",
        columns: ["Touch", "What the candidate infers"],
        rows: [
          ["An example of the type of error to find", "You want them to succeed, not to be tricked"],
          ["A named contact for help", "Someone is accountable if things go wrong"],
          ["A stated date for outcomes", "Their time is respected"],
          ["Plain explanation of proctoring", "The process is fair to everyone"]
        ]
      },
      {
        type: "checklist",
        heading: "Review your own message for mistakes",
        items: [
          "Proofread every candidate message: a typo-ridden invitation to a mistake-finding test undermines your credibility.",
          "Check that the link in the message actually works.",
          "Make sure the role title matches the one in your advert.",
          "Confirm that dates and times are unambiguous across time zones."
        ]
      }
    ],
    faqs: [
      { q: "Is it acceptable to ask for feedback from candidates?", a: "Yes, and it is useful. A short optional question after the process can show where instructions were unclear, provided you tell candidates how their comments will be used." },
      { q: "Should I tell candidates their score?", a: "That is your decision. Whatever you choose, state it up front so candidates know what to expect." },
      { q: "How do I handle candidates who need adjustments?", a: "Invite requests before the test begins and agree a process for handling them consistently. Contact us to discuss how this fits your configuration." }
    ],
    related: ["candidate-portal", "for-candidates", "communicating-with-candidates", "fair-candidate-assessment"],
    cta: { label: "Talk to us about your process", href: "/company/contact" }
  },
  {
    slug: "public-application-links",
    title: "Public application links",
    h1: "Public application links: open your assessment to any applicant",
    seoTitle: "Public Application Links for Recruitment Tests",
    description: "Public application links in Zorfly let anyone with the link apply and take your proctored recruitment test, ideal for open roles that need wide reach.",
    eyebrow: "Access",
    lead: "A public application link lets people apply and take your proctored assessment without waiting for an individual invitation.",
    audience: "Recruiters running open hiring",
    intent: "Learn when and how to use public application links",
    source: "verified",
    layout: "feature",
    blocks: [
      {
        type: "text",
        heading: "What a public link does",
        paragraphs: [
          "The same proctored assessments Zorfly offers for employees can be extended to recruitment via public application links. Rather than sending each candidate a personal invitation, you share a link and anyone who receives it can reach the test for that drive.",
          "That makes the link a good fit for open roles where you want to attract as many suitable applicants as possible, and where you would rather let the test, not a CV screen, decide who stands out."
        ]
      },
      {
        type: "table",
        heading: "Public link or invitation?",
        columns: ["Consideration", "Public application link", "Invite-only access"],
        rows: [
          ["Reach", "Anyone who is given the link", "Only people you invite"],
          ["Effort to distribute", "One link shared widely", "Individual invitations"],
          ["Best for", "Open roles and broad searches", "Shortlists, referrals and targeted hiring"],
          ["Control over who enters", "Lower, so rely on the test to filter", "Higher"]
        ]
      },
      {
        type: "checklist",
        heading: "Good practice when sharing a link",
        items: [
          "Say clearly in the advert or message what the role is and that a test is part of applying.",
          "Keep proctoring expectations visible so applicants are not surprised.",
          "Share the link only where you are happy for it to travel, since public links can be passed on.",
          "Close the drive when you have enough candidates so late applicants are not disappointed.",
          "Plan how you will review a potentially large set of results."
        ]
      },
      {
        type: "steps",
        heading: "Using a public link",
        steps: [
          { title: "Prepare the drive", body: "Attach the assessment and confirm proctoring settings." },
          { title: "Enable public access", body: "Choose the public application link route for the drive." },
          { title: "Share the link", body: "Place it in the channels your company already uses to attract applicants." },
          { title: "Monitor and close", body: "Review incoming results and close the drive when it has served its purpose." }
        ]
      },
      {
        type: "callout",
        heading: "No job-board integration",
        body: "Zorfly does not integrate with job boards or applicant tracking systems. You share the link yourself, wherever you advertise."
      },
      {
        type: "text",
        heading: "Where to place a public link",
        paragraphs: [
          "The channel you choose shapes who applies. A link placed on your own careers page tends to reach people who already know your company, while a link shared in a professional community or through a partner reaches a different crowd. Think about which audience you actually want, and share the link where they will see it.",
          "Since you are responsible for distribution, keep a simple record of where each link has been posted. If a round attracts an unexpected number of applicants, you will then know where they came from and can adjust the next round."
        ]
      },
      {
        type: "cards",
        heading: "What to say alongside the link",
        items: [
          { title: "The role", body: "State the job title and what it involves in a sentence or two." },
          { title: "The test", body: "Say that a mistake-finding assessment is part of applying, and what skill it checks." },
          { title: "The rules", body: "Mention proctoring and any equipment candidates need." },
          { title: "The deadline", body: "Give a closing date so people know how long they have." }
        ]
      }
    ],
    faqs: [
      { q: "What if the link is shared with people I did not intend to reach?", a: "That is a known characteristic of public links. If you need tighter control, use invite-only access for that drive instead." },
      { q: "Can anyone take the test more than once with a public link?", a: "Retake behaviour is configured by your company. Decide your policy before you publish the link." },
      { q: "Does a public link weaken proctoring?", a: "The same proctoring and anti-cheating controls can apply. The link affects who can reach the test, not how the test is supervised." }
    ],
    related: ["invite-only-candidate-access", "recruitment-drives", "screening-at-volume", "proctored-recruitment-tests"],
    cta: { label: "Compare with invite-only access", href: "/recruitment/invite-only-candidate-access" }
  },
  {
    slug: "invite-only-candidate-access",
    title: "Invite-only access",
    h1: "Invite-only candidate access: assess only the people you choose",
    seoTitle: "Invite-Only Candidate Access | Zorfly Recruitment",
    description: "Use invite-only access in Zorfly to limit a recruitment test to candidates you select, ideal for shortlists, referrals and confidential hiring rounds.",
    eyebrow: "Access",
    lead: "Invite-only access keeps a recruitment assessment private. Only the candidates you invite can reach the test.",
    audience: "Recruiters and hiring managers",
    intent: "Understand when to restrict a drive to invited candidates",
    source: "verified",
    layout: "usecase",
    blocks: [
      {
        type: "cards",
        heading: "When invite-only fits",
        items: [
          { title: "A shortlist", body: "You have already screened applications and want to test only those you are considering." },
          { title: "Referrals", body: "People recommended by colleagues can be invited individually and treated consistently." },
          { title: "Confidential roles", body: "When a vacancy should not be visible publicly, a private route protects discretion." },
          { title: "Internal movers", body: "Staff moving into a new role can be invited into a drive without a public announcement." }
        ]
      },
      {
        type: "text",
        heading: "Why control matters",
        paragraphs: [
          "A public link maximises reach. Invite-only does the opposite: it maximises control. You know exactly who has been given access, which makes the group easier to manage and the results easier to interpret.",
          "Invite-only access also reduces the risk that a test link spreads beyond its intended audience. That matters when the test is used repeatedly or when the exercise would lose value if answers were shared widely. Combined with proctoring and anti-cheating controls, it gives hiring teams a more contained assessment environment."
        ]
      },
      {
        type: "steps",
        heading: "Running an invite-only drive",
        steps: [
          { title: "Compile your list", body: "Gather the candidates you want to assess, drawn from your own screening or referrals." },
          { title: "Create the drive", body: "Attach the assessment and select invite-only as the access route." },
          { title: "Send invitations", body: "Invite each candidate and include a short personal message explaining the test." },
          { title: "Track completion", body: "Follow up with those who have not yet taken it, within the timeframe you promised." },
          { title: "Review ranked results", body: "Compare invited candidates on equal terms." }
        ]
      },
      {
        type: "checklist",
        heading: "Fairness considerations",
        items: [
          "Define the criteria for invitation before you start so selection is consistent.",
          "Avoid inviting only people who look like your current team.",
          "Document why each person was invited.",
          "Give every invited candidate the same instructions and deadline.",
          "Review whether your invitation route is excluding strong people."
        ]
      },
      {
        type: "callout",
        heading: "Mixing routes",
        body: "You can run public and invite-only drives side by side for the same role if different groups need different access. Keep results comparable by using the same test."
      },
      {
        type: "text",
        heading: "Writing an invitation people act on",
        paragraphs: [
          "An invitation to take a test is a request for effort, so it should explain why that effort is worthwhile. Open with the reason the person was chosen, then describe the role, the purpose of the assessment and what happens afterwards. A personal note from a named person feels very different from a generic system message.",
          "Keep the practical instructions short and put them where they cannot be missed: how to open the test, whether a webcam is needed, and the date by which the test should be completed. Offer a contact for questions. A candidate who feels respected from the first line is more likely to finish."
        ]
      },
      {
        type: "table",
        heading: "Managing an invited group",
        columns: ["Situation", "Sensible response"],
        rows: [
          ["Invitee has not started as the deadline nears", "Send one friendly reminder and offer help"],
          ["Invitee reports a technical problem", "Apply your agreed policy consistently, then log what happened"],
          ["A colleague asks you to add a late candidate", "Check the person meets the same criteria and receives the same window"],
          ["Invitee declines", "Thank them and record the outcome so your list stays accurate"]
        ]
      }
    ],
    faqs: [
      { q: "How many people should I invite?", a: "That depends on how many you can realistically review and interview. Zorfly does not prescribe a number; plan around your own capacity." },
      { q: "Can I add more candidates after the drive has started?", a: "Invitations are managed by your team within the drive. Add candidates before closing it so everyone has a fair window." },
      { q: "What if an invited candidate shares the invitation?", a: "Invite-only access is designed to restrict entry to invited people. Proctoring and anti-cheating controls add further protection. Contact us to discuss specifics." }
    ],
    related: ["public-application-links", "recruitment-drives", "fair-candidate-assessment", "candidate-ranking"],
    cta: { label: "Set up a drive", href: "/recruitment/setting-up-a-drive" }
  },
  {
    slug: "proctored-recruitment-tests",
    title: "Proctored recruitment tests",
    h1: "Proctored recruitment tests: confidence that results reflect the candidate",
    seoTitle: "Proctored Recruitment Tests with Webcam Proctoring",
    description: "How Zorfly applies webcam proctoring and anti-cheating controls to recruitment tests so hiring teams can trust that results reflect each candidate's own work.",
    eyebrow: "Integrity",
    lead: "When a test decides who gets an interview, you need to trust the score. Proctoring and anti-cheating controls help protect that trust.",
    audience: "Hiring managers and recruiters",
    intent: "Understand how proctoring applies to recruitment assessments",
    source: "verified",
    layout: "feature",
    blocks: [
      {
        type: "text",
        heading: "The integrity problem in remote testing",
        paragraphs: [
          "Unsupervised tests invite doubt. If a candidate takes an assessment at home, how can a hiring team know the answers are their own? Without some form of oversight, a high score may say more about someone's helpers than their ability, and honest candidates are disadvantaged.",
          "Zorfly offers automated scoring, anti-cheating controls and webcam proctoring. The same proctored assessments used for employees can be extended to recruitment through public application links and the candidate portal, so recruitment tests benefit from the same protections."
        ]
      },
      {
        type: "cards",
        heading: "Protections available",
        items: [
          { title: "Webcam proctoring", body: "Candidates can be observed via webcam while they complete the assessment." },
          { title: "Anti-cheating controls", body: "Controls designed to discourage and detect behaviour that undermines the test." },
          { title: "Automated scoring", body: "Consistent, machine-applied scoring removes marker variation." }
        ]
      },
      {
        type: "checklist",
        heading: "Using proctoring responsibly",
        items: [
          "Tell candidates before they begin that proctoring applies and what it involves.",
          "Explain the purpose: protecting fairness for every applicant.",
          "Make sure candidates know the practical requirements, such as a working webcam.",
          "Agree in advance how flagged behaviour will be reviewed and by whom.",
          "Treat proctoring signals as a prompt to look closer, not as automatic proof of wrongdoing.",
          "Provide an alternative route or contact for candidates who cannot meet the technical requirements."
        ]
      },
      {
        type: "steps",
        heading: "Where proctoring fits in the flow",
        steps: [
          { title: "Configure", body: "Decide during drive setup which controls apply." },
          { title: "Inform", body: "Communicate the rules to candidates in advance." },
          { title: "Supervise", body: "Proctoring runs while the candidate takes the test." },
          { title: "Review", body: "Consider any concerns alongside the scored results before deciding." }
        ]
      },
      {
        type: "callout",
        heading: "Human judgement still matters",
        body: "Proctoring supports a decision; it does not make it. Combine it with fair review practices and, where appropriate, a conversation with the candidate."
      },
      {
        type: "text",
        heading: "Writing the proctoring notice",
        paragraphs: [
          "The notice candidates read before the test matters as much as the controls themselves. A good one is short, plain and honest. It says that webcam proctoring applies, gives the reason in one sentence, and lists what the candidate needs: a working camera, a reasonably quiet space and a stable connection.",
          "Avoid language that sounds accusatory. Candidates who feel suspected from the first line start the test anxious, and anxiety lowers performance on exactly the kind of careful reading a mistake-finding test requires. Frame the controls as protection for every applicant who plays by the rules."
        ]
      },
      {
        type: "table",
        heading: "Planning for the unexpected",
        columns: ["Situation", "Advice"],
        rows: [
          ["Camera fails mid-test", "Have a contact ready and a policy that treats everyone alike"],
          ["Reviewer sees something unusual", "Look at the full attempt and the score before drawing any conclusion"],
          ["Candidate cannot use a webcam", "Decide in advance whether an alternative arrangement is possible"],
          ["A result looks exceptionally strong", "Check consistency against the rest of the process, such as the interview"]
        ]
      }
    ],
    faqs: [
      { q: "Who should review proctoring concerns?", a: "Name a small number of reviewers in advance and give them a shared approach, so similar cases are handled the same way." },
      { q: "Is proctoring mandatory for every drive?", a: "Which controls apply is a configuration decision for your company. Decide as part of setup." },
      { q: "Will candidates object to a webcam?", a: "Clear, early explanation helps. Many candidates accept proctoring when they understand it protects fairness." }
    ],
    related: ["recruitment-assessment", "fair-candidate-assessment", "candidate-results", "public-application-links"],
    cta: { label: "Read about proctoring", href: "/proctoring" }
  },
  {
    slug: "candidate-ranking",
    title: "Candidate ranking",
    h1: "Candidate ranking: turning scores into a clear order",
    seoTitle: "Candidate Ranking and Ranked Results | Zorfly",
    description: "Zorfly presents recruitment drive outcomes as ranked results so hiring teams can see which candidates performed strongest and build a shortlist with confidence.",
    eyebrow: "Results",
    lead: "Ranked results put candidates in order of performance on the assessment, giving hiring teams a clear starting point for deciding who moves forward.",
    audience: "Hiring managers and recruiters",
    intent: "Understand how ranked results work and how to use them well",
    source: "verified",
    layout: "feature",
    blocks: [
      {
        type: "text",
        heading: "What ranking gives you",
        paragraphs: [
          "When many people take the same test, the hardest part is making sense of the outcomes. Ranked results answer a simple question: who did best? Because scoring is automated and every candidate in a drive sits the same exercise, the order reflects performance on equal terms.",
          "That does not mean the top name is automatically the hire. Ranking is a decision aid. It tells you where to look first, so reviewers spend their time on the most promising candidates and do not re-read every application."
        ]
      },
      {
        type: "steps",
        heading: "Using ranked results",
        steps: [
          { title: "Wait for the round to settle", body: "Let the drive run its course so you are comparing a complete set of candidates." },
          { title: "Open the ranking", body: "View candidates in order of assessment performance." },
          { title: "Set a cut-off sensibly", body: "Decide how many candidates you can realistically interview, and avoid cut-offs that are arbitrary." },
          { title: "Look at the detail", body: "Check individual results, not just position, especially near the boundary." },
          { title: "Combine with other evidence", body: "Weigh the ranking alongside experience, references and interviews." }
        ]
      },
      {
        type: "cards",
        heading: "Cautions worth keeping in mind",
        items: [
          { title: "Close scores", body: "Small gaps between candidates may not be meaningful. Consider grouping similar results." },
          { title: "One test, one skill", body: "The ranking reflects mistake-finding performance, not every quality a role needs." },
          { title: "Integrity", body: "Consider any proctoring concerns before treating a high rank as settled." },
          { title: "Test quality", body: "A ranking is only as good as the test behind it, so review your questions regularly." }
        ]
      },
      {
        type: "checklist",
        heading: "Questions to ask of any ranking",
        items: [
          "Did every candidate have the same test conditions?",
          "Does the test measure what the job requires?",
          "Are the candidates just below the cut-off meaningfully different from those just above?",
          "Have we reviewed flagged attempts fairly?",
          "Who is accountable for the final decision?"
        ]
      },
      {
        type: "callout",
        heading: "No fixed scoring formula is promised here",
        body: "How tests are scored and weighted is part of your assessment design. This page describes how to use the ranked output, not a particular algorithm."
      },
      {
        type: "text",
        heading: "Handling ties and near-ties",
        paragraphs: [
          "Any ranking will eventually throw up candidates whose results are very close. Treating a one-place difference as meaningful can be unfair, since a single item may separate them. Agree in advance how you will handle clusters: for example, treating closely grouped candidates as one band and choosing between them with other evidence.",
          "Look at the kind of answers behind the position as well. Two candidates with similar totals may have very different profiles, one catching every spelling slip and the other noticing formatting problems. Which profile suits the role is a judgement the ranking cannot make for you."
        ]
      },
      {
        type: "table",
        heading: "Ranking mistakes and better habits",
        columns: ["Common mistake", "Better habit"],
        rows: [
          ["Treating the top name as the winner", "Treat it as the first person to look at"],
          ["Setting the cut-off after seeing the scores", "Set interview capacity first"],
          ["Ignoring how the test was taken", "Read integrity notes alongside the order"],
          ["Never revisiting the test", "Review item quality after each drive"]
        ]
      }
    ],
    faqs: [
      { q: "Can I explain the ranking to a hiring manager who is new to Zorfly?", a: "Yes. Describe it as an ordered view of assessment performance for one drive, produced from automated scoring of a test every candidate took." },
      { q: "Can I see ranked results while the drive is still open?", a: "You can review results as they arrive, but rankings change as more candidates finish. Wait for a complete set before making decisions." },
      { q: "Should I only interview the top few?", a: "Use the ranking as a guide and apply judgement. Looking one step beyond your cut-off can catch strong candidates who had a poor day." }
    ],
    related: ["candidate-results", "screening-at-volume", "combining-assessment-with-interviews", "recruitment-reporting"],
    cta: { label: "See candidate results", href: "/recruitment/candidate-results" }
  },
  {
    slug: "candidate-results",
    title: "Candidate results",
    h1: "Candidate results: reading beyond the single score",
    seoTitle: "Candidate Results in Recruitment Drives | Zorfly",
    description: "Review individual candidate results in a Zorfly recruitment drive, understand what automated scoring tells you and how to use results fairly in decisions.",
    eyebrow: "Results",
    lead: "Each candidate who completes a test leaves a scored result. Reading those results carefully is the step between assessment and decision.",
    audience: "Hiring managers and reviewers",
    intent: "Learn how to read and use candidate results",
    source: "verified",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "What a result represents",
        paragraphs: [
          "Zorfly scores assessments automatically, and results can be reviewed. For a recruitment drive, each result shows how a particular candidate performed on the mistake-finding exercise you set. Taken together, results feed the ranked view of the drive.",
          "A result is evidence of one thing: performance on this test, in these conditions. It is a strong signal for skills like accuracy and attention to detail, but it says little about communication, teamwork or motivation. Good hiring teams treat it as one part of a fuller picture."
        ]
      },
      {
        type: "checklist",
        heading: "A sensible review routine",
        items: [
          "Review results only after you have agreed what a strong result looks like for this role.",
          "Look at overall performance first, then at the kinds of mistakes missed.",
          "Check for any proctoring or integrity concerns before relying on a score.",
          "Compare candidates against the same standard, not against a favourite.",
          "Record your reasoning so decisions can be explained later.",
          "Share results only with people who need them."
        ]
      },
      {
        type: "cards",
        heading: "What patterns can tell you",
        items: [
          { title: "Spelling versus formatting", body: "A candidate strong on one error type and weaker on another may suit some roles better than others." },
          { title: "Consistency", body: "Steady performance across the test can matter more than a few standout answers." },
          { title: "Practical versus knowledge items", body: "Differences between multiple-choice and hands-on exercises can show whether someone applies rules in realistic material." }
        ]
      },
      {
        type: "steps",
        heading: "From result to next step",
        steps: [
          { title: "Review", body: "Read the candidate's result and any notes." },
          { title: "Decide", body: "Progress, hold or decline according to your criteria." },
          { title: "Communicate", body: "Tell the candidate where they stand." },
          { title: "Learn", body: "Note what the results suggest about your test and your hiring bar." }
        ]
      },
      {
        type: "callout",
        heading: "Privacy and access",
        body: "Zorfly uses role- and permission-based access. Limit who can see candidate results to the people involved in the decision."
      },
      {
        type: "text",
        heading: "Recording decisions so they hold up",
        paragraphs: [
          "Hiring decisions are sometimes questioned, by a candidate, a colleague or a manager who joins the process late. A short written note explaining why each candidate progressed or was declined makes those conversations easier. It also forces reviewers to articulate their reasoning, which tends to reduce decisions made on instinct alone.",
          "Keep notes factual and tied to the agreed criteria. Describe what the result showed and how it compared with the standard you set, not your impression of the person. Store the notes where only the people involved in the decision can see them."
        ]
      },
      {
        type: "table",
        heading: "Turning observations into actions",
        columns: ["What you notice", "What you might do"],
        rows: [
          ["Everyone scored very similarly", "Question whether the test is too easy or too hard to separate people"],
          ["Many candidates missed the same item", "Check whether the item was unclear or flawed"],
          ["A candidate was strong in one error type only", "Consider whether that type matters most for the role"],
          ["An unusual result", "Discuss it with the candidate if appropriate, rather than assuming"]
        ]
      }
    ],
    faqs: [
      { q: "Who should have access to individual results?", a: "Only those involved in the hiring decision. Zorfly uses role- and permission-based access, so your administrators can restrict who sees what." },
      { q: "Can candidates retake a test?", a: "Retakes are a feature of the assessment platform. Whether they are allowed in a drive is your company's decision." },
      { q: "Can results be exported?", a: "Zorfly offers data exports as part of reporting. Ask us how this applies to your recruitment data." }
    ],
    related: ["candidate-ranking", "recruitment-reporting", "fair-candidate-assessment", "combining-assessment-with-interviews"],
    cta: { label: "Explore recruitment reporting", href: "/recruitment/recruitment-reporting" }
  },
  {
    slug: "recruitment-assessment-workflow",
    title: "Recruitment assessment workflow",
    h1: "The recruitment assessment workflow, from role brief to decision",
    seoTitle: "Recruitment Assessment Workflow: End to End",
    description: "Follow the full recruitment assessment workflow in Zorfly, from defining the role and building a test through drives, proctoring, ranking and the hiring decision.",
    eyebrow: "Workflow",
    lead: "A clear workflow keeps hiring rounds consistent. This page lays out the stages from first brief to final decision and who typically owns each one.",
    audience: "Hiring teams and recruiters",
    intent: "See the whole recruitment assessment process in order",
    source: "verified",
    layout: "workflow",
    blocks: [
      {
        type: "steps",
        heading: "Stage by stage",
        steps: [
          { title: "1. Role brief", body: "The hiring manager describes the work and which mistakes matter most, such as spelling slips, formatting inconsistencies or missed details in data." },
          { title: "2. Test design", body: "Someone with question-writing responsibility builds the assessment from the question bank using the test builder, blending multiple-choice with practical exercises where useful." },
          { title: "3. Drive creation", body: "The recruiter creates the recruitment drive and attaches the test." },
          { title: "4. Access decision", body: "The team chooses between a public application link, invite-only access, or both." },
          { title: "5. Candidate communication", body: "Candidates are told what the test is, how proctoring works and what happens next." },
          { title: "6. Candidates take the test", body: "They use the candidate portal. Anti-cheating controls and webcam proctoring run as configured." },
          { title: "7. Scoring and ranking", body: "Responses are scored automatically and presented as ranked results." },
          { title: "8. Review and shortlist", body: "Reviewers examine results, check integrity concerns and select candidates to progress." },
          { title: "9. Interviews and decision", body: "Shortlisted candidates move on to interviews, where assessment evidence is combined with other information." },
          { title: "10. Close and reflect", body: "The drive is closed, candidates are informed, and the team notes what to improve next time." }
        ]
      },
      {
        type: "table",
        heading: "Who typically owns what",
        columns: ["Stage", "Typical owner", "Output"],
        rows: [
          ["Role brief", "Hiring manager", "Skills and error types that matter"],
          ["Test design", "Assessment owner or hiring manager", "A built assessment"],
          ["Drive and access", "Recruiter", "A configured drive"],
          ["Candidate communication", "Recruiter", "Clear instructions and timelines"],
          ["Review and decision", "Hiring manager and recruiter", "A shortlist and final choice"]
        ]
      },
      {
        type: "text",
        heading: "Where workflows usually break down",
        paragraphs: [
          "Most problems come from the edges, not the test itself. Roles are briefed vaguely, so the assessment tests the wrong thing. Candidates are not told about proctoring, so they feel ambushed. Reviewers have no agreed standard, so shortlists reflect personal taste. Nobody owns communication, so candidates wait in silence.",
          "Naming an owner for every stage, and agreeing the review standard before the drive opens, prevents most of these. The work is organisational rather than technical, and it pays off every round."
        ]
      },
      {
        type: "callout",
        heading: "Adapt the workflow",
        body: "These stages are a sensible default, not a rule. Smaller teams may combine roles, and larger ones may add approvals. Zorfly handles the assessment stages; the rest is your process."
      },
      {
        type: "checklist",
        heading: "Handover points where information gets lost",
        intro: "Every time work passes from one person to another, detail can disappear. Watch these moments.",
        items: [
          "From hiring manager to test builder: confirm which errors matter in writing, not in a hallway chat.",
          "From test builder to recruiter: share what the test measures so candidate messages describe it accurately.",
          "From recruiter to reviewers: agree what a strong result looks like before any results exist.",
          "From reviewers to interviewers: decide how much of the assessment evidence is shared and in what form."
        ]
      },
      {
        type: "text",
        heading: "Keeping the workflow light",
        paragraphs: [
          "A workflow is useful only if people follow it, so resist the urge to add steps. If a stage does not change what happens next, drop it. Many teams find that a single shared page listing the owner and date for each stage is enough to keep a round on track.",
          "Revisit the workflow after each drive. The post-round conversation, where you ask what slowed you down and what confused candidates, is the cheapest improvement you can make."
        ]
      }
    ],
    faqs: [
      { q: "Can the same person own several stages?", a: "Yes. In smaller teams one person often briefs, builds and reviews. What matters is that each stage has a named owner." },
      { q: "How long should each stage take?", a: "That depends on your role and volume. Zorfly does not set timelines; agree them with your team and tell candidates." },
      { q: "Do I need every stage?", a: "The core is test, drive, access, candidates and results. The surrounding stages make that core work reliably." }
    ],
    related: ["setting-up-a-drive", "recruitment-assessment", "for-hiring-teams", "combining-assessment-with-interviews"],
    cta: { label: "Log in to start a drive", href: "https://app.zorfly.com/log-in" }
  },
  {
    slug: "for-hiring-teams",
    title: "For hiring teams",
    h1: "Zorfly recruitment for hiring teams",
    seoTitle: "Recruitment Assessment for Hiring Teams",
    description: "See how hiring teams use Zorfly recruitment to test applicants on accuracy, share one consistent standard and shortlist from ranked, proctored results.",
    eyebrow: "For hiring teams",
    lead: "Hiring teams need confidence that the people they interview can do the work. Zorfly gives you observed evidence of accuracy and attention to detail.",
    audience: "Hiring managers and team leads",
    intent: "Understand the value of Zorfly recruitment to a hiring manager",
    source: "verified",
    layout: "usecase",
    blocks: [
      {
        type: "text",
        heading: "The hiring manager's problem",
        paragraphs: [
          "You are accountable for the quality of the people you add. Yet CVs look alike, interviews reward confident talkers, and the skills you care about, such as spotting a wrong figure or a formatting inconsistency, are hard to see in conversation.",
          "Zorfly lets you test those skills directly. Because the platform is built for mistake finding, you can build assessments that look like the material your team handles, and compare candidates on a level footing."
        ]
      },
      {
        type: "cards",
        heading: "What you get as a hiring manager",
        items: [
          { title: "A relevant test", body: "Build an assessment from the question bank that matches your team's real work, including practical exercises on documents, images or videos." },
          { title: "Comparable outcomes", body: "Everyone in a drive takes the same test, so results are directly comparable." },
          { title: "A ranked view", body: "Ranked results show who to look at first." },
          { title: "Integrity safeguards", body: "Webcam proctoring and anti-cheating controls support trust in the scores." }
        ]
      },
      {
        type: "checklist",
        heading: "Your responsibilities in a drive",
        items: [
          "Brief the recruiter on the skills and error types that matter.",
          "Review the test content for realism before it goes live.",
          "Agree what a good result looks like before seeing any results.",
          "Review the shortlist yourself rather than delegating the whole decision to the ranking.",
          "Give timely feedback to the recruiter so candidates are not kept waiting."
        ]
      },
      {
        type: "steps",
        heading: "Working with your recruiter",
        steps: [
          { title: "Brief", body: "Describe the role and the mistakes that would hurt your team." },
          { title: "Approve", body: "Review the assessment and the candidate instructions." },
          { title: "Review", body: "Look at ranked results and any integrity notes." },
          { title: "Interview", body: "Use the assessment as a starting point for deeper conversations." }
        ]
      },
      {
        type: "text",
        heading: "Choosing what to test",
        paragraphs: [
          "The hardest part for a hiring manager is rarely the platform; it is deciding what counts as good evidence. Begin by asking your current team where errors cost the most: a customer email sent with the wrong name, a report with inconsistent figures, a form with the wrong date. Those stories are the raw material for test content.",
          "Then ask what a strong new hire would catch on day one. That framing keeps the test tied to the real work and away from academic trivia. It also gives you something concrete to say to candidates about why each part of the assessment exists."
        ]
      },
      {
        type: "table",
        heading: "What to share with candidates and what to keep internal",
        columns: ["Share with candidates", "Keep within the hiring team"],
        rows: [
          ["What skill the test measures", "The answer key and planted errors"],
          ["Whether proctoring applies", "Discussion of individual results"],
          ["How and when outcomes will be communicated", "Comparisons between named candidates"]
        ]
      },
      {
        type: "callout",
        heading: "Your team stays in charge",
        body: "Ranked results and proctoring notes support your judgement. The decision about who to interview or hire stays with the people accountable for the role."
      }
    ],
    faqs: [
      { q: "How do I know whether the test matches the job?", a: "Ask someone who does the job well to take it and tell you whether the content feels realistic. Their reaction is more useful than any rule of thumb." },
      { q: "Do I need technical skill to use it?", a: "Setup is usually handled by whoever your company assigns to build tests and drives, and permissions control who can do what." },
      { q: "Can I see how my hires later perform?", a: "Zorfly supports assessing and training employees, so you can continue measuring skills after hiring. See the onboarding learning page for more." }
    ],
    related: ["for-recruiters", "recruitment-assessment-workflow", "candidate-ranking", "combining-assessment-with-interviews"],
    cta: { label: "Talk to us", href: "/company/contact" }
  },
  {
    slug: "for-recruiters",
    title: "For recruiters",
    h1: "Zorfly recruitment for recruiters: run drives with less manual sorting",
    seoTitle: "Recruitment Drive Tools for Recruiters | Zorfly",
    description: "How recruiters use Zorfly to run drives, share public or invite-only links, manage candidate access and hand hiring managers a ranked, proctored shortlist.",
    eyebrow: "For recruiters",
    lead: "Recruiters sit between candidates and hiring managers. Zorfly takes on the assessment and scoring so you can focus on people and process.",
    audience: "In-house and agency recruiters",
    intent: "Understand how recruiters operate drives day to day",
    source: "verified",
    layout: "guide",
    blocks: [
      {
        type: "checklist",
        heading: "A recruiter's drive routine",
        items: [
          "Clarify with the hiring manager exactly what skill the test should measure.",
          "Create a clearly named drive for the role and round.",
          "Choose between a public application link and invite-only access.",
          "Write candidate instructions covering proctoring, equipment and timelines.",
          "Run a trial attempt before going live.",
          "Monitor completions and follow up with invited candidates who have not started.",
          "Hand over ranked results with a short note on any integrity concerns."
        ]
      },
      {
        type: "text",
        heading: "Where Zorfly saves effort",
        paragraphs: [
          "Manual screening means reading, comparing and second-guessing. When a test does the first pass, scoring happens automatically and candidates are ranked consistently, so you spend less time on early filtering and more on conversations that matter.",
          "Because recruitment drives hold the test, the candidates and the results together, you also spend less time chasing links, spreadsheets and scattered email threads. Everything for the round is in one place."
        ]
      },
      {
        type: "cards",
        heading: "Your tools",
        items: [
          { title: "Recruitment drives", body: "A single container for each hiring round." },
          { title: "Public application links", body: "Share one link for open roles." },
          { title: "Invite-only access", body: "Control who can reach the test." },
          { title: "Ranked results", body: "A clear order to hand to hiring managers." }
        ]
      },
      {
        type: "steps",
        heading: "Candidate communication cadence",
        steps: [
          { title: "Before", body: "Explain the test, the proctoring and the time commitment." },
          { title: "During", body: "Be available for access problems." },
          { title: "After", body: "Acknowledge submission and give an honest timeline." },
          { title: "Decision", body: "Tell every candidate the outcome." }
        ]
      },
      {
        type: "callout",
        heading: "Outside the platform",
        body: "Advertising roles and tracking applications happen in your own tools. Zorfly does not integrate with ATS or job boards, so share links yourself."
      },
      {
        type: "text",
        heading: "Working with hiring managers",
        paragraphs: [
          "The recruiter's real skill is translation. Hiring managers describe jobs in terms of outcomes, while a test needs specific error types and realistic material. Ask for examples: what is the last mistake someone on the team made that caused trouble? Those examples turn a vague request for attention to detail into something that can be tested.",
          "Set expectations about timing at the start. A hiring manager who knows when ranked results will be ready, and what you need from them at each point, is less likely to ask for last-minute changes that make results hard to compare."
        ]
      },
      {
        type: "table",
        heading: "Which access route for which situation",
        columns: ["Situation", "Suggested route"],
        rows: [
          ["Open role, many potential applicants", "Public application link"],
          ["Pre-screened shortlist", "Invite-only access"],
          ["Confidential vacancy", "Invite-only access"],
          ["Wide first stage, deeper second stage", "Public link first, then a separate invite-only drive"]
        ]
      },
      {
        type: "checklist",
        heading: "End-of-round housekeeping",
        items: [
          "Close the drive so no new entries arrive.",
          "Send outcomes to every candidate who took part.",
          "Hand the hiring manager a summary of ranked results and any integrity notes.",
          "Note what candidates asked about most often, and improve your instructions."
        ]
      }
    ],
    faqs: [
      { q: "What should I do if a hiring manager wants to change the test mid-round?", a: "Explain that changing it makes earlier and later candidates hard to compare. If the change is essential, open a new drive and treat it as a fresh round." },
      { q: "Can I run several drives at once?", a: "Yes, drives are independent, so you can run separate rounds for different roles." },
      { q: "Who sees candidate data?", a: "Access is role- and permission-based within your isolated company workspace. Assign access thoughtfully." }
    ],
    related: ["for-hiring-teams", "public-application-links", "communicating-with-candidates", "screening-at-volume"],
    cta: { label: "Set up a drive", href: "/recruitment/setting-up-a-drive" }
  },
  {
    slug: "for-candidates",
    title: "For candidates",
    h1: "Taking a Zorfly recruitment test: what to expect",
    seoTitle: "What to Expect in a Zorfly Recruitment Test",
    description: "Applying through a company that uses Zorfly? Learn what a mistake-finding recruitment test involves, how proctoring works and how to prepare calmly.",
    eyebrow: "For candidates",
    lead: "If a company has asked you to take a Zorfly test, this page explains the general format and how to approach it.",
    audience: "Job applicants",
    intent: "Know what to expect before taking a recruitment assessment",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "What the test is about",
        paragraphs: [
          "Zorfly is built for mistake finding. The test is likely to ask you to spot errors: spelling, grammar, formatting or other details that do not look right. Questions may be multiple-choice, or may be practical, such as finding faults in an image, a document or a video.",
          "The company that invited you decides exactly what the test contains and how long it takes. Read the instructions they send carefully, because they know details this page cannot."
        ]
      },
      {
        type: "checklist",
        heading: "Before you begin",
        items: [
          "Choose a quiet place where you will not be interrupted.",
          "Check your internet connection.",
          "If webcam proctoring applies, make sure your camera works and you are comfortable being observed.",
          "Read all instructions before you start.",
          "Have the invitation or link ready.",
          "Ask the company beforehand if you need any adjustments."
        ]
      },
      {
        type: "steps",
        heading: "On the day",
        steps: [
          { title: "Open the link", body: "Use the public application link or invitation you were given to reach the candidate portal." },
          { title: "Read the rules", body: "Note any proctoring and conduct rules." },
          { title: "Work steadily", body: "Read each question carefully. Accuracy matters more than speed for mistake-finding." },
          { title: "Review", body: "Where the test allows it, recheck your answers before submitting." },
          { title: "Submit", body: "Finish the test and wait for the company to contact you." }
        ]
      },
      {
        type: "cards",
        heading: "Tips for mistake-finding tests",
        items: [
          { title: "Read slowly", body: "Eyes skip errors when reading fast. Read what is actually on the page." },
          { title: "Look systematically", body: "Check spelling, then grammar, then formatting, rather than hoping errors jump out." },
          { title: "Stay calm", body: "One missed item does not define your result." }
        ]
      },
      {
        type: "callout",
        heading: "Play fair",
        body: "Tests are designed so every candidate is compared on their own work. Follow the rules you are given; they protect you as much as the employer."
      },
      {
        type: "text",
        heading: "Managing nerves",
        paragraphs: [
          "Almost everyone feels a little tense when they know they are being assessed, and a webcam can make it worse. It helps to remember that the test is looking for what you notice, not for perfection. Missing one item is normal and will not usually decide the outcome on its own.",
          "Take a moment before you begin to settle. Sit comfortably, close other windows and read the instructions twice. If you notice you are rushing, slow your reading down deliberately. Careful, steady reading is the single most helpful habit for a mistake-finding task."
        ]
      },
      {
        type: "checklist",
        heading: "Practice you can do beforehand",
        intro: "None of this is required, but it can sharpen your eye.",
        items: [
          "Proofread an email or short article that you did not write.",
          "Read a paragraph backwards, one sentence at a time, to catch slips your brain would normally auto-correct.",
          "Compare two versions of a document and note every difference.",
          "Check a list of numbers or names against a source."
        ]
      },
      {
        type: "callout",
        heading: "If something goes wrong",
        body: "Do not panic and do not try to fix it by yourself in secret. Tell the contact named in your invitation what happened, as soon as you can. Companies are usually more understanding about honest technical problems than candidates expect."
      }
    ],
    faqs: [
      { q: "Can I use a spellchecker or other tools during the test?", a: "Follow the rules in your instructions. If they do not say, ask the company before you begin, rather than assuming." },
      { q: "Will I find out my score?", a: "That is up to the company hiring you. It is reasonable to ask them what feedback you can expect." },
      { q: "What if I have a technical problem?", a: "Contact the person who sent your invitation straight away and explain what happened." }
    ],
    related: ["candidate-portal", "candidate-experience", "proctored-recruitment-tests", "recruitment-faqs"],
    cta: { label: "Back to recruitment overview", href: "/recruitment" }
  },
  {
    slug: "hiring-for-attention-to-detail",
    title: "Hiring for attention to detail",
    h1: "Hiring for attention to detail: how to test it, not just ask about it",
    seoTitle: "Hiring for Attention to Detail: Testing Guide",
    description: "Guidance on hiring for attention to detail: define what it means for the role, test it with mistake-finding tasks and avoid common assessment pitfalls.",
    eyebrow: "Hiring guidance",
    lead: "Almost every job description mentions attention to detail. Few hiring processes actually measure it.",
    audience: "Hiring managers",
    intent: "Learn how to assess attention to detail in candidates",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "Define it before you test it",
        paragraphs: [
          "Attention to detail is not one skill. For an accounts clerk it might mean noticing a transposed figure. For a content editor it means catching a missing word. For a compliance assistant it may mean spotting an inconsistent date across documents. Start by writing down the specific errors that would cause trouble in this role.",
          "Once you know the error types, you can design a test around them. A mistake-finding assessment is an obvious match: it asks candidates to find faults in material that resembles the real thing, rather than describing their own carefulness."
        ]
      },
      {
        type: "steps",
        heading: "Building a detail-focused test",
        steps: [
          { title: "List the costly mistakes", body: "Ask the team which errors have caused rework, embarrassment or risk." },
          { title: "Choose realistic material", body: "Use documents, images or videos that look like the work, with errors you have planted deliberately." },
          { title: "Vary the error types", body: "Include spelling, grammar, formatting and factual inconsistencies in proportion to the role." },
          { title: "Mix difficulty", body: "Include obvious and subtle faults so the test separates candidates." },
          { title: "Pilot it", body: "Ask a few colleagues to take it before you use it for hiring." }
        ]
      },
      {
        type: "checklist",
        heading: "Common pitfalls",
        items: [
          "Using errors so obscure that no reasonable person would catch them.",
          "Testing trivia instead of noticing.",
          "Making the test so long that fatigue, not skill, drives results.",
          "Forgetting that candidates are anxious and may miss things they would normally catch.",
          "Relying on the test alone for a role that also needs judgement and communication."
        ]
      },
      {
        type: "cards",
        heading: "What strong evidence looks like",
        items: [
          { title: "Consistent catching", body: "Finding errors across different types, not only one." },
          { title: "Few false alarms", body: "Flagging things that are not errors can matter as much as missing real ones, depending on the role." },
          { title: "Calm accuracy", body: "Steady performance under the conditions you set." }
        ]
      },
      {
        type: "callout",
        heading: "How Zorfly helps",
        body: "Zorfly combines a question bank, a test builder, automated scoring and proctoring, so a detail-focused test can be built, delivered and scored in one platform."
      },
      {
        type: "text",
        heading: "Separating noticing from knowing",
        paragraphs: [
          "Two different abilities hide inside attention to detail. Knowing is understanding the rule: a date should be in a consistent format, a name should be spelled the same way throughout. Noticing is spotting the breach when you are tired and the document is long. Candidates can be strong at one and weak at the other.",
          "A good assessment lets you see both. Multiple-choice questions tend to reveal knowledge, while practical exercises on realistic material show noticing. If the role involves reviewing long documents, give more weight to the practical side."
        ]
      },
      {
        type: "table",
        heading: "Error types by role family",
        intro: "Illustrative suggestions only; adapt them to your own work.",
        columns: ["Role family", "Errors worth including"],
        rows: [
          ["Finance and accounts support", "Transposed digits, mismatched totals, wrong dates"],
          ["Content and communications", "Spelling, grammar, inconsistent terminology"],
          ["Operations and logistics", "Wrong reference codes, mismatched labels in images"],
          ["Compliance and records", "Inconsistent names or dates across documents"]
        ]
      }
    ],
    faqs: [
      { q: "Should candidates be told how many errors to find?", a: "Decide deliberately. Telling them can reduce guessing, while leaving it open resembles real work more closely. Either is fine if applied to everyone." },
      { q: "Can detail be trained?", a: "To some extent, which is why Zorfly also offers learning materials. A test shows where a candidate starts." },
      { q: "How hard should the test be?", a: "Match it to the real work. A test much harder than the job will filter out good candidates." }
    ],
    related: ["hiring-for-proofreading-roles", "hiring-for-data-entry-and-admin-roles", "fair-candidate-assessment", "recruitment-assessment"],
    cta: { label: "Learn about mistake finding", href: "/mistake-finding" }
  },
  {
    slug: "hiring-for-proofreading-roles",
    title: "Hiring for proofreading roles",
    h1: "Hiring proofreaders and editors: a practical assessment approach",
    seoTitle: "Hiring Proofreaders: How to Test Candidates",
    description: "Guidance on assessing proofreading and editing candidates with mistake-finding exercises: what to test, how to build a fair test and how to read results.",
    eyebrow: "Hiring guidance",
    lead: "A proofreader's value is the errors they catch. The most direct way to assess a candidate is to give them errors to catch.",
    audience: "Editorial managers and recruiters",
    intent: "Learn how to assess proofreading candidates",
    source: "general-guidance",
    layout: "usecase",
    blocks: [
      {
        type: "text",
        heading: "Why portfolios and CVs fall short",
        paragraphs: [
          "A polished portfolio shows finished work, but not how much of it was corrected by someone else. A CV lists tools and qualifications, but cannot reveal whether the person reliably notices a doubled word at the end of a long paragraph. A proofreading test removes the guesswork.",
          "Because Zorfly is built around mistake finding, it suits this kind of role well. You can create exercises in which candidates identify spelling, grammar and formatting faults, then compare everyone on the same material."
        ]
      },
      {
        type: "cards",
        heading: "What to include in a proofreading test",
        items: [
          { title: "Spelling", body: "Including real-word errors that a spellchecker would miss, such as the wrong word spelled correctly." },
          { title: "Grammar and punctuation", body: "Agreement, tense consistency and punctuation slips." },
          { title: "Formatting", body: "Inconsistent headings, spacing, capitalisation or list styles." },
          { title: "Consistency", body: "Names, figures and terminology that change within a document." },
          { title: "House style", body: "Where your organisation has a style guide, include a few items that depend on it." }
        ]
      },
      {
        type: "steps",
        heading: "Designing the exercise",
        steps: [
          { title: "Select source material", body: "Use text close to what the candidate will handle, such as a product page, a report extract or a newsletter." },
          { title: "Plant errors", body: "Introduce a known set of mistakes across the categories above." },
          { title: "Record the answer key", body: "Make sure every planted error is documented so scoring is objective." },
          { title: "Build it in the test builder", body: "Combine practical exercises with a few multiple-choice rule questions." },
          { title: "Pilot with current staff", body: "Check the test is neither trivial nor impossible." }
        ]
      },
      {
        type: "checklist",
        heading: "Reading proofreading results",
        items: [
          "Look at which categories a candidate misses, not just the total.",
          "Consider whether they would also have introduced new errors.",
          "Discuss specific misses in the interview to hear their reasoning.",
          "Weigh the result against experience with your type of content.",
          "Remember that language, dialect and style conventions can differ, so state which you expect."
        ]
      },
      {
        type: "callout",
        heading: "Be explicit about conventions",
        body: "British and American spelling, house style and tone all affect what counts as an error. Tell candidates which conventions apply so the test is fair."
      },
      {
        type: "text",
        heading: "Real-word errors and why they matter",
        paragraphs: [
          "The errors that separate strong proofreaders from average ones are usually the ones a spellchecker cannot catch: a correctly spelled word in the wrong place, a missing negative, or a figure that disagrees with the table beside it. Include several of these, because they test reading rather than pattern matching.",
          "Also consider including a few false-friend passages that are correct but look odd, such as unusual but valid wording. A candidate who changes correct text is introducing errors, which in a real editorial workflow can be as damaging as missing one."
        ]
      },
      {
        type: "checklist",
        heading: "Questions for the follow-up interview",
        items: [
          "Which kind of error do you find hardest to spot, and how do you compensate?",
          "How do you check your own writing before sending it?",
          "Tell me about a mistake that reached publication and what you changed afterwards.",
          "How do you decide when something is a style preference rather than an error?"
        ]
      }
    ],
    faqs: [
      { q: "Should I use my own published content as test material?", a: "You can base exercises on content similar to what the role handles, but copy it into a fresh exercise and plant your own errors so you control the answer key." },
      { q: "Should the test be timed?", a: "Only if speed matters in the role. Time pressure changes what you are measuring, so decide deliberately." },
      { q: "Can I test editing as well as proofreading?", a: "Zorfly is focused on mistake finding. Judgement-heavy editing skills are best explored in interviews or tasks outside the platform." }
    ],
    related: ["hiring-for-attention-to-detail", "recruitment-assessment", "candidate-results", "combining-assessment-with-interviews"],
    cta: { label: "Explore the question bank", href: "/question-bank-test-builder" }
  },
  {
    slug: "hiring-for-data-entry-and-admin-roles",
    title: "Hiring for data entry and admin",
    h1: "Hiring for data entry and administrative roles: testing accuracy under routine",
    seoTitle: "Hiring for Data Entry and Admin Roles: Guidance",
    description: "Advice on assessing data entry and administrative candidates for accuracy: what errors to test, how to design realistic exercises and how to interpret results.",
    eyebrow: "Hiring guidance",
    lead: "Data entry and admin work is repetitive, and small slips compound. Accuracy under routine is the skill to look for.",
    audience: "Operations and administration managers",
    intent: "Learn how to assess accuracy for data entry and admin hires",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "What makes these roles different",
        paragraphs: [
          "Administrative roles reward steady, careful work. The person who reviews a form, checks a record or copies a reference number needs to notice when something is off. They also need to keep noticing hour after hour. That combination of vigilance and consistency is hard to assess in a conversation.",
          "A mistake-finding assessment lets you present realistic material, such as a form with a mismatched date or a record with an inconsistent name, and see whether candidates spot the problem."
        ]
      },
      {
        type: "checklist",
        heading: "Errors worth testing for",
        items: [
          "Transposed or mistyped numbers and reference codes.",
          "Dates and names that do not match across documents.",
          "Missing or duplicated entries.",
          "Formatting inconsistencies in records and templates.",
          "Spelling and grammar slips in routine correspondence.",
          "Details in images, such as a label that does not match a form."
        ]
      },
      {
        type: "steps",
        heading: "Building a realistic exercise",
        steps: [
          { title: "Gather representative material", body: "Use anonymised or invented documents that look like real working paperwork." },
          { title: "Introduce deliberate faults", body: "Place errors of different kinds throughout and keep a record of each." },
          { title: "Match the length to the work", body: "Include enough material to reveal sustained attention, without making the test exhausting." },
          { title: "Assemble the test", body: "Use the question bank and test builder, mixing practical items with a few multiple-choice checks." }
        ]
      },
      {
        type: "cards",
        heading: "What else to look for",
        intro: "A test measures accuracy. These other qualities need other evidence.",
        items: [
          { title: "Reliability", body: "Ask for references or discuss past routines in the interview." },
          { title: "Communication", body: "Admin roles involve people. Explore this in conversation." },
          { title: "Willingness to flag doubt", body: "Ask how they handle something that looks wrong but is not their decision." }
        ]
      },
      {
        type: "callout",
        heading: "Use invented data",
        body: "Do not put real personal or company data into test material. Build exercises from invented or properly anonymised content."
      },
      {
        type: "text",
        heading: "Sustained attention versus a quick scan",
        paragraphs: [
          "Routine work does not fail because people cannot find an error in a minute of focused effort. It fails because the thousandth record looks just like the previous nine hundred and ninety-nine. A short test captures careful reading but may miss that sustained quality, so think about whether your exercise includes enough repeated material to give a hint of it.",
          "That has to be balanced against fairness. A test so long that it becomes an endurance trial will lose good candidates. A moderate length with errors spread through the material, including some late in the exercise, is a reasonable compromise that your team can tune after the first round."
        ]
      },
      {
        type: "table",
        heading: "Turning a task into a test item",
        columns: ["Real task", "Possible test item"],
        rows: [
          ["Checking a form against a source record", "Two documents where one detail differs"],
          ["Entering reference numbers", "A list with a transposed code to find"],
          ["Sending routine letters", "A letter with a wrong name or date"],
          ["Labelling items or files", "An image where the label does not match its paperwork"]
        ]
      }
    ],
    faqs: [
      { q: "Can I use real forms as test material?", a: "Avoid it. Build lookalike exercises from invented data so no personal or company information is exposed to candidates." },
      { q: "Is typing speed tested?", a: "Zorfly focuses on mistake finding, not typing speed. If speed matters, assess it separately." },
      { q: "How many errors should the test include?", a: "That is your call. Choose a number that reflects the real work and avoid any fixed rule of thumb." }
    ],
    related: ["hiring-for-attention-to-detail", "screening-at-volume", "fair-candidate-assessment", "recruitment-assessment"],
    cta: { label: "Talk to us about your roles", href: "/company/contact" }
  },
  {
    slug: "screening-at-volume",
    title: "Screening at volume",
    h1: "Screening at volume: keeping assessment manageable when applicants are many",
    seoTitle: "Screening Candidates at Volume: Practical Guidance",
    description: "Practical guidance for screening many applicants with a skills test: use public links wisely, let ranked results do the sorting and protect fairness at scale.",
    eyebrow: "Hiring guidance",
    lead: "Open roles can attract far more applicants than any team can read. A test can do the first pass, if you design the process carefully.",
    audience: "Recruiters handling large applicant pools",
    intent: "Learn how to run a high-volume screening process",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "The volume trap",
        paragraphs: [
          "When applications flood in, teams tend to fall back on shortcuts: keyword filters, arbitrary cut-offs, or whoever applied first. These are fast, but they are poor predictors of ability and can quietly exclude capable people.",
          "A skills test gives you a fairer sorting mechanism. Every applicant faces the same exercise, scoring is automatic, and ranked results show who performed strongest. You review people on demonstrated skill rather than on how well their CV was formatted."
        ]
      },
      {
        type: "steps",
        heading: "A volume-friendly process",
        steps: [
          { title: "Make the test the first gate", body: "Share a public application link so applicants can take the test directly." },
          { title: "Keep the test proportionate", body: "A long test discourages good candidates. Design it to be as short as it can be while still telling people apart." },
          { title: "Set the interview capacity first", body: "Decide how many candidates you can realistically interview, then use the ranking to fill those places." },
          { title: "Review boundary cases by hand", body: "Look more closely at results near your cut-off rather than treating the line as exact." },
          { title: "Close the drive on time", body: "Tell applicants when applications end and stop accepting new attempts then." }
        ]
      },
      {
        type: "checklist",
        heading: "Protecting quality at scale",
        items: [
          "Keep proctoring and anti-cheating controls active, since public links invite wider sharing.",
          "Give every applicant the same instructions and conditions.",
          "Plan how many people will review results and how they will stay consistent.",
          "Tell applicants honestly that many people are applying and when they should expect to hear.",
          "Reply to everyone, even if the message is automated or templated."
        ]
      },
      {
        type: "cards",
        heading: "Two-stage approach",
        intro: "For large pools, some teams combine routes.",
        items: [
          { title: "Stage one: open link", body: "Anyone can take a short screening test through a public application link." },
          { title: "Stage two: invite-only", body: "Top-ranked candidates are invited to a second, deeper assessment." }
        ]
      },
      {
        type: "callout",
        heading: "Volume is not an excuse for unfairness",
        body: "Speed should never override fairness. A ranking should support human review, not replace it."
      },
      {
        type: "text",
        heading: "Staffing the review",
        paragraphs: [
          "Automated scoring takes the marking off your plate, but a large drive still needs people to look at results with some care. Decide who reviews and for how long before the drive opens. If several people share the work, give them a short written standard so a result near the boundary receives the same treatment whoever reads it.",
          "Plan your reading around the ranking rather than against it. Start with the top group to confirm the test did its job, then look at the band around your cut-off, where judgement matters most. You rarely need to read the bottom of the list in detail."
        ]
      },
      {
        type: "table",
        heading: "Where to spend review time",
        columns: ["Part of the ranking", "Suggested attention"],
        rows: [
          ["Clear top group", "Confirm no integrity concerns, then shortlist"],
          ["Band around the cut-off", "Read individual results carefully and compare profiles"],
          ["Clear lower group", "Check a sample to confirm the test behaved sensibly, then decline respectfully"]
        ]
      }
    ],
    faqs: [
      { q: "How do I keep candidate communication manageable at volume?", a: "Prepare templates for acknowledgement, progression and decline before the drive opens, and send them promptly so nobody is left waiting." },
      { q: "Will a public link create duplicate attempts?", a: "Retake and attempt rules are set by your company. Decide your policy before sharing the link." },
      { q: "Do I need to read every result?", a: "No, but review enough to be confident in the ranking, especially around the cut-off." }
    ],
    related: ["public-application-links", "candidate-ranking", "recruitment-reporting", "fair-candidate-assessment"],
    cta: { label: "Use a public link", href: "/recruitment/public-application-links" }
  },
  {
    slug: "fair-candidate-assessment",
    title: "Fair candidate assessment",
    h1: "Fair candidate assessment: practical principles for hiring teams",
    seoTitle: "Fair Candidate Assessment: Principles for Hiring",
    description: "Principles for running fair recruitment assessments: relevant tests, consistent conditions, accessibility, transparent proctoring and careful use of results.",
    eyebrow: "Hiring guidance",
    lead: "Fairness is not an extra. A test that is unfair gives poor hiring decisions, harms candidates and may expose your company to challenge.",
    audience: "HR leads and hiring managers",
    intent: "Understand how to make assessment fair",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "What fairness means in practice",
        paragraphs: [
          "A fair assessment measures what matters for the job, gives everyone the same chance to show it, and is interpreted consistently. Each part can fail. A test can measure something irrelevant. Conditions can differ between candidates. Reviewers can apply different standards to similar results.",
          "Zorfly supports parts of this: every candidate in a drive takes the same test, scoring is automated, and proctoring and anti-cheating controls apply to everyone. The rest depends on your choices, and this page is general guidance rather than legal advice."
        ]
      },
      {
        type: "cards",
        heading: "Five principles",
        items: [
          { title: "Relevance", body: "Test only skills the job needs. If you cannot explain why an item matters, remove it." },
          { title: "Consistency", body: "Same test, same instructions, same rules for every candidate in the drive." },
          { title: "Accessibility", body: "Offer a way to request adjustments and respond consistently." },
          { title: "Transparency", body: "Tell candidates what is measured, how proctoring works and how results are used." },
          { title: "Human review", body: "Use results to inform decisions, not to make them automatically." }
        ]
      },
      {
        type: "checklist",
        heading: "Fairness review before launch",
        items: [
          "Has someone who knows the job confirmed that each item is relevant?",
          "Are the instructions understandable to non-native readers where that is appropriate?",
          "Does the test depend on cultural knowledge unrelated to the role?",
          "Is there a clear process for adjustments and technical issues?",
          "Are reviewers trained to apply the same standard?",
          "Have you agreed in advance how integrity concerns are handled?"
        ]
      },
      {
        type: "steps",
        heading: "Handling concerns during a round",
        steps: [
          { title: "Log the issue", body: "Record what happened and who was affected." },
          { title: "Decide consistently", body: "Apply the same policy to similar cases." },
          { title: "Offer remedies", body: "Where a technical fault disadvantaged someone, consider a fair alternative." },
          { title: "Review afterwards", body: "Use problems to improve the next drive." }
        ]
      },
      {
        type: "callout",
        heading: "Legal requirements",
        body: "Employment and data protection rules vary by location. Check your obligations with qualified advisers; this page does not constitute legal advice."
      },
      {
        type: "text",
        heading: "Fairness in the test content itself",
        paragraphs: [
          "Even a consistently run test can disadvantage people if its content leans on knowledge unrelated to the job. A passage packed with local idioms, or an image that assumes familiarity with one industry's conventions, may trip up capable candidates for reasons that have nothing to do with attention to detail.",
          "Ask a few people with different backgrounds to read your material before it goes live. Where they stumble on something other than the error you planted, rewrite it. This is a small amount of work that improves both fairness and the quality of the signal you collect."
        ]
      },
      {
        type: "table",
        heading: "Examples of fair and unfair choices",
        intro: "Illustrative examples of general practice.",
        columns: ["Choice", "Fairer approach"],
        rows: [
          ["Mixed spelling conventions with no guidance", "State which convention the test expects"],
          ["Instructions in complex language", "Use short, plain sentences"],
          ["Different deadlines for similar candidates", "Same window for everyone in the drive"],
          ["Reviewers deciding case by case", "Agreed standard written down in advance"]
        ]
      }
    ],
    faqs: [
      { q: "How can I check whether the test is fair?", a: "Pilot it with colleagues from varied backgrounds, review which items many people missed, and revise unclear items before using it for hiring." },
      { q: "Does automated scoring make hiring fairer?", a: "It removes marker variation, which helps consistency. Fairness also depends on the quality and relevance of the test itself." },
      { q: "Should I disclose proctoring to candidates?", a: "Yes. Transparency is part of fairness, and candidates should know before they begin." }
    ],
    related: ["proctored-recruitment-tests", "candidate-experience", "candidate-results", "invite-only-candidate-access"],
    cta: { label: "Talk to us", href: "/company/contact" }
  },
  {
    slug: "communicating-with-candidates",
    title: "Communicating with candidates",
    h1: "Communicating with candidates before, during and after an assessment",
    seoTitle: "Communicating with Candidates During Testing",
    description: "A practical guide to candidate communication around skills tests: what to say before, how to support during and how to give respectful outcomes afterwards.",
    eyebrow: "Hiring guidance",
    lead: "Good communication costs little and earns a great deal. Candidates who understand the process complete it more willingly and think better of you either way.",
    audience: "Recruiters",
    intent: "Learn what to communicate at each stage of a drive",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "steps",
        heading: "Message by stage",
        steps: [
          { title: "Invitation or advert", body: "State the role, that a skills test is part of applying, and what it measures." },
          { title: "Pre-test briefing", body: "Explain proctoring, equipment needs, the approximate time to set aside and who to contact for help." },
          { title: "Confirmation", body: "Acknowledge submission so candidates know it worked." },
          { title: "Status update", body: "If the process runs long, say so rather than going quiet." },
          { title: "Outcome", body: "Tell every candidate where they stand, with courtesy." }
        ]
      },
      {
        type: "text",
        heading: "Tone matters",
        paragraphs: [
          "Tests can feel impersonal and a little threatening. A warm, plain tone reduces anxiety and encourages candidates to perform as they actually would. Avoid jargon, avoid vague threats about cheating, and avoid implying that failing the test means failing as a person.",
          "When explaining proctoring, lead with its purpose, which is fairness for everyone, before listing the rules. When declining a candidate, be brief, kind and clear. Ambiguous outcomes leave people hoping and waiting."
        ]
      },
      {
        type: "checklist",
        heading: "What every candidate message should answer",
        items: [
          "What am I being asked to do?",
          "Why is it part of the process?",
          "What do I need to prepare?",
          "Who can I ask for help?",
          "When will I hear back?"
        ]
      },
      {
        type: "cards",
        heading: "Handling difficult situations",
        items: [
          { title: "Technical trouble", body: "Respond quickly and apply a consistent policy on whether the test can be retaken." },
          { title: "Adjustment requests", body: "Acknowledge promptly and agree arrangements before the test." },
          { title: "Feedback requests", body: "Decide your policy on sharing scores or comments and apply it to everyone." }
        ]
      },
      {
        type: "callout",
        heading: "Messages are your own",
        body: "Zorfly provides the assessment and candidate portal. The wording and timing of your communications are decided by your team, so draft templates in advance."
      },
      {
        type: "text",
        heading: "Templates worth preparing",
        paragraphs: [
          "Preparing a small set of messages in advance saves time and keeps tone consistent. You need at least four: an invitation, a pre-test briefing, a thank-you after submission, and outcome messages for those who progress and those who do not. Write them with a named sender and a way to reply.",
          "Proofread each template carefully before it goes out. A message about a mistake-finding test that contains its own typo sends a poor signal. Ask a colleague to read them aloud, since reading aloud exposes slips that silent reading hides."
        ]
      },
      {
        type: "table",
        heading: "What to put in each message",
        columns: ["Message", "Essentials"],
        rows: [
          ["Invitation", "Role, reason for the test, link, deadline, contact"],
          ["Pre-test briefing", "Proctoring notice, equipment, how long to set aside"],
          ["Thank-you", "Confirmation of receipt and when to expect news"],
          ["Outcome", "Clear decision and, if you offer it, a line of feedback"]
        ]
      }
    ],
    faqs: [
      { q: "Should I send reminders?", a: "A single, friendly reminder before a deadline is usually welcome. More than that can feel like pressure, so keep the cadence modest and consistent." },
      { q: "Should unsuccessful candidates be told?", a: "Yes. A short, respectful message is a basic courtesy and protects your reputation." },
      { q: "How much detail should feedback include?", a: "Give what you can consistently provide to everyone. Avoid promising detail you cannot sustain." }
    ],
    related: ["candidate-experience", "for-recruiters", "fair-candidate-assessment", "for-candidates"],
    cta: { label: "Contact us", href: "/company/contact" }
  },
  {
    slug: "combining-assessment-with-interviews",
    title: "Combining assessment with interviews",
    h1: "Combining skills assessment with interviews for better hiring decisions",
    seoTitle: "Combining Skills Tests with Interviews",
    description: "How to use Zorfly assessment results alongside interviews: let the test screen for accuracy while interviews explore judgement, communication and fit.",
    eyebrow: "Hiring guidance",
    lead: "A test and an interview answer different questions. Used together, they give a fuller picture than either one alone.",
    audience: "Hiring managers and interviewers",
    intent: "Learn how to integrate assessment results into interviews",
    source: "general-guidance",
    layout: "workflow",
    blocks: [
      {
        type: "text",
        heading: "Different tools, different questions",
        paragraphs: [
          "A mistake-finding test tells you whether someone notices errors under set conditions. It does not tell you how they handle feedback, work with others or make a judgement call. Interviews are better for those things, but are poor at measuring accuracy.",
          "The strongest processes use each for what it does best. The assessment filters for the core skill so that interview time is spent on people who clear that bar, and the interview then explores everything else."
        ]
      },
      {
        type: "steps",
        heading: "A combined process",
        steps: [
          { title: "Assess first", body: "Run the drive and review ranked results." },
          { title: "Shortlist", body: "Select candidates whose results meet your expectations, with room for judgement near the boundary." },
          { title: "Prepare interviewers", body: "Share relevant results with those who need them, and agree not to let a single score dominate." },
          { title: "Interview", body: "Explore areas the test cannot reach and discuss specific misses to hear how the candidate thinks." },
          { title: "Decide together", body: "Combine assessment and interview evidence using a shared scoring approach." }
        ]
      },
      {
        type: "cards",
        heading: "Good interview questions drawn from results",
        items: [
          { title: "Walk me through your approach", body: "Ask how they went about checking the material, which reveals method." },
          { title: "What did you find hardest?", body: "Candidates who can name their weak spot show self-awareness." },
          { title: "Tell me about a mistake you caught at work", body: "Link the test to real experience." },
          { title: "How do you handle things you are unsure about?", body: "Explore escalation and judgement." }
        ]
      },
      {
        type: "checklist",
        heading: "Guardrails",
        items: [
          "Do not let a strong interviewer talk you out of a clear accuracy concern for an accuracy-critical role.",
          "Do not let a high score hide serious concerns about conduct or attitude.",
          "Apply the same weighting to every candidate.",
          "Record how each source of evidence influenced the decision.",
          "Treat integrity flags as a topic for follow-up."
        ]
      },
      {
        type: "callout",
        heading: "Evidence, not verdicts",
        body: "Ranked results are an input to your decision. Weights between assessment and interview are yours to set."
      },
      {
        type: "text",
        heading: "Briefing interviewers",
        paragraphs: [
          "Interviewers need to know what the test did and did not measure. Give them a one-page summary: the skill covered, the kind of material used, and how ranked results are intended to be read. Without it, some interviewers over-trust a single number while others dismiss it entirely.",
          "Agree beforehand which areas the interview will own. If the test covers accuracy, the interview can concentrate on communication, judgement and how the candidate responds to feedback, so the two stages complement each other instead of repeating one another."
        ]
      },
      {
        type: "table",
        heading: "Evidence sources and what each is good for",
        columns: ["Source", "Strong for", "Weak for"],
        rows: [
          ["Mistake-finding assessment", "Accuracy and noticing under set conditions", "Communication and teamwork"],
          ["Structured interview", "Judgement, motivation, communication", "Measuring detail accuracy"],
          ["References", "Reliability over time", "Specific skill levels"]
        ]
      }
    ],
    faqs: [
      { q: "How do I avoid bias when results are shared with interviewers?", a: "Use the same structured questions for every candidate and agree how much weight the assessment carries before interviews begin." },
      { q: "Should interviewers see test scores?", a: "That is a policy choice. Some teams share them to guide questions; others hold them back to avoid bias. Choose one approach and apply it consistently." },
      { q: "Can the test replace the first interview?", a: "For some roles it can serve as an early filter, but a conversation still helps assess areas a test cannot." }
    ],
    related: ["candidate-ranking", "candidate-results", "for-hiring-teams", "recruitment-assessment-workflow"],
    cta: { label: "Review candidate results", href: "/recruitment/candidate-results" }
  },
  {
    slug: "recruitment-reporting",
    title: "Recruitment reporting",
    h1: "Recruitment reporting: learning from every drive",
    seoTitle: "Recruitment Reporting and Analytics | Zorfly",
    description: "Use Zorfly reporting to review recruitment drives: dashboards, analytics, data exports and scheduled report emails help you improve each hiring round.",
    eyebrow: "Reporting",
    lead: "Each drive teaches you something about your test, your sourcing and your hiring bar. Reporting helps you capture it.",
    audience: "Recruiters, HR analysts and hiring managers",
    intent: "Understand what reporting is available for recruitment",
    source: "verified",
    layout: "feature",
    blocks: [
      {
        type: "text",
        heading: "Reporting across Zorfly",
        paragraphs: [
          "Zorfly provides reporting through dashboards, analytics, scheduled report emails, data exports and certificates. These tools apply across assessment, learning and recruitment, so hiring teams can draw on the same reporting approach as the rest of the platform.",
          "Which views and exports are available to you depends on how your company is set up and on role- and permission-based access. Contact us to discuss how reporting is configured for your recruitment needs."
        ]
      },
      {
        type: "cards",
        heading: "Reporting tools worth knowing",
        items: [
          { title: "Dashboards and analytics", body: "Overview views of activity and outcomes." },
          { title: "Scheduled report emails", body: "Regular summaries sent to the people who need them, without anyone having to remember to run a report." },
          { title: "Data exports", body: "Take results into your own tools for deeper analysis or record-keeping." }
        ]
      },
      {
        type: "checklist",
        heading: "Questions reporting can help you answer",
        items: [
          "Did the test separate candidates, or did nearly everyone score alike?",
          "Which error types did candidates miss most often?",
          "Which drives and access routes produced candidates who progressed?",
          "How is our shortlist composed, and is the process fair?",
          "What should we change in the next drive?"
        ]
      },
      {
        type: "steps",
        heading: "A post-drive review",
        steps: [
          { title: "Close the drive", body: "Make sure the result set is complete." },
          { title: "Review the results", body: "Look at the overall distribution and the error patterns." },
          { title: "Evaluate the test", body: "Decide whether items were too easy, too hard or unclear." },
          { title: "Record decisions", body: "Note what you learned for the next round." },
          { title: "Share findings", body: "Brief the hiring manager and anyone who owns the test." }
        ]
      },
      {
        type: "callout",
        heading: "Handle candidate data with care",
        body: "Exports of candidate data should be stored and shared only as your company policies and applicable law allow."
      },
      {
        type: "text",
        heading: "Building a habit of reviewing rounds",
        paragraphs: [
          "Reporting is most valuable when it becomes routine. Schedule a short review meeting at the end of each drive, with the recruiter, the hiring manager and whoever owns the test. Bring the exported or dashboard results and ask three plain questions: did the test work, did the process feel fair, and what would we change?",
          "Over several rounds, patterns emerge. You may find a particular item is consistently missed because it is poorly worded, or that one sourcing channel brings in stronger candidates. Those insights come from comparing rounds, which is why keeping drives cleanly separated and clearly named pays off."
        ]
      },
      {
        type: "table",
        heading: "Which reporting tool for which question",
        intro: "Availability depends on your company's configuration.",
        columns: ["Question", "Useful tool"],
        rows: [
          ["How did this round go overall?", "Dashboards and analytics"],
          ["Who needs a regular summary?", "Scheduled report emails"],
          ["Can we analyse results elsewhere?", "Data exports"],
          ["Who may see which reports?", "Role- and permission-based access"]
        ]
      }
    ],
    faqs: [
      { q: "How often should we review recruitment data?", a: "At the end of every drive at minimum, and again when you plan a new round, so lessons feed straight into the next test." },
      { q: "Does Zorfly connect to an ATS for reporting?", a: "No. Zorfly does not integrate with ATS or job boards. Use data exports to bring results into your own systems." },
      { q: "Who can see recruitment reports?", a: "Access is role- and permission-based, so your company decides who sees what." }
    ],
    related: ["candidate-results", "candidate-ranking", "screening-at-volume", "recruitment-faqs"],
    cta: { label: "Explore reporting", href: "/reporting" }
  },
  {
    slug: "candidate-to-employee-onboarding",
    title: "From candidate to employee",
    h1: "From candidate to employee: carrying assessment insight into onboarding learning",
    seoTitle: "From Candidate to Employee: Onboarding Learning",
    description: "See how assessment insight from recruitment can inform onboarding in Zorfly, with learning materials and learning paths that target each new hire's skill gaps.",
    eyebrow: "After the hire",
    lead: "The assessment does not have to end when the offer is accepted. What you learned about a candidate can shape how you help them succeed.",
    audience: "HR, learning leads and line managers",
    intent: "Understand how recruitment connects to onboarding learning",
    source: "verified",
    layout: "usecase",
    blocks: [
      {
        type: "text",
        heading: "One platform before and after the hire",
        paragraphs: [
          "Zorfly is a platform for assessing, training and recruiting talent. That means the same system that tested someone as an applicant can support their growth as an employee. Highlighting specific capability gaps helps deliver targeted learning materials to the right employees.",
          "For a new hire, this can mean starting from what you already know rather than treating onboarding as identical for everyone. A person who handled spelling well but struggled with formatting inconsistencies might benefit most from practice in the latter."
        ]
      },
      {
        type: "cards",
        heading: "Learning tools that can support new hires",
        items: [
          { title: "Material library", body: "A set of learning resources your company organises." },
          { title: "Learning paths", body: "Structured sequences of material for a role or skill." },
          { title: "Graded learning tests", body: "Check understanding as learning progresses." },
          { title: "Practice mode", body: "A place to build skill without pressure." },
          { title: "Individual progress tracking", body: "See how each person is developing." }
        ]
      },
      {
        type: "steps",
        heading: "A thoughtful handover",
        steps: [
          { title: "Offer and acceptance", body: "Complete your normal hiring steps." },
          { title: "Review the assessment", body: "Note areas where the candidate was strong and where they have room to grow." },
          { title: "Plan onboarding learning", body: "Choose materials or a learning path that address those areas." },
          { title: "Set expectations", body: "Explain to the new hire that learning is supportive, not a second test." },
          { title: "Track progress", body: "Use progress tracking and later assessments to see improvement." }
        ]
      },
      {
        type: "checklist",
        heading: "Cautions",
        items: [
          "Tell candidates how their assessment results may be used after hiring.",
          "Do not use pre-hire results to unfairly label new employees.",
          "Treat results as a starting point, not a permanent judgement.",
          "Limit access to the people involved in onboarding.",
          "Follow your company's data policies and applicable law."
        ]
      },
      {
        type: "callout",
        heading: "Configuration",
        body: "How candidate records connect to employee records is determined by your company's setup. Contact us to discuss your onboarding approach."
      },
      {
        type: "text",
        heading: "Making the first weeks supportive",
        paragraphs: [
          "New hires are already absorbing a lot: people, tools, expectations. Layering a large body of learning on top can feel like a second probation. A better approach is to choose a small number of focused materials aimed at the one or two areas the assessment suggested, and to explain why you selected them.",
          "Frame it as investment. A new colleague who hears that you looked closely at their strengths and chose resources to build on them will usually engage far more than one who is simply handed a standard pack. Let the line manager, not a system message, deliver that conversation."
        ]
      },
      {
        type: "table",
        heading: "From an assessment observation to a support idea",
        intro: "Illustrative examples of general practice.",
        columns: ["Observation", "Possible onboarding support"],
        rows: [
          ["Strong on spelling, weaker on formatting", "Practice mode focused on formatting consistency"],
          ["Missed errors in long documents", "Graded learning test on reviewing longer material"],
          ["Strong across the board", "Light-touch onboarding and later reassessment"]
        ]
      }
    ],
    faqs: [
      { q: "Should new hires be told their recruitment results are being used?", a: "Yes. Tell candidates up front how results may be used after hiring, and keep the purpose supportive." },
      { q: "Do candidates automatically become employees in Zorfly?", a: "How candidates are moved into employee workspaces depends on your configuration. Contact us to discuss the process for your company." },
      { q: "Can I reassess new hires later?", a: "Yes. Zorfly supports scheduled assessments and retakes, so you can measure progress over time." }
    ],
    related: ["for-hiring-teams", "candidate-results", "recruitment-reporting", "recruitment-faqs"],
    cta: { label: "Explore learning paths", href: "/learning/learning-paths" }
  },
  {
    slug: "recruitment-faqs",
    title: "Recruitment FAQs",
    h1: "Recruitment FAQs: answers to common questions about Zorfly hiring tools",
    seoTitle: "Recruitment FAQs: Drives, Portal and Results",
    description: "Answers to common questions about Zorfly recruitment: drives, the candidate portal, public and invite-only access, proctoring, ranked results and limits.",
    eyebrow: "FAQs",
    lead: "Short answers to the questions hiring teams ask most often, with pointers to the pages that go deeper.",
    audience: "Anyone evaluating or using Zorfly recruitment",
    intent: "Find quick answers about recruitment features",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "table",
        heading: "Quick reference",
        columns: ["Topic", "In brief"],
        rows: [
          ["Recruitment drive", "A container for one hiring round: test, candidates, access route and results."],
          ["Candidate portal", "The applicant-facing route to the test."],
          ["Public application link", "Lets anyone with the link apply and take the proctored test."],
          ["Invite-only access", "Limits the test to invited candidates."],
          ["Proctoring", "Webcam proctoring and anti-cheating controls can apply to recruitment tests."],
          ["Ranked results", "Candidates ordered by assessment performance."]
        ]
      },
      {
        type: "cards",
        heading: "What Zorfly recruitment does not do",
        items: [
          { title: "Job advertising", body: "There is no job-board integration. You advertise roles through your own channels." },
          { title: "Applicant tracking", body: "Zorfly does not integrate with ATS products and is not one itself." },
          { title: "Making the hiring decision", body: "Results inform your decision. People make it." }
        ]
      },
      {
        type: "text",
        heading: "Choosing your starting point",
        paragraphs: [
          "If you are new to recruitment assessment, begin with the overview and the page on recruitment drives. They explain the building blocks. Then read the setting-up guide, which walks through the choices to make before candidates arrive.",
          "If you already run assessments for employees, you have a head start. The same question bank, test builder, scoring and proctoring underlie recruitment. The main new decisions are access route and candidate communication."
        ]
      },
      {
        type: "checklist",
        heading: "Where to read next",
        items: [
          "Recruitment drives, for how a hiring round is organised.",
          "Public application links and invite-only access, for who can reach the test.",
          "Proctored recruitment tests, for integrity.",
          "Candidate ranking and candidate results, for decisions.",
          "Fair candidate assessment, for responsible use."
        ]
      },
      {
        type: "table",
        heading: "Who typically asks what",
        columns: ["Role", "Typical question", "Best page"],
        rows: [
          ["Hiring manager", "Will this test the skill my team needs?", "Recruitment assessment"],
          ["Recruiter", "How do I let people reach the test?", "Public application links and invite-only access"],
          ["HR lead", "Is the process fair and transparent?", "Fair candidate assessment"],
          ["Candidate", "What should I expect on the day?", "For candidates"]
        ]
      },
      {
        type: "text",
        heading: "A note on what answers depend on",
        paragraphs: [
          "Several answers on this page end with a pointer to your own configuration, and that is deliberate. Details such as test length, retake rules, which proctoring controls apply and who can see which results are decisions made by your company or operator, not fixed values set by the platform.",
          "If an answer you need is not here, the contact page is the quickest route. Describe the role you are hiring for, the number of candidates you expect and how you plan to reach them, and the team can discuss how recruitment would work for your situation."
        ]
      }
    ],
    faqs: [
      { q: "Can candidates take the test on any device?", a: "Practical requirements depend on how your company configures the drive. Tell candidates what they need, such as a working webcam where proctoring applies, in your instructions." },
      { q: "What is Zorfly?", a: "Zorfly is a multi-tenant SaaS platform for assessing, training and recruiting talent, designed as Mistake Finding Assessment Test software." },
      { q: "Can we try recruitment before committing?", a: "Contact us to discuss how recruitment would work for your company." },
      { q: "Is our candidate data isolated from other companies?", a: "Zorfly provides complete database-level data isolation for every company." },
      { q: "Where do team members log in?", a: "At https://app.zorfly.com/log-in." }
    ],
    related: ["overview", "recruitment-drives", "candidate-portal", "recruitment-assessment"],
    cta: { label: "Contact us", href: "/company/contact" }
  }
];
