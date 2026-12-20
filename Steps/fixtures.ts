import { test as base } from 'playwright-bdd';
import { AmazonPage } from '../Pages/AmazonPage';

type MyFixtures = {
  amazonPage: AmazonPage;
};

export const test = base.extend<MyFixtures>({
  amazonPage: async ({ page }, use) => {
    await use(new AmazonPage(page));
  },
});