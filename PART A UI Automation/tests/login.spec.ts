import { test, expect } from '../fixtures/testBase';
import { LOGIN_ERRORS, USERS } from '../utils/constants';

test.describe('Login Tests', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigate();
  });

  test('Valid login with standard user', async ({ page, loginPage, inventoryPage }) => {
    await loginPage.login(USERS.standard.username, USERS.standard.password);

    await expect(page).toHaveURL(/.*\/inventory\.html/);
    await expect(loginPage.errorMessage).toHaveCount(0);
    await expect(inventoryPage.sortDropdown).toHaveValue('az');
    await expect(inventoryPage.productPrices.first()).toContainText('$');
    expect(await inventoryPage.getCartBadgeCount()).toBe(0);
  });

  test('Invalid login with wrong password', async ({ page, loginPage }) => {
    await loginPage.login(USERS.invalid.username, USERS.invalid.password);

    await expect(page).toHaveURL(/.*\/$/);
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText(LOGIN_ERRORS.invalidCredentials);
    await expect(loginPage.passwordInput).toHaveValue(USERS.invalid.password);
  });

  test('Empty login fields', async ({ page, loginPage }) => {
    await loginPage.login('', '');

    await expect(page).toHaveURL(/.*\/$/);
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText(LOGIN_ERRORS.usernameRequired);
    await expect(loginPage.usernameInput).toHaveValue('');
  });
});
