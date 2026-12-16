import { test, expect } from "../fixtures";
import {
  standardUser,
  invalidCredentials,
  loginErrors,
} from "../test-data/users";

test.describe(
  "E2E-601 Authentication",
  {
    tag: "@auth",
    annotation: { type: "ticket", description: "E2E-601 / E2E-702" },
  },
  () => {
    test(
      "successful login with standard_user",
      { tag: "@smoke" },
      async ({ page, loginPage, inventoryPage }) => {
        await loginPage.goto();
        await loginPage.login(standardUser);

        await expect(page).toHaveURL(/inventory\.html/);
        await expect(inventoryPage.title).toHaveText("Products");
        await expect(inventoryPage.inventoryList).toBeVisible();
      },
    );

    for (const credential of invalidCredentials) {
      test(
        `login fails: ${credential.type}`,
        { tag: "@negative" },
        async ({ loginPage }) => {
          await loginPage.goto();
          await loginPage.login(credential);

          await expect(loginPage.errorMessage).toHaveText(credential.expected);
          await expect(loginPage.loginButton).toBeVisible();
        },
      );
    }

    test(
      "logout returns to login page and blocks direct access",
      { tag: "@smoke" },
      async ({ homePage, loginPage }) => {
        await homePage.logout();

        await expect(loginPage.usernameInput).toBeVisible();
        await expect(loginPage.usernameInput).toHaveValue("");
        await expect(loginPage.passwordInput).toBeVisible();
        await expect(loginPage.loginButton).toBeVisible();

        for (const path of ["/inventory.html", "/cart.html"]) {
          await loginPage.goto(path);
          await expect(loginPage.errorMessage).toHaveText(
            loginErrors.accessDenied(path),
          );
          await expect(loginPage.loginButton).toBeVisible();
        }
      },
    );
  },
);
