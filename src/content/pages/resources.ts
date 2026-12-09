import type { PageContent } from "../types";

export const pages: PageContent[] = [
  {
    slug: "overview",
    title: "Resources overview",
    h1: "Resources for running mistake finding assessments well",
    seoTitle: "Assessment Resources, Guides and Glossaries | Zorfly",
    description:
      "Practical guides, tutorials, glossaries and checklists for planning, running and acting on mistake finding assessments, training and recruitment drives.",
    eyebrow: "Resources",
    lead:
      "This hub collects practical guidance for people who design, run and act on mistake finding assessments. Start with a guide, follow a tutorial, or keep a glossary open while you work.",
    audience: "Assessment owners, learning managers, recruiters and workspace administrators",
    intent: "Find practical help for planning and running assessments, learning and recruitment",
    source: "general-guidance",
    layout: "reference",
    blocks: [
      {
        type: "text",
        heading: "What you will find here",
        paragraphs: [
          "Running a good assessment is mostly about decisions made before anyone sits a test: what you are measuring, who needs to take it, how the results will be used and how people will be told. The resources in this section are organised around those decisions rather than around screens or buttons.",
          "Pages are written as general guidance. Where they mention what Zorfly does, they stay with the verified picture: a multi-tenant platform built as mistake finding assessment software, with a question bank, test builder, assignments, automated scoring, webcam proctoring, learning paths, recruitment drives and reporting. Everything else is practical advice you can adapt to your own organisation.",
          "You do not need to read everything in order. Each page stands on its own and links to neighbouring topics, so you can jump straight to the task in front of you."
        ]
      },
      {
        type: "cards",
        heading: "Guides for the main jobs",
        intro: "Pick the job you are doing today.",
        items: [
          { title: "Understand the approach", body: "A grounding in what mistake finding assessments measure and where they fit best." },
          { title: "Run your first assessment", body: "A sequence for going from an empty workspace to a first completed assessment." },
          { title: "Build and write questions", body: "How to grow a question bank and write items that test attention to detail fairly." },
          { title: "Proctor with care", body: "Setting expectations and handling webcam proctored sessions responsibly." },
          { title: "Design learning", body: "Turning assessment findings into learning paths that employees will actually finish." },
          { title: "Recruit with assessments", body: "Planning a recruitment drive and preparing candidates for it." }
        ]
      },
      {
        type: "cards",
        heading: "Tutorials, glossaries and checklists",
        items: [
          { title: "Tutorials", body: "three walkthroughs from start to finish: org chart to assignment, assessment to learning, and results to report." },
          { title: "Glossaries", body: "Plain-language definitions for assessment, learning and platform terms, so teams share a vocabulary." },
          { title: "Checklists library", body: "Short checklists you can copy into your own planning documents before launch day." },
          { title: "Resource FAQs", body: "Quick answers about how to use this section and the advice inside it." }
        ]
      },
      {
        type: "checklist",
        heading: "A sensible reading order for newcomers",
        items: [
          "Read the guide to mistake finding assessments to agree on what you are measuring.",
          "Follow the first assessment guide with a small pilot group.",
          "Skim the assessment terminology glossary so reports make sense.",
          "Use the checklists library before each launch.",
          "Return to the results and capability gap guides once real data exists."
        ]
      },
      {"type":"table","heading":"Which resource for which role","intro":"Most people need only a few pages. Use this as a shortcut.","columns":["Role","Good starting points"],"rows":[["Workspace administrator","Org chart to assignment tutorial, platform glossary and the checklists library"],["Learning manager","Learning path design, closing capability gaps and the learning glossary"],["Recruiter","Recruitment drive guide, candidate preparation and the proctoring guide"],["Quality owner or team lead","Guide to the format, question writing and reading results"]]},
      {"type":"callout","heading":"How to use the advice","body":"Treat every page as a starting point. Adapt wording, timings and thresholds to your own policies, and keep a short note of the changes you make so colleagues can follow the same approach."}
    ],
    faqs: [
      { q: "Is this documentation for the product?", a: "No. It is general practice guidance for assessment, learning and recruitment work. Product capabilities are described at the level of what Zorfly is known to offer." },
      { q: "Where should a complete beginner start?", a: "Begin with the guide to mistake finding assessments, then the first assessment guide." },
      {"q":"Do I need to read the glossaries first?","a":"Not necessarily. Open them when a term in a report or guide is unfamiliar, then return to what you were doing."},
      {"q":"Are the checklists suitable for printing?","a":"Yes. They are short and plain, so they can be pasted into a planning document or printed for launch day."}
    ],
    related: ["guide-to-mistake-finding-assessments", "run-your-first-assessment", "checklists-library", "resource-faqs"],
    cta: { label: "Explore the resources", href: "/resources/guide-to-mistake-finding-assessments" }
  },
  {
    slug: "guide-to-mistake-finding-assessments",
    title: "Guide to mistake finding assessments",
    h1: "A practical guide to mistake finding assessments",
    seoTitle: "Guide to Mistake Finding Assessments",
    description:
      "Learn what a mistake finding assessment measures, which workplace errors it covers, where it fits and how to use the results sensibly and fairly.",
    eyebrow: "Guide",
    lead:
      "A mistake finding assessment asks people to spot errors in realistic material. This guide explains what that reveals, where it helps and where it does not.",
    audience: "Team leads, quality owners and HR professionals new to the format",
    intent: "Understand what mistake finding assessments are and when to use them",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "What the format measures",
        paragraphs: [
          "In a mistake finding assessment, the candidate or employee is shown material that contains deliberate errors and is asked to find them. The material can be a short text, a formatted document, an image or a video. What is being measured is attention to detail, proofreading habits and the ability to notice what is wrong without being told where to look.",
          "Zorfly is built specifically as mistake finding assessment software. The errors it is designed to test are the everyday ones: grammatical mistakes, spelling mistakes, formatting inconsistencies and other attention-to-detail slips. Formats range from multiple-choice questions to practical exercises such as identifying faults in images, documents or videos.",
          "It is a narrow instrument by design. It tells you how carefully someone reads and checks; it does not tell you about leadership, creativity or technical depth. Treat it as one signal among several."
        ]
      },
      {
        type: "cards",
        heading: "Where it fits well",
        items: [
          { title: "Roles where small errors are costly", body: "Anyone who produces or reviews documents, customer messages, data entries or published material benefits from a check on care and accuracy." },
          { title: "Onboarding baselines", body: "A first assessment shows where new joiners already are, which helps decide what learning to assign." },
          { title: "Ongoing quality programmes", body: "Repeating an assessment over time shows whether practice and learning are changing behaviour." },
          { title: "Screening for care", body: "In recruitment, it can be one stage that tests attention to detail alongside interviews and other evidence." }
        ]
      },
      {
        type: "steps",
        heading: "Using the format responsibly",
        steps: [
          { title: "Name the skill", body: "Write one sentence describing the type of mistake that matters in the role, such as customer-facing spelling or report formatting." },
          { title: "Match the material to the work", body: "Use samples that resemble what people really handle. An abstract puzzle measures puzzle solving, not workplace care." },
          { title: "Decide how results will be used", body: "Settle in advance whether scores inform learning, certification or hiring decisions, and tell participants." },
          { title: "Review, do not just rank", body: "Look at which errors people missed. Patterns tell you more than a single total." }
        ]
      },
      {
        type: "callout",
        heading: "Limits to keep in mind",
        body: "A single result reflects one sitting. Fatigue, unfamiliar material or technical trouble can all affect it. Use retakes, reviews and context before drawing conclusions about a person."
      },
      {"type":"table","heading":"Common error types and what they suggest","intro":"Interpret these as hypotheses to check, not conclusions about a person.","columns":["Error type","What a miss may indicate"],"rows":[["Spelling","Quick reading without a second pass, or unfamiliarity with house spellings"],["Grammar","Reading for meaning rather than for structure"],["Formatting","Little habit of checking layout, spacing and consistency"],["Faults in images or video","Scanning too quickly or without a method for covering the whole frame"]]},
      {"type":"text","heading":"Reading versus checking","paragraphs":["Most people read to understand. Proofreading is a different habit: reading slowly enough to see what is actually on the page rather than what you expect. A mistake finding assessment makes that difference visible, which is why even strong writers can miss errors in material they did not produce themselves.","This is also why the format suits training. The habit of checking can be practised, and an assessment gives people a concrete reason to practise it."]}
    ],
    faqs: [
      { q: "Is a mistake finding test the same as a proofreading test?", a: "Proofreading is a large part of it, but the format also covers formatting and attention-to-detail faults in images and video, not only text." },
      { q: "Can it replace an interview?", a: "No. It measures one skill. It works best alongside other evidence." },
      { q: "Who should take one?", a: "Anyone whose role depends on catching errors, as chosen by your organisation." },
      {"q":"Does the format only cover text?","a":"No. Formats include practical exercises such as identifying faults in images, documents or videos as well as multiple-choice questions."},
      {"q":"How often should we repeat an assessment?","a":"Often enough to see change but not so often that it becomes a burden. Align the rhythm with your learning cycle."}
    ],
    related: ["run-your-first-assessment", "write-mistake-finding-questions", "assessment-glossary", "read-assessment-results"],
    cta: { label: "Explore the resources", href: "/resources" }
  },
  {
    slug: "run-your-first-assessment",
    title: "Run your first assessment",
    h1: "How to run your first assessment from start to finish",
    seoTitle: "How to Run Your First Mistake Finding Assessment",
    description:
      "A step-by-step plan for your first assessment: set the goal, choose participants, build the test, assign it, communicate clearly and review what you learn.",
    eyebrow: "Getting started",
    lead:
      "A first assessment works best when it is small, clearly explained and treated as a learning exercise for you as well as for participants.",
    audience: "New workspace administrators and assessment owners",
    intent: "Plan and complete a first assessment without surprises",
    source: "general-guidance",
    layout: "workflow",
    blocks: [
      {
        type: "steps",
        heading: "Seven steps to a first assessment",
        steps: [
          { title: "Define the purpose", body: "Decide whether this is a baseline, a pre-training check, a certification step or a pilot. The purpose shapes everything that follows." },
          { title: "Pick a small group", body: "Choose a team that is friendly to the idea. A pilot group lets you learn how the process feels before wider rollout." },
          { title: "Assemble questions", body: "Draw items from the question bank that match the errors your team handles. Keep the first test short enough to complete without fatigue." },
          { title: "Build the test", body: "Use the test builder to arrange the questions and settle how it will be scored and whether retakes are allowed." },
          { title: "Assign and schedule", body: "Assign the test to the group and set the timing. Automated reminders help people remember." },
          { title: "Brief participants", body: "Explain the purpose, what proctoring involves if you use it, and how results will be used." },
          { title: "Review and reflect", body: "Read the results, ask participants for feedback and note what you would change." }
        ]
      },
      {
        type: "text",
        heading: "Why start small",
        paragraphs: [
          "The temptation with a new tool is to assess everyone at once. Resist it. A small pilot exposes problems cheaply: a confusing instruction, a question with two defensible answers, a participant who is unsure whether the camera will be used. Fixing these with ten people is far easier than with a whole department.",
          "A pilot also gives you your first honest feel for how the scoring and results behave. You will see how the automated scoring treats your questions and whether the output is the kind of evidence you need for your purpose."
        ]
      },
      {
        type: "checklist",
        heading: "Before you press assign",
        items: [
          "The purpose is written down in one sentence.",
          "Every question has been read by someone other than its author.",
          "Participants know the date, duration expectations and rules.",
          "Retake policy is decided and communicated.",
          "Someone is named as the contact for technical problems.",
          "You know who will see the results and why."
        ]
      },
      {
        type: "callout",
        heading: "Pick measures of success first",
        body: "Decide what a good pilot looks like before you run it: clear instructions, no disputed questions, participants who understood why they were assessed. Those are better first measures than any score."
      },
      {"type":"text","heading":"What to do when the pilot ends","paragraphs":["Hold a short debrief while the experience is fresh. Ask participants whether instructions were clear, whether any question felt unfair and whether the timing worked. Compare their comments with what the results show; disagreement between the two is often where the most useful lessons sit.","Then make a short list of changes, ordered by how much they affect fairness. Fix disputed questions first, unclear instructions second and cosmetic matters last. Only widen the rollout once the list is closed."]},
      {"type":"table","heading":"Common first-time mistakes","columns":["Mistake","Better approach"],"rows":[["Assessing everyone at once","Run a small pilot and learn from it"],["Skipping the briefing","Explain purpose, rules and next steps in writing"],["Choosing questions by convenience","Choose items that resemble real work"],["Reading only totals","Look at the missed items behind them"]]}
    ],
    faqs: [
      { q: "How many people should be in a pilot?", a: "Enough to surface problems but few enough to support individually. Your organisation decides the exact size." },
      { q: "Should the first assessment be proctored?", a: "Only if proctoring suits the purpose. A low-stakes baseline may not need it. See the proctored assessment guide." },
      {"q":"How long should the first assessment take?","a":"Short enough to finish without fatigue. Your organisation chooses the exact length after trying it with the pilot group."},
      {"q":"What if a question turns out to be flawed?","a":"Note it, review the affected results with that in mind and correct or retire the item before the next round."}
    ],
    related: ["build-a-question-bank", "prepare-employees-for-assessments", "run-a-proctored-assessment", "checklists-library"],
    cta: { label: "Sign in to the app", href: "https://app.zorfly.com/log-in" }
  },
  {
    slug: "build-a-question-bank",
    title: "Build a question bank",
    h1: "How to build a question bank that stays useful",
    seoTitle: "How to Build a Question Bank for Assessments",
    description:
      "Plan, organise and maintain a question bank: choose topics, mix formats, review items, retire weak ones and keep the bank aligned with real work.",
    eyebrow: "Guide",
    lead:
      "A question bank is a long-term asset. A little structure at the start saves a lot of cleaning up later.",
    audience: "Assessment authors and subject experts",
    intent: "Learn how to structure and maintain a reusable question bank",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "Start from the work, not the tool",
        paragraphs: [
          "Before writing a single item, list the kinds of mistakes that matter in your organisation. For a communications team it might be spelling and grammar in customer messages. For an operations team it might be formatting errors in forms or faults visible in photographs and video. That list becomes the skeleton of the bank.",
          "Zorfly assessments draw from a shared question bank, and formats range from multiple-choice to practical exercises such as identifying faults in images, documents or videos. Use that range deliberately: simple recognition questions are fast to answer, while practical exercises test whether someone can find an error in realistic material."
        ]
      },
      {
        type: "cards",
        heading: "Organising principles",
        items: [
          { title: "By error type", body: "Group items by what they test: spelling, grammar, formatting or general attention to detail." },
          { title: "By format", body: "Keep track of how many items are choice-based and how many are practical so each test has a sensible mix." },
          { title: "By role relevance", body: "Mark which roles an item suits so tests are built from relevant material." },
          { title: "By status", body: "Distinguish draft, reviewed and retired items so only reviewed ones reach participants." }
        ]
      },
      {
        type: "steps",
        heading: "A maintenance routine",
        steps: [
          { title: "Peer review each new item", body: "A second person should answer it cold and confirm there is exactly one defensible answer." },
          { title: "Pilot before relying on it", body: "Use new items in low-stakes settings first and watch for questions most people get wrong for odd reasons." },
          { title: "Look for stale content", body: "Style rules, products and brand names change. Check items against current standards on a regular schedule." },
          { title: "Retire, do not delete blindly", body: "Mark weak items as retired and note why, so the same mistakes are not repeated." }
        ]
      },
      {
        type: "checklist",
        heading: "Quality signs for a healthy bank",
        items: [
          "Every item has a single, documented correct answer.",
          "Difficulty is spread across easy, moderate and hard.",
          "No item depends on trivia unrelated to the job.",
          "Sample material looks like real work content.",
          "Someone owns the bank and reviews it on a set schedule."
        ]
      },
      {"type":"table","heading":"Planning coverage across the bank","intro":"Review these dimensions whenever you plan a new test.","columns":["Dimension","Questions to ask"],"rows":[["Error types","Do we cover spelling, grammar, formatting and general attention to detail?"],["Formats","Is there a healthy mix of choice-based and practical items?"],["Difficulty","Can we build both an entry-level and an advanced test?"],["Roles","Does every audience have material that resembles its own work?"]]},
      {"type":"text","heading":"Governance matters more than volume","paragraphs":["A bank grows quickly once several people contribute, and quality can drift just as quickly. Agree who may add items, who approves them and how disagreements are settled. A short written style note, covering spelling conventions, formatting rules and tone, prevents many disputes before they begin.","Keep a simple change record for items that are edited or retired. When someone asks why a question disappeared, you will be able to answer, and the same flawed item will not creep back in under a new name."]}
    ],
    faqs: [
      { q: "How big should a bank be?", a: "Big enough to build varied tests without repeating the same items. There is no universal number; grow it as needs appear." },
      { q: "Who should write questions?", a: "People who know the real errors, reviewed by someone who did not write them." },
      {"q":"Should every item be used in every test?","a":"No. Draw different combinations for different purposes so the bank stays varied and results remain comparable within each purpose."},
      {"q":"When should an item be retired?","a":"When it is outdated, ambiguous or consistently answered in a way that suggests the item, not the people, is the problem."}
    ],
    related: ["write-mistake-finding-questions", "run-your-first-assessment", "assessment-glossary", "checklists-library"],
    cta: { label: "Explore the resources", href: "/resources/write-mistake-finding-questions" }
  },
  {
    slug: "write-mistake-finding-questions",
    title: "Write mistake finding questions",
    h1: "How to write good mistake finding questions",
    seoTitle: "How to Write Good Mistake Finding Questions",
    description:
      "Craft fair, unambiguous mistake finding questions: realistic material, one clear error per item, sound distractors and review steps that catch weak items.",
    eyebrow: "Guide",
    lead:
      "Good questions make careful people look good and careless people visible. Bad ones just generate arguments.",
    audience: "Question authors, trainers and quality specialists",
    intent: "Write fair and clear assessment items for spotting errors",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "steps",
        heading: "A writing process that works",
        steps: [
          { title: "Choose one target", body: "Decide exactly which kind of mistake the question tests: a misspelled word, a subject-verb disagreement, an inconsistent heading style, a fault in an image." },
          { title: "Write or borrow realistic material", body: "Use a short extract that looks like real work. Remove anything that identifies private individuals or confidential content." },
          { title: "Plant the error", body: "Introduce one clear error at a time. Avoid errors that are debatable or that depend on regional preference unless your style guide settles them." },
          { title: "Write the options", body: "For choice-based items, make the wrong options plausible, not silly. For practical items, define what counts as a found fault." },
          { title: "Document the answer", body: "Note the correct answer and the reasoning so reviewers can check the question quickly." }
        ]
      },
      {
        type: "table",
        heading: "Common problems and their fixes",
        columns: ["Problem", "Why it hurts", "Fix"],
        rows: [
          ["Two defensible answers", "Careful people get penalised", "Rewrite or add a style rule to the question"],
          ["Trivia disguised as skill", "Tests memory, not attention", "Use content from real work"],
          ["Error too obvious", "Everyone passes, nothing learned", "Use realistic subtlety"],
          ["Error too obscure", "Only specialists find it", "Match difficulty to the role"],
          ["Unclear instructions", "People answer the wrong question", "State what to look for plainly"]
        ]
      },
      {
        type: "text",
        heading: "Variety matters",
        paragraphs: [
          "Mix formats. Some questions can be quick multiple-choice items, while others are practical: a document with several faults or an image where something is wrong. Practical exercises feel closer to the job and reveal whether someone can scan material systematically rather than just recognise a flagged problem.",
          "Vary the surface as well. If every error is a spelling mistake, you are testing spelling alone. Spread items across grammar, formatting and general attention to detail so the final picture is balanced."
        ]
      },
      {
        type: "callout",
        heading: "Review every item cold",
        body: "Ask someone who did not write the item to answer it without help. If they hesitate, or choose an answer you did not expect, rewrite it before it goes anywhere near participants."
      },
      {"type":"table","heading":"A worked example of tightening an item","intro":"Illustrative example of editing, not drawn from any real test.","columns":["Draft","Problem","Revised"],"rows":[["Find the mistake in this email","Too vague about what counts","Find the one spelling error in the second paragraph"],["Two spelling errors in one option","Cannot tell which was spotted","One error per option, clearly separated"],["Mixed regional spellings","Both are acceptable","State the style rule, or avoid the word"]]},
      {"type":"checklist","heading":"Instruction wording checklist","items":["Say what kind of error to look for.","Say how many errors to find, when that is known.","Say how to mark an answer.","Avoid hints that give the answer away.","Use the same wording style across all items."]},
      {"type":"text","heading":"Writing practical exercises","paragraphs":["For image, document or video exercises, decide beforehand what the full list of planted faults is and how each one will be recognised as found. Ambiguity here costs more than in a choice question because scoring depends on it.","Keep the material realistic but harmless. Replace names, figures and branding that belong to real people or clients so nothing confidential travels into a test."]}
    ],
    faqs: [
      { q: "How many errors should one item contain?", a: "For choice questions, one. For practical exercises, several can work if the scoring rules for each are clear." },
      { q: "Should I reuse real mistakes from our work?", a: "Real mistakes make strong material, once anything confidential or personal has been removed." },
      {"q":"How can I tell if an item is too easy?","a":"If nearly everyone answers it correctly in a pilot, it adds little. Consider making the error subtler or moving it to an easier test."},
      {"q":"Do I need a style guide?","a":"It helps a great deal. Without one, reviewers will disagree about what counts as an error."}
    ],
    related: ["build-a-question-bank", "guide-to-mistake-finding-assessments", "assessment-glossary", "read-assessment-results"],
    cta: { label: "Explore the resources", href: "/resources/build-a-question-bank" }
  },
  {
    slug: "run-a-proctored-assessment",
    title: "Run a proctored assessment",
    h1: "How to run a proctored assessment fairly and calmly",
    seoTitle: "How to Run a Proctored Assessment Fairly",
    description:
      "Plan a webcam proctored assessment: decide when proctoring is warranted, set expectations, support participants and review flagged sessions with care.",
    eyebrow: "Guide",
    lead:
      "Proctoring adds confidence in results but also adds worry for participants. Good preparation reduces the worry without reducing the confidence.",
    audience: "Assessment owners, recruiters and compliance-minded managers",
    intent: "Run webcam proctored assessments responsibly",
    source: "general-guidance",
    layout: "workflow",
    blocks: [
      {
        type: "text",
        heading: "When proctoring makes sense",
        paragraphs: [
          "Zorfly supports anti-cheating controls and webcam proctoring. Whether to use them is a judgement for your organisation. Proctoring suits higher-stakes decisions such as certification or hiring, where the integrity of each result matters. It may be unnecessary for friendly, low-stakes practice or early pilots.",
          "Whatever you decide, apply the same rule to everyone in the same situation. Inconsistent use of proctoring is one of the quickest ways to lose trust."
        ]
      },
      {
        type: "steps",
        heading: "Running the session",
        steps: [
          { title: "Decide and document", body: "Write down why this assessment is proctored and how the recordings and flags will be used and who may see them." },
          { title: "Tell participants early", body: "Say plainly that a webcam will be used, what it is for and what to expect on the day." },
          { title: "Offer a trial run", body: "Let people check their camera and surroundings ahead of time with something low stakes." },
          { title: "Provide a contact", body: "Name someone participants can reach if technology fails during the session." },
          { title: "Review flags with context", body: "A flag is a prompt for a human look, not a verdict. Consider the full picture before any decision." },
          { title: "Follow up consistently", body: "Handle questions and disputes through a defined process that treats everyone alike." }
        ]
      },
      {
        type: "checklist",
        heading: "Participant-friendly practices",
        items: [
          "Send instructions in writing, in plain language.",
          "Explain how to set up a quiet space and what is expected.",
          "Allow time for technical checks before the test starts.",
          "Explain retake rules and what happens if something goes wrong.",
          "Confirm who sees any recording and for what purpose."
        ]
      },
      {
        type: "callout",
        heading: "Check your own obligations",
        body: "Rules about recording people vary by place and by employer. Check with your own legal or HR advisers what notices and consents apply to your participants."
      },
      {"type":"table","heading":"Choosing between proctored and unproctored","intro":"This is guidance for your own decision, not a requirement.","columns":["Situation","Consideration"],"rows":[["Certification or hiring","Integrity of each result matters, so proctoring is often appropriate"],["Baseline for learning","Low stakes, so proctoring may add pressure without adding value"],["Practice sessions","Not needed; the aim is rehearsal"],["Retakes after a dispute","Apply the same setting as the original sitting"]]},
      {"type":"text","heading":"When something goes wrong on the day","paragraphs":["Plan for interruptions: a dropped connection, a camera that will not start, a household disturbance. Decide in advance what participants should do, who they can contact and what the organiser will do afterwards, such as allowing a retake where the issue was clearly technical.","Document each incident briefly. A short record makes later conversations calmer and shows that everyone was treated the same way.","Keep the tone supportive. Most people who have trouble are anxious, not dishonest, and the way you respond shapes how they feel about the whole programme."]}
    ],
    faqs: [
      { q: "Does proctoring guarantee honest results?", a: "No tool can guarantee that. Proctoring and anti-cheating controls raise confidence and discourage misconduct." },
      { q: "Can I proctor only some assessments?", a: "Yes, choose per assessment, and apply the choice consistently." },
      {"q":"What should reviewers look for in a flagged session?","a":"Anything that needs a human look. Treat a flag as a question to answer, then weigh the context before making any decision."},
      {"q":"Should participants be told how flags are used?","a":"Yes. Transparency about what is recorded and who reviews it helps build trust."}
    ],
    related: ["prepare-employees-for-assessments", "prepare-candidates", "run-your-first-assessment", "read-assessment-results"],
    cta: { label: "Explore the resources", href: "/resources/prepare-candidates" }
  },
  {
    slug: "design-a-learning-path",
    title: "Design a learning path",
    h1: "How to design a learning path people will finish",
    seoTitle: "How to Design a Learning Path for Employees",
    description:
      "Design a learning path that follows assessment findings: set outcomes, sequence materials, add practice and graded checks, and track progress sensibly.",
    eyebrow: "Guide",
    lead:
      "A learning path is a promise that one step leads to the next. Design it so each step earns its place and the whole thing is short enough to complete.",
    audience: "Learning managers, trainers and team leads",
    intent: "Plan a structured learning path linked to assessment findings",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "steps",
        heading: "From findings to a path",
        steps: [
          { title: "Start with the gap", body: "Take the capability gaps your assessments revealed, such as repeated formatting slips, and write each as a plain learning outcome." },
          { title: "Gather materials", body: "Pick or create items from your material library that address each outcome directly. Cut anything that does not." },
          { title: "Sequence from foundation to application", body: "Begin with the rule or concept, then examples, then practice on realistic material." },
          { title: "Add practice", body: "Use practice mode for low-pressure repetition before any graded check." },
          { title: "Close with a graded learning test", body: "A final graded check shows whether the outcome has been reached and gives each learner evidence of progress." },
          { title: "Follow progress", body: "Use individual progress tracking to see who is stuck and who has finished." }
        ]
      },
      {
        type: "text",
        heading: "Keep paths focused",
        paragraphs: [
          "Zorfly's learning side includes a material library, learning paths, graded learning tests, practice mode and individual progress tracking. Those parts fit together naturally, but the real design decision is scope. A path aimed at one clear outcome gets finished. A path that tries to cover an entire department's skills tends to be abandoned half way.",
          "Think about what a busy person will tolerate. Short, sharply targeted items beat long lectures. If a gap is about one kind of error, the path should be about that kind of error."
        ]
      },
      {
        type: "table",
        heading: "Matching gaps to learning shapes",
        columns: ["Gap observed", "Useful learning shape"],
        rows: [
          ["Missed spelling slips under time pressure", "Short practice sets and a quick recheck"],
          ["Inconsistent formatting in documents", "Worked examples, then spot-the-fault practice"],
          ["Overlooked faults in images or video", "Guided walkthroughs of what to scan for, then practice"],
          ["Uneven results across a team", "Common path for all, extra practice for those struggling"]
        ]
      },
      {
        type: "callout",
        heading: "Retest to close the loop",
        body: "A learning path is only proven when a later assessment or graded test shows improvement. Plan the retest at the same time as the path, not after it."
      },
      {"type":"text","heading":"Choosing the right mix of materials","paragraphs":["A path of identical items becomes tedious. Alternate short explanations with worked examples and rehearsal so learners keep switching between understanding and doing. Place the hardest practice after the learner has seen at least one worked example of the same kind of error.","Check each item against the outcome and ask whether the learner would miss it if it were removed. If not, remove it."]},
      {"type":"checklist","heading":"Path review checklist","items":["Each item supports the stated outcome.","Order moves from concept to example to practice.","Practice items resemble real work material.","The graded learning test matches what was taught.","The path can be completed in a realistic amount of time.","An owner will review feedback and update it."]},
      {"type":"callout","heading":"Plan for the reluctant learner","body":"Some people will not start a path simply because it feels like a punishment. Explain the finding that led to it, keep the tone supportive and allow a manager to check in once, not repeatedly."}
    ],
    faqs: [
      { q: "How long should a learning path be?", a: "As short as it can be while reaching its stated outcome. Your own team's capacity should guide you." },
      { q: "Should paths be mandatory?", a: "That is your organisation's decision. Mandatory paths tied to clear needs usually work better than blanket requirements." },
      {"q":"Can one path serve several gaps?","a":"It is usually better to keep one outcome per path. If gaps are closely related, combine them only when the path stays short."},
      {"q":"How do I know the path worked?","a":"Compare a later graded learning test or assessment on the same error type with earlier results."}
    ],
    related: ["close-capability-gaps", "tutorial-assessment-to-learning", "learning-glossary", "read-assessment-results"],
    cta: { label: "See learning paths", href: "/learning/learning-paths" }
  },
  {
    slug: "run-a-recruitment-drive",
    title: "Run a recruitment drive",
    h1: "How to run a recruitment drive with assessments",
    seoTitle: "How to Run a Recruitment Drive with Assessments",
    description:
      "Plan a recruitment drive that uses a mistake finding assessment: define the role signal, choose invite-only or public links, brief candidates and rank fairly.",
    eyebrow: "Guide",
    lead:
      "An assessment stage can make early screening more consistent, provided candidates understand it and you treat the ranking as one input rather than a final answer.",
    audience: "Recruiters, hiring managers and talent teams",
    intent: "Plan and run a recruitment drive that includes an assessment stage",
    source: "general-guidance",
    layout: "workflow",
    blocks: [
      {
        type: "steps",
        heading: "A drive from start to shortlist",
        steps: [
          { title: "Define the signal", body: "Decide what the assessment should tell you about the role, for example care with written customer communication." },
          { title: "Choose how candidates arrive", body: "Zorfly supports invite-only access as well as public application links. Invite-only suits targeted hiring; public links suit open calls." },
          { title: "Prepare the assessment", body: "Build it from material close to the real job and test it internally first." },
          { title: "Brief candidates", body: "Send clear instructions covering timing, webcam proctoring if used and what happens afterwards." },
          { title: "Open the drive", body: "Run the drive through the candidate portal and keep the window and rules the same for everyone." },
          { title: "Review ranked results", body: "Use ranked results to order your review, then look at the detail before inviting anyone forward." },
          { title: "Communicate outcomes", body: "Tell candidates what happens next promptly, whatever the result." }
        ]
      },
      {
        type: "text",
        heading: "Keep the assessment in proportion",
        paragraphs: [
          "A ranked list is persuasive, which is exactly why it needs care. A score is a snapshot of one sitting on one kind of task. It should sit alongside CVs, interviews and references, not replace them. Decide before the drive how heavily the result will weigh and write that down.",
          "Fairness also depends on consistency. Everyone should get the same assessment, the same time allowance and the same rules, with reasonable adjustments handled through a defined process."
        ]
      },
      {
        type: "checklist",
        heading: "Candidate experience checks",
        items: [
          "Instructions are short, plain and sent before the test.",
          "Candidates know how to get help if their device fails.",
          "Proctoring, if used, is explained in advance.",
          "Decision timelines are shared honestly.",
          "Feedback is offered where your policy allows."
        ]
      },
      {
        type: "callout",
        heading: "Mind employment rules",
        body: "Hiring practices are governed by local rules and your own policies. Ask your HR or legal advisers to confirm that your assessment stage and data handling comply."
      },
      {"type":"table","heading":"Invite-only versus public link","intro":"Both are verified options in Zorfly; the choice is yours.","columns":["Aspect","Invite-only","Public application link"],"rows":[["Best for","Targeted hiring from a known pool","Open calls anyone can join"],["Volume","Usually smaller and easier to support","Can be larger and less predictable"],["Preparation","Individual messages are practical","Needs a clear public explanation"],["Consistency","Easy to confirm who was invited","Needs clear rules about eligibility and timing"]]},
      {"type":"text","heading":"Plan the review stage","paragraphs":["Before candidates start, decide who reads results, how ties are handled and what further evidence is needed before an invitation to interview. Write the process down so each reviewer applies it the same way.","Also plan for the candidates who do not progress. A short, courteous message, sent promptly, protects your reputation as an employer far more than silence does."]}
    ],
    faqs: [
      { q: "Invite-only or public link?", a: "Use invite-only when you know who should take part, and a public application link for open calls." },
      { q: "Should low scorers be rejected automatically?", a: "Treat the score as evidence to weigh, with human review before decisions." },
      {"q":"Can candidates retake the assessment?","a":"That is a policy choice. Decide before the drive and state it in the candidate briefing."},
      {"q":"Who should see candidate results?","a":"Only the people involved in the hiring decision."}
    ],
    related: ["prepare-candidates", "run-a-proctored-assessment", "read-assessment-results", "checklists-library"],
    cta: { label: "See recruitment", href: "/recruitment" }
  },
  {
    slug: "read-assessment-results",
    title: "Read assessment results",
    h1: "How to read assessment results without over-reading them",
    seoTitle: "How to Read Assessment Results Fairly",
    description:
      "Interpret assessment results with care: look beyond totals, find patterns in missed errors, check for question flaws, and use reviews and retakes wisely.",
    eyebrow: "Guide",
    lead:
      "Results are the start of a conversation, not the end of one. The most useful information is usually in the detail behind the headline number.",
    audience: "Managers, trainers and assessment owners",
    intent: "Interpret assessment results sensibly and fairly",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "Look past the total",
        paragraphs: [
          "Automated scoring gives each participant a result quickly, which is convenient but can tempt people to stop at the total. Two people with the same total can have very different profiles: one missed every formatting fault while the other missed assorted spelling slips. Only the detail shows which.",
          "Start by reading across a group before reading individuals. If most people missed the same item, suspect the question before you suspect the people. If one person is far from the pattern, look at context before concluding anything."
        ]
      },
      {
        type: "steps",
        heading: "A reading routine",
        steps: [
          { title: "Check the questions first", body: "Scan for items almost everyone missed or almost everyone got right. Both can signal a problem with the item." },
          { title: "Group by error type", body: "See whether weakness clusters around spelling, grammar, formatting or image and video faults." },
          { title: "Consider conditions", body: "Remember timing, device trouble or unfamiliar material may have affected a sitting." },
          { title: "Use reviews", body: "Where a result is disputed or surprising, use the review process to look at the answers in detail." },
          { title: "Decide the action", body: "Link every finding to an action: learning, a retake, a question fix or nothing at all." }
        ]
      },
      {
        type: "cards",
        heading: "Common traps",
        items: [
          { title: "Ranking too early", body: "A league table can shame people and hide what matters. Use it sparingly and only where the purpose calls for it." },
          { title: "Treating one sitting as destiny", body: "People have off days. Retakes and repeat assessments give a fairer view." },
          { title: "Ignoring the item set", body: "A test heavy on one error type will favour people strong in that area." },
          { title: "Skipping the conversation", body: "Share findings with participants. They often explain results that data cannot." }
        ]
      },
      {
        type: "callout",
        heading: "Write down the decision rule",
        body: "Decide how results will be used before you see them. A rule written in advance protects participants and you from reading meaning into numbers after the fact."
      },
      {"type":"table","heading":"Questions to ask of any result","intro":"Run through these before sharing conclusions.","columns":["Question","Why it matters"],"rows":[["Was the test fair for this group?","Unfair items distort every score"],["Were conditions comparable?","Timing and technology can change outcomes"],["Does the pattern repeat?","Repeated misses indicate a gap; one miss may be chance"],["What action follows?","A finding with no action is just a number"]]},
      {"type":"text","heading":"Reading results by audience","paragraphs":["Different audiences need different views. A team lead usually needs to know which error types the team misses. A learning manager wants to see which people need which material. An executive sponsor needs a short statement of what changed and what is planned.","Prepare the view for each audience separately rather than forwarding the same table to everyone. Personal results belong with the person and those who support them, not in broad circulation."]}
    ],
    faqs: [
      { q: "What is a good score?", a: "That depends on the test and your purpose. Your organisation defines what counts as acceptable for each use." },
      { q: "Should I share results with participants?", a: "Usually yes, with an explanation of what the results mean and what happens next." },
      {"q":"How should disputed results be handled?","a":"Use the review process to look at the answers in detail, and involve someone who did not write the question."},
      {"q":"Can results be compared across tests?","a":"Only with caution. Different tests contain different items, so compare patterns rather than raw totals."}
    ],
    related: ["close-capability-gaps", "tutorial-results-to-report", "assessment-glossary", "guide-to-mistake-finding-assessments"],
    cta: { label: "Explore the resources", href: "/resources/close-capability-gaps" }
  },
  {
    slug: "close-capability-gaps",
    title: "Close capability gaps",
    h1: "How to close capability gaps found by assessments",
    seoTitle: "How to Close Capability Gaps After Assessments",
    description:
      "Turn assessment findings into action: define the gap, choose targeted learning for the right employees, practise, retest and confirm that the gap has closed.",
    eyebrow: "Guide",
    lead:
      "Finding a gap is the easy part. Closing it needs a specific plan, the right people and a retest to prove it worked.",
    audience: "Learning managers, team leads and quality owners",
    intent: "Move from assessment findings to targeted improvement",
    source: "general-guidance",
    layout: "usecase",
    blocks: [
      {
        type: "text",
        heading: "What a gap really is",
        paragraphs: [
          "A capability gap is a consistent difference between what the work needs and what people currently do. A single missed question is not a gap. The same kind of mistake missed repeatedly, across questions or across sittings, is.",
          "Zorfly's value here is in connecting the dots: assessment results highlight specific capability gaps, which lets targeted learning materials go to the right employees instead of everyone receiving the same course. That targeting is worth protecting, because blanket training wastes time and teaches people things they already know."
        ]
      },
      {
        type: "steps",
        heading: "Closing a gap",
        steps: [
          { title: "Name it precisely", body: "Say which error type and which group, for example formatting consistency in one team's documents." },
          { title: "Confirm it is real", body: "Check that the gap appears across several questions or sittings and is not caused by a flawed item." },
          { title: "Assign targeted learning", body: "Give the affected people materials or a learning path aimed at that gap alone." },
          { title: "Add practice", body: "Encourage practice mode so skills settle before the next graded check." },
          { title: "Retest", body: "Run a later assessment or graded learning test focused on the same error type." },
          { title: "Record the outcome", body: "Note whether the gap closed, shrank or persisted, and what you will do next." }
        ]
      },
      {
        type: "table",
        heading: "Illustrative example",
        intro: "Illustrative example only, with no real figures.",
        columns: ["Stage", "What happens"],
        rows: [
          ["Finding", "An assessment shows a team often misses inconsistent heading styles"],
          ["Action", "Those employees receive a short path on document formatting"],
          ["Retest", "A later assessment includes new formatting items"],
          ["Review", "The manager compares missed formatting items before and after"]
        ]
      },
      {
        type: "checklist",
        heading: "Signs the approach is working",
        items: [
          "Learning is assigned to people with the gap, not to everyone.",
          "Each path has one stated outcome.",
          "A retest is scheduled before learning begins.",
          "Managers discuss findings with people rather than only sending links."
        ]
      },
      {"type":"text","heading":"Why gaps persist","paragraphs":["Gaps often persist for reasons that have nothing to do with willingness. People may not have seen a clear example of the standard, may work under time pressure that rewards speed over care, or may use tools that make errors easy to introduce.","Ask the people involved what gets in the way. Their answers can point to process changes, such as a second-pair-of-eyes step, that complement learning rather than replace it."]},
      {"type":"table","heading":"Matching the response to the cause","columns":["Likely cause","Response"],"rows":[["Unfamiliar standard","Worked examples and a shared style note"],["Time pressure","Review habits and realistic deadlines"],["No feedback loop","Regular short checks with results shared"],["Flawed questions","Fix the items before drawing conclusions"]]},
      {"type":"callout","heading":"Keep the tone constructive","body":"Gaps describe the work, not the worth of the people doing it. Frame findings as something the team will improve together, and celebrate visible progress at the retest."}
    ],
    faqs: [
      { q: "What if the gap persists after learning?", a: "Review whether the materials fit the gap, whether practice happened, and whether the questions are fair." },
      { q: "Do individual gaps and team gaps need different plans?", a: "Often yes. Team gaps may point to process or tooling, individual ones to personal practice." },
      {"q":"How long does it take to close a gap?","a":"It varies with the gap and the practice involved. Set a retest date that gives learners fair time to practise."},
      {"q":"Who owns the follow-up?","a":"Usually the manager closest to the work, supported by the learning team."}
    ],
    related: ["design-a-learning-path", "read-assessment-results", "tutorial-assessment-to-learning", "learning-glossary"],
    cta: { label: "See learning", href: "/learning" }
  },
  {
    slug: "prepare-employees-for-assessments",
    title: "Prepare employees for assessments",
    h1: "How to prepare employees for an assessment",
    seoTitle: "How to Prepare Employees for an Assessment",
    description:
      "Help employees approach an assessment with confidence: explain the purpose, share what to expect, offer practice and keep the tone supportive, not threatening.",
    eyebrow: "Guide",
    lead:
      "People perform and cooperate better when they know why they are being assessed and what happens afterwards. Preparation is mostly communication.",
    audience: "Managers, HR teams and assessment owners",
    intent: "Prepare employees so assessments feel fair and low-anxiety",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "Lead with purpose",
        paragraphs: [
          "Employees who are told only that they must sit a test often assume the worst. Say what the assessment is for: a baseline to guide learning, a quality programme, a certification. Say what it is not for, if that is true, and be honest about how results will be used.",
          "Because the format looks for everyday errors in spelling, grammar, formatting and attention to detail, it can help to stress that it measures a working habit that can be improved, not a fixed trait."
        ]
      },
      {
        type: "checklist",
        heading: "What to tell people in advance",
        items: [
          "Why the assessment is happening and who asked for it.",
          "When it opens, when it closes and roughly how long to allow.",
          "Whether a webcam will be used, and how recordings are handled.",
          "Whether retakes are allowed and how they work.",
          "Who will see results and what happens next.",
          "Who to contact if something goes wrong."
        ]
      },
      {
        type: "steps",
        heading: "A simple preparation timeline",
        steps: [
          { title: "Announce early", body: "Give a clear heads-up so nobody is surprised by an automated invitation." },
          { title: "Offer a walkthrough", body: "A short explanation, in person or written, answers most worries before they spread." },
          { title: "Provide practice", body: "Where available, let people try practice questions to get used to the format." },
          { title: "Send reminders", body: "Automated reminders can help people remember the window without constant nagging." },
          { title: "Follow up kindly", body: "Share results, thank people for taking part and offer learning where it helps." }
        ]
      },
      {
        type: "callout",
        heading: "Handle adjustments openly",
        body: "Some people may need adjustments for access or personal circumstances. Publish a simple route for requesting them and handle each request respectfully and consistently."
      },
      {"type":"text","heading":"Talk about errors as normal","paragraphs":["Everybody makes mistakes, and the assessment exists to show where support will help. Managers who admit their own slips, and who describe checking as a skill rather than a talent, make it much easier for others to engage honestly.","Avoid framing the assessment as a test of worth. Describe it as information that helps the organisation direct support to the right place."]},
      {"type":"table","heading":"Typical worries and honest responses","columns":["Worry","Helpful response"],"rows":[["Will this affect my job?","State plainly how results will and will not be used"],["Is someone watching me?","Explain whether webcam proctoring is used and why"],["What if my computer fails?","Give a named contact and a retake route"],["I am not good at tests","Offer practice and stress that the skill can be improved"]]},
      {"type":"checklist","heading":"Manager conversation prompts","items":["What does the team already do well?","Which kinds of error cause the most rework?","What would make the assessment feel fair?","What help would you want afterwards?"]}
    ],
    faqs: [
      { q: "Should managers be assessed too?", a: "If the skill matters in their work, yes. It shows the programme applies to everyone." },
      { q: "How do we reduce anxiety?", a: "Explain the purpose, allow practice and promise a supportive follow-up." },
      {"q":"Should participation be voluntary?","a":"That depends on the purpose and your policies. Be clear with participants about which it is."},
      {"q":"Do we need to prepare people who already work with documents daily?","a":"Yes. Familiarity with the work does not remove uncertainty about the format."}
    ],
    related: ["run-your-first-assessment", "run-a-proctored-assessment", "prepare-candidates", "checklists-library"],
    cta: { label: "Explore the resources", href: "/resources/checklists-library" }
  },
  {
    slug: "prepare-candidates",
    title: "Prepare candidates",
    h1: "How to prepare candidates for a recruitment assessment",
    seoTitle: "How to Prepare Candidates for an Assessment",
    description:
      "Help candidates arrive ready: write clear invitations, explain the proctored format, give technical guidance and share timelines so they perform well.",
    eyebrow: "Guide",
    lead:
      "Candidates judge your organisation by how well the assessment stage is explained. Clear preparation improves both the signal you receive and the impression you leave.",
    audience: "Recruiters and hiring managers",
    intent: "Prepare job candidates for an online mistake finding assessment",
    source: "general-guidance",
    layout: "usecase",
    blocks: [
      {
        type: "steps",
        heading: "The candidate journey",
        steps: [
          { title: "Invitation", body: "Explain who you are, why an assessment is part of the process and how to access it, whether by invite-only access or a public application link." },
          { title: "Orientation", body: "Describe the kinds of tasks involved, such as spotting spelling, grammar and formatting errors, or faults in images, documents or videos." },
          { title: "Technical readiness", body: "Ask candidates to check their device, connection and, where webcam proctoring is used, their camera ahead of time." },
          { title: "The sitting", body: "Remind them of the rules, and tell them how to reach someone if something fails." },
          { title: "Afterwards", body: "Confirm receipt and say when they will hear back." }
        ]
      },
      {
        type: "text",
        heading: "Write the message you would want to receive",
        paragraphs: [
          "A good candidate message is short, honest and specific. It states the purpose of the assessment in a sentence, gives practical details and tells people what support exists. It does not hide proctoring in small print: if a webcam is used, say so in the first paragraph, together with what it is used for.",
          "Avoid language that sounds like a trap. Candidates already feel the pressure of being evaluated. A friendly, matter-of-fact tone helps them focus on the task."
        ]
      },
      {
        type: "table",
        heading: "Advice you can share with candidates",
        columns: ["Tip", "Why it helps"],
        rows: [
          ["Read instructions fully before starting", "Many misses come from misunderstanding what was asked"],
          ["Work in a quiet, well-lit place", "Helps with concentration and any webcam checks"],
          ["Scan systematically", "Check text line by line, and images in sections"],
          ["Use your time sensibly", "Do not linger on one item at the cost of the rest"],
          ["Take a breath before submitting", "A final check can catch slips"]
        ]
      },
      {
        type: "callout",
        heading: "Offer a route for access needs",
        body: "State plainly how a candidate can ask for adjustments and who will respond. Keep the process confidential and consistent."
      },
      {"type":"checklist","heading":"Invitation message checklist","items":["The organisation and role are named.","The purpose of the assessment is stated in one sentence.","The deadline and expected duration are clear.","Webcam use, if any, is explained at the start.","A contact and an accessibility route are given.","The next steps are described honestly."]},
      {"type":"text","heading":"After the assessment","paragraphs":["Silence after a test is the most common candidate complaint. Send an acknowledgement as soon as the sitting is complete, then keep any promised timeline. If the timeline slips, say so.","Where policy allows, offer brief feedback. Even a general note on which error types were found easily and which were not can leave candidates with a positive impression of your organisation."]}
    ],
    faqs: [
      { q: "Should candidates see practice material?", a: "If you can provide it, yes. It reduces unfamiliarity with the format." },
      { q: "How soon should we give results?", a: "As soon as your process allows. Tell candidates the expected timeline in your first message." },
      {"q":"How much should we tell candidates about the content?","a":"Enough that they understand the type of task: finding errors in text, documents, images or video. Avoid revealing specific items."},
      {"q":"What if a candidate has a technical failure?","a":"Give them a named contact and a clear route to retry, decided before the drive begins."}
    ],
    related: ["run-a-recruitment-drive", "run-a-proctored-assessment", "prepare-employees-for-assessments", "checklists-library"],
    cta: { label: "See recruitment", href: "/recruitment" }
  },
  {
    slug: "assessment-glossary",
    title: "Assessment terminology glossary",
    h1: "Assessment terminology glossary",
    seoTitle: "Assessment Terminology Glossary",
    description:
      "Plain-language definitions of common assessment terms: question bank, test builder, assignment, auto-scoring, proctoring, retake, review and more.",
    eyebrow: "Glossary",
    lead:
      "A shared vocabulary stops meetings from going in circles. These definitions describe the terms in the way they are used in mistake finding assessment work.",
    audience: "Anyone new to assessment work or reading assessment reports",
    intent: "Look up what an assessment term means",
    source: "general-guidance",
    layout: "reference",
    blocks: [
      {
        type: "table",
        heading: "Core terms",
        columns: ["Term", "Meaning"],
        rows: [
          ["Mistake finding assessment", "A test in which people locate deliberate errors in text, documents, images or video."],
          ["Question bank", "The shared collection of questions from which assessments are built."],
          ["Test builder", "The tool for assembling questions into a test and setting how it behaves."],
          ["Assignment", "The act of giving a test to specific people or groups, often with a schedule."],
          ["Auto-scoring", "Automated marking of responses, so results are available without manual grading."],
          ["Proctoring", "Supervision of a sitting to protect its integrity; here, by webcam."],
          ["Anti-cheating controls", "Settings and measures that discourage or detect misconduct during a test."],
          ["Retake", "A further attempt at an assessment, where the organiser allows it."],
          ["Review", "A closer look at a participant's answers, for example when a result is queried."]
        ]
      },
      {
        type: "cards",
        heading: "Error types often tested",
        items: [
          { title: "Grammatical mistake", body: "Wrong sentence structure or agreement, such as a verb that does not match its subject." },
          { title: "Spelling mistake", body: "A word spelled incorrectly or a commonly confused word used wrongly." },
          { title: "Formatting mistake", body: "Inconsistent styling, spacing, alignment or layout in a document." },
          { title: "Attention-to-detail mistake", body: "Any small slip that a careful check should have caught, including faults in images or video." }
        ]
      },
      {
        type: "text",
        heading: "Terms that cause confusion",
        paragraphs: [
          "Assessment and test are often used interchangeably. In practice, an assessment is the overall activity and the test is the specific set of questions. A learning test, by contrast, is a graded check inside a learning path rather than a standalone assessment.",
          "Score and result also differ. A score is the number or measure produced by marking. A result is the score plus its context: the participant, the test, the date and any review outcome. When you discuss decisions, talk about results, not scores in isolation.",
          "Certification means formal recognition that someone has met a standard set by your organisation. The standard itself is yours to define; the platform records and issues the outcome."
        ]
      },
      {
        type: "checklist",
        heading: "Using the glossary in your team",
        items: [
          "Share these definitions with new assessment owners.",
          "Use the same terms in instructions to participants.",
          "Agree what pass and acceptable mean for each test.",
          "Add your own organisation-specific terms alongside these."
        ]
      },
      {"type":"table","heading":"More assessment terms","columns":["Term","Meaning"],"rows":[["Participant","A person taking an assessment, whether an employee or a candidate."],["Assessment owner","The person responsible for purpose, content and use of results."],["Distractor","A wrong option in a choice question, designed to be plausible."],["Planted error","A deliberate mistake placed in sample material for participants to find."],["Practical exercise","A task, such as finding faults in an image, document or video, that goes beyond choosing an option."],["Scheduled assessment","An assessment set to open and close at chosen times."],["Reminder","An automated message prompting participants about an upcoming or open assessment."],["Certification","Formal recognition that a person has met a standard your organisation defines."],["Pilot","A small first run used to test a process before wider rollout."],["Capability gap","A repeated difference between what the work needs and what people currently do."]]},
      {"type":"table","heading":"Fairness and quality terms","columns":["Term","Meaning"],"rows":[["Ambiguity","A question that supports more than one defensible answer."],["Peer review","Checking of an item or test by someone other than its author."],["Decision rule","A written statement, agreed in advance, of how results will be used."],["Reasonable adjustment","A change that lets someone take an assessment fairly despite a barrier."],["Flag","A prompt for human review of a session or answer; not a verdict."]]},
      {"type":"text","heading":"Words people mix up","paragraphs":["Pass mark and standard sound alike but differ. A standard describes the level of performance expected in the work; a pass mark is the score your organisation chooses to represent it. Keep the two separate in documents.","Proctoring and anti-cheating controls are also related but not identical. Proctoring refers to supervision of the sitting, here by webcam, while anti-cheating controls are the wider settings that discourage misconduct."]}
    ],
    faqs: [
      { q: "Are definitions the same in every organisation?", a: "Broadly, but thresholds such as what counts as a pass are set by each organisation." },
      { q: "Where are learning terms defined?", a: "In the learning terminology glossary in this section." },
      {"q":"Is a flag the same as a violation?","a":"No. A flag asks for a human look. Whether anything went wrong is decided after review."},
      {"q":"Is a pilot the same as a practice session?","a":"No. A pilot tests your process with a real group; practice helps learners rehearse."}
    ],
    related: ["learning-glossary", "platform-glossary", "guide-to-mistake-finding-assessments", "read-assessment-results"],
    cta: { label: "Explore the resources", href: "/resources/learning-glossary" }
  },
  {
    slug: "learning-glossary",
    title: "Learning terminology glossary",
    h1: "Learning terminology glossary",
    seoTitle: "Learning Terminology Glossary for Training Teams",
    description:
      "Definitions for learning terms used alongside assessments: material library, learning path, graded learning test, practice mode, progress tracking and more.",
    eyebrow: "Glossary",
    lead:
      "Learning teams and assessment teams often use words differently. This glossary pins down the learning terms used around mistake finding work.",
    audience: "Trainers, learning managers and team leads",
    intent: "Look up what a learning term means",
    source: "general-guidance",
    layout: "reference",
    blocks: [
      {
        type: "cards",
        heading: "The learning building blocks",
        items: [
          { title: "Material library", body: "The collection of learning content that can be assigned to people or placed into learning paths." },
          { title: "Learning path", body: "An ordered sequence of learning items leading toward a stated outcome." },
          { title: "Graded learning test", body: "A scored check inside learning that shows whether the outcome has been reached." },
          { title: "Practice mode", body: "A low-pressure way to rehearse questions without the weight of a formal result." },
          { title: "Individual progress tracking", body: "Visibility of how far each learner has moved through assigned learning." },
          { title: "Targeted learning", body: "Materials sent to the people whose assessment results show a matching gap." }
        ]
      },
      {
        type: "table",
        heading: "General learning vocabulary",
        columns: ["Term", "Meaning"],
        rows: [
          ["Learning outcome", "A plain statement of what a learner should be able to do after the learning."],
          ["Capability gap", "A repeated difference between required and current performance."],
          ["Baseline", "A first measurement used for comparison later."],
          ["Formative check", "A check meant to help learning rather than to grade it."],
          ["Summative check", "A check that records whether an outcome has been met."],
          ["Spaced practice", "Repeating practice over time rather than all at once."],
          ["Completion", "A learner has finished all required steps in a path."]
        ]
      },
      {
        type: "text",
        heading: "How the terms connect",
        paragraphs: [
          "A typical flow starts with an assessment that shows a capability gap. The learning team writes a learning outcome, collects matching items from the material library and arranges them as a learning path. Learners rehearse in practice mode, then take a graded learning test. Progress tracking shows who is moving and who is stuck.",
          "Notice the difference between formative and summative use. Practice mode is naturally formative: its job is to help. A graded learning test is summative: its job is to record. Keeping that distinction clear helps you explain to learners which activities are safe to experiment in."
        ]
      },
      {
        type: "checklist",
        heading: "Good habits when naming things",
        items: [
          "Name paths after the outcome, not the topic.",
          "Say clearly which items are graded and which are practice.",
          "Use consistent terms in emails and in the app.",
          "Keep a short list of your own naming conventions."
        ]
      },
      {"type":"table","heading":"More learning terms","columns":["Term","Meaning"],"rows":[["Learner","A person assigned or choosing to follow learning content."],["Learning item","A single piece of content within the material library or a path."],["Prerequisite","Something a learner should complete or know before starting a step."],["Worked example","A sample that shows correct reasoning step by step."],["Feedback","Information given to a learner about what was right or wrong and why."],["Mastery","Consistently meeting an outcome rather than meeting it once."],["Retention","How well learning is remembered over time."],["Reinforcement","Repeated exposure that helps skills stay in place."],["Retest","A later check on the same outcome to see whether learning worked."],["Cohort","A group of learners who begin learning at the same time."]]},
      {"type":"text","heading":"Outcomes versus topics","paragraphs":["Learning teams often name paths after subjects, such as proofreading. Outcomes are more useful. An outcome states what a person will be able to do, for instance spot inconsistent heading styles in a report. It tells learners what they are working toward and tells you what the graded learning test should check."]},
      {"type":"callout","heading":"Keep practice and grading distinct","body":"Learners relax and experiment when they know practice mode is safe. If you blur the line between practice and graded steps, you lose that benefit. State plainly which is which in every message."},
      {"type":"checklist","heading":"Using this glossary when planning","items":["Write outcomes before choosing materials.","Decide which steps are formative and which are summative.","Plan a retest before learning begins.","Decide how progress will be reviewed and by whom."]}
    ],
    faqs: [
      { q: "Is a learning path the same as a course?", a: "A path is an ordered route through items. How long or formal it is depends on how you build it." },
      { q: "What is the difference between a learning test and an assessment?", a: "A learning test sits inside learning and checks an outcome; an assessment is a standalone measurement exercise." },
      {"q":"What is the difference between practice mode and a graded learning test?","a":"Practice mode is a low-pressure rehearsal. A graded learning test is scored and records whether an outcome was met."},
      {"q":"Do all paths need a graded step?","a":"Not necessarily, but a closing check gives learners and managers evidence of progress."}
    ],
    related: ["assessment-glossary", "platform-glossary", "design-a-learning-path", "close-capability-gaps"],
    cta: { label: "See learning", href: "/learning" }
  },
  {
    slug: "platform-glossary",
    title: "Platform terminology glossary",
    h1: "Platform terminology glossary",
    seoTitle: "Platform Terminology Glossary",
    description:
      "Understand platform terms: tenant, workspace, org chart, Master Panel, roles and permissions, data isolation, audit logs, plans, billing and integrations.",
    eyebrow: "Glossary",
    lead:
      "Platform words describe who owns what and who can see what. Knowing them makes administration and conversations with operators much easier.",
    audience: "Workspace administrators and platform operators",
    intent: "Look up what a platform or administration term means",
    source: "general-guidance",
    layout: "reference",
    blocks: [
      {
        type: "table",
        heading: "Platform terms",
        columns: ["Term", "Meaning"],
        rows: [
          ["Multi-tenant", "One platform serving many separate companies at the same time."],
          ["Tenant", "A single company on the platform, with its own isolated workspace."],
          ["Workspace", "The private space where a company runs assessments, learning and recruitment."],
          ["Org chart", "A representation of the company's structure that can be used to organise people."],
          ["Master Panel", "The area where platform operators manage tenants, plans, billing and integrations."],
          ["Role", "A named set of responsibilities that determines what a user may do."],
          ["Permission", "A specific allowed action, grouped into roles."],
          ["Data isolation", "Keeping each company's data separate from every other company's."],
          ["Audit log", "A record of actions taken, used to review what happened and when."],
          ["Integration", "A connection between the platform and another service; Servexa support is one."]
        ]
      },
      {
        type: "text",
        heading: "Two kinds of user, two kinds of view",
        paragraphs: [
          "It helps to separate company users from platform operators. Company users work inside their own workspace: they build tests, assign them, run learning and read results. Platform operators work in the Master Panel, which sits above individual workspaces and covers tenants (companies), plans, billing and integrations, including email, AI settings, audit logs and the Servexa support integration.",
          "Access control runs through both. Role- and permission-based access means that what someone sees depends on the role they hold, and complete database-level data isolation means one company never sees another's information."
        ]
      },
      {
        type: "cards",
        heading: "Reporting words",
        items: [
          { title: "Dashboard", body: "A summary view of activity and results." },
          { title: "Analytics", body: "Deeper views that help explain patterns across people and tests." },
          { title: "Scheduled report email", body: "A report sent automatically at times you choose." },
          { title: "Data export", body: "A way to take results out for use elsewhere." },
          { title: "Certificate", body: "A record issued when someone meets a defined standard." }
        ]
      },
      {
        type: "checklist",
        heading: "Why these terms matter in practice",
        items: [
          "Roles decide who can create, assign and review.",
          "Tenant boundaries decide whose data you see.",
          "Operator settings sit outside company workspaces.",
          "Audit logs help answer who did what, when."
        ]
      },
      {"type":"table","heading":"More platform and access terms","columns":["Term","Meaning"],"rows":[["Administrator","A user with responsibility for managing a workspace, within the permissions their role grants."],["Platform operator","A person who manages the platform for many companies, working in the Master Panel."],["Plan","The package a tenant is on, managed by operators; contact us to discuss details."],["Billing","The commercial administration of tenants, managed by operators."],["Public application link","A link that lets candidates join a recruitment drive without a personal invitation."],["Invite-only access","Access limited to people who have been specifically invited."],["Candidate portal","The place where recruitment candidates take part in a drive."],["Recruitment drive","An organised round of recruitment that uses assessments and ranked results."],["Webcam proctoring","Supervision of a sitting using the participant's camera."],["Support integration","A connection with a support service; Servexa is the verified example."]]},
      {"type":"text","heading":"Reading the boundaries","paragraphs":["Three boundaries matter. The tenant boundary separates one company from another. The role boundary separates what different users inside a company may do. The operator boundary separates platform administration from everyday company work.","When something looks missing from your screen, ask which boundary applies before assuming a fault. Often the answer is that your role does not include that action."]},
      {"type":"callout","heading":"Ask when unsure","body":"If you need to know how a specific setting behaves, contact us rather than guessing. This glossary describes the concepts, not every option in the app."}
    ],
    faqs: [
      { q: "Do I need the Master Panel?", a: "Only if you operate the platform for several companies. Ordinary company users work inside their workspace." },
      { q: "Where do I find assessment terms?", a: "In the assessment terminology glossary." },
      {"q":"What is the difference between a tenant and a workspace?","a":"A tenant is the company on the platform. A workspace is the private space in which that company works."},
      {"q":"Who sets roles and permissions?","a":"Your organisation decides who should hold which role, within the access control the platform provides."}
    ],
    related: ["assessment-glossary", "learning-glossary", "resource-faqs", "tutorial-org-chart-to-assignment"],
    cta: { label: "Explore the resources", href: "/resources/assessment-glossary" }
  },
  {
    slug: "tutorial-org-chart-to-assignment",
    title: "Tutorial: org chart to assignment",
    h1: "Tutorial: from org chart to a first assignment",
    seoTitle: "Tutorial: Org Chart to Assessment Assignment",
    description:
      "Walk through the logic of turning a company structure into assessment assignments: model your teams, choose the test, pick audiences and schedule delivery.",
    eyebrow: "Tutorial",
    lead:
      "This walkthrough follows the thinking that takes you from how your company is organised to a test landing in the right people's hands.",
    audience: "Workspace administrators setting up their first assignments",
    intent: "Understand the sequence from org chart to assignment",
    source: "general-guidance",
    layout: "workflow",
    blocks: [
      {
        type: "callout",
        heading: "About this tutorial",
        body: "This is a conceptual walkthrough of a sensible order of work. Exact screens and labels in the app may differ, so use it as a plan alongside the app itself."
      },
      {
        type: "steps",
        heading: "The walkthrough",
        steps: [
          { title: "Sign in", body: "Use the login at https://app.zorfly.com/log-in with the access your company gave you." },
          { title: "Model your structure", body: "Zorfly lets companies build org charts. Reflect real teams and reporting lines so assignments can follow them." },
          { title: "Confirm roles", body: "Check that the people who will assign tests and read results have suitable roles and permissions." },
          { title: "Choose the test", body: "Select or build a test from the shared question bank that matches the team's work." },
          { title: "Pick the audience", body: "Decide which part of the org chart should receive it. Start with one team for a pilot." },
          { title: "Set the schedule", body: "Choose when the assessment opens and when it closes, and enable reminders so people remember." },
          { title: "Assign and watch", body: "Assign the test, then monitor who has started and who has not." }
        ]
      },
      {
        type: "text",
        heading: "Why the org chart matters",
        paragraphs: [
          "Assessment programmes tend to be run by function: sales, support, operations. When your org chart mirrors those functions, assigning a test to a team becomes a single decision rather than a long list of names. It also keeps later reports meaningful, because results can be read by team and the patterns can be linked to the people who own the work.",
          "Keep the chart tidy. Out-of-date structures lead to people being missed or wrongly included, and that undermines trust in the whole programme."
        ]
      },
      {
        type: "checklist",
        heading: "Checks before assigning",
        items: [
          "The right team is selected and the list looks correct.",
          "The test has been reviewed by a second person.",
          "Dates and reminders are set sensibly.",
          "Participants have been told in advance.",
          "Someone is available to answer questions."
        ]
      },
      {"type":"table","heading":"Planning table before you assign","columns":["Decision","Questions to settle"],"rows":[["Audience","Which team or group is in scope, and who is excluded and why?"],["Test","Does the content match their daily work?"],["Timing","When is the window, and does it clash with busy periods?"],["Support","Who answers questions during the window?"],["Follow-up","Who will read results and what happens next?"]]},
      {"type":"text","heading":"After the assignment goes out","paragraphs":["Check participation part way through the window rather than waiting for the close. A gentle nudge to a manager can recover a team that has not started. Keep messages neutral and focused on practicalities.","When the window closes, record what you would change about the structure, instructions or timing. Those notes make the second assignment smoother than the first."]}
    ],
    faqs: [
      { q: "Can I assign to individuals as well as teams?", a: "Assignments target the people you choose. Use teams for efficiency and individuals for exceptions." },
      { q: "Do I need an org chart to start?", a: "It makes larger rollouts easier, but a small pilot can start with a handful of named people." },
      {"q":"What if someone changes team during the window?","a":"Update the structure as soon as possible and decide how to handle that person, so the assignment reflects reality."},
      {"q":"Should every assignment have reminders?","a":"Reminders help most people, but consider how many are sensible so they do not irritate participants."}
    ],
    related: ["run-your-first-assessment", "tutorial-assessment-to-learning", "platform-glossary", "checklists-library"],
    cta: { label: "Sign in to the app", href: "https://app.zorfly.com/log-in" }
  },
  {
    slug: "tutorial-assessment-to-learning",
    title: "Tutorial: assessment to learning",
    h1: "Tutorial: from assessment findings to assigned learning",
    seoTitle: "Tutorial: Assessment Findings to Targeted Learning",
    description:
      "Follow the path from a completed assessment to targeted learning: spot gaps, choose materials, build a path, add practice and set a graded check.",
    eyebrow: "Tutorial",
    lead:
      "This walkthrough shows how findings from a finished assessment can become learning that reaches the right employees.",
    audience: "Learning managers and team leads",
    intent: "Understand how to turn assessment results into targeted learning",
    source: "general-guidance",
    layout: "workflow",
    blocks: [
      {
        type: "steps",
        heading: "The walkthrough",
        steps: [
          { title: "Open the results", body: "Start with a completed assessment and its results, reading at group level first." },
          { title: "Identify the gap", body: "Find an error type that many participants, or a specific subgroup, missed more than others." },
          { title: "Write the outcome", body: "Express the gap as a learner outcome, such as being able to spot inconsistent formatting in a document." },
          { title: "Select materials", body: "Choose items from the material library that serve that outcome and nothing else." },
          { title: "Build a learning path", body: "Order the items from concept to examples to practice." },
          { title: "Include practice mode", body: "Let learners rehearse without pressure before any graded step." },
          { title: "Close with a graded learning test", body: "Use a graded learning test to check the outcome has been met." },
          { title: "Assign to the right people", body: "Send the path to those whose results showed the gap, and track their individual progress." }
        ]
      },
      {
        type: "text",
        heading: "Targeting is the point",
        paragraphs: [
          "A recurring weakness in workplace training is sameness: everyone gets the same course whether they need it or not. Zorfly's design avoids that by highlighting specific capability gaps so targeted learning materials can go to the right employees.",
          "In practice, targeting depends on you resisting the urge to add extras. If only one group missed formatting items, only that group needs the formatting path. Others will thank you for not interrupting their week."
        ]
      },
      {
        type: "callout",
        heading: "Explain the why to learners",
        body: "When learning arrives after an assessment, say what finding led to it. People engage better when they see the link and when the tone is supportive, not corrective."
      },
      {
        type: "table",
        heading: "What to monitor",
        columns: ["Signal", "What it suggests"],
        rows: [
          ["Learners not starting", "Unclear purpose or poor timing"],
          ["Learners stalling mid-path", "A step may be too hard or too long"],
          ["Graded check results vary widely", "Materials may suit some better than others"],
          ["Quick completion with weak results", "Practice may be skipped; encourage it"]
        ]
      },
      {"type":"text","heading":"Common stumbling blocks","paragraphs":["The most frequent problem is a path that arrives with no explanation. Learners see a link, do not know why they were chosen and ignore it. A two-line message that names the finding and promises a short path changes this.","Another is paths that are too long. If learners stall, shorten the path before you chase the people.","A third is skipping the retest. Without one, you have activity but no evidence."]},
      {"type":"checklist","heading":"Before assigning the learning","items":["The gap is confirmed across several items or sittings.","The outcome is written in plain words.","The path contains only items that support it.","Practice comes before any graded step.","A retest date is agreed.","Learners have been told why they were selected."]},
      {"type":"table","heading":"Example mapping","intro":"Illustrative example only.","columns":["Finding","Possible path focus"],"rows":[["Missed inconsistent capitalisation","Short rule, examples, spot-the-fault practice"],["Overlooked faults in video","Guided viewing method, then practice"],["Frequent grammar slips in customer messages","Worked examples from real message types"]]}
    ],
    faqs: [
      { q: "Do I have to build every path from scratch?", a: "No. Reuse items from the library and adjust paths over time." },
      { q: "When should I retest?", a: "Plan it when you design the path, with enough time for practice in between." },
      {"q":"Can managers see learner progress?","a":"Individual progress tracking is part of the learning side, and what each person sees depends on their role."},
      {"q":"What if only a few people show the gap?","a":"Assign to those few. Targeting is the point."}
    ],
    related: ["design-a-learning-path", "close-capability-gaps", "tutorial-results-to-report", "learning-glossary"],
    cta: { label: "See learning paths", href: "/learning/learning-paths" }
  },
  {
    slug: "tutorial-results-to-report",
    title: "Tutorial: results to report",
    h1: "Tutorial: from assessment results to a shareable report",
    seoTitle: "Tutorial: Assessment Results to a Shareable Report",
    description:
      "Walk through building a clear report from assessment results: choose the question, use dashboards and analytics, schedule emails, export data and add context.",
    eyebrow: "Tutorial",
    lead:
      "A report is only useful if it answers a question someone actually has. This walkthrough starts from the question and works back to the data.",
    audience: "Managers, assessment owners and administrators",
    intent: "Learn how to go from results to a report people will read",
    source: "general-guidance",
    layout: "workflow",
    blocks: [
      {
        type: "steps",
        heading: "The walkthrough",
        steps: [
          { title: "Write the question", body: "For example: which error types does this department miss most often?" },
          { title: "Choose the audience", body: "A team lead needs different detail than an executive sponsor." },
          { title: "Start with dashboards", body: "Use dashboards and analytics to find the pattern behind your question." },
          { title: "Check the quality of the data", body: "Confirm the test was fair and that conditions were comparable before drawing conclusions." },
          { title: "Export if needed", body: "Take a data export where you need to combine results with other material." },
          { title: "Add context", body: "Write a short note on what the numbers mean and what you recommend." },
          { title: "Schedule delivery", body: "Use scheduled report emails so the right people receive updates without manual effort." }
        ]
      },
      {
        type: "text",
        heading: "Write for the reader",
        paragraphs: [
          "The strongest reports are short. They state the finding in the first sentence, explain it in a paragraph and finish with a recommended action. Charts and tables support the story; they do not replace it.",
          "Resist the urge to include everything. If a number does not help the reader decide something, leave it out. You can always offer the full export on request."
        ]
      },
      {
        type: "cards",
        heading: "Reporting outputs at a glance",
        items: [
          { title: "Dashboards", body: "A live overview for regular checking." },
          { title: "Analytics", body: "Detail for exploring why a pattern appears." },
          { title: "Scheduled emails", body: "Regular delivery to those who need it." },
          { title: "Data exports", body: "Raw material for further analysis elsewhere." },
          { title: "Certificates", body: "Recognition for people who meet a standard." }
        ]
      },
      {
        type: "callout",
        heading: "Handle personal results carefully",
        body: "Individual results are personal. Share them only with those who need them, and prefer group-level views in broad reports."
      },
      {"type":"table","heading":"Report structure that works","columns":["Section","Content"],"rows":[["Headline","The main finding in one sentence"],["Evidence","A small table or chart that supports it"],["Context","Conditions that may affect interpretation"],["Recommendation","What should happen next and who owns it"]]},
      {"type":"text","heading":"Choosing between recurring and one-off reports","paragraphs":["A recurring scheduled email suits questions that need regular attention, such as participation during an assessment window. A one-off report suits a question that will be answered once, such as whether a pilot met its goals.","Avoid sending recurring reports nobody reads. Review recipients periodically and remove those who no longer need them."]},
      {"type":"checklist","heading":"Before you send","items":["The question is answered in the first line.","Individual names appear only where needed.","Charts are labelled in plain words.","Limits and conditions are noted.","The recommended action has an owner."]}
    ],
    faqs: [
      { q: "How often should reports go out?", a: "As often as decisions are made from them. Monthly or quarterly is common for programme reviews, but your organisation chooses." },
      { q: "Should reports include names?", a: "Only where the audience needs them. Aggregate views protect people by default." },
      {"q":"Who should receive recurring reports?","a":"Those who act on them. Fewer, well-chosen recipients are better than a broad list."},
      {"q":"Should reports include certificates?","a":"Only where recognition is part of the programme. Certificates are records for individuals, not a substitute for analysis."}
    ],
    related: ["read-assessment-results", "tutorial-assessment-to-learning", "platform-glossary", "checklists-library"],
    cta: { label: "See reporting", href: "/reporting" }
  },
  {
    slug: "checklists-library",
    title: "Checklists library",
    h1: "A library of checklists for assessment, learning and recruitment",
    seoTitle: "Checklists Library for Assessments and Training",
    description:
      "Copy-ready checklists for launching an assessment, proctored sessions, learning rollouts, recruitment drives and post-assessment review.",
    eyebrow: "Checklists",
    lead:
      "Short checklists prevent the avoidable slips that creep in when people are busy. Copy these into your own planning documents and adapt them.",
    audience: "Assessment owners, recruiters and learning managers",
    intent: "Find ready-to-use checklists for common tasks",
    source: "general-guidance",
    layout: "reference",
    blocks: [
      {
        type: "checklist",
        heading: "Before launching an assessment",
        items: [
          "Purpose written in one sentence.",
          "Questions peer reviewed and answers documented.",
          "Audience confirmed and list checked.",
          "Dates, reminders and retake rules set.",
          "Participants briefed in plain language.",
          "Support contact named."
        ]
      },
      {
        type: "checklist",
        heading: "Before a proctored session",
        items: [
          "Reason for proctoring documented.",
          "Webcam use explained in advance.",
          "Technical trial offered.",
          "Access adjustments process published.",
          "Flag review process agreed."
        ]
      },
      {
        type: "checklist",
        heading: "Before a learning rollout",
        items: [
          "One clear outcome per path.",
          "Materials trimmed to what supports the outcome.",
          "Practice mode included before graded steps.",
          "Learners told why they were chosen.",
          "Retest planned."
        ]
      },
      {
        type: "checklist",
        heading: "Before opening a recruitment drive",
        items: [
          "Role signal defined.",
          "Invite-only or public link chosen deliberately.",
          "Candidate message tested on a colleague.",
          "Decision weight of the assessment agreed.",
          "Legal and HR review of process completed."
        ]
      },
      {
        type: "checklist",
        heading: "After an assessment closes",
        items: [
          "Questions with odd results reviewed.",
          "Results read at group level before individual level.",
          "Actions linked to findings.",
          "Participants given feedback.",
          "Lessons noted for the next round."
        ]
      },
      {
        type: "text",
        heading: "Making the checklists your own",
        paragraphs: [
          "Checklists only work if people trust them, so keep them short and remove items that nobody ever acts on. After each launch, ask what nearly went wrong and add one line that would have caught it. Over a few rounds, the list becomes a record of your organisation's real lessons.",
          "Assign an owner for each list and review it on a schedule. Stale checklists are worse than none because they give false comfort."
        ]
      },
      {"type":"checklist","heading":"Before a certification round","items":["The standard being certified is written down.","Participants know the date and the rules.","Retake policy is clear.","Someone owns issuing and recording outcomes.","Reminders are scheduled."]},
      {"type":"checklist","heading":"Before a scheduled report goes out","items":["The recipients are still the right people.","The question the report answers is clear.","Personal data is limited to what is needed.","A named person can explain the figures."]},
      {"type":"checklist","heading":"Workspace administrator monthly check","items":["Org chart reflects current teams.","Roles match current responsibilities.","Leavers have been removed.","Question bank has an owner and a review date.","Open assignments are on track."]},
      {"type":"callout","heading":"Adapt, do not copy blindly","body":"A checklist should reflect how your organisation really works. If an item does not apply, remove it; if a recurring problem is missing, add a line for it."}
    ],
    faqs: [
      { q: "Can I reuse these in my own documents?", a: "Yes. They are general guidance meant to be adapted." },
      { q: "How long should a checklist be?", a: "Short enough to complete in a few minutes." },
      { q: "When should we review a checklist after a launch?", a: "Within a few days, while people still remember what nearly went wrong. Add or remove one line at a time so the list stays short and trusted." },
      { q: "Can one checklist cover several roles?", a: "It can, but items work best when each has a named owner. If an item has no clear owner, it tends to be skipped, so assign each line to a role before you reuse the list." },
      { q: "Should completed checklists be kept?", a: "Keeping a brief record of completed lists helps you see which steps are routinely missed. Store them wherever your team already keeps launch notes, and avoid adding personal data to them." },
      {"q":"Who should own the checklists?","a":"The person who runs the process they describe. That person is best placed to keep them accurate."},
      {"q":"Do checklists replace training?","a":"No. They help busy people remember the steps they already know."}
    ],
    related: ["run-your-first-assessment", "run-a-proctored-assessment", "run-a-recruitment-drive", "prepare-employees-for-assessments"],
    cta: { label: "Explore the resources", href: "/resources" }
  },
  {
    slug: "resource-faqs",
    title: "Resource FAQs",
    h1: "Frequently asked questions about these resources",
    seoTitle: "Resources FAQs: Guides, Tutorials and Glossaries",
    description:
      "Answers to common questions about the guides, tutorials, glossaries and checklists in this section, and how to apply them to your own organisation.",
    eyebrow: "FAQs",
    lead:
      "Quick answers about what this section is, how far to trust the advice in it and where to go next.",
    audience: "Visitors reading the guides and tutorials",
    intent: "Get quick answers about how to use the resources section",
    source: "general-guidance",
    layout: "reference",
    blocks: [
      {
        type: "cards",
        heading: "About this section",
        items: [
          { title: "What is it?", body: "A collection of practical guides, tutorials, glossaries and checklists around mistake finding assessments, learning and recruitment." },
          { title: "Who is it for?", body: "Assessment owners, learning managers, recruiters and administrators." },
          { title: "How is it written?", body: "As general practice advice that stays within what Zorfly is known to offer." },
          { title: "Does it replace the app?", body: "No. It helps you plan; you carry out the work in the app." }
        ]
      },
      {
        type: "text",
        heading: "How to apply the advice",
        paragraphs: [
          "The guides describe sensible practice, not rules. Your organisation will have its own policies, its own culture and its own legal environment, and those come first. If advice here conflicts with your policy, follow your policy and perhaps update the advice for your own team.",
          "Where a page mentions something Zorfly does, it limits itself to the established picture: mistake finding assessment software with a shared question bank, a test builder, assignments, automated scoring, anti-cheating controls and webcam proctoring, learning materials and paths, recruitment drives, and reporting. If you need a detail that is not stated, ask us rather than assume.",
          "The tutorials in particular are conceptual. They show the order of thinking and the decisions involved, and the app itself remains the final word on screens and labels."
        ]
      },
      {
        type: "steps",
        heading: "Finding what you need",
        steps: [
          { title: "Need the basics", body: "Read the guide to mistake finding assessments." },
          { title: "Need to do something", body: "Pick a how-to guide from the hub for your task." },
          { title: "Need a definition", body: "Use one of the three glossaries." },
          { title: "Need to be sure nothing is missed", body: "Take a checklist from the library." },
          { title: "Need product help", body: "Visit the support section for FAQs and ways to get in touch." }
        ]
      },
      {
        type: "callout",
        heading: "Not legal or HR advice",
        body: "Nothing here is legal, employment or privacy advice. Check obligations for recording, data handling and hiring with qualified advisers."
      },
      {"type":"table","heading":"What each resource type is for","columns":["Type","Best used when"],"rows":[["Guide","You need to plan or decide something"],["Tutorial","You want the order of work for a task"],["Glossary","A term needs a clear definition"],["Checklist","You want to avoid missing a step"],["FAQ","You need a quick answer"]]},
      {"type":"text","heading":"Keeping your own notes","paragraphs":["The best use of this section is as raw material for your own playbook. Copy the parts that help, adapt them and record why you changed them. After a few assessment rounds your own version will fit your organisation better than any generic page."]}
    ],
    faqs: [
      { q: "Are the example scenarios real customers?", a: "No. Any example is labelled illustrative and contains no real figures." },
      { q: "Can I suggest a new guide?", a: "Yes, through the feedback and suggestions page in support." },
      { q: "Do I need an account to read these pages?", a: "No. An account is only needed to use the app itself." },
      {"q":"How current is the advice?","a":"It is general practice guidance and does not depend on the details of any particular release. Check the app for the latest screens and options."},
      {"q":"Can I share these pages with colleagues?","a":"Yes. Linking to a page is a simple way to give colleagues the same starting point."}
    ],
    related: ["overview", "checklists-library", "assessment-glossary", "guide-to-mistake-finding-assessments"],
    cta: { label: "Contact us", href: "/company/contact" }
  }
];
