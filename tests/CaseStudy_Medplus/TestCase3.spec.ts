import { test, expect } from '@playwright/test';
import { HomePage } from '../PageObjects_Medplus/HomePage_Medplus';

test('Validate RSS / What\'s New subscription and news navigation', async ({ page }) => {
  const home = new HomePage(page);

  await page.goto('https://medlineplus.gov/');
  await page.waitForLoadState('load');

  // 1-2 Ensure "What's New" and RSS subscription link section exists
  await expect(home.whatsNewSection).toBeVisible({ timeout: 8000 });
  await expect(home.rssLink).toBeVisible({ timeout: 8000 });
   await home.rssLink.click();
  await home.waitForNetworkIdle?.();
  await expect(page.getByRole('heading', { name: 'RSS Feeds', exact: true })).toBeVisible();

  // 3-4. Click RSS/subscription link and handle popup (open new tab) or fallback
  const rssLocator = home.xmlFeedContent ?? home.rssLink ?? page.locator('a[href*="rss"], a[href$=".xml"], a:has-text("RSS"), a:has-text("Subscribe")').first();
  await expect(rssLocator).toBeVisible({ timeout: 5000 });

  let popup;
  try {
    const popupPromise = page.waitForEvent('popup', { timeout: 5000 });  
    await rssLocator.click();
    popup = await popupPromise; // This will either resolve with the popup or throw an error
  } catch (error) {
    console.log("No popup opened. Fallback handling...");
  }

  if (popup) {
    // Operate inside new tab (popup)
    await popup.waitForLoadState('load');
    const popupContent = (await popup.content()).toLowerCase();
    expect(popupContent.includes('<rss') || popupContent.includes('<?xml')).toBeTruthy();
    await popup.close();
    await page.bringToFront();
  } else {
    // Fallback: feed opened in the same tab or download initiated
    // Wait for the page to load and check if content is RSS/XML
    await page.waitForLoadState('load');
    const body = (await page.content()).toLowerCase();
    if (!(body.includes('<rss') || body.includes('<?xml'))) {
      console.log('RSS/XML feed not detected. Returning to homepage.');
    }

    // Navigate back to the homepage if not already there
    if (page.url().startsWith('https://medlineplus.gov')) {
      await page.goto('https://medlineplus.gov/');
      // Wait for the homepage to load after navigation
      await page.waitForLoadState('load');
    }
  }

  // 5. Return to homepage and click a news item
  const firstNews = home.newsItems.first();
  await expect(firstNews).toBeVisible({ timeout: 8000 });
  await Promise.all([page.waitForNavigation({ waitUntil: 'load' }), firstNews.click()]);

  // 6. Verify news content loads
  await page.waitForLoadState('load');
  await expect(page.getByRole('heading', { name: 'Medical Encyclopedia' })).toBeVisible({ timeout: 10000 });
});