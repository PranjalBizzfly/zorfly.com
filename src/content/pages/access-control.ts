import type { PageContent } from "../types";

export const pages: PageContent[] = [
  {
    slug: "overview",
    title: "Access control",
    h1: "Access control and data isolation in Zorfly",
    seoTitle: "Access Control and Data Isolation | Zorfly",
    description:
      "See how Zorfly controls who can do what with role- and permission-based access, isolated company workspaces and database-level data isolation for every company.",
    eyebrow: "Access control",
    lead: "Zorfly applies role- and permission-based access throughout the platform, and keeps every company's data completely isolated at the database level. This hub explains the model and points to deeper guides.",
    audience: "Administrators, IT reviewers and HR leads evaluating how access is managed",
    intent: "Understand Zorfly's overall access control and tenant isolation approach",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "text",
        heading: "Two layers that work together",
        paragraphs: [
          "Access in Zorfly is built from two layers. The first is separation between companies: each company works inside its own isolated workspace, and its data is isolated from every other company at the database level. The second is separation inside a company: people are given roles and permissions that decide which areas of the platform they can see and which actions they can take.",
          "Together these layers answer the two questions an assessment programme always raises. Can anyone outside my organisation see my people, questions or results? And within my organisation, can only the right people see sensitive material such as answers, scores and candidate information?",
          "Because assessments measure how carefully people spot mistakes, the material involved is often sensitive: question content that should not leak, individual results that should be handled fairly, and candidate records that belong to a hiring team. Access control is how that sensitivity is respected day to day.",
        ],
      },
      {
        type: "cards",
        heading: "What this section covers",
        intro: "Each topic below has its own page.",
        items: [
          { title: "Roles and permissions", body: "How role-based and permission-based access combine to decide what each person can see and do." },
          { title: "Workspaces and isolation", body: "How company workspaces and database-level isolation keep tenants apart in a multi-tenant platform." },
          { title: "Planning guidance", body: "Practical advice on designing roles, applying least privilege and reviewing access on a routine." },
          { title: "Who sees what", body: "How visibility works across assessments and recruitment, and how platform operators differ from companies." },
        ],
      },
      {
        type: "checklist",
        heading: "Questions this hub helps you answer",
        items: [
          "How are users in my company limited to the areas relevant to their job?",
          "Is my company's data kept apart from other companies on the platform?",
          "Who at my company can see assessment results and candidate details?",
          "What is the difference between a company administrator and a platform operator?",
          "How should I plan roles before inviting a large group of users?",
        ],
      },
      {
        type: "callout",
        heading: "A note on specifics",
        body: "This section describes the access model at the level Zorfly states publicly: role- and permission-based access, isolated workspaces and database-level isolation. For details about how a particular setup is configured for your company, contact us to discuss.",
      },
      {
        type: "steps",
        heading: "How the pieces fit together",
        intro: "Read the pages in this section in this order if you are new to the model.",
        steps: [
          { title: "Start with the company workspace", body: "Each company operates in its own fully isolated workspace, where it builds its org chart and runs its assessments. Everything else in this section sits inside that boundary." },
          { title: "Understand data isolation", body: "Every company has complete database-level data isolation from other companies. This is the foundation that makes a multi-tenant platform safe to share between organisations, and it is described on its own page." },
          { title: "Learn how roles work", body: "Role-based access means a person's role decides what they can reach. Plan roles around real jobs in your organisation, such as people who build assessments, people who review results, and people who only take tests." },
          { title: "Add permissions where roles are not enough", body: "Permission-based access refines what a role can do. Use it deliberately rather than creating many near-identical roles." },
          { title: "Review access regularly", body: "People change jobs. The guidance pages explain a simple routine for checking that access still matches responsibilities." },
        ],
      },
      {
        type: "table",
        heading: "Who this section helps",
        intro: "Different readers come to access control with different questions.",
        columns: ["Reader", "Typical question", "Where to look"],
        rows: [
          ["Company administrator", "Who in my organisation should see results?", "Role-based access and who sees what in assessments"],
          ["Training lead", "Can people only see their own learning progress?", "Permission-based access"],
          ["Hiring team", "Who can view candidate results?", "Who sees what in recruitment"],
          ["IT or security reviewer", "How are companies kept apart?", "Database-level tenant isolation"],
          ["Platform operator", "How does operator access differ from company access?", "Access for platform operators vs companies"],
        ],
      },
      {
        type: "text",
        heading: "What this section does not claim",
        paragraphs: [
          "To keep the information accurate, these pages stick to what Zorfly states: role- and permission-based access throughout the platform, company workspaces, and complete database-level data isolation for every company. They do not describe encryption methods, certifications or compliance standards, because none are stated here.",
          "If your security or procurement team needs more detail than this section provides, contact us. It is better to ask a direct question and get a direct answer than to assume a control exists.",
        ],
      },
    ],
    faqs: [
      { q: "Does Zorfly use roles or permissions?", a: "Both. Role- and permission-based access is applied throughout the platform, so a person's role and the permissions attached to it determine what they can reach." },
      { q: "Is company data shared between tenants?", a: "No. Every company has complete database-level data isolation from other companies." },
    ],
    related: ["role-based-access", "permission-based-access", "database-level-tenant-isolation", "access-control-faqs"],
    cta: { label: "Talk to us about access", href: "/company/contact" },
  },
  {
    slug: "role-based-access",
    title: "Role-based access",
    h1: "Role-based access: giving people the right level of reach",
    seoTitle: "Role-Based Access in Zorfly Explained",
    description:
      "Learn how role-based access works in Zorfly: assigning people a role so they see only the assessment, learning and recruitment areas their job requires.",
    eyebrow: "Roles",
    lead: "A role groups the access a type of person needs. Assign the role once and the person sees the right parts of Zorfly without anyone configuring things one screen at a time.",
    audience: "Company administrators and HR or L&D managers",
    intent: "Understand what role-based access means in Zorfly",
    source: "verified",
    layout: "feature",
    blocks: [
      {
        type: "text",
        heading: "What a role does",
        paragraphs: [
          "Role-based access means that instead of deciding access person by person, you decide it for a kind of person. A reviewer, a test author, a department manager and a learner all need different things from the platform. A role captures that difference and travels with the person who holds it.",
          "Zorfly applies role- and permission-based access throughout the platform. That covers the areas you would expect an assessment programme to involve: building and assigning tests, managing learning material, working with recruitment drives and viewing reports.",
          "The practical benefit is consistency. When two people do the same job, they should see the same things. Roles make that the default rather than something an administrator has to remember.",
        ],
      },
      {
        type: "steps",
        heading: "How roles are normally used",
        steps: [
          { title: "Decide the job types", body: "List the kinds of work people do around assessments: authoring questions, assigning tests, reviewing results, managing candidates, simply taking tests." },
          { title: "Map jobs to roles", body: "Create or choose a role for each job type so that it matches what the work genuinely requires." },
          { title: "Assign people", body: "Give each person the role that matches their responsibility. Their view of the platform follows from it." },
          { title: "Revisit when work changes", body: "When someone changes team or responsibility, change their role rather than adding one-off exceptions." },
        ],
      },
      {
        type: "cards",
        heading: "Why roles beat ad-hoc access",
        items: [
          { title: "Predictable", body: "Anyone can tell what a role-holder can do, which makes support and audits simpler." },
          { title: "Scalable", body: "Onboarding fifty people into the same role takes the same thought as onboarding one." },
          { title: "Safer by default", body: "People start with the access of their role instead of broad access that is trimmed later." },
          { title: "Easier to review", body: "Reviewing a handful of roles is far quicker than reviewing every individual's settings." },
        ],
      },
      {
        type: "callout",
        heading: "Roles and permissions work together",
        body: "A role is a convenient bundle, and permissions describe the individual actions inside it. See the permission-based access page for how the two relate.",
      },
      {
        type: "table",
        heading: "Illustrative role ideas for an assessment programme",
        intro: "Illustrative example only. Your own job types decide which roles you need.",
        columns: ["Job type", "What the role should allow", "What it should leave out"],
        rows: [
          ["Test author", "Writing and maintaining questions", "Viewing other people's individual results"],
          ["Assessment owner", "Building tests and assigning them", "Changing platform-wide settings"],
          ["Results reviewer", "Reading outcomes and giving reviews", "Editing live question content"],
          ["Test taker", "Taking assigned assessments and learning content", "Seeing answer keys or colleagues' scores"],
        ],
      },
      {
        type: "text",
        heading: "Naming and ownership",
        paragraphs: [
          "A role is easiest to keep healthy when someone owns it. As advice, give each role a named owner who decides who may hold it, and write one sentence describing what the role is for. When a request for extra access arrives, the owner can answer quickly by asking whether it fits that sentence.",
          "Name roles after responsibilities rather than seniority. A title such as results reviewer tells everyone what the holder does, whereas a vague label invites people to ask for it simply because it sounds important.",
        ],
      },
    ],
    faqs: [
      { q: "Can one person hold more than one role?", a: "How roles are combined depends on how your company workspace is configured. Contact us to discuss the arrangement you need." },
      { q: "Who decides which roles exist?", a: "Your company administrators decide who holds which role within your workspace." },
    ],
    related: ["permission-based-access", "designing-roles-for-your-company", "least-privilege-planning", "overview"],
  },
  {
    slug: "permission-based-access",
    title: "Permission-based access",
    h1: "Permission-based access: control down to the action",
    seoTitle: "Permission-Based Access in Zorfly",
    description:
      "Understand permission-based access in Zorfly: how individual permissions decide which actions a person may take, and how they sit alongside roles.",
    eyebrow: "Permissions",
    lead: "Permissions describe the specific things a person is allowed to do. They give more precise control than a role alone and are applied throughout the platform.",
    audience: "Administrators who need fine-grained control over actions",
    intent: "Understand what permission-based access means and how it differs from roles",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "text",
        heading: "Permissions in plain terms",
        paragraphs: [
          "A permission is a yes-or-no statement about one kind of action: may this person view something, create it, change it or remove it. Roles are usually a convenient way of holding a set of such statements, while permissions are the statements themselves.",
          "Zorfly describes its access model as role- and permission-based throughout. The reason for having both is that real organisations have a typical shape and also exceptions. Roles cover the typical shape. Permissions let you reflect the exceptions without inventing a new kind of person for every case.",
        ],
      },
      {
        type: "table",
        heading: "Roles compared with permissions",
        columns: ["Aspect", "Role", "Permission"],
        rows: [
          ["What it describes", "A type of person and their usual reach", "One specific allowed action"],
          ["Best used for", "Consistent setup across many people", "Precise control where needed"],
          ["Changes", "Affect everyone holding the role", "Affect the specific action they govern"],
          ["Review effort", "A few roles to read", "Detail to check within each role"],
        ],
      },
      {
        type: "checklist",
        heading: "Good habits when working with permissions",
        items: [
          "Start from the action a person genuinely needs to perform, then grant that.",
          "Prefer adjusting a shared role when several people need the same change.",
          "Keep any one-off exceptions few, and note why each exists.",
          "Treat viewing results and viewing question answers as separate decisions.",
          "Re-check permissions after a team restructure or a change of process.",
        ],
      },
      {
        type: "cards",
        heading: "Where permission thinking matters most",
        items: [
          { title: "Question content", body: "Questions and answers in a shared question bank are valuable. Decide carefully who can read or edit them." },
          { title: "Results and reviews", body: "Individual outcomes call for deliberate choices about who can view or review them." },
          { title: "Candidate information", body: "Recruitment records belong to the people running the hiring process, not the whole company." },
        ],
      },
      {
        type: "steps",
        heading: "Deciding whether an exception needs a permission",
        intro: "General advice for handling a request that does not fit an existing role.",
        steps: [
          { title: "Ask what the person is trying to do", body: "Describe the task in plain words before touching any setting. The task often reveals that an existing role already fits." },
          { title: "Check how many people share the need", body: "If several colleagues need the same extra action, adjust the shared role so everyone is treated the same way." },
          { title: "Grant the narrowest action", body: "If only one person needs it, grant the single action required rather than a broader bundle." },
          { title: "Record the reason", body: "A short note on why the exception exists lets a later reviewer decide whether it still applies." },
        ],
      },
      {
        type: "callout",
        heading: "Separate viewing from changing",
        body: "A person who needs to read something rarely needs to edit it. Keeping view and change decisions apart, especially for question content and candidate records, prevents many accidental problems and makes reviews easier to explain.",
      },
    ],
    faqs: [
      { q: "Do I have to manage permissions one by one?", a: "Not usually. Roles are the convenient route, and permissions are available when you need finer control." },
      { q: "Are permissions applied everywhere in Zorfly?", a: "Zorfly applies role- and permission-based access throughout the platform." },
    ],
    related: ["role-based-access", "least-privilege-planning", "who-sees-what-in-assessments", "access-control-faqs"],
  },
  {
    slug: "company-workspaces",
    title: "Company workspaces",
    h1: "Company workspaces: one isolated home per organisation",
    seoTitle: "Company Workspaces in Zorfly Explained",
    description:
      "Every company on Zorfly operates in its own fully isolated workspace. Learn what a workspace contains and how it relates to users, org charts and assessments.",
    eyebrow: "Workspaces",
    lead: "A company workspace is the self-contained area where your organisation builds org charts, runs assessments and manages its people, separate from every other company on the platform.",
    audience: "Company administrators and IT stakeholders",
    intent: "Understand what a company workspace is in Zorfly",
    source: "verified",
    layout: "feature",
    blocks: [
      {
        type: "text",
        heading: "What a workspace is",
        paragraphs: [
          "Zorfly is a multi-tenant platform, which means many companies use the same service. Each of those companies is a tenant and works inside its own fully isolated workspace. Your users, org chart, assessments and results live there and are not visible to other tenants.",
          "The workspace is also where your company's own access rules apply. Roles and permissions are applied within it, so an administrator at one company manages only that company's people and content.",
        ],
      },
      {
        type: "cards",
        heading: "What lives inside a workspace",
        items: [
          { title: "People and org chart", body: "Companies can build org charts that mirror how they are organised." },
          { title: "Assessments", body: "Tests are run from a shared question bank within the company's own space." },
          { title: "Learning and results", body: "Learning materials, individual progress and assessment outcomes belong to the workspace's company." },
          { title: "Recruitment", body: "Recruitment drives and candidate records are handled within the company's workspace." },
        ],
      },
      {
        type: "steps",
        heading: "Typical life of a workspace",
        steps: [
          { title: "Company is set up", body: "A platform operator manages tenants from the Master Panel, so a company's workspace is created as part of that tenant management." },
          { title: "Administrators configure it", body: "The company defines its roles, structure and who should hold access." },
          { title: "People start using it", body: "Employees take assessments, managers review results and recruiters run drives, each within their role." },
          { title: "Access is kept tidy", body: "Administrators adjust access as people join, move or leave." },
        ],
      },
      {
        type: "callout",
        heading: "Isolation is the point",
        body: "Workspaces are not just labels. They sit on top of complete database-level data isolation for every company, described on the database-level tenant isolation page.",
      },
      {
        type: "text",
        heading: "Who works in a workspace",
        paragraphs: [
          "Different kinds of people meet inside a workspace. Administrators set up structure and access. Test authors maintain content in the question bank. Managers assign assessments and review outcomes. Employees take proctored tests and use learning materials. Recruiters run drives for candidates who join through the candidate portal.",
          "Because all of this happens inside one company's space, an administrator can reason about the whole picture without worrying about other tenants. The workspace is the boundary within which your own roles, permissions and org chart apply.",
        ],
      },
      {
        type: "checklist",
        heading: "Before opening your workspace to users",
        intro: "General advice for administrators.",
        items: [
          "Decide who will act as administrators and keep that group small.",
          "Sketch your org chart so teams and reporting lines are clear.",
          "List the roles your assessment jobs require.",
          "Agree who may see individual results and candidate records.",
          "Plan how people who leave or change team will be updated.",
        ],
      },
      {
        type: "text",
        heading: "Keeping a workspace healthy over time",
        paragraphs: [
          "A workspace is not a one-off setup. Teams grow, assessments are retired, recruitment drives open and close, and people leave. As general advice, give someone responsibility for the overall tidiness of the workspace, and schedule a periodic look at who holds administrative reach, which org chart branches are out of date and which drives are finished.",
          "When a person leaves the organisation, treat removing their access as part of the leaving process rather than a later chore. The same applies to colleagues who were given access only for a particular project. A workspace that is tidied regularly is easier to explain to auditors, colleagues and anyone who asks who can see what.",
        ],
      },
    ],
    faqs: [
      { q: "Can two companies share a workspace?", a: "No. Each company operates in its own isolated workspace." },
      { q: "Who creates a company workspace?", a: "Platform operators manage tenants, meaning companies, through the Master Panel." },
    ],
    related: ["database-level-tenant-isolation", "multi-tenant-architecture-explained", "org-charts-and-access", "overview"],
  },
  {
    slug: "database-level-tenant-isolation",
    title: "Database-level tenant isolation",
    h1: "Database-level tenant isolation for every company",
    seoTitle: "Database-Level Tenant Isolation | Zorfly",
    description:
      "Zorfly provides complete database-level data isolation for every company. Read what that statement means for your assessment, learning and recruitment data.",
    eyebrow: "Isolation",
    lead: "Zorfly provides complete database-level data isolation for every company. Your organisation's data is kept apart from that of every other company using the platform.",
    audience: "IT, security and procurement reviewers",
    intent: "Understand the isolation statement Zorfly makes about tenant data",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "text",
        heading: "The statement",
        paragraphs: [
          "Every company on Zorfly has complete database-level data isolation. This is the single claim this page makes, and it is deliberately stated plainly rather than embellished. Isolation at the database level means the separation between companies is not only a matter of what a screen chooses to display.",
          "We do not describe encryption, certificates or specific technical mechanisms on this page, because those are not part of the statement Zorfly makes here. If your review process needs more detail about how a particular requirement is met, contact us to discuss it.",
        ],
      },
      {
        type: "cards",
        heading: "What this means for the data you handle",
        items: [
          { title: "Assessment data", body: "Questions, tests, assignments and results belong to your company's isolated space." },
          { title: "People data", body: "User records and org charts are kept apart from other tenants." },
          { title: "Recruitment data", body: "Candidate records collected through your drives stay with your company." },
          { title: "Learning data", body: "Learning materials and individual progress are not shared across companies." },
        ],
      },
      {
        type: "checklist",
        heading: "Questions to bring to a security review",
        intro: "Use these when you assess any multi-tenant platform, Zorfly included.",
        items: [
          "What exactly does the vendor state about separation between customers?",
          "Which of your data categories are covered by that statement?",
          "Who at the vendor, if anyone, can operate across tenants, and how?",
          "What internal access controls will your own administrators apply?",
          "Which additional assurances does your organisation require in writing?",
        ],
      },
      {
        type: "callout",
        heading: "Isolation does not replace internal access control",
        body: "Isolation separates companies from each other. Inside your company, roles and permissions still decide who sees what, so both layers matter.",
      },
      {
        type: "text",
        heading: "Reading the statement carefully",
        paragraphs: [
          "A good review separates three things: what a vendor states, what you have asked about, and what you have assumed. The statement here is that each company has complete database-level data isolation. Anything beyond it, such as additional assurances your organisation requires, is something to request and record in writing.",
          "It also helps to remember what isolation is for. It keeps one company's questions, results, people and candidates away from every other company. It is not a substitute for the care your own administrators take over who inside the company can open sensitive records.",
        ],
      },
      {
        type: "steps",
        heading: "Using the statement in a review",
        steps: [
          { title: "Quote it exactly", body: "Copy the wording into your review notes so everyone relies on the same sentence." },
          { title: "Map your data", body: "List the kinds of data you will hold, such as assessment content, people records, recruitment records and learning progress." },
          { title: "Ask about gaps", body: "Where your policy needs more than the published statement, raise a specific question with us." },
          { title: "Pair it with internal rules", body: "Document the roles and permissions your own administrators will apply inside the workspace." },
        ],
      },
    ],
    faqs: [
      { q: "Is isolation applied to every company?", a: "Yes. Complete database-level data isolation applies to every company on Zorfly." },
      { q: "Where can I find out more detail?", a: "Contact us to discuss your requirements and what you need to see documented." },
    ],
    related: ["multi-tenant-architecture-explained", "company-workspaces", "data-isolation-faqs", "access-for-platform-operators-vs-companies"],
    cta: { label: "Discuss your requirements", href: "/company/contact" },
  },
  {
    slug: "multi-tenant-architecture-explained",
    title: "Multi-tenant architecture explained",
    h1: "Multi-tenant architecture, explained without the jargon",
    seoTitle: "Multi-Tenant Architecture Explained Simply",
    description:
      "A plain-language explanation of multi-tenant software and what it means for Zorfly customers: shared platform, separate companies, isolated data.",
    eyebrow: "Concepts",
    lead: "Multi-tenant simply means one platform serves many companies at once. What matters to you is how well those companies are kept apart.",
    audience: "Non-technical buyers and HR leads",
    intent: "Learn what multi-tenant means and why it matters",
    source: "verified",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "An apartment building analogy",
        paragraphs: [
          "Think of an apartment building. The structure, lifts and maintenance are shared, which keeps costs and effort efficient for everyone. Yet each resident has a private home that other residents cannot walk into. Multi-tenant software follows the same idea: the platform is shared, while each company, called a tenant, has its own private space.",
          "Zorfly is a multi-tenant SaaS platform. Companies operate in fully isolated workspaces, and the platform states complete database-level data isolation for every company. The analogy is only an illustration, but it captures why the model is common: shared improvements for everyone, private data for each tenant.",
        ],
      },
      {
        type: "table",
        heading: "Multi-tenant compared with single-tenant",
        columns: ["Question", "Multi-tenant", "Single-tenant"],
        rows: [
          ["Who shares the platform?", "Many companies", "One company only"],
          ["How are companies kept apart?", "Isolated workspaces and data separation", "By having a separate installation"],
          ["How do updates arrive?", "Platform-wide, for all tenants", "Per installation"],
          ["Who manages tenants?", "A platform operator, for example via a Master Panel", "The single customer or its host"],
        ],
      },
      {
        type: "steps",
        heading: "What this means in practice for you",
        steps: [
          { title: "You get your own space", body: "Your company works in an isolated workspace with its own org chart, tests and people." },
          { title: "You control your own access", body: "Your administrators use roles and permissions to decide who sees what." },
          { title: "The operator manages the platform", body: "Platform operators manage tenants, plans, billing and integrations from the Master Panel." },
        ],
      },
      {
        type: "callout",
        heading: "Shared does not mean visible",
        body: "Sharing a platform does not mean sharing data. Separation between companies is the central design requirement of any multi-tenant product.",
      },
      {
        type: "cards",
        heading: "Why vendors choose multi-tenant",
        items: [
          { title: "Shared improvements", body: "When the platform is improved, every tenant benefits from the same platform rather than waiting for separate upgrades." },
          { title: "Central operation", body: "One team operates the service, which is why platform operators use a Master Panel to manage tenants." },
          { title: "Consistent experience", body: "Companies using the same service meet the same behaviour, which simplifies support and documentation." },
        ],
      },
      {
        type: "checklist",
        heading: "What a careful buyer asks of any multi-tenant product",
        intro: "General advice that applies to Zorfly and to any comparable platform.",
        items: [
          "What does the vendor state about separation between tenants?",
          "Which tasks are performed by the platform operator rather than by my administrators?",
          "How are my own staff limited to the areas they need?",
          "Can I get the answers in writing for my records?",
        ],
      },
      {
        type: "text",
        heading: "What multi-tenant means for your daily work",
        paragraphs: [
          "For most people using Zorfly, the multi-tenant model is invisible. A test author writes questions, a manager assigns an assessment, an employee spots the mistakes in a document or image, and a reviewer reads the outcome. None of them needs to think about other companies because the workspace presents only their own organisation.",
          "The model matters most at two moments. The first is procurement, when reviewers ask how companies are separated. The second is administration, when someone has to decide whether a request belongs with company administrators or with the platform operator. Knowing the basic shape of the model makes both conversations quicker and clearer.",
        ],
      },
    ],
    faqs: [
      { q: "Is multi-tenant less private than single-tenant?", a: "Privacy depends on the separation in place. Zorfly states complete database-level data isolation for every company." },
      { q: "Do other companies affect my assessments?", a: "Each company runs in its own workspace. Your assessments are your own." },
    ],
    related: ["company-workspaces", "database-level-tenant-isolation", "access-for-platform-operators-vs-companies", "data-isolation-faqs"],
  },
  {
    slug: "org-charts-and-access",
    title: "Org charts and access",
    h1: "Org charts and access: mirroring how your company is organised",
    seoTitle: "Org Charts and Access Control in Zorfly",
    description:
      "Companies can build org charts in Zorfly. See how an org chart helps you think about who should manage, assign and review assessments for which people.",
    eyebrow: "Structure",
    lead: "Zorfly lets companies build org charts. Used well, a chart gives your access decisions a natural shape: people responsible for a team can be given the reach that responsibility needs.",
    audience: "HR, L&D and department managers",
    intent: "Understand how organisational structure relates to access",
    source: "verified",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "Why structure matters for access",
        paragraphs: [
          "Most access questions in an assessment programme are really structure questions. Should a regional manager be able to see results for another region? Should a team lead assign tests to people outside the team? An org chart makes these questions concrete because it records who sits where.",
          "Zorfly supports companies building org charts within their isolated workspace. The chart describes your organisation, while roles and permissions describe what people may do. Keeping the two aligned means access decisions can be explained simply: someone sees what their place and responsibility call for.",
          "How far the org chart drives reach inside a specific workspace depends on how your company configures it. If you want to confirm a particular arrangement, contact us to discuss it.",
        ],
      },
      {
        type: "steps",
        heading: "Aligning access with structure",
        steps: [
          { title: "Draw the structure first", body: "Capture departments, teams and reporting lines before deciding on access." },
          { title: "Identify decision points", body: "Note who assigns assessments, who reviews results and who handles retakes in each area." },
          { title: "Choose roles that match", body: "Pick or create roles that reflect those responsibilities at each level." },
          { title: "Test with a small group", body: "Check that a pilot team sees what you expect before applying the setup widely." },
        ],
      },
      {
        type: "checklist",
        heading: "Questions to settle with your chart",
        items: [
          "Do managers need to see results only for their own team?",
          "Who covers for managers when they are away?",
          "Which central team, if any, needs visibility across all areas?",
          "How will changes of team be reflected in access?",
        ],
      },
      {
        type: "callout",
        heading: "Keep the chart current",
        body: "Access that follows a stale chart is a common source of surprises. Include chart updates in your routine access review.",
      },
      {
        type: "table",
        heading: "Illustrative structure questions and access thinking",
        intro: "Illustrative example. Your own structure and policies decide the answers.",
        columns: ["Structure question", "Access thinking to consider"],
        rows: [
          ["A team lead supervises one team", "Reach limited to that team's assignments and outcomes"],
          ["A regional head covers several teams", "Reach across those teams, but not other regions"],
          ["A central learning team supports everyone", "Broad visibility of learning gaps, with careful limits on named results"],
          ["A recruiter works with outside candidates", "Access to drives and candidate records, kept apart from workforce data"],
        ],
      },
      {
        type: "text",
        heading: "Handling moves and absences",
        paragraphs: [
          "Structure changes constantly. People are promoted, covered for during leave or moved between teams. As advice, treat each of these as an access event: when the chart changes, check whether roles still match, and when cover is arranged, grant the access deliberately and remove it afterwards.",
          "A short written note describing who owns chart updates avoids the common situation in which everyone assumes someone else will tidy access after a reorganisation.",
        ],
      },
    ],
    faqs: [
      { q: "Can my company build an org chart?", a: "Yes. Companies can build org charts within their Zorfly workspace." },
      { q: "Does the chart replace roles?", a: "No. The chart describes structure and roles and permissions describe what people may do." },
    ],
    related: ["company-workspaces", "designing-roles-for-your-company", "access-reviews-routine", "role-based-access"],
  },
  {
    slug: "designing-roles-for-your-company",
    title: "Designing roles for your company",
    h1: "How to design roles that fit your company",
    seoTitle: "Designing Roles for Your Company | Guidance",
    description:
      "Practical guidance for designing access roles around an assessment programme: start from jobs, keep roles few, name them clearly and test before rollout.",
    eyebrow: "Guidance",
    lead: "Good roles are boring on purpose: few in number, named after real jobs and easy to explain. This guide offers general advice for planning them before you invite users.",
    audience: "Administrators planning a rollout",
    intent: "Learn how to design a sensible role set",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "callout",
        heading: "General advice, not a product feature",
        body: "This page offers general good practice. Which roles and permissions are available in your workspace depends on how it is configured, so check that or contact us to discuss.",
      },
      {
        type: "steps",
        heading: "A simple design process",
        steps: [
          { title: "List real jobs", body: "Write down what people actually do with assessments: author questions, build tests, assign them, review results, run recruitment, take tests." },
          { title: "Group similar jobs", body: "Where two jobs need identical access, give them one role. Resist creating a role for every individual." },
          { title: "Name by responsibility", body: "Use names that say what the person does, such as test author or results reviewer, so anyone can tell what a role is for." },
          { title: "Write a one-line purpose", body: "If you cannot describe a role in a sentence, it is probably doing too many things." },
          { title: "Pilot and adjust", body: "Try the roles with a small group and note anything people could not do or could see unexpectedly." },
        ],
      },
      {
        type: "text",
        heading: "Common traps",
        paragraphs: [
          "The first trap is the catch-all administrator role handed to anyone who might need help. It is convenient at first and awkward to unwind later. Prefer a small number of administrators and give everyone else a role that matches their job.",
          "The second is role sprawl. Every special case produces another role until nobody remembers the differences. If you find yourself creating many near-duplicates, reconsider whether a permission-level adjustment would serve better.",
          "The third is designing for the org chart as it was last year. Plan how roles will change when people move, because that is when access drifts.",
        ],
      },
      {
        type: "checklist",
        heading: "Before you roll out",
        items: [
          "Every role has a one-sentence purpose.",
          "There is a named owner for deciding who holds each role.",
          "Question-bank editing is limited to people who author content.",
          "Candidate information is limited to the recruitment team.",
          "You have a date set for the first access review.",
        ],
      },
      {
        type: "cards",
        heading: "Role ideas worth considering",
        intro: "Illustrative example of ways to group jobs. Adapt freely.",
        items: [
          { title: "Content author", body: "For people who write and maintain questions, with no need to see individual outcomes." },
          { title: "Programme manager", body: "For people who build tests, assign them and follow progress across a group." },
          { title: "Integrity reviewer", body: "For a small group who judge proctoring flags and make fair decisions." },
          { title: "Recruitment lead", body: "For people who run drives and see candidate records and ranked results." },
        ],
      },
      {
        type: "text",
        heading: "Testing your roles with real scenarios",
        paragraphs: [
          "Before rollout, walk through realistic situations with the pilot group. Can a test author fix a faulty question without seeing anyone's score? Can a manager assign a retake and view the result for their own team only? Can a recruiter follow a drive from invitation to ranked results?",
          "Write down every moment where someone says they could not do something, or saw something they should not. Those notes are the most useful input for the next adjustment, and they cost far less to collect before launch than afterwards.",
        ],
      },
    ],
    faqs: [
      { q: "How many roles should we have?", a: "As few as will cover your real jobs. There is no right number, and fewer is easier to review." },
      { q: "Should small companies bother?", a: "Yes. Even a short role list keeps results and question content in the right hands." },
    ],
    related: ["role-based-access", "least-privilege-planning", "org-charts-and-access", "access-reviews-routine"],
  },
  {
    slug: "least-privilege-planning",
    title: "Least privilege planning",
    h1: "Planning for least privilege in your assessment programme",
    seoTitle: "Least Privilege Planning for Assessments",
    description:
      "General guidance on applying least privilege to an assessment programme: grant what the job needs, separate sensitive content and plan for temporary access.",
    eyebrow: "Guidance",
    lead: "Least privilege means giving each person the minimum access their job needs. It is a general principle, and this page shows how to apply it to assessments, results and recruitment.",
    audience: "Administrators, IT and HR leads",
    intent: "Learn to apply the least privilege principle to Zorfly access",
    source: "general-guidance",
    layout: "guide",
    blocks: [
      {
        type: "text",
        heading: "The principle",
        paragraphs: [
          "Least privilege is a long-standing access principle: nobody holds more access than their present work requires. The benefit is simple. Fewer people with broad access means fewer accidental exposures, fewer mistakes made with powerful actions and a smaller set of things to review.",
          "This page is general guidance. It uses the role- and permission-based access that Zorfly applies throughout the platform as the means, but the planning itself is a matter of good practice rather than a product feature.",
        ],
      },
      {
        type: "cards",
        heading: "Where least privilege pays off in assessments",
        items: [
          { title: "Answer keys", body: "Few people should be able to read answers for live tests. Treat this as the most guarded content you hold." },
          { title: "Individual results", body: "Limit who can see named results to the people who act on them." },
          { title: "Candidate records", body: "Restrict access to the recruitment team involved in a given drive." },
          { title: "Administrative actions", body: "Keep powerful settings with a small group and hold them accountable." },
        ],
      },
      {
        type: "steps",
        heading: "Putting it into practice",
        steps: [
          { title: "Start with nothing", body: "Imagine each role with no access, then add only what the job requires." },
          { title: "Separate sensitive from routine", body: "Handle answer keys, results and candidate data as distinct decisions." },
          { title: "Plan temporary access", body: "When someone covers a colleague, grant access deliberately and remove it afterwards." },
          { title: "Write down exceptions", body: "Note why each exception exists, so reviews can judge whether it still applies." },
        ],
      },
      {
        type: "callout",
        heading: "Balance with usability",
        body: "Too little access creates workarounds such as shared logins or copied data, which are worse than a slightly wider role. Aim for a snug fit, and listen when people report they cannot do their job.",
      },
      {
        type: "checklist",
        heading: "Signs access is wider than it should be",
        items: [
          "Many people can read answer keys for tests that are currently live.",
          "Everyone in a department can see each other's named results.",
          "Former members of a hiring team still see closed drives.",
          "Administrator rights were given as a convenience and never reviewed.",
          "Shared logins exist because someone could not get the right access.",
        ],
      },
      {
        type: "text",
        heading: "Least privilege and fairness",
        paragraphs: [
          "Restricting access is not only about leaks. In an assessment programme it also protects fairness. If results circulate informally, people may be judged on a single outcome without context. If question content circulates, later test takers gain an advantage over earlier ones.",
          "Seen this way, narrow access supports the purpose of the programme, which is to find genuine capability gaps and direct learning to the right people. Explain that purpose when you tell colleagues why their access is limited, and they are likelier to accept it.",
        ],
      },
      {
        type: "text",
        heading: "Handling temporary and project access",
        paragraphs: [
          "Temporary access is where least privilege most often erodes. A colleague covers a holiday, a specialist helps with one recruitment drive, or an auditor needs to look at something once. Each is reasonable, and each tends to be forgotten. As advice, attach an end point to every temporary grant, and ask the person who approved it to confirm the removal.",
        ],
      },
    ],
    faqs: [
      { q: "Does Zorfly enforce least privilege automatically?", a: "Zorfly provides role- and permission-based access. Applying least privilege is a matter of how your administrators configure it." },
      { q: "How often should we revisit it?", a: "Alongside your routine access review, and whenever responsibilities change." },
    ],
    related: ["permission-based-access", "designing-roles-for-your-company", "access-reviews-routine", "who-sees-what-in-assessments"],
  },
  {
    slug: "who-sees-what-in-assessments",
    title: "Who sees what in assessments",
    h1: "Who sees what in assessments: a planning guide",
    seoTitle: "Who Sees What in Assessments | Planning Guide",
    description:
      "A planning guide to visibility in assessment programmes: who should see questions, assignments, individual results and reviews, with a table to adapt.",
    eyebrow: "Guidance",
    lead: "Assessments involve several kinds of sensitive information. This guide helps you decide, for your own company, who should see each one.",
    audience: "Assessment owners and HR leads",
    intent: "Plan visibility across question bank, assignments, results and reviews",
    source: "general-guidance",
    layout: "usecase",
    blocks: [
      {
        type: "text",
        heading: "Why visibility needs a plan",
        paragraphs: [
          "An assessment in Zorfly touches the question bank, the test builder, assignments, auto-scoring, proctoring, retakes, results and reviews. Each stage involves information that not everyone needs to see. A test taker should not see answer keys. A peer should not see another person's score. A reviewer needs enough to judge fairly, and no more.",
          "The table below is a template for your own decisions, not a statement of default settings. Your administrators configure roles and permissions, so use the table as a discussion aid when you set them.",
        ],
      },
      {
        type: "table",
        heading: "A visibility planning template",
        intro: "Fill the right-hand column for your company.",
        columns: ["Information", "Typically needed by", "Your decision"],
        rows: [
          ["Question bank content", "Question authors and test builders", "To be decided by you"],
          ["Test configuration", "Test builders and assessment owners", "To be decided by you"],
          ["Assignments", "Managers assigning work and the person assigned", "To be decided by you"],
          ["Individual results", "The person, their manager and designated reviewers", "To be decided by you"],
          ["Proctoring records", "Reviewers responsible for integrity decisions", "To be decided by you"],
          ["Aggregated reports", "HR, L&D and leadership", "To be decided by you"],
        ],
      },
      {
        type: "checklist",
        heading: "Points to settle before launch",
        items: [
          "Can test takers see their own results, and how soon?",
          "Who may review a flagged proctoring session?",
          "Who approves retakes, and who sees the earlier attempt?",
          "Can managers see results beyond their own team?",
          "Who decides what happens with learning recommendations that result from gaps?",
        ],
      },
      {
        type: "callout",
        heading: "Illustrative example",
        body: "Illustrative example: a company might let question authors edit the bank, let team leads assign tests and see only their own team's results, and keep proctoring reviews with a small integrity group. Your arrangement may differ.",
      },
      {
        type: "steps",
        heading: "Working through the template",
        steps: [
          { title: "Gather the owners", body: "Invite whoever owns the question bank, assignments, reviews and reporting to a single short discussion." },
          { title: "Decide per row", body: "For each row, name the roles that need access and the reason in one line." },
          { title: "Challenge the broad answers", body: "Wherever the answer is everyone, ask what would break if it were fewer people." },
          { title: "Translate into roles", body: "Turn the decisions into roles and permissions in your workspace, then test them with a pilot team." },
        ],
      },
      {
        type: "text",
        heading: "Fairness for test takers",
        paragraphs: [
          "Visibility also shapes how test takers experience the programme. People tend to accept an assessment more readily when they know who will see their result and why. Tell them in advance, in plain words, which roles can view outcomes and what those roles do with them.",
          "Where learning recommendations follow from a gap, make clear who receives them. The aim of highlighting capability gaps is to deliver targeted learning to the right employees, so recommendations should reach the person and the people supporting them, not a wider audience.",
        ],
      },
    ],
    faqs: [
      { q: "Is this table a list of Zorfly defaults?", a: "No. It is a planning template. Your administrators decide visibility using roles and permissions." },
      { q: "Who should see proctoring records?", a: "Only people responsible for integrity decisions, as a matter of good practice." },
    ],
    related: ["permission-based-access", "least-privilege-planning", "who-sees-what-in-recruitment", "designing-roles-for-your-company"],
  },
  {
    slug: "who-sees-what-in-recruitment",
    title: "Who sees what in recruitment",
    h1: "Who sees what in recruitment drives",
    seoTitle: "Who Sees What in Recruitment | Zorfly Access",
    description:
      "How access applies to recruitment in Zorfly: drives, the candidate portal, invite-only access, public application links and ranked results, with planning advice.",
    eyebrow: "Recruitment access",
    lead: "Recruitment involves people outside your company, so it is worth being deliberate about what candidates see and which of your staff can see candidate data.",
    audience: "Recruiters and hiring managers",
    intent: "Understand visibility in recruitment drives",
    source: "verified",
    layout: "usecase",
    blocks: [
      {
        type: "text",
        heading: "Two audiences, two views",
        paragraphs: [
          "Zorfly supports recruitment drives with a candidate portal, invite-only access and ranked results. The same proctored assessments used inside a company can be extended to recruitment through public application links. That means two audiences touch the process: candidates, who reach what they are invited or linked to, and your staff, who manage the drive.",
          "Candidates take part through the candidate portal. They are not members of your workforce, and access control keeps that distinction clear. Your recruiters and hiring managers, meanwhile, work with candidate records and ranked results inside your company workspace, governed by their roles and permissions.",
        ],
      },
      {
        type: "cards",
        heading: "Access choices in a drive",
        items: [
          { title: "Invite-only access", body: "Limit a drive to people you invite individually when you want tight control over who can take part." },
          { title: "Public application links", body: "Use links when you want a wider pool of applicants to reach the proctored assessment." },
          { title: "Ranked results", body: "Decide which hiring team members may see rankings as opposed to full candidate records." },
          { title: "Candidate portal", body: "Candidates use the portal to take part, separate from your internal workspace." },
        ],
      },
      {
        type: "steps",
        heading: "Planning staff access to a drive",
        steps: [
          { title: "Name the hiring team", body: "List who is involved in each drive: recruiter, hiring manager, interviewers." },
          { title: "Match access to stage", body: "Early screening may need rankings only, while later stages need fuller records." },
          { title: "Keep other staff out", body: "Colleagues outside the hiring team gain nothing from candidate data and should not see it." },
          { title: "Close access at the end", body: "When a drive finishes, review who still needs to see its records." },
        ],
      },
      {
        type: "callout",
        heading: "Candidate data is personal data",
        body: "Treat candidate information with care and follow your own organisation's policies. Your legal and HR teams should confirm what applies to you.",
      },
      {
        type: "table",
        heading: "Illustrative staff access by stage",
        intro: "Illustrative example. Your own hiring process decides the real arrangement.",
        columns: ["Stage", "Who is involved", "Access to consider"],
        rows: [
          ["Setting up a drive", "Recruiter", "Drive settings, invitations and links"],
          ["Screening", "Recruiter and screeners", "Ranked results, without wider personal detail"],
          ["Deciding", "Hiring manager", "Fuller candidate records for shortlisted people"],
          ["Closing", "Recruiter and HR", "Review of who still needs records"],
        ],
      },
      {
        type: "checklist",
        heading: "Fairness points for candidate data",
        intro: "General advice rather than a product feature.",
        items: [
          "Tell candidates in advance what the assessment is and who will see the outcome.",
          "Use the same assessment and the same reviewers for comparable candidates.",
          "Keep proctoring decisions with people responsible for them, and let candidates know proctoring applies.",
          "Agree with your legal and HR teams how long records are kept.",
        ],
      },
      {
        type: "text",
        heading: "Communicating with candidates",
        paragraphs: [
          "Candidates meet your organisation through the invitation or application link and the candidate portal, so those moments set their expectations. As advice, explain in plain language what the assessment involves, that proctoring applies, and how the outcome will be used. Clear communication reduces anxious questions and helps candidates feel the process is fair.",
        ],
      },
    ],
    faqs: [
      { q: "Do candidates get access to our workspace?", a: "Candidates participate through the candidate portal, and your internal access is governed separately by roles and permissions." },
      { q: "Can we restrict a drive to invited people?", a: "Yes. Recruitment supports invite-only access as well as public application links." },
    ],
    related: ["who-sees-what-in-assessments", "least-privilege-planning", "permission-based-access", "overview"],
    cta: { label: "Explore recruitment", href: "/recruitment" },
  },
  {
    slug: "access-for-platform-operators-vs-companies",
    title: "Platform operators vs companies",
    h1: "Access for platform operators compared with companies",
    seoTitle: "Platform Operator vs Company Access | Zorfly",
    description:
      "Understand the difference between company-level access inside a tenant workspace and platform operator access through the Zorfly Master Panel.",
    eyebrow: "Two levels",
    lead: "Two different kinds of administration exist around Zorfly: running a company's workspace, and operating the platform itself. They have different purposes.",
    audience: "IT reviewers and company administrators",
    intent: "Distinguish tenant administration from platform operation",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "table",
        heading: "The two levels side by side",
        columns: ["Aspect", "Company administrators", "Platform operators"],
        rows: [
          ["Scope", "Their own company workspace", "The platform and its tenants"],
          ["Typical work", "Roles, people, org charts, assessments, recruitment, reports", "Tenants, plans, billing, integrations, email, AI, audit logs"],
          ["Tool", "The company's Zorfly workspace", "The Master Panel"],
          ["Sees other companies' data?", "No", "Manages tenants as a platform function"],
        ],
      },
      {
        type: "text",
        heading: "Why the distinction exists",
        paragraphs: [
          "A multi-tenant product needs someone to run the service as a whole. In Zorfly, platform operators use the Master Panel to manage tenants (companies), plans, billing and integrations, and also email, AI and audit logs, including the Servexa support integration. That is service operation, not day-to-day assessment work.",
          "Company administrators have a different job. They decide who in their organisation does what, and they run assessments, learning and recruitment. Their authority stops at the edge of their own workspace.",
          "The practical takeaway is that company-level roles and permissions are for your own organisation, while the platform-level role exists to operate the service. Keeping these separate is part of what makes isolation meaningful.",
        ],
      },
      {
        type: "checklist",
        heading: "What to ask when you evaluate this",
        items: [
          "Which of the platform-level functions apply to my company's data?",
          "How are platform-level actions recorded? Audit logs are part of Master Panel management.",
          "What does my company control directly in its own workspace?",
          "Who is the point of contact for platform-level requests?",
        ],
      },
      {
        type: "callout",
        heading: "For further detail",
        body: "For specifics about how platform-level access is governed, contact us to discuss. This page describes the roles at the level of the verified product facts.",
      },
      {
        type: "cards",
        heading: "Common misunderstandings",
        items: [
          { title: "Operators are not extra administrators", body: "Platform operators run the service and its tenants. They do not take the place of your administrators in deciding who in your company does what." },
          { title: "Company admins cannot reach other tenants", body: "Authority stops at the boundary of your workspace, which is the point of isolation." },
          { title: "Audit logs belong to platform operation", body: "Audit logs are part of Master Panel management, so ask about them as a platform-level topic." },
        ],
      },
      {
        type: "steps",
        heading: "Routing a request to the right level",
        steps: [
          { title: "Is it about your people or content?", body: "Roles, org charts, assessments, results and recruitment are handled by your own administrators." },
          { title: "Is it about the service?", body: "Tenants, plans, billing, integrations, email and AI belong to platform operators." },
          { title: "Unsure which applies?", body: "Contact us to discuss, and describe what you are trying to achieve." },
        ],
      },
      {
        type: "text",
        heading: "Why keeping the levels apart helps everyone",
        paragraphs: [
          "When responsibilities are clear, problems are solved faster. A company administrator who knows that tenant management belongs to platform operators will not spend time hunting for a setting in the wrong place, and an operator who knows that roles are a company decision will not be drawn into questions about who should review a particular result.",
          "Clarity also helps governance. Your organisation can document its own access rules for the workspace, and separately record what it has asked about platform-level operation.",
        ],
      },
    ],
    faqs: [
      { q: "What is the Master Panel?", a: "It is where platform operators manage tenants, plans, billing, integrations, email, AI and audit logs." },
      { q: "Can company administrators use the Master Panel?", a: "The Master Panel is for platform operators. Company administrators work in their own workspace." },
    ],
    related: ["database-level-tenant-isolation", "company-workspaces", "multi-tenant-architecture-explained", "data-isolation-faqs"],
    cta: { label: "Ask us a question", href: "/company/contact" },
  },
  {
    slug: "access-reviews-routine",
    title: "Access reviews routine",
    h1: "Building a routine for reviewing access",
    seoTitle: "Access Reviews Routine | Practical Guidance",
    description:
      "General guidance on running regular access reviews for your assessment platform: what to check, how often to look, and how to record and act on findings.",
    eyebrow: "Guidance",
    lead: "Access that was right when you set it up drifts as people move on. A short, regular review is the simplest way to keep it right.",
    audience: "Administrators and IT or compliance owners",
    intent: "Set up a practical, repeatable access review",
    source: "general-guidance",
    layout: "workflow",
    blocks: [
      {
        type: "steps",
        heading: "A lightweight review routine",
        steps: [
          { title: "Pick a rhythm", body: "Choose a regular interval that your team will actually keep. A modest routine you follow beats an ambitious one you skip." },
          { title: "List who holds what", body: "Gather the people and the roles they hold, starting with administrators and anyone who can see answer keys or candidate data." },
          { title: "Compare with reality", body: "Check each person against their current job. Note anyone who has moved team, changed duties or left." },
          { title: "Make the changes", body: "Remove or adjust access promptly, and remove temporary access that was never taken back." },
          { title: "Record the outcome", body: "Keep a brief note of what was reviewed, what changed and who signed it off." },
        ],
      },
      {
        type: "text",
        heading: "What to look at first",
        paragraphs: [
          "Begin where the risk is highest. Administrators come first because their reach is the widest. Next, people who can read question content or edit the shared question bank, since leaks there undermine the value of every test. Then people who can view individual results or candidate records.",
          "Also compare roles against the org chart. Zorfly lets companies build org charts, and when the chart and the roles disagree, one of them is out of date. Fixing the discrepancy at review time is much easier than discovering it after a problem.",
        ],
      },
      {
        type: "checklist",
        heading: "Triggers for an extra review",
        items: [
          "A reorganisation or change of department structure.",
          "A member of the administration team leaving.",
          "A new recruitment drive involving additional staff.",
          "A change to how results are used or shared.",
          "A concern raised about who can see something.",
        ],
      },
      {
        type: "callout",
        heading: "Keep it proportionate",
        body: "This is general advice. A small company may review in an hour, while a large one may split the work across departments. Adjust the routine to suit your size and your own policies.",
      },
      {
        type: "table",
        heading: "A simple review record",
        intro: "Illustrative example of what to note. Adapt the columns to your own policy.",
        columns: ["Item", "What to write down"],
        rows: [
          ["Scope", "Which roles, teams or recruitment drives were reviewed"],
          ["Findings", "Anyone with access that no longer matched their job"],
          ["Actions", "What was removed or changed, and by whom"],
          ["Follow-up", "Anything left open and the date it will be revisited"],
        ],
      },
      {
        type: "text",
        heading: "Making the review stick",
        paragraphs: [
          "Reviews fail most often because nobody owns them. Put the review in someone's regular duties, give them a calendar reminder and agree who covers when they are away. A second person confirming the result adds a useful check without much extra effort.",
          "After a review, tell role owners what changed. People who lose access they no longer need should hear the reason, and people who still hold access should know it has been confirmed. Over time this builds a habit of asking whether access is still justified.",
        ],
      },
    ],
    faqs: [
      { q: "How often should we review?", a: "Choose an interval that fits your size and risk, and add extra reviews after significant changes." },
      { q: "Who should perform the review?", a: "Someone with enough authority to change access, ideally with a second person confirming." },
    ],
    related: ["least-privilege-planning", "designing-roles-for-your-company", "org-charts-and-access", "access-control-faqs"],
  },
  {
    slug: "access-control-faqs",
    title: "Access control FAQs",
    h1: "Access control questions, answered",
    seoTitle: "Access Control FAQs | Zorfly Roles and Permissions",
    description:
      "Answers to common questions about roles, permissions, administrators, results visibility and recruitment access in Zorfly, stated at the verified level.",
    eyebrow: "FAQs",
    lead: "Short answers to the access control questions people ask most often, with pointers to the pages that go deeper.",
    audience: "Anyone evaluating or administering Zorfly access",
    intent: "Get quick answers about roles and permissions",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "text",
        heading: "How to read these answers",
        paragraphs: [
          "Zorfly applies role- and permission-based access throughout the platform and provides complete database-level data isolation for every company. The answers below stay at that level. Where a question depends on how your workspace is configured, we say so rather than guess.",
        ],
      },
      {
        type: "cards",
        heading: "Pages to read next",
        items: [
          { title: "Roles", body: "The role-based access page explains how roles bundle access for types of people." },
          { title: "Permissions", body: "The permission-based access page covers finer control over specific actions." },
          { title: "Planning", body: "The guidance pages on role design and least privilege help you prepare." },
        ],
      },
      {
        type: "checklist",
        heading: "Before you invite users",
        items: [
          "Decide who will administer your workspace.",
          "Sketch the roles your jobs require.",
          "Settle who sees results and who sees candidate data.",
          "Schedule your first access review.",
        ],
      },
      {
        type: "table",
        heading: "Which page answers which question",
        columns: ["If you are asking about", "Read"],
        rows: [
          ["Giving groups of people consistent reach", "Role-based access"],
          ["Control over one specific action", "Permission-based access"],
          ["Separation between companies", "Company workspaces and database-level tenant isolation"],
          ["Who should see results or candidates", "The two who-sees-what guides"],
          ["Keeping access tidy over time", "Access reviews routine"],
        ],
      },
      {
        type: "callout",
        heading: "When the answer depends on your setup",
        body: "Some questions cannot be answered in general, because roles and permissions are configured by your administrators. In those cases the honest answer is that it depends on your workspace, and you can contact us to discuss the arrangement you need.",
      },
      {
        type: "text",
        heading: "A short orientation for new administrators",
        paragraphs: [
          "If you have just been given responsibility for a workspace, start small. Learn which roles exist in your company, find out who currently holds administrative reach, and read how results and candidate records are shared. Then decide what you would change first, and discuss it with whoever owns assessments before making the change.",
          "Resist the urge to tidy everything at once. Access changes are easiest to explain and to reverse when they are made in small, recorded steps, each with a clear reason.",
        ],
      },
      {
        type: "checklist",
        heading: "Questions to bring to your own administrators",
        intro: "General advice for turning these answers into local decisions.",
        items: [
          "Which roles exist in our workspace today, and who owns each one?",
          "Who may read question content for tests that are live?",
          "How soon can test takers see their own results, and who else can see them?",
          "Who may review proctoring sessions that have been flagged?",
          "Which staff can export data, and how is that reviewed?",
          "How do we remove access quickly when someone leaves?",
        ],
      },
      {
        type: "text",
        heading: "Common reasons people ask about access",
        paragraphs: [
          "Questions about access usually arrive at predictable moments. A new manager wants to see how their team performed on a recent assessment. An author notices that someone outside the content group can read draft questions. A recruiter asks whether a colleague from another department may look at a shortlist. Each is easier to resolve when roles are documented and owners are known.",
          "If you find the same question arriving repeatedly, treat it as a signal that a role or a piece of guidance needs improving, rather than answering each request one at a time.",
        ],
      },
    ],
    faqs: [
      { q: "What kind of access control does Zorfly use?", a: "Role- and permission-based access is applied throughout the platform." },
      { q: "Can employees see each other's results?", a: "That depends on the visibility your administrators set. Plan it using the who-sees-what guidance." },
      { q: "Can people outside my company see my data?", a: "Every company has complete database-level data isolation from other companies. Candidates reach only what they are invited or linked to." },
      { q: "Who can manage companies on the platform?", a: "Platform operators manage tenants through the Master Panel." },
    ],
    related: ["role-based-access", "permission-based-access", "who-sees-what-in-assessments", "data-isolation-faqs"],
    cta: { label: "Contact us", href: "/company/contact" },
  },
  {
    slug: "data-isolation-faqs",
    title: "Data isolation FAQs",
    h1: "Data isolation questions, answered",
    seoTitle: "Data Isolation FAQs for Zorfly Tenants",
    description:
      "Common questions about tenant data isolation in Zorfly: what is stated, what is not, how workspaces relate to isolation and where to ask for more detail.",
    eyebrow: "FAQs",
    lead: "Straight answers about how Zorfly keeps companies apart, limited to what is actually stated about the platform.",
    audience: "Security, IT and procurement reviewers",
    intent: "Get quick answers about tenant data isolation",
    source: "verified",
    layout: "reference",
    blocks: [
      {
        type: "text",
        heading: "What is and is not stated",
        paragraphs: [
          "Zorfly states that every company has complete database-level data isolation. It does not publish further technical claims on these pages, so if you are looking for certifications, encryption details or similar specifics, those are not covered here and you should contact us to discuss your requirements.",
          "Being open about the limits of a statement is useful in a review. It lets you record exactly what has been claimed and ask for anything else in writing.",
        ],
      },
      {
        type: "table",
        heading: "Quick reference",
        columns: ["Topic", "Stated by Zorfly", "Where to look"],
        rows: [
          ["Company separation", "Fully isolated workspaces", "Company workspaces"],
          ["Data separation", "Complete database-level isolation for every company", "Database-level tenant isolation"],
          ["Internal access", "Role- and permission-based access", "Role-based access"],
          ["Platform operation", "Master Panel manages tenants", "Platform operators vs companies"],
        ],
      },
      {
        type: "callout",
        heading: "Need something more specific?",
        body: "If your review needs documentation beyond what is published, contact us to discuss. We would rather you ask than assume.",
      },
      {
        type: "checklist",
        heading: "For your records",
        items: [
          "Note the exact isolation statement you relied on.",
          "Record any extra assurances you requested and received.",
          "Link isolation to your own internal access rules in your review.",
        ],
      },
      {
        type: "cards",
        heading: "Common points of confusion",
        items: [
          { title: "Isolation versus roles", body: "Isolation separates companies from each other. Roles and permissions separate people within one company." },
          { title: "Isolation versus exports", body: "Data exported from your workspace is a copy outside it, so handle it under your own policies." },
          { title: "Isolation versus operators", body: "Platform operators manage tenants as a service function, which is a different level from company administration." },
        ],
      },
      {
        type: "text",
        heading: "Asking good follow-up questions",
        paragraphs: [
          "If the published statement does not cover something your organisation requires, name the requirement precisely. A question such as whether a given assurance can be provided in writing is easier to answer than a general request for more security information.",
          "Keep the response with your review file. When your own policies change or an audit approaches, the record of what was asked, what was answered and when will save you from reconstructing it from memory.",
        ],
      },
      {
        type: "text",
        heading: "Using this page in procurement",
        paragraphs: [
          "Procurement teams often work from questionnaires. When a question asks about tenant separation, quote the published statement and attach any written clarification you have received. When a question asks for something not stated, answer honestly that it has been raised with us and note the date of the request.",
        ],
      },
      {
        type: "steps",
        heading: "Recording an isolation review",
        steps: [
          { title: "Capture the claim", body: "Record the isolation statement and where you read it." },
          { title: "Note your requirements", body: "Write down any requirement of your own that goes beyond the statement." },
          { title: "Log the correspondence", body: "Keep the question you sent, the reply received and the date of both." },
          { title: "Assign a reviewer", body: "Name the person who will revisit the record when your policies or your use of the platform change." },
        ],
      },
    ],
    faqs: [
      { q: "What does database-level isolation mean?", a: "Each company's data is kept apart from every other company's at the database level, not only in what is displayed." },
      { q: "Does this page describe encryption?", a: "No. We do not state encryption details here. Contact us to discuss your requirements." },
      { q: "Is isolation optional?", a: "No. Complete database-level data isolation applies to every company." },
      { q: "Does isolation limit access inside my company?", a: "No. Inside your company, roles and permissions decide who sees what." },
    ],
    related: ["database-level-tenant-isolation", "multi-tenant-architecture-explained", "company-workspaces", "access-control-faqs"],
    cta: { label: "Contact us", href: "/company/contact" },
  },
];
