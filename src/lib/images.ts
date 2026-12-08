/*
 * Every product image on the site, with its intrinsic size and alt text.
 *
 * All screens show demo, seeded or marketing data. No customer photographs or
 * real student, teacher or candidate records appear anywhere. Model Studio
 * images come only from its "Demo data" screens.
 */

export type Img = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

const img = (src: string, width: number, height: number, alt: string): Img => ({
  src,
  width,
  height,
  alt,
});

export const images = {
  /* VeraTeach */
  vtLesson: img(
    "/work/verateach/lesson-workspace.png",
    2880,
    1676,
    "VeraTeach lesson workspace showing a biology lesson with its objective, guided lesson sections, class context and materials.",
  ),
  vtUnit: img(
    "/work/verateach/unit-continuity-2026-12-08.png",
    2016,
    1756,
    "A VeraTeach unit on cellular energy: the unit plan, eight connected lessons in teaching order with the first taught, today's lesson and the rest of the week scheduled, a check-in on how today's class went, and unit pacing.",
  ),
  vtQuiz: img(
    "/work/verateach/quiz-answer-key-2026-12.png",
    1648,
    1592,
    "A unit quiz in teacher view with its answer key: each correct answer marked, with an explanation of why.",
  ),
  vtGrading: img(
    "/work/verateach/grading-workspace.png",
    2060,
    1650,
    "The grading workspace for a seeded sample class: written responses beside the expected answer, with a suggested score the teacher can accept or change.",
  ),
  vtPublish: img(
    "/work/verateach/publish-to-classroom.png",
    1280,
    800,
    "Publishing a quiz to Google Classroom as a Google Forms quiz, a live document or a Google Doc copy.",
  ),
  vtStandards: img(
    "/work/verateach/standards-suggestions.png",
    1544,
    600,
    "Suggested state standards on a lesson, each with its code, framework and the reason it matches.",
  ),
  vtClassroomPanel: img(
    "/work/verateach/classroom-panel.png",
    800,
    1280,
    "A material's Google Classroom panel showing it published to class periods with submission counts and a grading action.",
  ),

  /* Ryger Resume */
  rrFit: img(
    "/work/ryger/resume-job-overview.png",
    2880,
    2000,
    "A Ryger Resume job page for a Distribution Operations Manager role: a fit score of 94 with a plain-language summary, the requirements the candidate matches, the main gap with a prompt to add relevant experience, and the tailored resume already built. Shown with synthetic demo data.",
  ),
  rrResume: img(
    "/work/ryger/resume-job-resume-tab.png",
    2880,
    2068,
    "The tailored resume Ryger Resume built for that job, in the job page's Resume tab with design, edit and download controls. Shown with synthetic demo data.",
  ),
  rrImprove: img(
    "/work/ryger/resume-job-improve-phone.webp",
    744,
    1706,
    "Improve my fit: questions about requirements the resume doesn't yet show, with the candidate's answers saved to their Career Story.",
  ),
  rrStory: img(
    "/work/ryger/resume-career-story.webp",
    1100,
    454,
    "The Career Story editor, where a candidate describes their work in their own words.",
  ),
  rrAddExperience: img(
    "/work/ryger/resume-add-experience.webp",
    1100,
    726,
    "Adding experience to the Career Story under a specific role.",
  ),

  /* Ryger Recruiter */
  ryMatch: img(
    "/work/ryger/recruiter-match-workspace.png",
    2070,
    1378,
    "Ryger Recruiter match workspace: ranked candidates, a fit assessment with strengths and gaps, career history and requirement-level results.",
  ),
  ryReview: img(
    "/work/ryger/recruiter-requirement-review.png",
    534,
    790,
    "A requirement marked Review, with the reasoning and the evidence from the candidate's career.",
  ),
  ryLanding: img(
    "/work/ryger/recruiter-landing-page.png",
    2220,
    1188,
    "A recruiter's own landing page listing current opportunities and inviting candidates to join their talent network.",
  ),

  /* ReadMyStrip */
  rmsScan: img(
    "/work/readmystrip/app-scan.png",
    1044,
    2280,
    "Scanning a pool test strip inside the capture guide.",
  ),
  rmsResults: img(
    "/work/readmystrip/app-results.png",
    1044,
    2280,
    "Results for each test, with status set from the ranges printed on the customer's chart.",
  ),
  rmsTreatment: img(
    "/work/readmystrip/app-treatment.png",
    1044,
    2280,
    "Treatment guidance for a low reading, with an amount for the pool's volume.",
  ),
  rmsWaterTypes: img(
    "/work/readmystrip/app-water-types.png",
    1044,
    2280,
    "Choosing pool, hot tub or aquarium before scanning.",
  ),
  rmsYourWater: img(
    "/work/readmystrip/app-your-water.png",
    1044,
    2280,
    "Water settings used for treatment amounts.",
  ),
  msScanReview: img(
    "/work/readmystrip/model-studio-scan-review-2026-12-08.png",
    3200,
    2000,
    "Model Studio scan review on synthetic demo data: the straightened strip with each extracted pad linked to its chemical and its reference swatch row, the original chart beside it, and the strip photo as taken with controls for which end is the handle.",
  ),
  msChartCheck: img(
    "/work/readmystrip/model-studio-chart-check.png",
    2880,
    1800,
    "Model Studio chart check on demo data: a synthetic demo chart with each printed swatch, one marked for glare, and a verdict on whether the chart is usable.",
  ),

  /* Grocery Sidekick 1.0.7: simulator captures and cropped store frames */
  gsResult: img(
    "/work/grocery-sidekick/result-2026-12.png",
    1320,
    2868,
    "A scan result for a vanilla soymilk: Found Soy, with the ingredients responsible, and a card offering similar products that clear everything the shopper watches for.",
  ),
  gsAlternatives: img(
    "/work/grocery-sidekick/alternatives-2026-12.png",
    1320,
    2868,
    "Other options from the milk and plant milk shelf: vanilla almond and coconut milks from three brands, each marked as clearing everything the shopper watches for.",
  ),
  gsIngredients: img(
    "/work/grocery-sidekick/ingredients-2026-12.png",
    1320,
    2868,
    "An ingredient list with a plain-language explanation of natural flavors.",
  ),
} satisfies Record<string, Img>;

export type ImageKey = keyof typeof images;
