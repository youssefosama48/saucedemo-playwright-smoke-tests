//@ts-check
import {
  LoginPage,
  HomePage,
  CartPage,
  CheckoutCompletePage,
  CheckoutInformationPage,
  CheckoutOverviewPage,
} from "../index.ts";
import { type CheckoutInfo } from "../test-data/checkout";
import { type LoginCredentials } from "../test-data/users.ts";

export async function login(
  loginPage: LoginPage,
  loginCredentials: LoginCredentials,
) {
  await loginPage.openWebsite();
  await loginPage.login(loginCredentials.username, loginCredentials.password);
}

export async function addProductToCart(
  homePage: HomePage,
  productName: string,
) {
  await homePage.addProductToCart(productName);
}

export async function goToCheckout(
  homePage: HomePage,
  cartPage: CartPage,
  productName: string,
) {
  await addProductToCart(homePage, productName);
  await cartPage.goToCheckout();
}

export async function fillCheckoutInfo(
  checkoutPage: CheckoutInformationPage,
  info: CheckoutInfo,
) {
  await checkoutPage.fillFirstName(info.firstName);
  await checkoutPage.fillFirstName(info.lastName);
  await checkoutPage.fillFirstName(info.zip);
  await checkoutPage.goToCheckoutOverviewPage();
}

export async function goToOverview(
  checkoutPage: CheckoutInformationPage,
  info: CheckoutInfo,
) {
  await fillCheckoutInfo(checkoutPage, info);
  await checkoutPage.goToCheckoutOverviewPage();
}
