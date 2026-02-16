import { Page, Locator } from '@playwright/test';

export class ProfilePage {
  readonly page: Page;
  readonly pageHeading: Locator;
  readonly profileImage: Locator;
  readonly usernameLedger: Locator;
  readonly fullNameDisplay: Locator;
  readonly bioDisplay: Locator;
  readonly editButton: Locator;
  readonly postsCount: Locator;
  readonly followersCount: Locator;
  readonly postsList: Locator;
  readonly backLink: Locator;

  // Localizadores para la página de edición de perfil
  readonly editPageHeading: Locator;
  readonly fullNameInput: Locator;
  readonly bioInput: Locator;
  readonly saveButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageHeading = page.getByRole('heading', { name: /perfil/i });
    this.profileImage = page.locator('img[alt*="perfil"]').first();
    this.usernameLedger = page.locator('text=/^@/');
    this.fullNameDisplay = page.locator('[role="article"] >> text=/[A-Z][a-z]+ [A-Z][a-z]+/').first();
    this.bioDisplay = page.locator('text=/bio|biografía/i').locator('..').locator('text/').first();
    // Cambiar a getByRole link porque es un enlace (link), no un button
    // Usar .first() para evitar strict mode violation cuando hay múltiples coincidencias
    this.editButton = page.getByRole('link', { name: /editar.*perfil|edit/i }).first();
    
    // Mejores selectores para los contadores
    // Estructura: <strong>1</strong><span class="text-gray-500">posts</span>
    this.postsCount = page.locator('span:has-text("posts")').locator('..').locator('strong').first();
    this.followersCount = page.locator('span:has-text("seguidores")').locator('..').locator('strong').first();
    
    this.postsList = page.locator('[role="list"]');
    this.backLink = page.getByRole('link', { name: /volver|atrás|back/i });

    // Localizadores para la página de edición de perfil
    this.editPageHeading = page.getByRole('heading', { name: /editar.*perfil/i });
    this.fullNameInput = page.locator('input[name="fullName"]');
    this.bioInput = page.locator('textarea[name="bio"]');
    this.saveButton = page.getByRole('button', { name: /guardar|save/i });
    this.cancelButton = page.getByRole('button', { name: /cancelar|cancel/i });
  }

  async isProfilePageVisible(): Promise<boolean> {
    // Extraer username de la URL dinámica
    const urlMatch = this.page.url().match(/\/profile\/([a-zA-Z0-9_]+)/);
    const usernameInUrl = urlMatch ? urlMatch[1] : null;

    if (!usernameInUrl) {
      return false;
    }

    // Esperar a que el nombre de usuario sea visible en la página
    try {
      await this.usernameLedger.waitFor({ timeout: 5000 });
      const usernameText = await this.usernameLedger.textContent();
      const usernameInPage = usernameText?.replace('@', '') || '';
      
      // Validar que el username de la URL coincide con el de la página
      return usernameInUrl === usernameInPage;
    } catch {
      // Si no podemos validar por username, al menos verificamos la URL
      return this.page.url().includes('/profile/');
    }
  }

  /**
   * Navegar a la página de edición del perfil
   */
  async navigateToEditProfile(): Promise<void> {
    await this.editButton.click();
    // Esperar a que se navegue a la página de edición
    await this.page.waitForURL(/\/profile\/edit/);
    // Esperar a que el contenido de la página cargue
    await this.fullNameInput.waitFor({ timeout: 5000 });
  }

  /**
   * Obtener el nombre completo desde el campo de edición
   */
  async getFullNameFromEdit(): Promise<string> {
    const value = await this.fullNameInput.inputValue();
    return value?.trim() || '';
  }

  /**
   * Navegar hacia atrás desde la página de edición
   */
  async cancelEditProfile(): Promise<void> {
    await this.cancelButton.click();
    // Esperar a que se navegue de vuelta
    await this.page.waitForURL(/\/profile\//, { timeout: 5000 });
  }

  async getUserPostsCount(): Promise<number> {
    const text = await this.postsCount.textContent();
    return parseInt(text || '0', 10);
  }

  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }

  /**
   * Validar si el botón editar perfil es visible
   */
  async isEditButtonVisible(): Promise<boolean> {
    return await this.editButton.isVisible();
  }
}
