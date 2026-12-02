import { test, expect } from '../../../src/fixtures/pages';
import {
  SauceUsers,
  InvalidData,
  ErrorMsgs,
  TitlesHeaders,
  SauceRoutes,
} from '../../../src/data/sauce-demo';
import { env } from '../../../src/utils/env';

test.describe('Authentication', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('user can log in with valid credentials', { tag: '@smoke' }, async ({ page, loginPage }) => {
    await test.step('submit valid credentials', async () => {
      await loginPage.login(SauceUsers.standard, env.saucePassword);
    });

    await test.step('product page is shown', async () => {
      await expect(page).toHaveURL(SauceRoutes.productsMainPage);
      await expect(page).toHaveTitle(TitlesHeaders.mainTitle);
      await expect(page.getByTestId('title')).toHaveText(TitlesHeaders.productHeader);
    });
  });

  test('login fails with an incorrect password', { tag: '@smoke' }, async ({ page, loginPage }) => {
    await test.step('submit an incorrect password', async () => {
      await loginPage.login(SauceUsers.standard, InvalidData.incorrectPassword);
    });

    await test.step('credentials error shown', async () => {
      await expect(page.getByRole('alert')).toHaveText(ErrorMsgs.invalidUserPassword);
    });

    await test.step('login page is displayed', async () => {
      await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
    });
  });

  test('locked out user cannot log in', { tag: '@regression' }, async ({ page, loginPage }) => {
    await test.step('submit a locked-out user credentials', async () => {
      await loginPage.login(SauceUsers.lockedOut, env.saucePassword);
    });

    await test.step('locked-out error is shown', async () => {
      await expect(page.getByRole('alert')).toHaveText(ErrorMsgs.userLockedOut);
    });

    await test.step('login page is displayed', async () => {
      await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
    });
  });

  test('empty username shows error', { tag: '@regression' }, async ({ page, loginPage }) => {
    await test.step('submit credentials with empty Username', async () => {
      await loginPage.passwordInput.fill(env.saucePassword);
      await loginPage.loginButton.click();
    });

    await test.step('empty user error is shown', async () => {
      await expect(page.getByRole('alert')).toHaveText(ErrorMsgs.usernameRequired);
    });

    await test.step('login page is displayed', async () => {
      await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
    });
  });

  test('empty password shows error', { tag: '@regression' }, async ({ page, loginPage }) => {
    await test.step('an empty password', async () => {
      await loginPage.usernameInput.fill(SauceUsers.standard);
      await loginPage.loginButton.click();
    });

    await test.step('empty password error is shown', async () => {
      await expect(page.getByRole('alert')).toHaveText(ErrorMsgs.passwordRequired);
    });

    await test.step('login page is displayed', async () => {
      await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
    });
  });

  test(
    'user can log out and return to login page',
    { tag: '@regression' },
    async ({ page, loginPage }) => {
      await test.step('submit valid credentials', async () => {
        await loginPage.login(SauceUsers.standard, env.saucePassword);
      });

      await test.step('click logout', async () => {
        await page.getByRole('button', { name: 'Open Menu' }).click();
        await page.getByRole('button', { name: 'Logout' }).click();
      });

      await test.step('login page is displayed', async () => {
        await expect(page).toHaveURL(SauceRoutes.loginPage);
        await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
      });
    },
  );

  test(
    'username error takes priority when both fields are empty',
    { tag: '@regression' },
    async ({ page, loginPage }) => {
      await test.step('submit no credentials', async () => {
        await loginPage.loginButton.click();
      });

      await test.step('only the username error is shown', async () => {
        await expect(page.getByRole('alert')).toHaveText(ErrorMsgs.usernameRequired);
      });

      await test.step('login page is displayed', async () => {
        await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
      });
    },
  );
});
