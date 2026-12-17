import { test as base, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";
import { CartPage } from "../pages/CartPage";
import { CheckoutPage } from "../pages/CheckoutPage";
import { standardUser } from "../test-data/users";
import { backpack } from "../test-data/products";

type Fixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  homePage: InventoryPage;
  cartWithAddedProductPage: CartPage;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },

  // Logs in with standardUser and returns the inventory (home) page
  homePage: async ({ loginPage, inventoryPage }, use) => {
    await loginPage.goto();
    await loginPage.login(standardUser);
    await expect(inventoryPage.title).toHaveText("Products");
    await use(inventoryPage);
  },

  // Logs in, adds the backpack, opens the cart and returns the cart page
  cartWithAddedProductPage: async ({ homePage, cartPage }, use) => {
    await homePage.addProductToCart(backpack.name);
    await homePage.openCart();
    await use(cartPage);
  },
});

export { expect };
