import { Page, Locator } from '@playwright/test';

/**
 * Signup Page Object Model
 * Encapsulates all interactions with the signup/registration page
 */
export class SignupPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly fullNameInput: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly signupButton: Locator;
  readonly loginLink: Locator;
  readonly pageHeading: Locator;
  readonly passwordRequirementText: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.getByRole('textbox', { name: 'Email' });
    this.fullNameInput = page.getByRole('textbox', { name: 'Nombre completo' });
    this.usernameInput = page.getByRole('textbox', { name: 'Username' });
    this.passwordInput = page.getByRole('textbox', { name: /Contraseña/ });
    this.signupButton = page.getByRole('button', { name: 'Registrarse' });
    this.loginLink = page.getByRole('link', { name: 'Inicia sesión' });
    this.pageHeading = page.getByRole('heading', { name: 'Social Media QA' });
    this.passwordRequirementText = page.locator('text=Debe contener mayúscula y número');
  }

  /**
   * Navigate to signup page
   */
  async goto(): Promise<void> {
    await this.page.goto('/signup');
    await this.pageHeading.waitFor();
  }

  /**
   * Register a new user
   * @param email - User email
   * @param fullName - User full name
   * @param username - User username
   * @param password - User password
   */
  async register(
    email: string,
    fullName: string,
    username: string,
    password: string
  ): Promise<void> {
    await this.emailInput.fill(email);
    await this.fullNameInput.fill(fullName);
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.signupButton.click();

    // Wait for successful registration and redirect to feed
    await this.page.waitForURL('/feed');
  }

  /**
   * Fill registration form without submitting
   */
  async fillRegistrationForm(
    email: string,
    fullName: string,
    username: string,
    password: string
  ): Promise<void> {
    await this.emailInput.fill(email);
    await this.fullNameInput.fill(fullName);
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
  }

  /**
   * Click signup button
   */
  async clickSignupButton(): Promise<void> {
    await this.signupButton.click();
  }

  /**
   * Check if signup button is enabled
   */
  async isSignupButtonEnabled(): Promise<boolean> {
    return !(await this.signupButton.isDisabled());
  }

  /**
   * Get email input value
   */
  async getEmailValue(): Promise<string> {
    return await this.emailInput.inputValue();
  }

  /**
   * Get current page URL
   */
  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }

  /**
   * Click on login link and wait for navigation to login page
   * Espera explícitamente a que la redirección a /login se complete
   */
  async clickLoginLinkAndWait(): Promise<void> {
    await this.loginLink.click();
    // Esperar a que la URL cambie a la página de login
    await this.page.waitForURL('**/login', { timeout: 10000 });
  }

  /**
   * Wait explicitly for duplicate email error message to appear
   * Waits up to 10 seconds for the error to become visible
   * @throws Error if the error message does not appear within timeout
   */
  async waitForDuplicateEmailError(): Promise<void> {
    const errorPatterns = [
      this.page.locator('[role="alert"]'),
      this.page.locator('text=/email.*ya.*registrado/i'),
      this.page.locator('text=/email.*already/i'),
      this.page.locator('text=/duplicate/i'),
      this.page.locator('text=/Este email/i'),
    ];

    let found = false;
    for (const pattern of errorPatterns) {
      try {
        await pattern.waitFor({ state: 'visible', timeout: 10000 });
        found = true;
        break;
      } catch {
        // Continue to next pattern
      }
    }

    if (!found) {
      throw new Error(
        'El mensaje de error de email duplicado no apareció dentro del tiempo esperado (10 segundos)'
      );
    }
  }

  /**
   * Check if duplicate email error is visible
   */
  async isDuplicateEmailErrorVisible(): Promise<boolean> {
    const errorPatterns = [
      this.page.locator('[role="alert"]'),
      this.page.locator('text=/email.*ya.*registrado/i'),
      this.page.locator('text=/Este email/i'),
      this.page.locator('text=/email.*already/i'),
      this.page.locator('text=/duplicate/i'),
    ];

    for (const pattern of errorPatterns) {
      try {
        if (await pattern.isVisible({ timeout: 1000 })) {
          return true;
        }
      } catch {
        // Continue to next pattern
      }
    }

    return false;
  }

  /**
   * Wait for invalid data error message to appear
   * Espera a que el mensaje de error "Datos inválidos" sea visible
   * @throws Error if the error message does not appear within timeout
   */
  async waitForInvalidDataError(): Promise<void> {
    const errorPatterns = [
      this.page.locator('text=Datos inválidos'),
      this.page.locator('[role="alert"]:has-text("Datos inválidos")'),
      this.page.locator('div:has-text("Datos inválidos")'),
    ];

    let found = false;
    for (const pattern of errorPatterns) {
      try {
        await pattern.waitFor({ state: 'visible', timeout: 5000 });
        found = true;
        break;
      } catch {
        // Continue to next pattern
      }
    }

    if (!found) {
      throw new Error(
        'El mensaje de error "Datos inválidos" no apareció dentro del tiempo esperado (5 segundos)'
      );
    }
  }
}
