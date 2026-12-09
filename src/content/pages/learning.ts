import type { PageContent } from "../types";

export const pages: PageContent[] = [
  {
    slug: "overview",
    title: "Learning overview",
    h1: "Learning that starts where the assessment ends",
    seoTitle: "Zorfly Learning: Materials, Paths and Practice",
    description:
      "Explore Zorfly Learning: a material library, learning paths, graded learning tests, practice mode and individual progress tracking tied to assessment results.",
    eyebrow: "Learning",
    lead:
      "Zorfly Learning turns assessment findings into action. Employees get the right materials, practise safely and prove improvement, while managers see who is moving forward.",
    audience: "L&D leads, HR teams and managers evaluating how Zorfly supports training",
    intent: "Understand what the learning side of Zorfly covers and how its parts fit together",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "text",
        heading: "Why learning sits next to assessment",
        paragraphs: [
          "Zorfly is built as Mistake Finding Assessment Test software. Tests reveal where people miss grammatical, spelling, formatting and attention-to-detail errors. That information is only valuable if something happens afterwards. The learning area exists so that a weak result leads to a concrete next step rather than a spreadsheet that nobody reopens.",
          "Highlighting specific capability gaps helps deliver targeted learning materials to the right employees. Instead of sending the same course to everyone, a company can point each person at the material that relates to the gap their own results exposed.",
          "Learning in Zorfly is made of five building blocks: a material library, learning paths, graded learning tests, practice mode and individual progress tracking. Each is covered in its own page below, and each works inside your company's isolated workspace, with access governed by roles and permissions.",
        ],
      },
      {
        type: "cards",
        heading: "What the learning area covers",
        intro: "Start with whichever topic matches the question you are trying to answer today.",
        items: [
          { title: "Learning material library", body: "A central place for the materials your company wants employees to study. See the library page for how it works." },
          { title: "Learning paths", body: "Ordered routes through materials so people know what to study first and what comes next." },
          { title: "Graded learning tests", body: "Tests inside the learning journey that give a graded signal on whether the material has landed." },
          { title: "Practice mode", body: "A lower-pressure way to rehearse mistake finding before a real assessment." },
          { title: "Individual progress tracking", body: "A per-person record of how learning is advancing, visible to the people who need it." },
          { title: "Capability gap identification", body: "The link back to assessments that decides who should learn what." },
        ],
      },
      {
        type: "steps",
        heading: "How the pieces connect in practice",
        steps: [
          { title: "Assess", body: "Run a mistake finding assessment from the shared question bank, with automated scoring and the proctoring your company chooses." },
          { title: "Identify the gap", body: "Review results to see which kinds of errors a person tends to miss." },
          { title: "Assign learning", body: "Give the person materials or a learning path that addresses that gap." },
          { title: "Practise and test", body: "Let them rehearse in practice mode and complete graded learning tests." },
          { title: "Reassess", body: "Use retakes to confirm the learning made a difference, and track the outcome." },
        ],
      },
      {
        type: "callout",
        heading: "What Learning is not",
        body: "Zorfly Learning is not a general-purpose course marketplace and does not claim to adapt content automatically. Companies choose and organise the materials; Zorfly connects them to assessment results and progress.",
      },
      {
        type: "text",
        heading: "Who uses it",
        paragraphs: [
          "Learning administrators build the library and paths. Managers watch progress for their teams. Employees work through what has been assigned to them. Because Zorfly uses role- and permission-based access, each of these groups sees what is relevant to them and nothing more.",
          "If you are new to the area, read the assessment-to-learning workflow page first, then the getting-started checklist. If you are planning a wider programme, the guidance on building a training programme will help you shape it.",
        ],
      },
    ],
    faqs: [
      { q: "Is learning a separate product from assessments?", a: "It is part of the same platform. Learning is connected to assessment results so that capability gaps can lead to targeted materials." },
      { q: "Can I use learning without running assessments?", a: "The material library, paths and practice features are described as part of Zorfly, but the strongest use is alongside assessments. Contact us to discuss your setup." },
      { q: "Does Zorfly generate learning content for me?", a: "No. Your company supplies and organises the materials that employees study." },
    ],
    related: ["learning-material-library", "learning-paths", "assessment-to-learning-workflow", "learning-getting-started-checklist"],
    cta: { label: "Talk to us about learning", href: "/company/contact" },
  },
  {
    slug: "learning-material-library",
    title: "Learning material library",
    h1: "A learning material library your whole company can draw on",
    seoTitle: "Learning Material Library for Training Teams",
    description:
      "See how the Zorfly learning material library gives companies one place to store study resources and connect them to assessments, paths and capability gaps.",
    eyebrow: "Material library",
    lead:
      "The material library is the shelf behind every learning path and every targeted recommendation. Keep your training resources in one governed place instead of scattered across inboxes and shared drives.",
    audience: "Learning administrators and HR teams who maintain training resources",
    intent: "Learn what the material library is and what it is for",
    source: "verified",
    layout: "feature",
    blocks: [
      {
        type: "text",
        heading: "One place for study resources",
        paragraphs: [
          "Training material tends to spread out over time: a style guide in one folder, a proofreading checklist in an email, a recorded walkthrough somewhere else. When someone fails to spot a formatting error, nobody can quite remember where the relevant guidance lives. The material library solves this by acting as the central collection that learning in Zorfly draws from.",
          "Each company works inside its own fully isolated workspace, so the library belongs to your organisation. Nothing you add is visible to another company, and access within your company follows the roles and permissions you set.",
        ],
      },
      {
        type: "cards",
        heading: "What the library enables",
        items: [
          { title: "A single source of truth", body: "Employees and managers know where approved guidance lives, which reduces the habit of passing around outdated copies." },
          { title: "Reuse across paths", body: "A material added once can support more than one learning path, so you do not rebuild the same content repeatedly." },
          { title: "Targeting", body: "Because materials live in the library, they can be delivered to the employees whose assessment results point to a related gap." },
          { title: "Controlled access", body: "Role- and permission-based access decides who can manage materials and who can only study them." },
        ],
      },
      {
        type: "steps",
        heading: "A sensible way to build your library",
        steps: [
          { title: "List the error types you care about", body: "Start from the grammatical, spelling, formatting and attention-to-detail mistakes your business actually suffers from." },
          { title: "Gather what already exists", body: "Collect internal guides, checklists, examples and reference documents your teams already trust." },
          { title: "Fill the obvious holes", body: "Compare the collection to your error list and note where nothing exists yet." },
          { title: "Add and organise", body: "Add materials to the library with clear titles, grouped in a way that mirrors how people will look for them." },
          { title: "Link to learning", body: "Place materials into learning paths and relate them to the capability gaps your assessments expose." },
        ],
      },
      {
        type: "callout",
        heading: "You own the content",
        body: "Zorfly provides the library and the connection to assessments. The substance of each material, including its accuracy and tone, is written and approved by your company.",
      },
      {
        type: "text",
        heading: "Making the library useful, not just full",
        paragraphs: [
          "A big library is not automatically a helpful one. Prefer a smaller set of materials that people trust over a large archive nobody reads. Give each item a title that says what problem it solves, such as how to check consistent heading styles, rather than a vague document name.",
          "Plan for upkeep from the start. Our guidance page on keeping materials current explains how to review and retire resources. For naming and grouping advice, see the guidance page on organising learning materials.",
        ],
      },
    ],
    faqs: [
      { q: "Is the library shared between companies?", a: "No. Every company has a fully isolated workspace with database-level data isolation, so your library is yours alone." },
      { q: "Who can add materials?", a: "That depends on the roles and permissions your company configures." },
      { q: "Can the library link to assessment results?", a: "Yes. The platform highlights capability gaps to help deliver targeted learning materials to the right employees." },
    ],
    related: ["organising-learning-materials", "learning-paths", "targeted-learning-materials", "keeping-materials-current"],
    cta: { label: "See how learning paths use the library", href: "/learning/learning-paths" },
  },
  {
    slug: "organising-learning-materials",
    title: "Organising learning materials",
    h1: "How to organise learning materials so people actually find them",
    seoTitle: "How to Organise Learning Materials Effectively",
    description:
      "Practical advice on structuring, naming and grouping learning materials so employees find the right guidance quickly and administrators can maintain it.",
    eyebrow: "Guidance",
    lead:
      "A well-organised library is the difference between materials that get used and materials that get ignored. These are general practices you can apply to your Zorfly library.",
    audience: "Learning administrators setting up or tidying a material library",
    intent: "Find practical advice on structuring and naming training materials",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "Organise around the learner's question",
        paragraphs: [
          "People rarely go looking for a material by its author or its creation date. They arrive with a problem: I keep missing inconsistent date formats, or I do not know how to spot a misspelt name in a long document. The best structure follows those questions.",
          "This page is general advice rather than a description of fixed Zorfly settings. Apply it to however your company chooses to arrange its library.",
        ],
      },
      {
        type: "checklist",
        heading: "Principles worth following",
        items: [
          "Group by the kind of mistake: grammar, spelling, formatting and attention to detail are natural top-level themes.",
          "Name each item for the outcome it supports, not the department that produced it.",
          "Keep one authoritative version of each topic instead of several overlapping ones.",
          "Separate introductory material from advanced material so beginners are not overwhelmed.",
          "Include a short note on who the material is for and when to use it.",
          "Retire or mark superseded items rather than leaving them to confuse people.",
          "Use consistent wording for the same idea across all titles.",
        ],
      },
      {
        type: "table",
        heading: "Two ways to group, and when each fits",
        columns: ["Grouping approach", "Works well when", "Watch out for"],
        rows: [
          ["By mistake type", "Your assessments are built around error categories and you want a direct link from a gap to material", "Materials that cover several types may need to appear in more than one place"],
          ["By role or team", "Different teams face quite different documents and standards", "Duplicated content that drifts apart over time"],
          ["By experience level", "You onboard many new people and want a clear progression", "Experienced staff may skip foundations that they actually need"],
        ],
      },
      {
        type: "steps",
        heading: "A tidy-up routine",
        steps: [
          { title: "Inventory", body: "List every material currently in use, including the ones people only mention informally." },
          { title: "Merge and remove", body: "Combine duplicates and drop items that no longer reflect your standards." },
          { title: "Rename", body: "Apply a consistent naming pattern so titles read well in a list." },
          { title: "Test with a newcomer", body: "Ask someone unfamiliar with the library to find guidance for a specific mistake. Where they struggle shows where structure is weak." },
        ],
      },
      {
        type: "callout",
        heading: "Organise for the assessment link too",
        body: "Because gaps found in assessments lead to targeted materials, it helps if your grouping loosely mirrors the categories you test. That makes it easier to decide which materials answer which gap.",
      },
      {"type":"text","heading":"Naming patterns that scale","paragraphs":["A naming pattern is easier to keep than a naming rule. One workable pattern is verb, object, context: Check heading styles in long reports, Spot inconsistent dates in invoices. A learner scanning a list can tell at once whether the item matches their problem, and an administrator adding a new item has a template to follow.","Avoid names that depend on knowledge only the author has, such as internal project codes or version nicknames. If a title needs an explanation, it needs a rewrite."]},
      {"type":"checklist","heading":"Signs your structure is failing","items":["People ask colleagues where something is instead of looking in the library.","Two materials give conflicting advice on the same topic.","Most items sit in a single catch-all group.","Learners open a material, then immediately leave it.","Nobody can say who last reviewed a given item."]},
    ],
    faqs: [
      {"q":"Who should decide the structure?","a":"Ideally the learning administrator with input from a few managers and a newcomer, since each notices different problems."},
      { q: "How many categories should I have?", a: "Few enough that a person can scan them at a glance. Start small and split a group only when it becomes hard to browse." },
      { q: "Should materials be reorganised often?", a: "Review the structure when your standards or assessments change, not on a fixed whim." },
    ],
    related: ["learning-material-library", "keeping-materials-current", "targeted-learning-materials"],
  },
  {
    slug: "learning-paths",
    title: "Learning paths",
    h1: "Learning paths: an ordered route from gap to confidence",
    seoTitle: "Learning Paths for Mistake Finding Skills",
    description:
      "Learn how Zorfly learning paths arrange materials into an ordered journey, so employees know what to study next and managers can follow their progress.",
    eyebrow: "Learning paths",
    lead:
      "A learning path arranges materials into a sequence. Rather than a pile of resources, the learner gets a clear route with a beginning, a middle and a point where they can show what they have learned.",
    audience: "Learning administrators and managers who assign structured training",
    intent: "Understand what a learning path is and what it adds beyond a material library",
    source: "verified",
    layout: "feature",
    blocks: [
      {
        type: "text",
        heading: "From a shelf of materials to a journey",
        paragraphs: [
          "The material library holds resources. A learning path puts some of them in order. That order matters because skills build on each other: it is easier to spot subtle formatting inconsistencies once you can already recognise obvious spelling slips.",
          "Paths are part of the learning area alongside graded learning tests, practice mode and individual progress tracking. Together they let a company move a person from a finding in an assessment through study and practice to evidence of improvement.",
        ],
      },
      {
        type: "cards",
        heading: "What a path gives you",
        items: [
          { title: "Clarity for the learner", body: "People see what to do next instead of choosing from a long list." },
          { title: "Consistency for the company", body: "Everyone who needs the same skill follows the same route, which makes results easier to compare fairly." },
          { title: "Natural checkpoints", body: "Graded learning tests can mark the points where a learner shows they are ready to continue." },
          { title: "Visibility", body: "Progress tracking lets managers see how far along each person is." },
        ],
      },
      {
        type: "steps",
        heading: "How a path is typically used",
        steps: [
          { title: "A path is built", body: "An administrator selects materials from the library and arranges them in a sensible order." },
          { title: "It is assigned", body: "The path goes to the employees who need it, for example because of a gap an assessment exposed or because they are new." },
          { title: "The learner works through it", body: "They study, practise and take graded learning tests along the way." },
          { title: "Progress is followed", body: "Individual progress tracking shows where each person is." },
          { title: "Outcome is confirmed", body: "A reassessment or retake shows whether the path made a difference." },
        ],
      },
      {
        type: "callout",
        heading: "Paths are set by people",
        body: "A learning path is a route that your company designs. Zorfly does not claim to rearrange it automatically for each learner. If you want help thinking about structure, see the page on designing a learning path.",
      },
      {"type":"text","heading":"Paths and the assessment loop","paragraphs":["A path is most useful when it is tied to something you can observe. If an assessment shows that several people overlook formatting inconsistencies, a path on formatting gives them a shared route and gives the company a shared question to ask afterwards: did the next assessment look different?","Because paths are made of library materials, improving a material improves every path that uses it. That is a reason to keep the library tidy before you build many paths on top of it."]},
      {"type":"cards","heading":"Questions to answer before you create a path","items":[{"title":"Who is it for?","body":"New starters, people with a specific gap, or everyone in a role."},{"title":"What should change?","body":"Describe the behaviour you hope to see, in plain words, not a number."},{"title":"How will you know?","body":"Choose a checkpoint, a retake or a review conversation in advance."},{"title":"Who owns it?","body":"Name the person who will keep it current and answer learner questions."}]},
    ],
    faqs: [
      { q: "Can the same material appear in more than one path?", a: "Materials live in the library, so you can reuse them to support different routes." },
      { q: "Do I need a path for every gap?", a: "No. Some gaps may be addressed by a single targeted material. Use a path when a skill benefits from a sequence." },
      { q: "Can managers see who has finished a path?", a: "Individual progress tracking is designed to show how learning is advancing for each person." },
    ],
    related: ["designing-a-learning-path", "learning-material-library", "graded-learning-tests", "learning-path-examples"],
    cta: { label: "Read how to design a path", href: "/learning/designing-a-learning-path" },
  },
  {
    slug: "designing-a-learning-path",
    title: "Designing a learning path",
    h1: "How to design a learning path that people finish",
    seoTitle: "How to Design a Learning Path That Works",
    description:
      "General guidance on designing a learning path: choosing a goal, sequencing materials, placing checkpoints and keeping the route short enough to complete.",
    eyebrow: "Guidance",
    lead:
      "The best learning paths are short, purposeful and honest about what they teach. This advice is general practice you can apply when building paths in Zorfly.",
    audience: "Learning designers and managers creating a path for the first time",
    intent: "Learn how to structure a learning path well",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "steps",
        heading: "A design sequence",
        intro: "Work through these in order. Each answer shapes the next.",
        steps: [
          { title: "State one goal", body: "Write a single sentence describing what the learner should be able to do at the end, such as reliably catching inconsistent formatting in a long document. If you need the word and twice, you probably have two paths." },
          { title: "Identify the starting point", body: "Decide who the path is for. A new hire and a long-serving colleague with one weak area need different routes." },
          { title: "Choose the fewest materials that will do the job", body: "Pick from your library only what directly supports the goal. Extra material is a reason for people to drop out." },
          { title: "Put them in a learning order", body: "Move from recognition to application: first what the mistake looks like, then why it matters, then practice finding it in realistic content." },
          { title: "Place checkpoints", body: "Add a graded learning test where a learner should demonstrate understanding before moving on." },
          { title: "Finish with practice", body: "End with rehearsal in practice mode so the first realistic attempt is not a high-stakes assessment." },
        ],
      },
      {
        type: "text",
        heading: "Common design mistakes",
        paragraphs: [
          "The most frequent problem is length. A path that tries to cover every possible error becomes a course, and courses are hard to finish alongside normal work. Split broad ambitions into several small paths, each with its own goal.",
          "The second problem is passive material only. Reading about attention to detail does little unless the learner also looks for real errors. Make sure the path includes active tasks as well as reading.",
          "The third is ignoring the learner's perspective. Ask someone who has not seen the content to try the path and tell you where they got lost or bored.",
        ],
      },
      {
        type: "checklist",
        heading: "Before you assign it",
        items: [
          "The goal is one clear sentence.",
          "Every material earns its place in the sequence.",
          "A first-time learner can follow the order without help.",
          "There is at least one checkpoint and one chance to practise.",
          "Someone besides the author has tried it.",
          "You know how you will judge whether it worked.",
        ],
      },
      {
        type: "callout",
        heading: "Connect it to an outcome",
        body: "Decide up front how you will confirm improvement, for example through a retake of a relevant assessment. See the guidance page on measuring learning outcomes for ideas that do not rely on invented figures.",
      },
      {"type":"text","heading":"Worked thinking: balancing breadth and depth","paragraphs":["Designers often struggle with how much to include. A useful test is to imagine the learner has only a short window between their normal tasks. Anything that cannot be absorbed in that kind of window should be split out or cut. Depth belongs in a follow-on path, not in the first one.","Also consider variety. Mixing a short explanation, a worked example and a practical exercise keeps attention better than three documents of the same kind. The learning area supports materials, graded tests and practice mode, so you can alternate between reading and doing."]},
    ],
    faqs: [
      {"q":"Can I change a path after people have started?","a":"That is a company decision. Prefer small corrections and tell learners what changed so they do not repeat work unnecessarily."},
      { q: "How long should a path be?", a: "As short as it can be while still reaching the goal. Your own learners and workload should decide, not a fixed rule." },
      { q: "Should paths be mandatory?", a: "That is a company decision. Mandatory paths suit essential standards; optional ones suit growth." },
    ],
    related: ["learning-paths", "learning-path-examples", "graded-learning-tests", "measuring-learning-outcomes"],
  },
  {
    slug: "graded-learning-tests",
    title: "Graded learning tests",
    h1: "Graded learning tests that check what the material taught",
    seoTitle: "Graded Learning Tests Inside Learning Paths",
    description:
      "Graded learning tests in Zorfly give a scored check on whether learners absorbed their materials, separate from formal assessments and useful as path checkpoints.",
    eyebrow: "Graded tests",
    lead:
      "A graded learning test sits inside the learning journey. It checks understanding of the material just studied and gives both learner and manager a clear signal.",
    audience: "Learning administrators and managers who want evidence of understanding",
    intent: "Understand what graded learning tests are and how they differ from assessments",
    source: "verified",
    layout: "feature",
    blocks: [
      {
        type: "text",
        heading: "A test that belongs to learning",
        paragraphs: [
          "Zorfly's learning area includes graded learning tests. They are part of the learning journey rather than the formal assessment process. Their purpose is to find out whether the person has understood what they studied, and to give a graded result that can be followed alongside other learning activity.",
          "This is different from an assessment you might use for certification or recruitment. A learning test is closer to a checkpoint: it tells everyone whether it is sensible to move on or whether a topic needs another look.",
        ],
      },
      {
        type: "table",
        heading: "Learning tests and assessments compared",
        columns: ["Aspect", "Graded learning test", "Assessment"],
        rows: [
          ["Main purpose", "Check understanding during learning", "Measure capability, which may feed certification or hiring"],
          ["Where it sits", "Inside the learning area", "In the assessment area, built from the shared question bank"],
          ["Typical moment", "After studying material", "Scheduled or assigned by the company"],
          ["Result use", "Decide whether to move on or revisit", "Reviewed, reported and possibly certified"],
        ],
      },
      {
        type: "cards",
        heading: "Why graded checks help",
        items: [
          { title: "Prevents false progress", body: "Opening a material is not the same as understanding it. A graded check gives evidence beyond attendance." },
          { title: "Guides next steps", body: "A weak result tells the learner and manager which topic to revisit before going further." },
          { title: "Builds confidence", body: "A good result is concrete reassurance before a formal assessment." },
          { title: "Feeds progress tracking", body: "Results contribute to the individual picture of how learning is advancing." },
        ],
      },
      {
        type: "text",
        heading: "Using them well",
        paragraphs: [
          "Place a learning test where a decision genuinely depends on it, typically at the end of a section of a path. Too many tests make learning feel like constant examination; too few leave you guessing.",
          "Tell learners the purpose in advance. If the test is a safe checkpoint, say so, and encourage them to use the result to focus their efforts. How a result is used, including any thresholds, is for your company to decide.",
        ],
      },
      {"type":"text","heading":"Writing a good learning test","paragraphs":["A learning test should check the specific thing the material taught, not general knowledge. If the material explained how to spot inconsistent capitalisation, the test should present content with inconsistent capitalisation and ask the learner to find it. Questions that reward reading the title alone give a false signal.","Keep wording unambiguous and make sure each item has one defensible answer. Ask a colleague who has not seen the material to try the test; if they can pass without studying, the test is too easy to be useful."]},
      {"type":"checklist","heading":"Before you place a learning test","items":["It checks one clearly stated learning goal.","The material it covers has been studied just before.","The learner knows what the result will be used for.","Someone has reviewed the answers for fairness.","You have decided what happens after a weak result, such as revisiting the material."]},
    ],
    faqs: [
      { q: "Are graded learning tests proctored?", a: "Proctoring controls are described for Zorfly assessments. Contact us to discuss how you want to handle learning tests." },
      { q: "Do they replace formal assessments?", a: "No. They check learning along the way. Formal assessments remain the way to measure capability for reporting or certification." },
      { q: "Where do they fit in a path?", a: "Typically as checkpoints after a group of materials." },
    ],
    related: ["learning-paths", "practice-mode", "individual-progress-tracking", "retakes-after-learning"],
  },
  {
    slug: "practice-mode",
    title: "Practice mode",
    h1: "Practice mode: rehearse mistake finding before it counts",
    seoTitle: "Practice Mode for Mistake Finding Skills",
    description:
      "Zorfly practice mode lets employees rehearse spotting errors in a lower-pressure setting before a real assessment, building skill and confidence at their own pace.",
    eyebrow: "Practice mode",
    lead:
      "Spotting mistakes is a skill, and skills improve with repetition. Practice mode gives employees a place to try without the stakes of a formal assessment.",
    audience: "Employees preparing for assessments and managers who want them ready",
    intent: "Understand what practice mode is and when to use it",
    source: "verified",
    layout: "usecase",
    blocks: [
      {
        type: "text",
        heading: "Why practice matters for this skill",
        paragraphs: [
          "Reading about attention to detail is very different from doing it. Finding a transposed word in a dense paragraph, or noticing an inconsistent format in a table, requires trained eyes. The only way to train them is to look for real errors repeatedly.",
          "Practice mode is the part of Zorfly Learning designed for that. It sits alongside the material library, learning paths, graded learning tests and individual progress tracking, giving employees a way to rehearse before the real thing.",
        ],
      },
      {
        type: "cards",
        heading: "Situations where practice helps",
        items: [
          { title: "Before a first assessment", body: "New employees can become familiar with the style of exercise so the format itself does not cause stress." },
          { title: "After a weak result", body: "Someone who missed a certain kind of error can rehearse it deliberately while the lesson is fresh." },
          { title: "Ahead of a retake", body: "Practising between attempts gives a retake a better chance of showing real improvement." },
          { title: "Keeping skills sharp", body: "Experienced staff can use practice to stay alert to details they might otherwise skim over." },
        ],
      },
      {
        type: "steps",
        heading: "A routine for effective practice",
        steps: [
          { title: "Study first", body: "Review the relevant material so you know what you are looking for." },
          { title: "Practise a little, often", body: "Short, regular sessions build observation habits better than one long push." },
          { title: "Review misses", body: "When you miss an error, work out why. Was it hidden in a long passage? Did it look plausible? That reflection is where most of the learning happens." },
          { title: "Return to the material", body: "If a pattern of misses appears, go back to the related learning material before trying again." },
        ],
      },
      {
        type: "callout",
        heading: "Practice is a safe space",
        body: "Managers can encourage practice by making clear that it is meant for learning rather than judgement. The way your company treats practice activity is up to you, so say plainly how it will and will not be used.",
      },
      {"type":"text","heading":"Building a practice habit","paragraphs":["Practice works best when it is regular and short rather than a single long session. Encourage employees to rehearse after each new material, and again shortly before a real assessment. Spacing the attempts is generally more effective than cramming, which is a widely accepted principle of learning rather than a Zorfly claim.","Managers can help by protecting time for practice. If it only happens after hours it will quietly be skipped. Treat it as part of the job of getting better at spotting errors."]},
      {"type":"cards","heading":"Ways to get more from a practice session","items":[{"title":"Slow down first","body":"Accuracy matters more than speed while the habit is forming."},{"title":"Review misses","body":"When an error is missed, work out why: was it unfamiliar, or simply overlooked?"},{"title":"Vary the content","body":"Rehearse across grammar, spelling, formatting and detail, not only your favourite type."},{"title":"Reflect briefly","body":"A couple of notes on what tripped you up help the next session."}]},
    ],
    faqs: [
      {"q":"Does practice count towards a formal result?","a":"Practice is intended as lower-pressure rehearsal. Contact us to discuss how you want to use it alongside formal assessments."},
      { q: "Is practice mode the same as an assessment?", a: "No. It is a learning feature for rehearsal, separate from formal assessments." },
      { q: "Does practice affect a person's assessment result?", a: "Practice is for rehearsal. How your company uses practice activity in reviews is for you to decide and communicate." },
      { q: "What kinds of errors can be practised?", a: "Practice supports the same mistake finding focus as the platform: grammatical, spelling, formatting and attention-to-detail mistakes." },
    ],
    related: ["graded-learning-tests", "learning-for-mistake-finding-skills", "retakes-after-learning", "employee-view-of-learning"],
  },
  {
    slug: "individual-progress-tracking",
    title: "Individual progress tracking",
    h1: "Individual progress tracking for every learner",
    seoTitle: "Individual Learning Progress Tracking",
    description:
      "See how Zorfly individual progress tracking records each learner's journey through materials, paths and graded tests so managers and employees know where they stand.",
    eyebrow: "Progress tracking",
    lead:
      "Training only works if you can see it happening. Individual progress tracking gives each learner, and the people supporting them, a clear picture of how learning is advancing.",
    audience: "Managers, HR teams and employees who follow training activity",
    intent: "Understand what progress tracking provides and how to use it",
    source: "verified",
    layout: "feature",
    blocks: [
      {
        type: "text",
        heading: "A record for each person",
        paragraphs: [
          "Zorfly Learning includes individual progress tracking. Rather than treating a training programme as a single group number, it keeps track at the level of the person: what they have been given, how far through they are and how they have done on graded learning tests.",
          "That level of detail is what makes follow-up possible. A manager who sees that one person has stalled can have a useful conversation; a manager who only sees an overall impression cannot.",
        ],
      },
      {
        type: "checklist",
        heading: "What progress tracking helps you answer",
        items: [
          "Has this person started the learning they were assigned?",
          "Where in the path are they now?",
          "How did they do on graded learning tests along the way?",
          "Is someone waiting on a retake after completing learning?",
          "Who may need encouragement or a different approach?",
          "Is a particular path proving hard for many people?",
        ],
      },
      {
        type: "cards",
        heading: "Who benefits",
        items: [
          { title: "Employees", body: "They can see what they have done and what remains, which keeps effort visible and motivating." },
          { title: "Managers", body: "They can support their team with timely nudges instead of discovering problems at the deadline." },
          { title: "Learning administrators", body: "They can spot paths that need improvement because many learners stall in the same place." },
          { title: "HR and leadership", body: "They get evidence of training activity that can sit alongside reporting." },
        ],
      },
      {
        type: "callout",
        heading: "Use progress data kindly",
        body: "Progress records are most useful when people trust them. Explain who can see what, and use the information to help learners rather than to catch them out. Visibility follows the role- and permission-based access your company configures.",
      },
      {
        type: "text",
        heading: "Turning tracking into action",
        paragraphs: [
          "Decide a rhythm for looking at progress, such as a brief weekly check for managers. Without a habit, tracking becomes a feature nobody opens.",
          "Pair progress with conversation. A short chat about what is difficult often tells you more than any figure, and it often reveals that the issue is time or priorities rather than ability.",
        ],
      },
      {"type":"text","heading":"Reading progress sensibly","paragraphs":["A progress record is a conversation starter, not a verdict. Someone who has stalled may be overloaded, confused by a material, or waiting on something outside their control. Ask before assuming a lack of effort.","It also helps to look at the sequence of results over time rather than a single data point. A person who struggled on an early graded test and improved later is showing the learning is working, even though the first result looked weak."]},
      {"type":"checklist","heading":"Good habits for people who view progress","items":["Check in regularly rather than only when something goes wrong.","Share what you see with the learner so nothing feels hidden.","Respect role- and permission-based access: look only at what you need.","Treat records as private to the people involved.","Use progress to offer help first and set expectations second."]},
    ],
    faqs: [
      { q: "Is progress tracking per person or per group?", a: "It is designed for individual learners, which can then be considered across a team." },
      { q: "Who can see an individual's progress?", a: "Access is governed by roles and permissions that your company sets." },
      { q: "Does tracking connect to reports?", a: "Zorfly offers reporting across the platform. See the learning and reporting page for how the two fit together." },
    ],
    related: ["manager-view-of-learning-progress", "employee-view-of-learning", "learning-and-reporting", "graded-learning-tests"],
  },
  {
    slug: "capability-gap-identification",
    title: "Capability gap identification",
    h1: "Finding capability gaps with mistake finding assessments",
    seoTitle: "Capability Gap Identification from Assessments",
    description:
      "Learn how assessment results reveal specific capability gaps in spotting errors, and how those gaps decide which employees need which learning materials.",
    eyebrow: "Capability gaps",
    lead:
      "A single overall score hides the useful detail. Capability gap identification looks at which kinds of mistakes a person tends to miss so that learning can be aimed precisely.",
    audience: "L&D leads and managers who want training to be targeted",
    intent: "Understand how gaps are identified and why it matters for learning",
    source: "verified",
    layout: "workflow",
    blocks: [
      {
        type: "text",
        heading: "Beyond the overall result",
        paragraphs: [
          "Two people can achieve a similar overall result for very different reasons. One may catch every spelling slip but overlook formatting inconsistencies; the other may be the reverse. Treating them the same wastes time for both.",
          "Zorfly highlights specific capability gaps, which helps deliver targeted learning materials to the right employees. Because the platform is designed around mistake finding, the categories of interest are the ones you would expect: grammatical, spelling, formatting and attention-to-detail errors.",
        ],
      },
      {
        type: "steps",
        heading: "From result to gap",
        steps: [
          { title: "Run the assessment", body: "Assign a test built from the shared question bank. Automated scoring handles the marking." },
          { title: "Review the results", body: "Look at what the person missed, not only how many items they missed." },
          { title: "Look for patterns", body: "A single miss may be noise. Repeated misses of the same kind indicate a gap." },
          { title: "Name the gap", body: "Describe it plainly, for example difficulty noticing inconsistent formatting across a document." },
          { title: "Choose the response", body: "Match the gap to materials, a path or practice. See targeted learning materials for the next step." },
        ],
      },
      {
        type: "cards",
        heading: "Reading results fairly",
        items: [
          { title: "Consider the format", body: "Some people find image-based exercises harder than document-based ones. A gap in one format may not mean a gap everywhere." },
          { title: "Look for consistency", body: "Patterns across more than one assessment are stronger evidence than a single attempt." },
          { title: "Account for context", body: "Time pressure, an unfamiliar task type or an off day can influence a result." },
          { title: "Involve the person", body: "Ask the employee whether the finding matches their own experience." },
        ],
      },
      {
        type: "callout",
        heading: "Gaps are not verdicts",
        body: "A capability gap describes what to work on next. It is not a judgement of someone's worth or potential, and it should not be presented as one.",
      },
      {"type":"text","heading":"Reading results without over-reading them","paragraphs":["A gap is a pattern, not a single miss. One missed spelling error might be a bad moment; the same kind of miss across several questions starts to look like a real gap. Look for repetition before deciding that someone needs a path.","Also consider the format. Some people find errors easily in text but struggle in images or videos, because the formats Zorfly supports, from multiple choice to practical exercises on documents, images and videos, ask for different kinds of attention. A gap may belong to a format, not a topic."]},
      {"type":"checklist","heading":"Questions to ask of a result","items":["Which error types were missed more than once?","Did the misses cluster in one format?","Was the content unfamiliar to the person's role?","Could the question itself have been unclear?","Would a single material fix this, or does it need a path?"]},
    ],
    faqs: [
      {"q":"Should every gap lead to a path?","a":"Not necessarily. Small gaps may only need one targeted material and some practice."},
      { q: "Does Zorfly decide the gap automatically?", a: "The platform highlights specific capability gaps from assessments. People at your company decide how to respond and which learning to assign." },
      { q: "How many assessments are needed to see a pattern?", a: "There is no fixed number. Treat repeated misses of the same kind as stronger evidence than a single result." },
    ],
    related: ["targeted-learning-materials", "assessment-to-learning-workflow", "learning-after-failed-assessment", "learning-for-mistake-finding-skills"],
  },
  {
    slug: "targeted-learning-materials",
    title: "Targeted learning materials",
    h1: "Targeted learning materials for the right employees",
    seoTitle: "Targeted Learning Materials from Assessments",
    description:
      "Find out how Zorfly links capability gaps to targeted learning materials, so each employee studies what their own assessment results show they need.",
    eyebrow: "Targeting",
    lead:
      "Sending everyone to the same course is easy and mostly wasteful. Targeted learning materials match what people study to what their results show they need.",
    audience: "Learning administrators and managers who assign training",
    intent: "Understand how learning is targeted at individuals",
    source: "verified",
    layout: "usecase",
    blocks: [
      {
        type: "text",
        heading: "The problem with one-size-fits-all training",
        paragraphs: [
          "When every employee receives the same training, people who already do well sit through content they do not need, and people with real gaps receive too little of what would help. Everyone loses time and motivation drops.",
          "Zorfly addresses this by connecting assessments and learning. When specific capability gaps are highlighted, that information helps deliver targeted learning materials to the right employees.",
        ],
      },
      {
        type: "table",
        heading: "Broad training versus targeted learning",
        columns: ["Consideration", "Broad training", "Targeted learning"],
        rows: [
          ["Who gets the material", "Everyone", "Employees whose results point to a related gap"],
          ["Relevance to the learner", "Mixed", "Directly tied to their own findings"],
          ["Time cost", "Spent by all", "Spent where it is likely to help"],
          ["Motivation", "Often low", "Easier to explain why it matters to each person"],
        ],
      },
      {
        type: "steps",
        heading: "Making targeting work",
        steps: [
          { title: "Map gaps to materials", body: "For each kind of mistake you assess, decide which materials in your library address it." },
          { title: "Check coverage", body: "Where a gap has no material, add one. A finding with nothing to follow it is frustrating." },
          { title: "Assign with a reason", body: "Tell the employee which finding led to the assignment so it feels relevant rather than arbitrary." },
          { title: "Follow up", body: "Use progress tracking and a retake to see whether the material helped." },
        ],
      },
      {
        type: "callout",
        heading: "Targeting is not automatic personalisation",
        body: "Zorfly highlights gaps and helps deliver materials to the right people. It does not claim to build adaptive lessons or rewrite content for each learner. Your team chooses what the materials are and which ones address which gaps.",
      },
      {"type":"text","heading":"Making targeting work in practice","paragraphs":["Targeting depends on a link between the way you describe gaps and the way you describe materials. If your assessments distinguish formatting from spelling and your library does the same, the match is easy to see. If the two use different vocabulary, people have to guess.","Start with your most common gaps and make sure each has at least one clear material. Resist the temptation to cover every conceivable case at launch; extend the library as new gaps appear in results."]},
      {"type":"steps","heading":"A simple targeting routine","steps":[{"title":"Review results","body":"Note the gaps that recur across individuals."},{"title":"Match to materials","body":"Pick the library item that addresses each gap most directly."},{"title":"Assign with a reason","body":"Tell the employee why this material was chosen for them."},{"title":"Follow up","body":"Check progress and confirm the gap closed on the next assessment."}]},
      {"type":"callout","heading":"Targeting is a choice, not a guess","body":"The platform highlights capability gaps to help deliver targeted learning materials. Deciding which material answers which gap remains a judgement for your company."},
    ],
    faqs: [
      { q: "Can one employee receive several targeted materials?", a: "Yes, if their results reveal more than one gap, you can address each with suitable materials or a path." },
      { q: "What if no material fits the gap?", a: "Add one to the library. The organising and keeping-current guidance pages offer advice on doing this well." },
      { q: "Do employees see why a material was assigned?", a: "That depends on how you communicate it. Explaining the reason is good practice." },
    ],
    related: ["capability-gap-identification", "learning-material-library", "assessment-to-learning-workflow", "employee-view-of-learning"],
  },
  {
    slug: "assessment-to-learning-workflow",
    title: "Assessment-to-learning workflow",
    h1: "The assessment-to-learning workflow, step by step",
    seoTitle: "Assessment to Learning Workflow in Zorfly",
    description:
      "Follow the full loop from running a mistake finding assessment to assigning learning, practising, retaking and confirming improvement with Zorfly.",
    eyebrow: "Workflow",
    lead:
      "The most valuable thing Zorfly does is close the loop. This page walks through the whole cycle, from first assessment to confirmed improvement.",
    audience: "L&D leads and managers designing a repeatable improvement cycle",
    intent: "See the end-to-end process connecting assessment results to learning",
    source: "verified",
    layout: "workflow",
    blocks: [
      {
        type: "steps",
        heading: "The cycle",
        intro: "Each step uses a different part of the platform, but the person experiences it as one continuous journey.",
        steps: [
          { title: "1. Assign an assessment", body: "Choose or build a test from the shared question bank and assign it, or schedule it for a set time. Proctoring and anti-cheating controls can be used where integrity matters." },
          { title: "2. Score automatically", body: "Automated scoring produces a result without manual marking, which keeps the cycle fast." },
          { title: "3. Review and identify gaps", body: "Reviewers examine results and note the specific capability gaps that appear." },
          { title: "4. Deliver targeted learning", body: "Materials or a learning path are assigned to the employees whose results indicate a related gap." },
          { title: "5. Study, practise and check", body: "Employees work through materials, rehearse in practice mode and complete graded learning tests." },
          { title: "6. Track progress", body: "Managers and learners follow individual progress as it develops." },
          { title: "7. Reassess", body: "A retake shows whether the learning has changed the result." },
          { title: "8. Report and recognise", body: "Results can feed reporting and, where your company uses them, certifications." },
        ],
      },
      {
        type: "text",
        heading: "Where people get stuck",
        paragraphs: [
          "The most common break in the cycle is between steps three and four. Results are reviewed, everybody agrees there is a gap, and then nothing is assigned. Decide in advance who is responsible for assigning learning and how soon after an assessment it should happen.",
          "The second common break is between steps six and seven. Learning is finished but nobody schedules the retake, so improvement is never confirmed. Build the reassessment into the plan from the start.",
        ],
      },
      {
        type: "checklist",
        heading: "Roles to agree before you start",
        items: [
          "Who builds and assigns assessments.",
          "Who reviews results and names the gaps.",
          "Who assigns learning and how quickly.",
          "Who follows up with learners who stall.",
          "Who schedules the retake and reviews the outcome.",
        ],
      },
      {
        type: "callout",
        heading: "Keep the loop short",
        body: "The shorter the gap between a result and the first learning step, the more relevant the result still feels to the person. Aim to make the next step obvious as soon as results are reviewed.",
      },
      {"type":"text","heading":"Where the loop most often breaks","paragraphs":["In practice the loop tends to break at the handover. Results arrive, but nobody owns the next step, so months pass before learning is assigned. Decide in advance who reviews results and how quickly they should act.","The second weak point is the return to assessment. Without a planned retake the loop never closes, and the company cannot say whether learning helped. Put the retake in the calendar when you assign the learning."]},
      {"type":"checklist","heading":"Owners to name for each stage","items":["Who runs the assessment and chooses its content.","Who reviews results and identifies gaps.","Who assigns materials or a path.","Who supports learners and answers questions.","Who schedules and reviews the retake."]},
    ],
    faqs: [
      {"q":"How often should the loop run?","a":"That depends on your business. Many companies align it with onboarding, standards changes or an annual review cycle."},
      { q: "Does the whole cycle have to be used?", a: "No. You can adopt parts of it. The cycle shows how the parts connect when used together." },
      { q: "Can steps be scheduled?", a: "Zorfly supports scheduled assessments and automated reminders, which help keep the cycle moving." },
    ],
    related: ["capability-gap-identification", "targeted-learning-materials", "retakes-after-learning", "building-a-training-programme"],
    cta: { label: "Plan your first cycle", href: "/learning/learning-getting-started-checklist" },
  },
  {
    slug: "learning-for-new-hires",
    title: "Learning for new hires",
    h1: "Learning for new hires: a strong start with your standards",
    seoTitle: "Onboarding Learning for New Hires | Zorfly",
    description:
      "Use Zorfly learning to help new hires absorb your quality standards: structured paths, practice before assessment and clear progress for their managers.",
    eyebrow: "New hires",
    lead:
      "The first weeks shape habits. A structured learning route helps new hires understand your standards for accuracy before small errors turn into routine.",
    audience: "HR teams and managers onboarding new employees",
    intent: "Learn how to use learning features during onboarding",
    source: "verified",
    layout: "usecase",
    blocks: [
      {
        type: "text",
        heading: "Why onboarding is the right moment",
        paragraphs: [
          "New hires are motivated, curious and not yet set in their ways. They also do not know what your company considers an error. A document that looks fine to a newcomer may break house formatting rules, or use phrasing that your clients dislike.",
          "Zorfly Learning gives you a way to put those expectations into a structured route using the material library, learning paths, graded learning tests, practice mode and individual progress tracking. Where you also recruit through Zorfly, the same platform can carry a person from application to onboarding, though learning stands on its own as well.",
        ],
      },
      {
        type: "steps",
        heading: "A new hire route",
        steps: [
          { title: "Assign a foundations path", body: "Collect the materials that describe your standards for grammar, spelling, formatting and care with details, in an order a newcomer can follow." },
          { title: "Offer practice early", body: "Let new starters rehearse in practice mode so the first formal assessment is not their first encounter with the format." },
          { title: "Use graded checks as milestones", body: "Learning tests along the path show whether the standards have landed." },
          { title: "Assess when ready", body: "Run an assessment once the path is complete to find any remaining gaps." },
          { title: "Follow up with targeted learning", body: "Where gaps appear, assign targeted materials rather than repeating the entire path." },
        ],
      },
      {
        type: "cards",
        heading: "Tips for managers",
        items: [
          { title: "Protect the time", body: "Learning that competes with a full workload will lose. Plan time for it explicitly in the first weeks." },
          { title: "Check in on progress", body: "Individual progress tracking lets you see early if someone is struggling to start." },
          { title: "Explain the why", body: "People engage more when they understand how accuracy matters to the team and customers." },
          { title: "Welcome questions", body: "Newcomers often discover gaps in your own documentation. Treat that as useful feedback." },
        ],
      },
      {
        type: "callout",
        heading: "Illustrative example",
        body: "A company asks all new starters to complete a foundations path on formatting standards, then take a short assessment. One new starter does well on spelling but misses layout inconsistencies, so they receive a targeted material on layout and a chance to retake. This is an illustration only, not a customer story.",
      },
      {"type":"text","heading":"Planning the first weeks","paragraphs":["New hires are absorbing a great deal at once, so avoid loading them with everything on day one. Introduce your standards for accuracy early, then add practice as they settle in. A short, well-chosen path is more effective than a long one that competes with learning the job itself.","Pair the learning with a conversation. A manager who explains why accuracy matters in this business gives the materials meaning that a document alone cannot."]},
      {"type":"steps","heading":"A gentle onboarding sequence","steps":[{"title":"Welcome and expectations","body":"Explain how the company thinks about accuracy and why."},{"title":"Core materials","body":"Assign the essential guidance for the person's role."},{"title":"Practice","body":"Encourage practice mode before any formal assessment."},{"title":"First check-in","body":"Review progress together and adjust the route."}]},
      {"type":"callout","heading":"Keep it supportive","body":"A new hire who feels examined too early may disengage. Present early checks as a way to focus help, not as a pass or fail judgement."},
    ],
    faqs: [
      { q: "Do new hires need a different path from existing staff?", a: "Often yes. A foundations path suits newcomers; existing staff with a single gap may only need a targeted material." },
      { q: "Can onboarding learning be tracked?", a: "Yes, individual progress tracking shows how each person is advancing." },
    ],
    related: ["learning-paths", "practice-mode", "individual-progress-tracking", "building-a-training-programme"],
  },
  {
    slug: "learning-for-mistake-finding-skills",
    title: "Learning for mistake finding skills",
    h1: "Learning to find mistakes: building the skill itself",
    seoTitle: "Learning Mistake Finding Skills at Work",
    description:
      "How to build mistake finding skills at work: what the skill involves, how to practise grammar, spelling, formatting and detail checks, and how Zorfly supports it.",
    eyebrow: "Skill building",
    lead:
      "Finding mistakes is a learnable skill, not a talent some people simply have. Here is how the skill breaks down and how to support it with the learning tools in Zorfly.",
    audience: "Employees, managers and learning designers building proofreading and checking habits",
    intent: "Understand how to develop mistake finding ability through learning",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "What the skill really involves",
        paragraphs: [
          "Mistake finding combines knowing the rule, noticing a deviation and being willing to slow down. Zorfly is designed around tests that evaluate common workplace errors: grammatical, spelling, formatting and attention-to-detail mistakes. Each draws on a slightly different habit.",
          "Everything below is general advice about building the skill. It is not a claim about how any Zorfly feature works internally, though practice mode, graded learning tests and learning paths are natural places to apply it.",
        ],
      },
      {
        type: "cards",
        heading: "Four strands of the skill",
        items: [
          { title: "Grammar", body: "Requires knowing the conventions your organisation follows and reading sentences as they are written, not as you expect them to be." },
          { title: "Spelling", body: "Depends on slowing down, since the brain automatically corrects familiar words. Names and technical terms are common traps." },
          { title: "Formatting", body: "Means noticing inconsistency: different heading styles, uneven spacing, mixed date patterns or misaligned elements." },
          { title: "Attention to detail", body: "Covers everything else, such as numbers that do not match, a missing item or an instruction that contradicts another." },
        ],
      },
      {
        type: "checklist",
        heading: "Habits that improve accuracy",
        items: [
          "Read slowly and deliberately, at least once, with the sole aim of finding errors.",
          "Check one type of error at a time rather than everything at once.",
          "Look at the structure of a document before its content.",
          "Verify names, numbers and dates against a source.",
          "Take a short break before a final check if time allows.",
          "Keep a personal list of the mistakes you tend to miss.",
        ],
      },
      {
        type: "steps",
        heading: "Building the skill over time",
        steps: [
          { title: "Learn the standards", body: "Study the relevant materials so you know what correct looks like." },
          { title: "Rehearse deliberately", body: "Use practice mode to look for real errors in realistic content." },
          { title: "Check understanding", body: "Complete graded learning tests to confirm that the standards have stuck." },
          { title: "Reflect on misses", body: "Note what kinds of errors escaped you and why." },
          { title: "Reassess", body: "Use an assessment or retake to see whether the skill has improved." },
        ],
      },
      {"type":"text","heading":"Habits that sharpen detection","paragraphs":["Experienced proofreaders rely on a few habits: reading slowly, changing the way they view content, and checking one type of error at a time. These are general practices, not Zorfly features, but the learning area is a good place to rehearse them.","Fatigue is a genuine factor. Detection drops when people work for long stretches without a break, so encourage short, focused sessions and a rest before reviewing important material."]},
      {"type":"checklist","heading":"Habits worth teaching","items":["Check one error type per pass: spelling, then grammar, then formatting.","Read content aloud or in a different order to break the autopilot habit.","Compare similar items side by side to catch inconsistency.","Take breaks between long reviews.","Keep a personal list of mistakes you tend to miss."]},
    ],
    faqs: [
      {"q":"Can anyone improve at this?","a":"General experience suggests yes, with deliberate practice and feedback. Results vary by person."},
      { q: "Can everyone improve at spotting mistakes?", a: "Most people can improve with structured practice and good habits, though how much and how quickly varies by person." },
      { q: "Is speed or accuracy more important?", a: "That depends on the role. Decide what your work needs and communicate it to learners." },
    ],
    related: ["practice-mode", "capability-gap-identification", "graded-learning-tests", "learning-after-failed-assessment"],
  },
  {
    slug: "learning-after-failed-assessment",
    title: "Learning after a failed assessment",
    h1: "What to do when someone does not pass an assessment",
    seoTitle: "Learning Support After a Failed Assessment",
    description:
      "A constructive approach to a failed assessment: understand the gap, assign targeted learning, give practice time and plan a fair retake with Zorfly.",
    eyebrow: "After a fail",
    lead:
      "A failed assessment is information, not an ending. The response in the next few days decides whether the person improves or simply loses confidence.",
    audience: "Managers and HR teams supporting employees who did not pass",
    intent: "Know how to respond constructively to an unsuccessful result",
    source: "verified",
    layout: "usecase",
    blocks: [
      {
        type: "text",
        heading: "Start with the right tone",
        paragraphs: [
          "People who do not pass often already feel disappointed. The way your company responds should make the next step clear and practical. Zorfly's design supports this: assessment results highlight specific capability gaps, which helps deliver targeted learning materials to the right employees.",
          "What counts as passing, and what happens after a result, are decisions your company makes when configuring assessments. This page covers the learning side of that response.",
        ],
      },
      {
        type: "steps",
        heading: "A constructive response",
        steps: [
          { title: "Review the result together", body: "Go through what was missed, not just the score. Make sure the person understands the pattern." },
          { title: "Check for non-ability causes", body: "Was it an unfamiliar format, a rushed session or a technical issue? Rule those out before assuming a skills problem." },
          { title: "Assign targeted materials", body: "Choose materials or a learning path related to the identified gap rather than repeating everything." },
          { title: "Offer practice", body: "Encourage use of practice mode so they can rehearse the type of error they missed." },
          { title: "Agree a retake plan", body: "Set a realistic point at which they will try again. See retakes after learning for guidance." },
          { title: "Follow progress", body: "Use individual progress tracking to check in along the way." },
        ],
      },
      {
        type: "table",
        heading: "Helpful and unhelpful responses",
        columns: ["Helpful", "Unhelpful"],
        rows: [
          ["Specific feedback on which error types were missed", "Only sharing a score"],
          ["Targeted study tied to the gap", "Assigning a long generic course"],
          ["A clear timeline for a retake", "Leaving the next step undefined"],
          ["Encouraging practice without stakes", "Treating every attempt as a verdict"],
        ],
      },
      {
        type: "callout",
        heading: "Keep it fair and consistent",
        body: "Apply the same process to everyone in a similar situation. Consistent handling protects trust and makes your results easier to defend if questions arise.",
      },
      {"type":"text","heading":"The first conversation","paragraphs":["How the result is delivered matters as much as the result. Start with what the person did well, describe the gap in specific terms, and agree the next step together. Vague feedback such as be more careful gives a person nothing to act on.","Give time. Someone who is asked to complete a path and retake within days may feel set up to fail again. Agree a realistic window that fits their workload."]},
      {"type":"checklist","heading":"What a constructive response includes","items":["A specific description of the capability gap.","One or two targeted materials, not a long reading list.","Time to practise before the retake.","A named person to ask for help.","A date for the retake that the learner agrees is fair."]},
    ],
    faqs: [
      {"q":"Should a failed result affect someone's standing?","a":"That is a company policy decision. Fairness is easier when the response is built around support and a planned retake."},
      { q: "Should the person redo the same learning they already completed?", a: "Not necessarily. Focus on the gap the result identified rather than repeating everything." },
      { q: "How soon should learning be assigned?", a: "As soon as practical after results are reviewed, while the assessment is still fresh." },
      { q: "Is a retake always allowed?", a: "Zorfly supports retakes. Whether and when you allow them is your company's policy." },
    ],
    related: ["capability-gap-identification", "retakes-after-learning", "targeted-learning-materials", "practice-mode"],
  },
  {
    slug: "retakes-after-learning",
    title: "Retakes after learning",
    h1: "Retakes after learning: confirming that it worked",
    seoTitle: "Retakes After Learning: Confirm Improvement",
    description:
      "How to plan assessment retakes after learning: timing, preparation and fair review, so a second attempt shows real improvement rather than guesswork.",
    eyebrow: "Retakes",
    lead:
      "Learning only proves its worth when the result changes. A well-planned retake closes the loop and shows whether the effort paid off.",
    audience: "Managers and learning administrators who plan reassessment",
    intent: "Learn how to run retakes after learning sensibly",
    source: "verified",
    layout: "workflow",
    blocks: [
      {
        type: "text",
        heading: "Why retakes belong in the plan",
        paragraphs: [
          "Retakes are part of Zorfly's assessment capabilities. In a learning context they have a specific job: demonstrating whether study and practice have addressed the gap that was identified. Without a retake you know the person has completed activities, but not whether their ability to find mistakes has changed.",
          "Decisions about how retakes are allowed and how they are treated in results are made by your company. This page offers a way of thinking about them rather than a description of fixed rules.",
        ],
      },
      {
        type: "steps",
        heading: "Planning a retake",
        steps: [
          { title: "Confirm learning is complete", body: "Check progress tracking to see that the assigned materials and graded learning tests are finished." },
          { title: "Make sure practice has happened", body: "A retake is better after rehearsal in practice mode." },
          { title: "Choose the timing", body: "Allow enough time for the learning to settle, but not so long that motivation fades. Scheduled assessments and reminders can help." },
          { title: "Prepare the person", body: "Remind them what the retake covers and how it will be used." },
          { title: "Take the retake", body: "The assessment runs with whatever scoring and proctoring controls your company has chosen." },
          { title: "Review the result", body: "Compare the findings with the original gaps and record the outcome." },
        ],
      },
      {
        type: "cards",
        heading: "Interpreting the second result",
        items: [
          { title: "Improved", body: "Recognise the progress, update the person's record and decide whether any further targeted learning is needed." },
          { title: "Mixed", body: "Some gaps closed while others remain. Assign focused follow-up for what is left." },
          { title: "Unchanged", body: "Examine whether the materials were right, whether the person had enough time and whether a different approach is needed." },
        ],
      },
      {
        type: "callout",
        heading: "Do not assume the person is the problem",
        body: "If many people retake without improvement on the same topic, review the learning material first. The fault may lie with the content or the path rather than the learners.",
      },
      {"type":"text","heading":"Making the second attempt meaningful","paragraphs":["If the retake repeats the first assessment exactly, a learner may succeed by remembering answers. Consider whether the retake should draw different questions on the same skills so that it measures capability, not memory. The shared question bank and test builder are where that choice is made.","Review the result in context too. A modest improvement from a much weaker start may be real progress, even if a target is not yet met."]},
      {"type":"checklist","heading":"Retake planning points","items":["Allow enough time between the first attempt and the retake.","Confirm the learner finished the assigned materials.","Decide in advance whether questions will be the same or different.","Explain how the result will be used.","Agree what happens if the gap remains."]},
      {"type":"cards","heading":"Handling the possible outcomes","items":[{"title":"Clear improvement","body":"Acknowledge it, and consider whether the person is ready to help colleagues or move to a more advanced path."},{"title":"Partial improvement","body":"Look at which error types are still being missed and assign one more focused material rather than repeating everything."},{"title":"No change","body":"Ask whether the materials suited the person, whether practice time was real, or whether the format is the obstacle."},{"title":"Decline","body":"Check for external factors such as workload or the testing conditions before drawing conclusions."}]},
    ],
    faqs: [
      { q: "Is the retake the same test?", a: "How you construct a retake from the shared question bank is for your assessment team to decide." },
      { q: "How many retakes should be allowed?", a: "Zorfly does not prescribe a number here. Set a policy that suits your standards and communicate it clearly." },
    ],
    related: ["learning-after-failed-assessment", "practice-mode", "individual-progress-tracking", "measuring-learning-outcomes"],
  },
  {
    slug: "manager-view-of-learning-progress",
    title: "Manager view of learning progress",
    h1: "How managers can follow and support learning progress",
    seoTitle: "Manager View of Learning Progress in Zorfly",
    description:
      "How managers use Zorfly progress tracking to follow their team's learning, spot people who need help and hold supportive conversations at the right time.",
    eyebrow: "Managers",
    lead:
      "Managers are closest to the daily reality of their teams. Seeing learning progress helps them offer support early and keep training from slipping behind real work.",
    audience: "Team leaders and department managers",
    intent: "Understand how managers can use learning progress information",
    source: "verified",
    layout: "usecase",
    blocks: [
      {
        type: "text",
        heading: "What a manager needs to know",
        paragraphs: [
          "A manager does not need every detail of the platform. They need to know who has been given learning, who has started, who is progressing and who may be stuck. Zorfly's individual progress tracking is built to provide that per-person picture.",
          "What each manager sees is determined by role- and permission-based access, so your company can decide how much of a team's learning activity is visible and to whom.",
        ],
      },
      {
        type: "checklist",
        heading: "A weekly manager routine",
        items: [
          "Review who has started their assigned learning and who has not.",
          "Note anyone whose progress has paused and plan a brief check-in.",
          "Look at graded learning test outcomes for signs a topic needs revisiting.",
          "Confirm that anyone who has finished learning has a retake planned.",
          "Pass patterns back to the learning administrator, such as a path many people find difficult.",
        ],
      },
      {
        type: "cards",
        heading: "Conversations that help",
        items: [
          { title: "With someone who has not started", body: "Ask what is in the way. It is often workload or unclear priority rather than reluctance." },
          { title: "With someone who is stuck", body: "Ask which part is hard and whether they need different material, more practice or protected time." },
          { title: "With someone who has finished", body: "Acknowledge the effort, discuss what they learned and agree on the next step, such as a retake." },
          { title: "With a high performer", body: "Ask what would stretch them and whether they could help peers." },
        ],
      },
      {
        type: "callout",
        heading: "Support, do not surveil",
        body: "Progress data is a conversation starter. Teams that feel monitored tend to click through material rather than learn from it. Be open about what managers can see and why.",
      },
      {"type":"text","heading":"Turning progress into support","paragraphs":["Seeing progress is only useful if it prompts action. A manager who notices that someone has not started an assigned path can ask whether the material is unclear, whether workload is the issue, or whether the person needs encouragement.","Keep the tone supportive. People who feel monitored for the sake of it tend to rush through content, while people who feel supported tend to engage."]},
      {"type":"steps","heading":"A light-touch routine for managers","steps":[{"title":"Look at progress","body":"Check each team member's learning progress on a regular rhythm."},{"title":"Spot who is stuck","body":"Notice anyone who has stalled or struggled on a graded test."},{"title":"Talk first","body":"Have a short, friendly conversation before drawing conclusions."},{"title":"Remove blockers","body":"Adjust workload, clarify materials or arrange practice time."},{"title":"Recognise improvement","body":"Acknowledge progress so effort feels worthwhile."}]},
      {"type":"checklist","heading":"Respect the boundaries","items":["Look only at what your role and permissions allow.","Do not compare individuals publicly.","Keep conversations about learning separate from unrelated discipline."]},
      {"type":"callout","heading":"A note on tone","body":"Progress data is a tool for support. Managers who open every conversation with the numbers tend to hear defensiveness; managers who open with a question about what is getting in the way tend to hear the real reason, which is usually fixable."},
    ],
    faqs: [
      { q: "Can a manager see another team's learners?", a: "That depends on the roles and permissions your company sets up." },
      { q: "Can managers assign learning?", a: "Who may assign learning is determined by your configured roles and permissions." },
    ],
    related: ["individual-progress-tracking", "employee-view-of-learning", "learning-and-reporting", "learning-after-failed-assessment"],
  },
  {
    slug: "employee-view-of-learning",
    title: "Employee view of learning",
    h1: "Learning from the employee's side",
    seoTitle: "Employee View of Learning: What to Expect",
    description:
      "What learning looks like for an employee in Zorfly: assigned materials, learning paths, practice mode, graded tests and visible progress, plus study tips.",
    eyebrow: "Employees",
    lead:
      "Training works best when the person doing it understands what is expected and why. This page describes the learning experience from the employee's point of view.",
    audience: "Employees taking part in learning and the managers preparing them",
    intent: "Know what learning feels like for the learner and how to get the most from it",
    source: "verified",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "What you will encounter",
        paragraphs: [
          "As an employee you may be given learning because of a capability gap an assessment highlighted, because you are new, or because your company wants everyone to hold a shared standard. The learning area includes materials from your company's library, learning paths, graded learning tests, practice mode and a record of your own progress.",
          "You log in through the Zorfly app, and what you see depends on the permissions your company has granted. The experience is built around mistake finding: grammatical, spelling, formatting and attention-to-detail errors.",
        ],
      },
      {
        type: "steps",
        heading: "A typical journey",
        steps: [
          { title: "You are assigned learning", body: "This might be a single targeted material or a full learning path." },
          { title: "You study", body: "Work through the materials in the suggested order." },
          { title: "You practise", body: "Use practice mode to try finding errors without the pressure of a formal assessment." },
          { title: "You check your understanding", body: "Graded learning tests show how well the material has stuck." },
          { title: "You see your progress", body: "Your own record shows what you have completed and what remains." },
          { title: "You reassess", body: "A retake shows how far you have come." },
        ],
      },
      {
        type: "checklist",
        heading: "Getting the most from it",
        items: [
          "Ask your manager why the learning was assigned to you.",
          "Set aside regular short blocks of time rather than waiting for a quiet day.",
          "Use practice mode more than once, especially before a retake.",
          "Note which kinds of errors you miss most often.",
          "Raise it early if material is unclear or out of date.",
          "Tell your manager if workload is preventing you from progressing.",
        ],
      },
      {
        type: "callout",
        heading: "Your results are a starting point",
        body: "A weak result shows where to focus next. It does not define your ability, and learning exists so that the next result can be better.",
      },
      {"type":"text","heading":"Getting the most from your learning","paragraphs":["If you are an employee, treat assigned learning as a way to make your own work easier. The materials target things your results suggested were worth a second look, so they should be directly relevant to what you do.","Block a short, regular time for study rather than waiting for a quiet day that never arrives. Use practice mode before any formal assessment, and note questions to ask your manager as you go."]},
      {"type":"checklist","heading":"Tips for learners","items":["Read the reason you were assigned each material.","Practise regularly in short sessions.","Use graded tests to focus your effort, not to judge yourself.","Ask for help early when something is unclear.","Check your progress and tell your manager when you finish."]},
    ],
    faqs: [
      {"q":"Who can see my progress?","a":"Visibility follows the roles and permissions your company sets, so managers and administrators with the right access can see it."},
      { q: "Can I practise before an assessment?", a: "Yes, practice mode is available as part of Zorfly Learning for rehearsal." },
      { q: "Can I see my own progress?", a: "Individual progress tracking is designed so learners can follow how their learning is advancing, within the permissions your company configures." },
      { q: "Who do I ask if a material is confusing?", a: "Start with your manager or your company's learning administrator." },
    ],
    related: ["practice-mode", "individual-progress-tracking", "targeted-learning-materials", "manager-view-of-learning-progress"],
  },
  {
    slug: "learning-and-certifications",
    title: "Learning and certifications",
    h1: "Connecting learning to certifications",
    seoTitle: "Learning and Certifications: How They Connect",
    description:
      "How learning prepares employees for Zorfly certifications: study, practice and graded checks lead into a certifying assessment and a clear record of capability.",
    eyebrow: "Certifications",
    lead:
      "Certification is easier to take seriously when people have a fair route to prepare for it. Learning provides that route.",
    audience: "L&D leads and HR teams running certification programmes",
    intent: "Understand how learning supports certification",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "text",
        heading: "Two parts of one story",
        paragraphs: [
          "Zorfly supports scheduled assessments and certifications, with certificates among its reporting outputs. Learning does not replace them. It prepares people for them, and it gives a company somewhere to send those who are not yet ready.",
          "The criteria for certifying someone, such as which assessment counts and what result is needed, are set by your company. This page describes how learning can sit around those decisions.",
        ],
      },
      {
        type: "table",
        heading: "Where learning supports a certification journey",
        columns: ["Stage", "Learning contribution"],
        rows: [
          ["Before the certifying assessment", "Materials, paths and practice mode prepare employees so they are not meeting the format cold"],
          ["Readiness check", "Graded learning tests act as a lower-stakes signal of readiness"],
          ["After an unsuccessful attempt", "Targeted materials and further practice focus on the gap the result revealed"],
          ["Retake", "Learning completed beforehand gives the retake a fair chance to show improvement"],
          ["Maintaining standards", "Ongoing materials and scheduled assessments keep skills from fading"],
        ],
      },
      {
        type: "steps",
        heading: "Designing a certification-friendly route",
        steps: [
          { title: "Define what is being certified", body: "Be clear about the capability, for example reliable detection of formatting and spelling errors." },
          { title: "Build a preparation path", body: "Collect the materials, practice and learning checks that lead to that capability." },
          { title: "Communicate expectations", body: "Tell employees what the certification involves and how to prepare." },
          { title: "Schedule the certifying assessment", body: "Use scheduling and reminders so nobody misses it." },
          { title: "Support those who are not yet ready", body: "Offer targeted learning and a retake rather than a dead end." },
        ],
      },
      {
        type: "callout",
        heading: "Fairness first",
        body: "If a certificate carries consequences for someone's role, make sure the preparation route is available to everyone who is expected to earn it.",
      },
      {"type":"text","heading":"Why preparation matters","paragraphs":["Certification means more when candidates have had a fair chance to prepare. If people are certified without any route to study, the credential mostly reflects who happened to start with the right skills. Offering learning first shifts the focus to developing capability.","Zorfly supports certifications, scheduled assessments, automated reminders and certificates alongside learning. A company can therefore plan the whole sequence: learning, a scheduled assessment, and a certificate for those who succeed."]},
      {"type":"steps","heading":"Learning on the way to a certificate","steps":[{"title":"Announce the certification","body":"Explain what it covers and why it matters to the business."},{"title":"Assign preparation","body":"Give learners the relevant path and practice mode."},{"title":"Check readiness","body":"Use graded learning tests as informal confirmation."},{"title":"Schedule the assessment","body":"Use scheduling and reminders so nobody misses it."},{"title":"Review outcomes","body":"Look at results and support anyone who needs another attempt."}]},
      {"type":"callout","heading":"Keep certificate claims honest","body":"What a certificate means, and how long it is valid, is for your company to define. Zorfly does not state external accreditation or compliance standards for them."},
      {"type":"checklist","heading":"Questions to settle before you link learning to a certificate","items":["What capability should the certificate represent, in plain words?","Which paths and materials prepare people for it?","Is a retake allowed, and how soon?","Who reviews borderline results, and how?","How will people know their certificate status?"]},
    ],
    faqs: [
      { q: "Does completing learning award a certificate?", a: "Learning prepares people. Certification is tied to assessments and set up by your company." },
      { q: "Are certificates part of reporting?", a: "Certificates are listed among Zorfly's reporting outputs." },
    ],
    related: ["graded-learning-tests", "retakes-after-learning", "learning-and-reporting", "building-a-training-programme"],
    cta: { label: "Explore certifications and scheduling", href: "/certifications-scheduling" },
  },
  {
    slug: "learning-and-reporting",
    title: "Learning and reporting",
    h1: "Learning and reporting: showing that training is doing something",
    seoTitle: "Learning and Reporting for Training Teams",
    description:
      "How learning activity and assessment outcomes can feed Zorfly reporting so leaders can review training progress, share findings and discuss what to do next.",
    eyebrow: "Reporting",
    lead:
      "Training that cannot be shown is hard to defend. Connecting learning to reporting lets you review what is happening and share it with the right people.",
    audience: "HR leaders, L&D managers and executives who review training",
    intent: "Understand how learning relates to Zorfly reporting",
    source: "verified",
    layout: "feature",
    blocks: [
      {
        type: "text",
        heading: "Two sets of information",
        paragraphs: [
          "Learning generates a record of activity: who has been assigned what, how far they have progressed and how they did on graded learning tests. Assessments generate a record of capability. Reporting is where the two are brought into view for people who need an overview.",
          "Zorfly's reporting includes dashboards, analytics, scheduled report emails, data exports and certificates. Exactly which learning information appears in which report is something to confirm for your setup, so contact us to discuss what you need.",
        ],
      },
      {
        type: "cards",
        heading: "Reporting tools relevant to learning",
        items: [
          { title: "Dashboards", body: "A shared view for leaders who want to check on training without opening individual records." },
          { title: "Analytics", body: "A way to look for patterns, for example topics where many people find the learning difficult." },
          { title: "Scheduled report emails", body: "Regular updates delivered to stakeholders so progress does not depend on someone remembering to look." },
          { title: "Data exports", body: "Information that can be taken into your own review documents or other tools." },
          { title: "Certificates", body: "Formal recognition connected to certification outcomes." },
        ],
      },
      {
        type: "checklist",
        heading: "Questions good reporting should help answer",
        items: [
          "Is assigned learning being started and completed?",
          "Are certain paths or materials causing people to stall?",
          "After learning, is there evidence of improvement on retakes?",
          "Which kinds of mistakes remain the hardest across the organisation?",
          "Do some teams need more support than others?",
        ],
      },
      {
        type: "callout",
        heading: "Report honestly",
        body: "Present what the data shows, including disappointing results. Training reports that only celebrate completion hide the question that matters, which is whether skills have improved.",
      },
      {
        type: "text",
        heading: "Choosing an audience and rhythm",
        paragraphs: [
          "Different people need different views. An executive may want a short periodic summary, while a manager wants detail about their own team. Decide who receives what, and how often, before you set up scheduled emails.",
          "Access to reports follows the role- and permission-based model used across the platform, so you can keep sensitive individual detail limited to those who need it.",
        ],
      },
      {"type":"text","heading":"Questions reporting can help answer","paragraphs":["Reporting is most useful when you start with questions. Which topics do many people struggle with? Are people finishing the paths they were given? Did assessment outcomes shift after learning was introduced? Zorfly offers dashboards, analytics, scheduled report emails and data exports, so a company can review these in the way that suits it.","Be careful with interpretation. A change in results may have several causes, such as different questions or different groups of people. Present findings as indications to discuss, not proofs."]},
      {"type":"checklist","heading":"Sharing learning findings well","items":["Decide who needs the report before you build it.","Pair every chart with a short plain-language note.","Highlight themes, not names, when sharing widely.","Agree a regular rhythm for review.","Use findings to adjust materials as well as people."]},
    ],
    faqs: [
      { q: "Can reports be sent automatically?", a: "Scheduled report emails are part of Zorfly's reporting." },
      { q: "Can learning data be exported?", a: "Data exports are available as part of reporting. Confirm the learning data you need when planning." },
    ],
    related: ["individual-progress-tracking", "manager-view-of-learning-progress", "measuring-learning-outcomes", "learning-and-certifications"],
    cta: { label: "See reporting", href: "/reporting" },
  },
  {
    slug: "building-a-training-programme",
    title: "Building a training programme",
    h1: "How to build a training programme around mistake finding",
    seoTitle: "How to Build a Training Programme Step by Step",
    description:
      "General guidance for building a training programme: set goals, assess baseline skills, choose materials, assign learning, review progress and refine over time.",
    eyebrow: "Guidance",
    lead:
      "A programme is more than a list of courses. It is a repeatable cycle with an owner, a purpose and a way to learn from its own results.",
    audience: "L&D leads and HR managers planning a programme from scratch",
    intent: "Learn how to structure a training programme that lasts",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "steps",
        heading: "Phases of a programme",
        intro: "This is general practice. Zorfly's learning and assessment tools can support each phase, but the plan is yours.",
        steps: [
          { title: "Define the purpose", body: "Write down why you are doing this. Reduced rework, more consistent documents and fewer customer-facing errors are examples of real purposes. Avoid goals that cannot be observed." },
          { title: "Establish a baseline", body: "Use an assessment to see where people stand now. Without a starting point you cannot show change later." },
          { title: "Choose priorities", body: "You cannot fix everything at once. Pick the capability gaps that matter most to your business." },
          { title: "Prepare materials and paths", body: "Build or gather materials, then arrange them into short paths tied to those priorities." },
          { title: "Assign and support", body: "Give learning to the right people, protect time for it and brief their managers." },
          { title: "Review progress", body: "Check individual and overall progress regularly and adjust where learners stall." },
          { title: "Reassess and refine", body: "Retake assessments, compare with the baseline and improve materials based on what you find." },
        ],
      },
      {
        type: "table",
        heading: "Roles in a programme",
        columns: ["Role", "Main responsibility"],
        rows: [
          ["Programme owner", "Keeps purpose clear, sponsors the work and reports to leadership"],
          ["Learning administrator", "Maintains the material library and builds paths"],
          ["Assessment lead", "Builds and schedules assessments and reviews results"],
          ["Managers", "Support learners day to day and protect time for learning"],
          ["Employees", "Take part honestly and give feedback on what helps"],
        ],
      },
      {
        type: "text",
        heading: "Common reasons programmes fade",
        paragraphs: [
          "The first is lack of an owner. If nobody is responsible, the programme drifts after the initial launch. The second is lack of manager involvement; people take their cues from their direct manager, so if managers ignore learning, employees will too.",
          "The third is a failure to close the loop. Assessments are run, results are filed and nothing changes. The assessment-to-learning workflow page describes how to avoid that.",
          "Finally, many programmes grow too big too quickly. Start with one team and one or two priorities, learn from the experience and expand.",
        ],
      },
      {
        type: "callout",
        heading: "Start small",
        body: "A modest pilot with a clear baseline and a planned retake teaches you more than an ambitious launch you cannot measure.",
      },
      {"type":"text","heading":"Governance and ownership","paragraphs":["A programme needs an owner who is accountable for its purpose, not just its administration. Without one, materials go stale and nobody notices when the programme stops serving the business.","Decide who can change what. Zorfly uses role- and permission-based access, so you can separate people who build materials, people who assign them and people who only view results. Clear responsibilities prevent confusion and accidental edits."]},
      {"type":"checklist","heading":"Programme health questions","items":["Is there a named owner?","Is the purpose written down in one sentence?","Are materials reviewed on a schedule?","Do managers know their part?","Is there a rhythm for looking at results and changing course?"]},
    ],
    faqs: [
      { q: "How big should a first programme be?", a: "Small enough to manage properly. One team and a couple of priorities is a sensible start." },
      { q: "Do I need Zorfly to run a programme?", a: "No, the principles apply anywhere. Zorfly helps by linking assessments, learning, progress and reporting in one workspace." },
    ],
    related: ["assessment-to-learning-workflow", "learning-paths", "measuring-learning-outcomes", "learning-getting-started-checklist"],
  },
  {
    slug: "keeping-materials-current",
    title: "Keeping materials current",
    h1: "Keeping learning materials accurate and up to date",
    seoTitle: "How to Keep Learning Materials Up to Date",
    description:
      "Advice on keeping learning materials current: ownership, review routines, handling changed standards and retiring outdated guidance without confusing learners.",
    eyebrow: "Guidance",
    lead:
      "Outdated guidance does quiet damage. A mistake finding programme that teaches yesterday's standard will train people to find the wrong errors.",
    audience: "Learning administrators responsible for the library",
    intent: "Learn how to maintain materials over time",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "Why currency matters especially here",
        paragraphs: [
          "Mistake finding depends on a clear definition of correct. If your style guide changes, a brand format is updated or a naming convention is revised, materials that still describe the old rule will teach people to approve content that is now wrong, or to flag content that is now right.",
          "This page gives general maintenance advice that you can apply to the material library in Zorfly. The platform provides the shelf; keeping it accurate is a human responsibility.",
        ],
      },
      {
        type: "checklist",
        heading: "A maintenance routine",
        items: [
          "Give every material a named owner who is responsible for its accuracy.",
          "Schedule regular reviews and put them in someone's calendar.",
          "Trigger an immediate review whenever a standard or template changes.",
          "Check that assessment questions and learning materials agree with each other.",
          "Retire superseded materials clearly instead of leaving two versions side by side.",
          "Collect feedback from learners about anything confusing or out of date.",
        ],
      },
      {
        type: "steps",
        heading: "When a standard changes",
        steps: [
          { title: "Announce the change", body: "Make sure the programme owner and learning administrator hear about it first." },
          { title: "Find affected materials", body: "Search your library for anything that mentions the old rule." },
          { title: "Update or retire", body: "Revise what can be kept and remove what cannot." },
          { title: "Check related paths", body: "Review learning paths that include the changed materials, along with any graded checks." },
          { title: "Align assessments", body: "Make sure the questions your assessment team uses reflect the new standard too." },
          { title: "Tell learners", body: "Let people who recently studied the old version know what has changed." },
        ],
      },
      {
        type: "callout",
        heading: "Do not forget the questions",
        body: "A material that has been updated while a test still rewards the old answer creates confusion and unfair results. Keep learning and assessment content in step.",
      },
      {"type":"text","heading":"Triggers for review","paragraphs":["Beyond a regular calendar review, certain events should prompt an immediate check: a change to your style guide, a new product or document template, a recurring error that the materials did not address, or feedback from learners. Treat each as a reason to open the relevant material.","Keep a short change note on each item describing what was updated and why. It helps the next reviewer and shows learners that guidance is looked after."]},
      {"type":"steps","heading":"A review routine","steps":[{"title":"Assign an owner","body":"Every material has someone responsible for it."},{"title":"Set a review rhythm","body":"Choose a regular point at which owners confirm the material still holds."},{"title":"Update or retire","body":"Fix what is wrong and remove what is obsolete."},{"title":"Tell learners","body":"Mention significant changes so people re-read what matters."}]},
      {"type":"callout","heading":"Be careful with active learners","body":"If you change a material in the middle of a path, learners who already finished it may be unaware. Consider letting them know when a change affects their work."},
    ],
    faqs: [
      { q: "How often should materials be reviewed?", a: "It depends on how quickly your standards change. Review regularly and whenever a standard changes." },
      { q: "Should old materials be deleted?", a: "Retire what is wrong. Keep a record elsewhere if your company needs history." },
    ],
    related: ["learning-material-library", "organising-learning-materials", "learning-paths", "building-a-training-programme"],
  },
  {
    slug: "measuring-learning-outcomes",
    title: "Measuring learning outcomes",
    h1: "How to judge whether learning has worked",
    seoTitle: "Measuring Learning Outcomes Without Guesswork",
    description:
      "Guidance on measuring learning outcomes: choosing evidence, comparing before and after, using retakes and progress data and avoiding misleading numbers.",
    eyebrow: "Guidance",
    lead:
      "Completion is easy to count, but it does not tell you whether people got better. Here is how to think about evidence that actually matters.",
    audience: "L&D leads and managers who need to justify and improve training",
    intent: "Learn what evidence shows learning has worked",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "Activity is not outcome",
        paragraphs: [
          "It is tempting to report how many people opened a material or finished a path. Those are measures of activity. They show that learning was offered and taken, but not that skills changed.",
          "The outcome you care about is whether people now find the mistakes they used to miss. This guidance describes ways of gathering evidence for that, using the kinds of data Zorfly's assessments, learning tests, progress tracking and reporting can provide. It deliberately does not suggest benchmark figures, because the right standard depends on your own work.",
        ],
      },
      {
        type: "table",
        heading: "Types of evidence",
        columns: ["Evidence", "What it tells you", "Limit to keep in mind"],
        rows: [
          ["Progress and completion", "Whether learning is happening", "Says nothing about skill change"],
          ["Graded learning test results", "Whether material was understood at the time", "A checkpoint, not proof of lasting ability"],
          ["Retake compared with original assessment", "Whether the specific gap has narrowed", "Depends on how comparable the two assessments are"],
          ["Manager observation", "Whether work quality is changing", "Subjective, so gather it consistently"],
          ["Work quality indicators your company already uses", "Whether real output has improved", "Many factors besides learning affect them"],
        ],
      },
      {
        type: "steps",
        heading: "A simple approach",
        steps: [
          { title: "Decide what success looks like", body: "State the change you hope to see in plain words before the programme starts." },
          { title: "Record a baseline", body: "Use an assessment so you have a point to compare against." },
          { title: "Run the learning", body: "Track progress while it happens." },
          { title: "Reassess", body: "Retake a comparable assessment and compare with the baseline, topic by topic." },
          { title: "Combine with observation", body: "Ask managers whether the difference shows up in real work." },
          { title: "Act on what you find", body: "Improve materials and paths where outcomes were weaker than hoped." },
        ],
      },
      {
        type: "callout",
        heading: "Be careful with causes",
        body: "Improvement after learning does not prove the learning caused it, and a lack of improvement does not prove it failed. Treat the evidence as a guide to judgement rather than a verdict, and avoid quoting precise gains you cannot support.",
      },
      {"type":"text","heading":"Combining evidence","paragraphs":["No single measure tells the whole story. Retake results show capability, progress records show engagement, and manager observation shows whether work quality has changed. Looking at them together gives a more honest picture than any one alone.","Resist the urge to set targets before you know what is realistic. Observe for a while, discuss what you see, then decide what improvement would be meaningful in your context."]},
      {"type":"checklist","heading":"Evidence worth gathering","items":["Assessment results before and after learning.","Graded learning test outcomes along a path.","Progress records showing who completed what.","Manager observations of work quality.","Learner feedback on whether the materials helped."]},
    ],
    faqs: [
      {"q":"Is completion a good measure?","a":"It shows participation, not improvement. Pair it with retake results or other evidence of capability."},
      { q: "What target should we aim for?", a: "Set targets based on your own baseline and the standard your work requires. There is no universal figure." },
      { q: "Is completion rate useless?", a: "No, it shows whether learning is reaching people, but it should not be your only evidence." },
    ],
    related: ["retakes-after-learning", "learning-and-reporting", "building-a-training-programme", "individual-progress-tracking"],
  },
  {
    slug: "learning-path-examples",
    title: "Learning path examples",
    h1: "Learning path examples to adapt for your team",
    seoTitle: "Learning Path Examples for Mistake Finding",
    description:
      "Illustrative learning path examples for new hires, spelling, formatting and attention to detail. Ideas to adapt, with no figures and no claims of results.",
    eyebrow: "Examples",
    lead:
      "These sketches show how a company might shape learning paths around mistake finding. They are illustrative examples only, written to spark ideas rather than describe real customers.",
    audience: "Learning designers looking for starting points",
    intent: "See concrete, adaptable ideas for path structure",
    source: "general-guidance",
    layout: "usecase",
    blocks: [
      {
        type: "callout",
        heading: "Illustrative examples only",
        body: "Everything on this page is a hypothetical illustration. It does not describe any real company, outcome or built-in template. Treat each outline as a prompt for your own design, using your materials from the library.",
      },
      {
        type: "cards",
        heading: "Four illustrative path outlines",
        items: [
          { title: "Foundations for new starters", body: "Begin with an introduction to your standards, move to short materials on spelling and grammar, add a formatting section, include a graded learning test after each, and finish with practice mode." },
          { title: "Spelling and names", body: "Start with why familiar words slip past readers, add material on checking proper names and terminology, practise on realistic documents, and close with a checkpoint test." },
          { title: "Formatting consistency", body: "Show examples of inconsistent headings, spacing and date patterns, explain your house style, then rehearse spotting deviations in documents and images." },
          { title: "Attention to detail for reviewers", body: "Cover cross-checking numbers and instructions, teach a systematic reading method, practise on dense content and finish with a graded check." },
        ],
      },
      {
        type: "steps",
        heading: "Adapting an outline",
        steps: [
          { title: "Swap in your own materials", body: "Use the guides and examples that reflect your real standards." },
          { title: "Trim to the essentials", body: "If a step does not serve the goal, remove it." },
          { title: "Match to a gap", body: "Link the path to the kinds of errors your assessments have revealed." },
          { title: "Plan the retake", body: "Decide how and when improvement will be confirmed." },
        ],
      },
      {
        type: "text",
        heading: "An illustrative scenario",
        paragraphs: [
          "Imagine a team that produces customer-facing documents. An assessment shows that several people tend to miss inconsistent formatting but do well on spelling. Rather than a general course, the learning administrator assigns a short formatting path to those individuals only, adds practice time and plans a retake for a few weeks later. Others on the team continue as before.",
          "This scenario is invented to show the principle of targeting. It carries no results and should not be read as evidence of what any path achieves. The point is that the design follows the gap.",
        ],
      },
      {"type":"text","heading":"Adapting an example to your company","paragraphs":["Treat each example as a starting skeleton. Swap in your own materials, your own language and your own order. A path that works well for a legal team will not suit a marketing team, because the documents and standards differ.","Test your adapted path with one or two people before rolling it out widely, and keep it brief. These are illustrative examples only and make no claim about results."]},
      {"type":"table","heading":"Illustrative example: shape of a short path","columns":["Stage","Purpose","Typical content"],"rows":[["Recognise","See what the mistake looks like","A short explanation and examples"],["Understand","Know why it matters in your work","A note on consequences in your business"],["Apply","Find the mistake in realistic content","A practical exercise on documents or images"],["Confirm","Show understanding","A graded learning test"]]},
    ],
    faqs: [
      { q: "Does Zorfly provide ready-made paths?", a: "These examples are ideas for your own design. Paths are built by your company from your library." },
      { q: "Can I combine outlines?", a: "You can, but short focused paths are usually easier to finish than long combined ones." },
    ],
    related: ["learning-paths", "designing-a-learning-path", "learning-for-new-hires", "targeted-learning-materials"],
  },
  {
    slug: "learning-faqs",
    title: "Learning FAQs",
    h1: "Frequently asked questions about Zorfly Learning",
    seoTitle: "Zorfly Learning FAQs: Paths, Practice, Progress",
    description:
      "Answers to common questions about Zorfly Learning, including the material library, paths, graded tests, practice mode, progress tracking and assessment links.",
    eyebrow: "FAQs",
    lead:
      "Quick, honest answers to what people most often ask about the learning side of Zorfly. If your question is not here, contact us.",
    audience: "Anyone evaluating or starting with Zorfly Learning",
    intent: "Get fast answers about learning features and their limits",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "text",
        heading: "About this page",
        paragraphs: [
          "The answers below stay within what is known about Zorfly: it is multi-tenant SaaS for assessing, training and recruiting talent, designed as Mistake Finding Assessment Test software. Its learning area comprises a material library, learning paths, graded learning tests, practice mode and individual progress tracking.",
          "Where a detail depends on configuration or is not covered here, we say so rather than guess.",
        ],
      },
      {
        type: "cards",
        heading: "Quick reference",
        items: [
          { title: "What is in Learning?", body: "Material library, learning paths, graded learning tests, practice mode and individual progress tracking." },
          { title: "What links it to assessments?", body: "Highlighted capability gaps help deliver targeted learning materials to the right employees." },
          { title: "Who sees my data?", body: "Each company has an isolated workspace with database-level data isolation, and access within it is role and permission based." },
          { title: "Where do I log in?", body: "The app is at https://app.zorfly.com/log-in." },
        ],
      },
      {
        type: "callout",
        heading: "Limits worth stating",
        body: "Zorfly does not claim adaptive or AI-generated learning. Companies supply and organise their own materials. For anything not covered, please get in touch and we will discuss it.",
      },
      {
        type: "checklist",
        heading: "Where to read more",
        items: [
          "Learning material library for how materials are held.",
          "Learning paths and designing a learning path for sequencing.",
          "Assessment-to-learning workflow for the whole cycle.",
          "Measuring learning outcomes for evidence of improvement.",
          "Learning getting-started checklist for a first rollout.",
        ],
      },
      {"type":"text","heading":"How to use these answers","paragraphs":["These answers describe the verified shape of Zorfly Learning: a material library, learning paths, graded learning tests, practice mode and individual progress tracking, connected to assessment results. Where details depend on your setup, we say so rather than guess.","If you are deciding whether Zorfly fits your training needs, remember its focus. It is Mistake Finding Assessment Test software, and learning exists to turn the gaps found in assessments into targeted next steps. It is not trying to be a general course marketplace."]},
      {"type":"checklist","heading":"Topics people often ask about next","items":["How learning links to certifications and scheduled assessments.","How managers and employees see progress.","How to plan a first path.","Who can access what, under role-based access.","How data stays separate between companies."]},
    ],
    faqs: [
      {"q":"Is my company's learning content visible to other companies?","a":"No. Every company has a fully isolated workspace with database-level data isolation."},
      {"q":"Can I try it before committing?","a":"Contact us to discuss your needs and what a trial or demonstration could look like."},
      { q: "Is Zorfly a general learning management system?", a: "No. It is focused on mistake finding assessment, and its learning tools exist to help people improve on what assessments reveal." },
      { q: "Does Zorfly create learning content?", a: "No. Your company supplies and arranges the materials." },
      { q: "Does learning adapt automatically to each person?", a: "No such claim is made. Gaps are highlighted and materials can be targeted, but people decide what is assigned." },
      { q: "Can employees practise before an assessment?", a: "Yes, practice mode is part of Zorfly Learning." },
      { q: "Can managers follow progress?", a: "Individual progress tracking supports this, subject to the roles and permissions your company sets." },
    ],
    related: ["overview", "learning-paths", "practice-mode", "learning-getting-started-checklist"],
    cta: { label: "Ask us a question", href: "/company/contact" },
  },
  {
    slug: "learning-getting-started-checklist",
    title: "Learning getting-started checklist",
    h1: "A getting-started checklist for Zorfly Learning",
    seoTitle: "Learning Getting-Started Checklist for Teams",
    description:
      "A practical checklist for launching learning in Zorfly: decide goals and owners, build your library, create paths, brief managers and plan the first review.",
    eyebrow: "Checklist",
    lead:
      "Use this checklist to set up your first learning rollout without getting overwhelmed. Work through the sections in order, and tick off what applies to you.",
    audience: "Administrators and programme owners launching learning for the first time",
    intent: "Get a practical sequence for launching learning",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "checklist",
        heading: "1. Decide the basics",
        items: [
          "Write one sentence on why you are launching learning.",
          "Name a programme owner and a learning administrator.",
          "Choose one team and one or two priority error types to start with.",
          "Agree who can see individual progress and who can assign learning, then set roles and permissions to match.",
        ],
      },
      {
        type: "checklist",
        heading: "2. Know where you stand",
        items: [
          "Run a baseline mistake finding assessment from the question bank.",
          "Review results for patterns, not just totals.",
          "Write down the capability gaps you want to address first.",
        ],
      },
      {
        type: "checklist",
        heading: "3. Prepare materials",
        items: [
          "Gather existing guides, checklists and examples.",
          "Add trusted materials to the library with clear titles.",
          "Confirm each is accurate and has an owner.",
          "Match materials to the gaps you identified.",
        ],
      },
      {
        type: "checklist",
        heading: "4. Build and test a path",
        items: [
          "Create a short path with one clear goal.",
          "Add at least one graded learning test as a checkpoint.",
          "Include practice mode before any retake.",
          "Ask a colleague who did not build it to try it.",
        ],
      },
      {
        type: "steps",
        heading: "5. Launch and follow through",
        steps: [
          { title: "Brief managers", body: "Explain the purpose, what they will see and how to support learners." },
          { title: "Tell employees why", body: "Share the reason, the time they can expect to spend and how results will be used." },
          { title: "Assign learning", body: "Give each person the path or materials that suit their own gap." },
          { title: "Check progress regularly", body: "Look at individual progress on a set rhythm and follow up with anyone who is stuck." },
          { title: "Retake and review", body: "Reassess, compare with the baseline and improve the materials." },
        ],
      },
      {
        type: "callout",
        heading: "Need help planning?",
        body: "If you would like to talk through setup for your organisation, get in touch. Details such as plans, configuration and integrations are discussed with you directly.",
      },
      {"type":"text","heading":"Pacing your rollout","paragraphs":["It is tempting to build everything before announcing anything. A smaller launch is usually better: one team, one or two paths and a clear point for review. You learn what confuses people while the stakes are low, and you can improve before extending the rollout.","Plan a first review soon after launch. Look at what learners found useful, which materials were skipped and whether managers had what they needed."]},
      {"type":"checklist","heading":"Final checks before you launch","items":["Roles and permissions are set for administrators, managers and learners.","Learners know where to find their assigned materials.","Managers understand how to view progress.","A retake or reassessment is planned.","Someone owns feedback and updates after launch."]},
      {"type":"callout","heading":"Start small","body":"A modest first rollout that works is more persuasive than an ambitious one that overwhelms. Expand after you have seen how people respond."},
      {"type":"cards","heading":"Common first-rollout pitfalls","items":[{"title":"Too many paths at once","body":"Learners cannot tell which one matters. Launch with one or two."},{"title":"No retake planned","body":"Without a retake you cannot tell whether learning helped."},{"title":"Managers left out","body":"If managers are not briefed they cannot support their teams."},{"title":"Unreviewed materials","body":"Check that every material you launch with still reflects your current standards."}]},
    ],
    faqs: [
      { q: "How long should the first rollout take?", a: "That depends on your materials and team. Keep it small so you can learn from it." },
      { q: "Where do I sign in?", a: "Use the app login at https://app.zorfly.com/log-in." },
    ],
    related: ["building-a-training-programme", "learning-paths", "assessment-to-learning-workflow", "learning-faqs"],
    cta: { label: "Log in to the app", href: "https://app.zorfly.com/log-in" },
  },
];
