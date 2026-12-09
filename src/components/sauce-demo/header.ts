import { type Locator, type Page } from '@playwright/test';
import { CartLink } from '../../data/sauce-demo';

export class Header {
  readonly menuButton: Locator;
  readonly logoutButton: Locator;
  readonly cartButton: Locator;

  constructor(page: Page) {
    this.menuButton = page.getByRole('button', { name: 'Open Menu' });
    this.logoutButton = page.getByRole('button', { name: 'Logout' });
    this.cartButton = page.getByRole('button', { name: CartLink.anyCount });
  }

  async openCart() {
    await this.cartButton.click();
  }

  async logout() {
    await this.menuButton.click();
    await this.logoutButton.click();
  }
}
