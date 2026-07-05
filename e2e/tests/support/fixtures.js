const { test: base } = require('playwright-bdd');
const { expect } = require('@playwright/test');

const AD_NETWORK_PATTERN =
  /doubleclick\.net|googlesyndication\.com|googleadservices\.com|google\.com\/pagead|adservice\.google/i;

const test = base.extend({
  // eslint-disable-next-line no-empty-pattern -- Playwright's fixture signature requires this destructure.
  testData: async ({}, use) => {
    await use({});
  },
  page: async ({ page }, use) => {
    await page.context().route(AD_NETWORK_PATTERN, (route) => route.abort());
    await use(page);
  },
});

module.exports = { test, expect };
