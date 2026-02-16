import { Page, ConsoleMessage, test } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { FeedPage } from '../pages/FeedPage';
import { ExplorePage } from '../pages/ExplorePage';
import { MessagesPage } from '../pages/MessagesPage';

/**
 * Generar una imagen PNG dummy para pruebas
 * Crea un archivo temporal con extensión .png
 * @returns Ruta absoluta del archivo de imagen temporal
 */
export function generateTestImage(): string {
  // Crear directorio temporal si no existe
  const tempDir = path.join(process.cwd(), 'temp-test-images');
  if (!fs.existsSync(tempDir)) {
    fs.mkdirSync(tempDir, { recursive: true });
  }

  // Generar nombre único de archivo
  const timestamp = Date.now();
  const randomStr = Math.random().toString(36).substring(7);
  const imagePath = path.join(tempDir, `test-image-${timestamp}-${randomStr}.png`);

  // Buffer mínimo de PNG válido (1x1 pixel red)
  const pngBuffer = Buffer.from([
    0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d, 0x49, 0x48, 0x44,
    0x52, 0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01, 0x08, 0x02, 0x00, 0x00, 0x00, 0x90,
    0x77, 0x53, 0xde, 0x00, 0x00, 0x00, 0x0c, 0x49, 0x44, 0x41, 0x54, 0x08, 0x99, 0x63, 0xf8,
    0xcf, 0xc0, 0x00, 0x00, 0x03, 0x01, 0x01, 0x00, 0x18, 0xdd, 0x8d, 0xb4, 0x00, 0x00, 0x00,
    0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82,
  ]);

  // Escribir archivo
  fs.writeFileSync(imagePath, pngBuffer);

  return imagePath;
}

/**
 * Limpiar archivos de imágenes temporales de prueba
 * Incluye retry logic para Windows donde los archivos pueden estar bloqueados
 */
export function cleanupTestImages(): void {
  const tempDir = path.join(process.cwd(), 'temp-test-images');
  if (!fs.existsSync(tempDir)) return;

  const files = fs.readdirSync(tempDir);
  files.forEach((file) => {
    const filePath = path.join(tempDir, file);
    
    // Retry logic para Windows EBUSY
    let retries = 3;
    while (retries > 0) {
      try {
        fs.unlinkSync(filePath);
        break; // Éxito, salir del loop
      } catch (error: any) {
        retries--;
        if (retries === 0) {
          console.warn(`No se pudo eliminar ${filePath}: ${error.message}`);
        } else {
          // Esperar un poco antes de reintentar
          const start = Date.now();
          while (Date.now() - start < 100) {}
        }
      }
    }
  });

  // Intentar eliminar el directorio
  try {
    if (fs.readdirSync(tempDir).length === 0) {
      fs.rmdirSync(tempDir);
    }
  } catch (error: any) {
    console.warn(`No se pudo eliminar directorio temporal: ${error.message}`);
  }
}

/**
 * Wait for console message
 * @param page - Playwright page object
 * @param messagePattern - Pattern to match in console message
 * @param options - Additional options
 */
export async function waitForConsoleMessage(
  page: Page,
  messagePattern: string | RegExp,
  options: { timeout?: number } = {}
): Promise<string> {
  const timeout = options.timeout || 10000;
  const startTime = Date.now();

  return new Promise((resolve, reject) => {
    const handleConsoleMessage = async (msg: ConsoleMessage) => {
      const text = msg.text();
      if (typeof messagePattern === 'string') {
        if (text.includes(messagePattern)) {
          page.removeListener('console', handleConsoleMessage);
          resolve(text);
        }
      } else if (messagePattern.test(text)) {
        page.removeListener('console', handleConsoleMessage);
        resolve(text);
      }

      // Check timeout
      if (Date.now() - startTime > timeout) {
        page.removeListener('console', handleConsoleMessage);
        reject(new Error(`Console message timeout: ${messagePattern}`));
      }
    };

    page.on('console', handleConsoleMessage);
  });
}

/**
 * Take screenshot with timestamp
 * @param page - Playwright page object
 * @param name - Screenshot name
 */
export async function takeScreenshot(page: Page, name: string): Promise<void> {
  const timestamp = Date.now();
  const filename = `${name}-${timestamp}.png`;
  await page.screenshot({ path: `./screenshots/${filename}` });
}

