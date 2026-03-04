import { expect, test } from '@playwright/test';
import { APP_BASE_URL } from '../fixtures/auth.config';
import { LoginPage } from '../pages/login.page';

test.describe('Protected route', () => {
  test('should redirect unauthenticated user to login page', async ({ browser }) => {
    const context = await browser.newContext({ storageState: undefined });
    try {
      const page = await context.newPage();
      const loginPage = new LoginPage(page);

      await page.goto(`${APP_BASE_URL}/secure`);

      await expect(page).toHaveURL(/\/login$/);
      await expect(loginPage.heading).toHaveText('Login Page');
      await expect(loginPage.flashMessage).toContainText('You must login');
      await expect(loginPage.usernameInput).toBeVisible();
      await expect(loginPage.passwordInput).toBeVisible();
    } finally {
      await context.close();
    }
  });
});
