import { test, expect, LoginPage } from "../index.ts";
import {
  login,
  standardUser,
  lockedOutUser,
  loginErrors,
  invalidPasswordUser,
  invalidCredentials,
} from "../index.ts";
import { paths } from "../test-data/products.ts";

test.beforeEach("Opening the website", async ({ page }) => {
  await page.goto("/");
});

test.describe("E2E-601 Authentication", () => {

  test("successful login with standard_user", async ({
    loginPage,
    homePage,
  }) => {
    await login(loginPage, standardUser);

    await expect(homePage.url).toContain("/inventory");
    await expect(homePage.title).toHaveText("Products");
    await expect(homePage.productsList).toBeVisible();
    await expect(homePage.productsList).not.toBeEmpty();
  });

  test("logout returns to login page and blocks direct access", async ({
    loginPage,
    homePage,
  }) => {
    await login(loginPage, standardUser);
    await expect(homePage.title).toHaveText("Products");

    await homePage.menu.logout();

    await expect(loginPage.loginButton).toBeVisible();
    await expect(loginPage.usernameTextbox).toHaveValue("");

    for (const path of paths) {
      await loginPage.navigateTo(path);
      await expect(loginPage.loginError).toHaveText(
        loginErrors.accessDenied(path),
      );
      await expect(loginPage.usernameTextbox).toBeVisible();
      await expect(loginPage.passwordTextbox).toBeVisible();
      await expect(loginPage.loginButton).toBeVisible();
    }
  });
});

test.describe("Parameterized tests for invalid login scenarios", () => {
  invalidCredentials.forEach(({ type, username, password, expected }) => {
    test(`Invalid login with ${type}`, async ({ loginPage }) => {
      await loginPage.login(username, password);

      await expect(loginPage.loginError).toHaveText(expected);
      await expect(loginPage.usernameTextbox).toBeVisible();
      await expect(loginPage.passwordTextbox).toBeVisible();
      await expect(loginPage.loginButton).toBeVisible();
    });
  });
});
