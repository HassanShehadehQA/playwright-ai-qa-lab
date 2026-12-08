import { AuthStates, SauceUsers } from '../../src/data/sauce-demo';
import { test as setup } from '../../src/fixtures/pages';
import { env } from '../../src/utils/env';

setup('authenticate as a standard user', async ({ page, loginPage, inventoryPage }) => {
  await loginPage.goto();
  await loginPage.login(SauceUsers.standard, env.saucePassword);
  await inventoryPage.expectLoaded();

  await page.context().storageState({ path: AuthStates.standardUser });
});
