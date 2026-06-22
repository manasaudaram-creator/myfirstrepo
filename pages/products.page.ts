import { expect, type Page } from '@playwright/test';

export class ProductsPage {
  constructor(private readonly page: Page) {}

  async expectLoaded(): Promise<void> {
    await expect(this.page.locator('.title')).toHaveText('Products');
  }

  async sortByPriceLowToHigh(): Promise<void> {
    await this.page.locator('.product_sort_container').selectOption('lohi');
  }

  async addSecondItemToCart(): Promise<void> {
    await this.page.locator('.inventory_list .inventory_item').nth(1).getByRole('button').click();
  }

  async openCart(): Promise<void> {
    await this.page.locator('#shopping_cart_container').click();
  }
}