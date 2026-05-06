import { test, expect } from '@playwright/test';

test('Open Google and select first search suggestion', async ({ page }) => {
  await page.goto('https://www.google.com');

  const chromePromptButton = page.getByRole('button', { name: 'Do not use Chrome' });
  if (await chromePromptButton.isVisible()) {
    await chromePromptButton.click();
  }

  const searchBox = page.locator('textarea[name="q"], input[name="q"]');
  await expect(searchBox).toBeVisible();

  await searchBox.click();
  await searchBox.fill('masstamilan.dev');
  await page.keyboard.press('Enter');
  await page.waitForLoadState("domcontentloaded");

  await expect(page).toHaveURL("https://www.masstamilan.dev/");
  await page.close();
});
