/*
 * Homepage and site-wide copy. American English throughout.
 *
 * Every figure here is traced, with its scope and conditions, in the owner's
 * private claims reference (kept outside this public repository). Change a
 * number only alongside that reference.
 */

export const site = {
  name: "Chad Harmer",
  url: "https://chadharmer.com",
  email: "chadharmer@mac.com",
  linkedin: "https://www.linkedin.com/in/chad-harmer-231a0531",
  title: "Chad Harmer — Product Strategy, Business Transformation, Applied AI",
  description:
    "Fifteen years of enterprise product management, process management and business transformation, with firsthand experience conceiving, architecting and launching AI products in education, recruiting, computer vision and food intelligence.",
} as const;

export const nav = [
  { label: "Work", href: "/#work" },
  { label: "Approach", href: "/#approach" },
  { label: "Perspective", href: "/#perspective" },
  { label: "Contact", href: "/#contact" },
] as const;

export const hero = {
  name: "Chad Harmer",
  disciplines: ["Product Strategy", "Business Transformation", "Applied AI"],
  paragraphs: [
    "I bring 15 years of enterprise product management, process management and business transformation experience together with firsthand expertise in AI innovation and product development.",
    "My recent work spans education, career and recruiting intelligence, computer vision and personalized food intelligence. I take products from concept to production, leading product strategy, AI architecture, experimentation and delivery through AI-enabled development.",
  ],
} as const;

export const accomplishments = [
  { value: "110K+", label: "Educational standards across 17 states" },
  { value: "425K+", label: "Products in a structured intelligence catalog" },
  { value: "74s → 19s", label: "VeraTeach lesson evaluation latency in a measured model comparison" },
  { value: "$0", label: "AI inference cost per barcode scan" },
] as const;

export const selectedWork = {
  title: "Selected work",
  intro:
    "Five product experiences across four product families, each pairing a distinct customer need with a different application of AI.",
} as const;

export const links = {
  verateach: { label: "verateach.com", href: "https://verateach.com" },
  rygerResume: { label: "ryger.app/resume", href: "https://www.ryger.app/resume" },
  rygerRecruiter: { label: "ryger.app", href: "https://www.ryger.app" },
  readmystripIos: {
    label: "App Store",
    href: "https://apps.apple.com/us/app/readmystrip/id6785080076",
  },
  readmystripAndroid: {
    label: "Google Play",
    href: "https://play.google.com/store/apps/details?id=com.yellowlabs.readmystrip",
  },
  grocerySidekickIos: {
    label: "App Store",
    href: "https://apps.apple.com/us/app/grocery-sidekick/id6807912507",
  },
  grocerySidekickAndroid: {
    label: "Google Play",
    href: "https://play.google.com/store/apps/details?id=com.yellowlabs.grocerysidekick",
  },
} as const;

export type Link = { label: string; href: string };

/* ------------------------------------------------------------------ */
/*  Showcases                                                          */
/* ------------------------------------------------------------------ */

export const verateach = {
  kicker: "VeraTeach · Education · Web",
  title: "An intelligent instructional workspace for K–12 teachers",
  body: "VeraTeach supports the full instructional cycle, from planning a unit to grading student work. Its philosophy is built into the AI: new and abstract ideas are grounded in what students already know and have experienced, so they make the connections themselves, while each lesson keeps its depth, cognitive rigor and learning objective.",
  quote: "Personalization changes how students access the material, not what they are expected to learn.",
  capabilities: [
    { title: "Planning and organization", body: "Courses, classes, units and the school year in one structure the teacher controls" },
    { title: "Lesson creation", body: "Guided lessons or concise plans, generated, improved or imported from the teacher's own work" },
    { title: "Connected units", body: "Each lesson builds on what was actually taught, including the teacher's edits and notes" },
    { title: "Personalization", body: "Versions for English learners, below-grade readers and accommodations" },
    { title: "Standards alignment", body: "Suggested from the teacher's own state framework, with the reasoning shown" },
    { title: "Materials and assessments", body: "Quizzes, tests, worksheets, study guides and exit tickets, with answer keys checked before use" },
    { title: "Classroom delivery", body: "Publishing to Google Classroom and Google Forms, with the teacher in control" },
    { title: "Responses and grading", body: "AI-suggested scores for written answers; only the teacher's score is returned" },
  ],
  philosophy: {
    title: "From instructional philosophy to AI architecture",
    intro:
      "The core accomplishment is translating a nuanced educational philosophy into concrete system behavior: each principle is enforced by how the system works, not by wording in a prompt.",
    map: [
      {
        principle: "Start from what students know",
        system: "Structured generation",
        body: "Each lesson commits to an entry point in students' experience before it is written.",
      },
      {
        principle: "Personalize access, not expectations",
        system: "Differentiated design",
        body: "Audience-specific adaptation, with a check that the objective survives.",
      },
      {
        principle: "The teacher knows the class best",
        system: "Contextual intelligence",
        body: "The teacher's description of the class outranks every default.",
      },
      {
        principle: "Instruction is continuous",
        system: "Instructional continuity",
        body: "Each lesson draws on saved lessons and how the last class went.",
      },
    ],
    foundations: [
      {
        title: "Standards-grounded RAG",
        body: "Hybrid retrieval across 17 states' standards that abstains when no standard fits.",
      },
      {
        title: "Unified AI execution architecture",
        body: "Every workflow on one execution layer, with per-workflow model routing, observability and rollback.",
        stat: {
          value: "94%",
          label: "lower inference cost for lesson adaptation in a documented model comparison",
        },
      },
    ],
  },
  links: [links.verateach],
} as const;

