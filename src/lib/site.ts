/*
 * Homepage and site-wide copy. American English throughout.
 *
 * Every figure here is traced, with its scope and conditions, in the owner's
 * private claims reference (kept outside this public repository). Change a
 * number only alongside that reference.
 */

export const site = {
  name: "Chad Harmer",
  /* The host that answers: chadharmer.com redirects (308) to www, and social
     crawlers read og:url and og:image from here. */
  url: "https://www.chadharmer.com",
  email: "chadharmer@mac.com",
  linkedin: "https://www.linkedin.com/in/chad-harmer-231a0531",
  title: "Chad Harmer | Product Strategy, Business Transformation, Applied AI",
  description:
    "Fifteen years of enterprise product management, process management and business transformation, and AI products taken from concept to production in education, recruiting, computer vision and food intelligence.",
  /* Link previews (Open Graph and X/Twitter). Owner copy: keeps serial commas. */
  social: {
    title: "Chad Harmer | Product Strategy, Business Transformation, and Applied AI",
    description:
      "Beyond the Prototype. Five AI products in production, with case studies exploring customer problems, product decisions, AI evaluation, commercial viability, and lessons learned.",
    /* Same text as src/app/opengraph-image.alt.txt and twitter-image.alt.txt. */
    imageAlt: "Chad Harmer — Product Strategy | Business Transformation | Applied AI — Beyond the Prototype — chadharmer.com",
  },
} as const;

