import { test, expect, Page, Locator } from '@playwright/test';
 
test('Verify OrangeHRM Add User validation border color', async ({ page }: { page: Page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
 
  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByRole('button', { name: 'Add' }).click();
  await page.getByText('Save', { exact: true }).click();
 
  const btn: Locator = page.locator(".oxd-select-text--error").first();
  const borderColor: string = await btn.evaluate((el) => getComputedStyle(el).borderColor);
  console.log('Extracted border color:', borderColor);
  await expect(btn).toHaveCSS('border-color', 'rgb(235, 9, 16)');
 
  await page.locator('.oxd-userdropdown-tab').click();
  await page.getByRole('menuitem', { name: 'Logout' }).click();
  await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
});
 