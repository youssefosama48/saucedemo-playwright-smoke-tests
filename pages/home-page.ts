import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./base-page";
import { SideMenuComponent } from "./components/side-menu";

export class HomePage extends BasePage {
  readonly url: string = "https://www.saucedemo.com/inventory.html";
  //static components
  readonly menu: SideMenuComponent;

  //locators
  readonly title: Locator;
  readonly productsList: Locator;
  readonly products: Locator;
  readonly productNames: Locator;

  constructor(page: Page) {
    super(page);

    this.menu = new SideMenuComponent(page);

    this.title = this.page.getByTestId("title");
    this.productsList = this.page.getByTestId("inventory-list");
    this.products = this.page.getByTestId("inventory-item");
    this.productNames = this.page.getByTestId("inventory-item-name");
  }

  getProductByName(name: string): Locator {
    return this.products.filter({
      has: this.page.getByText(name, { exact: true }),
    });
  }

  async addProductToCart(name: string) {
    const product = this.getProductByName(name);
    await product.getByRole("button", { name: "Add to cart" }).click();
  }

  async removeProductFromInventory(name: string) {
    const product = this.getProductByName(name);
    await product.getByRole("button", { name: "Remove" }).click();
  }
}
