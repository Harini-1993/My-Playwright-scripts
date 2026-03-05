import { test, expect, Page, Locator } from '@playwright/test';
import { HomePage } from '../Page_Objects/HomePage';

test.describe('Search Results @sanity', () => {
  let homePage: HomePage;

  test('Should find search results', async ({ page }: { page: Page }) => {
    homePage = new HomePage(page);
    await homePage.visit();
    await homePage.searchFor('bank');

    const numberOfLinks: Locator = page.locator('li > a');
    await expect(numberOfLinks).toHaveCount(2);
    await page.waitForTimeout(3000); // 
  });
});