export const nav = [
  { label: "Work", href: "/#work" },
  { label: "Approach", href: "/#approach" },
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
export type DecisionStory = {
  title: string;
  steps: readonly { label: string; body: string }[];
  /* Optional: a label other than "Product decision", a lead-in that explains
     why the decision mattered, and a note on how results were measured. */
  label?: string;
  lead?: { title: string; body: readonly string[] };
  note?: string;
  /* The figures behind the decision, shown where they can be scanned. "key"
     marks the figure that decided it. */
  stats?: readonly { value: string; label: string; key?: boolean }[];
};

/* Customer discovery and product evolution: what customers revealed and how
   the product changed. Two to four steps whose labels each product chooses,
   then the result. Shown on the homepage and in the case study. */
export type StoryStep = {
  label: string;
  body: string | readonly string[];
  points?: readonly { title: string; body: string }[];
};
export type EvolutionStory = {
  steps: readonly StoryStep[];
  result?: string;
  /* Outcome figures the story explains. */
  stats?: readonly { value: string; label: string }[];
  /* Labeled columns (problem and approach) instead of numbered steps. */
  plain?: boolean;
  /* A diagram shown between the steps and the result. */
  diagram?: "vt-orchestration";
};
/* One of several stories in a chapter: the card shows the title and what
   was accomplished; opening it shows the story. */
export type Story = EvolutionStory & {
  title: string;
  summary: string;
  /* One figure shown on the closed card, so the result is visible without opening it. */
  highlight?: { value: string; label: string };
};
export const evolutionTitle = "Customer Discovery and Product Evolution";

/* ------------------------------------------------------------------ */
/*  Showcases                                                          */
/* ------------------------------------------------------------------ */

export const verateach = {
  kicker: "VeraTeach · Education · Web",
  title: "An intelligent instructional workspace for K–12 teachers",
  problem: [
    "As I explored the application of AI in education, I identified an important distinction between generating educational content and developing a cohesive instructional experience.",
    "AI could generate individual lessons, activities, and assessments, but creating an instructional unit required more than producing a collection of individually sound lessons. Each lesson needed to build upon previous instruction, introduce concepts in a logical sequence, and prepare students for subsequent learning.",
    "Teachers needed a solution that supported instructional planning and delivery while preserving their ability to exercise professional judgment and adapt instruction to their students' needs.",
    "VeraTeach evolved around this broader challenge.",
  ],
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
      },
    ],
  },
  /* How the unit plan gives every generated component shared context. */
  orchestration: {
    plan: { title: "Coordinating prompt", body: "Instructional outline, learning objectives, and progression" },
    framework: "Shared instructional framework",
    parts: ["Lesson 1", "Lesson 2", "Lesson 3", "Lesson 4"],
    partsLabel: "Specialized prompts generate each component within the framework",
  },
  stories: [
    {
      title: "Building a sequence, not a stack of lessons",
      summary: "Redesigned instructional generation around prompt orchestration, coordinating individual lessons within a cohesive instructional framework.",
      steps: [
        {
          label: "Evaluate",
          body: "During development, I encountered difficulties generating cohesive instructional units. Individual lessons could be well constructed, but generating them independently did not necessarily produce a logical or consistent instructional progression.",
        },
        {
          label: "Discover",
          body: "The challenge was not simply the quality of individual AI-generated outputs. It was how the generation process established and maintained context, instructional dependencies, and learning objectives across multiple components.",
        },
        {
          label: "Adapt",
          body: [
            "I redesigned the generation process around prompt orchestration, separating instructional planning from individual content generation.",
            "A coordinating prompt establishes the overarching instructional outline, learning objectives, and progression. Specialized prompts then generate individual components within that shared instructional framework.",
            "This allows each component to be developed with an understanding of its role within the broader instructional experience.",
          ],
        },
      ],
      diagram: "vt-orchestration",
      result: "The quality of a complex AI-generated product depends not only on the quality of its individual outputs, but also on how those outputs are coordinated.",
    },
    {
      title: "Improving instructional quality while reducing cost and latency",
      summary: "Redefined instructional quality beyond technical correctness and rebuilt generation around it, while reducing generation time and inference cost.",
      highlight: { value: "74s → 19s", label: "Lesson evaluation time" },
      steps: [
        {
          label: "Evaluate",
          body: "Quality began with fidelity. Standards imports passed their technical checks, yet some did not say what the state actually published: in Ohio math, more than half of the stored standards differed from the official documents. I redefined quality as agreement with the authoritative source and corrected the affected frameworks.",
        },
        {
          label: "Discover",
          body: "Correctness and standards alignment were necessary but not sufficient. A lesson also had to be understandable, relatable, and useful to the teacher delivering it and the students receiving it, and those qualities had to be evaluated, not assumed.",
        },
        {
          label: "Adapt",
          body: "I changed the generation approach to match. Each lesson commits to an opening grounded in what students already do, have seen, or understand as a human situation before it is written. Teachers can choose a concise Instructional Plan instead of a full guided lesson. And I select the model for each AI workflow through comparative evaluations of instructional quality, cost, and latency: maintaining quality while materially reducing cost or latency is a meaningful improvement.",
        },
      ],
      result: "Quality is what teachers and students experience, not only what passes a check. Evaluating it that way made it possible to improve the instructional experience and the product's economics together.",
      stats: [
        { value: "650", label: "Teacher-facing words in an Instructional Plan, about half a guided lesson's 1,400" },
        { value: "74s → 19s", label: "Lesson evaluation time, at about 2.1× lower cost with matching rubric scores" },
        { value: "94%", label: "Lower inference cost for lesson adaptation in a documented model comparison" },
      ],
    },
    {
      title: "Designing AI to support professional judgment",
      summary: "Designed AI-assisted grading in which AI suggests scores and only the teacher's grade reaches Google Classroom.",
      steps: [
        {
          label: "The problem",
          body: "Evaluating written responses is one of the most time-consuming parts of teaching, and a grade is a professional judgment. AI can help with the workload, but a teacher should not have to hand that judgment to a model, and generated assessments must be right before a student sees them.",
        },
        {
          label: "The design",
          body: [
            "AI suggests scores for written answers, and those suggestions are stored separately from the teacher's own scores. Only the teacher's score is returned to Google Classroom. Teachers publish quizzes through Google Classroom and Google Forms, and student submissions come back into VeraTeach for grading.",
            "Student privacy was a design constraint. VeraTeach does not store student email addresses, names, or written answers. Email addresses are hashed in memory only to match a response to the right student, and answers are read from Google at grading time. AI grading suggestions see the question and the response, never the student's name or email.",
          ],
        },
        {
          label: "Before students see it",
          body: "Assessments carry answer keys and rationales. Answer-key certification checks that each item can be answered from the material and that its key is correct. An item that can't be certified is repaired or removed, never shipped with a warning.",
        },
      ],
      result: "AI is designed to take on routine work, while the grade a student receives is always the teacher's.",
    },
  ] satisfies readonly Story[],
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
  problem: [
    "Ryger Recruiter originated from another challenge I experienced during my job search. I was receiving frequent recruiter outreach for positions that had little relevance to my experience. This prompted me to investigate recruitment workflows, sourcing strategies, candidate matching, and the economics behind them.",
    "Through research and discovery, I identified several interconnected problems and opportunities.",
  ],
  goal: "The goal is not to replace recruiter judgment, but to provide better information, reduce repetitive work, and allow recruiters to spend more time applying their expertise where it matters.",
  /* The three problems and how the product answers each. Each card states
     what was built; the panel gives the problem and the approach. */
  problems: [
    {
      title: "Repeated sourcing and underutilized candidate networks",
      summary: "Built a platform that allows recruiters to grow and retain their talent networks, immediately surfacing relevant candidates for new opportunities rather than starting each search from scratch.",
      plain: true,
      steps: [
        {
          label: "The problem",
          body: [
            "I observed recurring challenges: repeated sourcing efforts, high-volume outreach with low response rates, and an increasing emphasis on agentic sourcing and identifying passive candidates. At the same time, a common frustration among recruiters was receiving hundreds of applications and having to identify qualified candidates within that volume.",
            "These challenges raised two questions. How can recruiters more effectively identify qualified candidates? And how can they retain and reuse the candidate intelligence they invest so much time developing?",
          ],
        },
        {
          label: "My approach",
          body: [
            "Ryger Recruiter evolved into a talent intelligence platform built around each recruiter's own talent network. Recruiters can build their talent networks through multiple points of entry, including bulk resume uploads and their own careers site, where they can publish opportunities and receive applications directly into the platform.",
            "Candidates can be evaluated for the positions they applied for while remaining discoverable for future opportunities. Rather than starting from scratch with each new assignment, recruiters see relevant candidates from their existing talent network as soon as a new role arrives, so evaluation and targeted outreach can begin right away.",
          ],
        },
      ],
    },
    {
      title: "Recognizing genuinely qualified candidates",
      summary: "Designed a matching approach that balances recognition of transferable experience, assessment quality, consistency, and commercial viability at scale.",
      plain: true,
      steps: [
        {
          label: "The problem",
          body: "Traditional keyword matching can miss transferable skills, while semantic similarity alone cannot determine whether someone genuinely meets a job requirement. AI enables deeper contextual assessment, but accuracy, consistency, explainability, and cost become critical considerations at scale.",
        },
        {
          label: "My approach",
          body: [
            "I wanted to develop a matching approach that could recognize relevant and transferable experience, assess candidates against individual job requirements, and support its conclusions with evidence while remaining commercially viable at scale.",
            "This required developing expertise in vector search, embeddings, semantic matching, and contextual AI reasoning, as well as evaluating the strengths, limitations, and economics of different approaches.",
          ],
        },
      ],
    },
    {
      title: "Black-box scoring and fragmented recruiter workflows",
      summary: "Designed an evidence-backed, requirement-level assessment workspace that helps recruiters focus their professional judgment where it matters most.",
      plain: true,
      steps: [
        {
          label: "The problem",
          body: [
            "Another recurring issue I encountered during discovery was recruitment tooling that provided candidate matching scores without sufficient explanation of how those scores were determined. These tools often appeared to make decisions rather than support the recruiter's professional judgment and experience.",
            "Recruiters also needed to navigate between multiple screens or browser tabs to review resumes, job requirements, and supporting information.",
          ],
        },
        {
          label: "My approach",
          body: "I designed Ryger Recruiter around two principles:",
          points: [
            {
              title: "Requirement-level assessment",
              body: "Top candidates are evaluated against individual job requirements, with clear Met, Missed, or Review indicators. This allows recruiters to quickly understand a candidate's qualifications and focus their attention on areas where their judgment and experience matter most.",
            },
            {
              title: "Evidence-backed reasoning within a focused workspace",
              body: "Where available, assessment conclusions are presented alongside supporting evidence from the candidate's experience. Recruiters can review the requirements, assessments, reasoning, and supporting information within a focused workspace without repeatedly switching between screens or tabs.",
            },
          ],
        },
      ],
    },
  ] satisfies readonly Story[],
  decision: {
    label: "Product decision · Pre-release evaluation",
    lead: {
      title: "Building for Commercial Viability",
      body: [
        "The initial matching and assessment approach delivered meaningful results during testing. However, when I modeled the cost of evaluating candidates at the volumes recruiters could realistically encounter, I identified a fundamental problem: a solution that worked well in testing was not economically viable at scale.",
        "Rather than accepting those costs or compromising assessment quality, I stepped back and explored alternative approaches, including vector search, semantic matching, and progressive assessment. The objective was to reserve more expensive AI reasoning for candidates where deeper evaluation would deliver meaningful value.",
        "This shifted the challenge from simply building an effective matching system to designing one that could deliver customer value while supporting a sustainable business model.",
      ],
    },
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
    stats: [
    { value: "21.9% → 8.2%", label: "Run-to-run assessment variability with the alternative design" },
    { value: "$0.0129 → ~$0.005", label: "Estimated inference cost per candidate with the alternative design" },
    { value: "28/28 → 21/28", label: "Transferable-experience judgments kept. The loss that led me to reject it", key: true },
  ],
  note: "Measured before release on a fixed test set of 73 requirement assessments, against the existing system's own judgments. These results are not live customer outcomes.",
  } satisfies DecisionStory,
  links: [links.rygerRecruiter],
} as const;

