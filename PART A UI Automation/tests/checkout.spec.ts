import { test, expect } from '../fixtures/testBase';
import checkoutData from '../test-data/checkoutData.json';
import type { CheckoutFormData } from '../pages/CheckoutPage';
import { CHECKOUT_SUCCESS_MESSAGE } from '../utils/constants';

const checkoutUser: CheckoutFormData = checkoutData;

test.describe('Checkout Flow Tests', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigate();
    await loginPage.loginAsStandardUser();
  });

  test('Complete checkout successfully with external test data', async ({
    page,
    inventoryPage,
    cartPage,
    checkoutPage
  }) => {
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();

    const cartItems = await cartPage.getCartItemNames();
    expect(cartItems).toEqual(['Sauce Labs Backpack']);

    await cartPage.proceedToCheckout();
    await expect(page).toHaveURL(/.*\/checkout-step-one\.html/);

    await checkoutPage.fillCheckoutInformation(checkoutUser);
    await checkoutPage.continueCheckout();
    await expect(page).toHaveURL(/.*\/checkout-step-two\.html/);
    await checkoutPage.finishCheckout();

    await expect(page).toHaveURL(/.*\/checkout-complete\.html/);
    await expect(checkoutPage.orderConfirmationMessage).toHaveText(CHECKOUT_SUCCESS_MESSAGE);
    await expect(checkoutPage.finishButton).toHaveCount(0);
  });
});
