import { expect, test } from '@playwright/test';
import { assertSecureSessionReady } from '../fixtures/auth.helpers';
import { LoginPage } from '../pages/login.page';
import { SecureAreaPage } from '../pages/secure-area.page';

test.describe('Session persistence', () => {
  test('should reuse authenticated storage state and skip UI login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const secureAreaPage = new SecureAreaPage(page);

    await secureAreaPage.goto();

    await assertSecureSessionReady(secureAreaPage);
    await expect(loginPage.heading).toHaveCount(0);
    await expect(loginPage.usernameInput).toHaveCount(0);
    expect(await secureAreaPage.isLoaded()).toBe(true);
  });
});