const rmsStudioDecision = {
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
} satisfies DecisionStory;

export const readmystrip = {
  kicker: "ReadMyStrip · Consumer computer vision · iOS and Android",
  title: "Manufacturer-independent test strip reading with computer vision",
  problem: [
    "ReadMyStrip originated from a simple frustration: I hated reading pool test strips.",
    "Comparing multiple shades of similar colors, remembering individual readings while interpreting the remaining test pads, and trying to complete the process before the colors began to change made a routine maintenance task unnecessarily frustrating.",
    "I wanted to create a product that could interpret test strips, provide clear results, and help customers understand their water chemistry without the frustration of manually comparing colors.",
    "What initially appeared to be a straightforward application of multimodal AI turned into a much more complex challenge involving water chemistry, manufacturer-specific testing procedures, color interpretation, lighting conditions, camera behavior, and model reliability.",
  ],
  features: [
    { title: "Multimodal AI", body: "A vision model compares each pad on the strip with the matching row of the customer's own chart." },
    { title: "Deterministic processing", body: "Code validates every reading against what the chart prints, sets status from the chart's ranges and calculates treatment." },
    { title: "Real-world capture design", body: "Flat cards and curved bottles, varied light and phone cameras, supported by guided capture and specific, actionable feedback when a photo can't be read." },
  ],
  studio: {
    title: "Model Studio",
    body: "A purpose-built computer vision research environment for the product: blind labeling of real-world scans, versioned datasets, structured evaluation, and experiments comparing models and ways of representing a test pad. It turns accuracy work into a repeatable discipline.",
  },
  stories: [
    {
      title: "Solving an AI problem through customer experience design",
      summary: "Addressed repeated chart-reading errors by redesigning the camera experience rather than the model.",
      steps: [
        {
          label: "Evaluate",
          body: "During initial development and evaluation, I encountered repeated errors when the model attempted to associate colors on reference charts with their corresponding numerical values and acceptable ranges.",
        },
        {
          label: "Discover",
          body: "After evaluating different approaches to improving model performance, I stepped back and examined the images themselves. I recognized that customers could capture images from too far away for the model to reliably interpret the numerical values and labels.",
        },
        {
          label: "Adapt",
          body: "Rather than continuing to adjust prompts or experiment with different models, I addressed the problem through interface design. I introduced a visual frame within the camera experience, guiding users to position the reference chart close enough to capture the detail required for accurate interpretation.",
        },
      ],
      result: "This reinforced an important principle: an AI performance problem is not necessarily a problem with the AI itself.",
    },
    {
      title: rmsStudioDecision.title,
      summary: "Built Model Studio, a computer vision research environment that turned reading quality into controlled experiments.",
      steps: rmsStudioDecision.steps,
    },
    {
      title: "Turning a three-star review back into five",
      summary: "Delivered customer-requested features and restored a five-star rating.",
      highlight: { value: "3 → 5 stars", label: "Customer rating restored" },
      steps: [
        {
          label: "Feedback",
          body: "One of the first customers initially rated ReadMyStrip five stars but subsequently reduced their rating to three, identifying two missing capabilities: the ability to add notes to readings and access a history beyond their most recent test.",
        },
        {
          label: "Response",
          body: "I evaluated the feedback, prioritized both capabilities, and incorporated them into the product. Once the features were available, I responded to the customer's review to let them know their feedback had been addressed.",
        },
      ],
      result: "The customer restored their five-star rating. Beyond improving the product, this demonstrated the importance of closing the customer feedback loop and showing customers that their input directly influences product development.",
    },
    {
      title: "Turning negative feedback into preventive controls",
      summary: "A one-star review prompted a production investigation that uncovered unexpected customer behavior and led to preventive validation controls.",
      steps: [
        {
          label: "Investigate",
          body: "A one-star review without an accompanying comment prompted a detailed investigation into production usage, customer journeys, and submitted images.",
        },
        {
          label: "Discover",
          body: "The investigation revealed an unexpected customer behavior. Despite the onboarding instructions, some customers were photographing an undipped test strip rather than the manufacturer's reference chart, creating an invalid foundation for subsequent readings.",
        },
        {
          label: "Adapt",
          body: "Rather than relying solely on clearer instructions, I introduced a validation control to ensure that the submitted image contained an actual reference chart. I also added specific error messaging to help customers understand what was wrong and how to correct it.",
        },
      ],
      result: "The product evolved from relying on customers to follow instructions correctly to actively identifying and preventing a known failure scenario.",
    },
  ] satisfies readonly Story[],
  lessons: {
    title: "Reliable AI products require evaluating the entire customer journey, not just the performance of the underlying model.",
    body: "Interface design, input quality, customer behavior, feedback, and preventive controls all contribute to the quality of the final experience.",
    personal: "On a more personal note, I built ReadMyStrip because I hated reading test strips. In the process, I managed to read a lifetime's worth of test strips in a matter of months.",
  },
  decision: rmsStudioDecision,
  links: [links.readmystripIos, links.readmystripAndroid],
} as const;

