import { test } from '../config/test.fixtures';
import { generateUniqueEmail, generateUniqueUsername } from '../test-data/testData';

test.describe('CP-09: Validación de Contraseña Débil', () => {
  test('Debe rechazar contraseña muy corta', async ({
    signupPage,
  }) => {
    // Preparar: Generar datos únicos dinámicos para evitar conflictos
    const uniqueEmail = generateUniqueEmail('corta');
    const uniqueUsername = generateUniqueUsername('corta');
    const weakPassword = '123'; // Muy corta - no cumple requisitos

    // Ejecutar: Navegar a signup, llenar el formulario y hacer clic en Registrarse
    await signupPage.goto();
    await signupPage.fillRegistrationForm(
      uniqueEmail,
      'Usuario Test',
      uniqueUsername,
      weakPassword
    );
    await signupPage.clickSignupButton();

    // Validar: Debe aparecer el mensaje de error "Datos inválidos"
    await signupPage.waitForInvalidDataError();
  });

  test('Debe rechazar contraseña sin mayúscula', async ({
    signupPage,
  }) => {
    // Preparar: Generar datos únicos dinámicos
    const uniqueEmail = generateUniqueEmail('minuscula');
    const uniqueUsername = generateUniqueUsername('minuscula');
    const weakPassword = 'contraseña123'; // Sin mayúscula

    // Ejecutar: Navegar a signup, llenar el formulario y hacer clic en Registrarse
    await signupPage.goto();
    await signupPage.fillRegistrationForm(
      uniqueEmail,
      'Usuario Test',
      uniqueUsername,
      weakPassword
    );
    await signupPage.clickSignupButton();

    // Validar: Debe aparecer el mensaje de error "Datos inválidos"
    await signupPage.waitForInvalidDataError();
  });

  test('Debe rechazar contraseña sin número', async ({
    signupPage,
  }) => {
    // Preparar: Generar datos únicos dinámicos
    const uniqueEmail = generateUniqueEmail('sinNumero');
    const uniqueUsername = generateUniqueUsername('sinNumero');
    const weakPassword = 'ContraseñaSinNumero'; // Sin números

    // Ejecutar: Navegar a signup, llenar el formulario y hacer clic en Registrarse
    await signupPage.goto();
    await signupPage.fillRegistrationForm(
      uniqueEmail,
      'Usuario Test',
      uniqueUsername,
      weakPassword
    );
    await signupPage.clickSignupButton();

    // Validar: Debe aparecer el mensaje de error "Datos inválidos"
    await signupPage.waitForInvalidDataError();
  });

});
