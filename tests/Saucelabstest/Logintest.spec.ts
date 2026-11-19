import { test, expect, Page } from '@playwright/test';

test('Verify page header after Login', async ({ page }: { page: Page }) => {

    await page.goto('https://www.saucedemo.com/?utm_source=chatgpt.com');
    await page.getByPlaceholder(('Username'), { exact: true }).fill('visual_user');
    await page.getByPlaceholder(('Password'), { exact: true }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await page.waitForLoadState('domcontentloaded');
    await expect(page.locator(('.title'), { hasText: 'Products' })).toBeVisible();

});

test('Invalid username and password', async ({ page }: { page: Page }) => {
    await page.goto('https://www.saucedemo.com/?utm_source=chatgpt.com');
    await page.getByPlaceholder(('Username'), { exact: true }).fill('visur');
    await page.getByPlaceholder(('Password'), { exact: true }).fill('secredj');
    await page.getByRole('button', { name: 'Login' }).click();

    const errormessage = page.locator('[data-test = "error"]');
    await expect(errormessage).toHaveText("Epic sadface: Username and password do not match any user in this service");

    await page.locator('[data-test = "error-button"]').click();
});

test('Lockedout user', async ({ page }: { page: Page }) => {
    await page.goto('https://www.saucedemo.com/?utm_source=chatgpt.com');
    await page.getByPlaceholder(('Username'), { exact: true }).fill('locked_out_user');
    await page.getByPlaceholder(('Password'), { exact: true }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    const errormessage = page.locator('[data-test = "error"]');
    await expect(errormessage).toHaveText("Epic sadface: Sorry, this user has been locked out.");

    await page.locator('[data-test = "error-button"]').click();
});
