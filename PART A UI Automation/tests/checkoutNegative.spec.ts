import { test, expect } from '../fixtures/testBase';
import type { CheckoutFormData } from '../pages/CheckoutPage';
import { CHECKOUT_ERRORS } from '../utils/constants';

type NegativeCheckoutCase = {
  name: string;
  formData: Partial<CheckoutFormData>;
  expectedError: string;
};

const negativeCheckoutCases: NegativeCheckoutCase[] = [
  {
    name: 'Validation message for empty first name',
    formData: {
      firstName: '',
      lastName: 'Doe',
      postalCode: '500081'
    },
    expectedError: CHECKOUT_ERRORS.firstNameRequired
  },
  {
    name: 'Validation message for empty last name',
    formData: {
      firstName: 'John',
      lastName: '',
      postalCode: '500081'
    },
    expectedError: CHECKOUT_ERRORS.lastNameRequired
  },
  {
    name: 'Validation message for empty postal code',
    formData: {
      firstName: 'John',
      lastName: 'Doe',
      postalCode: ''
    },
    expectedError: CHECKOUT_ERRORS.postalCodeRequired
  }
];

test.describe('Negative Checkout Validation Tests', () => {
  test.beforeEach(async ({ loginPage, inventoryPage, cartPage }) => {
    await loginPage.navigate();
    await loginPage.loginAsStandardUser();
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await cartPage.proceedToCheckout();
    await expect(loginPage.errorMessage).toHaveCount(0);
  });

  for (const checkoutCase of negativeCheckoutCases) {
    test(checkoutCase.name, async ({ page, checkoutPage }) => {
      await checkoutPage.fillCheckoutInformation(checkoutCase.formData);
      await checkoutPage.continueCheckout();

      await expect(page).toHaveURL(/.*\/checkout-step-one\.html/);
      await expect(checkoutPage.errorMessage).toHaveText(checkoutCase.expectedError);
    });
  }
});
