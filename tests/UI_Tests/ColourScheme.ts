import { test, expect } from '@playwright/test';

test('see color scheme effect', async ({ page }) => {
  await page.setContent(`
    <style>
      body {
        background: white;
        color: black;
      }
      @media (prefers-color-scheme: dark) {
        body {
          background: black;
          color: white;
        }
      }
    </style>
    <h1>Hello from Playwright!</h1>
  `);
   await page.waitForTimeout(3000); // just to visually confirm the color scheme
   await page.goto('https://www.amazon.fr/');
   await page.waitForTimeout(5000);

//  locale: 'fr-FR', // Emulates the browser locale.
//  timezoneId: 'Europe/Paris', // Emulates the browser timezone.
});