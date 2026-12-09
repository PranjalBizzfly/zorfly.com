import type { PageContent } from "../types";
export const pages: PageContent[] = [
  {
    slug: "overview",
    title: "Assessment Platform Overview",
    h1: "The Zorfly assessment platform, explained",
    seoTitle: "Zorfly Assessment Platform: Mistake Finding Tests",
    description: "See how the Zorfly assessment platform fits together: building tests, assigning them, scoring automatically and reviewing results for mistake finding skills.",
    eyebrow: "Assessment platform",
    lead: "Zorfly is built as Mistake Finding Assessment Test software. This hub introduces how assessments are created, assigned, taken, scored and reviewed.",
    audience: "Assessment owners, HR and quality leads evaluating the platform",
    intent: "Understand what the assessment side of Zorfly covers and where to read more",
    source: "verified",
    layout: "feature",
    blocks: [
      { type: "text", heading: "What the assessment platform is for", paragraphs: [
        "Zorfly is a multi-tenant SaaS platform for assessing, training and recruiting talent. Its assessment side is designed around one idea: finding out whether people can spot mistakes. Those mistakes are the everyday workplace kind, such as grammatical slips, spelling errors, formatting inconsistencies and lapses in attention to detail.",
        "Each company works inside its own fully isolated workspace. Inside that workspace you can build an org chart, draw questions from a shared question bank, assemble tests, assign them to people and read the results afterwards. The pages in this section follow that journey in order, and add planning guidance for the decisions that sit around the software."
      ] },
      { type: "cards", heading: "What this section covers", intro: "Pick the topic that matches where you are in your project.", items: [
        { title: "Building tests", body: "Start with assessment creation, then look at multiple-choice and practical formats, including image, document and video fault identification." },
        { title: "Getting tests to people", body: "Assignments and org chart targeting explain how a test reaches individuals, groups or whole units." },
        { title: "Scoring and results", body: "Automated scoring, scoring review, results and the review workflow cover what happens after submission." },
        { title: "Fairness and policy", body: "Retakes, practice, instructions, pass marks and governance help you run assessments people trust." },
        { title: "Real programmes", body: "New hire onboarding and quarterly skills checks show how the pieces combine in recurring use." },
        { title: "Links to the wider platform", body: "Assessment connects to learning and recruitment, covered on dedicated pages." }
      ] },
      { type: "steps", heading: "The assessment journey at a glance", steps: [
        { title: "Create", body: "Choose questions from the question bank and arrange them in the test builder." },
        { title: "Assign", body: "Send the assessment to individuals, groups or org chart units." },
        { title: "Take", body: "People complete the test, with anti-cheating controls and webcam proctoring available." },
        { title: "Score", body: "Automated scoring produces results without manual marking of every answer." },
        { title: "Review", body: "Reviewers examine results, and capability gaps can point to targeted learning materials." }
      ] },
      { type: "callout", heading: "A note on specifics", body: "How many questions a test holds, how long it runs and what counts as a pass are decisions your company configures. These pages describe the approach, not fixed numbers." },
      { type: "checklist", heading: "Good questions to settle before you begin", items: [
        "Which mistake types matter most in your roles: spelling, grammar, formatting or attention to detail?",
        "Who owns assessment content and who reviews results?",
        "Will this be a one-off check, an onboarding step or a recurring programme?",
        "How will people be told what to expect?",
        "What will you do with the results once you have them?"
      ] }
    ],
    faqs: [
      { q: "Is Zorfly a general exam tool?", a: "No. It is positioned as Mistake Finding Assessment Test software, focused on workplace errors in text, documents, images and video." },
      { q: "Where do I start?", a: "Read the first assessment checklist page, then assessment creation. Both give a practical order of work." },
      { q: "Can the same tests be used for hiring?", a: "Yes. Proctored assessments can be extended to recruitment through public application links. See the assessment and recruitment page." }
    ],
    related: ["assessment-creation", "assignments", "first-assessment-checklist", "assessment-faqs"],
    cta: { label: "Log in to Zorfly", href: "https://app.zorfly.com/log-in" }
  },
  {
    slug: "assessment-creation",
    title: "Assessment Creation",
    h1: "Creating an assessment from the question bank",
    seoTitle: "Create Assessments with the Zorfly Test Builder",
    description: "How assessment creation works in Zorfly: drawing from the shared question bank, using the test builder, and planning content before you build.",
    eyebrow: "Build",
    lead: "Assessments are assembled in the test builder using questions from the shared question bank. Good results start with a plan made before the first question is added.",
    audience: "Assessment authors and training administrators",
    intent: "Learn how to build an assessment and what to decide first",
    source: "verified",
    layout: "workflow",
    blocks: [
      { type: "steps", heading: "From idea to a ready assessment", steps: [
        { title: "Define the purpose", body: "Write one sentence describing what the assessment should tell you. For example, whether customer-facing staff can catch formatting and spelling errors in outgoing documents." },
        { title: "Choose the mistake types", body: "Decide which kinds of error are in scope: grammatical, spelling, formatting or attention to detail. A narrower scope produces clearer results." },
        { title: "Select questions from the question bank", body: "Zorfly assessments draw on a shared question bank. Browse for questions that match your mistake types and the formats you want to use." },
        { title: "Arrange them in the test builder", body: "Use the test builder to put questions into a sensible order and combine formats, from multiple-choice to practical exercises." },
        { title: "Add instructions", body: "Tell people what they will see and how to respond. See the page on writing fair instructions for guidance." },
        { title: "Preview, then assign", body: "Walk through the assessment as a taker would before assigning it to anyone." }
      ] },
      { type: "text", heading: "Plan content before you build", paragraphs: [
        "It is tempting to open the builder and start picking questions. A short planning pass saves rework. List the skills you want to measure, then check that every question you add maps to one of them. Questions that do not map to a skill add length without adding information.",
        "Think also about the people taking the test. A check for administrative staff will lean on documents and spelling; a check for production teams may lean on images that show a visible fault. Matching content to real work is what makes people feel the test is relevant.",
        "How long the assessment should run and how many questions it needs are your decisions. Zorfly does not prescribe them, so base them on the seriousness of the decision the results will support."
      ] },
      { type: "checklist", heading: "Before you mark an assessment as ready", items: [
        "Every question maps to a stated skill or mistake type.",
        "Formats are mixed deliberately, not by accident.",
        "Instructions are written in plain language.",
        "A second person has previewed the full flow.",
        "You know who the assessment will be assigned to.",
        "You know who will review the results and when."
      ] },
      { type: "callout", heading: "Keep the positioning in mind", body: "The strongest assessments stay close to mistake finding. If a question does not ask someone to notice or identify an error, ask whether it belongs." },
      { type: "cards", heading: "Related building blocks", items: [
        { title: "Formats", body: "Read about multiple-choice and practical formats to choose the right mix." },
        { title: "Design principles", body: "The best practices page covers coverage, difficulty and fairness." },
        { title: "Lifecycle planning", body: "Plan how an assessment moves from draft to retirement." }
      ] }
    ],
    faqs: [
      { q: "Do I write every question myself?", a: "Assessments are built from a shared question bank. Your team can plan which questions to draw on; the details of managing the bank are covered in the question bank and test builder category." },
      { q: "Can I mix formats in one assessment?", a: "Yes, formats range from multiple-choice to practical exercises on images, documents or videos, and the balancing formats page explains how to combine them." }
    ],
    related: ["overview", "multiple-choice-assessments", "practical-assessments", "assessment-design-best-practices"],
    cta: { label: "Explore the test builder", href: "/question-bank-test-builder" }
  },
  {
    slug: "assessment-lifecycle-states",
    title: "Assessment Lifecycle and States",
    h1: "Planning the lifecycle of an assessment",
    seoTitle: "Assessment Lifecycle Planning: Draft to Retirement",
    description: "A planning guide to the lifecycle of an assessment: how to think about drafting, testing, releasing, running and retiring tests so nothing is left unmanaged.",
    eyebrow: "Lifecycle",
    lead: "Every assessment lives through stages, from first idea to retirement. Planning those stages in advance keeps your library tidy and your results trustworthy.",
    audience: "Assessment owners and programme managers",
    intent: "Plan the stages an assessment passes through",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      { type: "cards", heading: "Signals that a test needs attention", intro: "Use these prompts during your evaluation stage to decide whether to keep, revise or retire an assessment.", items: [
        { title: "Questions people dispute", body: "If several takers challenge the same item, the wording or the intended answer may be at fault. Review it before the next round rather than defending it by default." },
        { title: "Standards have moved", body: "A style guide update, a new template or a changed brand rule can make an answer key out of date. Tie review dates to those changes, not only to the calendar." },
        { title: "Questions are becoming familiar", body: "When a test has been taken by many people over a long period, answers can circulate informally. Refresh items and consider rotating questions drawn from your question bank." },
        { title: "The purpose has changed", body: "A test built for onboarding may no longer fit a quarterly refresher. Rewriting the purpose first stops you stretching one test across jobs it was never designed for." }
      ] },
      { type: "text", heading: "Record decisions, not just states", paragraphs: [
        "A register that says only that a test is running tells future colleagues little. Add a short note for each transition: who approved the release, what was changed since the last version, and why the change was made. Two or three sentences are enough, and they save hours when someone later asks why results shifted between rounds.",
        "Where several people can edit assessments, agree who may move a test between stages. Zorfly provides role- and permission-based access, so the practical step is to decide which roles in your company hold that authority and review the list when people change jobs."
      ] },
      { type: "text", heading: "Why think in stages", paragraphs: [
        "An assessment is not finished when it is built. It is reviewed, released, used, evaluated and eventually replaced. Teams that never plan the later stages end up with old tests still circulating, results that cannot be compared and nobody sure which version is current.",
        "This page offers a general planning model. Treat the stage names below as planning vocabulary for your own team rather than a description of specific labels in the product, and agree internally what each stage means for you."
      ] },
      { type: "table", heading: "A planning model for stages", intro: "Adapt the names and responsibilities to your organisation.", columns: ["Stage", "What happens", "Who usually decides"], rows: [
        ["Drafting", "Purpose, skills and questions are chosen", "Assessment author"],
        ["Internal check", "A colleague takes the test and flags unclear items", "Reviewer or subject expert"],
        ["Release", "The assessment is assigned to its audience", "Assessment owner"],
        ["Running", "People take it; results accumulate", "Owner and line managers"],
        ["Evaluation", "You ask whether the test did its job", "Owner with reviewers"],
        ["Retirement", "The test stops being assigned; results are retained as your policy dictates", "Owner with governance lead"]
      ] },
      { type: "steps", heading: "Moving between stages responsibly", steps: [
        { title: "Set exit criteria", body: "Before a test leaves drafting, agree what must be true: reviewed, previewed, instructions written." },
        { title: "Avoid editing live tests casually", body: "Changing questions mid-programme makes earlier and later results harder to compare. If you must change, note when and why." },
        { title: "Schedule an evaluation", body: "Pick a date to look at how questions performed and whether the instructions caused confusion." },
        { title: "Decide what retirement means", body: "Agree whether results stay available for reference and who may reuse the questions." }
      ] },
      { type: "checklist", heading: "Lifecycle housekeeping", items: [
        "Keep a simple register of assessments with owner and purpose.",
        "Record when each assessment was last reviewed.",
        "Name a successor before retiring a test that people depend on.",
        "Tell takers and managers when a programme changes."
      ] }
    ],
    faqs: [
      { q: "Are these the exact states shown in Zorfly?", a: "No. They are a planning model. Use them to structure your own process and map them to how your team manages assessments." },
      { q: "How often should an assessment be reviewed?", a: "That depends on how fast your work and standards change. Set a review rhythm that matches the importance of the decisions the test informs." }
    ],
    related: ["assessment-creation", "assessment-governance", "quarterly-skills-checks", "assignments"]
  },
  {
    slug: "assignments",
    title: "Assignments",
    h1: "Assigning assessments to people and groups",
    seoTitle: "Assign Assessments to Individuals and Groups",
    description: "Learn how assignments work in Zorfly: sending assessments to individuals, groups or org chart units, and planning who should take what and when.",
    eyebrow: "Deliver",
    lead: "Assignments connect a finished assessment to the people who need to take it. You can target individuals, groups or units of your org chart.",
    audience: "Assessment administrators and team managers",
    intent: "Understand how to assign assessments and plan targeting",
    source: "verified",
    layout: "feature",
    blocks: [
      { type: "table", heading: "Choosing a target for common situations", intro: "Illustrative guidance on matching the audience type to the situation, not a prescribed configuration.", columns: ["Situation", "Sensible target", "Why"], rows: [
        ["A new joiner needs a baseline check", "Individual", "The check is tied to one start date and one manager."],
        ["A team shares a recurring error pattern", "Group", "Everyone receives the same check and results are comparable."],
        ["A whole department adopts a new style standard", "Org chart unit", "You avoid listing names and new members fall inside the structure."],
        ["A single person needs a follow-up after learning", "Individual", "The follow-up is personal to the gaps they showed."]
      ] },
      { type: "text", heading: "Communicating an assignment well", paragraphs: [
        "Being assigned a test can feel like being singled out, especially when the reason is not explained. Send a short message ahead of the assignment saying what the test covers, why the group was chosen, roughly how it fits into their week and what will happen with the results. Clear framing improves participation and reduces anxious questions to managers.",
        "Avoid assigning at moments when the audience is least able to concentrate, such as the final day of a financial period or the middle of a product launch. Because timing and reminders are configured by your company, you can pick a window that respects workloads and still leaves enough time for retakes where your policy allows them."
      ] },
      { type: "cards", heading: "Three ways to target an assessment", items: [
        { title: "Individuals", body: "Assign to a specific person, for example after a mistake pattern was noticed in their work or when someone joins." },
        { title: "Groups", body: "Assign to a group of people who share a role, project or cohort, so everyone takes the same check." },
        { title: "Org chart units", body: "Because Zorfly lets companies build org charts, you can aim an assessment at a part of the organisation rather than listing names one by one." }
      ] },
      { type: "text", heading: "Why assignments are a separate step", paragraphs: [
        "Keeping assignment separate from creation means one assessment can serve many audiences. The same test can be given to a new cohort this month and to another team later, while the content stays managed in one place.",
        "Assignments also work alongside scheduled assessments and automated reminders, which help make sure people actually complete what they were given. Timing and reminder settings are configured by your company, so agree a sensible rhythm with the people affected rather than relying on defaults."
      ] },
      { type: "steps", heading: "Planning an assignment round", steps: [
        { title: "Confirm the audience", body: "Write down who should take the test and why. If you cannot explain why someone is included, reconsider." },
        { title: "Choose the targeting method", body: "Pick individuals for exceptions, groups for cohorts and org chart units for broad coverage." },
        { title: "Communicate in advance", body: "Tell people what is coming, why, and what support is available. The instructions page for takers helps here." },
        { title: "Set expectations on timing", body: "Decide when the assessment opens and when you expect it to be finished." },
        { title: "Monitor and follow up", body: "Check who has not started and use reminders rather than ad hoc chasing." }
      ] },
      { type: "callout", heading: "Access is permissioned", body: "Zorfly applies role- and permission-based access throughout, so who may create assignments is something your company controls. Decide which roles should assign and which should only view." },
      { type: "checklist", heading: "Assignment sanity checks", items: [
        "The assessment has been previewed and is ready.",
        "The target audience matches the stated purpose.",
        "People have been warned in advance.",
        "A reviewer is ready for when results arrive.",
        "Follow-up reminders are planned."
      ] }
    ],
    faqs: [
      { q: "Can I assign the same assessment to different groups at different times?", a: "Yes, assignments are separate from the assessment itself, so you can reuse one assessment for several audiences." },
      { q: "Do assigned people see each other's results?", a: "Visibility depends on role- and permission-based access configured by your company. Plan this deliberately." }
    ],
    related: ["assigning-by-org-chart", "assessment-creation", "taker-experience", "results"],
    cta: { label: "Log in to Zorfly", href: "https://app.zorfly.com/log-in" }
  },
  {
    slug: "assigning-by-org-chart",
    title: "Assigning by Org Chart",
    h1: "Assigning assessments through your org chart",
    seoTitle: "Assign Assessments by Org Chart Unit | Zorfly",
    description: "Use your org chart to reach the right people: how targeting units works, what to prepare, and how to keep large rollouts fair and understandable.",
    eyebrow: "Org chart",
    lead: "Zorfly lets companies build org charts. That structure can be used to aim an assessment at a whole unit instead of managing long lists of names.",
    audience: "HR leads, department heads and assessment administrators",
    intent: "Plan assessment rollouts using organisational structure",
    source: "verified",
    layout: "usecase",
    blocks: [
      { type: "table", heading: "Org chart readiness at a glance", intro: "Advice on what to verify in your structure before using it as an assignment target.", columns: ["Check", "What to look for", "Risk if ignored"], rows: [
        ["Placement", "Each person sits in the unit that matches their current role", "Someone receives a test meant for another function"],
        ["Naming", "Unit names are clear and not duplicated", "Administrators pick the wrong unit by mistake"],
        ["Ownership", "Each unit has a manager who will follow up", "Results arrive with nobody to act on them"],
        ["Currency", "Moves and leavers are reflected promptly", "Stale membership skews who takes what"]
      ] },
      { type: "text", heading: "Handling people who sit between units", paragraphs: [
        "Real organisations are rarely tidy. Some people work across two teams, cover for colleagues or are temporarily seconded. Decide in advance how such cases are handled: assign them individually, place them in the unit where their manager sits, or exclude them from a round and schedule a later one. Writing the rule down means administrators apply it consistently.",
        "It also helps to sanity check the audience after targeting a unit. Look at the list of people it covers before releasing, and compare it with your expectation. A thirty-second glance catches most targeting errors before anyone receives an unexpected invitation."
      ] },
      { type: "text", heading: "Why structure helps", paragraphs: [
        "When a company grows, lists of names go out of date quickly. An org chart expresses who belongs where, so aiming an assessment at a unit follows the organisation as it is, not as it was when someone last updated a spreadsheet.",
        "The approach pairs naturally with access control. Because the platform is role- and permission-based, a manager's reach can follow the part of the chart they are responsible for, subject to how your company configures it."
      ] },
      { type: "text", heading: "Illustrative example", paragraphs: [
        "Illustrative example: a company decides every team that sends documents to customers should complete a proofreading check. Rather than listing individuals, the administrator targets the customer-facing units on the org chart, then adds a single person from another unit who recently moved into a customer role. No figures are implied; the example only shows how unit and individual targeting combine."
      ] },
      { type: "steps", heading: "Preparing your org chart for assessment use", steps: [
        { title: "Check the structure reflects reality", body: "Units should match how work and reporting actually happen." },
        { title: "Clean up people placement", body: "Make sure each person sits in the right unit, since targeting follows placement." },
        { title: "Decide the level of targeting", body: "A broad unit suits company-wide standards; a narrow one suits role-specific checks." },
        { title: "Agree exceptions", body: "Plan who is added or excluded individually, and note why." }
      ] },
      { type: "cards", heading: "Things to think about", items: [
        { title: "Fairness", body: "Everyone who does the same kind of work should face comparable assessments. Org chart targeting helps keep that consistent." },
        { title: "Communication", body: "Managers of targeted units should know in advance so they can support their people." },
        { title: "Reorganisations", body: "When teams change, review standing assignments so no one is missed or doubled up." }
      ] },
      { type: "checklist", heading: "Before a unit-wide rollout", items: [
        "The org chart has been reviewed recently.",
        "Unit managers have been informed.",
        "A support route exists for questions.",
        "Results review responsibilities are assigned per unit."
      ] }
    ],
    faqs: [
      { q: "Can I combine unit targeting with individual additions?", a: "Assignments can reach individuals, groups and org chart units, so combining approaches for exceptions is a normal way to plan." },
      { q: "Who maintains the org chart?", a: "Your company builds and maintains it inside its own isolated workspace." }
    ],
    related: ["assignments", "assessment-governance", "quarterly-skills-checks", "results-review-workflow"]
  },
  {
    slug: "multiple-choice-assessments",
    title: "Multiple-Choice Assessments",
    h1: "Multiple-choice assessments for mistake finding",
    seoTitle: "Multiple-Choice Mistake Finding Assessments",
    description: "How multiple-choice questions fit into Zorfly assessments, what they measure well for spelling, grammar and formatting, and how to write them carefully.",
    eyebrow: "Formats",
    lead: "Multiple-choice is the simplest format Zorfly supports. Used well, it is a fast way to check recognition of common errors.",
    audience: "Assessment authors",
    intent: "Decide when and how to use multiple-choice questions",
    source: "verified",
    layout: "guide",
    blocks: [
      { type: "table", heading: "Weak versus stronger option sets", intro: "Illustrative patterns for writing the answer choices of a proofreading question.", columns: ["Weak pattern", "Why it fails", "Stronger pattern"], rows: [
        ["One option is obviously absurd", "Takers eliminate it without reading the text", "Every option is a plausible correction"],
        ["Options differ in length", "The longest answer is guessed as correct", "Keep options similar in length and form"],
        ["All of the above", "Rewards test-taking tricks over skill", "Offer separate, independent options"],
        ["Two options are equally correct", "Fair takers are penalised", "Review each option with a colleague"]
      ] },
      { type: "text", heading: "Using multiple-choice as a screening layer", paragraphs: [
        "Because multiple-choice items are straightforward to score automatically, they work well as a broad first layer: they cover many error types quickly and indicate where a deeper practical exercise might be worthwhile. Treat the two formats as partners rather than rivals.",
        "Spread questions across the error families you care about, such as spelling, grammar, formatting and attention to detail, instead of clustering them in one area. A balanced spread means a low overall result can be traced to a specific family when you look at the capability gaps."
      ] },
      { type: "text", heading: "What multiple-choice does well", paragraphs: [
        "Zorfly formats range from multiple-choice to practical exercises. Multiple-choice sits at the accessible end. A taker reads a prompt and selects from options, which makes the format quick to complete and well suited to automated scoring.",
        "In a mistake finding context, a question might present a short sentence and ask which option contains the spelling error, or which version of a passage is correctly formatted. These questions test recognition of rules people should know cold."
      ] },
      { type: "cards", heading: "Good uses", items: [
        { title: "Rule recognition", body: "Checking whether people know a convention, such as consistent formatting of lists or common spelling traps." },
        { title: "Quick screening", body: "A short multiple-choice section can give an early signal before deeper practical exercises." },
        { title: "Foundation checks", body: "New starters can show baseline knowledge before moving on to hands-on tasks." }
      ] },
      { type: "steps", heading: "Writing a solid question", steps: [
        { title: "Test one thing", body: "Each question should hinge on a single error or rule." },
        { title: "Write one clearly correct answer", body: "If experts could debate it, rewrite it." },
        { title: "Make distractors plausible", body: "Wrong options should reflect real mistakes people make, not obvious nonsense." },
        { title: "Keep options similar in length", body: "A longer option often looks like the right one, which rewards guessing." },
        { title: "Avoid trick wording", body: "The challenge should be noticing the mistake, not decoding the question." }
      ] },
      { type: "callout", heading: "Know the limit", body: "Multiple-choice shows recognition when the error is pointed at. It shows less about whether someone spots an error unprompted in a full document. Pair it with practical exercises when that matters." },
      { type: "checklist", heading: "Review checklist for each question", items: [
        "One defensible correct answer.",
        "Distractors that reflect real errors.",
        "No clues from grammar or length.",
        "Relevant to the roles being assessed."
      ] }
    ],
    faqs: [
      { q: "Is multiple-choice scored automatically?", a: "Automated scoring is a Zorfly capability, and objective formats like multiple-choice suit it well." },
      { q: "Should I use only multiple-choice?", a: "Rarely. See balancing formats for how to combine it with practical exercises." }
    ],
    related: ["practical-assessments", "automated-scoring", "balancing-formats", "assessment-design-best-practices"]
  },
  {
    slug: "practical-assessments",
    title: "Practical Assessments",
    h1: "Practical assessments: finding faults in real material",
    seoTitle: "Practical Fault Finding Assessments | Zorfly",
    description: "Practical exercises in Zorfly ask people to identify faults in images, documents or videos. Learn when they beat multiple-choice and how to plan them.",
    eyebrow: "Formats",
    lead: "Practical assessments ask people to find faults in realistic material rather than choose from a list. They come closest to what the job actually requires.",
    audience: "Assessment authors and training managers",
    intent: "Understand practical exercise formats and when to use them",
    source: "verified",
    layout: "feature",
    blocks: [
      { type: "steps", heading: "Moving from a real task to an exercise", intro: "General advice for turning everyday work into assessable material.", steps: [
        { title: "Collect typical errors", body: "Gather the genuine kinds of mistakes your team makes, with identifying detail removed. Real patterns make the exercise credible." },
        { title: "Decide what counts as a fault", body: "List every fault that is planted, and agree an answer key before anyone attempts it, so scoring is not improvised afterwards." },
        { title: "Plant a manageable set", body: "Too few faults makes the exercise trivial and too many makes it exhausting. Pilot it with a colleague to see where it feels right." },
        { title: "Test the instructions", body: "Ask a person who did not build it to read the instructions and say what they would do. Their confusion shows what to rewrite." }
      ] },
      { type: "cards", heading: "Pitfalls to avoid", items: [
        { title: "Hidden faults nobody agreed on", body: "If reviewers disagree whether something is a fault, remove it or clarify the standard before release." },
        { title: "Faults that need outside knowledge", body: "Keep faults detectable from the material and the stated standards, not from trivia a newcomer could not know." },
        { title: "Overlong exercises", body: "Attention drops over a long document. Several shorter exercises often reveal more than one marathon." }
      ] },
      { type: "text", heading: "What makes an assessment practical", paragraphs: [
        "In a practical exercise the taker works with material that resembles real work and has to find what is wrong. Zorfly supports practical exercises that identify faults in images, documents and videos. These are the formats that separate someone who knows the rules from someone who can apply them under realistic conditions.",
        "Practical exercises tend to take more effort to design than multiple-choice, but they reveal more. They test whether attention to detail holds up when nobody has told you where to look."
      ] },
      { type: "cards", heading: "The three practical formats", items: [
        { title: "Image fault identification", body: "Spot what is wrong in a picture, such as a labelling slip or a visible defect. See the dedicated page." },
        { title: "Document fault identification", body: "Find spelling, grammar and formatting errors inside realistic documents." },
        { title: "Video fault identification", body: "Notice problems that unfold over time in video material." }
      ] },
      { type: "steps", heading: "Designing a practical exercise", steps: [
        { title: "Start from real work", body: "Look at the mistakes that actually occur in your organisation and build exercises around them." },
        { title: "Decide what counts as a fault", body: "List the faults the material contains so scoring is consistent." },
        { title: "Keep material focused", body: "Too many faults overwhelm; too few waste the exercise. Choose a balance that fits your purpose." },
        { title: "Test it on a colleague", body: "A colleague who attempts the exercise will quickly find ambiguities you missed." }
      ] },
      { type: "table", heading: "Multiple-choice and practical compared", columns: ["Aspect", "Multiple-choice", "Practical"], rows: [
        ["Effort to build", "Lower", "Higher"],
        ["Realism", "Moderate", "High"],
        ["Shows unprompted detection", "Limited", "Strong"],
        ["Fit for quick screening", "Strong", "Depends on design"]
      ] },
      { type: "callout", heading: "Keep it fair", body: "Practical exercises must have clear answers. If reviewers could disagree about whether something is a fault, tighten the material or the scoring guidance before assigning it." }
    ],
    faqs: [
      { q: "Do practical assessments score automatically?", a: "Automated scoring is part of the platform. Where your design needs human judgement, the scoring review page explains how to plan for it." },
      { q: "Are there other practical formats?", a: "Zorfly supports faults in images, documents and videos. Plan within those formats." }
    ],
    related: ["image-fault-identification", "document-fault-identification", "video-fault-identification", "balancing-formats"]
  },
  {
    slug: "image-fault-identification",
    title: "Image Fault Identification",
    h1: "Image fault identification assessments",
    seoTitle: "Image Fault Identification Assessment Guide",
    description: "Plan image-based fault finding tests: what kinds of faults suit images, how to choose material and how to keep the exercise clear and fair to takers.",
    eyebrow: "Practical format",
    lead: "In image fault identification, people examine a picture and point out what is wrong. It tests visual attention to detail.",
    audience: "Assessment authors in quality, operations and design-adjacent roles",
    intent: "Plan good image-based exercises",
    source: "verified",
    layout: "usecase",
    blocks: [
      { type: "cards", heading: "Kinds of visual faults worth testing", intro: "Advice on image-based faults that suit attention-to-detail checks.", items: [
        { title: "Text inside images", body: "Spelling or wording errors in labels, signs, banners or captions are common and easy to verify." },
        { title: "Alignment and layout", body: "Misaligned elements, inconsistent spacing or cropped content show whether takers notice presentation detail." },
        { title: "Inconsistent branding", body: "Wrong logo versions or off-standard colours test knowledge of the standards you have communicated." },
        { title: "Mismatched content", body: "Numbers, names or dates that disagree between parts of an image test careful cross-checking." }
      ] },
      { type: "text", heading: "Accessibility and clarity of the image itself", paragraphs: [
        "A fault should be a difference in the material, never a limitation of the picture. Use images clear enough to be read on the devices your people use, and avoid compression that makes a legitimate detail look like an error.",
        "Consider whether any taker may need a different arrangement, such as magnification, and talk to your own people team about how you handle adjustments. Zorfly lets you set up assessments, but decisions about accommodation are for your organisation to define."
      ] },
      { type: "text", heading: "Where images fit", paragraphs: [
        "Zorfly supports practical exercises that identify faults in images. This suits roles where visual checking matters: reviewing labels, signage, layouts, product visuals or screenshots of customer-facing material.",
        "Because the taker is looking rather than reading, this format reveals a different kind of attentiveness from document exercises. Someone strong at proofreading text may still miss a visual inconsistency, and the reverse is also true."
      ] },
      { type: "text", heading: "Illustrative example", paragraphs: [
        "Illustrative example: a team prepares customer notices. An author builds an exercise from an image of a notice containing a misspelt heading, mismatched fonts and a misaligned logo. Takers are asked to find the faults. The author lists the intended faults beforehand so scoring is consistent."
      ] },
      { type: "steps", heading: "Building an image exercise", steps: [
        { title: "Choose a realistic image", body: "Use material that resembles what people handle at work." },
        { title: "Define the faults", body: "Write down each fault and why it is a fault before anyone takes the test." },
        { title: "Check legibility", body: "Make sure faults can be seen at the size takers will view the image." },
        { title: "Avoid accidental faults", body: "If the image contains unintended flaws, takers may flag them and create scoring confusion." },
        { title: "Pilot it", body: "Ask a colleague to attempt it and compare what they found with your list." }
      ] },
      { type: "checklist", heading: "Quality checks", items: [
        "Every intended fault is unambiguous.",
        "The image is relevant to the audience's work.",
        "Instructions say what kind of fault to look for.",
        "There are no sensitive or confidential details in the image.",
        "Accessibility needs of takers have been considered."
      ] },
      { type: "callout", heading: "Confidentiality", body: "Use images you are permitted to use. Avoid real customer data in assessment material." }
    ],
    faqs: [
      { q: "Can images and documents appear in the same assessment?", a: "Yes, formats can be combined. See balancing formats." },
      { q: "How many faults should an image contain?", a: "That is your design decision. Choose a number that fits the skill you want to test, and avoid overloading the exercise." }
    ],
    related: ["practical-assessments", "document-fault-identification", "video-fault-identification", "automated-scoring"]
  },
  {
    slug: "document-fault-identification",
    title: "Document Fault Identification",
    h1: "Document fault identification: spelling, grammar and formatting",
    seoTitle: "Document Fault Identification Assessments",
    description: "Design document-based mistake finding exercises that test spelling, grammar and formatting skills. Planning advice for authors building realistic proofreading tests.",
    eyebrow: "Practical format",
    lead: "Document fault identification puts the taker in a proofreader's seat. It is the format closest to Zorfly's core purpose.",
    audience: "Assessment authors, content and administrative team leads",
    intent: "Plan document-based proofreading assessments",
    source: "verified",
    layout: "guide",
    blocks: [
      { type: "table", heading: "Planning fault coverage in one document", intro: "A planning aid for balancing the families of faults inside a single exercise.", columns: ["Fault family", "Example idea", "Mix guidance"], rows: [
        ["Spelling", "A commonly confused word that spell checkers accept", "Include some obvious and some subtle"],
        ["Grammar", "Subject and verb disagreement in a long sentence", "Prefer errors that matter in your writing"],
        ["Formatting", "Inconsistent heading styles or list punctuation", "Reflect your house style"],
        ["Attention to detail", "A figure that differs between summary and body", "Make it checkable from the document"]
      ] },
      { type: "text", heading: "Choosing realistic documents", paragraphs: [
        "The best exercise documents look like what your people actually handle: a customer reply, a report extract, a procedure sheet or a form. When the document resembles daily work, a good result is more likely to reflect what the person does on the job.",
        "Keep the document length proportionate. A single page with a deliberate spread of faults is usually easier to mark and discuss than many pages with scattered ones. Always write the answer key in plain language that a reviewer can apply without guessing, and note any acceptable alternative corrections."
      ] },
      { type: "text", heading: "The core of mistake finding", paragraphs: [
        "Zorfly is designed for evaluating common workplace errors: grammatical, spelling, formatting and attention-to-detail mistakes. Document exercises exercise all four. A taker is given a document and must identify the faults within it.",
        "This format is valuable because documents are where most workplace mistakes live: emails, reports, letters, forms, policies. A realistic document with realistic errors shows far more about someone than a list of rules recited."
      ] },
      { type: "cards", heading: "Fault families to plan around", items: [
        { title: "Spelling", body: "Misspellings, and the trickier case of correctly spelled but wrong words." },
        { title: "Grammar", body: "Agreement slips, tense changes and punctuation problems." },
        { title: "Formatting", body: "Inconsistent headings, spacing, list styles and alignment." },
        { title: "Attention to detail", body: "Mismatched names, dates or references within the same document." }
      ] },
      { type: "steps", heading: "Writing the exercise", steps: [
        { title: "Draft a clean version", body: "Start with a correct document so you know exactly what you introduced." },
        { title: "Insert faults deliberately", body: "Add each error on purpose and keep a master list with a note on why it is wrong." },
        { title: "Spread difficulty", body: "Include obvious faults and subtle ones so results discriminate between skill levels." },
        { title: "Keep it natural", body: "The document should read like something someone could really produce." },
        { title: "Test with someone else", body: "Check that the faults you intended are the only ones people find." }
      ] },
      { type: "callout", heading: "Dialect consistency", body: "Choose British or American conventions and state which one applies in the instructions. Otherwise correct spellings can look like faults." },
      { type: "checklist", heading: "Before you publish", items: [
        "The fault list is complete and reviewed.",
        "Style conventions are stated.",
        "Difficulty is spread deliberately.",
        "The document is plausible for the audience's role."
      ] }
    ],
    faqs: [
      { q: "Can I include formatting faults?", a: "Yes. Formatting is one of the mistake families Zorfly is designed to evaluate." },
      { q: "How do I avoid disputes about what counts as an error?", a: "State the style conventions in the instructions and keep a reviewed fault list for scoring." }
    ],
    related: ["practical-assessments", "image-fault-identification", "writing-fair-instructions", "scoring-review"]
  },
  {
    slug: "video-fault-identification",
    title: "Video Fault Identification",
    h1: "Video fault identification assessments",
    seoTitle: "Video Fault Identification Assessment Planning",
    description: "How to plan video-based fault finding exercises: choosing clips, defining faults that unfold over time and being fair to takers in a timed context.",
    eyebrow: "Practical format",
    lead: "Video exercises ask takers to notice problems that appear and disappear over time. They test sustained attention in ways static material cannot.",
    audience: "Assessment authors in training, quality and media-related teams",
    intent: "Plan video-based fault exercises",
    source: "verified",
    layout: "usecase",
    blocks: [
      { type: "table", heading: "What can go wrong in a video exercise", intro: "General planning advice for video material.", columns: ["Element", "Possible fault to plant", "Planning note"], rows: [
        ["On-screen text", "Misspelt title or caption", "Keep it visible long enough to read"],
        ["Spoken content", "Statement conflicting with on-screen text", "Prepare a written transcript for your answer key"],
        ["Process steps", "A step shown out of order", "Document the correct order beforehand"],
        ["Presentation", "Inconsistent branding or formatting", "Reference your stated standards"]
      ] },
      { type: "text", heading: "Keep the material light and relevant", paragraphs: [
        "Video places more demand on takers' devices and connections than text does. Prefer short clips focused on the faults you want to find, and avoid material whose value depends on high resolution unless you are sure your audience can view it comfortably.",
        "Decide also whether takers may replay the clip, and tell them in the instructions. A rule applied inconsistently is a fairness problem, whereas a rule stated clearly lets everyone prepare the same way. Review the clip yourself on a typical device before assigning it."
      ] },
      { type: "text", heading: "Why video is different", paragraphs: [
        "Zorfly supports practical exercises where people identify faults in video. Unlike a document, a video does not wait for the viewer. A fault may appear for a moment, such as an on-screen caption with a typo, a procedure step performed incorrectly or a graphic that does not match the narration.",
        "That time dimension makes video a strong test of attentiveness, and also a format where fairness needs extra thought. Takers should know in advance how the exercise works and what they are looking for."
      ] },
      { type: "text", heading: "Illustrative example", paragraphs: [
        "Illustrative example: a training team records a short walkthrough of a customer process. The author plants a caption spelling error, a step shown out of order and a mismatched label on screen. The author notes where each fault occurs so scoring can be checked against the recording."
      ] },
      { type: "steps", heading: "Preparing a video exercise", steps: [
        { title: "Script the faults", body: "Decide exactly which faults appear and where, before recording or selecting the clip." },
        { title: "Keep the clip purposeful", body: "Long clips tire people without adding information. Choose length by purpose." },
        { title: "Check audio and visual clarity", body: "Faults should be detectable by someone with a reasonable viewing setup." },
        { title: "Explain the viewing rules", body: "Tell takers how the exercise behaves so surprises are not part of the test." },
        { title: "Run a pilot", body: "Have a colleague watch and compare what they spot against your script." }
      ] },
      { type: "cards", heading: "Fairness points", items: [
        { title: "Accessibility", body: "Think about takers who rely on captions or other support and how your design treats them." },
        { title: "Technology", body: "Consider that devices and connections vary." },
        { title: "Clarity of faults", body: "Faults should be unmistakable once pointed out, not matters of opinion." }
      ] },
      { type: "checklist", heading: "Checks before assigning", items: [
        "Fault script matches the recording.",
        "No confidential content appears on screen.",
        "Instructions explain the format.",
        "A pilot taker's findings were compared with the script."
      ] }
    ],
    faqs: [
      { q: "Is video harder to score?", a: "It can need more careful fault definitions. Plan the fault list before building the exercise." },
      { q: "Should video be the main format?", a: "Usually it works best alongside other formats. See balancing formats." }
    ],
    related: ["practical-assessments", "image-fault-identification", "balancing-formats", "taker-experience"]
  },
  {
    slug: "automated-scoring",
    title: "Automated Scoring",
    h1: "Automated scoring: faster, more consistent marking",
    seoTitle: "Automated Scoring for Mistake Finding Tests",
    description: "Understand what automated scoring means in Zorfly, why it helps consistency and speed, and how to design questions so automatic marking stays fair.",
    eyebrow: "Scoring",
    lead: "Zorfly scores assessments automatically, so results do not wait for someone to mark every answer by hand.",
    audience: "Assessment owners and reviewers",
    intent: "Understand automated scoring and how to design for it",
    source: "verified",
    layout: "feature",
    blocks: [
      { type: "table", heading: "Matching question design to scoring clarity", intro: "Advice on how question design affects how cleanly results can be marked.", columns: ["Design choice", "Effect on scoring", "Advice"], rows: [
        ["One clearly correct answer", "Marked consistently", "Preferred where possible"],
        ["Several acceptable answers", "Needs all to be defined", "List every accepted variant in advance"],
        ["Ambiguous wording", "Disputes after marking", "Pilot and rewrite before release"],
        ["Open interpretation", "Hard to mark automatically", "Redesign or plan human review"]
      ] },
      { type: "text", heading: "Explaining scores to takers", paragraphs: [
        "Automated scoring is only useful if people trust it. Tell takers before the test how results will be produced and what happens if they believe a question was unfair. When an answer key is clear and the process is stated, the number carries more credibility.",
        "Managers who receive scores need guidance too. Remind them that a single score is a snapshot of one test on one occasion, and that follow-up conversations and learning matter more than the figure alone. Scoring settings and rules are defined by your company, so document them in your own handbook.",
        "Consider also publishing a short, plain-language note describing the kinds of mistakes the test covers, so nobody feels that marking is a black box. Transparency about scope is different from revealing the questions, and it helps takers prepare for the right things."
      ] },
      { type: "text", heading: "What automated scoring gives you", paragraphs: [
        "Automated scoring is a verified part of the Zorfly platform. Once people submit an assessment, answers are marked by the system rather than by a person working through a pile of responses. That removes a slow, repetitive task and applies the same rules to every taker.",
        "Consistency is the quieter benefit. Two human markers can differ, and one marker can drift over a long afternoon. Automated marking applies the same answer key each time, which supports fairer comparisons between people and between groups.",
        "The specific scoring rules for a given question, including how partial credit is treated where it applies, are set up by your company when the assessment is designed. This page does not describe internal algorithms, because the aim is to help you plan, not to promise mechanics."
      ] },
      { type: "cards", heading: "What this means in practice", items: [
        { title: "Speed", body: "Results become available without a manual marking stage, so managers can act while the assessment is still fresh in everyone's mind." },
        { title: "Consistency", body: "The same answer key is applied to everyone." },
        { title: "Scale", body: "Large cohorts, whether a whole unit or a recruitment campaign, can be handled without a marking backlog." }
      ] },
      { type: "steps", heading: "Designing questions that score cleanly", steps: [
        { title: "Make answers unambiguous", body: "A question scores well when there is a clear right answer. Ambiguity creates disputes no matter how the marking is done." },
        { title: "Define faults precisely in practical exercises", body: "List every intended fault so there is no argument over what counts." },
        { title: "Test with a colleague", body: "If a thoughtful colleague gives an answer you did not anticipate, refine the question." },
        { title: "Plan a sample check", body: "Review a handful of scored results after the first run. See scoring review for how." }
      ] },
      { type: "callout", heading: "Automation is not the end of judgement", body: "Automated scoring tells you what was answered against your key. People still decide what the results mean, which is why result and review workflows matter." },
      { type: "checklist", heading: "Before relying on automated scores", items: [
        "Answer keys have been checked by a second person.",
        "Ambiguous questions have been rewritten.",
        "A reviewer will sample early results.",
        "People know how and when to ask about a score."
      ] }
    ],
    faqs: [
      { q: "Does automated scoring replace reviewers?", a: "No. It removes manual marking, but reviewers still interpret results and handle questions. See the scoring review and results review workflow pages." },
      { q: "Is scoring the same for every format?", a: "Plan each format on its own terms. Objective formats suit automatic marking naturally; practical exercises need carefully defined faults." }
    ],
    related: ["scoring-review", "results", "multiple-choice-assessments", "pass-marks-planning"]
  },
  {
    slug: "scoring-review",
    title: "Scoring Review",
    h1: "Reviewing scores for accuracy and fairness",
    seoTitle: "Scoring Review: Check Automated Scores Fairly",
    description: "A practical approach to scoring review: how to sample automated results, spot problem questions and handle taker queries without undermining trust.",
    eyebrow: "Scoring",
    lead: "Automated scores still deserve a sanity check. A short, structured review catches faulty questions early and keeps takers confident.",
    audience: "Reviewers, assessment owners and HR partners",
    intent: "Learn how to review scoring outcomes",
    source: "general-guidance",
    layout: "workflow",
    blocks: [
      { type: "cards", heading: "Questions to ask when reviewing an item", items: [
        { title: "Is the key right?", body: "Re-read the intended answer against your current standards. Keys written months ago can be quietly out of date." },
        { title: "Is there another valid answer?", body: "Takers sometimes find a reasonable alternative that the author overlooked. Decide how to treat it and how to record the decision." },
        { title: "Did the wording mislead?", body: "If strong performers missed an item, the wording may be steering them away from the intended meaning." },
        { title: "Was the format at fault?", body: "An item can fail because of how it was displayed rather than what it asked. Check the layout as takers saw it." }
      ] },
      { type: "text", heading: "Handling corrections fairly", paragraphs: [
        "When a review finds a problem, decide on a consistent remedy before looking at whose result benefits. Common approaches are to accept all reasonable answers, to remove the item from consideration or to correct the key; whichever you choose, apply it to everyone who took the test, not only to those who complained.",
        "Keep a short record of what was changed, when and why. If the same question gets flagged in later rounds, the record shows whether it has already been reviewed and prevents the same discussion happening repeatedly."
      ] },
      { type: "text", heading: "Why review what is automatic", paragraphs: [
        "Zorfly scores automatically, which is a strength, but a scoring key is only as good as its author. A mistyped answer or an ambiguous question will be applied consistently, which means the error repeats for every taker. A short review after the first run is the cheapest insurance you can buy.",
        "This page offers general review advice. The goal is not to doubt the system but to confirm that your content and answer keys behave as you intended."
      ] },
      { type: "steps", heading: "A simple scoring review routine", steps: [
        { title: "Look for outliers", body: "If almost everyone misses one question, ask whether the question or the key is at fault before assuming a skills gap." },
        { title: "Read a sample of answers", body: "Check a handful of responses against the key, particularly for practical exercises where a taker may have identified a fault you did not list." },
        { title: "Review contested items", body: "Where a taker raises a query, examine the question on its merits and decide whether the key needs adjusting." },
        { title: "Record decisions", body: "Note any key change, why it was made and who approved it." },
        { title: "Communicate outcomes", body: "If a correction affects results, tell the people affected clearly and without delay." }
      ] },
      { type: "table", heading: "Signals and likely causes", columns: ["Signal", "Possible cause", "Sensible response"], rows: [
        ["Nearly everyone fails one question", "Ambiguous wording or wrong key", "Re-read the question and key with a colleague"],
        ["Everyone passes a question easily", "Question too easy or answer given away", "Consider whether it adds information"],
        ["Takers report an unlisted valid fault", "Accidental error in the material", "Update fault list and fix material"],
        ["Strong takers score oddly low", "Instructions unclear", "Review instruction wording"]
      ] },
      { type: "callout", heading: "Be transparent", body: "People accept results more readily when they know a review step exists and how queries are handled. Describe the route in your instructions." },
      { type: "checklist", heading: "Reviewer checklist", items: [
        "Sample taken from early results.",
        "Outlier questions examined.",
        "Any key change documented.",
        "Affected people informed.",
        "Question marked for improvement in the next version."
      ] }
    ],
    faqs: [
      { q: "How much should I review?", a: "Enough to feel confident, and more for high-stakes use such as recruitment. Decide in advance rather than reacting to complaints." },
      { q: "Who should do the review?", a: "Someone who understands the content and is not the sole author of the question. A second pair of eyes helps." }
    ],
    related: ["automated-scoring", "results-review-workflow", "assessment-governance", "retakes-and-retake-policy"]
  },
  {
    slug: "results",
    title: "Results",
    h1: "Assessment results: reading them well",
    seoTitle: "Reading Assessment Results in Zorfly",
    description: "What assessment results are for, who should see them, and how to read mistake finding outcomes in a way that supports fair decisions and targeted development.",
    eyebrow: "Results",
    lead: "Results turn answers into information. How you read and share them decides whether the assessment helps people or just ranks them.",
    audience: "Managers, HR partners and assessment owners",
    intent: "Understand how to use and interpret assessment results",
    source: "verified",
    layout: "reference",
    blocks: [
      { type: "table", heading: "Matching results to audiences", intro: "Advice on what different readers usually need from the same result.", columns: ["Reader", "Typically needs", "Care points"], rows: [
        ["The taker", "Clear feedback on what to improve", "Frame constructively"],
        ["Line manager", "Where support is needed in the team", "Avoid ranking people unfairly"],
        ["Learning owner", "Patterns that suggest content to provide", "Look at groups before individuals"],
        ["Programme owner", "Whether the assessment itself works", "Separate test quality from taker ability"]
      ] },
      { type: "text", heading: "Turning a result into a next step", paragraphs: [
        "A result has value only when something follows it. Because Zorfly highlights specific capability gaps, the natural follow-up is targeted learning material for the people concerned, with a later check to see whether the gap has closed.",
        "Agree who has the conversation with the taker, how soon it happens and what support is offered. Treat results as an input to a discussion, not a verdict. Where results will inform a significant decision, make sure the assessment was suitable for that purpose and that the person had a fair chance to demonstrate their skill."
      ] },
      { type: "text", heading: "What results are for", paragraphs: [
        "Results are produced from automated scoring once assessments are submitted. Zorfly includes results and reviews as part of its assessment component, alongside reporting features such as dashboards, analytics, data exports and certificates, which are covered in the reporting category.",
        "The aim of results is not simply to produce a number. It is to answer the question you set out to ask: can these people find these kinds of mistakes? Because Zorfly highlights specific capability gaps, results can point toward targeted learning materials for the right employees rather than generic training for everyone."
      ] },
      { type: "cards", heading: "Questions results can help answer", items: [
        { title: "Who needs support?", body: "Identify individuals whose results suggest a specific gap, such as formatting or spelling." },
        { title: "Where are group patterns?", body: "Look for common weak spots across a unit that suggest a training need." },
        { title: "Did the assessment work?", body: "Unusual patterns may reveal weak questions, not weak people." },
        { title: "Who is ready?", body: "In recruitment or certification contexts, results help decide who progresses." }
      ] },
      { type: "checklist", heading: "Principles for responsible use", items: [
        "Decide who may see individual results before the assessment starts.",
        "Look at patterns, not single scores in isolation.",
        "Combine results with other evidence for important decisions.",
        "Share outcomes with takers constructively.",
        "Connect gaps to learning, not just labels."
      ] },
      { type: "text", heading: "Reading results with care", paragraphs: [
        "A result reflects one occasion. Someone may have had a bad day, a noisy room or a misunderstanding of the instructions. That is why retake policy and review workflow exist. Treat a low result as a prompt for a conversation and a plan, not an automatic verdict.",
        "Access to results is governed by role- and permission-based access control, configured by your company. Think about whether line managers, HR, trainers and the takers themselves each need to see what, and set it up deliberately."
      ] },
      { type: "callout", heading: "No fixed thresholds", body: "What counts as a strong or weak result is your company's decision. See pass marks planning for how to set that thoughtfully." }
    ],
    faqs: [
      { q: "Can results lead to learning recommendations?", a: "Zorfly highlights capability gaps so targeted learning materials can reach the right employees. See assessment and learning." },
      { q: "Where do I find dashboards and exports?", a: "Those belong to the reporting category, which has its own pages." }
    ],
    related: ["results-review-workflow", "automated-scoring", "assessment-and-learning", "pass-marks-planning"],
    cta: { label: "Explore reporting", href: "/reporting" }
  },
  {
    slug: "results-review-workflow",
    title: "Results Review Workflow",
    h1: "A workflow for reviewing assessment results",
    seoTitle: "Results Review Workflow for Assessments",
    description: "Set up a clear workflow for reviewing assessment results: who looks first, how queries are handled and how decisions are recorded in a fair, repeatable way.",
    eyebrow: "Reviews",
    lead: "Reviews are part of Zorfly's assessment component. A written workflow turns them from ad hoc checking into a repeatable, fair process.",
    audience: "Reviewers, HR and line managers",
    intent: "Define who reviews results and how decisions are made",
    source: "general-guidance",
    layout: "workflow",
    blocks: [
      { type: "table", heading: "Timeline of a review cycle", intro: "An illustrative cadence you can adapt; timings are your choice.", columns: ["Phase", "Activity", "Output"], rows: [
        ["Before release", "Agree reviewers and escalation route", "Named roles"],
        ["Just after closing", "Check completion and obvious scoring issues", "List of anomalies"],
        ["Analysis", "Look at patterns by group and question", "Short findings note"],
        ["Decision", "Choose follow-up actions", "Actions with owners"],
        ["Feedback", "Share outcomes with takers and managers", "Communications sent"]
      ] },
      { type: "text", heading: "Writing a useful findings note", paragraphs: [
        "A findings note does not need to be long. Cover what was assessed, who took it, what stood out, which questions looked problematic, what you recommend and who will do it. One page keeps readers engaged and makes it easy to compare cycles over time.",
        "Avoid burying uncertainty. If numbers are small or a question performed oddly, say so plainly. Honest caveats build trust in the programme and stop decisions resting on weak evidence."
      ] },
      { type: "steps", heading: "A review workflow you can adapt", steps: [
        { title: "Results arrive", body: "Automated scoring completes and results are ready for the people allowed to see them." },
        { title: "First look by a designated reviewer", body: "One named person scans for anomalies, problem questions and incomplete attempts." },
        { title: "Escalate unusual cases", body: "Anything odd, such as a suspected technical issue or a contested answer, goes to a second reviewer." },
        { title: "Decide outcomes", body: "Agree what happens next for each person: no action, recognition, a learning plan or a retake." },
        { title: "Communicate", body: "Tell takers their outcome and what follows. Explain the route for questions." },
        { title: "Close and record", body: "Log decisions and any lessons for the next version of the assessment." }
      ] },
      { type: "text", heading: "Why a workflow matters", paragraphs: [
        "Without a defined process, review depends on who happens to look. One manager reads results closely while another ignores them, and takers in similar positions get different treatment. A workflow sets expectations: who reviews, in what order and within what timeframe, with timeframes decided by you.",
        "Zorfly's assessments include results and reviews as components, and role- and permission-based access lets you decide which roles take part. This page offers the surrounding process advice, framed as guidance rather than a description of product screens."
      ] },
      { type: "table", heading: "Suggested roles", columns: ["Role", "Responsibility"], rows: [
        ["Assessment owner", "Accountable for the process and for content decisions"],
        ["First reviewer", "Scans results, flags anomalies"],
        ["Second reviewer", "Handles escalations and contested items"],
        ["Line manager", "Follows up with their people on development"],
        ["HR partner", "Keeps things consistent and fair across units"]
      ] },
      { type: "callout", heading: "Keep conflicts of interest in view", body: "Where possible, avoid having someone review the results of a person they are in dispute with. Route those cases to another reviewer." },
      { type: "checklist", heading: "Workflow health check", items: [
        "Every role has a named person.",
        "Timeframes are agreed and communicated.",
        "Escalation path is clear.",
        "Decisions are recorded in one place.",
        "Takers know how to raise a query."
      ] }
    ],
    faqs: [
      { q: "Do I need a second reviewer?", a: "For high-stakes uses, yes. For low-stakes development checks, a single reviewer with a clear escalation route may be enough." },
      { q: "How is this different from scoring review?", a: "Scoring review checks the marking and questions. This workflow covers what people do with the results afterwards." }
    ],
    related: ["results", "scoring-review", "assessment-governance", "retakes-and-retake-policy"]
  },
  {
    slug: "retakes-and-retake-policy",
    title: "Retakes and Retake Policy",
    h1: "Retakes and how to design a retake policy",
    seoTitle: "Retake Policy Design for Assessments",
    description: "Retakes are part of Zorfly's assessment component. Learn how to design a retake policy that is fair, discourages gaming and still helps people improve.",
    eyebrow: "Retakes",
    lead: "Retakes give people a second chance, but without a policy they can undermine the assessment. Decide the rules before the first attempt.",
    audience: "Assessment owners, HR and training managers",
    intent: "Design a sensible retake policy",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      { type: "table", heading: "Retake approaches compared", intro: "General guidance on common policy shapes; choose what suits your context.", columns: ["Approach", "Best suited to", "Watch out for"], rows: [
        ["No retakes", "One-time selection decisions", "Unfairness if a technical fault occurred"],
        ["Retake after learning", "Training and skills development", "Needs a clear gap between attempts"],
        ["Retake on request, with approval", "Occasional exceptional cases", "Inconsistent decisions between managers"],
        ["Different version on retake", "Reducing memorised answers", "Keeping versions comparable in difficulty"]
      ] },
      { type: "text", heading: "Making retakes part of improvement", paragraphs: [
        "A retake is most valuable when it follows something useful. Pair it with targeted learning material linked to the gaps the first attempt exposed, so that a second attempt measures improvement rather than repeated guessing.",
        "Record which result counts for reporting purposes, whether the latest, the best or both, and tell takers beforehand. Ambiguity here causes more complaints than the policy itself. Because retakes are available in Zorfly, the decision is about your rules, not about what the platform allows."
      ] },
      { type: "text", heading: "Why have a policy at all", paragraphs: [
        "Zorfly includes retakes among its assessment capabilities. Whether to allow them, for whom and under what conditions is a decision for your company. A clear policy prevents inconsistent treatment, where one manager grants a second attempt freely and another refuses it.",
        "Retakes serve a development purpose well: people who struggled can learn from the experience and try again. They serve a gatekeeping purpose less well, because repeated attempts can reward memorisation of questions rather than genuine skill."
      ] },
      { type: "cards", heading: "Policy questions to answer", items: [
        { title: "Who is eligible?", body: "Everyone, only those below the pass mark, or only with a manager's approval?" },
        { title: "After what gap?", body: "Should people complete learning first? Linking a retake to completed learning materials makes the second attempt meaningful." },
        { title: "Which version?", body: "Will the retake use the same questions or a different selection from the question bank?" },
        { title: "Which result counts?", body: "Latest, best or a combination? Say so up front." },
        { title: "How many chances?", body: "That limit is your choice; make it explicit rather than leaving it to individual discretion." }
      ] },
      { type: "steps", heading: "Building the policy", steps: [
        { title: "Start from the assessment's purpose", body: "A developmental check can be generous; a certification or hiring gate should be stricter." },
        { title: "Draft the rules in plain language", body: "Short and specific beats long and vague." },
        { title: "Test it against edge cases", body: "Technical failures, illness and contested questions all need a clear answer." },
        { title: "Publish it with the instructions", body: "People should know the rules before they begin." },
        { title: "Review it after a cycle", body: "Check whether the policy produced fair, useful outcomes." }
      ] },
      { type: "callout", heading: "Different contexts, different rules", body: "A retake policy for recruitment may reasonably differ from one for existing employees. Define each separately." }
    ],
    faqs: [
      { q: "Should retakes use the same questions?", a: "It depends on your purpose. Using a different selection from the question bank reduces memorisation; the same questions suit a simple check of improvement." },
      { q: "Can retakes be tied to learning?", a: "That is a good practice. Capability gaps can point to learning materials, and completing them before a retake makes the retake meaningful." }
    ],
    related: ["practice-before-assessment", "pass-marks-planning", "assessment-and-learning", "results-review-workflow"]
  },
  {
    slug: "practice-before-assessment",
    title: "Practice Before Assessment",
    h1: "Letting people practise before the real assessment",
    seoTitle: "Practice Before Assessment: Planning Guidance",
    description: "Why practice helps fair assessment, how Zorfly's learning practice mode fits in and how to prepare people so results reflect skill rather than surprise.",
    eyebrow: "Preparation",
    lead: "People perform better, and results mean more, when they have seen the format beforehand. Practice removes surprise so the test measures skill.",
    audience: "Training managers and assessment owners",
    intent: "Plan practice opportunities before an assessment",
    source: "verified",
    layout: "usecase",
    blocks: [
      { type: "text", heading: "Practice reduces noise", paragraphs: [
        "If a taker spends the first minutes of an assessment working out how to answer, part of the score reflects unfamiliarity rather than ability. Practice before the real thing removes that noise. Zorfly's learning component includes a practice mode, graded learning tests and learning paths, which give you building blocks for this.",
        "Practice also lowers anxiety. People who have seen a document fault exercise before are calmer on the day, and calm people notice more. That is especially relevant to video formats, where an unfamiliar interface can steal attention."
      ] },
      { type: "text", heading: "Illustrative example", paragraphs: [
        "Illustrative example: before a company-wide proofreading check, the training lead makes practice material available a few days in advance and tells everyone where to find it. On the day, questions about how to answer are rare, and the assessment owner can focus on content questions instead."
      ] },
      { type: "steps", heading: "Putting practice in place", steps: [
        { title: "Decide what to practise", body: "Familiarity with format matters most; you do not need to reveal live questions." },
        { title: "Offer it early", body: "Give people time before the assessment, not minutes." },
        { title: "Make it low pressure", body: "Practice should feel safe, with no consequences attached." },
        { title: "Explain what the real thing will involve", body: "Cover formats, proctoring expectations and how results are used." },
        { title: "Invite questions", body: "A named contact lowers uncertainty." }
      ] },
      { type: "cards", heading: "What good practice looks like", items: [
        { title: "Representative", body: "Similar in format to the real assessment." },
        { title: "Separate", body: "Does not leak live questions." },
        { title: "Optional or required by purpose", body: "Make it required only when fairness demands it." }
      ] },
      { type: "checklist", heading: "Practice checklist", items: [
        "Practice access announced in advance.",
        "No live questions are revealed.",
        "People know proctoring conditions beforehand.",
        "Support contact is named."
      ] },
      {"type":"text","heading":"Matching practice to the format","paragraphs":["Different formats call for different kinds of practice. For multiple-choice, people mainly need to see how questions and options are presented. For practical exercises such as spotting faults in an image, a document or a video, practice is more about learning how to mark or report what you find, and how long to spend looking before moving on.","As advice, build practice material from the same kinds of mistakes your real assessment covers (spelling, grammar, formatting, attention to detail) but using different examples. That keeps the skill being practised identical while keeping live questions private."]},
      {"type":"table","heading":"Practice options at a glance","columns":["Approach","Best for","Watch out for"],"rows":[["Short practice set","Introducing a new format","Keep it clearly separate from scored tests"],["Learning path with graded learning tests","Building skills over weeks","Do not confuse graded learning tests with the formal assessment"],["Walkthrough note","Explaining the interface and rules","Needs to be short and plain"]]},
      {"type":"callout","heading":"Practice is not coaching to the test","body":"Practice exists so the format holds no surprises. It should not tell people which answers the live assessment expects."}
    ],
    faqs: [
      {"q":"Who should get practice access?","a":"Assessment owners decide this. Giving everyone equal access is usually the fairest approach, especially when results carry consequences."},
      { q: "Is practice mode part of Zorfly?", a: "Yes, practice mode is part of the learning component. See the learning category for details." },
      { q: "Could practice make the test too easy?", a: "Practising the format does not give away answers. Keep live questions out of practice material to preserve the test's value." }
    ],
    related: ["taker-experience", "assessment-instructions-for-takers", "retakes-and-retake-policy", "assessment-and-learning"],
    cta: { label: "See learning", href: "/learning" }
  },
  {
    slug: "assessment-instructions-for-takers",
    title: "Instructions for Takers",
    h1: "Assessment instructions for takers: what to tell people",
    seoTitle: "Assessment Instructions for Takers: What to Say",
    description: "What to tell people before they take an assessment: purpose, format, conditions, proctoring expectations and support routes, in plain language.",
    eyebrow: "Communication",
    lead: "People do their best work when they know what to expect. This page lists what a good briefing for takers should contain.",
    audience: "Assessment administrators and managers",
    intent: "Prepare a briefing for people taking an assessment",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      { type: "text", heading: "Brief before, not during", paragraphs: [
        "Instructions inside an assessment are only part of the picture. The best preparation happens before the person sits down. A short message, sent ahead of time, explains why the assessment exists, what it covers and what happens afterwards. People who understand the purpose are less defensive and more attentive.",
        "Zorfly offers anti-cheating controls and webcam proctoring. If your assessment uses them, say so plainly in advance. Hidden conditions erode trust; stated conditions are simply part of the rules."
      ] },
      { type: "checklist", heading: "What a good briefing includes", items: [
        "Why the assessment is happening and who asked for it.",
        "What kinds of mistakes will be tested, such as spelling, grammar, formatting or attention to detail.",
        "Which formats to expect: multiple-choice, images, documents, videos.",
        "Whether webcam proctoring or other controls apply and what they involve.",
        "What equipment and environment people need.",
        "How results will be used and who will see them.",
        "Whether retakes are possible and under what conditions.",
        "Who to contact with questions or technical problems."
      ] },
      { type: "steps", heading: "Sending the briefing", steps: [
        { title: "Write it once, carefully", body: "Draft in plain language and ask a taker-like colleague to read it." },
        { title: "Send early", body: "Give people time to prepare and ask questions." },
        { title: "Repeat the essentials in the reminder", body: "Automated reminders can carry a short recap." },
        { title: "Keep it consistent", body: "Everyone being assessed for the same purpose should receive the same information." }
      ] },
      { type: "callout", heading: "Tone matters", body: "A briefing that reads like a threat produces anxious takers. One that explains the purpose produces focus." },
      {"type":"text","heading":"Tone and structure of a briefing","paragraphs":["Takers read instructions once, often quickly, so order matters. Put the most important thing first: when and where the assessment happens and what they need to do to start. Follow with the conditions, then the support route. Use short sentences and avoid internal jargon.","Where proctoring applies, say so plainly and early, so nobody learns about webcam monitoring at the moment they begin. Explaining why it exists, to keep results fair for everyone, tends to be received better than a bare rule."]},
      {"type":"steps","heading":"Building the briefing","steps":[{"title":"Write for one reader","body":"Imagine a new employee who has never seen the platform."},{"title":"State purpose and consequences","body":"Say what the results will be used for, in the terms your company has decided."},{"title":"Describe conditions","body":"Time window, quiet space, device and any proctoring expectations."},{"title":"Give a support route","body":"Name a person or team, not just a mailbox description."},{"title":"Test it","body":"Ask someone outside the project to read it and say what they would do first."}]},
      {"type":"checklist","heading":"Common gaps to avoid","items":["No mention of what happens if the connection drops.","Unclear whether retakes are allowed.","Instructions that differ between reminder emails and the briefing.","Format not described, leaving people to guess."]}
    ],
    faqs: [
      {"q":"Should instructions be sent more than once?","a":"Advice: yes. Send them with the invitation and repeat key points in the reminder so people have them when they need them. Zorfly supports automated reminders for scheduled assessments."},
      { q: "Should I mention proctoring?", a: "Yes, whenever it applies. People should know about webcam use before the assessment, not during." },
      { q: "How long should the briefing be?", a: "As short as it can be while covering the checklist. Link to a longer explanation if needed." }
    ],
    related: ["writing-fair-instructions", "taker-experience", "practice-before-assessment", "assignments"]
  },
  {
    slug: "taker-experience",
    title: "Taker Experience",
    h1: "The taker experience: designing for the person on the other side",
    seoTitle: "Assessment Taker Experience: What to Plan For",
    description: "Think through the assessment from the taker's side: arrival, setup, proctoring, working through formats and submission, and how to make each stage calm and fair.",
    eyebrow: "Experience",
    lead: "An assessment is only as good as the experience of the person taking it. Walk the journey from their side before you assign anything.",
    audience: "Assessment owners and HR partners",
    intent: "Plan the assessment journey from the taker's perspective",
    source: "general-guidance",
    layout: "workflow",
    blocks: [
      { type: "steps", heading: "The journey, stage by stage", steps: [
        { title: "Notification", body: "People learn that an assessment is coming. Clarity here sets the tone for everything after." },
        { title: "Access", body: "They log in through the app at https://app.zorfly.com/log-in or follow the route your company provides. Make sure they know where to go." },
        { title: "Setup", body: "Where proctoring applies, they prepare their environment and webcam. Give them time to do this without pressure." },
        { title: "Working through the assessment", body: "They move through formats from multiple-choice to practical exercises on images, documents or videos." },
        { title: "Submission", body: "They finish and submit. A clear confirmation reassures them that it counted." },
        { title: "Outcome", body: "They learn what happens next: results, review, learning or retake." }
      ] },
      { type: "text", heading: "Where experiences go wrong", paragraphs: [
        "Most bad experiences come from uncertainty rather than difficulty. A person who does not know whether their webcam is working, whether they can pause or what a question wants is distracted from the real task. Each uncertainty you remove in advance returns attention to the content.",
        "Consider also the variety of people. Some are confident with technology and some are not. Some work in noisy spaces. A fair assessment programme anticipates this and offers support rather than treating every problem as the taker's fault."
      ] },
      { type: "cards", heading: "Design principles", items: [
        { title: "Reduce surprises", body: "Explain format, conditions and outcomes beforehand." },
        { title: "Offer support", body: "Name a contact for technical or content questions." },
        { title: "Respect time", body: "Do not set aside more time than the assessment needs, and avoid scheduling it at awkward moments." },
        { title: "Be even-handed", body: "Give comparable people comparable conditions." }
      ] },
      { type: "callout", heading: "Run through it yourself", body: "Before assigning, take the assessment as if you were a taker. The problems you notice are the problems your people would meet." },
      {"type":"text","heading":"Seeing the assessment from the taker's chair","paragraphs":["A taker meets the assessment in a sequence: an invitation, a reminder, a login, a briefing, the questions, then waiting for results. Each step is a chance to build or lose confidence. Mapping that sequence from the taker's side often reveals gaps that administrators never notice, such as an unclear start time or no hint on what happens after submission.","Zorfly's automated reminders, scheduled assessments and results screens cover several of those moments. What each message actually says, and how quickly results are shared, is something your company configures and decides."]},
      {"type":"table","heading":"Moments that shape the experience","columns":["Moment","What the taker wants to know","Who can improve it"],"rows":[["Invitation","What this is and why I am invited","Assessment owner"],["Before starting","How long, which rules, who to ask","Administrator"],["During","Where I am and what is expected","Test builder (clear question design)"],["After","What happens next and when","Assessment owner"]]},
      {"type":"callout","heading":"A good experience protects data quality","body":"Stressed, confused takers make avoidable errors that reflect the interface, not their skill. Clarity is a measurement concern, not only a courtesy."}
    ],
    faqs: [
      {"q":"How can we learn what takers think?","a":"Advice: ask a few takers informally after a pilot assessment what confused them. Small pilots expose most wording and flow problems."},
      { q: "Does the taker need special software?", a: "Plan for what your own assessment requires, and test it. Where webcam proctoring is used, people need a working webcam." },
      { q: "What if someone has a technical problem mid-test?", a: "Decide the route in advance and put it in your briefing, tied to your retake and review policies." }
    ],
    related: ["assessment-instructions-for-takers", "practice-before-assessment", "video-fault-identification", "assignments"]
  },
  {
    slug: "new-hire-onboarding-assessments",
    title: "New Hire Onboarding Assessments",
    h1: "Using assessments in new hire onboarding",
    seoTitle: "New Hire Onboarding Assessments for Quality Skills",
    description: "Plan an onboarding assessment that checks mistake finding skills early, targets learning to real gaps and welcomes new starters instead of testing them harshly.",
    eyebrow: "Use case",
    lead: "An early assessment shows where a new starter is already strong and where support will help most. Handled kindly, it speeds up confidence rather than adding stress.",
    audience: "Onboarding leads, team managers and trainers",
    intent: "Plan an assessment step within onboarding",
    source: "verified",
    layout: "usecase",
    blocks: [
      { type: "text", heading: "Why assess at the start", paragraphs: [
        "New starters bring different strengths. One writes cleanly but overlooks formatting; another spots visual faults quickly but is less sure about grammar conventions. A short mistake finding assessment early in onboarding reveals these differences so that learning can be targeted instead of identical for everyone.",
        "Zorfly highlights specific capability gaps to help deliver targeted learning materials to the right employees. For onboarding, that means a new starter can be pointed to the material that matches their result rather than sitting through everything."
      ] },
      { type: "text", heading: "Illustrative example", paragraphs: [
        "Illustrative example: a team that produces customer documents includes a document fault exercise in the first part of onboarding. The manager assigns it to the new starter individually, reviews the outcome together with them and agrees a short learning plan covering only the areas that need it."
      ] },
      { type: "steps", heading: "A sensible onboarding flow", steps: [
        { title: "Explain the purpose", body: "Tell the new starter the assessment is about support, not judgement." },
        { title: "Offer practice first", body: "Let them see the format before the real thing." },
        { title: "Assign individually or by cohort", body: "Use individual assignments for single starters and groups for intake cohorts." },
        { title: "Review together", body: "Discuss the result in conversation, not just by message." },
        { title: "Assign targeted learning", body: "Link gaps to materials and agree when they will be completed." },
        { title: "Check progress later", body: "Consider a follow-up assessment once learning is done." }
      ] },
      { type: "cards", heading: "Watch-outs", items: [
        { title: "Timing", body: "Avoid the very first day; give people time to settle in." },
        { title: "Tone", body: "A new person is often anxious. Emphasise development." },
        { title: "Stakes", body: "If onboarding results affect probation decisions, say so openly and apply your retake policy." }
      ] },
      { type: "checklist", heading: "Onboarding assessment checklist", items: [
        "Assessment matches the real role.",
        "Practice available beforehand.",
        "Reviewer named for each new starter.",
        "Learning follow-up planned.",
        "Manager briefed on how to discuss results."
      ] },
      {"type":"text","heading":"Using results to shape onboarding","paragraphs":["An onboarding assessment is most useful when its results change what happens next. If a new starter shows strong attention to detail but weak formatting consistency, their first weeks can include relevant learning materials rather than a generic programme. Zorfly highlights specific capability gaps so targeted learning can be delivered to the right people.","Be careful about framing. New starters are forming first impressions, so present the assessment as a way to adapt support, not as a hurdle. How results are used is a decision for your company and its policies."]},
      {"type":"steps","heading":"A simple onboarding rhythm","steps":[{"title":"Before day one","body":"Tell the new starter that a short assessment is part of onboarding and what it covers."},{"title":"Early in the first weeks","body":"Schedule it after they have settled in, once basic tools are familiar."},{"title":"Review together","body":"Share outcomes with the new starter and their manager in a constructive conversation."},{"title":"Assign learning","body":"Point to materials that address the gaps found."},{"title":"Check progress","body":"Reuse the format later to see change, if your policy allows."}]},
      {"type":"checklist","heading":"Before you launch","items":["Role-based access reviewed so only the right managers see results.","Instructions written specifically for new starters.","A decision made on retakes.","Practice offered where it helps."]}
    ],
    faqs: [
      {"q":"Should every new hire take the same assessment?","a":"Advice: use a common core where roles share skills, and add role-specific content where they differ. The shared question bank and test builder let you assemble different tests."},
      { q: "Should new starters be told the result affects their job?", a: "Be honest about how results are used. If they inform probation, say so; if they only guide learning, say that." },
      { q: "Can the same assessment be reused for every cohort?", a: "Yes, assessments are separate from assignments, so one can be assigned to each new group." }
    ],
    related: ["assessment-and-learning", "practice-before-assessment", "assignments", "quarterly-skills-checks"]
  },
  {
    slug: "quarterly-skills-checks",
    title: "Quarterly Skills Checks",
    h1: "Running quarterly skills checks",
    seoTitle: "Quarterly Skills Checks with Scheduled Assessments",
    description: "Plan a recurring skills check: why regular mistake finding assessments keep standards high, how scheduling and reminders help, and how to avoid test fatigue.",
    eyebrow: "Use case",
    lead: "Skills drift when nobody checks them. A regular rhythm of short assessments keeps attention to detail visible without becoming a burden.",
    audience: "Quality leads, training managers and department heads",
    intent: "Plan a recurring assessment programme",
    source: "verified",
    layout: "workflow",
    blocks: [
      { type: "text", heading: "The case for a rhythm", paragraphs: [
        "A one-off assessment tells you where people stand today. A recurring one tells you where they are heading. Zorfly supports scheduled assessments, automated reminders and reporting, which are the ingredients of a regular programme. Quarterly is an example cadence; choose the interval that suits your work, because Zorfly does not prescribe one.",
        "The value of repetition comes from comparison. When the same unit takes comparable assessments over time, you can see whether training has helped, whether a new process introduced new kinds of errors and whether a particular skill is slipping."
      ] },
      { type: "steps", heading: "Setting up a cycle", steps: [
        { title: "Choose the cadence", body: "Pick an interval that gives time to act on results before the next round." },
        { title: "Decide on fresh or repeated content", body: "Drawing different questions from the question bank each cycle reduces memorisation; keeping a core constant helps comparison." },
        { title: "Schedule and remind", body: "Use scheduled assessments and automated reminders so the programme does not rely on someone's memory." },
        { title: "Review and act", body: "Run the results review workflow each cycle and connect gaps to learning." },
        { title: "Evaluate the programme", body: "Once a year, ask whether the checks still serve their purpose." }
      ] },
      { type: "cards", heading: "Avoiding test fatigue", items: [
        { title: "Keep it proportionate", body: "A short, relevant check is better received than a long one." },
        { title: "Close the loop", body: "People disengage when results vanish. Always share outcomes and next steps." },
        { title: "Vary formats", body: "Rotate between documents, images and video to keep it fresh." }
      ] },
      { type: "callout", heading: "Link to certifications", body: "Zorfly also offers certifications. If a recurring check feeds a certificate, plan that connection in the certifications and scheduling category." },
      { type: "checklist", heading: "Programme checklist", items: [
        "Cadence agreed with managers.",
        "Content plan covers several cycles.",
        "Reminders configured.",
        "Review responsibilities fixed.",
        "A yearly review is in the calendar."
      ] },
      {"type":"text","heading":"Making a recurring check useful","paragraphs":["A quarterly check works only if people see value in it. If results disappear without comment, participation becomes a chore. Share a short summary afterwards, point to the learning that follows, and make visible any changes that came from earlier rounds.","Zorfly supports scheduled assessments, reporting dashboards, scheduled report emails and data exports, which help a recurring programme run without manual chasing. The cadence and content are your decision."]},
      {"type":"cards","heading":"Keeping the cycle healthy","items":[{"title":"Vary the questions","body":"Draw different items from the question bank each round to reduce memorisation."},{"title":"Keep a stable core","body":"Retain some comparable content so trends mean something over time."},{"title":"Close the loop","body":"Link each round's gaps to learning before the next one."},{"title":"Respect workload","body":"Schedule away from known busy periods."}]},
      {"type":"table","heading":"Planning a cycle","columns":["Stage","Question to answer"],"rows":[["Before","Which skills matter this quarter, and who is in scope?"],["During","Are reminders and support routes working?"],["After","What did we learn, and who needs learning materials?"]]}
    ],
    faqs: [
      {"q":"How do we compare results between quarters?","a":"Advice: keep part of the assessment consistent and note any changes to difficulty or pass marks. Reports and exports in Zorfly can support the comparison."},
      { q: "Is quarterly the right interval?", a: "It is only an example. Choose the interval based on how fast skills and processes change in your teams." },
      { q: "Can I schedule assessments in Zorfly?", a: "Scheduled assessments and automated reminders are verified capabilities." }
    ],
    related: ["assessment-lifecycle-states", "assigning-by-org-chart", "results-review-workflow", "new-hire-onboarding-assessments"],
    cta: { label: "See scheduling and certifications", href: "/certifications-scheduling" }
  },
  {
    slug: "assessment-design-best-practices",
    title: "Assessment Design Best Practices",
    h1: "Assessment design best practices for mistake finding",
    seoTitle: "Assessment Design Best Practices for Fault Finding",
    description: "Practical principles for designing a mistake finding assessment: purpose, coverage, difficulty, realism, fairness and review, with a checklist you can use.",
    eyebrow: "Guidance",
    lead: "Good assessment design is mostly clear thinking done early. These principles apply however you build the test.",
    audience: "Assessment authors and training designers",
    intent: "Learn principles for well-designed assessments",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      { type: "cards", heading: "Six principles", items: [
        { title: "Start with a purpose", body: "Every assessment should answer a specific question. If you cannot state it in a sentence, you are not ready to build." },
        { title: "Cover what matters", body: "Make sure the mistake types that matter in the role, such as spelling, grammar, formatting or attention to detail, are all represented." },
        { title: "Make it realistic", body: "Material should resemble real work. Artificial puzzles test puzzle-solving." },
        { title: "Spread difficulty", body: "A mix of easier and harder items lets results distinguish between levels." },
        { title: "Be unambiguous", body: "Each fault or answer should be clear to an expert reviewer." },
        { title: "Review and refine", body: "Treat the first run as a pilot and improve." }
      ] },
      { type: "text", heading: "Fitting design to stakes", paragraphs: [
        "The more consequential the decision, the more rigour the design deserves. A friendly self-check for development can be loose. An assessment that influences hiring or certification should be piloted, reviewed by a second person and run under the proctoring and anti-cheating controls Zorfly provides.",
        "Also consider the length of the experience. Long assessments tire people and degrade the quality of the information. Choose length for your purpose and note that Zorfly does not set it for you."
      ] },
      { type: "steps", heading: "A design routine", steps: [
        { title: "Write the purpose and audience", body: "One short paragraph." },
        { title: "List the skills", body: "Tie each to a mistake type." },
        { title: "Draft items", body: "Use the question bank and your own plans for practical material." },
        { title: "Pilot with colleagues", body: "Watch for confusion." },
        { title: "Adjust, then release", body: "Fix ambiguities before real takers see them." }
      ] },
      { type: "checklist", heading: "Design checklist", items: [
        "Purpose stated.",
        "Skills mapped to items.",
        "Formats balanced.",
        "Instructions clear.",
        "Pilot completed.",
        "Review plan in place."
      ] },
      { type: "callout", heading: "Common trap", body: "Adding more questions rarely fixes a vague purpose. Clarify the purpose first." },
      {"type":"text","heading":"Design choices that improve fairness","paragraphs":["Good assessment design starts from the decision the results will support. If the outcome is a training-needs analysis, breadth matters more than a hard pass mark. If it supports a hiring shortlist, consistency across candidates matters most. Writing that purpose down early prevents questions being added just because they were easy to write.","Review each question as a taker would: is there one defensible answer, is the wording unambiguous, and does the item test the intended skill rather than reading speed? Zorfly's test builder and shared question bank let you refine and reuse items, and results review shows where questions behave unexpectedly."]},
      {"type":"cards","heading":"Principles to keep in view","items":[{"title":"Purpose first","body":"Every item should serve the decision the results inform."},{"title":"One idea per question","body":"Avoid items that test two skills at once."},{"title":"Realistic material","body":"Use mistakes similar to those in real work."},{"title":"Review after use","body":"Look at results to find confusing items."}]},
      {"type":"checklist","heading":"Pre-launch review","items":["A colleague outside the project has attempted the test.","Instructions and questions agree on rules.","Pass marks reflect the purpose.","Formats suit the skill being measured."]}
    ],
    faqs: [
      {"q":"How often should questions be reviewed?","a":"Advice: after each major use, and whenever results suggest an item is confusing. Frequency is up to your assessment owner."},
      { q: "How many questions should an assessment have?", a: "That depends on your purpose and stakes. Choose the smallest number that gives reliable information." },
      { q: "Where do formats come in?", a: "See balancing formats for how to combine multiple-choice and practical exercises." }
    ],
    related: ["writing-fair-instructions", "balancing-formats", "assessment-creation", "pass-marks-planning"]
  },
  {
    slug: "writing-fair-instructions",
    title: "Writing Fair Instructions",
    h1: "How to write fair, clear assessment instructions",
    seoTitle: "Writing Fair Instructions for Assessments",
    description: "Write instructions that measure skill, not reading ability: plain language, stated conventions, clear task definitions and examples that do not give answers away.",
    eyebrow: "Guidance",
    lead: "Unclear instructions turn an assessment into a test of guesswork. Fair instructions make sure a wrong answer reflects a skills gap and not a misunderstanding.",
    audience: "Assessment authors",
    intent: "Learn to write instructions that are fair and clear",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      { type: "text", heading: "The goal of instructions", paragraphs: [
        "Instructions should remove every obstacle that is not the skill being tested. A taker who loses marks because they misread the task has told you nothing about their attention to detail. Good instructions are short, specific and written for the least experienced person in your audience.",
        "This matters especially in mistake finding, where definitions are slippery. Is an Americanised spelling a fault? Is a stylistic comma a fault? The instructions should settle these questions in advance, so the answer key and the takers agree."
      ] },
      { type: "steps", heading: "Writing process", steps: [
        { title: "State the task in one sentence", body: "For example, find the spelling, grammar and formatting faults in the document." },
        { title: "Name the conventions", body: "Say which spelling and style conventions apply." },
        { title: "Say how to respond", body: "Explain how to mark or identify a fault in each format." },
        { title: "Describe what happens afterwards", body: "Tell people how results are used." },
        { title: "Test on a newcomer", body: "Ask someone unfamiliar to follow them and note where they hesitate." }
      ] },
      { type: "table", heading: "Before and after", columns: ["Weak instruction", "Fairer version"], rows: [
        ["Find the mistakes.", "Find the spelling, grammar and formatting faults in the document below, using British English conventions."],
        ["Be careful.", "Read the whole document before responding."],
        ["Answer all questions.", "Each section is described at its start. Say how you would like takers to respond if they are unsure."]
      ] },
      { type: "checklist", heading: "Fairness checks", items: [
        "Plain language, no jargon.",
        "Conventions stated.",
        "No trick wording.",
        "Examples do not give away live answers.",
        "Support contact included.",
        "Proctoring conditions explained where used."
      ] },
      { type: "callout", heading: "Accessibility", body: "Consider people who read more slowly, use assistive technology or work in a second language. Plain, short sentences help everyone." },
      {"type":"text","heading":"Wording that removes ambiguity","paragraphs":["Fair instructions say exactly what the taker should do, in language every taker can follow. Replace vague phrases such as 'find the errors' with specifics: whether to mark every mistake or the most serious, and whether partial answers count. If you do not know yet how an item will be scored, settle that before writing the instruction, because the two must agree.","Consider takers who read in a second language or use assistive tools. Short sentences, one instruction per line and consistent terms help all readers. Zorfly's scoring behaviour is set up by the company, so describe it to takers in terms that match your configuration."]},
      {"type":"table","heading":"Vague versus clear","columns":["Vague","Clearer"],"rows":[["Check the document.","Read the document and mark every spelling, grammar and formatting mistake you can find."],["Answer quickly.","Answer each question in the time window shown; unanswered items count as your company's policy states."],["Be honest.","Complete the assessment alone, as explained in the proctoring notes."]]},
      {"type":"callout","heading":"Test the instructions with someone fresh","body":"Ask a person who has not seen the assessment to explain, in their own words, what they would do. Any mismatch is a wording problem to fix."}
    ],
    faqs: [
      {"q":"Should instructions appear at the start only?","a":"Advice: put overall rules up front and short question-level hints where the format changes, so takers are not relying on memory."},
      { q: "Should I include a worked example?", a: "Yes, as long as it uses different material from the live items." },
      { q: "How do instructions differ from the pre-assessment briefing?", a: "The briefing prepares people in advance. Instructions guide them during the test. See instructions for takers." }
    ],
    related: ["assessment-instructions-for-takers", "assessment-design-best-practices", "document-fault-identification", "taker-experience"]
  },
  {
    slug: "balancing-formats",
    title: "Balancing Formats",
    h1: "Balancing multiple-choice and practical formats",
    seoTitle: "Balancing Assessment Formats: Choice vs Practical",
    description: "Decide how much of an assessment should be multiple-choice and how much practical image, document or video work, based on purpose, role and effort.",
    eyebrow: "Guidance",
    lead: "No single format shows everything. Combining them gives a fuller picture and keeps the assessment engaging.",
    audience: "Assessment authors and training managers",
    intent: "Choose a sensible mix of formats",
    source: "general-guidance",
    layout: "reference",
    blocks: [
      { type: "text", heading: "Why mix formats", paragraphs: [
        "Zorfly formats range from multiple-choice to practical exercises on images, documents and videos. Each reveals something different. Multiple-choice shows whether someone knows the rule when it is named. Practical formats show whether they notice the fault when nobody points to it. A balanced assessment uses both so results are not skewed by the quirks of one format.",
        "There is no universal ideal ratio, and this page deliberately gives none. The right balance depends on the role, the stakes and how much effort you can invest in building practical material."
      ] },
      { type: "table", heading: "Choosing by situation", columns: ["Situation", "Leaning", "Reason"], rows: [
        ["Broad screening of many people", "More multiple-choice", "Quick to take and score"],
        ["Roles where proofreading is central", "More document exercises", "Closest to the real task"],
        ["Visual quality roles", "More image exercises", "Tests visual attention"],
        ["Training or procedure roles", "Include video", "Tests noticing process errors over time"],
        ["High-stakes decisions", "Substantial practical share", "Shows unprompted detection"]
      ] },
      { type: "steps", heading: "Deciding your mix", steps: [
        { title: "List what the job needs", body: "Which kinds of mistakes must people catch, and in what material?" },
        { title: "Match format to skill", body: "Rule knowledge suits choice; detection suits practical exercises." },
        { title: "Count your effort", body: "Practical material takes more time to build. Be realistic." },
        { title: "Order thoughtfully", body: "Starting with easier items can settle nerves." },
        { title: "Review after the first run", body: "Check which formats told you most." }
      ] },
      { type: "cards", heading: "Pitfalls", items: [
        { title: "All one format", body: "A single format can hide weaknesses or favour particular strengths." },
        { title: "Gimmick formats", body: "Include video or images only if they relate to real work." },
        { title: "Imbalanced effort", body: "A polished multiple-choice section beside a sloppy practical exercise gives uneven quality." }
      ] },
      { type: "callout", heading: "Stay within what exists", body: "Plan with the formats Zorfly supports: multiple-choice and practical faults in images, documents and videos." },
      {"type":"text","heading":"Matching format to skill","paragraphs":["Multiple-choice, image faults, document faults and video faults each reveal different strengths. Multiple-choice efficiently covers breadth and is quick to mark automatically. Practical exercises show whether someone can notice a problem unprompted, which is closer to real work, but they take longer to take and review.","A balanced assessment often combines formats so that no single style dominates. Which mix is right depends on the role: someone who proofreads long documents is better tested with document exercises, while a quality-inspection role might lean on images or video."]},
      {"type":"table","heading":"Choosing by purpose","columns":["If you need","Lean towards","Because"],"rows":[["Wide coverage quickly","Multiple-choice","Many topics in limited time"],["Realistic detection skill","Practical exercises","Takers must find the issue themselves"],["Visual attention","Image fault identification","Tests noticing detail"],["Process awareness","Video fault identification","Shows errors over time"]]},
      {"type":"callout","heading":"Mind taker workload","body":"Mixing formats adds cognitive switching. Group similar items and signal clearly when the format changes."}
    ],
    faqs: [
      {"q":"Can one test use several formats?","a":"Zorfly supports formats from multiple-choice to practical exercises, and the test builder assembles tests from the question bank, so combining them is possible."},
      { q: "What is the best ratio?", a: "There is no single answer. Decide from your purpose, roles and stakes." },
      { q: "Should every assessment include all formats?", a: "No. Use those that reflect the skills you need to assess." }
    ],
    related: ["multiple-choice-assessments", "practical-assessments", "assessment-design-best-practices", "assessment-creation"]
  },
  {
    slug: "pass-marks-planning",
    title: "Pass Marks Planning",
    h1: "Planning pass marks without guesswork",
    seoTitle: "Pass Marks Planning for Skills Assessments",
    description: "How to think about pass marks: purpose, risk, pilot evidence and communication. Guidance on setting a defensible standard without inventing arbitrary cut-offs.",
    eyebrow: "Guidance",
    lead: "A pass mark is a decision about what is good enough. Make it deliberately, with evidence, rather than borrowing a number from habit.",
    audience: "Assessment owners, HR and quality leads",
    intent: "Plan how to set a pass mark responsibly",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      { type: "text", heading: "Standards before numbers", paragraphs: [
        "Before choosing any threshold, describe in words what a competent person at this level can do. For example, someone ready for customer-facing writing reliably catches spelling and formatting errors and rarely misses a grammatical slip. Once that standard is described, you can decide how performance on the assessment relates to it.",
        "Pass marks are set by your company. Zorfly does not prescribe a threshold, and this page gives no numbers, because the right level depends on the risk of getting it wrong and the nature of the role."
      ] },
      { type: "steps", heading: "A reasoned approach", steps: [
        { title: "Define the standard in words", body: "Describe competent performance in terms of real work." },
        { title: "Consider the risk", body: "Ask what happens if someone passes who should not, and if someone fails who should not." },
        { title: "Pilot the assessment", body: "See how people you trust to be competent perform." },
        { title: "Set the mark with reviewers", body: "Agree it as a group and record why." },
        { title: "Revisit after real use", body: "Adjust if results show the mark was set too high or low for the standard you described." }
      ] },
      { type: "cards", heading: "Context shapes the mark", items: [
        { title: "Development checks", body: "A lower-stakes check may not need a hard pass or fail at all; gap highlighting may be enough." },
        { title: "Certification", body: "A certificate implies a firm standard that should be defended." },
        { title: "Recruitment", body: "Ranked results may matter more than a single cut-off. See assessment and recruitment." }
      ] },
      { type: "checklist", heading: "Before you publish a pass mark", items: [
        "The standard is described in words.",
        "Pilot evidence informed the decision.",
        "A second person reviewed it.",
        "Takers will know what counts as a pass.",
        "Retake rules are aligned."
      ] },
      { type: "callout", heading: "Avoid false precision", body: "A difference of one question rarely separates competent from not competent. Consider borderline review for people close to the line." },
      {"type":"text","heading":"Reasoning about a pass mark","paragraphs":["A pass mark is a policy decision, not a measurement fact. Start by asking what a passing result should allow: a certificate, access to a task, a hiring shortlist or just a learning recommendation. A higher-stakes outcome generally justifies a more careful setting process.","Zorfly offers auto-scoring, results, reviews and ranked results for recruitment, so you can look at actual distributions after a pilot instead of guessing. Whatever threshold you choose, record the reasoning so it can be revisited."]},
      {"type":"steps","heading":"A practical way to set one","steps":[{"title":"Define the decision","body":"Write what passing means in plain terms."},{"title":"Pilot the test","body":"Run it with a small group who represent real takers."},{"title":"Review the spread","body":"Look at where results cluster and where questions misbehave."},{"title":"Set and document","body":"Choose the mark and note why."},{"title":"Revisit","body":"Check again after real use."}]},
      {"type":"checklist","heading":"Cautions","items":["Do not copy a pass mark from another test without checking the content.","Avoid changing marks mid-programme without explaining it.","Keep scoring and pass policy consistent for comparable groups."]}
    ],
    faqs: [
      {"q":"Should pass marks differ by role?","a":"Advice: only where the required skill level truly differs, and be ready to explain why."},
      { q: "Does Zorfly set a default pass mark?", a: "The pass mark is configured by your company. Plan it as a deliberate decision." },
      { q: "Do all assessments need a pass mark?", a: "No. Some are purely developmental and use results to point toward learning." }
    ],
    related: ["automated-scoring", "results", "retakes-and-retake-policy", "assessment-governance"]
  },
  {
    slug: "assessment-governance",
    title: "Assessment Governance",
    h1: "Assessment governance: ownership, access and accountability",
    seoTitle: "Assessment Governance: Who Owns What",
    description: "Set up simple governance for assessments: ownership, role-based access, change control, results handling and regular review, so programmes stay fair and trusted.",
    eyebrow: "Governance",
    lead: "Governance is the set of agreements that keep assessments trustworthy over time. It need not be heavy, but it must exist.",
    audience: "HR leaders, compliance-minded managers and assessment owners",
    intent: "Establish ownership and rules around assessments",
    source: "general-guidance",
    layout: "reference",
    blocks: [
      { type: "text", heading: "What governance covers", paragraphs: [
        "As assessment use grows, questions multiply. Who may create tests? Who can see individual results? Who approves a change to a question? What happens to results when a person leaves? Without agreed answers, each question is settled differently every time, and fairness suffers.",
        "Zorfly supports role- and permission-based access throughout, and every company works in a fully isolated workspace with database-level data isolation. Those capabilities give you the tools to enforce decisions. Deciding what the rules should be remains your job, and any legal or regulatory questions should go to your own advisers."
      ] },
      { type: "table", heading: "Governance areas", columns: ["Area", "Question to settle"], rows: [
        ["Ownership", "Who is accountable for each assessment?"],
        ["Access", "Which roles can create, assign, view results or change content?"],
        ["Change control", "How are question changes approved and recorded?"],
        ["Results handling", "Who sees individual results, and for how long are they kept?"],
        ["Fairness", "How are queries and complaints handled?"],
        ["Review cadence", "How often is the programme evaluated?"]
      ] },
      { type: "steps", heading: "Starting simple", steps: [
        { title: "Name an owner for each assessment", body: "One person is accountable." },
        { title: "Map roles to permissions", body: "Decide who needs which access and keep it minimal." },
        { title: "Write a one-page policy", body: "Cover access, changes, results and queries." },
        { title: "Schedule periodic review", body: "Look at the programme as a whole." }
      ] },
      { type: "callout", heading: "Legal review", body: "Where your governance touches employment, privacy or data retention, have your own legal counsel review the policy. This page is general guidance only." },
      { type: "checklist", heading: "Governance basics in place", items: [
        "Owners named.",
        "Permissions mapped to roles.",
        "Change process agreed.",
        "Query route published.",
        "Review dates set."
      ] },
      {"type":"text","heading":"Who decides what","paragraphs":["Governance is mostly about answering four questions clearly: who may create questions, who approves tests, who sees results and who can change settings. Zorfly provides role- and permission-based access throughout and fully isolated company workspaces, which helps turn those decisions into configured access.","Write the decisions down in a short policy owned by a named person. Revisit it when roles change. Policies that nobody owns drift, and informal exceptions pile up."]},
      {"type":"table","heading":"Decisions to assign","columns":["Decision","Suggested owner (advice)"],"rows":[["Question content","Subject experts"],["Test approval","Assessment owner"],["Result access","Role-based, least access needed"],["Retake rules","Assessment owner with HR or training lead"],["Data exports","A named, limited set of roles"]]},
      {"type":"callout","heading":"Keep an audit mindset","body":"Even small teams benefit from recording who changed what and when. Check what the platform offers for your setup, and contact us to discuss specifics."}
    ],
    faqs: [
      {"q":"How often should governance be reviewed?","a":"Advice: review it whenever roles, teams or assessment purposes change, and at least once a year. Check that the people with access to results and settings still need it, and that retake and export rules still match how the programme is actually used. Small, regular reviews are easier than a large clean-up after problems appear."},
      {"q":"Does governance slow things down?","a":"Advice: light-touch governance usually speeds work, because people know who decides and do not wait for ad hoc approval."},
      { q: "Is governance only for large organisations?", a: "No. Even a small team benefits from naming an owner and agreeing who sees results." },
      { q: "Where do access controls live?", a: "See the access control category for how role- and permission-based access works." }
    ],
    related: ["assessment-lifecycle-states", "results-review-workflow", "pass-marks-planning", "scoring-review"],
    cta: { label: "Read about access control", href: "/access-control" }
  },
  {
    slug: "assessment-and-learning",
    title: "Assessment and Learning",
    h1: "How assessment connects to learning",
    seoTitle: "Linking Assessment to Learning: From Gap to Training",
    description: "See how assessment results point to capability gaps, how targeted learning materials reach the right people and how a follow-up check closes the loop.",
    eyebrow: "Connection",
    lead: "An assessment that ends with a score wastes its best information. Zorfly links results to learning so gaps lead somewhere useful.",
    audience: "Training managers, line managers and HR",
    intent: "Understand how assessment feeds learning",
    source: "verified",
    layout: "feature",
    blocks: [
      { type: "text", heading: "From gap to material", paragraphs: [
        "Zorfly highlights specific capability gaps, which helps deliver targeted learning materials to the right employees. Instead of enrolling an entire department in the same course, you point each person to what their results show they need.",
        "The learning side of the platform offers a material library, learning paths, graded learning tests, practice mode and individual progress tracking. Together they give a route from a finding in an assessment to a plan, to practice and to evidence of progress. These pages are covered in the learning category."
      ] },
      { type: "steps", heading: "Closing the loop", steps: [
        { title: "Assess", body: "Run the mistake finding assessment." },
        { title: "Identify gaps", body: "Read results for specific weak areas, such as formatting or spelling." },
        { title: "Assign learning", body: "Direct each person to relevant materials or a learning path." },
        { title: "Practise", body: "Use practice mode to build confidence." },
        { title: "Reassess", body: "Run a follow-up check, applying your retake policy where relevant." },
        { title: "Track progress", body: "Use individual progress tracking to see development over time." }
      ] },
      { type: "cards", heading: "Why the link matters", items: [
        { title: "Relevance", body: "People only study what they need." },
        { title: "Motivation", body: "A gap with a clear plan feels like progress, not a verdict." },
        { title: "Evidence", body: "Before and after results show whether learning worked." }
      ] },
      { type: "callout", heading: "Keep the order right", body: "Tell people up front that results lead to learning support. It changes how they view the assessment." },
      { type: "checklist", heading: "Making the link work", items: [
        "Learning materials exist for each mistake type you test.",
        "Managers know how to assign them.",
        "Follow-up checks are planned.",
        "Progress is discussed in regular conversations."
      ] },
      {"type":"text","heading":"Closing the loop","paragraphs":["Assessment tells you where gaps are; learning closes them. Zorfly connects the two by highlighting specific capability gaps so targeted materials reach the right employees, and its learning component includes a material library, learning paths, graded learning tests, practice mode and individual progress tracking.","The loop is only complete when you reassess. Without a follow-up, you cannot tell whether learning changed anything. Retakes and scheduled assessments give a route back to measurement."]},
      {"type":"steps","heading":"The cycle in practice","steps":[{"title":"Assess","body":"Run an assessment tied to a clear skill."},{"title":"Identify gaps","body":"Review results for patterns."},{"title":"Assign learning","body":"Direct materials or paths to those who need them."},{"title":"Practise","body":"Let people try the format and content safely."},{"title":"Reassess","body":"Check whether the gap narrowed."}]},
      {"type":"checklist","heading":"Keep the link honest","items":["Learning content addresses the mistakes the test measures.","Takers are told learning follows from results.","Progress tracking reviewed alongside results."]}
    ],
    faqs: [
      {"q":"How soon should learning follow an assessment?","a":"Advice: as soon as practical, while the experience is fresh in the taker's mind. A short gap between results and the first learning step helps people connect the two, and it shows that the assessment led somewhere useful rather than simply producing a score. Timing is set by your own programme."},
      {"q":"Is learning mandatory after a low score?","a":"That is a company policy decision. Advice: make follow-up supportive and clear rather than punitive."},
      { q: "Does Zorfly create learning content automatically?", a: "Zorfly offers a material library and learning paths that your company populates. It does not need claims beyond that here." },
      { q: "Where can I read more?", a: "The learning category covers materials, paths, graded tests, practice and progress tracking." }
    ],
    related: ["results", "practice-before-assessment", "retakes-and-retake-policy", "new-hire-onboarding-assessments"],
    cta: { label: "Explore learning", href: "/learning" }
  },
  {
    slug: "assessment-and-recruitment",
    title: "Assessment and Recruitment",
    h1: "Using the same assessments for recruitment",
    seoTitle: "Assessments for Recruitment: Public Application Links",
    description: "How the proctored assessments used for employees extend to hiring through public application links, and what to plan for fairness and clarity with candidates.",
    eyebrow: "Connection",
    lead: "The assessments you build for your own people can also screen candidates, with the same proctoring and automated scoring.",
    audience: "Recruiters, HR managers and hiring managers",
    intent: "Understand how assessments extend to recruitment",
    source: "verified",
    layout: "usecase",
    blocks: [
      { type: "text", heading: "One platform, two audiences", paragraphs: [
        "Zorfly's same proctored assessments can be extended to recruitment via public application links. Candidates reach the assessment through a link, complete it under the same kinds of controls, and their results are scored automatically. The recruitment component also includes recruitment drives, a candidate portal, invite-only access and ranked results.",
        "For hiring teams the appeal is straightforward. A mistake finding assessment shows how a candidate handles realistic errors, which a CV cannot show. Details of recruitment features sit in the recruitment category; this page focuses on how assessment design changes when the audience is external."
      ] },
      { type: "cards", heading: "Differences from employee use", items: [
        { title: "No shared context", body: "Candidates do not know your tools or house style. State conventions clearly in the instructions." },
        { title: "Higher stakes", body: "Results influence a hiring decision, so review and consistency matter more." },
        { title: "Fairness exposure", body: "Treat every candidate for the same role the same way and use the same assessment." },
        { title: "Access route", body: "Public links reach anyone; invite-only access offers a narrower route." }
      ] },
      { type: "steps", heading: "Planning a recruitment assessment", steps: [
        { title: "Link to the role", body: "Build content that reflects the real work, not generic puzzles." },
        { title: "Explain it to candidates", body: "Say what to expect, including proctoring." },
        { title: "Decide how results are used", body: "Ranked results can shortlist, but combine them with other evidence." },
        { title: "Plan a retake stance", body: "Decide whether candidates can try again and when." },
        { title: "Review for fairness", body: "Sample results for problem questions before relying on them." }
      ] },
      { type: "callout", heading: "Legal and policy review", body: "Hiring assessments may raise employment and privacy questions that vary by place. Have your own legal counsel review your approach." },
      { type: "checklist", heading: "Recruitment readiness", items: [
        "Assessment mapped to the role.",
        "Candidate briefing written.",
        "Review process defined.",
        "Candidate privacy handled by your own policy.",
        "Support route for candidates."
      ] },
      {"type":"text","heading":"Fairness in candidate assessment","paragraphs":["When the same proctored assessments are extended to candidates, consistency becomes the central concern. Every candidate should meet the same instructions, conditions and scoring so ranked results are comparable. Zorfly supports recruitment drives, a candidate portal, invite-only access, public application links and ranked results.","Candidates are not employees: they have less context and more at stake. Clear communication about format, proctoring and timelines matters even more. How results feed into hiring decisions is for your company to determine, and the assessment is best treated as one input among others."]},
      {"type":"table","heading":"Employee versus candidate use","columns":["Aspect","Employees","Candidates"],"rows":[["Context","Know the company","Often know little"],["Access","Assigned inside workspace","Invite-only or public application link"],["Stakes","Development or compliance","Selection"],["Outcome view","Results and reviews","Ranked results"]]},
      {"type":"callout","heading":"Be transparent","body":"Tell candidates what the assessment is, how long it should take and that proctoring applies, before they start."}
    ],
    faqs: [
      {"q":"Can candidates practise first?","a":"Advice: sharing format guidance helps fairness. Check how you want to handle practice for external applicants."},
      { q: "Do candidates need an account?", a: "Access routes are described in the recruitment category. Plan your candidate communication around the route you choose." },
      { q: "Is proctoring the same for candidates?", a: "The same proctored assessments can be extended to recruitment, so plan for webcam proctoring and tell candidates in advance." }
    ],
    related: ["assessment-and-learning", "assessment-instructions-for-takers", "pass-marks-planning", "results"],
    cta: { label: "Explore recruitment", href: "/recruitment" }
  },
  {
    slug: "assessment-glossary",
    title: "Assessment Glossary",
    h1: "Assessment glossary: the terms you will meet",
    seoTitle: "Assessment Glossary: Plain-English Terms",
    description: "Plain-language definitions of assessment terms used around Zorfly: question bank, test builder, assignment, fault, retake, proctoring, results and more.",
    eyebrow: "Reference",
    lead: "A quick reference for the vocabulary used across the assessment platform and these pages.",
    audience: "Everyone new to Zorfly assessments",
    intent: "Look up assessment terms",
    source: "verified",
    layout: "reference",
    blocks: [
      { type: "table", heading: "Core terms", columns: ["Term", "Meaning"], rows: [
        ["Mistake finding", "Assessing whether people can notice errors, such as grammatical, spelling, formatting and attention-to-detail mistakes"],
        ["Assessment", "A test assembled from questions and exercises and given to people"],
        ["Question bank", "The shared pool of questions that assessments draw on"],
        ["Test builder", "The tool used to assemble questions into an assessment"],
        ["Assignment", "The act of giving an assessment to individuals, groups or org chart units"],
        ["Org chart", "The structure of units and people a company builds in its workspace"],
        ["Taker", "A person completing an assessment"],
        ["Fault", "An error planted or present in an image, document or video that the taker must identify"]
      ] },
      { type: "table", heading: "Process terms", columns: ["Term", "Meaning"], rows: [
        ["Automated scoring", "Marking of submitted answers by the system"],
        ["Proctoring", "Supervision of an assessment, including webcam proctoring"],
        ["Anti-cheating controls", "Measures that discourage cheating during an assessment"],
        ["Retake", "A further attempt at an assessment, governed by your policy"],
        ["Result", "The outcome produced after scoring"],
        ["Review", "The step where people examine results and decide next steps"],
        ["Capability gap", "A specific area where results show a person needs support"]
      ] },
      { type: "text", heading: "Planning terms used on these pages", paragraphs: [
        "Several words on these pages describe planning ideas rather than product features. A pass mark is the standard your company decides counts as good enough; Zorfly leaves that to you. A fault list is the document you keep of every intended error in a practical exercise, which makes scoring consistent. Governance is the set of agreements about who owns, accesses and changes assessments.",
        "Where a term could be read as a product label, the page that uses it says whether it is a Zorfly capability or a general practice."
      ] },
      { type: "callout", heading: "Words that differ elsewhere", body: "Other tools use terms such as quiz, exam or evaluation. Here, assessment is the umbrella word, and mistake finding describes the positioning." },
      { type: "checklist", heading: "Using the glossary", items: [
        "Share it with new reviewers and managers.",
        "Use the same words in your own briefings.",
        "Raise confusion early to avoid inconsistent practice."
      ] },
      {"type":"text","heading":"Using the terms consistently","paragraphs":["A glossary only helps when everyone uses the same words. Pick one term for each concept in your own guidance. If your emails say 'test' and your instructions say 'assessment', takers may wonder whether they are different things.","When onboarding new assessment administrators, walk through the terms with the platform open, so each word is attached to a screen. Terms below are used on Zorfly pages in the sense described."]},
      {"type":"cards","heading":"Additional terms","items":[{"title":"Question bank","body":"The shared pool of questions tests can draw from."},{"title":"Test builder","body":"The tool for assembling a test from questions."},{"title":"Retake","body":"A further attempt at an assessment, where allowed."},{"title":"Proctoring","body":"Monitoring conditions, including webcam proctoring, to support fair results."},{"title":"Capability gap","body":"An area where results show a skill needs development."},{"title":"Recruitment drive","body":"A structured campaign to assess candidates."}]},
      {"type":"callout","heading":"Keep it short","body":"Long glossaries go unread. Include only terms your audience actually meets."}
    ],
    faqs: [
      {"q":"Where do new terms get defined?","a":"Advice: add them to your internal guide when a feature or policy introduces them, and share changes with takers."},
      { q: "Is proctoring the same as anti-cheating controls?", a: "They are related but distinct: Zorfly offers both anti-cheating controls and webcam proctoring." },
      { q: "Where are other terms defined?", a: "Other categories, such as learning and recruitment, define their own terms in their pages." }
    ],
    related: ["overview", "assessment-faqs", "automated-scoring", "assignments"]
  },
  {
    slug: "assessment-faqs",
    title: "Assessment FAQs",
    h1: "Assessment platform FAQs",
    seoTitle: "Assessment Platform FAQs: Your Questions Answered",
    description: "Answers to common questions about the Zorfly assessment platform: formats, scoring, assignments, proctoring, retakes, results and where to read more.",
    eyebrow: "FAQ hub",
    lead: "Short answers to the questions people ask most, with pointers to the pages that go deeper.",
    audience: "Prospective customers and new administrators",
    intent: "Find quick answers about assessments",
    source: "verified",
    layout: "reference",
    blocks: [
      { type: "text", heading: "How to use this page", paragraphs: [
        "The questions below cover what is most often asked about the assessment side of Zorfly. Each answer sticks to what the platform is known to do, and says clearly when something is a matter for your company to decide. Where a topic needs more space, a related page is named so you can follow up.",
        "If your question is not here, the company contact page is the right place to discuss details such as plans and configuration."
      ] },
      { type: "cards", heading: "Quick topic map", items: [
        { title: "Formats", body: "Multiple-choice and practical image, document and video exercises." },
        { title: "Scoring", body: "Automated scoring with review steps you define." },
        { title: "Delivery", body: "Assignments to individuals, groups and org chart units." },
        { title: "Integrity", body: "Anti-cheating controls and webcam proctoring." },
        { title: "Fairness", body: "Retakes, instructions and pass marks, planned by you." }
      ] },
      { type: "checklist", heading: "Where to go next", items: [
        "New to the platform: read the overview.",
        "Ready to build: read assessment creation.",
        "Planning a rollout: read assignments.",
        "Worried about fairness: read retake policy and pass marks planning.",
        "Want the full sequence: use the first assessment checklist."
      ] },
      { type: "callout", heading: "Specifics are configured", body: "Counts, durations, thresholds and retake limits are not fixed by these pages. They are decisions your company makes." },
      {"type":"text","heading":"Questions people ask first","paragraphs":["Newcomers usually want to know three things: what the assessment measures, how it is monitored and what happens with the results. Zorfly is designed as mistake-finding assessment software, covering grammatical, spelling, formatting and attention-to-detail mistakes, with automated scoring, anti-cheating controls and webcam proctoring.","Beyond those, many answers depend on company configuration: pass marks, retakes, who can view results and how long things take. Where a detail is not fixed by the platform, this site says so rather than guessing, and you can contact us to discuss specifics."]},
      {"type":"table","heading":"Where to find answers","columns":["Question type","Where it is answered"],"rows":[["How a feature works","The relevant platform or category page"],["Company policy","Your assessment owner"],["Account and plan matters","Contact us to discuss"],["Learning follow-up","The learning category"]]},
      {"type":"checklist","heading":"Before asking support","items":["Check your briefing or invitation.","Note the assessment name and time.","Describe what you saw on screen.","Say which device and browser you used."]}
    ],
    faqs: [
      {"q":"What if my question is not answered here?","a":"Contact us to discuss it. For anything specific to a company, such as policies on retakes, pass marks or who can see results, the best first step is the person who organised your assessment, because those settings are chosen by each company rather than fixed for everyone."},
      {"q":"Who answers takers' questions on the day?","a":"Your company decides. Advice: name a contact in the instructions."},
      { q: "What kinds of mistakes can Zorfly test?", a: "Zorfly is designed as Mistake Finding Assessment Test software, covering grammatical, spelling, formatting and attention-to-detail mistakes." },
      { q: "What formats are available?", a: "Formats range from multiple-choice to practical exercises that identify faults in images, documents or videos." },
      { q: "Is scoring automatic?", a: "Yes, automated scoring is a platform capability. Plan a review step to check questions and keys." },
      { q: "Can I prevent cheating?", a: "Zorfly includes anti-cheating controls and webcam proctoring." }
    ],
    related: ["overview", "assessment-glossary", "first-assessment-checklist", "assessment-creation"],
    cta: { label: "Contact us", href: "/company/contact" }
  },
  {
    slug: "first-assessment-checklist",
    title: "First Assessment Checklist",
    h1: "Preparing your first assessment: a checklist",
    seoTitle: "First Assessment Checklist: Preparing to Launch",
    description: "A step-by-step checklist for preparing your first mistake finding assessment: purpose, content, instructions, audience, review and follow-up, before anyone takes it.",
    eyebrow: "Getting started",
    lead: "Use this checklist to move from idea to a confident first launch, in an order that avoids rework.",
    audience: "First-time assessment administrators",
    intent: "Prepare and launch a first assessment",
    source: "general-guidance",
    layout: "workflow",
    blocks: [
      { type: "steps", heading: "The order of work", steps: [
        { title: "Decide the purpose", body: "State what the assessment should tell you, and what you will do with the answer." },
        { title: "Pick the mistake types", body: "Choose from spelling, grammar, formatting and attention to detail." },
        { title: "Choose formats", body: "Start simple, perhaps multiple-choice plus one practical exercise." },
        { title: "Build in the test builder", body: "Select from the question bank and arrange the items." },
        { title: "Write instructions and a briefing", body: "Explain format, conventions and conditions." },
        { title: "Pilot with colleagues", body: "Fix whatever confuses them." },
        { title: "Assign", body: "Pick individuals, groups or org chart units." },
        { title: "Review and follow up", body: "Check scoring, review results and plan learning." }
      ] },
      { type: "checklist", heading: "Pre-launch checklist", items: [
        "Purpose and audience written down.",
        "Questions mapped to mistake types.",
        "Fault lists and answer keys checked by a second person.",
        "Instructions tested on a newcomer.",
        "Proctoring conditions decided and communicated.",
        "Retake approach agreed.",
        "Pass mark approach agreed, or deliberately omitted.",
        "Reviewer named.",
        "Access roles checked.",
        "Support contact published."
      ] },
      { type: "text", heading: "Keep the first run small", paragraphs: [
        "It is wiser to launch a small first assessment to a friendly audience than to roll out something ambitious to the whole company. A small run reveals unclear questions, confusing instructions and process gaps while the consequences are low. Treat it as a pilot and say so.",
        "After the run, hold a short review. Which questions behaved oddly? Did the instructions work? Did reviewers have what they needed? Use those answers to improve before widening the audience. The pages on scoring review and results review workflow help here."
      ] },
      { type: "callout", heading: "Do not rush the pilot", body: "The cheapest place to find a bad question is before real stakes attach to the result." },
      {"type":"text","heading":"Start small and learn","paragraphs":["A first assessment does not need to be large. A short test with a small group teaches you about instructions, timing and results review without high risk. Many problems show up only when real people take it, so treat the first run as a pilot.","Pick a clear skill such as proofreading, decide who owns the outcome and set expectations with takers. Afterwards, review both the results and the experience, and note what you would change."]},
      {"type":"steps","heading":"A first-run sequence","steps":[{"title":"Choose the purpose","body":"Training needs, onboarding or screening."},{"title":"Build the test","body":"Use the test builder and question bank."},{"title":"Set access","body":"Assign people and check role permissions."},{"title":"Brief takers","body":"Share instructions, proctoring expectations and support."},{"title":"Run and review","body":"Examine results and feedback, then adjust."}]},
      {"type":"checklist","heading":"After the pilot","items":["Questions that confused people noted.","Pass mark reconsidered.","Learning follow-up planned.","Next assessment scheduled if useful."]},
      {"type":"callout","heading":"Do not aim for perfect","body":"A modest first run that you review honestly beats a large launch you cannot learn from."}
    ],
    faqs: [
      {"q":"How long should a first assessment be?","a":"That is up to you. Advice: keep it short enough that takers stay focused, and extend later once you have feedback."},
      { q: "How long should preparation take?", a: "That depends on your content and approvals. Allow more time for practical exercises, which need more care." },
      { q: "Where do I log in?", a: "The app login is at https://app.zorfly.com/log-in." }
    ],
    related: ["assessment-creation", "assessment-design-best-practices", "assignments", "assessment-faqs"],
    cta: { label: "Log in to Zorfly", href: "https://app.zorfly.com/log-in" }
  }
];
