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
    "/work/verateach/unit-continuity.png",
    2016,
    1630,
    "A VeraTeach unit, Cellular Energy, with eight connected lessons in teaching order, today's lesson and the week's schedule, a check-in on how today's class went, and unit pacing.",
  ),
  vtCheckin: img(
    "/work/verateach/next-lesson-checkin.png",
    1110,
    640,
    "A class card asking how yesterday's lesson went, with the note that the answer shapes the next lesson.",
  ),
  vtQuiz: img(
    "/work/verateach/quiz-answer-key.png",
    1600,
    1150,
    "A generated quiz in teacher view with answer keys and explanations.",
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
    "/work/ryger/resume-job-summary.webp",
    1200,
    617,
    "Ryger Resume job-fit analysis for a Distribution Operations Manager role: where the candidate matches and what is missing or unclear.",
  ),
  rrResume: img(
    "/work/ryger/resume-job-resume.webp",
    1200,
    1547,
    "A tailored resume generated for a specific job from the candidate's own experience, with PDF and DOCX downloads.",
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
    "/work/readmystrip/model-studio-scan-review.png",
    2880,
    1800,
    "Model Studio scan review on demo data: each pad on a straightened strip paired with its row on a synthetic demo chart.",
  ),
  msColorMatch: img(
    "/work/readmystrip/model-studio-color-matching.png",
    2880,
    1800,
    "Model Studio blind color-matching on demo data: choosing which printed reference matches a pad.",
  ),

  /* Grocery Sidekick 1.0.7: simulator captures and cropped store frames */
  gsResult: img(
    "/work/grocery-sidekick/result.png",
    1320,
    2868,
    "A scan result for a vanilla soymilk: Found Soy, with the ingredients responsible, and a card offering similar products that clear everything the shopper watches for.",
  ),
  gsAlternatives: img(
    "/work/grocery-sidekick/alternatives.png",
    1320,
    2868,
    "Other options from the same shelf, milk and plant milk, each marked as clearing everything the shopper watches for.",
  ),
  gsIngredients: img(
    "/work/grocery-sidekick/ingredients.png",
    1108,
    2128,
    "An ingredient list with a plain-language explanation of carrageenan and why some people avoid it.",
  ),
  gsPreferences: img(
    "/work/grocery-sidekick/preferences.png",
    1108,
    2128,
    "Choosing what to watch for: allergens such as gluten and alpha-gal, and other ingredients like seed oils.",
  ),
} satisfies Record<string, Img>;

export type ImageKey = keyof typeof images;
