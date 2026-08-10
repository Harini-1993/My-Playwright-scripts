import { test, expect, Page } from '@playwright/test';

test.beforeEach('Valid Login', async ({ page }: { page: Page }) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.waitForLoadState('networkidle');
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});

//After login, verify these three widgets are visible: "Time at Work", "My Actions", "Quick Launch

test('Verify Widgets', async ({ page }: { page: Page }) => {
    const widgets = [
        page.getByText('Time at Work', { exact: true }),
        page.getByText('My Actions', { exact: true }),
        page.getByText('Quick Launch', { exact: true }),
    ];

    for (const widget of widgets) {
        await expect(widget).toBeVisible();
    }
});

//Navigate via sidebar and verify URL
test('Verify Url', async ({ page }: { page: Page }) => {
    await page.getByText('PIM', { exact: true }).click();
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/pim/);
});

//Verify a table has rows

test('Verify table rows more than 0', async ({ page }: { page: Page }) => {
    await page.getByText('PIM', { exact: true }).click();
    await page.waitForLoadState('networkidle');
    const rows = page.getByRole('row');
    const rowCount = await rows.count();
    expect(rowCount).toBeGreaterThan(0);
});

//Check a required field validation
test('check a text', async ({ page }: { page: Page }) => {
    await page.getByRole('link', { name: 'Admin' }).click();
    await page.waitForLoadState('load');
    await page.getByRole('button', { name: ' Add ' }).click();
    await page.waitForLoadState('load');
    await page.getByRole('button', { name: '  Save  ' }).click();
    await expect(page.getByText('Required').first()).toBeVisible();

});