import { test, expect } from "@playwright/test";

test("Navigation bar links test", async ({ page }) => {
   await page.goto("/");
   await page.getByRole("button", { name: "Analytics" }).click();
   await expect(
      page.getByRole("tab", { name: "Performance Analysis" })
   ).toBeVisible();
   await expect(
      page.getByRole("tab", { name: "Usage Analysis" })
   ).toBeVisible();
   await page.getByRole("button", { name: "SOURCING" }).click();
   await expect(
      page.getByRole("heading", { name: "Let’s Kickstart Your Hiring" })
   ).toBeVisible();
   await page.getByRole("button", { name: "JOBS", exact: true }).click();
   await expect(page.getByText("Jobs", { exact: true })).toBeVisible();
   await page.getByRole("button", { name: "CANDIDATES", exact: true }).click();
   await expect(
      page.getByRole("heading", { name: "Candidates" })
   ).toBeVisible();
   await page.getByRole("button", { name: "BATCHES" }).click();
   await expect(
      page.getByRole("button", { name: "Batch Panel" })
   ).toBeVisible();
   await page.getByRole("button", { name: "MAIL", exact: true }).click();
   await expect(page.getByText("Mailbox", { exact: true })).toBeVisible();
   await page
      .getByRole("button", { name: "CALENDAR 0 upcoming events" })
      .click();
   await expect(page.getByText("Calendars", { exact: true })).toBeVisible();
   await page.getByRole("button", { name: "RECORDINGS" }).click();
   await expect(page.getByText("Recordings", { exact: true })).toBeVisible();
   await page.getByRole("button", { name: "MASS MAILS" }).click();
   await expect(page.getByText("Mass Mails", { exact: true })).toBeVisible();
   await page.getByRole("button", { name: "TEMPLATES" }).click();
   await expect(page.getByText("Templates", { exact: true })).toBeVisible();
   await page.getByRole("button", { name: "HELP CENTER" }).click();
   await expect(page.getByText("How can we help you today?")).toBeVisible();
});
