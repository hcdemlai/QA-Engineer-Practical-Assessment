import { test, expect } from '../fixtures/testBase';
import { SORT_OPTIONS } from '../utils/constants';

test.describe('Product Sorting Tests', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigate();
    await loginPage.loginAsStandardUser();
  });

  test('Sort by Price Low to High and verify first item has lowest price', async ({
    inventoryPage
  }) => {
    await inventoryPage.selectSortOption(SORT_OPTIONS.priceLowToHigh);

    const prices = await inventoryPage.getProductPrices();
    const sortedPrices = [...prices].sort((left, right) => left - right);

    expect(prices.length).toBeGreaterThan(1);
    expect(prices).toEqual(sortedPrices);
    expect(prices[0]).toBe(Math.min(...prices));
    await expect(inventoryPage.sortDropdown).toHaveValue(SORT_OPTIONS.priceLowToHigh);
  });
});
