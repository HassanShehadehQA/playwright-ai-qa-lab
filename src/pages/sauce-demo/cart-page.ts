import { expect, type Locator, type Page } from '@playwright/test';
import { SauceRoutes, TitlesHeaders } from '../../data/sauce-demo';
import { Header } from '../../components/sauce-demo/header';

export class CartPage {
  readonly header: Header;
  readonly title: Locator;
  readonly items: Locator;
  readonly checkoutButton: Locator;

  constructor(private readonly page: Page) {
    this.header = new Header(page);
    this.title = page.getByTestId('title'); // title is a <span>, no heading role
    this.items = page.getByTestId('inventory-item');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(SauceRoutes.cartPage);
    await expect(this.page).toHaveTitle(TitlesHeaders.mainTitle);
    await expect(this.title).toHaveText(TitlesHeaders.cartHeader);
  }

  item(name: string): Locator {
    return this.items.filter({ hasText: name });
  }

  async removeItem(name: string) {
    await this.item(name).getByRole('button', { name: 'Remove' }).click();
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}
