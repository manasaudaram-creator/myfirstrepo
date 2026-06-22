import { expect, type Page } from '@playwright/test';

export class CheckoutInformationPage {
  constructor(private readonly page: Page) {}

  async expectLoaded(): Promise<void> {
    await expect(this.page.locator('.title')).toHaveText('Checkout: Your Information');
  }

  async fillInformation(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.page.locator('#first-name').fill(firstName);
    await this.page.locator('#last-name').fill(lastName);
    await this.page.locator('#postal-code').fill(postalCode);
  }

  async continue(): Promise<void> {
    await this.page.locator('#continue').click();
  }
}

export class CheckoutOverviewPage {
  constructor(private readonly page: Page) {}

  async expectLoaded(): Promise<void> {
    await expect(this.page.locator('.title')).toHaveText('Checkout: Overview');
  }

  async finish(): Promise<void> {
    await this.page.locator('#finish').click();
  }
}

export class CheckoutCompletePage {
  constructor(private readonly page: Page) {}

  async expectLoaded(): Promise<void> {
    await expect(this.page.locator('.title')).toHaveText('Checkout: Complete!');
  }

  async backToProducts(): Promise<void> {
    await this.page.locator('#back-to-products').click();
  }
}