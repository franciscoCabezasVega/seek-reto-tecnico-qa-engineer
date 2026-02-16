import { test, expect } from '../config/test.fixtures';
import { contentGen } from '../test-data/fakerGenerators';
import { generateTestImage, cleanupTestImages } from '../utils/testHelpers';

test.describe('CP-004: Crear Post con Imagen', () => {
  test.afterEach(async () => {
    cleanupTestImages();
  });

  test('Debe crear un post exitosamente con descripción e imagen', async ({
    createPostPage,
    page,
  }) => {
    // Preparar
    const postDescription = contentGen.generatePostDescription();
    const imagePath = generateTestImage();

    // Actuar - Navegar directo a /post/create
    await page.goto('/post/create');
    await page.waitForLoadState('networkidle');
    
    await createPostPage.uploadImage(imagePath);
    await createPostPage.fillDescription(postDescription);
    await createPostPage.clickCreate();

    // Afirmar
    await expect(page).toHaveURL('/feed');
  });

  test('Debe mostrar página de crear post', async ({ 
    page,
    createPostPage,
  }) => {
    // Actuar
    await page.goto('/post/create');
    await page.waitForLoadState('networkidle');

    // Afirmar
    const isVisible = await createPostPage.isCreatePageVisible();
    expect(isVisible).toBe(true);
  });

  test('El botón Publicar debe permanecer deshabilitado sin imagen', async ({
    page,
    createPostPage,
  }) => {
    // Preparar
    const testDescription = contentGen.generatePostDescription();

    // Actuar
    await page.goto('/post/create');
    await page.waitForLoadState('networkidle');
    await createPostPage.fillDescription(testDescription);

    // Afirmar - Botón deshabilitado sin imagen
    const isEnabled = await createPostPage.isCreateButtonEnabled();
    expect(isEnabled).toBe(false);
  });

});
