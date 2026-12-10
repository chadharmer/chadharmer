/*
 * Case studies. Each one goes deeper than its homepage showcase: product
 * vision, the experience, architecture, technical achievements and, where it
 * adds something, a professional insight.
 *
 * Figures and wording limits are traced in the owner's private claims
 * reference. Ryger's matching is described at the capability level only;
 * the matching design is being revisited.
 */

import type { ImageKey } from "./images";
import { evolutionTitle, grocerySidekick, links, readmystrip, rygerRecruiter, rygerResume, verateach, type DecisionStory, type EvolutionStory, type Link } from "./site";

export type Theme = "vt" | "rp" | "rr" | "ry" | "rms" | "gs";

export type Figure =
  | { kind: "wide"; image: ImageKey; caption?: string }
  | { kind: "pair"; images: [ImageKey, ImageKey]; caption?: string }
  | { kind: "phones"; images: ImageKey[]; caption?: string }
  | { kind: "aside"; image: ImageKey; caption?: string };

export type Diagram = "vt-philosophy" | "ryger-platform" | "gs-pipeline";

export type Section = {
  id: string;
  eyebrow: string;
  title: string;
  body?: string[];
  points?: { title: string; body: string }[];
  stats?: { value: string; label: string }[];
  figure?: Figure;
  diagram?: Diagram;
  /* A product decision: problem, decision and outcome. */
  decision?: DecisionStory;
  /* Customer discovery and product evolution. */
  evolution?: EvolutionStory;
};

export type CaseStudy = {
  slug: string;
  name: string;
  family: string;
  theme: Theme;
  kicker: string;
  title: string;
  summary: string[];
  facts: { label: string; value: string }[];
  links: Link[];
  hero: Figure;
  sections: Section[];
  insight?: { title: string; body: string };
  seo: { title: string; description: string };
};

const role = "Founder · product strategy, AI architecture, evaluation and delivery";

