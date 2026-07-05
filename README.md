# Playwright-BDD E2E Test Automation Framework

## 📌 Overview

End-to-end test automation framework built with **playwright-bdd** (Gherkin `.feature` files compiled into real `@playwright/test` specs) targeting [automationexercise.com](https://automationexercise.com/), a public demo e-commerce site. This is a sibling project to [playwright-cucumber-e2e-framework](https://github.com/christobj/playwright-cucumber-e2e-framework), built with the modern `playwright-bdd` runner instead of classic `@cucumber/cucumber`, to demonstrate both approaches.

## 🛠️ Tech Stack

- **Playwright** (`@playwright/test`) — browser automation and test runner
- **playwright-bdd** — compiles Gherkin `.feature` files into native Playwright tests
- **JavaScript (Node.js)** — test scripting language
- **`@playwright/test`'s own `expect()`** — web-first, auto-retrying assertions
- **ESLint & Prettier** — linting and formatting
- **Husky** — git hooks

## 📁 Project Structure

```
e2e/
  tests/
    components/         # Shared UI components (e.g. header/nav)
    utils/               # Test data generation
    features/            # Gherkin .feature files
    pages/               # Page objects
    step_definition/     # Step definitions (createBdd)
    support/             # Custom fixtures (ad-blocking, cross-step test data)
.github/workflows/       # CI pipeline (GitHub Actions)
.env.example             # Committed template for local .env
playwright.config.js      # defineBddConfig + Playwright projects/reporter config
```

## ⚙️ Installation

```bash
git clone <repo-url>
cd playwright-bdd-e2e-framework
npm install
npx playwright install
cp .env.example .env
npm run prepare   # sets up Husky git hooks
```

## 🚀 Running Tests

```bash
npm test                    # bddgen, then all features, default project (chromium, headless)
npm run test:chromium
npm run test:firefox
npm run test:webkit
npm run test:headed         # headed mode
npm run test:debug          # Playwright inspector
```

Browser selection uses Playwright's native `--project` flag (see `playwright.config.js`) rather than a custom env var — one less moving part than the classic-cucumber sibling repo.

## 🌍 Environment Configuration

Single `.env` file, no multi-brand/multi-market setup, since this targets one public site:

```
BASE_URL=https://automationexercise.com
HEADLESS=true
```

`.env` is gitignored; `.env.example` is committed as the template.

## 📝 Test Reports

Playwright's own HTML reporter — no separate report-generation step needed:

```bash
npm run report:open
```

## ✅ CI/CD (GitHub Actions)

`.github/workflows/e2e-tests.yml` runs the suite on every push/PR to `main`, once daily at 03:00 UTC, and on manual dispatch with a browser choice. The HTML report (with traces and screenshots on failure) is uploaded as a build artifact on every run, pass or fail.

## 🌿 Branching Strategy (GitHub Flow)

- `main` is always in a working, deployable state.
- All work happens on short-lived branches off `main`:
  - `feature/<short-description>` — new tests/functionality
  - `fix/<short-description>` — bug fixes
  - `chore/<short-description>` — tooling/config/docs
- Open a PR into `main`; CI must pass before merging (squash merge recommended).

## 📌 Linting & Formatting

```bash
npm run lint         # check
npm run lint.fix     # auto-fix
npm run format       # check
npm run format.fix    # auto-fix
```

Husky's `pre-commit` hook runs `npm run lint && npm run format` before every commit.

## Notes on locators

All locators here were verified against the live DOM (not assumed), and a couple of site quirks are worth knowing if you extend this suite:

- The "Add to cart" and "Proceed To Checkout" elements are anchors **without** an `href`, so they carry no implicit ARIA `link` role — they're matched with `getByText()`, not `getByRole('link', ...)`.
- Login/signup/account-info/payment fields use `getByTestId()` against the site's own `data-qa` attributes (configured via `use.testIdAttribute` in `playwright.config.js`) rather than `getByLabel()` — several fields have no `<label>` at all (the payment form), and the zipcode field's label actually points at the city input (`for="city"`) on the live site.
- Requests to Google's ad network (`doubleclick.net`, `googlesyndication.com`, etc.) are aborted via a custom `page` fixture in `support/fixtures.js`, since the site's Google Vignette ad otherwise hijacks outbound link clicks mid-test.

Happy Testing! 🚀
