import { test, expect } from '../config/test.fixtures';
import { getTestUser, generateUniqueEmail, generateUniqueUsername } from '../test-data/testData';

test.describe('CP-001: Registro de Usuario Exitoso', () => {
  test('Debe registrar un nuevo usuario exitosamente', async ({
    signupPage,
    feedPage,
  }) => {
    // Preparar: Generar datos únicos usando Faker para evitar conflictos
    const uniqueEmail = generateUniqueEmail('registro');
    const uniqueUsername = generateUniqueUsername('user');
    const newUser = {
      email: uniqueEmail,
      fullName: 'Usuario Nuevo Test',
      username: uniqueUsername,
      password: 'NuevaContraseña123!',
    };

    // Ejecutar: Navegar a signup y completar el registro
    await signupPage.goto();
    await signupPage.register(
      newUser.email,
      newUser.fullName,
      newUser.username,
      newUser.password
    );

    // Verificar: El usuario debe ser redirigido a /feed y estar autenticado
    expect(await signupPage.getCurrentUrl()).toContain('/feed');
    expect(await feedPage.isUserLoggedIn()).toBe(true);
  });

  test('Debe mostrar validación de email duplicado', async ({
    signupPage,
  }) => {
    // Preparar: Obtener usuario de prueba desde variables de entorno (.env)
    const testUser = getTestUser('validUser');

    // Ejecutar: Navegar a signup e intentar registrar con email duplicado
    await signupPage.goto();
    await signupPage.fillRegistrationForm(
      testUser.email,
      'Test User Duplicate',
      generateUniqueUsername('dup'),
      'Password123!'
    );
    
    // Ejecutar: Hacer clic en botón Registrarse para intentar enviar el formulario
    await signupPage.clickSignupButton();

    // Esperar: Esperar explícitamente a que aparezca el error de email duplicado (hasta 10 segundos)
    await signupPage.waitForDuplicateEmailError();

    // Verificar: El error de email duplicado debe estar visible
    expect(await signupPage.isDuplicateEmailErrorVisible()).toBe(true);
  });

  test('Debe permitir completar formulario de registro paso a paso', async ({
    signupPage,
  }) => {
    // Preparar: Generar datos dinámicos para el formulario
    const uniqueEmail = generateUniqueEmail('pasos');
    const uniqueUsername = generateUniqueUsername('paso');

    // Ejecutar: Navegar a signup y rellenar el formulario paso a paso (sin enviar)
    await signupPage.goto();
    await signupPage.fillRegistrationForm(
      uniqueEmail,
      'Usuario Pasos',
      uniqueUsername,
      'PasosPrueba123!'
    );

    // Verificar: Validar que los datos se rellenaron correctamente y botón habilitado
    expect(await signupPage.getEmailValue()).toBe(uniqueEmail);
    expect(await signupPage.isSignupButtonEnabled()).toBe(true);
  });

  test('Debe redirigir a login desde signup', async ({
    signupPage,
    loginPage,
  }) => {
    // Ejecutar: Navegar a signup y hacer clic en enlace "Inicia sesión"
    await signupPage.goto();
    
    // Ejecutar: Hacer clic y esperar a que se complete la redirección a /login
    await signupPage.clickLoginLinkAndWait();

    // Verificar: Debe estar en la página de login
    expect(await loginPage.getCurrentUrl()).toContain('/login');
  });
});
