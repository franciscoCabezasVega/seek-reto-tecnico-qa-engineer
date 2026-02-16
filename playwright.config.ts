import { defineConfig, devices } from '@playwright/test';
import path from 'path';

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: path.join(__dirname, 'tests'),
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ['html'],
    ['json', { outputFile: 'test-results/results.json' }],
    ['junit', { outputFile: 'test-results/results.xml' }],
    ['list'],
    ['allure-playwright'],
  ],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    baseURL: 'https://social-media-qa.vercel.app',
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
    /* Screenshot on failure */
    screenshot: 'only-on-failure',
    /* Video on failure */
    video: 'retain-on-failure',
  },

  /* Configure projects for major browsers */
  projects: [
    // Setup project: runs auth.setup.ts once before all tests
    {
      name: 'setup',
      testMatch: /auth\.setup\.ts/,
      use: {
        browserName: 'chromium',
        // Run in maximized window during setup
        viewport: null,
        launchOptions: {
          args: ['--start-maximized'],
        },
      },
    },

    // ============================================
    // AUTHENTICATED TESTS (with persistent session)
    // ============================================

    // Chromium - depends on setup project
    {
      name: 'chromium',
      testIgnore: [/auth\.test\.ts/, /registration\.test\.ts/, /validation\.test\.ts/],
      use: {
        browserName: 'chromium',
        // Reuse authentication state saved from setup
        storageState: 'playwright/.auth/user.json',
        // Run in maximized window
        viewport: null,
        launchOptions: {
          args: ['--start-maximized'],
        },
      },
      // This project depends on setup
      dependencies: ['setup'],
    },

    // Firefox - depends on setup project
    {
      name: 'firefox',
      testIgnore: [/auth\.test\.ts/, /registration\.test\.ts/, /validation\.test\.ts/],
      use: {
        browserName: 'firefox',
        // Reuse authentication state saved from setup
        storageState: 'playwright/.auth/user.json',
        // Run with specific viewport size
        viewport: { width: 1536, height: 695 },
        launchOptions: {},
      },
      // This project depends on setup
      dependencies: ['setup'],
    },

    // WebKit - depends on setup project
    {
      name: 'webkit',
      testIgnore: [/auth\.test\.ts/, /registration\.test\.ts/, /validation\.test\.ts/],
      use: {
        browserName: 'webkit',
        // Reuse authentication state saved from setup
        storageState: 'playwright/.auth/user.json',
        // Run with specific viewport size
        viewport: { width: 1920, height: 1080 },
        launchOptions: {},
      },
      // This project depends on setup
      dependencies: ['setup'],
    },

    /* Test against mobile viewports. */
    {
      name: 'Mobile Chrome',
      testIgnore: [/auth\.test\.ts/, /registration\.test\.ts/, /validation\.test\.ts/],
      use: {
        ...devices['Pixel 5'],
        // Reuse authentication state saved from setup
        storageState: 'playwright/.auth/user.json',
      },
      // This project depends on setup
      dependencies: ['setup'],
    },
    {
      name: 'Mobile Safari',
      testIgnore: [/auth\.test\.ts/, /registration\.test\.ts/, /validation\.test\.ts/],
      use: {
        ...devices['iPhone 12'],
        // Reuse authentication state saved from setup
        storageState: 'playwright/.auth/user.json',
      },
      // This project depends on setup
      dependencies: ['setup'],
    },

    // ============================================
    // AUTHENTICATION TESTS (without persistent session)
    // ============================================
    // These tests verify login/signup flows and must run without pre-existing auth

    {
      name: 'chromium-auth',
      testMatch: /auth\.test\.ts/,
      use: {
        browserName: 'chromium',
        // Run in maximized window
        viewport: null,
        launchOptions: {
          args: ['--start-maximized'],
        },
      },
      // No dependencies, no storageState - fresh browser for each test
    },

    {
      name: 'firefox-auth',
      testMatch: /auth\.test\.ts/,
      use: {
        browserName: 'firefox',
        // Run with specific viewport size
        viewport: { width: 1536, height: 695 },
        launchOptions: {},
      },
      // No dependencies, no storageState - fresh browser for each test
    },

    {
      name: 'webkit-auth',
      testMatch: /auth\.test\.ts/,
      use: {
        browserName: 'webkit',
        // Run with specific viewport size
        viewport: { width: 1920, height: 1080 },
        launchOptions: {},
      },
      // No dependencies, no storageState - fresh browser for each test
    },

    // ============================================
    // REGISTRATION TESTS (without persistent session)
    // ============================================
    // These tests verify registration flows and must run without pre-existing auth

    {
      name: 'chromium-registration',
      testMatch: /registration\.test\.ts/,
      use: {
        browserName: 'chromium',
        // Run in maximized window
        viewport: null,
        launchOptions: {
          args: ['--start-maximized'],
        },
      },
      // No dependencies, no storageState - fresh browser for each test
    },

    {
      name: 'firefox-registration',
      testMatch: /registration\.test\.ts/,
      use: {
        browserName: 'firefox',
        // Run with specific viewport size
        viewport: { width: 1536, height: 695 },
        launchOptions: {},
      },
      // No dependencies, no storageState - fresh browser for each test
    },

    {
      name: 'webkit-registration',
      testMatch: /registration\.test\.ts/,
      use: {
        browserName: 'webkit',
        // Run with specific viewport size
        viewport: { width: 1920, height: 1080 },
        launchOptions: {},
      },
      // No dependencies, no storageState - fresh browser for each test
    },

    // ============================================
    // VALIDATION TESTS (without persistent session)
    // ============================================
    // These tests verify password validation rules and must run without pre-existing auth

    {
      name: 'chromium-validation',
      testMatch: /validation\.test\.ts/,
      use: {
        browserName: 'chromium',
        // Run in maximized window
        viewport: null,
        launchOptions: {
          args: ['--start-maximized'],
        },
      },
      // No dependencies, no storageState - fresh browser for each test
    },

    {
      name: 'firefox-validation',
      testMatch: /validation\.test\.ts/,
      use: {
        browserName: 'firefox',
        // Run with specific viewport size
        viewport: { width: 1536, height: 695 },
        launchOptions: {},
      },
      // No dependencies, no storageState - fresh browser for each test
    },

    {
      name: 'webkit-validation',
      testMatch: /validation\.test\.ts/,
      use: {
        browserName: 'webkit',
        // Run with specific viewport size
        viewport: { width: 1920, height: 1080 },
        launchOptions: {},
      },
      // No dependencies, no storageState - fresh browser for each test
    },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://127.0.0.1:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
