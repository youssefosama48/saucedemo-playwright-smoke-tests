import { Locator, Page } from "@playwright/test";
import { BasePage } from "./base-page";
import { HomePage } from "./home-page";
import { CheckoutInformationPage } from "./checkout-informantion-page";

//@ts-check
export class CartPage extends BasePage {
  // locators
  readonly shoppingCartContainer: Locator;
  readonly cartPageTitle: Locator;
  readonly cartList: Locator;
  readonly cartQuantity: Locator;
  readonly cartItem: Locator;
  readonly removeBtn: Locator;
  readonly continueShoppingBtn: Locator;
  readonly checkoutBtn: Locator;

  constructor(page: Page) {
    super(page);
    this.shoppingCartContainer = this.page.locator(
      "id=shopping_cart_container",
    );
    this.cartPageTitle = this.page.getByTestId("title");
    this.cartList = this.page.getByTestId("cart-list");
    this.cartQuantity = this.page.locator('[class="cart_quantity"]');
    this.cartItem = this.page.locator(".cart_item");
    this.removeBtn = this.page.getByRole("button", { name: "Remove" });
    this.continueShoppingBtn = this.page.getByRole("button", {
      name: "Continue Shopping",
    });
    this.checkoutBtn = this.page.getByText("Checkout");
  }

  //actions
  async getCartTitle() {
    return await this.cartPageTitle.textContent();
  }

  async goBackToShopping() {
    await this.continueShoppingBtn.click();
  }

  async goToCheckout() {
    await this.checkoutBtn.click();
  }
}
