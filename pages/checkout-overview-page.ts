import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./base-page";
import { HomePage } from "./home-page";

//@ts-check
export class CheckoutOverviewPage extends BasePage {
  //locators
  readonly title: Locator;
  readonly itemName: Locator;
  readonly quantity: Locator;
  readonly itemPrice: Locator;
  readonly SubTotalPrice: Locator;
  readonly cancelBtn: Locator;
  readonly finishBtn: Locator;

  //constructor
  constructor(page: Page) {
    super(page);
    this.title = this.page.getByText("Checkout: Overview");
    this.itemName = this.page.getByTestId("inventory-item-name");
    this.quantity = this.page.getByTestId("item-quantity");
    this.itemPrice = this.page.locator('[class="inventory_item_price"]');
    this.SubTotalPrice = this.page.locator('[data-test="subtotal-label"]');
    this.cancelBtn = this.page.getByRole("button", { name: "Cancel" });
    this.finishBtn = this.page.getByRole("button", { name: "Finish" });
  }

  //actions
  async getSubtotal() {
    return await this.SubTotalPrice.textContent();
  }

  async completeOrder() {
    await this.finishBtn.click();
  }

  async getPageTitle() {
    return await this.title.textContent();
  }

  async cancelOrder() {
    await await this.cancelBtn.click();
  }
}
