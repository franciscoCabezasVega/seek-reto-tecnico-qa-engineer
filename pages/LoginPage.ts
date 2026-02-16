import { Page, Locator } from '@playwright/test';

/**
 * Login Page Object Model
 * Encapsulates all interactions with the login page
 */
export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly signupLink: Locator;
  readonly pageHeading: Locator;
  readonly pageSubtitle: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.getByRole('textbox', { name: 'Email' });
    this.passwordInput = page.getByRole('textbox', { name: 'Contraseña' });
    this.loginButton = page.getByRole('button', { name: 'Iniciar sesión' });
    this.signupLink = page.getByRole('link', { name: 'Regístrate aquí' });
    this.pageHeading = page.getByRole('heading', { name: 'Social Media Platform' });
    this.pageSubtitle = page.locator('text=Inicia sesión en tu cuenta');
  }

  /**
   * Navigate to login page
   */
  async goto(): Promise<void> {
    await this.page.goto('/login');
    await this.pageHeading.waitFor();
  }

  /**
   * Perform login with email and password
   * @param email - User email
   * @param password - User password
   */
  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    
    // Wait for navigation to feed
    await this.page.waitForURL('/feed');
  }

  /**
   * Get email input value
   */
  async getEmailValue(): Promise<string> {
    return await this.emailInput.inputValue();
  }

  /**
   * Get password input value
   */
  async getPasswordValue(): Promise<string> {
    return await this.passwordInput.inputValue();
  }

  /**
   * Check if login button is visible
   */
  async isLoginButtonVisible(): Promise<boolean> {
    return await this.loginButton.isVisible();
  }

  /**
   * Click on signup link
   */
  async clickSignupLink(): Promise<void> {
    await this.signupLink.click();
    // Wait for navigation to signup page
    await this.page.waitForURL('/signup');
  }

  /**
   * Get current page URL
   */
  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }
}