export const rygerPlatform = {
  kicker: "Ryger · Recruiting and career intelligence · Web",
  title: "Two products on one career intelligence platform",
  body: "A shared layer extracts and structures each person's professional experience once, with its evidence and source context. Two distinct products apply that intelligence for different customers, and each new workflow builds on the same structured understanding rather than starting again from a document.",
  products: [
    {
      name: "Ryger Resume",
      tone: "resume" as const,
      body: "For job seekers: a career profile, job-fit analysis and tailored resumes",
    },
    {
      name: "Ryger Recruiter",
      tone: "recruiter" as const,
      body: "For recruiters: discovery, requirement-level assessment, ranking and an owned talent network",
    },
  ],
  layer: {
    title: "Shared career intelligence",
    items: [
      "Career experience extraction",
      "Structured professional intelligence",
      "Evidence and source context",
      "AI orchestration",
      "Reusable data and processing infrastructure",
    ],
  },
} as const;

export const rygerResume = {
  kicker: "Ryger Resume · For job seekers",
  title: "Personalized career intelligence",
  body: "Ryger Resume treats a person's career, not a single document, as the asset. It builds a reusable understanding of their experience from existing resumes and a Career Story in their own words, then applies it to each opportunity, so fit analysis and tailored resumes are grounded in what the person has actually done.",
  capabilities: [
    { title: "Structured career profile", body: "Accomplishments, responsibilities, skills and evidence, organized by role" },
    { title: "Job-fit analysis", body: "Qualifications and transferable experience assessed for each role, with clear guidance on what is missing or unclear" },
    { title: "Grounded resumes", body: "Composed from the person's own experience, and grounded in the person's documented experience" },
    { title: "Context that carries forward", body: "Answers given to improve fit for one job are saved to the Career Story for future opportunities" },
  ],
  links: [links.rygerResume],
} as const;

export const rygerRecruiter = {
  kicker: "Ryger Recruiter · For recruiters",
  title: "Candidate intelligence beyond keyword matching",
  body: "A multi-layered matching architecture combines semantic search, deterministic processing and contextual AI reasoning. It evaluates professional experience, transferable skills and role-specific qualifications, and supports every conclusion with evidence from the candidate's career.",
  capabilities: [
    { title: "Discovery and ranking", body: "Candidates found across the recruiter's own pool and the wider network, ranked on their assessment" },
    { title: "Requirement-level assessment", body: "Each requirement marked Met, Review or Missed, with reasoning a recruiter can verify" },
    { title: "Explainable conclusions", body: "Strengths, gaps and evidence together; judgment stays with the recruiter" },
    { title: "Accumulating talent intelligence", body: "Landing pages, owned candidate pools and shareable slates turn each search into a lasting asset" },
  ],
  links: [links.rygerRecruiter],
} as const;

