import { Page, Locator } from '@playwright/test';

/**
 * Post Detail Page Object Model
 * Encapsulates all interactions with a single post detail page
 */
export class PostDetailPage {
  readonly page: Page;
  readonly postImage: Locator;
  readonly likeButton: Locator;
  readonly commentButton: Locator;
  readonly commentInput: Locator;
  readonly commentSubmitButton: Locator;
  readonly commentsList: Locator;
  readonly commentsHeading: Locator;
  readonly likeCount: Locator;
  readonly commentCount: Locator;
  readonly backLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.postImage = page.locator('article img').nth(1); // Second image is the post image
    this.likeButton = page.getByRole('button', { name: /🤍|❤️/ });
    this.commentButton = page.getByRole('button', { name: /💬|comment/i });
    this.commentInput = page.getByRole('textbox', { name: 'Añade un comentario' });
    this.commentSubmitButton = page.getByRole('button', { name: 'Comentar' });
    this.commentsList = page.locator('article').nth(0);
    this.commentsHeading = page.getByRole('heading', { name: /Comentarios/ });
    this.likeCount = page.locator('button:has-text("🤍"), button:has-text("❤️")');
    this.commentCount = page.locator('button:has-text("💬")');
    this.backLink = page.getByRole('link', { name: /← Volver/ });
  }

  /**
   * Add a comment to the post
   * @param commentText - The comment text
   */
  async addComment(commentText: string): Promise<void> {
    await this.commentInput.fill(commentText);
    await this.commentSubmitButton.click();

    // Wait for the comment to appear on the page
    await this.page.locator(`text=${commentText}`).waitFor({ state: 'visible', timeout: 10000 });
  }

  /**
   * Check if comment submit button is enabled
   */
  async isCommentSubmitButtonEnabled(): Promise<boolean> {
    return !(await this.commentSubmitButton.isDisabled());
  }

  /**
   * Get current comment count from the button
   */
  async getCommentCount(): Promise<number> {
    try {
      // Wait for the comment count button to be visible
      await this.commentCount.first().waitFor({ state: 'visible', timeout: 5000 });
      const text = await this.commentCount.first().textContent();
      const match = text?.match(/\d+/);
      return match ? parseInt(match[0]) : 0;
    } catch {
      // If no comment count button found, return 0
      return 0;
    }
  }

  /**
   * Wait for comment count to reach a specific value
   * @param expectedCount - The expected comment count
   * @param timeout - Maximum time to wait in milliseconds
   */
  async waitForCommentCount(expectedCount: number, timeout: number = 10000): Promise<number> {
    const startTime = Date.now();
    
    while (Date.now() - startTime < timeout) {
      const currentCount = await this.getCommentCount();
      if (currentCount === expectedCount) {
        return currentCount;
      }
      // Wait a bit before retrying
      await this.page.waitForTimeout(500);
    }
    
    // Return the final count even if it didn't match
    return await this.getCommentCount();
  }

  /**
   * Get current like count from the button
   */
  async getLikeCount(): Promise<number> {
    const text = await this.likeButton.first().textContent();
    const match = text?.match(/\d+/);
    return match ? parseInt(match[0]) : 0;
  }

  /**
   * Click like button
   */
  async clickLike(): Promise<void> {
    await this.likeButton.first().click();
  }

  /**
   * Check if comments heading is visible
   */
  async isCommentsHeadingVisible(): Promise<boolean> {
    return await this.commentsHeading.isVisible();
  }

  /**
   * Check if specific comment text is visible
   */
  async isCommentVisible(commentText: string): Promise<boolean> {
    try {
      // Look specifically for the comment in paragraph tags to avoid matching the input field
      const commentLocator = this.page.locator('p').filter({ hasText: commentText });
      await commentLocator.first().waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Get current page URL
   */
  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }
}
