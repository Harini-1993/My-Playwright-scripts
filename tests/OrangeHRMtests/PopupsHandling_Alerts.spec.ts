import { test, expect, Page } from '@playwright/test';

test('JS Alert', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

  page.once('dialog', dialog => dialog.accept());
  await page.getByRole('button', { name: 'Click for JS Alert' }).click();

  await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');
});

test('JS Confirm - dismiss', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

  page.once('dialog', dialog => dialog.dismiss());
  await page.getByRole('button', { name: 'Click for JS Confirm' }).click();

  await expect(page.locator('#result')).toHaveText('You clicked: Cancel');
});

test('JS Prompt - accept with text', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

  page.once('dialog', dialog => dialog.accept('Playwright Rocks'));
  await page.getByRole('button', { name: 'Click for JS Prompt' }).click();

  await expect(page.locator('#result')).toHaveText('You entered: Playwright Rocks');
});

test('pop up handling', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/windows');

  const [newWindow] = await Promise.all([
    page.waitForEvent('popup'),
    page.getByRole('link', { name: 'Click Here' }).click(),
  ]);

  await newWindow.waitForLoadState();
  expect(newWindow.url()).toContain('/windows/new');
  await newWindow.close();
});




