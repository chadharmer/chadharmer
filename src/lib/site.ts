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
    "Fifteen years of enterprise product management, process management and business transformation, and AI products taken from concept to production in education, recruiting, computer vision and food intelligence.",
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
    "I spent 15 years in enterprise product management, process management and business transformation: finding the problems worth solving, questioning how work had always been done, and redesigning the processes and platforms people depended on.",
    "I now bring that discipline to AI. I have taken AI products from concept to production in education, recruiting, computer vision and food intelligence, deciding what to build and why, designing the architecture, testing assumptions against evidence and owning each release.",
  ],
} as const;

export const accomplishments = [
  { value: "110K+", label: "Educational standards across 17 states" },
  { value: "425K+", label: "Products in a structured intelligence catalog" },
  { value: "74s → 19s", label: "VeraTeach lesson evaluation latency in a measured model comparison" },
  { value: "$0", label: "AI inference cost per catalog barcode scan" },
] as const;

export const selectedWork = {
  title: "Selected work",
  intro:
    "Five products I conceived, designed and brought to production, each applying AI to a different customer need, with the decisions that shaped them.",
} as const;

/* The /work page states ownership only; "Beyond the Prototype" carries the rest. */
export const workIntro = "Five products I conceived, designed and brought to production." as const;

/* Shown in full on both the homepage and /work. Owner copy: keeps serial
   commas. "Pay for" is owner-confirmed for ReadMyStrip and Grocery Sidekick;
   publish no revenue or subscriber counts alongside it. */
export const beyondPrototype = {
  title: "Beyond the Prototype",
  paragraphs: [
    "Building an impressive AI demonstration has become increasingly accessible. Delivering a reliable product that real customers trust, use, and pay for is a different challenge.",
    "My portfolio spans multiple industries, each presenting distinct customer, business, and technical challenges. These products reflect my ability to develop expertise in unfamiliar domains, solve complex problems, and identify where AI delivers meaningful customer value.",
    "My work extends beyond launch. I build evaluation and monitoring frameworks to understand both AI performance and the actual customer journey: what works, what doesn't, where customers encounter friction, and where they abandon the process. These insights drive ongoing product improvements, technical decisions, and roadmap priorities.",
    "I welcome the opportunity to provide test account access to my live products and discuss the decisions, challenges, and lessons behind them.",
  ],
  homeLink: { label: "Explore the products, challenges, and lessons learned", href: "/work" },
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

/* A product decision: the problem, the decision and its reasoning, and the
   outcome or trade-off. Shown in the homepage chapter and the case study. */
export type DecisionStory = { title: string; steps: readonly { label: string; body: string }[] };

/* Customer discovery and product evolution: what customers revealed and how
   the product changed. Two to four steps whose labels each product chooses,
   then the result. Shown on the homepage and in the case study. */
export type EvolutionStory = { steps: readonly { label: string; body: string }[]; result: string };
export const evolutionTitle = "Customer Discovery and Product Evolution";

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
  decision: {
    title: "Redefining quality: a standard can pass every technical check and still be wrong",
    steps: [
      {
        label: "The problem",
        body: "Standards imports passed their technical checks, from expected counts to package validation, yet some did not say what the state actually published. In Ohio math, more than half of the stored standards differed from the official documents.",
      },
      {
        label: "The insight",
        body: "For a teacher, quality means fidelity to the state's own words, not a clean build. A check built on the importer's assumptions can only confirm them, so quality was redefined as agreement with the authoritative source, checked independently.",
      },
      {
        label: "The result",
        body: "Ohio math was corrected and the gaps in New Jersey and Pennsylvania repaired. Corrected frameworks are verified directly against the states' official documents, and \u201cmatching counts are not validation\u201d became a standing rule for the corpus.",
      },
    ],
  } satisfies DecisionStory,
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
      body: "For recruiters: candidate search, requirement-by-requirement assessment and ranked shortlists",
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
  /* Owner's firsthand account of why the product exists: the problem first,
     then how the product answers it. Replaces the descriptive intro. */
  problem: [
    "Ryger Resume originated from a challenge I experienced during my own job search. My professional experience spans multiple disciplines, and a handful of resume bullets could not adequately represent the breadth of that experience. Most resume tools focused on rewriting bullets, adding keywords, and incorporating metrics that might not accurately reflect a candidate's actual accomplishments.",
    "I wanted a better way to bring relevant career experience into each application while staying true to what the individual had actually done.",
    "Through further research and discovery, I identified a broader problem. As AI makes it increasingly easy to generate polished resumes, employers face growing difficulty distinguishing genuine qualifications from well-crafted claims. Meanwhile, qualified candidates struggle to communicate the relevance of their experience, particularly when their career paths are unconventional or their skills are transferable across industries.",
    "Ryger Resume addresses both challenges by building a deeper understanding of an individual's career, identifying relevant experience for each opportunity, and grounding every tailored resume in what the candidate has actually accomplished.",
  ],
  capabilities: [
    { title: "Structured career profile", body: "Accomplishments, responsibilities, skills and evidence, organized by role" },
    { title: "Job-fit analysis", body: "Qualifications and transferable experience assessed for each role, with clear guidance on what is missing or unclear" },
    { title: "Grounded resumes", body: "Grounded in the person's documented professional experience" },
    { title: "Context that carries forward", body: "Answers given to improve fit for one job are saved to the Career Story for future opportunities" },
  ],
  evolution: {
    steps: [
      {
        label: "Evaluate",
        body: "The initial resume generation system was developed and evaluated using a sample of existing resumes. Early customer usage, however, revealed that predefined templates could omit valuable career information. One of the first customers had a Projects section that was dropped because the template did not accommodate it.",
      },
      {
        label: "Discover",
        body: "While adding support for Projects, I continued investigating and identified a broader design limitation. Awards and other specialized sections could also be omitted, while standardized section headings could change how customers intended to represent their professional experience.",
      },
      {
        label: "Adapt",
        body: "Rather than continually adding exceptions, I redesigned the system to dynamically identify additional sections, preserve customer-defined headings, and retain relevant career information.",
      },
    ],
    result: "The result was a more flexible product that adapts to the customer rather than forcing the customer to adapt to the product.",
  } satisfies EvolutionStory,
  links: [links.rygerResume],
} as const;

