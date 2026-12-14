import { Page, Locator } from "@playwright/test";

export class BasePage {
  public readonly title: Locator;
  public readonly cartLink: Locator;
  public readonly cartBadge: Locator;
  public readonly menuButton: Locator;
  public readonly logoutLink: Locator;

  constructor(protected readonly page: Page) {
    this.title = page.getByTestId("title");
    this.cartLink = page.getByTestId("shopping-cart-link");
    this.cartBadge = page.getByTestId("shopping-cart-badge");
    this.menuButton = page.getByRole("button", { name: "Open Menu" });
    this.logoutLink = page.getByTestId("logout-sidebar-link");
  }

  async openCart() {
    await this.cartLink.click();
  }

  async logout() {
    await this.menuButton.click();
    await this.logoutLink.click();
  }
}
