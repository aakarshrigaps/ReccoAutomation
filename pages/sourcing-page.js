import { expect } from "@playwright/test";

export class SourcingPage {
   constructor(page) {
      this.page = page;

      // Locators
      this.messageArea = page.locator("//textarea[@id='message-input']");

      this.messages = page.locator("//div[contains(@class,'bubble')]");

      this.submitButton = page.locator(
         "//*[@data-testid='SendOutlinedIcon']/parent::button[@type='submit']"
      );

      this.attachmentButton = page.locator(
         "//*[name()='use' and contains(@*, 'paper-clip')]/ancestor::button[@type='submit']"
      );

      this.jobCreatedSuccessMsg = page
         .locator(
            "//div[normalize-space()='Completed executing action for CreateUpdateJobRequirement!']"
         )
         .first();
   }

   async typeMessage(text) {
      await this.messageArea.fill(text);
   }

   async sendMessage(text) {
      await this.typeMessage(text);
      await this.submitButton.click();
   }

   async clickAttachment() {
      await this.attachmentButton.click();
   }

   async getMessageCount() {
      return await this.messages.count();
   }

   async waitForResponse() {
      await this.submitButton.waitFor({ state: "visible" });
      await this.page.waitForTimeout(2000);
   }

   async waitForJobCreation() {
      await expect(this.jobCreatedSuccessMsg).toBeVisible({ timeout: 90000 });
   }

   async getLatestMessageContent() {
      await this.page.waitForSelector("//div[contains(@class,'bubble')]", {
         state: "visible",
      });
      const count = await this.getMessageCount();
      return await this.messages.nth(count - 1).innerText();
   }

   async getLatestAIMessageContent() {
      await this.page.waitForSelector("//div[contains(@class,'bubble')]", {
         state: "visible",
      });
      const count = await this.getMessageCount();
      if (count < 1) return null;

      // AI messages are every odd index starting from 0 (1,3,5,...)
      const latestAIIndex = count % 2 === 0 ? count - 1 : count - 2;
      if (latestAIIndex < 0) return null;

      return await this.messages.nth(latestAIIndex).innerText();
   }

   async createJobWithAIChat(generator) {
      let isChatComplete = false;
      const processedAIIndexes = new Set();

      while (!isChatComplete) {
         const count = await this.getMessageCount();

         // Loop over AI message indices: 1, 3, 5...
         for (let i = 1; i < count; i += 2) {
            if (processedAIIndexes.has(i)) continue; // already responded

            const message = await this.messages.nth(i).innerText();
            const key = generator.getRequestedAttribute(message);

            if (key) {
               const response = generator.getResponseFor(key);
               await this.sendMessage(response);
               processedAIIndexes.add(i);
               // Check if summary was requested to end chat
               if (key === "summary") {
                  isChatComplete = true;
                  break;
               }
            }

            // Wait For Response After Each Message Sent
            await this.waitForResponse();
         }
      }
      await this.waitForJobCreation();
   }
}
