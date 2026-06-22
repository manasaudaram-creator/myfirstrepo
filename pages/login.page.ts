import { expect, type Page } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto('https://www.saucedemo.com/', {
      waitUntil: 'domcontentloaded',
      timeout: 60000,
    });
  }

  async login(username: string, password: string): Promise<void> {
    await this.page.locator('#user-name').fill(username);
    await this.page.locator('#password').fill(password);
    await this.page.locator('#login-button').click();
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/saucedemo\.com/);
  }
}