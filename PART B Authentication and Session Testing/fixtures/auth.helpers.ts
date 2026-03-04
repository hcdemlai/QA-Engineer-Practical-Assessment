import { expect } from '@playwright/test';
import { type AuthCredentialSet } from './auth.config';
import { LoginPage } from '../pages/login.page';
import { SecureAreaPage } from '../pages/secure-area.page';

export async function loginWithAvailableCredentials(
  loginPage: LoginPage,
  secureAreaPage: SecureAreaPage,
  credentials: AuthCredentialSet
): Promise<void> {
  await loginPage.goto();
  await loginPage.login(credentials.primary);

  if (await secureAreaPage.isLoaded()) {
    return;
  }

  await loginPage.goto();
  await loginPage.login(credentials.fallback);
}

export async function assertSecureSessionReady(secureAreaPage: SecureAreaPage): Promise<void> {
  await expect(secureAreaPage.page).toHaveURL(/\/secure$/);
  await expect(secureAreaPage.heading).toHaveText('Secure Area');
  await expect(secureAreaPage.description).toContainText('Welcome to the Secure Area');
  await expect(secureAreaPage.logoutButton).toBeVisible();
}
