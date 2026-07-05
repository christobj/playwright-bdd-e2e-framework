require('dotenv/config');
const { defineConfig, devices } = require('@playwright/test');
const { defineBddConfig } = require('playwright-bdd');

const testDir = defineBddConfig({
  features: 'e2e/tests/features/**/*.feature',
  steps: ['e2e/tests/step_definition/**/*.js', 'e2e/tests/support/fixtures.js'],
});

module.exports = defineConfig({
  testDir,
  retries: 1,
  reporter: 'html',
  use: {
    baseURL: process.env.BASE_URL || 'https://automationexercise.com',
    headless: process.env.HEADLESS !== 'false',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    // The site exposes its own test hooks via data-qa; use them as the getByTestId() attribute.
    testIdAttribute: 'data-qa',
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        launchOptions: { args: ['--disable-blink-features=AutomationControlled'] },
      },
    },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
