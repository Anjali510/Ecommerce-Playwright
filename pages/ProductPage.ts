import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductPage extends BasePage {
  readonly pageTitle: Locator;
  readonly productItems: Locator;
  readonly cartIcon: Locator;
  readonly cartBadge: Locator;
  readonly sortDropdown: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('.title');
    this.productItems = page.locator('.inventory_item');
    this.cartIcon = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
  }

  async getProductCount() {
    return await this.productItems.count();
  }

  async getProductPrices() {
    return await this.page.locator('.inventory_item_price').allTextContents();
  }

  async addBackpackToCart() {
    await this.page.locator('#add-to-cart-sauce-labs-backpack').click();
  }

  async addBikeLightToCart() {
    await this.page.locator('#add-to-cart-sauce-labs-bike-light').click();
  }

  async openCart() {
    await this.cartIcon.click();
  }

  async sortProducts(option: string) {
    await this.sortDropdown.selectOption(option);
  }

  async getCartCount() {
    return await this.cartBadge.textContent();
  }
}