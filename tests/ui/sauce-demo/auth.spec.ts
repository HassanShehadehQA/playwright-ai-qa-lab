import { test, expect } from '../../../src/fixtures/pages';
import { SauceUsers, InvalidData, ErrorMsgs } from '../../../src/data/sauce-demo';
import { env } from '../../../src/utils/env';

const otherUsersWhoCanLogIn = [SauceUsers.problem, SauceUsers.error, SauceUsers.visual];

// Login is the behavior under test: start without the shared session
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Authentication', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.expectLoaded();
  });

  for (const user of otherUsersWhoCanLogIn) {
    test(
      `${user} can log in and see products page`,
      { tag: '@regression' },
      async ({ loginPage, inventoryPage }) => {
        await test.step(`log in as ${user}`, async () => {
          await loginPage.login(user, env.saucePassword);
        });

        await test.step('products page is shown', async () => {
          await inventoryPage.expectLoaded();
        });
      },
    );
  }

  test(
    'user can log in with valid credentials',
    { tag: '@smoke' },
    async ({ loginPage, inventoryPage }) => {
      await test.step('submit valid credentials', async () => {
        await loginPage.login(SauceUsers.standard, env.saucePassword);
      });

      await test.step('product page is shown', async () => {
        await inventoryPage.expectLoaded();
      });
    },
  );

  test('login fails with an incorrect password', { tag: '@smoke' }, async ({ loginPage }) => {
    await test.step('submit an incorrect password', async () => {
      await loginPage.login(SauceUsers.standard, InvalidData.incorrectPassword);
    });

    await test.step('credentials error shown', async () => {
      await expect(loginPage.errorMsg).toHaveText(ErrorMsgs.invalidUserPassword);
    });

    await test.step('login page is displayed', async () => {
      await loginPage.expectLoaded();
    });
  });

  test('locked out user cannot log in', { tag: '@regression' }, async ({ loginPage }) => {
    await test.step('submit a locked-out user credentials', async () => {
      await loginPage.login(SauceUsers.lockedOut, env.saucePassword);
    });

    await test.step('locked-out error is shown', async () => {
      await expect(loginPage.errorMsg).toHaveText(ErrorMsgs.userLockedOut);
    });

    await test.step('login page is displayed', async () => {
      await loginPage.expectLoaded();
    });
  });

  test('empty username shows error', { tag: '@regression' }, async ({ loginPage }) => {
    await test.step('submit credentials with empty Username', async () => {
      await loginPage.passwordInput.fill(env.saucePassword);
      await loginPage.loginButton.click();
    });

    await test.step('empty user error is shown', async () => {
      await expect(loginPage.errorMsg).toHaveText(ErrorMsgs.usernameRequired);
    });

    await test.step('login page is displayed', async () => {
      await loginPage.expectLoaded();
    });
  });

  test('empty password shows error', { tag: '@regression' }, async ({ loginPage }) => {
    await test.step('an empty password', async () => {
      await loginPage.usernameInput.fill(SauceUsers.standard);
      await loginPage.loginButton.click();
    });

    await test.step('empty password error is shown', async () => {
      await expect(loginPage.errorMsg).toHaveText(ErrorMsgs.passwordRequired);
    });

    await test.step('login page is displayed', async () => {
      await loginPage.expectLoaded();
    });
  });

  test(
    'user can log out and return to login page',
    { tag: '@regression' },
    async ({ loginPage, inventoryPage }) => {
      await test.step('submit valid credentials', async () => {
        await loginPage.login(SauceUsers.standard, env.saucePassword);
      });

      await test.step('click logout', async () => {
        await inventoryPage.header.logout();
      });

      await test.step('login page is displayed', async () => {
        await loginPage.expectLoaded();
      });
    },
  );

  test(
    'username error takes priority when both fields are empty',
    { tag: '@regression' },
    async ({ loginPage }) => {
      await test.step('submit no credentials', async () => {
        await loginPage.loginButton.click();
      });

      await test.step('only the username error is shown', async () => {
        await expect(loginPage.errorMsg).toHaveText(ErrorMsgs.usernameRequired);
      });

      await test.step('login page is displayed', async () => {
        await loginPage.expectLoaded();
      });
    },
  );
});
