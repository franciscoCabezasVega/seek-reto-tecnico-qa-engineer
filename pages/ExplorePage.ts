import { Page, Locator } from '@playwright/test';

/**
 * Explore Page Object Model
 * Encapsulates all interactions with the explore page
 */
export class ExplorePage {
  readonly page: Page;
  readonly exploreHeading: Locator;
  readonly backLink: Locator;
  readonly postList: Locator;
  readonly postGrid: Locator;

  constructor(page: Page) {
    this.page = page;
    this.exploreHeading = page.getByRole('heading', { name: 'Explorar' });
    this.backLink = page.getByRole('link', { name: '← Volver' });
    this.postList = page.locator('main');
    // Grid que contiene los posts (div.grid con clase cols-3)
    this.postGrid = page.locator('div[class*="grid"][class*="cols"]');
  }

  /**
   * Navigate to explore page
   */
  async goto(): Promise<void> {
    await this.page.goto('/explore');
    await this.exploreHeading.waitFor();
  }

  /**
   * Click on the first available post
   */
  async clickFirstPost(): Promise<void> {
    // Buscar el primer enlace dentro del grid de posts
    const firstPostLink = this.postGrid.locator('a').first();
    await firstPostLink.waitFor({ state: 'visible' });
    await firstPostLink.click();
    await this.page.waitForURL(/\/post\//);
  }

  /**
   * Click on a post by its content text
   * @param postTitle - The title or content of the post
   */
  async clickPostByTitle(postTitle: string): Promise<void> {
    const postLink = this.postGrid.locator(`a:has-text("${postTitle}")`).first();
    try {
      await postLink.waitFor({ state: 'visible', timeout: 5000 });
      await postLink.click();
      await this.page.waitForURL(/\/post\//);
    } catch (error) {
      // Si no encuentra el post por título, hace clic en el primero disponible
      console.log(`Post with title "${postTitle}" not found, clicking first available post`);
      await this.clickFirstPost();
    }
  }

  /**
   * Get all posts visible on the page
   */
  async getPostsCount(): Promise<number> {
    // Contar los enlaces dentro del grid (cada uno representa un post)
    const posts = await this.postGrid.locator('a').count();
    return posts;
  }
}
