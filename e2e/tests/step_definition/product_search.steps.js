const { createBdd } = require('playwright-bdd');
const { test, expect } = require('../support/fixtures');
const { ProductsPage } = require('../pages/products.page');

const { Given, When, Then } = createBdd(test);

Given('I navigate to the Products page', async ({ page }) => {
  const productsPage = new ProductsPage(page);
  await productsPage.goto();
});

When('I search for the product {string}', async ({ page, testData }, keyword) => {
  testData.searchTerm = keyword;
  const productsPage = new ProductsPage(page);
  await productsPage.search(keyword);
});

Then('the {string} heading should be visible', async ({ page }, headingText) => {
  const productsPage = new ProductsPage(page);
  await expect(productsPage.searchedProductsHeading).toContainText(headingText);
});

Then('at least one displayed product should relate to {string}', async ({ page }, keyword) => {
  const productsPage = new ProductsPage(page);
  const names = await productsPage.productNames.allTextContents();
  expect(names.length).toBeGreaterThan(0);
  const matches = names.some((name) => name.toLowerCase().includes(keyword.toLowerCase()));
  expect(matches).toBe(true);
});

When('I view the first product in the list', async ({ page }) => {
  const productsPage = new ProductsPage(page);
  await productsPage.viewFirstProduct();
});

Then('I should be taken to the product details page', async ({ page }) => {
  await expect(page).toHaveURL(/\/product_details\//);
});
