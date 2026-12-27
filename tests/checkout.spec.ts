import { test, expect } from '../fixtures/testFixture';
import users from '../utils/testData';

test.describe('Checkout Module', () => {
  test('TC_CHECKOUT_001 - Complete order successfully', async ({
    loginPage, productPage, cartPage, checkoutPage
  }) => {
    await loginPage.openLoginPage();
    await loginPage.login(users.validUser.username, users.validUser.password);

    await productPage.addBackpackToCart();
    await productPage.openCart();
    await cartPage.clickCheckout();

    await checkoutPage.enterCustomerDetails(
      users.checkoutUser.firstName,
      users.checkoutUser.lastName,
      users.checkoutUser.postalCode
    );

    await checkoutPage.continueToOverview();

    await expect(checkoutPage.itemTotal).toContainText('$29.99');

    await checkoutPage.finishOrder();

    await expect(checkoutPage.confirmationMessage)
      .toHaveText('Thank you for your order!');
  });
});