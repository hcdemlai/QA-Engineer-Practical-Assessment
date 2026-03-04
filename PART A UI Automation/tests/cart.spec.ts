import { test, expect } from '../fixtures/testBase';

test.describe('Cart Tests', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigate();
    await loginPage.loginAsStandardUser();
  });

  test('Add two products and verify cart details', async ({ page, inventoryPage, cartPage }) => {
    const productsToAdd = ['Sauce Labs Backpack', 'Sauce Labs Bike Light'];

    await inventoryPage.addProductsToCart(productsToAdd);
    await expect.poll(async () => inventoryPage.getCartBadgeCount()).toBe(productsToAdd.length);
    await expect(inventoryPage.cartBadge).toHaveText(String(productsToAdd.length));

    await inventoryPage.openCart();
    await expect(page).toHaveURL(/.*\/cart\.html/);

    const cartItems = await cartPage.getCartItemNames();
    expect([...cartItems].sort()).toEqual([...productsToAdd].sort());
    expect(cartItems.length).toBe(productsToAdd.length);
  });
});
