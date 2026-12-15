import { Page, Locator } from "@playwright/test";

export class LoginPage {
  public readonly usernameInput: Locator;
  public readonly passwordInput: Locator;
  public readonly loginButton: Locator;
  public readonly errorMessage: Locator;

  constructor(private readonly page: Page) {
    this.usernameInput = page.getByTestId("username");
    this.passwordInput = page.getByTestId("password");
    this.loginButton = page.getByTestId("login-button");
    this.errorMessage = page.getByTestId("error");
  }

  async goto(path = "/") {
    await this.page.goto(path);
  }

  async fillUsername(usrname: string) {
    await this.usernameInput.fill(usrname);
  }
  async fillPassword(pass: string) {
    await this.passwordInput.fill(pass);
  }
  async clickLogin() {
    await this.loginButton.click();
  }

  async login(user: { username: string; password: string }) {
    await this.fillUsername(user.username);
    await this.fillPassword(user.password);
    await this.clickLogin();
  }

  async getErrorMsg() {
    return await this.errorMessage.textContent();
  }
}
