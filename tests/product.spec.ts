import { test, expect } from '../fixtures/testFixture';
import users from '../utils/testData';

test.describe('Product Module', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.openLoginPage();
    await loginPage.login(users.validUser.username, users.validUser.password);
  });

  test('TC_PRODUCT_001 - Verify product listing', async ({ productPage }) => {
    await expect(productPage.pageTitle).toHaveText('Products');
    expect(await productPage.getProductCount()).toBe(6);
  });

  test('TC_PRODUCT_002 - Add product to cart', async ({ productPage }) => {
    await productPage.addBackpackToCart();
    await expect(productPage.cartBadge).toHaveText('1');
  });

  test('TC_PRODUCT_003 - Sort products by price low to high', async ({ productPage }) => {
    await productPage.sortProducts('lohi');
    const prices = await productPage.getProductPrices();
    const numericPrices = prices.map(price => Number(price.replace('$', '')));
    expect(numericPrices).toEqual([...numericPrices].sort((a, b) => a - b));
  });
});