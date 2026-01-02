export class DashboardPage {
   constructor(page) {
      this.page = page;

      // Locators
      this.avatarIcon = this.page.locator(
         "//div[contains(@class, 'MuiAvatar')]"
      );

      this.signOutButton = this.page.getByRole("menuitem", {
         name: "Sign out",
      });

      this.kickOffSourcingButton = this.page.getByRole("button", {
         name: "KICKOFF SOURCING",
      });
   }

   async signOut() {
      await this.avatarIcon.click();
      await this.signOutButton.click();
   }

   async kickoffSourcing() {
      await this.kickOffSourcingButton.click();
   }
}
