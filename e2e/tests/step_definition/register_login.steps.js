const { createBdd } = require('playwright-bdd');
const { test, expect } = require('../support/fixtures');
const { HomePage } = require('../pages/home.page');
const { LoginPage } = require('../pages/login.page');
const { AccountInformationPage } = require('../pages/account_information.page');
const { generateUser } = require('../utils/data.util');

const { Given, When, Then } = createBdd(test);

async function registerNewUser(page, testData) {
  const homePage = new HomePage(page);
  await homePage.header.goToSignupLogin();

  testData.user = generateUser();
  const loginPage = new LoginPage(page);
  await loginPage.signup(testData.user.name, testData.user.email);

  const accountInfoPage = new AccountInformationPage(page);
  await accountInfoPage.fillAccountInformation(testData.user);
  await accountInfoPage.submit();
  await expect(accountInfoPage.accountCreatedHeading).toBeVisible();
  await accountInfoPage.continueToHome();
}

When('I navigate to the Signup \\/ Login page', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.header.goToSignupLogin();
});

When('I sign up with a new random name and email', async ({ page, testData }) => {
  testData.user = generateUser();
  const loginPage = new LoginPage(page);
  await loginPage.signup(testData.user.name, testData.user.email);
});

When('I fill in the account information and submit', async ({ page, testData }) => {
  const accountInfoPage = new AccountInformationPage(page);
  await accountInfoPage.fillAccountInformation(testData.user);
  await accountInfoPage.submit();
});

Then('my account should be created successfully', async ({ page }) => {
  const accountInfoPage = new AccountInformationPage(page);
  await expect(accountInfoPage.accountCreatedHeading).toContainText('Account Created!');
  await accountInfoPage.continueToHome();
});

Then('I should be logged in', async ({ page }) => {
  const homePage = new HomePage(page);
  await expect(homePage.header.loggedInAsText).toBeVisible();
});

When('I attempt to log in with an invalid email and password', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.login('nonexistent.user@example.com', 'wrongPassword123');
});

Then('I should see a login error message', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await expect(loginPage.loginErrorMessage).toBeVisible();
});

Given('I am logged in as a new user', async ({ page, testData }) => {
  const homePage = new HomePage(page);
  await homePage.goto();
  await registerNewUser(page, testData);
});

When('I log out', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.header.logout();
});

Then('I should see the Signup \\/ Login navigation link again', async ({ page }) => {
  const homePage = new HomePage(page);
  await expect(homePage.header.signupLoginLink).toBeVisible();
});
