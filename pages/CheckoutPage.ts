import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CheckoutPage extends BasePage {
  public readonly firstNameInput: Locator;
  public readonly lastNameInput: Locator;
  public readonly postalCodeInput: Locator;
  public readonly continueButton: Locator;
  public readonly errorMessage: Locator;
  public readonly subtotalLabel: Locator;
  public readonly finishButton: Locator;
  public readonly completeHeader: Locator;
  public readonly backToProductsButton: Locator;
  public readonly cancelButton: Locator;
  public readonly taxLabel: Locator;
  public readonly totalLabel: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.getByTestId("firstName");
    this.lastNameInput = page.getByTestId("lastName");
    this.postalCodeInput = page.getByTestId("postalCode");
    this.continueButton = page.getByTestId("continue");
    this.errorMessage = page.getByTestId("error");
    this.subtotalLabel = page.getByTestId("subtotal-label");
    this.finishButton = page.getByTestId("finish");
    this.completeHeader = page.getByTestId("complete-header");
    this.backToProductsButton = page.getByTestId("back-to-products");
    this.cancelButton = page.getByTestId("cancel");
    this.taxLabel = page.getByTestId("tax-label");
    this.totalLabel = page.getByTestId("total-label");
  }

  getItem(productName: string): Locator {
    return this.page
      .getByTestId("inventory-item")
      .filter({ hasText: productName });
  }

  async fillInfo(info: { firstName: string; lastName: string; zip: string }) {
    await this.firstNameInput.fill(info.firstName);
    await this.lastNameInput.fill(info.lastName);
    await this.postalCodeInput.fill(info.zip);
    await this.continueButton.click();
  }

  async finish() {
    await this.finishButton.click();
  }

  async cancel() {
    await this.cancelButton.click();
  }
}
