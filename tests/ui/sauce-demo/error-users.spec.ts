import { test, expect } from '../../../src/fixtures/pages';
import { env } from '../../../src/utils/env';
import {
  CheckoutCustomer,
  SauceProducts,
  SauceRoutes,
  SauceUsers,
  TitlesHeaders,
} from '../../../src/data/sauce-demo';

// Login is the behavior under test: start without the shared session
test.use({ storageState: { cookies: [], origins: [] } });

// performance_glitch_user's login is deliberately slow (BUG-001). This allowance applies
// only to that one assertion; the global expect timeout stays unchanged.
const GLITCH_LOGIN_TIMEOUT_MS = 10_000;

// Login budget: midway between standard_user (~0.5s) and performance_glitch_user (~5.1s),
// so network noise on the shared demo can't flip the result either way.
const LOGIN_BUDGET_MS = 2_500;

test.describe('Problem users', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test(
    'performance glitch user can log in despite a slow response',
    { tag: '@regression' },
    async ({ inventoryPage, loginPage, page }) => {
      await test.step('user logs in and sees the products page', async () => {
        const loginStartedAt = Date.now();
        await loginPage.login(SauceUsers.glitch, env.saucePassword);

        await expect(page).toHaveURL(SauceRoutes.productsMainPage);
        // The URL changes immediately; the products page is what renders slowly.
        await expect(inventoryPage.title).toHaveText(TitlesHeaders.productHeader, {
          timeout: GLITCH_LOGIN_TIMEOUT_MS,
        });

        test.info().annotations.push({
          type: 'login-duration',
          description: `${String(Date.now() - loginStartedAt)} ms`,
        });
      });
    },
  );

  test(
    'performance glitch user sees the products page within the login budget',
    { tag: '@regression' },
    async ({ loginPage, inventoryPage }) => {
      test.fail(true, 'BUG-001 in docs/BUGS.md: products page takes ~5s to render after login');

      await test.step('products page renders within the budget after login', async () => {
        // Timed from before the click: Firefox and WebKit absorb the delay in the click
        // itself, Chromium in the next assertion, so an assertion timeout alone misses it.
        const loginStartedAt = Date.now();
        await loginPage.login(SauceUsers.glitch, env.saucePassword);
        await expect(inventoryPage.title).toHaveText(TitlesHeaders.productHeader, {
          timeout: GLITCH_LOGIN_TIMEOUT_MS,
        });

        expect(Date.now() - loginStartedAt).toBeLessThan(LOGIN_BUDGET_MS);
      });
    },
  );

  test(
    'problem user can enter a last name at checkout',
    { tag: '@regression' },
    async ({ loginPage, inventoryPage, cartPage, checkoutInfoPage }) => {
      test.fail(true, 'BUG-002 in docs/BUGS.md: typing in Last Name overwrites First Name');

      await test.step('user logs in and opens checkout with one item', async () => {
        await loginPage.login(SauceUsers.problem, env.saucePassword);
        await inventoryPage.expectLoaded();
        await inventoryPage.addToCart(SauceProducts.backpack);
        await inventoryPage.header.openCart();
        await cartPage.checkout();
        await checkoutInfoPage.expectLoaded();
      });

      await test.step('user fills in their information', async () => {
        await checkoutInfoPage.fillInfo(CheckoutCustomer);
      });

      await test.step('every field keeps what the user typed', async () => {
        await expect(checkoutInfoPage.firstName).toHaveValue(CheckoutCustomer.firstName);
        await expect(checkoutInfoPage.lastName).toHaveValue(CheckoutCustomer.lastName);
        await expect(checkoutInfoPage.postalCode).toHaveValue(CheckoutCustomer.postalCode);
      });
    },
  );
});
