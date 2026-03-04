import { type Locator, type Page } from '@playwright/test';
import { type AuthCredentials } from '../fixtures/auth.config';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly flashMessage: Locator;
  readonly heading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.flashMessage = page.locator('#flash');
    this.heading = page.getByRole('heading', { name: 'Login Page', exact: true, level: 2 });
  }

  async goto(): Promise<void> {
    await this.page.goto('/login');
  }

  async login(credentials: AuthCredentials): Promise<void> {
    await this.usernameInput.fill(credentials.username);
    await this.passwordInput.fill(credentials.password);
    await this.loginButton.click();
  }

  async getFlashMessageText(): Promise<string> {
    return (await this.flashMessage.textContent())?.trim() ?? '';
  }
}
