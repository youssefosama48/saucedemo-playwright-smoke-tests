import { test, expect } from "@playwright/test";
import {
  standardUser,
  lockedOutUser,
  invalidPasswordUser,
  loginErrors,
} from "../test-data/users";
import { login } from "../helpers/actions";

test.describe("E2E-601 Authentication", () => {
  test("successful login with standard_user", async ({ page }) => {
    await login(page, standardUser);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByTestId("title")).toHaveText("Products");
    await expect(page.getByTestId("inventory-list")).toBeVisible();
  });

  test("locked_out_user is rejected", async ({ page }) => {
    await login(page, lockedOutUser);

    await expect(page.getByTestId("error")).toHaveText(loginErrors.lockedOut);
    await expect(page.getByTestId("login-button")).toBeVisible();
  });

  test("invalid password is rejected", async ({ page }) => {
    await login(page, invalidPasswordUser);

    await expect(page.getByTestId("error")).toHaveText(
      loginErrors.invalidCredentials,
    );
    await expect(page.getByTestId("login-button")).toBeVisible();
  });

  test("username is required", async ({ page }) => {
    await login(page, { username: "", password: standardUser.password });

    await expect(page.getByTestId("error")).toHaveText(
      loginErrors.usernameRequired,
    );
    await expect(page.getByTestId("login-button")).toBeVisible();
  });

  test("password is required", async ({ page }) => {
    await login(page, { username: standardUser.username, password: "" });

    await expect(page.getByTestId("error")).toHaveText(
      loginErrors.passwordRequired,
    );
    await expect(page.getByTestId("login-button")).toBeVisible();
  });

  test("logout returns to login page and blocks direct access", async ({
    page,
  }) => {
    await login(page, standardUser);
    await expect(page.getByTestId("title")).toHaveText("Products");

    await page.getByRole("button", { name: "Open Menu" }).click();
    await page.getByTestId("logout-sidebar-link").click();

    await expect(page.getByTestId("login-button")).toBeVisible();
    await expect(page.getByTestId("username")).toHaveValue("");

    for (const path of ["/inventory.html", "/cart.html"]) {
      await page.goto(path);
      await expect(page.getByTestId("error")).toHaveText(
        loginErrors.accessDenied(path),
      );
      await expect(page.getByTestId("login-button")).toBeVisible();
    }
  });
});
