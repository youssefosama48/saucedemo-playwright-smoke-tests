import { type Page, type Locator } from "@playwright/test";
import { BasePage } from "../base-page";

//@ts-check
export class SideMenuComponent extends BasePage {
  //locators
  private readonly sideMenuBtn: Locator;
  private readonly logoutLink: Locator;

  constructor(page: Page) {
    super(page);
    this.sideMenuBtn = this.page.getByRole("button", {name: 'Open Menu'});
    this.logoutLink = this.page.getByText("Logout");
  }

  //actions
  async openSideMenu() {
    await this.sideMenuBtn.click();
  }

  async logout() {
    await this.openSideMenu();
    await this.logoutLink.click();
  }
}
