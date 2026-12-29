import { test, expect } from '../../../src/fixtures/pages';
import { SauceSortOptions, SauceInventory } from '../../../src/data/sauce-demo';
import { sortByPriceAscending, sortByPriceDescending } from '../../../src/utils/prices';

test.describe('Inventory', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
    await inventoryPage.expectLoaded();
  });

  test(
    'sorting by price low to high orders products by ascending price',
    { tag: '@regression' },
    async ({ inventoryPage }) => {
      await expect(inventoryPage.productPrices).toHaveCount(SauceInventory.productCount);

      const unsorted = await inventoryPage.productPrices.allTextContents();
      const expected = sortByPriceAscending(unsorted);

      await inventoryPage.selectSortOption(SauceSortOptions.priceLowToHigh);
      await expect(inventoryPage.productPrices).toHaveText(expected);
    },
  );

  test(
    'sorting by price high to low orders products by descending prices',
    { tag: '@regression' },
    async ({ inventoryPage }) => {
      await expect(inventoryPage.productPrices).toHaveCount(SauceInventory.productCount);

      const unsorted = await inventoryPage.productPrices.allTextContents();
      const expected = sortByPriceDescending(unsorted);

      await inventoryPage.selectSortOption(SauceSortOptions.priceHighToLow);
      await expect(inventoryPage.productPrices).toHaveText(expected);
    },
  );
});
