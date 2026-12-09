import type { PageContent } from "../types";

export const pages: PageContent[] = [
  {
    slug: "overview",
    title: "Question Bank and Test Builder",
    h1: "Question Bank and Test Builder for Mistake Finding Assessments",
    seoTitle: "Question Bank and Test Builder | Zorfly",
    description:
      "See how Zorfly's shared question bank and test builder work together to produce mistake finding assessments, from single questions to complete tests.",
    eyebrow: "Question bank and test builder",
    lead: "Every assessment in Zorfly starts with questions and ends with a test. The question bank holds the first, the test builder assembles the second.",
    audience: "Assessment owners, training managers, recruiters and HR teams evaluating Zorfly",
    intent: "Understand what the question bank and test builder are and how the topics in this section fit together",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "text",
        heading: "Two building blocks behind every assessment",
        paragraphs: [
          "Zorfly is Mistake Finding Assessment Test software. The tests it runs are meant to show whether people can spot grammatical, spelling, formatting and attention-to-detail mistakes in the kind of material they handle at work. Two components make that possible: the question bank and the test builder.",
          "The question bank is where questions live. Companies run assessments drawn from a shared question bank, so a question written once is available to build tests from rather than being retyped each time. The test builder is where those questions are selected and arranged into a test that can then be assigned, scored and reviewed.",
          "This section explains both components and the habits that keep them useful: how to organise questions, how to write each format well, how to review quality, and how to plan a test before it reaches anyone.",
        ],
      },
      {
        type: "cards",
        heading: "What this section covers",
        intro: "Each topic below has its own page. Start with the ones that match your current job.",
        items: [
          {
            title: "The shared question bank",
            body: "What it means to draw assessments from one shared pool, and why that matters for consistency.",
          },
          {
            title: "Writing questions",
            body: "Practical guidance for multiple-choice, image-based, document-based and video-based questions.",
          },
          {
            title: "Reviewing and reusing",
            body: "A quality review routine and ways to reuse questions across different tests without losing control.",
          },
          {
            title: "The test builder",
            body: "Overview, a step-by-step approach, mixing formats, planning structure and previewing before assignment.",
          },
          {
            title: "Use cases",
            body: "How the builder serves mistake finding, recruitment and learning tests.",
          },
          {
            title: "Long-term care",
            body: "Maintenance and governance advice so the bank stays accurate as your work and standards change.",
          },
        ],
      },
      {
        type: "table",
        heading: "Question bank versus test builder",
        columns: ["", "Question bank", "Test builder"],
        rows: [
          ["Purpose", "Stores the questions that assessments are drawn from", "Assembles chosen questions into a test"],
          ["Unit of work", "A single question", "A complete test"],
          ["Typical owner", "People who write and review content", "People who prepare assessments for assignment"],
          ["Feeds into", "The test builder", "Assignments, scoring, proctoring, results and reviews"],
        ],
      },
      {
        type: "checklist",
        heading: "A sensible order for a new team",
        items: [
          "Agree what kinds of mistakes your people actually need to catch in their work.",
          "Decide how questions will be organised before the first batch is written.",
          "Write a small set of questions in each format you expect to use.",
          "Have someone other than the author review them.",
          "Assemble a first test, preview it and fix whatever looks unclear.",
          "Assign it, look at results, and feed what you learn back into the bank.",
        ],
      },
      {
        type: "callout",
        heading: "Where the rest of the platform fits",
        body: "Tests built here go on to assignments, automated scoring, anti-cheating controls, webcam proctoring, retakes, results and reviews. Those topics have their own sections; this one stays focused on questions and test construction.",
      },
      {
        type: "text",
        heading: "How to read this section",
        paragraphs: [
          "The pages here are written to be used in any order. Those marked as guidance contain general good practice for authors and administrators and do not describe specific controls. Pages about formats and the test builder describe what Zorfly supports at the level of verified capability, and leave detailed settings to your own workspace.",
          "If you are new, a useful route is the shared question bank page, then the page on organisation, then the writing pages for the formats you expect to use. Administrators planning ownership may prefer to begin with governance. Whatever your route, the aim is the same: tests that measure the mistakes your people really need to catch, built from questions you trust.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need to use both the question bank and the test builder?",
        a: "In practice yes. Tests are built from questions held in the shared question bank, so the two work as a pair.",
      },
      {
        q: "Which question formats are supported?",
        a: "Formats range from multiple-choice to practical exercises such as identifying faults in images, documents or videos.",
      },
    ],
    related: ["shared-question-bank", "test-builder-overview", "question-bank-organisation", "question-bank-test-builder-faqs"],
    cta: { label: "Log in to Zorfly", href: "https://app.zorfly.com/log-in" },
  },
  {
    slug: "shared-question-bank",
    title: "Shared Question Bank",
    h1: "The Shared Question Bank Explained",
    seoTitle: "Shared Question Bank for Assessments | Zorfly",
    description:
      "Learn what a shared question bank means in Zorfly, why drawing assessments from one pool helps consistency, and how to get value from it.",
    eyebrow: "Question bank",
    lead: "Zorfly assessments are drawn from a shared question bank, so questions are written once and used wherever they are needed.",
    audience: "Assessment owners and content authors",
    intent: "Understand the shared question bank concept and its benefits",
    source: "verified",
    layout: "feature",
    blocks: [
      {
        type: "text",
        heading: "One pool, many assessments",
        paragraphs: [
          "A question bank is a central collection of assessment questions. In Zorfly, companies run assessments drawn from a shared question bank. Instead of each test carrying its own private copy of every question, tests pick from the same pool.",
          "For mistake finding work this matters. A question that tests whether someone can spot a misspelt product name, an inconsistent date format or a wrongly aligned table is useful in more than one context. Held in a shared pool, it can serve a new-starter test, a refresher and a recruitment exercise without being rewritten.",
          "Your workspace remains your own. Companies operate in fully isolated workspaces, with database-level data isolation for every company, so the material you build up is kept within your company's environment.",
        ],
      },
      {
        type: "cards",
        heading: "Why a shared bank helps",
        items: [
          {
            title: "Consistency",
            body: "When several tests draw on the same questions, people are measured against the same standard no matter which test they sit.",
          },
          {
            title: "Less duplication",
            body: "Authors do not recreate the same spelling or formatting exercise for every new test.",
          },
          {
            title: "Easier correction",
            body: "If a question turns out to be ambiguous, you have one place to look at it rather than hunting through many tests.",
          },
          {
            title: "Faster assembly",
            body: "Building a test becomes a matter of choosing from existing material and filling gaps, not starting from nothing.",
          },
        ],
      },
      {
        type: "steps",
        heading: "Getting the most from a shared bank",
        steps: [
          {
            title: "Treat each question as a reusable asset",
            body: "Write it so it makes sense without knowing which test it first appeared in. Avoid references to a particular campaign or date.",
          },
          {
            title: "Describe what it tests",
            body: "Be clear in your own working notes whether a question checks grammar, spelling, formatting or attention to detail.",
          },
          {
            title: "Keep naming and organisation tidy",
            body: "A bank that nobody can browse stops being shared in any useful sense. See the organisation guidance page.",
          },
          {
            title: "Review before you rely on it",
            body: "A question used in many tests multiplies the effect of any flaw. Quality review is worth the effort.",
          },
        ],
      },
      {
        type: "callout",
        heading: "A caution on reuse",
        body: "Sharing questions widely is efficient, but a question that has been seen many times by the same people becomes less informative. Balance reuse with refreshing the pool.",
      },
      {
        type: "text",
        heading: "A short illustrative scenario",
        paragraphs: [
          "Illustrative example: a training lead writes a document exercise containing a misspelt customer name and an inconsistent date format. Later, a quality manager wants a short check for the same type of error. Because the exercise already sits in the shared bank, it can be found and considered for the new test, instead of being written again with slightly different wording.",
          "The benefit is not only time. It is that two groups are now assessed against the same expectation of what a careful reader catches. That shared yardstick is the practical meaning of a shared bank, and it is why questions deserve the care you would give any standard document.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is the question bank shared between different companies?",
        a: "Each company works in a fully isolated workspace with database-level data isolation. Contact us if you want to discuss how content is handled for your situation.",
      },
      {
        q: "Can one question appear in several tests?",
        a: "Because tests are drawn from the shared bank, a question can serve more than one test. The reusing questions page covers how to do this sensibly.",
      },
    ],
    related: ["overview", "question-bank-organisation", "reusing-questions-across-tests", "question-quality-review"],
  },
  {
    slug: "question-bank-organisation",
    title: "Organising a Question Bank",
    h1: "How to Organise a Question Bank So People Can Find Things",
    seoTitle: "How to Organise a Question Bank: Practical Guide",
    description:
      "General guidance on organising an assessment question bank by skill, format and purpose so authors and test builders can find the right question quickly.",
    eyebrow: "Guidance",
    lead: "A bank only helps if people can find what is in it. These are general practices for keeping a question bank navigable as it grows.",
    audience: "Content authors and assessment administrators",
    intent: "Learn practical ways to structure and label questions",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "callout",
        heading: "About this page",
        body: "This is general advice on good practice. It does not describe specific Zorfly controls. Use whatever organising options your workspace provides and apply the principles below on top.",
      },
      {
        type: "text",
        heading: "Why organisation matters early",
        paragraphs: [
          "Question banks rarely become disorganised on purpose. They drift. One author writes questions for a new-starter test, another adds a batch for a recruitment exercise, and within months nobody is sure whether a question about invoice formatting already exists.",
          "Agreeing a simple structure before the first batch is written costs very little. Retrofitting one across hundreds of questions costs a great deal, and during that time test builders tend to write fresh questions rather than search, which creates the duplicates you were trying to avoid.",
        ],
      },
      {
        type: "cards",
        heading: "Useful ways to group questions",
        intro: "Pick the dimensions that match how your team thinks, and apply them consistently.",
        items: [
          {
            title: "By mistake type",
            body: "Grammar, spelling, formatting and attention to detail are the natural headline groups for mistake finding work.",
          },
          {
            title: "By format",
            body: "Multiple-choice, image-based, document-based and video-based questions need different handling when they are reviewed.",
          },
          {
            title: "By subject area",
            body: "Customer emails, contracts, spreadsheets, signage and product listings each have their own typical errors.",
          },
          {
            title: "By intended audience",
            body: "Questions pitched at new starters differ from those for experienced reviewers, so mark who each is meant for.",
          },
        ],
      },
      {
        type: "checklist",
        heading: "Habits that keep a bank tidy",
        items: [
          "Write a short, descriptive title for every question rather than leaving it generic.",
          "Record who wrote it and who reviewed it, using whatever notes your process allows.",
          "Search before you write, every time.",
          "Retire or revise questions instead of leaving doubtful ones in circulation.",
          "Agree one naming convention and write it down where authors will see it.",
          "Schedule a periodic tidy-up rather than waiting for a crisis.",
        ],
      },
      {
        type: "table",
        heading: "Example naming pattern (illustrative example)",
        intro: "A pattern like this is one option, not a requirement.",
        columns: ["Part", "Purpose", "Example wording"],
        rows: [
          ["Subject", "Where the content comes from", "Customer email"],
          ["Mistake type", "What is being tested", "Spelling"],
          ["Format", "How it is presented", "Image-based"],
          ["Short label", "What makes it distinct", "Misspelt greeting"],
        ],
      },
      {
        type: "text",
        heading: "Keeping the structure honest",
        paragraphs: [
          "Structures fail when they are too clever. If authors need to consult a manual before filing a question, they will file it wherever is quickest. Test your scheme by asking a new colleague to find three questions on a given topic. If they struggle, simplify.",
          "Review the structure when your work changes. A new product line, a new document type or a new role may justify an extra grouping, but resist adding one for a single question. Merge groups that overlap, and write down the rule for borderline cases so that two authors facing the same choice reach the same answer.",
        ],
      },
    ],
    faqs: [
      {
        q: "How many categories should we use?",
        a: "Fewer than you think. A handful of well-understood groupings is easier to maintain than an elaborate tree that authors apply inconsistently.",
      },
      {
        q: "Who should decide the structure?",
        a: "Ideally one accountable owner, after a short conversation with the people who write and build tests. The governance page covers ownership.",
      },
    ],
    related: ["shared-question-bank", "maintaining-a-question-bank", "question-bank-governance", "overview"],
  },
  {
    slug: "writing-multiple-choice-questions",
    title: "Writing Multiple-Choice Questions",
    h1: "How to Write Good Multiple-Choice Questions",
    seoTitle: "How to Write Multiple-Choice Questions That Work",
    description:
      "General guidance for writing clear multiple-choice questions for mistake finding assessments, including stems, answer options and common pitfalls.",
    eyebrow: "Guidance",
    lead: "Multiple-choice is the simplest format Zorfly supports and the easiest to get subtly wrong. These practices help your questions measure skill rather than reading tricks.",
    audience: "Question authors",
    intent: "Learn how to write fair, clear multiple-choice questions",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "Start with what you want to learn",
        paragraphs: [
          "Before writing a word, decide the single skill the question checks. For mistake finding, that might be recognising a subject and verb that do not agree, noticing an inconsistent capitalisation pattern, or catching a transposed figure in a short passage.",
          "A question that tries to test three things at once is hard to interpret afterwards. If someone answers wrongly you cannot tell why. One clear target per question keeps results meaningful.",
          "This page is general advice for authors. It does not describe specific limits or controls in the builder.",
        ],
      },
      {
        type: "steps",
        heading: "Writing a question in five moves",
        steps: [
          {
            title: "Draft the stem",
            body: "State the task plainly. For example, ask which sentence contains a spelling mistake, or what is wrong with a short piece of text.",
          },
          {
            title: "Write the correct answer first",
            body: "Settle the right answer so you are certain there is exactly one defensible choice.",
          },
          {
            title: "Add plausible alternatives",
            body: "Wrong options should reflect mistakes a real person might make or miss, not obviously absurd choices.",
          },
          {
            title: "Remove clues",
            body: "Check that the correct option is not longer, more detailed or differently styled than the others.",
          },
          {
            title: "Read it as a stranger",
            body: "Ask a colleague who did not write it to answer without explanation. Where they hesitate, revise.",
          },
        ],
      },
      {
        type: "checklist",
        heading: "Common pitfalls to avoid",
        items: [
          "Accidental errors in the question itself, which is especially embarrassing in a proofreading test.",
          "Double negatives in the stem.",
          "Options such as all of the above that reward guessing over knowledge.",
          "Two answers that are both arguably correct.",
          "Regional spelling or style differences that make the answer depend on convention rather than skill.",
          "Trivia that no one needs to know in their actual work.",
        ],
      },
      {
        type: "callout",
        heading: "Pick a spelling convention",
        body: "If your organisation writes in British English, make sure questions and answers consistently follow it. Otherwise a correct spelling in one dialect may be marked as a mistake in your own.",
      },
      {
        type: "text",
        heading: "Testing recognition honestly",
        paragraphs: [
          "A frequent weakness in mistake finding multiple-choice questions is that the wrong options are carelessly wrong. If a distractor contains an error nobody would make, it teaches nothing and lets weaker candidates eliminate it by luck. Build distractors from the slips people actually make: a plausible homophone, a near-correct punctuation mark, a date format that is valid but inconsistent with its neighbours.",
          "Finally, keep the stem short. The longer the text people must read to reach the real task, the more the question measures reading stamina. Put the content that carries the mistake in a short passage and keep the instruction to a single sentence.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is multiple-choice enough for a mistake finding test?",
        a: "It can be, but Zorfly also supports practical exercises where people identify faults in images, documents or videos. Mixing formats often gives a fuller picture.",
      },
      {
        q: "How many options should a question have?",
        a: "That is a design choice for your team. Use as many as you can make genuinely plausible and no more.",
      },
    ],
    related: ["question-quality-review", "mixing-question-formats", "writing-image-based-questions", "question-bank-organisation"],
  },
  {
    slug: "writing-image-based-questions",
    title: "Writing Image-Based Questions",
    h1: "Writing Image-Based Questions That Test Attention to Detail",
    seoTitle: "Writing Image-Based Questions for Fault Finding",
    description:
      "How to design image-based assessment questions where candidates identify faults in an image, with advice on choosing source material and defining the faults.",
    eyebrow: "Question formats",
    lead: "Image-based questions ask people to identify faults in a picture. They suit work where mistakes are visual: layout, signage, labels, screenshots and printed materials.",
    audience: "Question authors and assessment designers",
    intent: "Learn how to design image-based fault-finding questions",
    source: "verified",
    layout: "usecase",
    blocks: [
      {
        type: "text",
        heading: "When an image is the right format",
        paragraphs: [
          "Zorfly's formats range from multiple-choice to practical exercises, including identifying faults in images. An image question makes sense when the real task involves looking at something rather than reading plain text: a product label, a slide, a form layout, a screenshot of a web page or a printed notice.",
          "The format is well suited to formatting and attention-to-detail mistakes, such as misaligned elements, inconsistent fonts, wrong logos or a stray character in a heading. It lets people practise exactly the observation they need on the job.",
        ],
      },
      {
        type: "steps",
        heading: "Designing an image question",
        steps: [
          {
            title: "Choose realistic source material",
            body: "Use or recreate something that resembles what your people handle. Remove any confidential or personal information first.",
          },
          {
            title: "Decide the faults deliberately",
            body: "Introduce a known set of faults and write them down. You cannot score fairly if you are unsure what the image contains.",
          },
          {
            title: "Check there are no accidental extras",
            body: "Original imagery often contains unintended flaws. Review every part of the image so you are not penalising someone for noticing a real defect you missed.",
          },
          {
            title: "Write a clear instruction",
            body: "Tell candidates what they are looking for, such as formatting faults or spelling faults, so the task is unambiguous.",
          },
          {
            title: "Keep it legible",
            body: "If an image is too small or low-resolution to read comfortably, you are testing eyesight and screen size rather than attention to detail.",
          },
        ],
      },
      {
        type: "cards",
        heading: "Examples of faults to consider (illustrative examples)",
        items: [
          { title: "Typography", body: "A heading in a different typeface from its neighbours, or inconsistent capitalisation across a menu." },
          { title: "Alignment", body: "A logo or caption that sits slightly off from the rest of a layout." },
          { title: "Wording", body: "A misspelt word on a sign, or a label whose units do not match the text around it." },
          { title: "Consistency", body: "Two dates on the same document written in different formats." },
        ],
      },
      {
        type: "callout",
        heading: "Consider accessibility",
        body: "Think about whether the question can be answered by everyone who may sit it. Where a candidate might need adjustments, raise this with whoever administers your assessments rather than assuming the format suits all.",
      },
      {
        type: "text",
        heading: "Making the answer checkable",
        paragraphs: [
          "Think about how a response to an image question will be judged. If the task is to locate faults, you need a clear, agreed definition of each fault and where it is. Vague faults such as the design feels off cannot be scored fairly. Choose faults that two reviewers would independently agree on.",
          "It also helps to keep a clean reference version of each image alongside the faulty one in your own notes. When standards change, you can regenerate the exercise quickly, and when a reviewer questions a fault you can show exactly what the correct version looks like.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I use any image?",
        a: "Use material you have the right to use, with confidential or personal details removed. Zorfly does not decide that for you.",
      },
      {
        q: "How many faults should one image contain?",
        a: "That depends on your goal. Keep the number manageable and decide it before you write the question.",
      },
    ],
    related: ["writing-document-based-questions", "writing-video-based-questions", "mixing-question-formats", "question-quality-review"],
  },
  {
    slug: "writing-document-based-questions",
    title: "Writing Document-Based Questions",
    h1: "Writing Document-Based Questions for Proofreading Skills",
    seoTitle: "Writing Document-Based Assessment Questions",
    description:
      "Guidance on building document-based questions where candidates find errors in letters, reports and forms, covering realism, error planning and fairness.",
    eyebrow: "Question formats",
    lead: "Document-based questions put a realistic document in front of the candidate and ask them to find the mistakes. They are the closest match to everyday proofreading.",
    audience: "Question authors and subject experts",
    intent: "Learn to design document-based error-finding questions",
    source: "verified",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "Why documents feel like the real job",
        paragraphs: [
          "Zorfly supports practical exercises in which people identify faults in documents. For many roles that is exactly the daily task: reading a contract clause, a customer letter, a price list or an internal report and noticing what is wrong before it goes out.",
          "A good document question therefore feels like work, not like an exam. That realism is what gives the result meaning, and it is also why careful construction matters.",
        ],
      },
      {
        type: "steps",
        heading: "Building a document question",
        steps: [
          {
            title: "Pick a document type your people actually handle",
            body: "A letter, a short report, an order form or a policy extract. Keep it short enough to read comfortably in the time you expect to give.",
          },
          {
            title: "Write or adapt a clean original",
            body: "Start with a correct version, so you know precisely what correct looks like.",
          },
          {
            title: "Insert chosen mistakes",
            body: "Add grammatical, spelling, formatting or attention-to-detail errors deliberately and keep a private answer list.",
          },
          {
            title: "Vary the difficulty",
            body: "Mix obvious errors with subtler ones, such as a figure that disagrees with a total elsewhere in the text.",
          },
          {
            title: "Have someone else proofread your answer list",
            body: "A second pair of eyes will find errors you did not intend, and those need either fixing or recording.",
          },
        ],
      },
      {
        type: "table",
        heading: "Mistake types and where they hide",
        columns: ["Mistake type", "Typical hiding place", "What it tests"],
        rows: [
          ["Grammar", "Long sentences with several clauses", "Reading carefully rather than skimming"],
          ["Spelling", "Names, product terms and homophones", "Noticing words that look plausible"],
          ["Formatting", "Lists, headings, dates and tables", "Consistency across a page"],
          ["Attention to detail", "Figures, references and totals", "Cross-checking information"],
        ],
      },
      {
        type: "checklist",
        heading: "Before you add it to the bank",
        items: [
          "No real customer names, personal data or confidential figures remain.",
          "The answer list is complete and agreed by a second reviewer.",
          "The document is a sensible length for the intended use.",
          "The instructions say what kinds of mistakes to look for.",
          "You have decided how partial answers will be treated.",
        ],
      },
      {
        type: "text",
        heading: "Realism without risk",
        paragraphs: [
          "Authors often copy real documents to make exercises feel authentic. That is risky. Rewrite names, figures and identifying details so nothing real remains, while keeping the structure and typical flaws. A good test of a rewritten document is whether a colleague recognises the type of document but not its source.",
          "Also consider layout. Many mistakes are visual: a bullet list with mixed punctuation, a heading styled differently from its twins, a table with a misaligned column. If formatting matters in the role, make sure the document is presented in a way that lets those faults be seen, and describe in the instructions that formatting counts.",
        ],
      },
    ],
    faqs: [
      {
        q: "Should documents be long?",
        a: "Usually not. Long documents tire people and test stamina, not skill, unless stamina is genuinely part of the job.",
      },
      {
        q: "Can I reuse one document for several tests?",
        a: "Reuse is possible because tests draw on a shared question bank, but be aware that familiarity reduces how much a repeat tells you.",
      },
    ],
    related: ["writing-image-based-questions", "writing-multiple-choice-questions", "test-builder-for-mistake-finding", "question-quality-review"],
  },
  {
    slug: "writing-video-based-questions",
    title: "Writing Video-Based Questions",
    h1: "Writing Video-Based Questions for Process and Procedure Faults",
    seoTitle: "Writing Video-Based Assessment Questions",
    description:
      "How to plan video-based questions where candidates spot faults in a recorded scenario, including scripting, fault planning and keeping the task fair.",
    eyebrow: "Question formats",
    lead: "Video-based questions ask people to identify faults in something that unfolds over time, such as a demonstrated procedure or a recorded interaction.",
    audience: "Question authors, trainers and subject experts",
    intent: "Learn how to plan and write video-based fault-finding questions",
    source: "verified",
    layout: "workflow",
    blocks: [
      {
        type: "text",
        heading: "What video adds",
        paragraphs: [
          "Zorfly's practical exercises include identifying faults in videos. Where an image is a snapshot, a video lets you test whether someone notices a step done in the wrong order, a missing action, or a detail that changes partway through.",
          "That makes the format attractive for procedural and observational work. It is also the most demanding to produce, so it pays to plan more carefully than for other formats.",
        ],
      },
      {
        type: "steps",
        heading: "From idea to finished question",
        steps: [
          {
            title: "Define the scenario",
            body: "Decide what is being shown and which kind of fault matters. Keep to a single scenario per question.",
          },
          {
            title: "Script it",
            body: "Write down every action and statement in sequence, marking exactly where each fault occurs.",
          },
          {
            title: "Record cleanly",
            body: "Aim for clear sound and picture. Poor quality tests the candidate's patience instead of their observation.",
          },
          {
            title: "Remove sensitive content",
            body: "Check that no one appears or is named without permission, and that no confidential information is visible.",
          },
          {
            title: "Review with the script",
            body: "Watch the finished video against the script to catch unplanned faults and confirm the planned ones are present.",
          },
          {
            title: "Write the task instruction",
            body: "Say what the candidate should look for so the exercise is clear.",
          },
        ],
      },
      {
        type: "checklist",
        heading: "Design considerations",
        items: [
          "Keep videos as short as the scenario allows.",
          "Make faults detectable without specialist hearing or vision where possible.",
          "Think about whether captions or transcripts are needed for the scenario to be fair.",
          "Do not hide faults in moments that depend on technical playback problems.",
          "Record each fault and its timing in your private notes so review is straightforward.",
        ],
      },
      {
        type: "callout",
        heading: "Effort versus value",
        body: "Video takes more time to produce and review than other formats. Reserve it for skills that genuinely unfold over time, and use images or documents when a still would do.",
      },
      {
        type: "checklist",
        heading: "Questions to ask during a pilot viewing",
        items: [
          "Which faults did viewers spot without any prompting, and which did they miss entirely?",
          "Did anyone report a fault that is not in your script, and does it need fixing or recording?",
          "Was there a moment where the instruction felt unclear, or where the action moved too quickly to follow?",
          "Would the faults still be reasonable to find if the viewer had never seen your workplace?",
          "If the video is later replaced or shortened, can the answer list be updated without starting over?",
          "Is the scenario still accurate against the procedure as your team currently performs it?",
        ],
      },
      {
        type: "text",
        heading: "Learning from a first attempt",
        paragraphs: [
          "Treat your first video question as a pilot. Show it to two or three colleagues who did not make it, ask them to note every fault they see, and compare their list with your script. They will often find faults you did not intend, and miss faults you thought were obvious.",
          "Use what you learn to adjust pacing, framing and instructions before the question enters the bank. The effort is easy to justify when a question will be reused, and the lessons carry over to every future video you plan.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need professional equipment?",
        a: "That depends on your standards. Clarity matters more than polish, but this is your decision rather than a platform requirement.",
      },
      {
        q: "Can video questions sit alongside other formats in one test?",
        a: "Yes, formats range from multiple-choice to image, document and video exercises, and the mixing formats page discusses how to balance them.",
      },
    ],
    related: ["writing-image-based-questions", "writing-document-based-questions", "mixing-question-formats", "question-quality-review"],
  },
  {
    slug: "question-quality-review",
    title: "Question Quality Review",
    h1: "How to Review Assessment Questions for Quality",
    seoTitle: "How to Review Assessment Questions for Quality",
    description:
      "A practical review routine for assessment questions: checking clarity, fairness, correctness and relevance before a question enters the bank or a live test.",
    eyebrow: "Guidance",
    lead: "A question that goes live unreviewed can mislead for as long as it stays in circulation. A short, repeatable review prevents most problems.",
    audience: "Reviewers, subject experts and assessment owners",
    intent: "Set up a simple review routine for question quality",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "steps",
        heading: "A four-pass review",
        intro: "These passes can be done by one person in sequence or split between several reviewers.",
        steps: [
          {
            title: "Correctness pass",
            body: "Confirm the intended answer or fault list is right, and that no other answer is also defensible. Look specifically for unintended mistakes in the question.",
          },
          {
            title: "Clarity pass",
            body: "Read the instructions as someone seeing the task for the first time. Ambiguity here produces wrong answers that say nothing about skill.",
          },
          {
            title: "Fairness pass",
            body: "Check that the question does not depend on regional conventions, insider knowledge or sensory abilities unrelated to the job.",
          },
          {
            title: "Relevance pass",
            body: "Ask whether someone doing the real work would face this situation. If not, consider whether the question deserves a place in the bank.",
          },
        ],
      },
      {
        type: "text",
        heading: "Why a second person matters",
        paragraphs: [
          "Authors read what they meant to write. That is the central difficulty in proofreading content, and it applies doubly when the author builds deliberate errors into a document. A second reviewer sees what is actually on the page.",
          "This page offers general advice and does not describe specific review controls in Zorfly. Whatever features your workspace provides, the principle is the same: separate the person who writes from the person who approves.",
        ],
      },
      {
        type: "checklist",
        heading: "Reviewer checklist",
        items: [
          "The task instruction is complete and unambiguous.",
          "There is a single agreed answer or a written list of faults.",
          "No accidental mistakes remain in the surrounding text.",
          "Confidential or personal information has been removed.",
          "The difficulty is appropriate for the intended audience.",
          "The question is labelled and filed according to your organising convention.",
        ],
      },
      {
        type: "cards",
        heading: "Signals that a question needs revisiting",
        items: [
          { title: "Unexpected answers", body: "If capable people regularly choose the same unintended answer, the question may be unclear or have a second valid reading." },
          { title: "Complaints or queries", body: "Repeated questions about what a task means are a prompt to reword it." },
          { title: "Out-of-date content", body: "References to retired products, old templates or superseded style rules." },
          { title: "Overexposure", body: "A question seen so often that it no longer separates people." },
        ],
      },
      {
        type: "text",
        heading: "Recording what you decide",
        paragraphs: [
          "Reviews are more useful when they leave a trace. A one-line note such as reworded the instruction, second answer now removed, or approved with no change saves the next reviewer from repeating the same debate and shows authors what good looks like.",
          "Keep the tone constructive. Reviewers who treat comments as a puzzle to solve together get better questions than those who treat them as marks against an author. The goal is a bank people are proud to put their names to.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does every question need a formal review?",
        a: "Anything that will be used in a scored or recruitment test deserves one. Quick practice material may need less, but errors there still teach the wrong lesson.",
      },
      {
        q: "How often should reviewed questions be rechecked?",
        a: "Tie it to a regular maintenance cycle. See the page on maintaining a question bank over time.",
      },
    ],
    related: ["maintaining-a-question-bank", "question-bank-governance", "writing-multiple-choice-questions", "previewing-a-test-before-assigning"],
  },
  {
    slug: "reusing-questions-across-tests",
    title: "Reusing Questions Across Tests",
    h1: "Reusing Questions Across Tests Without Losing Control",
    seoTitle: "Reusing Questions Across Tests: Benefits and Risks",
    description:
      "Because Zorfly tests draw on a shared question bank, questions can serve several assessments. Learn when reuse helps and how to avoid its downsides.",
    eyebrow: "Question bank",
    lead: "Reuse is one of the main benefits of drawing tests from a shared bank. It works best when you decide deliberately where to reuse and where to refresh.",
    audience: "Assessment owners and test builders",
    intent: "Understand how and when to reuse questions in multiple tests",
    source: "verified",
    layout: "usecase",
    blocks: [
      {
        type: "text",
        heading: "What reuse looks like",
        paragraphs: [
          "Zorfly assessments are drawn from a shared question bank. A single, well-made question can therefore appear in the tests you build for different purposes: a team refresher, a certification assessment, a graded learning test or a recruitment exercise.",
          "That saves effort and keeps standards aligned. It also introduces choices. Reusing everything everywhere makes assessments predictable. Reusing nothing wastes the investment you made writing and reviewing good questions.",
        ],
      },
      {
        type: "table",
        heading: "Where reuse is a good fit",
        columns: ["Situation", "Reuse approach", "Reason"],
        rows: [
          ["Core standards every employee must meet", "Reuse the same questions across tests", "Everyone is measured against the same expectations"],
          ["Retakes of the same assessment", "Consider a different mix of questions", "Retaking identical content mostly tests memory"],
          ["Recruitment exercises", "Use dedicated questions that are not widely seen", "Reduces the chance candidates have prepared with leaked material"],
          ["Practice and learning tests", "Reuse freely", "Familiarity supports learning in these settings"],
        ],
      },
      {
        type: "cards",
        heading: "Risks to watch",
        items: [
          { title: "Overexposure", body: "A question seen by the same people again and again measures recall, not skill." },
          { title: "Spreading flaws", body: "A weak question used in many tests damages many results at once." },
          { title: "Context drift", body: "A question written for one context may mislead in another if it assumes particular knowledge." },
          { title: "Hidden dependencies", body: "Changing or retiring a widely used question affects every test that includes it, so check before editing." },
        ],
      },
      {
        type: "checklist",
        heading: "Practical habits",
        items: [
          "Mark which questions are suitable for general use and which are single-purpose.",
          "Keep a separate set for higher-stakes tests and use it sparingly.",
          "Review a question again before adding it to a new kind of test.",
          "Refresh the pool periodically so familiar material is balanced by new.",
          "Tell whoever owns a test before you change a question it relies on.",
        ],
      },
      {
        type: "callout",
        heading: "Think about the order of exposure",
        body: "As general advice, consider how a person meets questions over time. Someone who sits a refresher, then a certification, then a graded learning test may meet the same item three times in a few weeks. Planning which tests share which questions, before you assemble them, is far easier than untangling overlap afterwards. A simple grid of tests against questions, kept in your own notes, makes the overlap visible at a glance.",
      },
      {
        type: "text",
        heading: "A decision you can write down",
        paragraphs: [
          "Many teams find it helpful to give each question a simple reuse status in their own notes, for example general use, limited use or single purpose. The status is a prompt to think before adding a question to a test, not a technical control.",
          "Review these statuses when you review the bank. A question that was safe for general use may become overexposed. One marked single purpose may prove broadly valuable. Keeping the label honest is what turns reuse from an accident into a policy.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does reusing questions affect past results?",
        a: "Zorfly does not state specific behaviour here. Treat edits to widely used questions carefully and consult your administrator or contact us to discuss how changes interact with existing results.",
      },
      {
        q: "Is it fine to reuse questions for retakes?",
        a: "It is a judgment call. Varying the selection tends to give a fairer view of ability, though some programmes deliberately repeat content.",
      },
    ],
    related: ["shared-question-bank", "question-bank-organisation", "test-builder-for-recruitment", "maintaining-a-question-bank"],
  },
  {
    slug: "test-builder-overview",
    title: "Test Builder Overview",
    h1: "Test Builder Overview: Turning Questions into Assessments",
    seoTitle: "Test Builder Overview: Build Assessments in Zorfly",
    description:
      "An overview of the Zorfly test builder, which assembles questions from the shared question bank into tests that can be assigned, scored and reviewed.",
    eyebrow: "Test builder",
    lead: "The test builder is where individual questions become a test. It sits between the question bank and the assignments, scoring and results that follow.",
    audience: "Assessment administrators, trainers and recruiters",
    intent: "Understand what the test builder is and where it sits in the platform",
    source: "verified",
    layout: "feature",
    blocks: [
      {
        type: "text",
        heading: "What the test builder does",
        paragraphs: [
          "Zorfly lists the test builder alongside the question bank as the core of its assessment capability. Companies run assessments drawn from a shared question bank, and the test builder is the tool used to put such an assessment together.",
          "Because formats range from multiple-choice to practical exercises such as identifying faults in images, documents or videos, a test can be as simple or as varied as your purpose demands. This page is deliberately high level. It does not enumerate individual controls or settings, which are configured within your workspace.",
        ],
      },
      {
        type: "steps",
        heading: "Where the builder sits in the flow",
        steps: [
          { title: "Questions are written", body: "Authors add questions to the shared bank." },
          { title: "A test is built", body: "The builder assembles selected questions into a test." },
          { title: "The test is assigned", body: "Assignments put the test in front of the right people." },
          { title: "Taking and scoring", body: "Automated scoring, anti-cheating controls and webcam proctoring apply as configured." },
          { title: "Results and review", body: "Results, retakes and reviews follow, and what you learn feeds back into the bank." },
        ],
      },
      {
        type: "cards",
        heading: "Who uses it",
        items: [
          { title: "Training teams", body: "Building graded learning tests and certification assessments tied to capability gaps." },
          { title: "Quality and operations leads", body: "Creating mistake finding tests for the roles where errors are costly." },
          { title: "Recruiters", body: "Preparing proctored assessments that can be extended through public application links." },
          { title: "Assessment administrators", body: "Keeping tests consistent and current as standards change." },
        ],
      },
      {
        type: "callout",
        heading: "Designed for mistake finding",
        body: "Zorfly is built as Mistake Finding Assessment Test software, so the builder is best thought of as a way to assemble tests that measure how well people spot grammatical, spelling, formatting and attention-to-detail mistakes.",
      },
      {
        type: "cards",
        heading: "Decisions the builder helps you make",
        items: [
          { title: "Which questions belong", body: "Choose from the shared bank the questions that match the skills you set out to measure." },
          { title: "How formats are mixed", body: "Decide whether a test stays with one format or blends multiple-choice with image, document and video exercises." },
          { title: "What order people meet them", body: "Arrange the sequence so the test feels coherent rather than random." },
          { title: "What happens afterwards", body: "Because tests lead to assignments, scoring and results, think about who will read the outcome before you build." },
        ],
      },
      {
        type: "text",
        heading: "Thinking in tests, not just questions",
        paragraphs: [
          "The main shift for new users is to start from the test. A bank of good questions does not guarantee a good test, any more than a shelf of good ingredients guarantees a good meal. The builder is where you decide the mix and the sequence, and where the purpose of the assessment is turned into something people can actually take.",
          "Because the same builder serves training, certification and recruitment contexts, it helps to be explicit with yourself about which you are building. The pages that follow offer a method for that, along with advice on planning and previewing.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need technical skills to use the test builder?",
        a: "Zorfly does not publish specific skill requirements. Contact us to discuss how your team would work with it.",
      },
      {
        q: "Can I build different tests for different roles?",
        a: "Yes, tests are assembled from the shared bank, so you can compose different tests for different purposes.",
      },
    ],
    related: ["building-a-test-step-by-step", "mixing-question-formats", "test-structure-planning", "overview"],
    cta: { label: "Talk to us about the test builder", href: "/company/contact" },
  },
  {
    slug: "building-a-test-step-by-step",
    title: "Building a Test Step by Step",
    h1: "Building a Test Step by Step: A Practical Approach",
    seoTitle: "Building a Test Step by Step: A Practical Process",
    description:
      "A practical, tool-agnostic process for building a mistake finding test from the question bank: purpose, selection, ordering, preview and handover.",
    eyebrow: "Workflow",
    lead: "Tests go wrong when they are assembled in a hurry. Follow this sequence to keep the result purposeful and defensible.",
    audience: "Test builders and assessment administrators",
    intent: "Follow a clear process for building a test",
    source: "general-guidance",
    layout: "workflow",
    blocks: [
      {
        type: "callout",
        heading: "A process, not a screen guide",
        body: "These steps describe a good working method. They do not describe individual buttons or settings in the Zorfly test builder, which are configured in your workspace.",
      },
      {
        type: "steps",
        heading: "Eight steps from idea to ready-to-assign",
        steps: [
          {
            title: "State the purpose",
            body: "Write one sentence saying what decision or action the test supports: onboarding check, refresher, certification, hiring shortlist.",
          },
          {
            title: "Define the audience",
            body: "Who will sit it, and what do they already know? This sets difficulty and tone.",
          },
          {
            title: "List the skills to cover",
            body: "Name the mistake types that matter, such as spelling in customer messages or formatting in reports.",
          },
          {
            title: "Search the bank first",
            body: "Look for existing questions that fit before writing new ones. The shared bank exists so you do not start from scratch.",
          },
          {
            title: "Fill the gaps",
            body: "Write and review only the questions you could not find. Use the format that suits the skill.",
          },
          {
            title: "Order and balance",
            body: "Arrange questions so the test builds sensibly and does not cluster one skill or format together without reason.",
          },
          {
            title: "Preview as a candidate",
            body: "Run through the test as the person sitting it would see it. Note anything confusing.",
          },
          {
            title: "Hand over",
            body: "Pass it to whoever assigns it, together with notes on purpose, audience and who to contact about problems.",
          },
        ],
      },
      {
        type: "text",
        heading: "Why the order matters",
        paragraphs: [
          "Most weak tests are built backwards. Someone opens the builder, picks whichever questions come to hand and discovers afterwards that the test does not measure the skill they cared about. Writing the purpose first prevents that.",
          "Searching the bank before writing new questions also protects consistency. If three different authors each write their own spelling question for the same document type, results from different tests stop being comparable.",
        ],
      },
      {
        type: "checklist",
        heading: "Ready-to-assign check",
        items: [
          "The purpose is written down.",
          "Every question has been reviewed by someone other than its author.",
          "Formats are balanced deliberately.",
          "The test has been previewed end to end.",
          "Whoever owns the test knows it is about to go live.",
        ],
      },
      {
        type: "text",
        heading: "Adapting the process",
        paragraphs: [
          "The eight steps scale up and down. For a quick refresher you may compress them into a short conversation and a draft. For a certification or hiring test you may expect to write each stage down and have someone approve it. The point is not ceremony, it is making sure each decision was made on purpose.",
          "If you build tests regularly, turn the steps into a short template your team shares. Consistency in process produces consistency in results, which matters when you later compare outcomes across tests and teams.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long should a test be?",
        a: "Length is up to you and depends on purpose and audience. Zorfly does not prescribe a number of questions or minutes in this guidance.",
      },
      {
        q: "Who should sign off a test?",
        a: "Ideally a named owner other than the person who assembled it. See the governance page.",
      },
    ],
    related: ["test-builder-overview", "test-structure-planning", "previewing-a-test-before-assigning", "mixing-question-formats"],
  },
  {
    slug: "mixing-question-formats",
    title: "Mixing Question Formats",
    h1: "Mixing Question Formats in a Single Test",
    seoTitle: "Mixing Question Formats in One Assessment",
    description:
      "How to combine multiple-choice, image, document and video questions in one test so it covers the right skills without overwhelming the person taking it.",
    eyebrow: "Test design",
    lead: "Zorfly formats range from multiple-choice to practical fault-finding in images, documents and videos. Combining them thoughtfully gives a fuller picture than any one alone.",
    audience: "Test builders and assessment designers",
    intent: "Decide how to blend question formats in a test",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "checklist",
        heading: "Signs a test needs more variety",
        items: [
          "Everyone scores well on recognition questions but struggles once the same mistakes appear inside realistic material.",
          "Results show a strong spread on one skill and almost none on another, which can mean one format is carrying the whole test.",
          "Authors keep adding questions of a single type simply because they are quickest to write.",
          "Reviewers say the test feels repetitive, or that it does not resemble the daily work of the role.",
          "Candidates comment that instructions differ in style from one section to the next, which suggests the formats were bolted together rather than planned.",
        ],
      },
      {
        type: "text",
        heading: "Why combine formats",
        paragraphs: [
          "Each format reveals something slightly different. Multiple-choice checks whether someone recognises a mistake when it is put in front of them. Practical exercises check whether they notice mistakes unprompted in realistic material.",
          "A test made entirely of one format can therefore leave blind spots. Combining formats lets you cover recognition, observation and process awareness, which together are closer to what the job demands.",
        ],
      },
      {
        type: "table",
        heading: "What each format is good at",
        columns: ["Format", "Strength", "Cost to produce", "Best for"],
        rows: [
          ["Multiple-choice", "Quick to answer and to author", "Low", "Rules, conventions and recognition"],
          ["Image-based", "Tests visual attention", "Medium", "Layout, signage, labels, screenshots"],
          ["Document-based", "Closest to proofreading work", "Medium", "Letters, reports, forms"],
          ["Video-based", "Tests observation over time", "Higher", "Procedures and interactions"],
        ],
      },
      {
        type: "checklist",
        heading: "Principles for blending",
        items: [
          "Start from the skills you need to measure, then choose formats, not the reverse.",
          "Keep the instructions for each format consistent so people are not surprised.",
          "Avoid forcing formats into a test just to look varied.",
          "Consider fatigue: put the most demanding exercises where people are still fresh.",
          "Group similar formats so people are not constantly switching mental gears, unless the switch is the point.",
          "Preview the combined test before assigning it.",
        ],
      },
      {
        type: "cards",
        heading: "Illustrative blends (illustrative examples)",
        items: [
          { title: "Short refresher", body: "Mostly multiple-choice with one document exercise to anchor the rules in a realistic task." },
          { title: "Role-specific check", body: "Document and image exercises drawn from the materials that role actually handles." },
          { title: "Broad capability review", body: "A spread of all four formats, intended to reveal where gaps exist before targeted learning is assigned." },
        ],
      },
      {
        type: "callout",
        heading: "Balance effort against insight",
        body: "In practice, a test dominated by the most expensive formats is rarely the most informative. Treat video and long document exercises as a seasoning: a few well-chosen items often reveal as much as a larger number of weaker ones. When time is limited, start with multiple-choice and one realistic document, review what the results tell you, and only then decide whether extra formats would answer a question the first version could not.",
      },
      {
        type: "text",
        heading: "Watching for hidden difficulty",
        paragraphs: [
          "Different formats carry different hidden demands. Video asks for sustained attention, image questions depend on screen legibility, and long documents depend on reading speed. When you mix formats, check that the combined demand is reasonable and that none of the hidden demands is unrelated to the job you are assessing.",
          "Where a candidate may need adjustments, such as additional time or alternative presentation, plan this with your administrator ahead of time rather than discovering it after assignment.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is there a required number of questions per format?",
        a: "No fixed ratio is prescribed. Choose a balance that fits your purpose.",
      },
      {
        q: "Does every test need all formats?",
        a: "No. A focused test with a single format is perfectly reasonable if it measures what you need.",
      },
    ],
    related: ["writing-multiple-choice-questions", "writing-video-based-questions", "test-structure-planning", "test-builder-overview"],
  },
  {
    slug: "test-structure-planning",
    title: "Test Structure Planning",
    h1: "Planning the Structure of a Test Before You Build It",
    seoTitle: "Test Structure Planning: Order, Balance and Flow",
    description:
      "Plan the shape of an assessment before building it: purpose, sections, skill coverage and sequencing, with a simple blueprint approach you can reuse.",
    eyebrow: "Test design",
    lead: "A few minutes with a blueprint saves hours of rework. Planning structure first keeps a test focused on the skills that matter.",
    audience: "Test builders and training managers",
    intent: "Learn how to plan a test structure with a blueprint",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "The blueprint idea",
        paragraphs: [
          "A test blueprint is a simple plan that lists what the test should cover and roughly how much emphasis each area deserves, before any questions are chosen. It need not be elaborate; a small table on a page is enough.",
          "The value is in forcing choices. If everything is equally important, nothing is. A blueprint makes you say that spelling in customer emails matters more for this role than formatting in slide decks, and shapes the test accordingly.",
          "This is general guidance. Nothing here describes a built-in planning tool in Zorfly.",
        ],
      },
      {
        type: "table",
        heading: "A sample blueprint (illustrative example)",
        intro: "Weightings here are described in words, not figures.",
        columns: ["Skill area", "Emphasis", "Likely formats"],
        rows: [
          ["Spelling in customer messages", "High", "Document-based, multiple-choice"],
          ["Formatting consistency in reports", "Medium", "Image-based, document-based"],
          ["Cross-checking figures", "Medium", "Document-based"],
          ["Following a procedure correctly", "Lower", "Video-based"],
        ],
      },
      {
        type: "steps",
        heading: "Sequencing the test",
        steps: [
          { title: "Open with something approachable", body: "An early, manageable question settles nerves and checks that instructions are understood." },
          { title: "Group related skills", body: "Place questions on a common theme together so context carries over." },
          { title: "Place heavy exercises deliberately", body: "Put the longest document or video where people still have energy." },
          { title: "Avoid accidental hints", body: "Check that one question does not reveal the answer to another." },
          { title: "Close cleanly", body: "End with a question that does not rely on tricks, so the last impression is fair." },
        ],
      },
      {
        type: "checklist",
        heading: "Structure questions to ask yourself",
        items: [
          "Does the test cover the skills named in the purpose, and nothing unrelated?",
          "Is any area overrepresented because those questions were simply easier to find?",
          "Would someone strong in the role feel the test was fair?",
          "Could two people with the same skill but different reading speeds both do well?",
        ],
      },
      {
        type: "cards",
        heading: "Questions a blueprint helps you answer later",
        items: [
          { title: "Did we sample what we promised?", body: "Compare the finished test with the plan to see whether any skill area quietly shrank during assembly." },
          { title: "Where did people differ?", body: "Areas with a wide spread in results are usually the most useful for telling strengths from gaps." },
          { title: "Which area was too thin?", body: "A skill covered by only a few questions gives a noisy picture, so consider adding items next time." },
          { title: "What should change?", body: "Record the adjustments directly on the blueprint so the next version starts from experience, not memory." },
        ],
      },
      {
        type: "text",
        heading: "Revisiting the plan after results",
        paragraphs: [
          "A blueprint is also a useful reference after the test has run. When results arrive, compare them with the plan. If one skill area shows little variation, it may be too easy or too hard to be informative. If an area you cared about had few questions, you will know why the results feel thin.",
          "Use these observations to improve the next version. Over a few cycles, the blueprint becomes a record of what your organisation has learnt about measuring its own mistakes.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need a blueprint for a short test?",
        a: "A short one is fine, even a few bullet points. The aim is simply to decide coverage deliberately.",
      },
      {
        q: "Can the blueprint be shared with candidates?",
        a: "That is your decision. Sharing broad topics is common practice, but exact questions should stay private.",
      },
    ],
    related: ["building-a-test-step-by-step", "mixing-question-formats", "previewing-a-test-before-assigning", "test-builder-for-learning-tests"],
  },
  {
    slug: "previewing-a-test-before-assigning",
    title: "Previewing a Test Before Assigning",
    h1: "Why and How to Preview a Test Before You Assign It",
    seoTitle: "Previewing a Test Before Assigning It to People",
    description:
      "Why previewing a test matters and what to check before it reaches candidates or employees: wording, answers, flow, accessibility and proctoring expectations.",
    eyebrow: "Quality assurance",
    lead: "Assigning a test with an error in it is awkward in any context and especially so when the test is about spotting errors. A deliberate preview is cheap insurance.",
    audience: "Test builders, reviewers and administrators",
    intent: "Know what to check before assigning a test",
    source: "general-guidance",
    layout: "workflow",
    blocks: [
      {
        type: "text",
        heading: "The cost of skipping the preview",
        paragraphs: [
          "Once a test is assigned, people begin to sit it, scores accumulate and corrections get awkward. An unclear instruction or a wrong answer key can distort results for everyone who has already taken it.",
          "A preview is your chance to experience the test as the candidate will. It is general good practice, and this page does not describe specific preview controls in Zorfly. Use whatever means your workspace offers to see the test as a participant would.",
        ],
      },
      {
        type: "steps",
        heading: "A preview routine",
        steps: [
          { title: "Read every instruction", body: "Check that each makes sense with no prior knowledge of the test." },
          { title: "Answer every question yourself", body: "Do it without consulting the answer key, then compare. Mismatches reveal ambiguity." },
          { title: "Check media", body: "Confirm images are legible and videos play clearly, with sound if relevant." },
          { title: "Time yourself roughly", body: "If it takes you much longer than expected, a first-time candidate will need more." },
          { title: "Ask a fresh pair of eyes", body: "Have someone unfamiliar with the test try a section and report where they paused." },
          { title: "Confirm the context", body: "Check that candidates will know what to expect about proctoring and any rules before they begin." },
        ],
      },
      {
        type: "checklist",
        heading: "Final checks before assigning",
        items: [
          "No typos or inconsistencies in instructions or questions.",
          "Answer keys or fault lists match what you now believe is correct.",
          "Formats display properly and are readable.",
          "The purpose and audience still match the test as built.",
          "Whoever is responsible for results review is aware of the schedule.",
        ],
      },
      {
        type: "callout",
        heading: "Fix first, assign second",
        body: "If a problem appears during the preview, correct it in the source question so that every future test benefits, rather than patching only this test.",
      },
      {
        type: "checklist",
        heading: "Things only a real run-through will reveal",
        items: [
          "A question that depends on scrolling or zooming to see the whole exercise.",
          "Instructions that are accurate but arrive too late, after the candidate has already begun the task.",
          "Two questions in the same test that contain the same document or example, making one a hint for the other.",
          "A tone that shifts between sections because different authors wrote them.",
          "Wording that assumes your internal terminology, which a newcomer would not know.",
        ],
      },
      {
        type: "text",
        heading: "Who should preview what",
        paragraphs: [
          "Different people catch different problems. A subject expert will notice an incorrect answer key. A newcomer will notice an unclear instruction. Someone who proofreads for a living will notice stray typos. If you can, involve at least two of these perspectives.",
          "Keep notes of what each reviewer found. Patterns tell you where authors need more guidance, and after a few cycles the preview becomes a short confirmation instead of a rescue operation.",
        ],
      },
    ],
    faqs: [
      {
        q: "Should someone other than the builder preview the test?",
        a: "Yes where possible. The builder reads what they intended, not what is there.",
      },
      {
        q: "What if I find a problem after assigning?",
        a: "Raise it with the test owner promptly, decide how affected results will be handled and record the decision. Contact us if you need to discuss how this works in your workspace.",
      },
    ],
    related: ["building-a-test-step-by-step", "question-quality-review", "test-structure-planning", "question-bank-governance"],
  },
  {
    slug: "test-builder-for-mistake-finding",
    title: "Test Builder for Mistake Finding",
    h1: "Using the Test Builder for Mistake Finding Assessments",
    seoTitle: "Test Builder for Mistake Finding Assessment Tests",
    description:
      "How the Zorfly test builder supports mistake finding tests covering grammatical, spelling, formatting and attention-to-detail errors in workplace material.",
    eyebrow: "Use case",
    lead: "Mistake finding is what Zorfly was designed for. This page shows how to approach test construction when the goal is measuring how well people catch workplace errors.",
    audience: "Quality leads, operations managers and training teams",
    intent: "Apply the test builder to mistake finding assessments",
    source: "verified",
    layout: "usecase",
    blocks: [
      {
        type: "text",
        heading: "The four families of mistakes",
        paragraphs: [
          "Zorfly is specifically designed as Mistake Finding Assessment Test software. Its tests can evaluate common workplace errors in four areas: grammatical, spelling, formatting and attention to detail.",
          "A strong mistake finding test deliberately samples from each family that matters to the role, using the formats that fit. The builder is where that sampling becomes a concrete test drawn from the shared question bank.",
        ],
      },
      {
        type: "cards",
        heading: "Matching mistake families to formats",
        items: [
          { title: "Grammatical", body: "Multiple-choice for rules and recognition, document-based for catching slips in running text." },
          { title: "Spelling", body: "Document and image exercises where plausible misspellings hide in names, headings and labels." },
          { title: "Formatting", body: "Image-based questions on layout and consistency, supported by document exercises." },
          { title: "Attention to detail", body: "Document questions that require cross-checking figures and references, plus video for procedures." },
        ],
      },
      {
        type: "steps",
        heading: "An approach for a role-specific test",
        steps: [
          { title: "Collect real examples", body: "Gather anonymised examples of mistakes that have actually caused problems in the role." },
          { title: "Translate them into questions", body: "Recreate each type of error in a safe, realistic exercise." },
          { title: "Select from the bank", body: "Reuse existing questions that already target the same mistake types." },
          { title: "Balance the families", body: "Reflect the real mix of risks rather than defaulting to whatever is easiest to write." },
          { title: "Link to what comes next", body: "Because results can highlight specific capability gaps, plan the learning materials that will follow." },
        ],
      },
      {
        type: "callout",
        heading: "From finding gaps to closing them",
        body: "Highlighting specific capability gaps helps deliver targeted learning materials to the right employees. Build your test so that the gaps it reveals are specific enough to act on, not just a single overall result.",
      },
      {
        type: "checklist",
        heading: "Quality markers for a mistake finding test",
        items: [
          "Every planted error is documented and agreed.",
          "There are no unplanned errors in the exercise material.",
          "The test reflects mistakes that matter in the actual role.",
          "Instructions state what types of mistake to look for.",
        ],
      },
      {
        type: "callout",
        heading: "Mind the answer list as well",
        body: "A planted-error answer list deserves the same scrutiny as the exercise itself. A common slip is describing a fault in the list more broadly than the exercise supports, so that a candidate who found something reasonable is judged wrong. As general advice, write each fault in one precise sentence, say what counts as having found it, and have a second reviewer confirm the wording before the exercise enters the bank.",
      },
      {
        type: "text",
        heading: "Keeping the test honest",
        paragraphs: [
          "The central rule is that the planted mistakes are the only mistakes. In a test about errors, an accidental typo in an instruction is more than embarrassing: it can change how a candidate answers and undermines trust in the whole assessment.",
          "Plan for review time, and expect to rebuild an exercise once someone else reads it. The effort pays back in results you can defend and in a bank of exercises that remain valuable over time.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can a mistake finding test be scored automatically?",
        a: "Zorfly provides automated scoring. How individual question types are scored is configured and designed with your test.",
      },
      {
        q: "Is Zorfly only for mistake finding?",
        a: "It is a platform for assessing, training and recruiting talent, positioned specifically as Mistake Finding Assessment Test software.",
      },
    ],
    related: ["writing-document-based-questions", "mixing-question-formats", "test-builder-for-learning-tests", "test-builder-overview"],
    cta: { label: "Explore mistake finding", href: "/mistake-finding" },
  },
  {
    slug: "test-builder-for-recruitment",
    title: "Test Builder for Recruitment",
    h1: "Building Recruitment Tests with the Test Builder",
    seoTitle: "Building Recruitment Tests for Candidate Screening",
    description:
      "How to build a recruitment assessment in Zorfly: choosing questions, keeping the test fair, and linking it to public application links and ranked results.",
    eyebrow: "Use case",
    lead: "The same proctored assessments used inside a company can be extended to hiring. The test you build is the foundation, so it deserves particular care.",
    audience: "Recruiters, hiring managers and HR teams",
    intent: "Build a fair and relevant test for candidates",
    source: "verified",
    layout: "usecase",
    blocks: [
      {
        type: "text",
        heading: "From internal assessment to hiring tool",
        paragraphs: [
          "Zorfly's proctored assessments can be extended to recruitment via public application links. Recruitment features include recruitment drives, a candidate portal, invite-only access and ranked results. The test builder is where the assessment those drives rely on is put together.",
          "A recruitment test has different pressures from an internal one. Candidates are comparing themselves against each other, they are unfamiliar with your materials, and the outcome affects real decisions. That raises the bar for relevance and fairness.",
        ],
      },
      {
        type: "checklist",
        heading: "Principles for a fair recruitment test",
        items: [
          "Test only skills the role genuinely needs.",
          "Avoid content that depends on knowledge of your internal systems or jargon.",
          "Use the same test and conditions for every candidate in a drive.",
          "Keep instructions simple, since candidates have no one to ask.",
          "Preview from a newcomer's perspective before opening the drive.",
          "Remove confidential material and real personal data from exercises.",
        ],
      },
      {
        type: "table",
        heading: "Internal tests versus recruitment tests",
        columns: ["Consideration", "Internal test", "Recruitment test"],
        rows: [
          ["Audience knowledge", "Familiar with company materials", "Outsiders, so use neutral content"],
          ["Question reuse", "Often encouraged", "Use with care to limit pre-exposure"],
          ["Instructions", "Can rely on shared context", "Must stand alone"],
          ["Interpretation of results", "Often feeds learning", "Often feeds shortlisting and ranking"],
        ],
      },
      {
        type: "callout",
        heading: "Results are one input",
        body: "Ranked results can help structure a shortlist, but a test score is best treated as one input among several. Keep a human decision in the loop and consider your obligations as an employer. Take advice from your own legal or HR advisers where needed.",
      },
      {
        type: "cards",
        heading: "Fairness points to settle before a drive opens",
        items: [
          { title: "Same conditions", body: "Plan that every candidate in a drive receives the same test and the same instructions." },
          { title: "Plain wording", body: "Write instructions that make sense to someone who has never seen your company." },
          { title: "Neutral material", body: "Build exercises around generic documents, not your internal forms and jargon." },
          { title: "Agreed handling", body: "Decide who looks at borderline results and what they will consider, and write it down." },
        ],
      },
      {
        type: "text",
        heading: "Preparing for review of results",
        paragraphs: [
          "Before opening a drive, decide how results will be used. Will they screen people out, or decide who is invited to the next stage? Who reviews borderline cases? Deciding in advance protects candidates and your team from ad hoc judgments.",
          "Think also about communication. Candidates should know what they are about to take and what to expect from the process. A short, plain explanation reduces anxiety and gives a fairer picture of how people perform.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can the same question bank serve both hiring and internal tests?",
        a: "Yes, tests are drawn from a shared question bank. For hiring, consider keeping a dedicated set that is less widely seen.",
      },
      {
        q: "How are candidates given access?",
        a: "Recruitment supports public application links and invite-only access. See the recruitment section for details.",
      },
      {
        q: "Should candidates see the same difficulty as current employees?",
        a: "That is a design decision. As general advice, pitch a hiring test at the level the role requires on day one, not at the level of a long-serving expert, and avoid exercises that need knowledge of your internal tools. A test that is too hard hides good candidates, while one that is too easy gives a ranking with little spread.",
      },
      {
        q: "What should we tell candidates before they start?",
        a: "Say plainly what kinds of mistakes they will be asked to find, which formats to expect and that proctoring applies. Clear expectations help people perform as they would on the job rather than being thrown by surprises.",
      },
    ],
    related: ["reusing-questions-across-tests", "test-builder-for-mistake-finding", "previewing-a-test-before-assigning", "test-builder-overview"],

    cta: { label: "See recruitment", href: "/recruitment" },
  },
  {
    slug: "test-builder-for-learning-tests",
    title: "Test Builder for Learning Tests",
    h1: "Using the Test Builder for Graded Learning Tests",
    seoTitle: "Test Builder for Graded Learning Tests and Training",
    description:
      "How to design graded learning tests from the question bank so they check understanding, reveal capability gaps and point people to the right materials.",
    eyebrow: "Use case",
    lead: "Learning in Zorfly includes graded learning tests and practice mode. The way you build those tests decides whether they teach as well as measure.",
    audience: "Trainers, learning and development teams and managers",
    intent: "Design learning tests that support training outcomes",
    source: "verified",
    layout: "workflow",
    blocks: [
      {
        type: "text",
        heading: "Testing to learn, not just to grade",
        paragraphs: [
          "Zorfly's learning area covers a material library, learning paths, graded learning tests, practice mode and individual progress tracking. Highlighting specific capability gaps helps deliver targeted learning materials to the right employees.",
          "That only works if the test is built so that it reveals specific gaps. A single score tells you someone struggled. A test organised around distinct skills tells you where.",
        ],
      },
      {
        type: "steps",
        heading: "Designing a learning test",
        steps: [
          { title: "Tie it to a learning objective", body: "State what someone should be able to do after the material, such as spot inconsistent formatting in a report." },
          { title: "Cover each objective separately", body: "Give each skill its own cluster of questions so weak areas stand out." },
          { title: "Start accessible", body: "Early questions should confirm foundations before moving to harder exercises." },
          { title: "Prefer realistic tasks", body: "Use document and image exercises that resemble real work to make the learning transfer." },
          { title: "Plan the follow-up", body: "Decide which learning materials correspond to each skill so gaps lead directly to action." },
        ],
      },
      {
        type: "cards",
        heading: "Practice versus graded",
        items: [
          { title: "Practice mode", body: "Suits frequent reuse of the same questions, since repeated exposure supports learning." },
          { title: "Graded tests", body: "Suit a balanced selection that has been reviewed for fairness, because results count." },
          { title: "Retakes", body: "Consider varying questions between attempts so improvement reflects skill, not memory." },
        ],
      },
      {
        type: "checklist",
        heading: "Checks for a learning-focused test",
        items: [
          "Each question links to a skill that can be taught.",
          "Wrong answers would lead someone to a sensible next step.",
          "Feedback expectations are clear to learners.",
          "The test is neither so hard it discourages nor so easy it teaches nothing.",
        ],
      },
      {
        type: "cards",
        heading: "Matching test design to learner needs",
        items: [
          { title: "New starters", body: "Lean towards approachable, foundation-level questions so early results encourage rather than discourage." },
          { title: "Experienced staff", body: "Use subtler document exercises where mistakes hide in figures and cross-references." },
          { title: "People returning to a topic", body: "A short, focused test on one skill can confirm progress without repeating everything." },
          { title: "Whole teams", body: "Compare results by skill area to see whether a gap is individual or shared, which changes the response." },
        ],
      },
      {
        type: "text",
        heading: "Using results to guide next steps",
        paragraphs: [
          "The value of a learning test appears after it is taken. Decide beforehand how results will be discussed with learners: privately, with a manager, or as part of a learning path. Clear expectations make people more willing to engage honestly.",
          "Where a test highlights a gap, the best response is specific. Point to the material that addresses it and allow time to practise before a retake. That keeps the cycle of testing and learning moving forward.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can learning tests use all question formats?",
        a: "Formats range from multiple-choice to image, document and video exercises, and they can be selected to suit the learning objective.",
      },
      {
        q: "How do results connect to learning materials?",
        a: "Zorfly highlights capability gaps to help deliver targeted materials. See the learning section for how paths and the library work.",
      },
      {
        q: "How can I tell whether a learning test is working?",
        a: "As general advice, look at whether people who work through the suggested materials do better on a later attempt at the same skill, and whether the questions separate stronger from weaker performers. A skill where nearly everyone scores the same way, high or low, may need harder or easier questions to be informative.",
      },
      {
        q: "Should learners see why an answer was wrong?",
        a: "Learning tests work best when people can connect a missed question to a specific skill and a next step. Decide in advance how much explanation you will give, and make sure it is consistent across tests.",
      },
    ],
    related: ["test-structure-planning", "test-builder-for-mistake-finding", "reusing-questions-across-tests", "mixing-question-formats"],
    cta: { label: "Explore learning paths", href: "/learning/learning-paths" },
  },
  {
    slug: "maintaining-a-question-bank",
    title: "Maintaining a Question Bank",
    h1: "Maintaining a Question Bank Over Time",
    seoTitle: "Maintaining a Question Bank Over Time: A Guide",
    description:
      "General guidance on keeping an assessment question bank accurate, relevant and fresh through scheduled reviews, retirement of old items and feedback loops.",
    eyebrow: "Guidance",
    lead: "A question bank is never finished. Standards change, products are retired and some questions simply wear out. A light, regular routine keeps it dependable.",
    audience: "Bank owners and content authors",
    intent: "Set up a maintenance routine for a growing question bank",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "Why banks decay",
        paragraphs: [
          "Questions go stale in quiet ways. A document exercise refers to a template that was replaced. A style rule has changed. A formatting question assumes a software layout that no longer exists. None of these announce themselves, and the first sign is often a puzzled candidate.",
          "Other questions simply become overexposed. If many people have seen the same item repeatedly, it stops separating those who can spot mistakes from those who remember the answer.",
          "This page is general advice. It does not describe specific maintenance tools in Zorfly.",
        ],
      },
      {
        type: "table",
        heading: "A maintenance rhythm (illustrative example)",
        columns: ["Activity", "When", "Purpose"],
        rows: [
          ["Quick scan for obvious problems", "Whenever authors notice something", "Catch errors early"],
          ["Review of recently used questions", "After each major test cycle", "Use real experience to improve"],
          ["Full tidy-up", "On a regular schedule your team agrees", "Retire, merge or refresh items"],
          ["Standards check", "Whenever house style or products change", "Keep content current"],
        ],
      },
      {
        type: "steps",
        heading: "A simple annual-style routine",
        steps: [
          { title: "List what is in use", body: "Identify which questions appear in current tests and which sit unused." },
          { title: "Check for out-of-date content", body: "Compare against current standards, products and templates." },
          { title: "Look at performance patterns", body: "Where results show unusual patterns, such as nearly everyone missing or getting a question right, review that item." },
          { title: "Retire or revise", body: "Remove questions that cannot be fixed, and improve those that can." },
          { title: "Add what is missing", body: "Fill gaps revealed by new roles, new risks or new mistake types." },
          { title: "Record what changed", body: "Keep brief notes so the next review starts with context." },
        ],
      },
      {
        type: "callout",
        heading: "Edit with care",
        body: "Changing a question that many tests rely on affects all of them. Identify the tests involved and tell their owners before changing anything significant.",
      },
      {
        type: "checklist",
        heading: "A short list for each maintenance slot",
        items: [
          "Pick one theme, such as document exercises or questions that mention a particular product.",
          "Open the questions in that theme and read each as a first-time candidate would.",
          "Note any that reference things that have changed since they were written.",
          "Mark questions that look overexposed so test builders use them more sparingly.",
          "Write down what was changed and what remains outstanding, so the next slot picks up where this one stopped.",
          "Tell the owners of affected tests about any significant edit before it goes ahead.",
        ],
      },
      {
        type: "text",
        heading: "Making maintenance small",
        paragraphs: [
          "Large clean-ups are rarely done. Small, regular ones are. Set aside a short recurring slot, and give each session a theme: this time, document exercises; next time, old references. Over a few cycles the whole bank is covered.",
          "Encourage everyone who builds tests to flag problems as they find them. A shared note listing questions needing attention turns scattered observations into a work list and keeps maintenance from depending on one person's memory.",
        ],
      },
    ],
    faqs: [
      {
        q: "How often should we review the bank?",
        a: "Match the pace of change in your work. A fast-moving organisation may review more often than a stable one.",
      },
      {
        q: "Should old questions be deleted?",
        a: "Retire rather than rush to delete if you want to understand history. Your governance rules should decide what is kept.",
      },
    ],
    related: ["question-quality-review", "question-bank-organisation", "question-bank-governance", "reusing-questions-across-tests"],
  },
  {
    slug: "question-bank-governance",
    title: "Question Bank Governance",
    h1: "Question Bank Governance: Ownership, Approval and Access",
    seoTitle: "Question Bank Governance: Ownership and Approval",
    description:
      "Set clear ownership, approval and access rules for your question bank so assessment content stays trustworthy, using role and permission based access.",
    eyebrow: "Governance",
    lead: "Governance sounds heavy, but for a question bank it means answering a few plain questions: who can write, who approves, and who can change what is already live.",
    audience: "Assessment owners, HR leaders and compliance-minded administrators",
    intent: "Define who owns and controls question content",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "text",
        heading: "Why governance matters for assessments",
        paragraphs: [
          "Assessment results influence real decisions: who needs more training, who passes a certification, who is shortlisted for a job. The questions behind those results therefore need the same care as any other business-critical content.",
          "Zorfly applies role- and permission-based access throughout, and each company operates in a fully isolated workspace with complete database-level data isolation. Within your workspace, you can use that role-based access to reflect your own approach to who may do what. The specific roles and permissions available are configured in your workspace; contact us to discuss your needs.",
        ],
      },
      {
        type: "table",
        heading: "Responsibilities to assign (illustrative example)",
        intro: "Names of roles will differ in every organisation.",
        columns: ["Responsibility", "Question to settle", "Why it matters"],
        rows: [
          ["Authoring", "Who may add new questions?", "Controls quality at the source"],
          ["Review and approval", "Who confirms a question is ready?", "Separates writer from approver"],
          ["Editing live content", "Who may change a question already in use?", "Protects tests that depend on it"],
          ["Retirement", "Who decides a question is withdrawn?", "Keeps the bank current"],
          ["Test assembly", "Who may build and assign tests?", "Keeps tests purposeful"],
        ],
      },
      {
        type: "checklist",
        heading: "A lightweight governance starter",
        items: [
          "Name one accountable owner for the bank.",
          "Write down the approval step in a few lines, in plain words.",
          "Separate authoring from approval wherever staffing permits.",
          "Use role- and permission-based access to reflect those rules.",
          "Keep material confidential, since leaked questions undermine fairness.",
          "Review the rules whenever the team or purpose changes.",
        ],
      },
      {
        type: "callout",
        heading: "Confidentiality of questions",
        body: "Assessment content loses value if it is shared widely. Agree who may see the full bank and what is shown to candidates, and limit access to those who need it.",
      },
      {
        type: "cards",
        heading: "Governance questions worth asking each quarter",
        items: [
          { title: "Is the owner still right?", body: "People move roles, so confirm that the named owner still has the time and knowledge." },
          { title: "Did anything slip through?", body: "Look for questions that reached live tests without the approval step, and ask why." },
          { title: "Is access still appropriate?", body: "Check that role-based access reflects who currently writes, reviews and builds." },
          { title: "Are the rules followed?", body: "If people routinely work around a step, treat that as a design problem to solve." },
        ],
      },
      {
        type: "text",
        heading: "Starting small and growing",
        paragraphs: [
          "Governance does not have to begin as a policy document. Start with a single page that names the owner, describes the approval step and lists who may build tests. Revisit it after a few months and add detail only where real problems arose.",
          "Keep in mind that rules must be followed to matter. If the approval step is so slow that people bypass it, simplify the step rather than ignoring the problem. A modest rule that everyone follows beats an elaborate rule that nobody does.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does Zorfly enforce an approval workflow?",
        a: "Zorfly provides role- and permission-based access. Specific workflow options are not detailed here, so contact us to discuss what you need.",
      },
      {
        q: "Who should own the bank?",
        a: "Someone with enough subject knowledge to judge quality and enough authority to make decisions, often a senior member of the training or quality team.",
      },
    ],
    related: ["question-bank-organisation", "question-quality-review", "maintaining-a-question-bank", "shared-question-bank"],
    cta: { label: "Discuss your requirements", href: "/company/contact" },
  },
  {
    slug: "question-bank-test-builder-faqs",
    title: "Question Bank and Test Builder FAQs",
    h1: "Question Bank and Test Builder: Frequently Asked Questions",
    seoTitle: "Question Bank and Test Builder FAQs | Zorfly",
    description:
      "Answers to common questions about Zorfly's question bank and test builder: formats, reuse, scoring, roles, recruitment and what is configured by your company.",
    eyebrow: "FAQs",
    lead: "Quick answers to the questions people ask most about building questions and tests. For topics not covered here, contact us.",
    audience: "Prospective customers, administrators and authors",
    intent: "Find short answers about the question bank and test builder",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "cards",
        heading: "The basics",
        items: [
          { title: "What is the question bank?", body: "The shared collection of questions that assessments are drawn from." },
          { title: "What is the test builder?", body: "The tool used to assemble questions into a test that can then be assigned." },
          { title: "What is Zorfly built for?", body: "It is designed as Mistake Finding Assessment Test software covering grammatical, spelling, formatting and attention-to-detail mistakes." },
        ],
      },
      {
        type: "text",
        heading: "Formats and content",
        paragraphs: [
          "Formats range from multiple-choice to practical exercises, such as identifying faults in images, documents or videos. Which formats you use is up to you, and a single test can combine several.",
          "Zorfly does not publish specific limits in this section, such as numbers of questions per test, media sizes or time allowances, so none are stated here. If you need to know about particular constraints, contact us to discuss.",
        ],
      },
      {
        type: "checklist",
        heading: "Where to go next",
        items: [
          "To understand the concept in depth, read the shared question bank page.",
          "To write better questions, see the pages for each question format.",
          "To assemble a test, follow the step-by-step page.",
          "To plan content ownership, read the governance page.",
          "To see how tests fit with assignments, scoring and proctoring, visit the assessment platform section.",
        ],
      },
      {
        type: "callout",
        heading: "Not finding your answer",
        body: "If your question is about a specific control, limit or integration, it is best answered directly. Reach out and we will discuss your situation.",
      },
      {
        type: "cards",
        heading: "Preparing for a conversation about fit",
        items: [
          { title: "Your mistakes", body: "List the grammatical, spelling, formatting and attention-to-detail errors that cost you most." },
          { title: "Your material", body: "Note the documents, images or procedures your people handle, since those suggest the formats you will want." },
          { title: "Your people", body: "Say who will write questions, who will review them and who will build and assign tests." },
          { title: "Your constraints", body: "Write down any specific limits or integrations that matter, so they can be answered directly rather than assumed." },
        ],
      },
      {
        type: "text",
        heading: "Using this page",
        paragraphs: [
          "These answers deliberately stay at the level of what Zorfly is known to offer. Where a question needs a specific figure, setting or limit, the honest answer is that it depends on how your company configures things, and we would rather say so than guess.",
          "If you are evaluating Zorfly, a useful next step is to list the kinds of mistake your people need to catch, the formats you expect to use and who will own the content. Bringing that list to a conversation makes it far easier to discuss fit.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can different companies see each other's questions?",
        a: "Companies operate in fully isolated workspaces with database-level data isolation for every company.",
      },
      {
        q: "Are tests scored automatically?",
        a: "Zorfly offers automated scoring, along with anti-cheating controls and webcam proctoring. Details are configured with your assessment.",
      },
      {
        q: "Can I use the same test for recruitment?",
        a: "The same proctored assessments can be extended to recruitment via public application links, with recruitment drives, invite-only access and ranked results.",
      },
      {
        q: "Who can create questions and tests?",
        a: "Access is role- and permission-based. Which roles may create what is configured for your company.",
      },
    ],
    related: ["overview", "shared-question-bank", "test-builder-overview", "question-bank-governance"],
    cta: { label: "Contact us", href: "/company/contact" },
  },
];
