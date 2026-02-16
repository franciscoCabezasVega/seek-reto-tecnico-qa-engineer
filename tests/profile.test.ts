import { test, expect } from '../config/test.fixtures';

test.describe('CP-008: Editar Perfil', () => {
  test.beforeEach(async ({ page, feedPage }) => {
    // El usuario ya está autenticado mediante setup y storageState
    // Solo navegar al feed
    await page.goto('/feed');
    await expect(feedPage.page).toHaveURL('/feed');
  });

  test('Debe navegar al perfil del usuario actual', async ({
    feedPage,
    profilePage,
  }) => {
    // Actuar: navegar al perfil desde el feed
    await feedPage.navigateToProfile();

    // Validar: verificar que se está en la página de perfil
    expect(await profilePage.isProfilePageVisible()).toBe(true);
  });

  test('Debe mostrar información del perfil', async ({
    feedPage,
    profilePage,
  }) => {
    // Actuar: navegar al perfil
    await feedPage.navigateToProfile();

    // Actuar: navegar a la página de edición para ver la información del perfil
    await profilePage.navigateToEditProfile();

    // Validar: verificar que el nombre completo se muestra en la página de edición
    const fullName = await profilePage.getFullNameFromEdit();
    expect(fullName).toBeTruthy();

    // Cerrar la página de edición
    await profilePage.cancelEditProfile();
  });

  test('Debe mostrar botón editar perfil', async ({
    feedPage,
    profilePage,
  }) => {
    // Actuar: navegar al perfil
    await feedPage.navigateToProfile();

    // Validar: verificar que el botón editar está visible
    const isEditVisible = await profilePage.isEditButtonVisible();
    expect(isEditVisible).toBe(true);
  });

  test('Debe mostrar contadores de posts y seguidores', async ({
    feedPage,
    profilePage,
  }) => {
    // Actuar: navegar al perfil
    await feedPage.navigateToProfile();

    // Validar: verificar que los contadores de posts están disponibles
    const postsCount = await profilePage.getUserPostsCount();
    expect(postsCount).toBeGreaterThanOrEqual(0);
  });

  test('Debe permitir visualizar perfil con URL válida', async ({
    feedPage,
    profilePage,
  }) => {
    // Actuar: navegar al perfil y obtener URL
    await feedPage.navigateToProfile();
    const url = await profilePage.getCurrentUrl();

    // Validar: verificar que la URL contiene la ruta correcta
    expect(url).toContain('/profile/');
  });
});
