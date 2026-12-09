import { Page } from "@playwright/test";

export async function login(
  page: Page,
  user: { username: string; password: string },
) {
  await page.goto("/");
  await page.getByTestId("username").fill(user.username);
  await page.getByTestId("password").fill(user.password);
  await page.getByTestId("login-button").click();
}

export async function addProductToCart(page: Page, productName: string) {
  await page
    .getByTestId("inventory-item")
    .filter({ hasText: productName })
    .getByRole("button", { name: "Add to cart" })
    .click();
}

export async function goToCheckout(page: Page, productName: string) {
  await addProductToCart(page, productName);
  await page.getByTestId("shopping-cart-link").click();
  await page.getByTestId("checkout").click();
}

export async function fillCheckoutInfo(
  page: Page,
  info: { firstName: string; lastName: string; zip: string },
) {
  await page.getByTestId("firstName").fill(info.firstName);
  await page.getByTestId("lastName").fill(info.lastName);
  await page.getByTestId("postalCode").fill(info.zip);
  await page.getByTestId("continue").click();
}

export async function goToOverview(
  page: Page,
  productName: string,
  info: { firstName: string; lastName: string; zip: string },
) {
  await goToCheckout(page, productName);
  await fillCheckoutInfo(page, info);
}
