import { test, expect, Page, BrowserContext } from '@playwright/test';


const fileName = 'tests/OrangeHRMtests/StorageState.json';


test('Login to OrangeHRM and save session storage', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByPlaceholder('Username', { exact: true, }).fill('Admin');
    await page.getByPlaceholder('Password', { exact: true, }).fill('admin123');
    await page.getByRole('button', { name: ' Login ' }).click();
    await page.waitForLoadState('networkidle');
    await page.context().storageState({ path: fileName })

}
);

test('Navigate to Admin page directly', async ({ browser }) => {
    const context = await browser.newContext({ storageState: fileName });
    const page = await context.newPage();

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSystemUsers');
    expect(page.url()).toContain('/viewSystemUsers');
    expect(page.locator('.oxd-table-filter-header-title', { hasText: 'System Users' })).toBeVisible();

}
)