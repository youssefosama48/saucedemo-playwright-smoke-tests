# Week 7: Maintainable Playwright Structure for Sauce Demo

Playwright + TypeScript smoke suite for https://www.saucedemo.com/ (fictional demo data only).

## Requirements

- Node.js 26.13.0, npm 12.2.3

## Setup

```bash
npm install
npx playwright install chromium firefox
```

## Run

```bash
npm test                 # Chromium + Firefox
npm run test:chromium
npm run test:firefox
npm run test:smoke       # only @smoke tests
npm run test:1worker     # 1 worker
npm run test:3workers    # 3 workers
npm run report           # open HTML report
```

Run by tag:

```bash
npx playwright test --grep @auth
npx playwright test --grep @cart
npx playwright test --grep @checkout
npx playwright test --grep @negative
```

## Structure: before and after

```
BEFORE (Week 6)                AFTER (Week 7)
tests/                         tests/
  auth.spec.ts                   login.spec.ts      auth + data-driven negative login
  checkout.spec.ts               cart.spec.ts       cart operations
helpers/                         checkout.spec.ts   checkout flow + data-driven required info
  actions.ts                   pages/
test-data/                       BasePage.ts        header, cart badge, logout
  users.ts                       LoginPage.ts
  products.ts                    InventoryPage.ts
  checkout.ts                    CartPage.ts
                                 CheckoutPage.ts
                               fixtures/
                                 index.ts           page fixtures + homePage
                               test-data/           typed data (users, products, checkout)
```

## Design

- **Page Objects:** locators and actions live in `pages/`. Tests contain the assertions.
- **Fixtures:** each page object is a fixture. `homePage` logs in with `standard_user` and returns `InventoryPage`.
- **Data-driven:** negative login (`invalidCredentials`) and checkout required fields (`requiredFieldCases`) loop over typed data arrays.
- **Isolation:** every test has its own browser context, logs in itself, and uses no shared mutable state.
- **Tags:** `@smoke`, `@auth`, `@cart`, `@checkout`, `@negative`. Annotation `ticket` links tests to the assignment IDs.

## Trade-offs

- `homePage` fixture asserts the `Products` title. This is the one exception to "assertions in tests": it confirms the login setup worked so later failures are not misleading.
- Login through the UI in each test (simple, independent) .
- One `CheckoutPage` class covers info, overview and complete steps because they are one flow.
- Test data stays in plain typed `.ts` files, not factories.

## Test scenarios (18 per browser)

| Spec     | Scenario                                                                              |
| -------- | ------------------------------------------------------------------------------------- |
| login    | Successful login                                                                      |
| login    | Fails: locked account, invalid password, unknown user, empty password, empty username |
| login    | Logout and blocked direct URL access                                                  |
| cart     | Remove product from cart                                                              |
| cart     | Add to cart button returns after removal                                              |
| cart     | Multiple products: badge, names, prices                                               |
| checkout | Cart line name and price                                                              |
| checkout | Required fields: first name, last name, zip                                           |
| checkout | Cancel returns to cart                                                                |
| checkout | Overview content and item total                                                       |
| checkout | Total equals item total plus tax                                                      |
| checkout | Order completion confirmation                                                         |

## Evidence

See `docs/test-execution-report.md`.

## Review summary

- Refactored the Week 6 suite to POM + fixtures + data-driven tests with no reduced coverage.
- Added unknown-user login case, cancel checkout, and overview total tests.
- Verified with 1 and 3 workers.
- No reports or secrets committed (`.gitignore`).
