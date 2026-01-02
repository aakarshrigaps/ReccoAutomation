import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/login-page";
import { DashboardPage } from "../pages/dashboard-page";

test("Setup - Login with valid credentials", async ({ page }, testInfo) => {
   test.setTimeout(60000);
   const loginPage = new LoginPage(page);
   const dashboardPage = new DashboardPage(page);
   await loginPage.navigate();
   await loginPage.login(process.env.APP_USERNAME, process.env.APP_PASSWORD);
   await page.waitForLoadState("networkidle");
   await expect(page).toHaveURL(/.*sourcing/);
   await expect(dashboardPage.avatarIcon).toBeVisible();

   // Save storage state for reuse in other tests
   const authFile = `auth/${testInfo.project.name.replace('setup-','')}.json`;

   await page.context().storageState({ path: authFile });
});
