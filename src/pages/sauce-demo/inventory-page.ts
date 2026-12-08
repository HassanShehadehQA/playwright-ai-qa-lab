import { expect, type Locator, type Page } from '@playwright/test';
import { SauceRoutes, TitlesHeaders } from '../../data/sauce-demo';

export class InventoryPage {
  readonly menuButton: Locator;
  readonly logoutButton: Locator;
  readonly title: Locator;

  constructor(private readonly page: Page) {
    this.menuButton = page.getByRole('button', { name: 'Open Menu' });
    this.logoutButton = page.getByRole('button', { name: 'Logout' });
    this.title = page.getByTestId('title'); // title is a <span>, no heading role
  }

  async goto() {
    await this.page.goto(SauceRoutes.inventory);
  }

  async logout() {
    await this.menuButton.click();
    await this.logoutButton.click();
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(SauceRoutes.productsMainPage);
    await expect(this.page).toHaveTitle(TitlesHeaders.mainTitle);
    await expect(this.title).toHaveText(TitlesHeaders.productHeader);
  }
}