export const rygerRecruiter = {
  kicker: "Ryger Recruiter · For recruiters",
  title: "Candidate intelligence beyond keyword matching",
  body: "Matching combines semantic search, structured rules and contextual AI reasoning. It assesses professional experience against each of a role's requirements, is designed to recognize experience that transfers from other fields, and shows the evidence from the candidate's career behind its conclusions.",
  capabilities: [
    { title: "Discovery and ranking", body: "Candidates found in the recruiter's own pool by meaning, not just keywords, and ranked on their assessment" },
    { title: "Requirement-level assessment", body: "Each requirement marked Met, Review or Missed, with the reasoning and supporting evidence shown" },
    { title: "Explainable conclusions", body: "Strengths, gaps and evidence together; judgment stays with the recruiter" },
    { title: "Reusable candidate pools", body: "Candidates from uploads and the recruiter's own landing page stay in the recruiter's pool for future roles" },
  ],
  decision: {
    title: "Choosing customer value over a better-looking metric",
    steps: [
      {
        label: "The experiment",
        body: "An alternative assessment design looked like a clear win. On a test set of 73 requirement assessments, run-to-run variability fell from 21.9% to 8.2%, and estimated inference cost fell from $0.0129 to about $0.005 per candidate.",
      },
      {
        label: "The catch",
        body: "It kept only 21 of 28 protected transferable-experience judgments, the cases where experience from another field meets the requirement. The existing approach kept all 28.",
      },
      {
        label: "The decision",
        body: "I kept the existing approach. Recognizing transferable experience is why Ryger exists, and a cheaper, steadier score that misses those candidates would be a worse product.",
      },
    ],
  } satisfies DecisionStory,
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
  decision: {
    title: "Building the research tool the problem needed",
    steps: [
      {
        label: "The problem",
        body: "Reading a strip from a phone photo has no answer key. Early errors were fixed one prompt adjustment at a time, which made it impossible to tell whether a change improved the product or only moved the error somewhere else.",
      },
      {
        label: "The decision",
        body: "Build the missing instrument. Model Studio turned each question about reading quality into a controlled experiment instead of a judgment call.",
      },
      {
        label: "The result",
        body: "It showed that how a pad is presented and photographed matters as much as which model reads it, which pointed the work toward capture design. It also kept a tempting prompt fix from shipping when it helped one strip and made others less consistent.",
      },
    ],
  } satisfies DecisionStory,
  links: [links.readmystripIos, links.readmystripAndroid],
} as const;

