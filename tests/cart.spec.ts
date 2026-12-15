import { test, expect } from "../fixtures";
import { sampleProduct, bikeLight } from "../test-data/products";

test.describe("Cart operations", () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.addProductToCart(sampleProduct.name);
    await homePage.openCart();
  });

  test("removed product disappears from the cart", async ({ cartPage }) => {
    await expect(cartPage.getItem(sampleProduct.name)).toHaveCount(1);

    await cartPage.removeProduct(sampleProduct.name);

    await expect(cartPage.getItem(sampleProduct.name)).toHaveCount(0);
    await expect(cartPage.cartBadge).toHaveCount(0);
  });

  test("inventory shows Add to cart again after removing the product", async ({
    homePage,
    cartPage,
  }) => {
    await cartPage.removeProduct(sampleProduct.name);
    await cartPage.continueShopping();

    await expect(homePage.getAddToCartButton(sampleProduct.name)).toBeVisible();
    await expect(
      homePage.getRemoveButton(sampleProduct.name),
    ).not.toBeVisible();
    await expect(homePage.cartBadge).not.toBeVisible();
  });
});

test.describe("Cart with multiple products", () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.addProductToCart(sampleProduct.name);
    await homePage.addProductToCart(bikeLight.name);
    await homePage.openCart();
  });

  test("cart shows both products with correct badge, names and prices", async ({
    cartPage,
  }) => {
    await expect(cartPage.cartBadge).toHaveText("2");

    for (const product of [sampleProduct, bikeLight]) {
      const cartItem = cartPage.getItem(product.name);
      await expect(cartItem).toHaveCount(1);
      await expect(cartItem.getByTestId("inventory-item-name")).toHaveText(
        product.name,
      );
      await expect(cartItem.getByTestId("inventory-item-price")).toHaveText(
        product.price,
      );
    }
  });
});
