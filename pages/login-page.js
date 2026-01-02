export class LoginPage {
  constructor(page) {
    this.page = page;

    this.usernameInput = page.getByRole('textbox', { name: 'Email Address' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.loginButton = page.getByRole("button", { name: "Sign in" });
    this.errorMessagePageLevel = page.locator(".error.pageLevel");
  }

  async navigate() {
    await this.page.goto(process.env.LOGIN_URL);
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
