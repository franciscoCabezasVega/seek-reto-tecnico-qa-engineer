import { Page, Locator } from '@playwright/test';

export class MessagesPage {
  readonly page: Page;
  readonly pageHeading: Locator;
  readonly messageInput: Locator;
  readonly sendButton: Locator;
  readonly conversationItem: Locator;
  readonly messageText: Locator;
  readonly emptyStateText: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageHeading = page.getByRole('heading', { name: /mensajes/i });
    // Selector actualizado para el input de mensaje en la conversación
    this.messageInput = page.getByPlaceholder(/escribe.*mensaje/i);
    // Selector actualizado para el botón de enviar (es una flecha "→")
    this.sendButton = page.getByRole('button', { name: '→' });
    // Buscar links de conversaciones que contienen "/messages/user_" en el href
    this.conversationItem = page.locator('a[href*="/messages/user_"]');
    this.messageText = page.locator('[role="article"]');
    this.emptyStateText = page.locator('text=/sin.*mensajes|no.*hay.*mensajes/i');
  }

  async goto(): Promise<void> {
    await this.page.goto('/messages');
  }

  async isMessagesPageVisible(): Promise<boolean> {
    return await this.pageHeading.isVisible();
  }

  async getConversationCount(): Promise<number> {
    return await this.conversationItem.count();
  }

  async isEmptyState(): Promise<boolean> {
    return await this.emptyStateText.isVisible();
  }

  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }

  async openRandomConversation(): Promise<void> {
    // Obtener el número de conversaciones disponibles
    const conversationCount = await this.getConversationCount();
    
    if (conversationCount === 0) {
      throw new Error('No hay conversaciones disponibles para abrir');
    }
    
    // Seleccionar un índice aleatorio (0-based)
    const randomIndex = Math.floor(Math.random() * conversationCount);
    
    // Abrir la conversación en ese índice
    await this.conversationItem.nth(randomIndex).click();
    await this.page.waitForTimeout(500);
  }

  async sendMessageToRandomConversation(messageText: string): Promise<void> {
    // Abrir una conversación aleatoria (solo si no estamos en una ya)
    const currentUrl = await this.getCurrentUrl();
    const isInConversation = currentUrl.includes('/messages/user_');
    
    if (!isInConversation) {
      await this.openRandomConversation();
    }
    
    // Llenar el campo de mensaje y enviar
    await this.messageInput.fill(messageText);
    await this.page.waitForTimeout(500);
    
    // Hacer click en enviar y esperar a que se procese
    await this.sendButton.click();
    
    // Esperar a que el mensaje se envíe (dar tiempo al servidor y actualizar UI)
    await this.page.waitForTimeout(1500);
  }
}

