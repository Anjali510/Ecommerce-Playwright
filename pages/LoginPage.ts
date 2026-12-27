import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.username = page.locator('#user-name');
    this.password = page.locator('#password');
    this.loginButton = page.locator('#login-button');
    this.errorMessage = page.locator('[data-test="error"]');
  }

  async openLoginPage() {
    await this.navigate('/');
  }

  async enterUsername(username: string) {
    await this.enterText(this.username, username);
  }

  async enterPassword(password: string) {
    await this.enterText(this.password, password);
  }

  async clickLogin() {
    await this.clickElement(this.loginButton);
  }

  async login(username: string, password: string) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  async getErrorMessage() {
    return await this.getText(this.errorMessage);
  }
}