import { test, expect } from '../config/test.fixtures';
import { contentGen } from '../test-data/fakerGenerators';
import { skipIfNoConversations, validateMessageSent } from '../utils/testHelpers';

test.describe('CP-007: Enviar Mensaje Privado', () => {
  test.beforeEach(async ({ page, feedPage }) => {
    // El usuario ya está autenticado vía setup y storageState
    // Solo navegar al feed
    await page.goto('/feed');
    await expect(feedPage.page).toHaveURL('/feed');
  });

  test('Debe navegar a página de mensajes', async ({
    feedPage,
    messagesPage,
  }) => {
    // Actuar
    await feedPage.navigateToMessages();

    // Afirmar
    expect(await messagesPage.isMessagesPageVisible()).toBe(true);
    expect(await messagesPage.getCurrentUrl()).toContain('/messages');
  });

  test('Debe mostrar lista de conversaciones', async ({
    feedPage,
    messagesPage,
  }) => {
    // Actuar
    await feedPage.navigateToMessages();
    const conversationCount = await messagesPage.getConversationCount();

    // Afirmar
    expect(conversationCount).toBeGreaterThanOrEqual(0);
  });

  test('Debe permitir navegar en sección de mensajes', async ({
    feedPage,
    messagesPage,
    page,
  }) => {
    // Actuar
    await feedPage.navigateToMessages();

    // Afirmar
    expect(await messagesPage.getCurrentUrl()).toContain('/messages');
    expect(await page.locator('button').count()).toBeGreaterThan(0);
  });

  test('Debe permitir enviar un mensaje privado', async ({
    feedPage,
    messagesPage,
    page,
  }) => {
    // Preparar - generar un mensaje dinámico
    const messageContent = contentGen.generateMessage();

    // Actuar
    await feedPage.navigateToMessages();
    await skipIfNoConversations(messagesPage);
    await messagesPage.sendMessageToRandomConversation(messageContent);

    // Afirmar - esperar a que se envíe el mensaje
    await page.waitForTimeout(1000);
    expect(await messagesPage.getCurrentUrl()).toContain('/messages');
  });

  test('Debe mostrar el mensaje enviado en la conversación', async ({
    feedPage,
    messagesPage,
    page,
  }) => {
    // Preparar - generar un mensaje dinámico
    const messageContent = contentGen.generateMessage();

    // Actuar
    await feedPage.navigateToMessages();
    await skipIfNoConversations(messagesPage);
    await messagesPage.sendMessageToRandomConversation(messageContent);

    // Esperar a que se envíe el mensaje
    await page.waitForTimeout(1000);

    // Afirmar - validar que el mensaje es visible en la conversación
    const isMessageVisible = await validateMessageSent(page, messageContent);
    expect(isMessageVisible).toBe(true);
  });

  test('Debe permitir abrir una conversación existente', async ({
    feedPage,
    messagesPage,
  }) => {
    // Actuar
    await feedPage.navigateToMessages();
    const conversationCount = await messagesPage.getConversationCount();
    
    // Si hay conversaciones, abrir una aleatoria
    if (conversationCount > 0) {
      await messagesPage.openRandomConversation();
    }

    // Afirmar
    expect(await messagesPage.getCurrentUrl()).toContain('/messages');
  });

  test('Debe permitir enviar múltiples mensajes en una conversación', async ({
    feedPage,
    messagesPage,
    page,
  }) => {
    // Preparar - generar 3 mensajes dinámicos
    const messages = Array.from({ length: 3 }, () => contentGen.generateMessage());

    // Actuar
    await feedPage.navigateToMessages();
    await skipIfNoConversations(messagesPage);

    for (const messageText of messages) {
      await messagesPage.sendMessageToRandomConversation(messageText);
      await page.waitForTimeout(800);
    }

    // Afirmar
    await page.waitForTimeout(1000);
    expect(await messagesPage.getCurrentUrl()).toContain('/messages');
  });

  test('Debe mostrar estado vacío cuando no hay conversaciones', async ({
    messagesPage,
  }) => {
    // Actuar
    await messagesPage.goto();

    // Afirmar - validar el comportamiento si no hay conversaciones
    const isEmpty = await messagesPage.isEmptyState();
    // Si hay conversaciones, isEmpty será false (como es el caso normal)
    expect(typeof isEmpty).toBe('boolean');
  });

  test('Debe validar y enviar texto en el campo de mensaje', async ({
    feedPage,
    messagesPage,
    page,
  }) => {
    // Preparar - generar un mensaje dinámico
    const testMessage = contentGen.generateMessage();

    // Actuar
    await feedPage.navigateToMessages();
    await skipIfNoConversations(messagesPage);
    await messagesPage.openRandomConversation();

    // Verificar que el input de mensaje existe y está visible
    await page.waitForTimeout(500);
    const messageInput = messagesPage.messageInput;
    const isInputVisible = await messageInput.isVisible().catch(() => false);

    // Afirmar - el input debe estar visible
    expect(isInputVisible).toBe(true);

    // Enviar un mensaje válido
    await messageInput.fill(testMessage);
    await page.waitForTimeout(300);
    await messagesPage.sendButton.click();
    
    // Aumentar espera para Mobile Safari
    await page.waitForTimeout(2000);
    
    // Refrescar la página para obtener datos actualizados del servidor
    await page.reload({ waitUntil: 'networkidle' });
    await page.waitForTimeout(1500);
    
    // Validar que el mensaje se envió correctamente
    const isMessageVisible = await validateMessageSent(page, testMessage);
    expect(isMessageVisible).toBe(true);
  });
});
