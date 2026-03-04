import { defineConfig } from '@playwright/test';
import { APP_BASE_URL, E2E_LOCALE, E2E_USER_AGENT, STORAGE_STATE_PATH } from './fixtures/auth.config';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: {
    timeout: 5_000,
  },
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  workers: 3,
  reporter: [['list'], ['html', { open: 'never' }]],
  globalSetup: require.resolve('./fixtures/auth.setup'),
  use: {
    baseURL: APP_BASE_URL,
    storageState: STORAGE_STATE_PATH,
    userAgent: E2E_USER_AGENT,
    locale: E2E_LOCALE,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { browserName: 'chromium' },
    },
    // {
    //   name: 'firefox',
    //   use: { browserName: 'firefox' },
    // },
    // {
    //   name: 'webkit',
    //   use: { browserName: 'webkit' },
    // },
  ],
});
