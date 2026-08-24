import { test, expect, Page } from '@playwright/test';

test.beforeEach('Valid Login', async ({ page }: { page: Page }) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.waitForLoadState('networkidle');
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});

test('dynamic dropdown test', async ({ page }: { page: Page }) => {
    await page.getByRole('link', { name: 'Admin' }).click();
    await page.waitForLoadState('networkidle');
    await page.getByRole('button', { name: 'Add' }).click();


    await page.waitForLoadState('networkidle');

    const statusRow = page.locator('.oxd-form-row', { hasText: 'Status' });
    await statusRow.locator('.oxd-select-text').nth(1).click();
    await page.getByRole('option', { name: 'Disabled' }).click();


    await page.getByPlaceholder('Type for hints...').fill('a');
    const firstSuggestion = page.locator('.oxd-autocomplete-option').first();
    await firstSuggestion.waitFor({ state: 'visible' });
    await firstSuggestion.click();

    await expect(statusRow.locator('.oxd-select-text').nth(1)).toContainText('Disabled');
})