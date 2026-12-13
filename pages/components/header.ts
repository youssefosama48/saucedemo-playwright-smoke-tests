import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "../base-page";

//@ts-check
export class HeaderComponent extends BasePage {
  //locators

  private readonly logo: Locator;
  private readonly shoppingCartIcon: Locator;

  constructor(page: Page) {
    super(page);
    this.logo = this.page.locator('[class="app_logo"]');
    this.shoppingCartIcon = this.page.getByTestId("shopping-cart-link");
  }

  async openShoppingCart() {
    await this.shoppingCartIcon.click();
  }
}
