import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./base-page";

//@ts-check
export class CheckoutCompletePage extends BasePage {
  //locators
  readonly title: Locator;
  readonly confirmationMsg: Locator;
  readonly backHomeBtn: Locator;
  readonly generatePDFBtn: Locator;

  constructor(page: Page) {
    super(page);
    this.title = this.page.getByText("Checkout: Overview");
    this.confirmationMsg = this.page.locator('[data-test="complete-header"]');
    this.backHomeBtn = this.page.getByText("Back Home");
    this.generatePDFBtn = this.page.getByText("Generate PDF order");
  }

  //page interactions
  async getConfirmationMessage() {
    return await this.confirmationMsg.textContent();
  }

  async backToHomePage() {
    await this.backHomeBtn.click();
  }
}
