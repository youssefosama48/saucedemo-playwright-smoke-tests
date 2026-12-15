import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class InventoryPage extends BasePage {
  public readonly inventoryList: Locator;

  constructor(page: Page) {
    super(page);
    this.inventoryList = page.getByTestId("inventory-list");
  }

  getItem(productName: string): Locator {
    return this.page
      .getByTestId("inventory-item")
      .filter({ hasText: productName });
  }

  getAddToCartButton(productName: string): Locator {
    return this.getItem(productName).getByRole("button", {
      name: "Add to cart",
    });
  }

  getRemoveButton(productName: string): Locator {
    return this.getItem(productName).getByRole("button", { name: "Remove" });
  }

  async addProductToCart(productName: string) {
    await this.getItem(productName)
      .getByRole("button", { name: "Add to cart" })
      .click();
  }
}
