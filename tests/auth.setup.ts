import { test as setup } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { getTestUser } from '../test-data/testData';

const authFile = 'playwright/.auth/user.json';

/**
 * This setup test runs once before all tests to authenticate and save the session.
 * The session (cookies/localStorage) is saved to auth.json and reused by all tests.
 * This dramatically speeds up tests since login only happens once.
 */
setup('authenticate user', async ({ page }) => {
  // Go to login page
  await page.goto('https://social-media-qa.vercel.app/login');

  // Perform login
  const loginPage = new LoginPage(page);
  const testUser = getTestUser('validUser');
  
  await loginPage.login(testUser.email, testUser.password);

  // Wait for successful login
  await page.waitForURL('**/feed');

  // Save the authentication state (cookies, localStorage, sessionStorage)
  await page.context().storageState({ path: authFile });
});
