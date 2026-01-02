import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/login-page";
import { DashboardPage } from "../pages/dashboard-page";

test("Login Page - Valid Credentials", async ({ page }) => {
   test.setTimeout(60000);
   const loginPage = new LoginPage(page);
   const dashboardPage = new DashboardPage(page);
   await loginPage.navigate();
   await loginPage.login(process.env.APP_USERNAME, process.env.APP_PASSWORD);
   await page.waitForLoadState("networkidle");
   await expect(page).toHaveURL(/.*sourcing/);
   await expect(dashboardPage.avatarIcon).toBeVisible();
});

test("Login Page - Invalid Credentials", async ({ page }) => {
   test.setTimeout(60000);
   const loginPage = new LoginPage(page);
   await loginPage.navigate();
   await loginPage.login("invalid@example.com", "invalidpassword");
   await expect(page.locator(loginPage.errorMessage)).toBeVisible();
});

test("Login and Logout flow", async ({ page }) => {
   test.setTimeout(60000);
   const loginPage = new LoginPage(page);
   const dashboardPage = new DashboardPage(page);
   await loginPage.navigate();
   await loginPage.login(process.env.APP_USERNAME, process.env.APP_PASSWORD);
   await page.waitForLoadState("networkidle");
   await expect(page).toHaveURL(/.*sourcing/);
   await dashboardPage.signOut();
   await page.waitForURL(/.*reccopilot.com/);
});
