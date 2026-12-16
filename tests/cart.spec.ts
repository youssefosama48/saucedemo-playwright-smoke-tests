import { test, expect } from "../fixtures";
import { backpack, bikeLight } from "../test-data/products";

test.describe(
  "Cart operations",
  {
    tag: "@cart",
    annotation: { type: "ticket", description: "E2E-602 / Task 5" },
  },
  () => {
    test.beforeEach(async ({ homePage }) => {
      await homePage.addProductToCart(backpack.name);
      await homePage.openCart();
    });

    test(
      "removed product disappears from the cart",
      { tag: "@smoke" },
      async ({ cartPage }) => {
        await expect(cartPage.getItem(backpack.name)).toHaveCount(1);

        await cartPage.removeProduct(backpack.name);

        await expect(cartPage.getItem(backpack.name)).toHaveCount(0);
        await expect(cartPage.cartBadge).toHaveCount(0);
      },
    );

    test("inventory shows Add to cart again after removing the product", async ({
      homePage,
      cartPage,
    }) => {
      await cartPage.removeProduct(backpack.name);
      await cartPage.continueShopping();

      await expect(homePage.getAddToCartButton(backpack.name)).toBeVisible();
      await expect(homePage.getRemoveButton(backpack.name)).toHaveCount(0);
    });
  },
);

test.describe(
  "Cart with multiple products",
  {
    tag: "@cart",
    annotation: { type: "ticket", description: "E2E-602 / Task 5" },
  },
  () => {
    test.beforeEach(async ({ homePage }) => {
      await homePage.addProductToCart(backpack.name);
      await homePage.addProductToCart(bikeLight.name);
      await homePage.openCart();
    });

    test(
      "cart shows both products with correct badge, names and prices",
      { tag: "@smoke" },
      async ({ cartPage }) => {
        await expect(cartPage.cartBadge).toHaveText("2");

        for (const product of [backpack, bikeLight]) {
          const cartItem = cartPage.getItem(product.name);
          await expect(cartItem).toHaveCount(1);
          await expect(cartItem.getByTestId("inventory-item-name")).toHaveText(
            product.name,
          );
          await expect(cartItem.getByTestId("inventory-item-price")).toHaveText(
            product.price,
          );
        }
      },
    );
  },
);
