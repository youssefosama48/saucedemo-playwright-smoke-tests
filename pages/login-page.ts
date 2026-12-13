//@ts-check
import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./base-page.ts";
import { SideMenuComponent } from "./components/side-menu.ts";

export class LoginPage extends BasePage {
  //Components
  readonly menu: SideMenuComponent;
  //Locators
  readonly usernameTextbox: Locator;
  readonly passwordTextbox: Locator;
  readonly loginButton: Locator;
  readonly loginError: Locator;

  //Page constructor
  constructor(page: Page) {
    super(page);

    this.menu = new SideMenuComponent(page);

    this.usernameTextbox = page.getByTestId("username");
    this.passwordTextbox = page.getByTestId("password");
    this.loginButton = page.getByTestId("login-button");
    this.loginError = page.getByTestId("error");
  }

  // Actions
  async enterUsername(username: string) {
    await this.usernameTextbox.fill(username);
  }

  async enterPassword(password: string) {
    await this.passwordTextbox.fill(password);
  }

  async clickLogin() {
    await this.loginButton.click();
  }

  async login(username: string, password: string) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  async getErrorMsg() {
    return await this.loginError.textContent();
  }
}
