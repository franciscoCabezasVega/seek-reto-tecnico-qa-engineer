import dotenv from 'dotenv';
import path from 'path';

/**
 * Cargar variables de entorno
 * Intenta cargar primero .env.local (desarrollo local)
 * Luego .env (valores por defecto seguros)
 */
dotenv.config({ path: path.resolve(__dirname, '../.env.local') });
dotenv.config({ path: path.resolve(__dirname, '../.env') });

/**
 * Validación y tipado de configuración
 * Todas las variables sensibles se cargan desde .env
 */
export const config = {
  // ============= URLs =============
  baseUrl: process.env.BASE_URL || 'https://social-media-qa.vercel.app',
  apiUrl: process.env.API_URL || 'https://api.social-media-qa.vercel.app',
  stagingUrl:
    process.env.STAGING_URL || 'https://staging-social-media-qa.vercel.app',

  // ============= BROWSER CONFIG =============
  browser: (process.env.BROWSER || 'chromium') as
    | 'chromium'
    | 'firefox'
    | 'webkit',
  headless: process.env.HEADLESS !== 'false',
  slowMo: Math.max(0, parseInt(process.env.SLOW_MO || '0')),
  recordVideo: process.env.RECORD_VIDEO === 'true',
  screenshotOnFailure: process.env.SCREENSHOT_ON_FAILURE !== 'false',

  // ============= TIMEOUTS =============
  defaultTimeout: Math.max(1000, parseInt(process.env.DEFAULT_TIMEOUT || '30000')),
  navigationTimeout: Math.max(
    1000,
    parseInt(process.env.NAVIGATION_TIMEOUT || '30000')
  ),
  waitForElementTimeout: Math.max(
    500,
    parseInt(process.env.WAIT_FOR_ELEMENT_TIMEOUT || '5000')
  ),

  // ============= TEST CREDENTIALS =============
  // ⚠️ IMPORTANTE: Nunca hardcodear credenciales en código
  // Siempre usar variables de entorno desde .env
  testUser: {
    email: process.env.TEST_USER_EMAIL || '',
    password: process.env.TEST_USER_PASSWORD || '',
    username: process.env.TEST_USER_USERNAME || '',
    fullName: process.env.TEST_USER_FULL_NAME || '',
  },

  // Usuario alternativo
  testUserAlt: {
    email: process.env.TEST_USER_ALT_EMAIL || '',
    password: process.env.TEST_USER_ALT_PASSWORD || '',
    username: process.env.TEST_USER_ALT_USERNAME || '',
  },

  // ============= LOGGING =============
  logLevel: (process.env.LOG_LEVEL || 'info') as
    | 'error'
    | 'warn'
    | 'info'
    | 'debug'
    | 'trace',
  playwrightLogLevel:
    (process.env.PLAYWRIGHT_LOG_LEVEL as 'verbose' | 'info' | undefined) ||
    'info',

  // ============= REPORTING =============
  allure: {
    resultsDir: process.env.ALLURE_RESULTS_DIR || 'allure-results',
    reportDir: process.env.ALLURE_REPORT_DIR || 'allure-report',
  },
  videoOnFailure: process.env.VIDEO_ON_FAILURE !== 'false',
  traceOnFailure: process.env.TRACE_ON_FAILURE !== 'false',

  // ============= FAKER CONFIG =============
  faker: {
    locale: process.env.FAKER_LOCALE || 'en_US',
    seed: parseInt(process.env.FAKER_SEED || '0'),
  },

  // ============= PARALLEL EXECUTION =============
  workers: Math.max(1, parseInt(process.env.WORKERS || '4')),
  retries: Math.max(0, parseInt(process.env.RETRIES || '2')),

  // ============= CI/CD =============
  ci: process.env.CI === 'true',
  reportToken: process.env.REPORT_TOKEN || '',

  // ============= ENVIRONMENT INFO =============
  isProduction: process.env.NODE_ENV === 'production',
  isDevelopment: process.env.NODE_ENV !== 'production',
} as const;

/**
 * Validar configuración crítica
 */
export function validateConfig(): void {
  const requiredFields = [
    'TEST_USER_EMAIL',
    'TEST_USER_PASSWORD',
  ];

  const missing = requiredFields.filter(
    (field) => !process.env[field]
  );

  if (missing.length > 0) {
    console.warn(
      `⚠️  Variables de entorno faltantes: ${missing.join(', ')}`
    );
    console.warn(
      '💡 Copiar .env.example como .env y rellenar los valores'
    );
  }
}

// Validar en desarrollo
if (config.isDevelopment) {
  validateConfig();
}

/**
 * Loguear configuración (sin mostrar secretos)
 */
export function logConfig(): void {
  console.log('📋 Configuración cargada:');
  console.log(`  Base URL: ${config.baseUrl}`);
  console.log(`  Navegador: ${config.browser}`);
  console.log(`  Headless: ${config.headless}`);
  console.log(`  CI Mode: ${config.ci}`);
  // NUNCA loguear credenciales
}
