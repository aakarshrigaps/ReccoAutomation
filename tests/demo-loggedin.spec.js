import { test, expect } from "@playwright/test";

test("Create Job Manually", async ({ page }) => {
   await page.goto("/");
   await page.getByRole("button", { name: "JOBS", exact: true }).click();
   await page.getByRole("button", { name: "CREATE NEW JOB" }).click();
   await page.getByRole("menuitem", { name: "Create Job Manually" }).click();
   await page
      .getByRole("textbox", { name: "Paste the job details here" })
      .click();
   await page
      .getByRole("textbox", { name: "Paste the job details here" })
      .fill(
         "Job Title\n\nSoftware Engineer (Full Stack)\n\nLocation\n\nBangalore, India (Hybrid – 3 days in office)\n\nEmployment Type\n\nFull-time\n\nExperience Required\n\n2–5 years of professional software development experience\n\nSalary Range\n\n₹8,00,000 – ₹15,00,000 per annum (based on experience and skill set)\n\nJob Summary\n\nWe are looking for a skilled Full Stack Software Engineer to design, develop, and maintain scalable web applications. The ideal candidate will work closely with product managers, designers, and other engineers to deliver high-quality software solutions.\n\nKey Responsibilities\n\nDesign, develop, test, and maintain web applications\n\nBuild reusable, efficient, and scalable code\n\nCollaborate with cross-functional teams to define and implement new features\n\nDebug and optimize application performance\n\nParticipate in code reviews and follow best coding practices\n\nWrite technical documentation when required\n\nRequired Technical Skills\n\nProgramming Languages: JavaScript, TypeScript\n\nFrontend: React.js, HTML5, CSS3\n\nBackend: Node.js, Express.js\n\nDatabases: MySQL or PostgreSQL, MongoDB\n\nVersion Control: Git (GitHub / GitLab)\n\nAPIs: RESTful API development\n\nBasic Knowledge Of: Authentication, authorization, and security best practices\n\nPreferred / Nice-to-Have Skills\n\nExperience with cloud platforms (AWS, Azure, or GCP)\n\nFamiliarity with Docker and CI/CD pipelines\n\nKnowledge of testing frameworks (Jest, Mocha)\n\nExperience working in Agile/Scrum environments\n\nEducation\n\nBachelor’s degree in Computer Science, Engineering, or a related field (or equivalent practical experience)\n\nSoft Skills\n\nStrong problem-solving abilities\n\nGood communication and teamwork skills\n\nAbility to manage time and prioritize tasks\n\nWillingness to learn new technologies\n\nBenefits & Perks\n\nHealth and medical insurance\n\nFlexible working hours\n\nLearning and development budget\n\nPaid time off and holidays\n\nFriendly and collaborative work culture\n\nApplication Process\n\nInterested candidates can apply by submitting their resume and portfolio (if available). Shortlisted candidates will go through technical interviews and a final HR discussion."
      );
   await page.getByRole("button", { name: "Create Job" }).click();
});
