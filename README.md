# Week 6: Playwright Smoke Tests for Sauce Demo

Playwright + TypeScript smoke regression for https://www.saucedemo.com/ (fictional demo data only).

## Requirements

- Node.js 26.13.0
- npm 11.20.0

## Setup

```bash
npm install
npx playwright install chromium firefox
```

## Run

```bash
npm test                 # Chromium + Firefox
npm run test:chromium    # Chromium only
npm run test:firefox     # Firefox only
npm run report           # open the HTML report
```

Run a single file:

```bash
npx playwright test tests/auth.spec.ts
npx playwright test tests/checkout.spec.ts
```

## Regression execution (E2E-603)

Run the full suite twice. Each test uses a fresh browser context.

```bash
npm test
npm test
```

Record the results in `docs/test-execution-report.md`.

## Configuration

- Browsers: Chromium and Firefox
- Reporter: HTML (`playwright-report/`)
- Trace: `on-first-retry` (retries: 1)
- Base URL: https://www.saucedemo.com

## Structure

```
tests/
  auth.spec.ts        E2E-601 Authentication
  checkout.spec.ts    E2E-602 Cart and checkout
test-data/            users, products, checkout data
helpers/actions.ts    login, add to cart, checkout helpers
docs/test-execution-report.md
```

## Test scenarios

| ID      | Scenario                             |
| ------- | ------------------------------------ |
| E2E-601 | Successful login                     |
| E2E-601 | Locked-out user rejected             |
| E2E-601 | Invalid password rejected            |
| E2E-601 | Username required                    |
| E2E-601 | Password required                    |
| E2E-601 | Logout and blocked direct URL access |
| E2E-602 | Cart line name and price             |
| E2E-602 | Checkout requires first name         |
| E2E-602 | Checkout requires last name          |
| E2E-602 | Checkout requires zip code           |
| E2E-602 | Checkout overview content            |
| E2E-602 | Order completion confirmation        |

## Known limitations

- Tests depend on the public Sauce Demo site being available.