export const grocerySidekick = {
  kicker: "Grocery Sidekick · Food intelligence · iOS and Android",
  title: "Personalized food intelligence at scale",
  body: "Grocery Sidekick checks each product against a shopper's allergens, diets and ingredient preferences, shows the label evidence behind every finding and recommends comparable alternatives that meet all of their criteria. AI creates the intelligence upstream, so scanning a catalog barcode needs no recurring inference.",
  stats: [
    { value: "425K+", label: "Products in the structured intelligence catalog" },
    { value: "$114", label: "AI classification cost for 303,870 product groups" },
    { value: "$0", label: "AI inference cost per catalog barcode scan" },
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
      body: "The catalog ships on the device with answers precomputed, so catalog barcode scans are immediate and work without a connection.",
    },
  ],
  decision: {
    title: "Rethinking the economics: build the intelligence once instead of inferring it on every scan",
    steps: [
      {
        label: "The problem",
        body: "The obvious design called a model each time a shopper scanned a product. Cost would grow with every scan, answers would depend on a connection in the store, and the same product could be judged differently from one scan to the next.",
      },
      {
        label: "The decision",
        body: "Treat inference as a design choice, not a default. Large models do the difficult judgment once, across the whole catalog, and the app serves the same validated answer every time.",
      },
      {
        label: "The result",
        body: "Answers are instant, work offline and carry no inference cost per catalog barcode scan, across 425K+ products classified for $114. The product's economics no longer depend on how often shoppers scan.",
      },
    ],
  } satisfies DecisionStory,
  links: [links.grocerySidekickIos, links.grocerySidekickAndroid],
} as const;

/* ------------------------------------------------------------------ */
/*  Approach, perspective, contact                                     */
/* ------------------------------------------------------------------ */

export const approach = {
  title: "How I lead AI-enabled product development",
  intro:
    "AI agents carry out much of the implementation across my products, which lets me move from idea to production quickly. I set the direction and the standard, and these practices keep both in my hands.",
  practices: [
    {
      title: "Human ownership and accountability",
      body: "Product direction, architecture decisions and production releases stay with me.",
      example: "Agents may merge low-risk work such as tests and documentation. Production releases, security changes, data migrations and new costs wait for my approval.",
    },
    {
      title: "Independent evaluation and challenge",
      body: "A separate agent or evaluation challenges the assumptions behind a change, not only its code.",
      example: "Independent reviews have caught defects before release and changed recommendations made by the agent that did the work.",
    },
    {
      title: "Evidence before adoption",
      body: "A change is adopted because it wins on a fixed test set, not because its explanation is persuasive.",
      example: "Model upgrades ship workflow by workflow, where they win. VeraTeach's lesson evaluation became nearly four times faster, while one workflow kept its previous model when the new one fell short.",
    },
    {
      title: "Controlled autonomy",
      body: "Agents work with real autonomy inside clear boundaries: permissions, budgets, deployment guards and approval points.",
      example: "Paid experiments run against a set dollar cap, so ideas are cheap to test. A ReadMyStrip orientation idea was settled in four calls for three cents.",
    },
    {
      title: "Reversible change",
      body: "New capabilities can ship early because each can be switched off or rolled back.",
      example: "Ryger's resume grounding check ran in shadow mode, logging what it would remove, before enforcement was switched on. Each VeraTeach AI workflow can return to its previous model on its own.",
    },
    {
      title: "Continuous improvement",
      body: "A recurring problem becomes a lasting improvement to the product or the process.",
      example: "When ReadMyStrip customers photographed the strip instead of its chart, the app learned to recognize the mistake and show what to photograph instead.",
    },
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
      title: "Where a model runs matters as much as which model it is.",
      body: "Grocery Sidekick uses large models once, upstream, and serves the result at no inference cost per catalog barcode scan. Architecture shapes long-term economics.",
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