export const caseStudies: CaseStudy[] = [
  /* ---------------------------------------------------------------- */
  {
    slug: "verateach",
    name: "VeraTeach",
    family: "VeraTeach",
    theme: "vt",
    kicker: "VeraTeach · Education · Web",
    title: "An intelligent instructional workspace for K–12 teachers",
    summary: [
      "VeraTeach supports the full instructional cycle in one connected workspace: organizing courses and units, creating and improving lessons, aligning to state standards, producing materials and assessments, delivering through Google Classroom and grading student responses.",
      "Its distinguishing idea is an instructional philosophy built into the AI. New and abstract concepts are introduced through what students already know and have experienced, so they make the intellectual connection themselves, while each lesson keeps its depth, cognitive rigor and learning objective.",
    ],
    facts: [
      { label: "Role", value: role },
      { label: "Platform", value: "Web, with Google Classroom and Google Forms" },
      { label: "Core technology", value: "Standards-grounded RAG, structured generation, unified AI execution" },
    ],
    links: [links.verateach],
    hero: { kind: "wide", image: "vtLesson" },
    sections: [
      {
        id: "opportunity",
        eyebrow: "The opportunity",
        title: "Teaching is one continuous workflow. Most tools treat it as separate tasks.",
        body: [
          "A teacher's week moves from planning to lessons, from lessons to materials and assessments, from assessments to grading, and from what happened in class to what comes next. Most AI tools address a single step and produce content that has to be carried by hand into the next one.",
          "VeraTeach treats each lesson as part of a course, a unit and a class, so everything made from it stays connected, and the next lesson can respond to how the last one went.",
        ],
      },
      {
        id: "workspace",
        eyebrow: "The workspace",
        title: "Eight capability areas in one structure the teacher controls",
        figure: { kind: "wide", image: "vtUnit", caption: "Units plan the sequence; each lesson is written with context from the lessons before it." },
        points: [
          { title: "Planning and organization", body: "Courses, classes, units and the school year in one structure." },
          { title: "Lesson creation", body: "Guided lessons or concise instructional plans, generated, improved or imported faithfully from the teacher's own work." },
          { title: "Connected units", body: "Lessons build on what was actually taught, including the teacher's edits and notes." },
          { title: "Personalization", body: "Versions for English learners, below-grade readers, substitutes and accommodations." },
          { title: "Standards alignment", body: "Suggested from the teacher's state framework, with the reason for each match." },
          { title: "Materials and assessments", body: "Quizzes, tests, worksheets, study guides and exit tickets made from the lesson." },
          { title: "Classroom delivery", body: "Publishing to Google Classroom and Google Forms, and bringing submissions back." },
          { title: "Responses and grading", body: "AI-suggested scores for written answers, kept separate from the teacher's own." },
        ],
      },
      {
        id: "philosophy",
        eyebrow: "Instructional philosophy",
        title: "Meaningful entry points, with the rigor intact",
        body: [
          "Strong instruction introduces a new idea through something students already do, have seen or understand as a human situation, then lets them make the connection. The term arrives when students already hold what it names. Practice is guided rather than front-loaded with explanation.",
          "Personalization changes how students access the material, not what they are expected to learn. An English learner's version reduces language load, never thinking load. An accommodation changes access, not the bar. Where a question is contested, lessons present evidence rather than verdicts.",
        ],
      },
      {
        id: "architecture",
        eyebrow: "Philosophy into architecture",
        title: "Each principle is enforced by how the system works",
        diagram: "vt-philosophy",
        points: [
          { title: "Structured generation", body: "Lessons and materials are schema-defined. Before writing, the model commits to an opening grounded in students' experience; code then validates timing, arithmetic and structure." },
          { title: "Differentiated design", body: "A differentiation engine with distinct principles for each audience, and a fidelity check that confirms the learning objective survived adaptation." },
          { title: "Contextual intelligence", body: "One context model with a defined precedence: the teacher's own description of the class outranks every default, including access needs detected from that description." },
          { title: "Instructional continuity", body: "A unit plan coordinates the sequence while each lesson is written from the teacher's saved lessons, so an unfinished lesson shapes the next one." },
        ],
      },
      {
        id: "standards",
        eyebrow: "Standards-grounded RAG",
        title: "More than 110,000 standards across 17 states, sourced from state publications",
        body: [
          "Standards alignment is retrieved, not asserted. A hybrid pipeline narrows by state, subject and grade, retrieves semantically similar standards, reranks them with a model and applies a confidence gate, so the system abstains when no standard genuinely fits.",
          "Each suggestion arrives with its code, framework and the reason it matches, and the teacher keeps the ones that apply. Building the corpus directly from state publications also removed the need for a commercial standards license.",
        ],
        figure: { kind: "wide", image: "vtStandards" },
      },
      {
        id: "decision",
        eyebrow: "Product decision",
        title: verateach.decision.title,
        decision: verateach.decision,
      },
      {
        id: "correctness",
        eyebrow: "Assessment and grading",
        title: "Generated materials are checked before a student sees them",
        body: [
          "Assessments are structured objects with answer keys and rationales. Answer-key certification checks that each item can be answered from the material and that its key is correct; an item that can't be certified is repaired or removed, never shipped with a warning. Arithmetic and lesson timing are checked in code.",
          "In grading, AI suggestions are stored separately from teacher scores. Only the teacher's score is returned to Google Classroom.",
        ],
        figure: { kind: "pair", images: ["vtGrading", "vtPublish"], caption: "Grading a seeded sample class, and publishing a quiz to Google Classroom." },
      },
      {
        id: "execution",
        eyebrow: "Unified AI execution architecture",
        title: "Every AI workflow runs through one execution layer",
        body: [
          "Model choice is cheap to change and expensive to get wrong silently. Every AI call routes through a single execution layer with per-workflow model policy, provider attribution, pinned and tested prompts, and a rollback switch for each workflow.",
          "That foundation made controlled model migration routine. Each change was measured on a fixed set of lessons before it shipped.",
        ],
        stats: [
          { value: "74s → 19s", label: "Lesson evaluation latency, at about 2.1× lower cost with matching rubric scores" },
          { value: "94%", label: "Lower inference cost for lesson adaptation, 47s → 17s, in a documented model comparison" },
          { value: "1.88s → 0.57s", label: "Click-to-content navigation, 90th percentile" },
        ],
      },
    ],
    insight: {
      title: "Principles hold best when they are built into structure",
      body: "Requiring the model to commit to a student-grounded entry point before writing the lesson proved more dependable than refining the wording of an instruction. The same pattern runs through the product: the philosophy lives in schemas, checks and precedence rules that hold for every lesson.",
    },
    seo: {
      title: "VeraTeach — Case Study",
      description:
        "An intelligent instructional workspace for K–12 teachers: standards-grounded RAG across 17 states, an instructional philosophy translated into AI architecture, and a unified AI execution layer.",
    },
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "ryger",
    name: "Ryger",
    family: "Ryger",
    theme: "rp",
    kicker: "Ryger · Recruiting and career intelligence · Web",
    title: "Two products on one career intelligence platform",
    summary: [
      "Ryger separates product experiences from the intelligence beneath them. A shared layer extracts and structures each person's professional experience once, with its evidence and source context.",
      "Ryger Resume applies that intelligence for job seekers. Ryger Recruiter applies it for recruiters. Each new workflow builds on the same structured understanding rather than starting again from a document.",
    ],
    facts: [
      { label: "Role", value: role },
      { label: "Products", value: "Ryger Resume and Ryger Recruiter" },
      { label: "Core technology", value: "Career extraction, semantic search, contextual AI reasoning" },
    ],
    links: [links.rygerRecruiter, links.rygerResume],
    hero: { kind: "pair", images: ["rrFit", "ryMatch"] },
    sections: [
      {
        id: "platform",
        eyebrow: "Platform strategy",
        title: "Build the understanding once; apply it everywhere",
        diagram: "ryger-platform",
        body: [
          "A resume is a lossy, role-specific rendering of a career. Ryger treats the career itself as the durable asset: extracted once into structured professional intelligence, kept with its evidence, and reused by fit analysis, resume generation, matching and assessment.",
          "The separation lets two very different customers share one investment in data and AI infrastructure, while each product experience is designed for its own workflow.",
        ],
      },
      {
        id: "layer",
        eyebrow: "Shared career intelligence",
        title: "What the shared layer provides",
        points: [
          { title: "Career experience extraction", body: "Roles, accomplishments, responsibilities and skills, extracted from resumes and the person's own words." },
          { title: "Structured professional intelligence", body: "A consistent representation that every product and workflow reads from." },
          { title: "Evidence and source context", body: "Each conclusion can be traced back to the passage of experience that supports it." },
          { title: "AI orchestration and reusable infrastructure", body: "Shared processing, models and data pipelines, rather than one integration per feature." },
        ],
      },
    ],
    seo: {
      title: "Ryger — Platform",
      description:
        "Ryger Resume and Ryger Recruiter: two distinct products built on one shared career intelligence platform.",
    },
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "ryger-resume",
    name: "Ryger Resume",
    family: "Ryger",
    theme: "rr",
    kicker: "Ryger Resume · For job seekers · Web",
    title: "Personalized career intelligence",
    summary: [
      "Ryger Resume is about intelligently understanding and applying someone's career experience, not simply rewriting a resume. It builds a structured, reusable understanding of a person's experience, then applies it to each opportunity.",
      "The result is job-fit analysis that recognizes transferable experience, and tailored resumes grounded in what the person has actually done.",
    ],
    facts: [
      { label: "Role", value: role },
      { label: "Platform", value: "Web, on the shared Ryger platform" },
      { label: "Core technology", value: "Career extraction, fit reasoning, grounded generation" },
    ],
    links: [links.rygerResume],
    hero: { kind: "wide", image: "rrFit" },
    sections: [
      {
        id: "opportunity",
        eyebrow: "The opportunity",
        title: "The career behind the resume is the durable asset",
        body: [
          "Job seekers describe the same experience again and again for each application, and most AI resume tools optimize a single document. Ryger Resume captures the career once, in the person's own words, and turns it into structured intelligence that serves every opportunity that follows.",
        ],
      },
      {
        id: "experience",
        eyebrow: "The experience",
        title: "From Career Story to a tailored resume",
        figure: { kind: "pair", images: ["rrStory", "rrAddExperience"], caption: "The Career Story captures experience in the person's own words." },
        points: [
          { title: "Career Story", body: "Existing resumes plus experience described in the person's own words, with no formatting required." },
          { title: "Structured career profile", body: "Accomplishments, responsibilities, skills and supporting evidence, extracted and organized by role." },
          { title: "Job-fit analysis", body: "Where the person matches, what is missing or unclear, and experience that transfers from other fields." },
          { title: "Tailored resumes", body: "Generated for a specific role, with an explanation of how the resume matches the posting." },
        ],
      },
      {
        id: "evolution",
        eyebrow: "Product management",
        title: evolutionTitle,
        evolution: rygerResume.evolution,
      },
      {
        id: "fit",
        eyebrow: "Qualifications in context",
        title: "Fit analysis that guides, not just scores",
        body: [
          "Each qualification is assessed in the context of the specific role. Where the profile doesn't yet show a requirement, Ryger asks a direct question instead of guessing. Answers are saved to the Career Story under the role where the experience happened, so they inform every future application.",
        ],
        figure: { kind: "aside", image: "rrImprove", caption: "Improve my fit: answers are saved to the Career Story for future jobs." },
      },
      {
        id: "grounded",
        eyebrow: "Grounded generation",
        title: "Resumes composed from the person's own experience",
        body: [
          "The resume writer works from original passages of the person's experience rather than short excerpts, so accomplishments keep their context and specifics. The system is designed never to invent experience. An automated grounding check compares each generated resume with the person's own sources and removes any skill or certification the evidence does not support.",
          "Model choices are made through repeatable evaluation across representative personas and jobs. In a controlled comparison, a model change cut resume generation time by almost two-thirds at slightly lower cost.",
        ],
        stats: [{ value: "38.7s → 14.0s", label: "Resume generation time in a controlled model comparison" }],
        figure: { kind: "wide", image: "rrResume", caption: "A tailored resume for the job, shown with synthetic demo data." },
      },
      {
        id: "platform",
        eyebrow: "Platform view",
        title: "Built on Ryger's shared career intelligence",
        diagram: "ryger-platform",
        body: [
          "The same structured professional intelligence that powers Ryger Resume also serves Ryger Recruiter. Work invested in extraction, evidence and orchestration benefits both products.",
        ],
      },
    ],
    seo: {
      title: "Ryger Resume — Case Study",
      description:
        "Personalized career intelligence: a structured, reusable understanding of a person's career, applied to job-fit analysis and tailored resumes grounded in real experience.",
    },
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "ryger-recruiter",
    name: "Ryger Recruiter",
    family: "Ryger",
    theme: "ry",
    kicker: "Ryger Recruiter · For recruiters · Web",
    title: "Candidate intelligence beyond keyword matching",
    summary: [
      "Ryger Recruiter helps recruiters discover, assess and rank candidates on the substance of their experience. Matching combines semantic search, structured rules and contextual AI reasoning.",
      "It assesses professional experience against each of a role's requirements, is designed to recognize experience that transfers from other fields, and shows the evidence from the candidate's career behind its conclusions.",
      "Ryger Recruiter is built and running in production. It is early-stage: its matching has not yet been validated with recruiting teams at scale.",
    ],
    facts: [
      { label: "Role", value: role },
      { label: "Platform", value: "Web, on the shared Ryger platform" },
      { label: "Core technology", value: "Semantic search, structured rules, contextual AI reasoning" },
    ],
    links: [links.rygerRecruiter],
    hero: { kind: "wide", image: "ryMatch" },
    sections: [
      {
        id: "opportunity",
        eyebrow: "The opportunity",
        title: "Qualified people are missed when their experience is described differently",
        body: [
          "Keyword screening rewards candidates who use the posting's vocabulary and overlooks those whose experience transfers from another field or is described in different terms. At the same time, the relationships recruiters build rarely accumulate into something they can reuse.",
        ],
      },
      {
        id: "matching",
        eyebrow: "Matching",
        title: "Three complementary capabilities",
        points: [
          { title: "Semantic search", body: "Finds people in the recruiter's pool whose background fits the role even when their words differ from the posting." },
          { title: "Structured rules", body: "Consistent, auditable rules for requirements and ranking." },
          { title: "Contextual AI reasoning", body: "Weighs each qualification against what the person actually did, and is designed to recognize experience that transfers from other fields." },
        ],
      },
      {
        id: "assessment",
        eyebrow: "Requirement-level assessment",
        title: "Explainable conclusions, backed by evidence",
        body: [
          "Each requirement is marked Met, Review or Missed, with the reasoning and the evidence from the candidate's career. The assessment is designed to ground each conclusion in the candidate's own record, and strengths, gaps and supporting evidence are presented together, so judgment stays with the recruiter.",
        ],
        figure: { kind: "aside", image: "ryReview", caption: "A requirement marked Review, with its reasoning and evidence." },
      },
      {
        id: "decision",
        eyebrow: "Product decision",
        title: rygerRecruiter.decision.title,
        decision: rygerRecruiter.decision,
      },
      {
        id: "network",
        eyebrow: "Candidate pools",
        title: "Candidates who stay with the recruiter between roles",
        body: [
          "Recruiters keep their own candidate relationships. A branded landing page invites candidates to apply, and candidates from uploads and the landing page stay in the recruiter's own pool, ready to be considered for future roles.",
        ],
        figure: { kind: "wide", image: "ryLanding", caption: "A recruiter's landing page, shown with demo data." },
      },
      {
        id: "platform",
        eyebrow: "Platform view",
        title: "Built on Ryger's shared career intelligence",
        diagram: "ryger-platform",
        body: [
          "Candidate intelligence is extracted once and reused by matching, fit explanation and resume generation. Ryger Recruiter and Ryger Resume share that foundation while serving very different customers.",
        ],
      },
    ],
    seo: {
      title: "Ryger Recruiter — Case Study",
      description:
        "Candidate intelligence beyond keyword matching: semantic search, structured rules and contextual AI reasoning, with requirement-level conclusions shown with their evidence.",
    },
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "readmystrip",
    name: "ReadMyStrip",
    family: "ReadMyStrip",
    theme: "rms",
    kicker: "ReadMyStrip · Consumer computer vision · iOS and Android",
    title: "Manufacturer-independent test strip reading with computer vision",
    summary: [
      "Reading a water test strip by eye means comparing small pads with a printed chart, often in poor light. Every brand prints its own chart, so a library of known products can never keep up.",
      "ReadMyStrip reads the chart the customer already owns. They photograph it once, then scan strips for readings, status and treatment guidance for pool, spa and aquarium water. Multimodal AI handles perception; deterministic code makes every decision.",
    ],
    facts: [
      { label: "Role", value: role },
      { label: "Platform", value: "iOS and Android" },
      { label: "Core technology", value: "Multimodal computer vision, deterministic validation, Model Studio" },
    ],
    links: [links.readmystripIos, links.readmystripAndroid],
    hero: { kind: "phones", images: ["rmsWaterTypes", "rmsScan", "rmsResults", "rmsTreatment"] },
    sections: [
      {
        id: "architecture",
        eyebrow: "Architecture",
        title: "The model perceives; code decides",
        body: [
          "The customer's saved chart is the source of truth. A vision model compares each pad with the matching row of that chart and reports the closest printed swatch. Code then rejects any value the chart doesn't print, converts readings, sets status from the chart's own ranges and calculates treatment for the customer's water volume.",
          "Separating perception from decision keeps the system honest: an uncertain reading becomes unknown rather than a guess.",
        ],
        points: [
          { title: "Your chart, not a brand library", body: "Designed to read the chart that came with the customer's strips." },
          { title: "Deterministic validation", body: "Every reading is checked against the values the chart actually prints." },
          { title: "Status and treatment", body: "Low, in range or high from the chart's ranges, with treatment amounts." },
        ],
      },
      {
        id: "capture",
        eyebrow: "Real-world capture",
        title: "Designed for kitchens, pool decks and bathroom counters",
        body: [
          "Charts arrive as flat cards and as labels wrapped around curved bottles, photographed in varied light on many phone cameras. Bottle charts are captured in two or three photos. Guided capture, preview and retake, and typed refusals give specific, actionable feedback when a photo can't be read.",
        ],
      },
      {
        id: "studio",
        eyebrow: "Model Studio",
        title: "A dedicated research and evaluation environment",
        body: [
          "Model Studio is a purpose-built application for the product's computer vision research. It supports blind labeling, hash-frozen versioned datasets, an append-only label log, reviewer-repeatability measurement, and experiments comparing models and ways of representing a test pad. A data-permission gate controls what may be used for training.",
          "Its evaluation rule is simple: agreement with another AI is never presented as accuracy.",
        ],
        figure: { kind: "pair", images: ["msScanReview", "msChartCheck"], caption: "Model Studio, shown with its demo dataset." },
      },
      {
        id: "decision",
        eyebrow: "Product decision",
        title: readmystrip.decision.title,
        decision: readmystrip.decision,
      },
      {
        id: "research",
        eyebrow: "Research findings",
        title: "Representation and capture design set the ceiling",
        body: [
          "In controlled studies, changing how a test pad was presented fixed and broke the same pads for two leading models alike. Much of the remaining error came from the photographs themselves, which made capture design the main practical limit on accuracy.",
        ],
      },
      {
        id: "responsiveness",
        eyebrow: "Responding to customer behavior",
        title: "Guidance isn't a guardrail. Activity isn't success.",
        body: [
          "Setup data showed that about a third of chart-setup attempts failed because customers photographed the test strip instead of the reference chart, sometimes several times in a row. The root cause was traced across the whole setup journey, from onboarding to capture guidance.",
          "The product now recognizes when a chart photo contains no chart and explains, with a visual example, what to photograph instead. Guidance throughout setup shows the difference between the chart and the strip, and a scan without a saved chart leads to chart setup rather than a retake loop.",
          "The same review changed when the app asks for a rating: from a count of scans to successful testing across several days, just after a result, in a visit without problems. Instructions alone don't prevent a mistake the product can recognize, and use alone doesn't mean a customer is being served well.",
        ],
      },
    ],
    insight: {
      title: "Representation can matter as much as the model",
      body: "Choosing the right model mattered less than deciding how the problem was presented to it and how the photograph was captured. Building Model Studio made those questions measurable.",
    },
    seo: {
      title: "ReadMyStrip — Case Study",
      description:
        "Manufacturer-independent test strip reading with computer vision: multimodal AI perception, deterministic validation, real-world capture design and a dedicated research environment.",
    },
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "grocery-sidekick",
    name: "Grocery Sidekick",
    family: "Grocery Sidekick",
    theme: "gs",
    kicker: "Grocery Sidekick · Food intelligence · iOS and Android",
    title: "Personalized food intelligence at scale",
    summary: [
      "Grocery Sidekick checks each product against a shopper's allergens, diets and ingredient preferences, shows the label evidence behind every finding, explains ingredients in plain language and recommends comparable alternatives that meet all of their criteria.",
      "The architecture is the accomplishment. AI is applied upstream to create reusable intelligence across the whole catalog; that intelligence is structured and validated; and the app delivers it directly, with no inference needed for a catalog barcode scan.",
    ],
    facts: [
      { label: "Role", value: role },
      { label: "Platform", value: "iOS and Android" },
      { label: "Core technology", value: "Batch AI classification, AI quality screening, on-device catalog" },
    ],
    links: [links.grocerySidekickIos, links.grocerySidekickAndroid],
    hero: { kind: "phones", images: ["gsResult", "gsAlternatives", "gsIngredients"] },
    sections: [
      {
        id: "experience",
        eyebrow: "The experience",
        title: "A personal answer, with the evidence",
        points: [
          { title: "Your rules", body: "Allergens, including alpha-gal, and other ingredients a shopper chooses to avoid." },
          { title: "Label evidence", body: "Each finding shows the ingredient responsible, as printed on the label." },
          { title: "Plain-language explanations", body: "A curated dictionary of more than 1,300 ingredients and 3,800 aliases." },
          { title: "Comparable alternatives", body: "Products from the same shelf that meet every one of the shopper's criteria." },
        ],
      },
      {
        id: "economics",
        eyebrow: "AI economics",
        title: "Intelligence created once, delivered without recurring inference",
        stats: [
          { value: "425K+", label: "Products in the structured intelligence catalog" },
          { value: "$114", label: "AI classification cost for 303,870 product groups" },
          { value: "$0", label: "AI inference cost per catalog barcode scan" },
        ],
        diagram: "gs-pipeline",
        body: [
          "Instead of calling a model each time a shopper scans, Grocery Sidekick uses large models once, offline, across the whole catalog. The results are structured, versioned and validated, then shipped inside the app with every answer precomputed. Scans of catalog barcodes are immediate, work without a connection and carry no inference cost. Products outside the catalog, and photo identification of products without a barcode, are handled by separate fallback workflows.",
        ],
      },
      {
        id: "decision",
        eyebrow: "Product decision",
        title: grocerySidekick.decision.title,
        decision: grocerySidekick.decision,
      },
      {
        id: "classification",
        eyebrow: "Classification at scale",
        title: "303,870 product groups organized into a 378-shelf taxonomy",
        body: [
          "A batch classification run placed every product group onto a fixed shelf vocabulary, which powers comparable alternatives. Groups that didn't clearly belong to a shelf were deliberately left unassigned rather than forced, so alternatives are only offered where the comparison is meaningful.",
        ],
      },
      {
        id: "quality",
        eyebrow: "AI as quality assurance",
        title: "Screening the full catalog before release",
        body: [
          "A second model screened 403,126 product groups for contradictions between what the catalog said and what the labels showed, for $15.60. The screen only flags; it never changes data automatically. Confirmed issues were corrected before release through vocabulary additions and explicit overrides.",
          "Allergen logic is regression-tested against 9,612 printed allergen declarations, with no false clears.",
        ],
        stats: [
          { value: "403,126", label: "Product groups screened for contradictions" },
          { value: "$15.60", label: "Cost of the full-catalog screen" },
          { value: "206", label: "Confirmed issues corrected before release" },
        ],
      },
      {
        id: "alternatives",
        eyebrow: "Better alternatives",
        title: "Suggestions that fit the shopper's rules and the shelf",
        body: [
          "Moving alternatives onto the shelf taxonomy reduced unsuitable suggestions from 20% to 4% in a blind, model-graded comparison across 1,506 products.",
          "Every suggestion must clear all of the shopper's rules, and each is labeled with the shelf it was compared against, so the reasoning is visible.",
        ],
      },
    ],
    insight: {
      title: "Apply AI where it creates durable value",
      body: "Running large models once, upstream, and serving the result deterministically gave the product scale, speed, offline reliability and sustainable unit economics at the same time.",
    },
    seo: {
      title: "Grocery Sidekick — Case Study",
      description:
        "Personalized food intelligence at scale: 425K+ products classified upstream with AI for $114, validated, and delivered on-device with no inference cost per catalog barcode scan.",
    },
  },
];

export const caseStudyBySlug = (slug: string) => caseStudies.find((c) => c.slug === slug);

/* The order products appear on the site, for next/previous links. */
export const caseOrder = [
  "verateach",
  "ryger",
  "ryger-resume",
  "ryger-recruiter",
  "readmystrip",
  "grocery-sidekick",
] as const;
