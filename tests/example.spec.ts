


import { test } from '@playwright/test';
import { CartPage } from '../pages/cart.page';
import { CheckoutCompletePage, CheckoutInformationPage, CheckoutOverviewPage } from '../pages/checkout.page';
import { LoginPage } from '../pages/login.page';
import { ProductsPage } from '../pages/products.page';

test('Saucedemo End to End', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  const checkoutInformationPage = new CheckoutInformationPage(page);
  const checkoutOverviewPage = new CheckoutOverviewPage(page);
  const checkoutCompletePage = new CheckoutCompletePage(page);

  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');

  await productsPage.expectLoaded();
  await productsPage.sortByPriceLowToHigh();
  await productsPage.addSecondItemToCart();
  await productsPage.openCart();

  await cartPage.expectLoaded();
  await cartPage.checkout();

  await checkoutInformationPage.expectLoaded();
  await checkoutInformationPage.fillInformation('Sandesh', 'G', '07304');
  await checkoutInformationPage.continue();

  await checkoutOverviewPage.expectLoaded();
  await checkoutOverviewPage.finish();

  await checkoutCompletePage.expectLoaded();
  await checkoutCompletePage.backToProducts();
});