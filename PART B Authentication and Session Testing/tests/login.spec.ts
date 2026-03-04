import { expect, test } from '@playwright/test';
import { authCredentials } from '../fixtures/auth.config';
import { assertSecureSessionReady, loginWithAvailableCredentials } from '../fixtures/auth.helpers';
import { LoginPage } from '../pages/login.page';
import { SecureAreaPage } from '../pages/secure-area.page';

test.describe('Login', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('should login successfully and redirect to secure area', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const secureAreaPage = new SecureAreaPage(page);

    await loginWithAvailableCredentials(loginPage, secureAreaPage, authCredentials);

    await assertSecureSessionReady(secureAreaPage);
    await expect(loginPage.flashMessage).toContainText('You logged into a secure area');
    await expect(secureAreaPage.logoutButton).toHaveText('Logout');
    expect(await secureAreaPage.isLoaded()).toBe(true);
  });
});
