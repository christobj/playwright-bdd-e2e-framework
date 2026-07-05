const { createBdd } = require('playwright-bdd');
const { test, expect } = require('../support/fixtures');
const { CartPage } = require('../pages/cart.page');
const { CheckoutPage } = require('../pages/checkout.page');

const { When, Then } = createBdd(test);

When('I proceed to checkout', async ({ page }) => {
  const cartPage = new CartPage(page);
  await cartPage.proceedToCheckout();
});

When('I place the order with a comment', async ({ page }) => {
  const checkoutPage = new CheckoutPage(page);
  await checkoutPage.orderCommentTextarea.fill('Please deliver during business hours. Thanks!');
  await checkoutPage.placeOrder();
});

When('I fill in the payment details and confirm payment', async ({ page, testData }) => {
  const checkoutPage = new CheckoutPage(page);
  await checkoutPage.fillPaymentDetails({
    nameOnCard: testData.user.name,
    cardNumber: '4111111111111111',
    cvc: '123',
    expiryMonth: '12',
    expiryYear: '2030',
  });
  await checkoutPage.confirmPayment();
});

Then('my order should be placed successfully', async ({ page }) => {
  const checkoutPage = new CheckoutPage(page);
  await expect(checkoutPage.orderPlacedHeading).toContainText('Order Placed!');
});
