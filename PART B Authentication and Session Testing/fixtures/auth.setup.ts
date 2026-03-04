import { mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { chromium, type FullConfig } from '@playwright/test';
import {
  E2E_LOCALE,
  E2E_USER_AGENT,
  STORAGE_STATE_PATH,
  authCredentials,
} from './auth.config';
import { loginWithAvailableCredentials } from './auth.helpers';
import { LoginPage } from '../pages/login.page';
import { SecureAreaPage } from '../pages/secure-area.page';

async function globalSetup(config: FullConfig): Promise<void> {
  const baseURL = config.projects[0]?.use?.baseURL;

  if (typeof baseURL !== 'string') {
    throw new Error('baseURL is required in playwright.config.ts for global auth setup.');
  }

  const browser = await chromium.launch();
  try {
    const context = await browser.newContext({
      baseURL,
      userAgent: E2E_USER_AGENT,
      locale: E2E_LOCALE,
    });
    const page = await context.newPage();
    const loginPage = new LoginPage(page);
    const secureAreaPage = new SecureAreaPage(page);

    await loginWithAvailableCredentials(loginPage, secureAreaPage, authCredentials);

    if (!(await secureAreaPage.isLoaded())) {
      throw new Error('Global authentication setup failed. Check configured credentials.');
    }

    await mkdir(dirname(STORAGE_STATE_PATH), { recursive: true });
    await context.storageState({ path: STORAGE_STATE_PATH });
    await context.close();
  } finally {
    await browser.close();
  }
}

export default globalSetup;
