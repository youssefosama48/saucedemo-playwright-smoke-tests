//@ts-check
import { type Locator, type Page } from "@playwright/test";

export class BasePage {
  constructor(protected page: Page) {}

  async navigateTo(path: string) {
    await this.page.goto(path);
  }

  async getPageUrl() {
    return await this.page.url();
  }

  async openWebsite() {
    await this.page.goto("/");
  }

  //Shared Assertion


}
