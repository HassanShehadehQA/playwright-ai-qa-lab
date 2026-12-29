import { test, expect } from '../../../src/fixtures/pages';
import { CartLink, SauceBackPackPriceSummary, SauceProducts } from '../../../src/data/sauce-demo';
import { buildCustomer } from '../../../src/data/factories';

test.describe('Checkout', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
    await inventoryPage.expectLoaded();
  });

  test(
    'checkout button opens the your information step',
    { tag: '@smoke' },
    async ({ inventoryPage, cartPage, checkoutInfoPage }) => {
      await test.step('add a product and the cart reports 1 item', async () => {
        await inventoryPage.addToCart(SauceProducts.backpack);
        await expect(inventoryPage.header.cartButton).toHaveAccessibleName(CartLink.oneItem);
      });

      await test.step('cart link opens the cart', async () => {
        await inventoryPage.header.openCart();
        await cartPage.expectLoaded();
      });

      await test.step('checkout button opens step 1', async () => {
        await cartPage.checkout();
        await checkoutInfoPage.expectLoaded();
      });
    },
  );

  test(
    'checkout overview total equals item total plus tax',
    { tag: '@regression' },
    async ({ inventoryPage, cartPage, checkoutInfoPage, checkoutOverviewPage }) => {
      await test.step('add the backpack and the cart reports 1 item', async () => {
        await inventoryPage.addToCart(SauceProducts.backpack);
        await expect(inventoryPage.header.cartButton).toHaveAccessibleName(CartLink.oneItem);
      });

      await test.step('cart link opens cart', async () => {
        await inventoryPage.header.openCart();
        await cartPage.expectLoaded();
      });

      await test.step('checkout button opens step 1', async () => {
        await cartPage.checkout();
        await checkoutInfoPage.expectLoaded();
      });

      await test.step('fill out details', async () => {
        const customer = buildCustomer();
        test.info().annotations.push({ type: 'customer', description: JSON.stringify(customer) });
        await checkoutInfoPage.fillInfo(customer);
      });

      await test.step('continue button opens step 2', async () => {
        await checkoutInfoPage.continue();
        await checkoutOverviewPage.expectLoaded();
      });

      await test.step('price summary shows the expected amount', async () => {
        await expect
          .soft(checkoutOverviewPage.subTotal)
          .toHaveText(SauceBackPackPriceSummary.itemTotal);
        await expect.soft(checkoutOverviewPage.taxLabel).toHaveText(SauceBackPackPriceSummary.tax);
        await expect
          .soft(checkoutOverviewPage.totalLabel)
          .toHaveText(SauceBackPackPriceSummary.total);
      });

      await test.step('checkout total has correct amount', async () => {
        const summary = await checkoutOverviewPage.readPriceSummary();
        expect(summary.total).toBe(summary.subTotal + summary.tax);
      });
    },
  );

  test(
    'user can check out with one item',
    { tag: '@smoke' },
    async ({
      inventoryPage,
      cartPage,
      checkoutInfoPage,
      checkoutOverviewPage,
      checkoutCompletePage,
    }) => {
      await test.step('add the backpack and the cart reports 1 item', async () => {
        await inventoryPage.addToCart(SauceProducts.backpack);
        await expect(inventoryPage.header.cartButton).toHaveAccessibleName(CartLink.oneItem);
      });

      await test.step('cart link opens cart', async () => {
        await inventoryPage.header.openCart();
        await cartPage.expectLoaded();
      });

      await test.step('checkout button opens step 1', async () => {
        await cartPage.checkout();
        await checkoutInfoPage.expectLoaded();
      });

      await test.step('fill out details', async () => {
        const customer = buildCustomer();
        test.info().annotations.push({ type: 'customer', description: JSON.stringify(customer) });
        await checkoutInfoPage.fillInfo(customer);
      });

      await test.step('continue button opens step 2', async () => {
        await checkoutInfoPage.continue();
        await checkoutOverviewPage.expectLoaded();
      });

      await test.step('finish button opens complete checkout page', async () => {
        await checkoutOverviewPage.finish();
        await checkoutCompletePage.expectLoaded();
      });

      await test.step('order is complete', async () => {
        await expect(checkoutCompletePage.confirmationHeading).toBeVisible();
        await expect(checkoutCompletePage.header.cartButton).toHaveAccessibleName(CartLink.empty);
      });
    },
  );
});
