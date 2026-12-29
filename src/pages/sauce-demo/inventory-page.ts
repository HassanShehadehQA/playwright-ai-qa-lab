import { expect, type Locator, type Page } from '@playwright/test';
import { SauceRoutes, SauceSortOptions, TitlesHeaders } from '../../data/sauce-demo';
import { Header } from '../../components/sauce-demo/header';

type SortOption = (typeof SauceSortOptions)[keyof typeof SauceSortOptions];

export class InventoryPage {
  readonly header: Header;
  readonly title: Locator;
  readonly productCards: Locator;
  readonly sortSelect: Locator;
  readonly productPrices: Locator;

  constructor(private readonly page: Page) {
    this.header = new Header(page);
    this.title = page.getByTestId('title'); // title is a <span>, no heading role
    this.productCards = page.getByTestId('inventory-item');
    this.sortSelect = page.getByRole('combobox', { name: 'Sort products' });
    this.productPrices = page.getByTestId('inventory-item-price');
  }

  async goto() {
    await this.page.goto(SauceRoutes.inventory);
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(SauceRoutes.productsMainPage);
    await expect(this.page).toHaveTitle(TitlesHeaders.mainTitle);
    await expect(this.title).toHaveText(TitlesHeaders.productHeader);
  }

  productCard(name: string): Locator {
    return this.productCards.filter({ hasText: name });
  }

  async addToCart(name: string) {
    await this.productCard(name).getByRole('button', { name: 'Add to cart' }).click();
  }

  async removeFromCart(name: string) {
    await this.productCard(name).getByRole('button', { name: 'Remove' }).click();
  }

  async selectSortOption(option: SortOption) {
    await this.sortSelect.selectOption(option);
  }
}
