import { test, expect, Page } from '@playwright/test';

test.beforeEach('Login check', async ({ page }: { page: Page }) => {


    await page.goto('https://www.saucedemo.com/?utm_source=chatgpt.com');
    await page.getByPlaceholder(('Username'), { exact: true }).fill('visual_user');
    await page.getByPlaceholder(('Password'), { exact: true }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await page.waitForLoadState('domcontentloaded');
    await expect(page.locator(('.title'), { hasText: 'Products' })).toBeVisible();
});

test('Complete purchase', async ({ page }: { page: Page }) => {

    const sortcontainer = page.locator('.product_sort_container');
    await sortcontainer.selectOption({ label: 'Name (A to Z)' });

    await page.waitForLoadState('networkidle');
    await page.locator('[data-test = "add-to-cart-sauce-labs-backpack"]').click();

    await page.locator('[data-test = "shopping-cart-link"]').click();
    await page.waitForLoadState('networkidle');

    await page.getByRole('button', { name: 'checkout' }).click();
    await page.waitForLoadState('networkidle');

    //Enter customer information

    await page.getByPlaceholder('First Name', { exact: true }).fill('Harini123');
    await page.getByPlaceholder('Last Name', { exact: true }).fill('test');
    await page.getByPlaceholder('Zip/Postal Code', { exact: true }).fill('769404');
    await page.getByRole('button', { name: 'continue' }).click();
    await page.waitForLoadState('networkidle');

    //verify order info

    await expect(page.locator('[data-test = "title"]', { hasText: 'Checkout: Overview' })).toBeVisible();
    await expect(page.locator('[data-test = "inventory-item-name"]', { hasText: 'Sauce Labs Backpack' })).toBeVisible();
    await expect(page.locator('[data-test = "shipping-info-label"]')).toHaveText('Shipping Information:');
    await expect(page.locator('[data-test = "shipping-info-value"]')).toHaveText('Free Pony Express Delivery!');
    await expect(page.locator('[data-test = "subtotal-label"]')).toContainText('Item total: $');
    await expect(page.locator('[data-test = "tax-label"]')).toContainText('Tax: $');
    await expect(page.locator('[data-test = "total-label"]')).toContainText('Total: $');
    await page.getByRole('button', { name: 'finish' }).click();

    await page.waitForLoadState('networkidle');
    await expect(page.locator('[data-test= "complete-header"]')).toHaveText('Thank you for your order!');

});

//Checkout validation

test('Check message for missing firstname', async ({ page }: { page: Page }) => {
    const sortcontainer = page.locator('.product_sort_container');
    await sortcontainer.selectOption({ label: 'Name (A to Z)' });

    await page.waitForLoadState('networkidle');
    await page.locator('[data-test = "add-to-cart-sauce-labs-backpack"]').click();

    await page.locator('[data-test = "shopping-cart-link"]').click();
    await page.waitForLoadState('networkidle');

    await page.getByRole('button', { name: 'checkout' }).click();
    await page.waitForLoadState('networkidle');

    await page.getByPlaceholder('Last Name', { exact: true }).fill('test');
    await page.getByPlaceholder('Zip/Postal Code', { exact: true }).fill('769404');
    await page.getByRole('button', { name: 'continue' }).click();

    await expect(page.getByText('Error: First Name is required')).toBeVisible();

});


test('Check validation message for missing lastname', async ({ page }: { page: Page }) => {
    const sortcontainer = page.locator('.product_sort_container');
    await sortcontainer.selectOption({ label: 'Name (A to Z)' });

    await page.waitForLoadState('networkidle');
    await page.locator('[data-test = "add-to-cart-sauce-labs-backpack"]').click();

    await page.locator('[data-test = "shopping-cart-link"]').click();
    await page.waitForLoadState('networkidle');

    await page.getByRole('button', { name: 'checkout' }).click();
    await page.waitForLoadState('networkidle');

    await page.getByPlaceholder('First Name', { exact: true }).fill('Harini123');
    await page.getByPlaceholder('Zip/Postal Code', { exact: true }).fill('769404');
    await page.getByRole('button', { name: 'continue' }).click();

    await expect(
        page.getByText('Error: Last Name is required', { exact: true })
    ).toBeVisible();

});

test('Check validation message for missing zipcode', async ({ page }: { page: Page }) => {
    const sortcontainer = page.locator('.product_sort_container');
    await sortcontainer.selectOption({ label: 'Name (A to Z)' });

    await page.waitForLoadState('networkidle');
    await page.locator('[data-test = "add-to-cart-sauce-labs-backpack"]').click();

    await page.locator('[data-test = "shopping-cart-link"]').click();
    await page.waitForLoadState('networkidle');

    await page.getByRole('button', { name: 'checkout' }).click();
    await page.waitForLoadState('networkidle');

    await page.getByPlaceholder('First Name', { exact: true }).fill('Harini123');
    await page.getByPlaceholder('Last Name', { exact: true }).fill('test');
    await page.getByRole('button', { name: 'continue' }).click();

    await expect(page.getByText('Error: Postal Code is required')).toBeVisible();

})
