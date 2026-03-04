import { expect, test } from '@playwright/test';
import { authCredentials } from '../fixtures/auth.config';
import { assertSecureSessionReady, loginWithAvailableCredentials } from '../fixtures/auth.helpers';
import { LoginPage } from '../pages/login.page';
import { SecureAreaPage } from '../pages/secure-area.page';

test.describe('Logout', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('should logout and return to login page', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const secureAreaPage = new SecureAreaPage(page);

    await loginWithAvailableCredentials(loginPage, secureAreaPage, authCredentials);
    await assertSecureSessionReady(secureAreaPage);

    await secureAreaPage.logout();

    await expect(page).toHaveURL(/\/login$/);
    await expect(loginPage.heading).toHaveText('Login Page');
    await expect(loginPage.flashMessage).toContainText('You logged out of the secure area');
    await expect(loginPage.usernameInput).toBeEmpty();
    await expect(loginPage.passwordInput).toBeEmpty();
  });
});
