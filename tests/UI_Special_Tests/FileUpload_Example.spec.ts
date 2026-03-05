import { test, expect, Page, Locator } from '@playwright/test';

test('File Upload', async ({ page }: { page: Page }) => {
  await page.goto('https://the-internet.herokuapp.com/upload');
  await page.waitForLoadState('domcontentloaded');

  const filePath: string = 'tests/TestData/Sample.jpg';
  const uploadInput: Locator = page.locator('#file-upload');
  await uploadInput.setInputFiles(filePath);
  await page.locator('#file-submit').click();
  const successHeader: Locator = page.locator("//h3[normalize-space()='File Uploaded!']");
  await expect(successHeader).toBeVisible();

  const uploadedFileName: Locator = page.locator('#uploaded-files');
  await expect(uploadedFileName).toContainText('Sample.jpg');
  console.log('File uploaded successfully and verified.');
  await page.waitForTimeout(5000);
});