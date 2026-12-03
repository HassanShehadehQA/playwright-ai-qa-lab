import { expect, type Locator, type Page } from '@playwright/test';
import { SauceRoutes } from '../../data/sauce-demo';

export class LoginPage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMsg: Locator;

  constructor(private readonly page: Page) {
    this.usernameInput = page.getByLabel('Username');
    this.passwordInput = page.getByLabel('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.errorMsg = page.getByRole('alert');
  }

  async goto() {
    await this.page.goto(SauceRoutes.loginPage);
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(SauceRoutes.loginPage);
    await expect(this.loginButton).toBeVisible();
  }
}
