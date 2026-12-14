import { test, expect } from "../fixtures";
import { sampleProduct } from "../test-data/products";
import {
  validCheckoutInfo,
  requiredFieldCases,
  orderCompleteMessage,
} from "../test-data/checkout";

test.describe("E2E-602 Cart and Checkout", () => {
  test("added product appears in cart with correct name and price", async ({
    homePage,
    cartPage,
  }) => {
    await homePage.addProductToCart(sampleProduct.name);
    await expect(homePage.cartBadge).toHaveText("1");

    await homePage.openCart();

    const cartItem = cartPage.getItem(sampleProduct.name);
    await expect(cartItem).toHaveCount(1);
    await expect(cartItem.getByTestId("inventory-item-name")).toHaveText(
      sampleProduct.name,
    );
    await expect(cartItem.getByTestId("inventory-item-price")).toHaveText(
      sampleProduct.price,
    );
  });

  for (const info of requiredFieldCases) {
    test(`checkout requires: ${info.type}`, async ({
      homePage,
      cartPage,
      checkoutPage,
    }) => {
      await homePage.addProductToCart(sampleProduct.name);
      await homePage.openCart();
      await cartPage.checkout();
      await checkoutPage.fillInfo(info);

      await expect(checkoutPage.errorMessage).toHaveText(info.expected!);
      await expect(checkoutPage.firstNameInput).toBeVisible();
    });
  }

  test("checkout overview shows product, price and item total", async ({
    homePage,
    cartPage,
    checkoutPage,
  }) => {
    await homePage.addProductToCart(sampleProduct.name);
    await homePage.openCart();
    await cartPage.checkout();
    await checkoutPage.fillInfo(validCheckoutInfo);

    await expect(checkoutPage.title).toHaveText("Checkout: Overview");

    const overviewItem = checkoutPage.getItem(sampleProduct.name);
    await expect(overviewItem).toHaveCount(1);
    await expect(overviewItem.getByTestId("inventory-item-price")).toHaveText(
      sampleProduct.price,
    );
    await expect(checkoutPage.subtotalLabel).toHaveText(
      `Item total: ${sampleProduct.price}`,
    );
    await expect(checkoutPage.finishButton).toBeVisible();
  });

  test("order can be completed and confirmation is shown", async ({
    homePage,
    cartPage,
    checkoutPage,
  }) => {
    await homePage.addProductToCart(sampleProduct.name);
    await homePage.openCart();
    await cartPage.checkout();
    await checkoutPage.fillInfo(validCheckoutInfo);
    await checkoutPage.finish();

    await expect(checkoutPage.title).toHaveText("Checkout: Complete!");
    await expect(checkoutPage.completeHeader).toHaveText(orderCompleteMessage);
    await expect(checkoutPage.cartBadge).toHaveCount(0);
    await expect(checkoutPage.backToProductsButton).toBeVisible();
  });
});
