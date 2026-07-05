const { createBdd } = require('playwright-bdd');
const { test, expect } = require('../support/fixtures');
const { ProductsPage } = require('../pages/products.page');
const { CartPage } = require('../pages/cart.page');

const { Given, When, Then } = createBdd(test);

async function addFirstProductToCart(page, testData) {
  const productsPage = new ProductsPage(page);
  testData.productName = (await productsPage.productNames.first().textContent()).trim();
  await productsPage.addFirstProductToCart();
  await expect(productsPage.continueShoppingButton).toBeVisible();
  await productsPage.continueShoppingButton.click();
}

When('I add the first product to the cart', async ({ page, testData }) => {
  await addFirstProductToCart(page, testData);
});

Given('I have added the first product to the cart', async ({ page, testData }) => {
  await addFirstProductToCart(page, testData);
});

When('I view the cart', async ({ page }) => {
  const cartPage = new CartPage(page);
  await cartPage.goto();
});

Then('the cart should contain {int} product', async ({ page }, expectedCount) => {
  const cartPage = new CartPage(page);
  await expect(cartPage.cartRows).toHaveCount(expectedCount);
});

When('I remove that product from the cart', async ({ page, testData }) => {
  const cartPage = new CartPage(page);
  await cartPage.removeProduct(testData.productName);
  await expect(cartPage.rowByProductName(testData.productName)).toHaveCount(0);
});

Then('the cart should be empty', async ({ page }) => {
  const cartPage = new CartPage(page);
  await expect(cartPage.cartRows).toHaveCount(0);
});
