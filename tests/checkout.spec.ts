import { test, expect } from "@playwright/test";
import { standardUser } from "../test-data/users";
import { backpack } from "../test-data/products";
import {
  checkoutInfo,
  checkoutErrors,
  orderCompleteMessage,
} from "../test-data/checkout";
import {
  login,
  addProductToCart,
  goToCheckout,
  fillCheckoutInfo,
  goToOverview,
} from "../helpers/actions";

test.describe("E2E-602 Cart and Checkout", () => {
  test("added product appears in cart with correct name and price", async ({
    page,
  }) => {
    await login(page, standardUser);
    await addProductToCart(page, backpack.name);

    await expect(page.getByTestId("shopping-cart-badge")).toHaveText("1");

    await page.getByTestId("shopping-cart-link").click();

    const cartItem = page
      .getByTestId("inventory-item")
      .filter({ hasText: backpack.name });
    await expect(cartItem).toHaveCount(1);
    await expect(cartItem.getByTestId("inventory-item-name")).toHaveText(
      backpack.name,
    );
    await expect(cartItem.getByTestId("inventory-item-price")).toHaveText(
      backpack.price,
    );
  });

  test("checkout requires first name", async ({ page }) => {
    await login(page, standardUser);
    await goToCheckout(page, backpack.name);
    await fillCheckoutInfo(page, { ...checkoutInfo, firstName: "" });

    await expect(page.getByTestId("error")).toHaveText(
      checkoutErrors.firstNameRequired,
    );
    await expect(page.getByTestId("firstName")).toBeVisible();
  });

  test("checkout requires last name", async ({ page }) => {
    await login(page, standardUser);
    await goToCheckout(page, backpack.name);
    await fillCheckoutInfo(page, { ...checkoutInfo, lastName: "" });

    await expect(page.getByTestId("error")).toHaveText(
      checkoutErrors.lastNameRequired,
    );
    await expect(page.getByTestId("firstName")).toBeVisible();
  });

  test("checkout requires zip code", async ({ page }) => {
    await login(page, standardUser);
    await goToCheckout(page, backpack.name);
    await fillCheckoutInfo(page, { ...checkoutInfo, zip: "" });

    await expect(page.getByTestId("error")).toHaveText(
      checkoutErrors.zipRequired,
    );
    await expect(page.getByTestId("firstName")).toBeVisible();
  });

  test("checkout overview shows product, price and item total", async ({
    page,
  }) => {
    await login(page, standardUser);
    await goToOverview(page, backpack.name, checkoutInfo);

    await expect(page.getByTestId("title")).toHaveText("Checkout: Overview");

    const overviewItem = page
      .getByTestId("inventory-item")
      .filter({ hasText: backpack.name });
    await expect(overviewItem).toHaveCount(1);
    await expect(overviewItem.getByTestId("inventory-item-price")).toHaveText(
      backpack.price,
    );
    await expect(page.getByTestId("subtotal-label")).toHaveText(
      `Item total: ${backpack.price}`,
    );
    await expect(page.getByTestId("finish")).toBeVisible();
  });

  test("order can be completed and confirmation is shown", async ({ page }) => {
    await login(page, standardUser);
    await goToOverview(page, backpack.name, checkoutInfo);
    await page.getByTestId("finish").click();

    await expect(page.getByTestId("title")).toHaveText("Checkout: Complete!");
    await expect(page.getByTestId("complete-header")).toHaveText(
      orderCompleteMessage,
    );
    await expect(page.getByTestId("shopping-cart-badge")).toHaveCount(0);
    await expect(page.getByTestId("back-to-products")).toBeVisible();
  });
});
