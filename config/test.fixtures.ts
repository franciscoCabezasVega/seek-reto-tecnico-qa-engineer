import { test as base, Page } from '@playwright/test';
import {
  LoginPage,
  SignupPage,
  FeedPage,
  ExplorePage,
  PostDetailPage,
  CreatePostPage,
  MessagesPage,
  ProfilePage,
} from '../pages/index';

/**
 * Test fixtures for all page objects
 */
export type TestPages = {
  page: Page;
  loginPage: LoginPage;
  signupPage: SignupPage;
  feedPage: FeedPage;
  explorePage: ExplorePage;
  postDetailPage: PostDetailPage;
  createPostPage: CreatePostPage;
  messagesPage: MessagesPage;
  profilePage: ProfilePage;
};

/**
 * Define test fixtures that initialize all page objects
 */
export const test = base.extend<TestPages>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  signupPage: async ({ page }, use) => {
    await use(new SignupPage(page));
  },
  feedPage: async ({ page }, use) => {
    await use(new FeedPage(page));
  },
  explorePage: async ({ page }, use) => {
    await use(new ExplorePage(page));
  },
  postDetailPage: async ({ page }, use) => {
    await use(new PostDetailPage(page));
  },
  createPostPage: async ({ page }, use) => {
    await use(new CreatePostPage(page));
  },
  messagesPage: async ({ page }, use) => {
    await use(new MessagesPage(page));
  },
  profilePage: async ({ page }, use) => {
    await use(new ProfilePage(page));
  },
});

export { expect } from '@playwright/test';
