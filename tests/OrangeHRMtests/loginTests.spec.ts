import { test, expect, Page } from '@playwright/test';

test.beforeEach('Valid Login', async ({ page }: { page: Page }) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.waitForLoadState('networkidle');
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible;
});

test('Invalid Login', async ({ page }: { page: Page }) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.waitForLoadState('networkidle');
    await page.getByPlaceholder('Username').fill('Admin3423');
    await page.getByPlaceholder('Password').fill('admin1343423');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.locator('.oxd-alert-content-text')).toHaveText('Invalid credentials');
});

test.only('logout and verify login screen', async ({ page }: { page: Page }) => {
    const dropdownmenu = await page.locator('.oxd-userdropdown-tab');
    await expect(dropdownmenu).toBeVisible;
    await (dropdownmenu).click();
    await page.getByRole('menuitem', { name: 'Logout' }).click();
    await page.waitForLoadState('networkidle');
    await expect(page.locator('.orangehrm-login-title')).toHaveText('Login');
});