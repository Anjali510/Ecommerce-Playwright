import { test, expect } from '../fixtures/testFixture';
import users from '../utils/testData';

test.describe('Cart Module', () => {
  test.beforeEach(async ({ loginPage, productPage }) => {
    await loginPage.openLoginPage();
    await loginPage.login(users.validUser.username, users.validUser.password);
    await productPage.addBackpackToCart();
    await productPage.openCart();
  });

  test('TC_CART_001 - Verify cart item', async ({ cartPage, page }) => {
    await expect(cartPage.cartTitle).toHaveText('Your Cart');
    await expect(page.locator('.inventory_item_name'))
      .toHaveText('Sauce Labs Backpack');
    expect(await cartPage.getCartItemCount()).toBe(1);
  });

  test('TC_CART_002 - Remove product from cart', async ({ cartPage }) => {
    await cartPage.removeBackpack();
    expect(await cartPage.getCartItemCount()).toBe(0);
  });

  test('TC_CART_003 - Navigate to checkout', async ({ cartPage, page }) => {
    await cartPage.clickCheckout();
    await expect(page).toHaveURL(/checkout-step-one/);
  });
});