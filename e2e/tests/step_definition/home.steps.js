const { createBdd } = require('playwright-bdd');
const { faker } = require('@faker-js/faker');
const { test, expect } = require('../support/fixtures');
const { HomePage } = require('../pages/home.page');

const { Given, When, Then } = createBdd(test);

Given('I am on the Automation Exercise home page', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.goto();
});

Then('the page title should contain {string}', async ({ page }, expectedTitle) => {
  await expect(page).toHaveTitle(new RegExp(expectedTitle));
});

Then(
  'the {string}, {string}, {string} and {string} navigation links should be visible',
  async ({ page }, _home, _products, _cart, _signupLogin) => {
    const homePage = new HomePage(page);
    const links = [
      homePage.header.homeLink,
      homePage.header.productsLink,
      homePage.header.cartLink,
      homePage.header.signupLoginLink,
    ];
    for (const link of links) {
      await expect(link).toBeVisible();
    }
  }
);

When('I subscribe to the newsletter with a valid email address', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.subscribe(faker.internet.email());
});

Then('I should see the subscription success message', async ({ page }) => {
  const homePage = new HomePage(page);
  await expect(homePage.subscribeSuccessMessage).toContainText('successfully subscribed');
});