const gsEconomicsDecision = {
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
} satisfies DecisionStory;

export const grocerySidekick = {
  kicker: "Grocery Sidekick · Food intelligence · iOS and Android",
  title: "Personalized food intelligence at scale",
  problem: [
    "Grocery Sidekick originated from a simple frustration: trying to read increasingly small ingredient labels while shopping.",
    "For people avoiding specific ingredients, whether because of dietary preferences, allergies, or personal health considerations, shopping can involve repeatedly searching lengthy ingredient lists for unfamiliar terms.",
    "I wanted to simplify that experience without imposing a universal definition of healthy food. Rather than assigning food scores or overwhelming customers with nutritional information, Grocery Sidekick allows individuals to define what matters to them and quickly identify relevant ingredients.",
    "The objective was simplicity for the customer, even when achieving that simplicity required considerable complexity behind the scenes.",
  ],
  /* The personal experience, shown beside the app screens and in the case study. */
  capabilities: [
    { title: "Your rules", body: "Allergens, including alpha-gal, and other ingredients a shopper chooses to avoid." },
    { title: "Label evidence", body: "Each finding shows the ingredient responsible, as printed on the label." },
    { title: "Plain-language explanations", body: "A curated dictionary of more than 1,300 ingredients and 3,800 aliases." },
    { title: "Comparable alternatives", body: "Products from the same shelf that meet every one of the shopper's criteria." },
  ],
  stories: [
    {
      title: "When bacon became vegan",
      summary: "Identified and corrected a systemic classification issue affecting more than 1,000 products.",
      steps: [
        {
          label: "Discover",
          body: "During a production investigation, I discovered that bacon was being incorrectly classified as vegan. Further investigation revealed that the problem extended beyond an individual product. An audit identified more than 1,000 meat and fish products affected by the same underlying issue.",
        },
        {
          label: "Investigate",
          body: "The classification approach relied heavily on ingredient information. Some bacon products listed curing ingredients without explicitly identifying the meat itself. Although the system was evaluating the available ingredient data, it lacked the broader product context necessary to reach the correct conclusion.",
        },
        {
          label: "Adapt",
          body: "Rather than correcting individual product records or creating an exception specifically for bacon, I expanded the classification logic to incorporate product identity alongside ingredient information. The change was released to both iOS and Android, and the corrected behavior was verified.",
        },
      ],
      result: "Accurately processing the available data does not necessarily produce an accurate conclusion. Understanding what information is missing and incorporating the broader context necessary to interpret it are equally important.",
    },
    {
      title: "Rethinking alternative recommendations",
      summary: "Redesigned product discovery around meaningful shopping categories.",
      highlight: { value: "378", label: "Shopping shelves in the product taxonomy" },
      steps: [
        {
          label: "Evaluate",
          body: "One of the objectives of Grocery Sidekick was to help customers discover alternative products that better aligned with their ingredient preferences. During evaluation, I discovered that the initial recommendation approach could return products that satisfied those preferences but were not relevant alternatives to the product the customer was considering.",
        },
        {
          label: "Discover",
          body: "The problem was not simply identifying products without unwanted ingredients. It was understanding what customers were actually shopping for and what they would consider a reasonable substitute.",
        },
        {
          label: "Adapt",
          body: "Rather than continuing to refine recommendations across the entire product catalog, I developed a shelf-based architecture that organizes products into meaningful shopping categories. This allows alternative recommendations to consider both the customer's ingredient preferences and the context of their purchasing decision.",
        },
      ],
      result: "Technically valid recommendations are not necessarily useful recommendations. Evaluation must consider whether the product satisfies the customer's actual intent, not simply whether the underlying system produces a valid result.",
      stats: [
        { value: "378", label: "Shopping shelves in the product taxonomy" },
        { value: "$114", label: "AI classification cost for 303,870 product groups" },
      ],
    },
    {
      title: "Rethinking the economics",
      summary: "Eliminated AI inference costs for catalog barcode scans.",
      highlight: { value: "$0", label: "AI inference cost per catalog barcode scan" },
      steps: gsEconomicsDecision.steps,
      stats: [
        { value: "425K+", label: "Products in the structured intelligence catalog" },
        { value: "$0", label: "AI inference cost per catalog barcode scan" },
      ],
    },
  ] satisfies readonly Story[],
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
  decision: gsEconomicsDecision,
  links: [links.grocerySidekickIos, links.grocerySidekickAndroid],
} as const;

/* ------------------------------------------------------------------ */
/*  Approach and contact                                              */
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

export const contact = {
  title: "Let's talk",
  body: "I'm interested in senior roles in AI product management, AI strategy and enablement, product innovation, process management and business transformation. I'd welcome a conversation.",
} as const;
