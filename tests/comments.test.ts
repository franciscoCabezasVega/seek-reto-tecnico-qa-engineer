import { test, expect } from '../config/test.fixtures';
import { testPosts } from '../test-data/testData';
import { FakerContentGenerator } from '../test-data/fakerGenerators';

test.describe('CP-005: Agregar Comentario a Post', () => {
  test.beforeEach(async ({ explorePage }) => {
    // El usuario ya está autenticado mediante setup y storageState
    // Navegar directamente a la sección de explorar para ver posts disponibles
    await explorePage.goto();
  });

  test('Debe agregar un comentario exitosamente', async ({
    explorePage,
    postDetailPage,
  }) => {
    // Preparación: Ya estamos en explore (del beforeEach)

    // Validar que hay posts disponibles
    const postsCount = await explorePage.getPostsCount();
    expect(postsCount).toBeGreaterThan(0);

    // Acción: Hacer clic en un post
    await explorePage.clickPostByTitle(testPosts.exploringPost);
    
    // Esperar a que la página del post cargue y obtener el contador inicial
    const initialCommentCount = await postDetailPage.getCommentCount();

    // Generar un comentario dinámico para evitar duplicación
    const dynamicComment = FakerContentGenerator.generateComment();

    // Agregar comentario
    await postDetailPage.addComment(dynamicComment);

    // Validación - Esperar a que el contador se actualice (la página se refresca sola)
    const newCommentCount = await postDetailPage.waitForCommentCount(initialCommentCount + 1);
    expect(newCommentCount).toBe(initialCommentCount + 1);
    expect(await postDetailPage.isCommentVisible(dynamicComment)).toBe(true);
  });

  test('Debe habilitar botón comentar al escribir texto', async ({
    explorePage,
    postDetailPage,
  }) => {
    // Preparación: Ya estamos en explore (del beforeEach)
    await explorePage.clickPostByTitle(testPosts.exploringPost);

    // Validación - El botón debe estar deshabilitado inicialmente
    expect(await postDetailPage.isCommentSubmitButtonEnabled()).toBe(false);

    // Acción - Escribir un comentario dinámico
    const testComment = FakerContentGenerator.generateComment();
    await postDetailPage.commentInput.fill(testComment);

    // Validación - El botón debe estar habilitado
    expect(await postDetailPage.isCommentSubmitButtonEnabled()).toBe(true);
  });

  test('Debe mostrar la lista de comentarios', async ({
    explorePage,
    postDetailPage,
  }) => {
    // Preparación y Acción: Ya estamos en explore (del beforeEach)
    await explorePage.clickPostByTitle(testPosts.exploringPost);

    // Validación
    expect(await postDetailPage.isCommentsHeadingVisible()).toBe(true);
    const commentCount = await postDetailPage.getCommentCount();
    expect(commentCount).toBeGreaterThanOrEqual(0);
  });

  test('Debe persistir comentario después de agregarlo', async ({
    explorePage,
    postDetailPage,
    page,
  }) => {
    // Preparación: Ya estamos en explore (del beforeEach)
    const postElement = await explorePage.postGrid.locator('a').first();
    const postUrl = await postElement.getAttribute('href');

    if (!postUrl) {
      test.skip();
    }

    // Acción - Navegar al post y agregar un comentario
    await page.goto(postUrl!);
    
    // Generar un comentario dinámico único con timestamp
    const commentText = `${FakerContentGenerator.generateComment()} [${Date.now()}]`;
    await postDetailPage.addComment(commentText);

    // Verificar que el comentario es visible
    expect(await postDetailPage.isCommentVisible(commentText)).toBe(true);

    // Recargar la página y verificar que el comentario persiste
    await page.reload();
    expect(await postDetailPage.isCommentVisible(commentText)).toBe(true);
  });
});
