import { Page, Locator } from '@playwright/test';

export class CreatePostPage {
  readonly page: Page;
  readonly pageHeading: Locator;
  readonly imageInput: Locator;
  readonly descriptionInput: Locator;
  readonly createButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageHeading = page.getByRole('heading', { name: /crear.*post/i });
    this.imageInput = page.locator('input[type="file"]');
    this.descriptionInput = page.getByPlaceholder(/escribe.*descripción|descripción|contenido/i);
    this.createButton = page.getByRole('button', { name: /publicar/i });
    this.cancelButton = page.getByRole('button', { name: /cancelar/i });
  }

  async goto(): Promise<void> {
    await this.page.goto('/post/create');
  }

  async fillDescription(description: string): Promise<void> {
    await this.descriptionInput.fill(description);
  }

  async uploadImage(imagePath: string): Promise<void> {
    await this.imageInput.setInputFiles(imagePath);
  }

  async clickCreate(): Promise<void> {
    await this.createButton.click();
  }

  async isCreateButtonEnabled(): Promise<boolean> {
    return !(await this.createButton.isDisabled());
  }

  async isCreatePageVisible(): Promise<boolean> {
    return await this.pageHeading.isVisible();
  }
}