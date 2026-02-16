import { test, expect } from '../config/test.fixtures';
import { getTestUser } from '../test-data/testData';

test.describe('CP-002: Login con Credenciales Válidas', () => {
  test.beforeEach(async ({ page }) => {
    // Asegurar que comenzamos desde un estado limpio
    await page.goto('/login');
  });

  test('Debe autenticar usuario con credenciales válidas', async ({
    loginPage,
    feedPage,
    page,
  }) => {
    // Configuración
    const testUser = getTestUser('validUser');

    // Acción - Realizar login
    await loginPage.goto();
    await loginPage.login(testUser.email, testUser.password);

    // Validación - Verificar login exitoso
    expect(page.url()).toContain('/feed');
    expect(await feedPage.isUserLoggedIn()).toBe(true);
    expect(await feedPage.isFeedHeadingVisible()).toBe(true);
  });

  test('Debe mostrar campos de email y contraseña', async ({ loginPage }) => {
    // Configuración y Acción
    await loginPage.goto();

    // Validación
    expect(await loginPage.isLoginButtonVisible()).toBe(true);
    const emailValue = await loginPage.getEmailValue();
    expect(emailValue).toBe('');
  });

  test('Debe navegar a signup al hacer clic en regístrate', async ({
    loginPage,
    page,
  }) => {
    // Configuración y Acción
    await loginPage.goto();
    await loginPage.clickSignupLink();

    // Validación
    expect(page.url()).toContain('/signup');
  });

  test('Debe mantener los datos ingresados en los campos', async ({
    loginPage,
  }) => {
    // Configuración
    const testUser = getTestUser('validUser');

    // Acción
    await loginPage.goto();
    await loginPage.emailInput.fill(testUser.email);
    await loginPage.passwordInput.fill(testUser.password);

    // Validación
    expect(await loginPage.getEmailValue()).toBe(testUser.email);
    expect(await loginPage.getPasswordValue()).toBe(testUser.password);
  });
});

test.describe('CP-003: Rechazar Login con Credenciales Inválidas', () => {
  test('Debe rechazar login con email inválido', async ({ loginPage, page }) => {
    // Configuración
    const testUser = getTestUser('invalidCredentials');

    // Acción
    await loginPage.goto();
    await loginPage.emailInput.fill(testUser.email);
    await loginPage.passwordInput.fill(testUser.password);
    await loginPage.loginButton.click();

    // Validación - Debe permanecer en la página de login
    await page.waitForTimeout(2000); // Esperar intento de login potencial
    expect(page.url()).toContain('/login');
  });
});
