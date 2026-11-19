import { test, expect, Page } from '@playwright/test';

test('Verify page header after Login', async ({ page }: { page: Page }) => {

    await page.goto('https://www.saucedemo.com/?utm_source=chatgpt.com');
    await page.getByPlaceholder(('Username'), { exact: true }).fill('visual_user');
    await page.getByPlaceholder(('Password'), { exact: true }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await page.waitForLoadState('domcontentloaded');
    await expect(page.locator(('.title'), { hasText: 'Products' })).toBeVisible();

});

test('Get all Prices from low to high and check if ascending order', async ({ page }: { page: Page }) => {
    await page.goto('https://www.saucedemo.com/?utm_source=chatgpt.com');
    await page.getByPlaceholder(('Username'), { exact: true }).fill('visual_user');
    await page.getByPlaceholder(('Password'), { exact: true }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await page.waitForLoadState('domcontentloaded');

    const dropdown = page.locator('[data-test = "product-sort-container"]');
    await dropdown.selectOption({ label: 'Price (low to high)' });

    await page.waitForLoadState('networkidle');
    const prices = page.locator('[data-test = "inventory-item-price"]');
    const numbers = (await prices.allTextContents()).map((price) =>
        Number(price.replace('$', ''))
    );
    const sorted = [...numbers].sort((a: number, b: number) => a - b);
    expect(numbers).toEqual(sorted);


});

test('Sort by name - desc to asc', async ({ page }: { page: Page }) => {

    await page.goto('https://www.saucedemo.com/?utm_source=chatgpt.com');
    await page.getByPlaceholder(('Username'), { exact: true }).fill('visual_user');
    await page.getByPlaceholder(('Password'), { exact: true }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await page.waitForLoadState('domcontentloaded');
    const dropdown = page.locator('[data-test = "product-sort-container"]');
    await dropdown.selectOption({ label: 'Name (Z to A)' });

    await page.waitForLoadState('networkidle');

    const itemcontainer = page.locator('[data-test = "inventory-item-name"]');
    const names = await (itemcontainer).allTextContents();
    const desc = [...names].sort().reverse();
    expect(names).toEqual(desc);

})
