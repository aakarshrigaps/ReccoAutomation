import { test, expect } from "@playwright/test";
import { DashboardPage } from "../pages/dashboard-page";
import { SourcingPage } from "../pages/sourcing-page";
import { JobDetailsGenerator } from "../test-data/job-details-generator";

test.describe("Create Job Application via Recco AI chat", () => {
   test("Create job application with dynamic job details through AI chat", async ({
      page,
   }) => {
      test.setTimeout(180000);

      const dashboardPage = new DashboardPage(page);
      const sourcingPage = new SourcingPage(page);
      const generator = new JobDetailsGenerator();
      await page.goto("/");
      await dashboardPage.kickoffSourcing();
      await sourcingPage.waitForResponse();
      await sourcingPage.createJobWithAIChat(generator);
   });
});
