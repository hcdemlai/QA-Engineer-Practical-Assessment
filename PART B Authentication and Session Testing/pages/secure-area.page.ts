import { type Locator, type Page } from '@playwright/test';

export class SecureAreaPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly description: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Secure Area', exact: true, level: 2 });
    this.description = page.locator('.subheader');
    this.logoutButton = page.getByRole('link', { name: 'Logout' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/secure');
  }

  async logout(): Promise<void> {
    await this.logoutButton.click();
  }

  async isLoaded(): Promise<boolean> {
    const isSecureUrl = this.page.url().endsWith('/secure');
    return isSecureUrl && (await this.heading.isVisible()) && (await this.logoutButton.isVisible());
  }
}
