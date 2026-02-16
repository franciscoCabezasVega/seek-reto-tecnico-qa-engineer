import { Page, Locator } from '@playwright/test';

/**
 * Feed Page Object Model
 * Encapsulates all interactions with the feed/home page
 */
export class FeedPage {
  readonly page: Page;
  readonly feedHeading: Locator;
  readonly feedLink: Locator;
  readonly exploreLink: Locator;
  readonly profileLink: Locator;
  readonly createLink: Locator;
  readonly messagesLink: Locator;
  readonly logoutButton: Locator;
  readonly noPostsText: Locator;

  constructor(page: Page) {
    this.page = page;
    this.feedHeading = page.getByRole('heading', { name: 'Feed' });
    this.feedLink = page.getByRole('link', { name: '🏠 Feed' });
    this.exploreLink = page.getByRole('link', { name: '🔍 Explorar' });
    this.profileLink = page.getByRole('link', { name: '👤 Perfil' });
    this.createLink = page.getByRole('link', { name: '➕ Crear' });
    this.messagesLink = page.getByRole('link', { name: '💬 Mensajes' });
    this.logoutButton = page.getByRole('button', { name: 'Cerrar sesión' });
    this.noPostsText = page.locator('text=No hay posts aún');
  }

  /**
   * Navigate to feed page
   */
  async goto(): Promise<void> {
    await this.page.goto('/feed');
    await this.feedHeading.waitFor();
  }

  /**
   * Check if user is logged in by verifying logout button is visible
   */
  async isUserLoggedIn(): Promise<boolean> {
    return await this.logoutButton.isVisible();
  }

  /**
   * Navigate to explore page
   */
  async navigateToExplore(): Promise<void> {
    await this.exploreLink.click();
    await this.page.waitForURL('/explore');
  }

  /**
   * Navigate to profile page
   */
  async navigateToProfile(): Promise<void> {
    await this.profileLink.click();
    await this.page.waitForURL(/\/profile\//);
  }

  /**
   * Navigate to messages page
   */
  async navigateToMessages(): Promise<void> {
    await this.messagesLink.click();
    await this.page.waitForURL('/messages');
  }

  /**
   * Check if feed heading is visible
   */
  async isFeedHeadingVisible(): Promise<boolean> {
    return await this.feedHeading.isVisible();
  }
}