export const readmystrip = {
  kicker: "ReadMyStrip · Consumer computer vision · iOS and Android",
  title: "Manufacturer-independent test strip reading with computer vision",
  body: "Every test strip brand prints its own color chart. Rather than relying on a library of known products, ReadMyStrip reads the chart the customer already owns: photograph it once, then scan strips for readings, status and treatment guidance for pool, spa and aquarium water.",
  features: [
    { title: "Multimodal AI", body: "A vision model compares each pad on the strip with the matching row of the customer's own chart." },
    { title: "Deterministic processing", body: "Code validates every reading against what the chart prints, sets status from the chart's ranges and calculates treatment." },
    { title: "Real-world capture design", body: "Flat cards and curved bottles, varied light and phone cameras, supported by guided capture and specific, actionable feedback when a photo can't be read." },
  ],
  studio: {
    title: "Model Studio",
    body: "A purpose-built computer vision research environment for the product: blind labeling of real-world scans, versioned datasets, structured evaluation, and experiments comparing models and ways of representing a test pad. It turns accuracy work into a repeatable discipline.",
  },
  links: [links.readmystripIos, links.readmystripAndroid],
} as const;

export const grocerySidekick = {
  kicker: "Grocery Sidekick · Food intelligence · iOS and Android",
  title: "Personalized food intelligence at scale",
  body: "Grocery Sidekick checks each product against a shopper's allergens, diets and ingredient preferences, shows the label evidence behind every finding and recommends comparable alternatives that meet all of their criteria. AI creates the intelligence upstream, so barcode scans need no recurring inference.",
  stats: [
    { value: "425K+", label: "Products in the structured intelligence catalog" },
    { value: "$114", label: "AI classification cost for 303,870 product groups" },
    { value: "$0", label: "AI inference cost per barcode scan" },
  ],
  pipeline: [
    {
      step: "1 · Upstream",
      title: "Create intelligence with AI",
      body: "Large-model batch classification places every product group in a 378-shelf taxonomy that powers comparable alternatives.",
    },
    {
      step: "2 · Foundation",
      title: "Structure and validate",
      body: "Results are versioned, and a second AI pass screens the full catalog for contradictions before release.",
    },
    {
      step: "3 · In the app",
      title: "Deliver without inference",
      body: "The catalog ships on the device with answers precomputed, so barcode scans are immediate and work without a connection.",
    },
  ],
  links: [links.grocerySidekickIos, links.grocerySidekickAndroid],
} as const;

/* ------------------------------------------------------------------ */
/*  Approach, perspective, contact                                     */
/* ------------------------------------------------------------------ */

export const approach = {
  title: "AI-enabled innovation and execution",
  intro:
    "I use AI across the whole product lifecycle, not only inside products. The experience applies directly to organizations pursuing AI adoption, enablement and transformation: what AI can accelerate, where human direction matters, and how to make the results dependable.",
  stages: [
    { stage: "Envision", title: "Identify opportunities", body: "AI-assisted market and domain research to find underserved needs and shape strategy." },
    { stage: "Explore", title: "Compare approaches", body: "Investigate hard problems and evaluate alternative architectures before committing." },
    { stage: "Prototype", title: "Iterate quickly", body: "Working prototypes, refined against real usage and close reading of customer behavior." },
    { stage: "Build", title: "Direct AI agents", body: "Specialized agents for research, architecture, implementation, testing, code review and production verification, under my direction." },
    { stage: "Scale", title: "Reusable foundations", body: "Shared intelligence layers, unified AI execution and repeatable workflows." },
    { stage: "Optimize", title: "Evaluate and improve", body: "Repeatable evaluation and controlled model migration for quality, speed and cost." },
  ],
  principles: [
    { title: "Human direction", body: "I own product, architecture, model and cost decisions." },
    { title: "Independent evaluation", body: "Results are verified, not assumed." },
  ],
} as const;

export const perspective = {
  title: "My perspective on applied AI",
  items: [
    {
      title: "Principles hold best when they are built into structure.",
      body: "VeraTeach asks the model to commit to a student-grounded entry point before writing, which proved more dependable than instructions alone.",
    },
    {
      title: "Apply AI where it creates durable value.",
      body: "Grocery Sidekick uses large models once, upstream, and serves the result at no inference cost per barcode scan. Architecture shapes long-term economics.",
    },
    {
      title: "Representation can matter as much as the model.",
      body: "In ReadMyStrip research, how a test pad was presented changed results for two leading models alike, and capture design set the practical ceiling.",
    },
  ],
} as const;

export const contact = {
  title: "Let's talk",
  body: "I'm interested in senior roles in AI product management, AI strategy and enablement, product innovation, process management and business transformation. I'd welcome a conversation.",
} as const;
