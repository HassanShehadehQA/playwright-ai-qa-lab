import { test, expect } from '../../../src/fixtures/pages';
import { CartLink, SauceProducts } from '../../../src/data/sauce-demo';

test.describe('Cart', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
    await inventoryPage.expectLoaded();
  });

  test(
    'adding a product updates the cart to 1 item',
    { tag: '@smoke' },
    async ({ inventoryPage }) => {
      await test.step('add a product and the cart reports 1 item', async () => {
        await inventoryPage.addToCart(SauceProducts.backpack);

        await expect(inventoryPage.header.cartButton).toHaveAccessibleName(CartLink.oneItem);
      });
    },
  );

  test(
    'adding two products updates the cart to 2 items',
    { tag: '@regression' },
    async ({ inventoryPage }) => {
      await test.step('add the backpack and the bike light', async () => {
        await inventoryPage.addToCart(SauceProducts.backpack);
        await inventoryPage.addToCart(SauceProducts.bikeLight);
        await expect(inventoryPage.header.cartButton).toHaveAccessibleName(CartLink.twoItems);
      });
    },
  );

  test(
    'removing a product from the cart leaves only the other product',
    { tag: '@regression' },
    async ({ inventoryPage, cartPage }) => {
      await test.step('add the backpack and the bike light', async () => {
        await inventoryPage.addToCart(SauceProducts.backpack);
        await inventoryPage.addToCart(SauceProducts.bikeLight);
        await expect(inventoryPage.header.cartButton).toHaveAccessibleName(CartLink.twoItems);
      });

      await test.step('open the cart', async () => {
        await inventoryPage.header.openCart();
        await cartPage.expectLoaded();
        await expect(cartPage.items).toHaveCount(2);
      });

      await test.step('remove the backpack from the cart', async () => {
        await cartPage.removeItem(SauceProducts.backpack);
      });

      await test.step('only the bike light remains in the cart', async () => {
        await expect(cartPage.items).toHaveCount(1);
        await expect(cartPage.item(SauceProducts.bikeLight)).toBeVisible();
        await expect(cartPage.header.cartButton).toHaveAccessibleName(CartLink.oneItem);
      });
    },
  );

  test(
    'removing the last product leaves the cart empty',
    { tag: '@regression' },
    async ({ inventoryPage }) => {
      await test.step('add the backpack', async () => {
        await inventoryPage.addToCart(SauceProducts.backpack);
        await expect(inventoryPage.header.cartButton).toHaveAccessibleName(CartLink.oneItem);
      });

      await test.step('remove the backpack', async () => {
        await inventoryPage.removeFromCart(SauceProducts.backpack);
      });

      await test.step('cart reports empty', async () => {
        await expect(inventoryPage.header.cartButton).toHaveAccessibleName(CartLink.empty);
      });
    },
  );
});