/**
 * Get current user from page title or URL
 * @param page - Playwright page object
 */
export async function getCurrentUsername(page: Page): Promise<string | null> {
  const url = page.url();
  const match = url.match(/\/profile\/([^/]+)/);
  return match ? match[1] : null;
}

/**
 * Wait for network idle
 * @param page - Playwright page object
 * @param timeout - Timeout in milliseconds
 */
export async function waitForNetworkIdle(page: Page, timeout: number = 5000): Promise<void> {
  await page.waitForLoadState('networkidle', { timeout });
}

/**
 * Extract number from text (e.g., "❤️ 5" -> 5)
 * @param text - Text that contains a number
 */
export function extractNumber(text: string | null): number {
  if (!text) return 0;
  const match = text.match(/\d+/);
  return match ? parseInt(match[0]) : 0;
}

/**
 * Check if element is in viewport
 * @param page - Playwright page object
 * @param selector - Element selector
 */
export async function isElementInViewport(page: Page, selector: string): Promise<boolean> {
  return await page.evaluate((sel) => {
    const element = document.querySelector(sel);
    if (!element) return false;

    const rect = element.getBoundingClientRect();
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= window.innerHeight &&
      rect.right <= window.innerWidth
    );
  }, selector);
}

/**
 * Verify alert/notification message
 * @param page - Playwright page object
 * @param message - Message to find
 */
export async function hasAlertMessage(page: Page, message: string): Promise<boolean> {
  return await page.locator(`text=${message}`).isVisible({ timeout: 5000 }).catch(() => false);
}

/**
 * Navigate to explore page and verify it loaded successfully
 * Encapsulates common navigation pattern used across multiple tests
 * @param feedPage - FeedPage object
 * @param explorePage - ExplorePage object
 */
export async function navigateToExploreAndVerify(
  feedPage: FeedPage,
  explorePage: ExplorePage
): Promise<void> {
  await feedPage.navigateToExplore();
  // Verificar navegación exitosa mediante URL
  const currentUrl = explorePage.page.url();
  if (!currentUrl.includes('/explore')) {
    throw new Error('Explore page did not load properly - URL does not contain /explore');
  }
}
/**
 * Validar que hay conversaciones disponibles
 * Si no hay conversaciones, salta el test
 * Reutilizable para evitar duplicación en múltiples tests
 * @param messagesPage - MessagesPage object
 * @throws Error si hay un problema al verificar conversaciones
 */
export async function skipIfNoConversations(messagesPage: MessagesPage): Promise<void> {
  try {
    const conversationCount = await messagesPage.getConversationCount();
    console.log(`[CONVERSACIONES] Total encontradas: ${conversationCount}`);
    
    if (conversationCount === 0) {
      console.warn('[CONVERSACIONES] No hay conversaciones disponibles. Saltando test...');
      test.skip();
      // Este return nunca se ejecutará si test.skip() funciona
      return;
    } else {
      console.log(`[CONVERSACIONES] ✓ Test puede continuar con ${conversationCount} conversación(es)`);
    }
  } catch (error) {
    // Ignorar el error de test.skip() que se propaga como TestSkipped
    if (error instanceof Error && error.message.includes('skipped')) {
      throw error; // Re-lanzar el error de skip
    }
    const errorMessage = error instanceof Error ? error.message : String(error);
    throw new Error(`Error al verificar conversaciones disponibles: ${errorMessage}`);
  }
}

/**
 * Validar que un mensaje fue enviado y es visible en la conversación
 * Realiza scroll hacia abajo para encontrar el mensaje más reciente
 * @param page - Playwright page object
 * @param messageText - Texto del mensaje a validar
 * @returns true si el mensaje es visible, false si no
 */
export async function validateMessageSent(page: Page, messageText: string): Promise<boolean> {
  try {
    const isVisible = await page
      .locator(`text=${messageText}`)
      .isVisible({ timeout: 5000 })
      .catch(() => false);
    
    if (isVisible) {
      console.log(`[MENSAJE] ✓ Mensaje encontrado en la UI: "${messageText.substring(0, 50)}..."`);
      return true;
    } else {
      console.warn(`[MENSAJE] ✗ Mensaje NO encontrado en la UI: "${messageText.substring(0, 50)}..."`);
      return false;
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error(`[MENSAJE] Error al validar mensaje: ${errorMessage}`);
    return false;
  }
}