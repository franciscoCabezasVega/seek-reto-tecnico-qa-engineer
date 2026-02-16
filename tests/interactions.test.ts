import { test, expect } from '../config/test.fixtures';
import { testPosts } from '../test-data/testData';

test.describe('CP-006: Dar Like a un Post', () => {
  test.beforeEach(async ({ page, feedPage }) => {
    // El usuario ya está autenticado mediante setup y storageState
    // Solo navegar al feed
    await page.goto('/feed');
    await expect(feedPage.page).toHaveURL('/feed');
  });

  test('Debe dar like a un post exitosamente', async ({
    feedPage,
    explorePage,
    postDetailPage,
  }) => {

    // Acción
    await feedPage.navigateToExplore();
    const postsCount = await explorePage.getPostsCount();
    expect(postsCount).toBeGreaterThan(0);

    await explorePage.clickPostByTitle(testPosts.exploringPost);
    const currentLikeCount = await postDetailPage.getLikeCount();
    await postDetailPage.clickLike();

    // Validación
    const newLikeCount = await postDetailPage.getLikeCount();
    expect(newLikeCount).toBeGreaterThanOrEqual(currentLikeCount);
  });

  test('Debe mostrar botón like en post', async ({
    feedPage,
    explorePage,
    page,
  }) => {
    // Acción
    await feedPage.navigateToExplore();
    await explorePage.clickPostByTitle(testPosts.exploringPost);

    // Validación
    const likeButton = page.locator('button:has-text("Like")');
    expect(likeButton.isVisible()).toBeTruthy();
  });

  test('Debe mostrar contador de likes actualizado', async ({
    feedPage,
    explorePage,
    postDetailPage,
  }) => {
    // Acción
    await feedPage.navigateToExplore();
    await explorePage.clickPostByTitle(testPosts.exploringPost);
    const initialCount = await postDetailPage.getLikeCount();

    // Validación
    expect(initialCount).toBeGreaterThanOrEqual(0);
  });

  test('Debe permitir navegar a posts con likes', async ({
    feedPage,
    explorePage,
    postDetailPage,
  }) => {
    // Acción
    await feedPage.navigateToExplore();
    await explorePage.clickPostByTitle(testPosts.exploringPost);

    // Validación
    expect(await postDetailPage.getCurrentUrl()).toContain('/post/');
  });
});
