import { test, expect, Page } from '@playwright/test';
import { HomePage } from '../PageObjects_Medplus/HomePage_Medplus';
import { HealthTopicsPage } from '../PageObjects_Medplus/HealthTopicsPage';

test('Navigate to Health Topics & Validate Topics List', async ({ page }: { page: Page }) => {

  const homepage = new HomePage(page);
  const healthTopicsPage = new HealthTopicsPage(page);
  await page.goto('https://medlineplus.gov/'),
    await homepage.waitForNetworkIdle();
  await homepage.waitForVisible(homepage.linkHealthTopics);
  await homepage.navigateToHealthTopics();
  await page.waitForTimeout(3000);

  await healthTopicsPage.verifyHealthTopicsUrl();


  await healthTopicsPage.validateTopicList();

  await healthTopicsPage.validateAtLeast10Topics();


  await healthTopicsPage.openTopicAndValidate(9);
});