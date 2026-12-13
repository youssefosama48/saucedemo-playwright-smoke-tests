//@ts-check
// Fixtures
export { test, expect } from "./fixtures/custom-fixtures.ts";

// Page Objects

export {
  CartPage,
  CheckoutCompletePage,
  CheckoutInformationPage,
  CheckoutOverviewPage,
  HomePage,
  LoginPage,
} from "./pages/index.ts";

// Helpers Funcutions
export {
  login,
  addProductToCart,
  fillCheckoutInfo,
  goToCheckout,
  goToOverview,
} from "./helpers/actions.ts";

// Test Data - Users
export {
  loginErrors,
  standardUser,
  lockedOutUser,
  invalidPasswordUser,
  emptyUsernameUser,
  emptyPasswordUser,
  invalidCredentials,
} from "./test-data/users.ts";

// Test Data - Products
export { backpack } from "./test-data/products.ts";

// Test Data - Checkout
export { checkoutErrors, checkoutInfo } from "./test-data/checkout.ts";
