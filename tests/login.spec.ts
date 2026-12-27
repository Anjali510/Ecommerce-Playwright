import { test, expect } from '../fixtures/testFixture';
import users from '../utils/testData';

test.describe('Login Module', () => {
  test('TC_LOGIN_001 - Valid login', async ({ loginPage, productPage }) => {
    await loginPage.openLoginPage();
    await loginPage.login(users.validUser.username, users.validUser.password);
    await expect(productPage.pageTitle).toHaveText('Products');
  });

  test('TC_LOGIN_002 - Invalid login', async ({ loginPage }) => {
    await loginPage.openLoginPage();
    await loginPage.login(users.invalidUser.username, users.invalidUser.password);
    await expect(loginPage.errorMessage)
      .toContainText('Username and password do not match');
  });

  test('TC_LOGIN_003 - Locked user login', async ({ loginPage }) => {
    await loginPage.openLoginPage();
    await loginPage.login(users.lockedUser.username, users.lockedUser.password);
    await expect(loginPage.errorMessage)
      .toContainText('Sorry, this user has been locked out');
  });
});