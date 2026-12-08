import { type Page } from '@playwright/test';
import { test, expect } from '../../../src/fixtures/pages';
import { SauceSortOptions } from '../../../src/data/sauce-demo';

test.describe('Inventory', () => {
  const selectSortOption = (page: Page, label: string) =>
    page.getByRole('combobox', { name: 'Sort products' }).selectOption(label);

  const toNumber = (price: string) => Number(price.replace('$', ''));

  const sortByPriceAscending = (prices: string[]) =>
    [...prices].sort((a, b) => toNumber(a) - toNumber(b));
  const sortByPriceDescending = (prices: string[]) =>
    [...prices].sort((a, b) => toNumber(b) - toNumber(a));

  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
    await inventoryPage.expectLoaded();
  });

  test(
    'sorting by price low to high orders products by ascending price',
    { tag: '@regression' },
    async ({ page }) => {
      const prices = page.getByTestId('inventory-item-price');
      await expect(prices).toHaveCount(6);

      const unsorted = await prices.allTextContents();
      const expected = sortByPriceAscending(unsorted);

      await selectSortOption(page, SauceSortOptions.priceLowToHigh);
      await expect(prices).toHaveText(expected);
    },
  );

  test(
    'sorting by price high to low orders products by descending prices',
    { tag: '@regression' },
    async ({ page }) => {
      const prices = page.getByTestId('inventory-item-price');
      await expect(prices).toHaveCount(6);

      const unsorted = await prices.allTextContents();
      const expected = sortByPriceDescending(unsorted);

      await selectSortOption(page, SauceSortOptions.priceHighToLow);
      await expect(prices).toHaveText(expected);
    },
  );
});
