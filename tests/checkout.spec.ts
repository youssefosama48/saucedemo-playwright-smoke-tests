import { test, expect } from "../fixtures";
import { backpack } from "../test-data/products";
import {
  validCheckoutInfo,
  requiredFieldCases,
  orderCompleteMessage,
} from "../test-data/checkout";

test.describe(
  "E2E-602 Cart and Checkout",
  {
    tag: "@checkout",
    annotation: { type: "ticket", description: "E2E-602" },
  },
  () => {
    test(
      "added product appears in cart with correct name and price",
      { tag: ["@smoke", "@cart"] },
      async ({ homePage, cartPage }) => {
        await homePage.addProductToCart(backpack.name);
        await expect(homePage.cartBadge).toHaveText("1");

        await homePage.openCart();

        const cartItem = cartPage.getItem(backpack.name);
        await expect(cartItem).toHaveCount(1);
        await expect(cartItem.getByTestId("inventory-item-name")).toHaveText(
          backpack.name,
        );
        await expect(cartItem.getByTestId("inventory-item-price")).toHaveText(
          backpack.price,
        );
      },
    );

    for (const info of requiredFieldCases) {
      test(
        `checkout requires: ${info.type}`,
        { tag: "@negative" },
        async ({ homePage, cartPage, checkoutPage }) => {
          await homePage.addProductToCart(backpack.name);
          await homePage.openCart();
          await cartPage.checkout();
          await checkoutPage.fillInfo(info);

          await expect(checkoutPage.errorMessage).toHaveText(info.expected!);
          await expect(checkoutPage.firstNameInput).toBeVisible();
        },
      );
    }

    test("cancel checkout returns to the cart with the product kept", async ({
      homePage,
      cartPage,
      checkoutPage,
    }) => {
      await homePage.addProductToCart(backpack.name);
      await homePage.openCart();
      await cartPage.checkout();
      await checkoutPage.cancel();

      await expect(cartPage.title).toHaveText("Your Cart");
      await expect(cartPage.getItem(backpack.name)).toHaveCount(1);
      await expect(cartPage.cartBadge).toHaveText("1");
    });

    test(
      "checkout overview shows product, price and item total",
      { tag: "@smoke" },
      async ({ homePage, cartPage, checkoutPage }) => {
        await homePage.addProductToCart(backpack.name);
        await homePage.openCart();
        await cartPage.checkout();
        await checkoutPage.fillInfo(validCheckoutInfo);

        await expect(checkoutPage.title).toHaveText("Checkout: Overview");

        const overviewItem = checkoutPage.getItem(backpack.name);
        await expect(overviewItem).toHaveCount(1);
        await expect(
          overviewItem.getByTestId("inventory-item-price"),
        ).toHaveText(backpack.price);
        await expect(checkoutPage.subtotalLabel).toHaveText(
          `Item total: ${backpack.price}`,
        );
        await expect(checkoutPage.finishButton).toBeVisible();
      },
    );

    test("overview total equals item total plus tax", async ({
      homePage,
      cartPage,
      checkoutPage,
    }) => {
      await homePage.addProductToCart(backpack.name);
      await homePage.openCart();
      await cartPage.checkout();
      await checkoutPage.fillInfo(validCheckoutInfo);

      await expect(checkoutPage.taxLabel).toHaveText(/^Tax: \$\d+\.\d{2}$/);

      const toNumber = (text: string | null) =>
        Number((text ?? "").replace(/[^0-9.]/g, ""));
      const itemTotal = toNumber(
        await checkoutPage.subtotalLabel.textContent(),
      );
      const tax = toNumber(await checkoutPage.taxLabel.textContent());

      await expect(checkoutPage.totalLabel).toHaveText(
        `Total: $${(itemTotal + tax).toFixed(2)}`,
      );
    });

    test(
      "order can be completed and confirmation is shown",
      { tag: "@smoke" },
      async ({ homePage, cartPage, checkoutPage }) => {
        await homePage.addProductToCart(backpack.name);
        await homePage.openCart();
        await cartPage.checkout();
        await checkoutPage.fillInfo(validCheckoutInfo);
        await checkoutPage.finish();

        await expect(checkoutPage.title).toHaveText("Checkout: Complete!");
        await expect(checkoutPage.completeHeader).toHaveText(
          orderCompleteMessage,
        );
        await expect(checkoutPage.cartBadge).toHaveCount(0);
        await expect(checkoutPage.backToProductsButton).toBeVisible();
      },
    );
  },
);
