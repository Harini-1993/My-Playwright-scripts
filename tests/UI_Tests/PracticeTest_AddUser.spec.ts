import { test, expect, Page } from '@playwright/test';

test('OrangeHRM - Add User and Verify Update', async ({ page }: { page: Page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();

  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByRole('button', { name: 'Add' }).click();

  await page.locator('.oxd-input-group').filter({ hasText: 'User Role' }).locator('i').click();
  await page.getByRole('option', { name: 'Admin' }).click();
  await page.locator('.oxd-input-group').filter({ hasText: 'Status' }).locator('i').click();  
  await page.getByRole('option', { name: 'Enabled' }).click();

  await page.getByPlaceholder('Type for hints...').fill('a');
  await page.waitForTimeout(2000);
 // await page.locator('.oxd-autocomplete-option').nth(1).click();

  //Keyboard-operations
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');

  const ExpUserName = `Abhi${Math.floor(Math.random() * 100000)}`;
 // await page.locator('.oxd-input-group').filter({ hasText: 'Username' }).locator('input').fill(ExpUserName);
  await page.getByLabel('Username').fill(ExpUserName);
  await page.getByLabel('Password').fill('Admin@123');
  await page.getByText('Confirm Password').fill('Admin@123');
//  await page.locator('.oxd-input-group').filter({ has: page.getByText('Password') }).locator('input').fill('Admin@123');
//  await page.locator('.oxd-input-group').filter({ has: page.getByText('Confirm Password')}).locator('input').fill('Admin@123');
  await page.getByRole('button', { name: 'Save' }).click();
  await page.waitForSelector(".oxd-table");

  const userRow = page.locator('.oxd-table-row').filter({ hasText: ExpUserName });
  await expect(userRow).toBeVisible();

  await page.locator('.oxd-userdropdown-tab').click();
  await page.getByRole('menuitem', { name: 'Logout' }).click();
  await expect(page).toHaveURL(/.*auth\/login/);
});
