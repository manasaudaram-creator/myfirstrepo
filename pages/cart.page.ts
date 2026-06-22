import { expect, type Page } from '@playwright/test';

export class CartPage {
  constructor(private readonly page: Page) {}

  async expectLoaded(): Promise<void> {
    await expect(this.page.locator('.title')).toHaveText('Your Cart');
  }

  async checkout(): Promise<void> {
    await this.page.locator('#checkout').click();
  }
}