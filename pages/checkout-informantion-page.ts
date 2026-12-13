import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./base-page";

//@ts-check
export class CheckoutInformationPage extends BasePage {
  //locators
  readonly checkoutInfoPageTitle: Locator;
  readonly firstNameTextBox: Locator;
  readonly lastNameTextBox: Locator;
  readonly ZipPostalCodeTextBox: Locator;
  readonly cancelBtn: Locator;
  readonly continueBtn: Locator;
  readonly errorAlert: Locator;

  //constructor
  constructor(page: Page) {
    super(page);
    this.checkoutInfoPageTitle = this.page.getByTestId("title");
    this.firstNameTextBox = this.page.getByPlaceholder("First Name");
    this.lastNameTextBox = this.page.getByPlaceholder("Last Name");
    this.ZipPostalCodeTextBox = this.page.getByPlaceholder("Zip/Postal Code");
    this.cancelBtn = this.page.getByTestId("cancel");
    this.continueBtn = this.page.getByTestId("continue");
    this.errorAlert = this.page.getByTestId("error");
  }

  //actions
  async goBackToCart() {
    await this.cancelBtn.click();
  }

  async fillFirstName(name: string) {
    await this.firstNameTextBox.fill(name);
  }

  async fillLastName(name: string) {
    await this.lastNameTextBox.fill(name);
  }

  async fillPostalCode(postalcode: string) {
    await this.firstNameTextBox.fill(postalcode);
  }

  async getErrorAlert() {
    return await this.errorAlert.textContent();
  }

  async goToCheckoutOverviewPage() {
    await this.continueBtn.click();
  }
}
