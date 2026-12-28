import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/sauce-demo/login-page';
import { InventoryPage } from '../pages/sauce-demo/inventory-page';
import { CartPage } from '../pages/sauce-demo/cart-page';
import { CheckoutInfoPage } from '../pages/sauce-demo/checkout-info-page';
import { CheckoutOverviewPage } from '../pages/sauce-demo/checkout-overview-page';
import { CheckoutCompletePage } from '../pages/sauce-demo/checkout-complete-page';

type Pages = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutInfoPage: CheckoutInfoPage;
  checkoutOverviewPage: CheckoutOverviewPage;
  checkoutCompletePage: CheckoutCompletePage;
};

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutInfoPage: async ({ page }, use) => {
    await use(new CheckoutInfoPage(page));
  },
  checkoutOverviewPage: async ({ page }, use) => {
    await use(new CheckoutOverviewPage(page));
  },
  checkoutCompletePage: async ({ page }, use) => {
    await use(new CheckoutCompletePage(page));
  },
});
export { expect } from '@playwright/test';
