import { test, expect, Page } from '@playwright/test';

test.beforeEach('Login check', async ({ page }: { page: Page }) => {


    await page.goto('https://www.saucedemo.com/?utm_source=chatgpt.com');
    await page.getByPlaceholder(('Username'), { exact: true }).fill('visual_user');
    await page.getByPlaceholder(('Password'), { exact: true }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await page.waitForLoadState('domcontentloaded');
    await expect(page.locator(('.title'), { hasText: 'Products' })).toBeVisible();
});

test('Verify the cart after adding products', async ({ page }: { page: Page }) => {
    await page.waitForLoadState('domcontentloaded');
    const dropdown = page.locator('[data-test = "product-sort-container"]');
    await dropdown.selectOption({ label: 'Name (Z to A)' });

    await page.waitForLoadState('networkidle');

    await page.locator('[data-test = "add-to-cart-test.allthethings()-t-shirt-(red)"]').click();
    await page.locator('[data-test = "add-to-cart-sauce-labs-onesie"]').click();
    await page.waitForLoadState('domcontentloaded');

    const badgenum = page.locator('.shopping_cart_badge');

    await expect(badgenum).toHaveText('2');

    await page.locator('[data-test = "shopping-cart-link"]').click();
    await page.waitForLoadState('networkidle');

    await expect(page.locator('.inventory_item_name').first()).toBeVisible();

});

test('Remove product and validate cart', async ({ page }: { page: Page }) => {
    await page.waitForLoadState('domcontentloaded');
    const dropdown = page.locator('[data-test = "product-sort-container"]');
    await dropdown.selectOption({ label: 'Name (Z to A)' });

    await page.waitForLoadState('networkidle');

    await page.locator('[data-test = "add-to-cart-test.allthethings()-t-shirt-(red)"]').click();
    await page.locator('[data-test = "add-to-cart-sauce-labs-onesie"]').click();
    await page.waitForLoadState('domcontentloaded');

    const badgenum = page.locator('.shopping_cart_badge');

    await expect(badgenum).toHaveText('2');

    await page.locator('[data-test = "shopping-cart-link"]').click();
    await page.waitForLoadState('networkidle');

    await page.locator('[data-test = "remove-test.allthethings()-t-shirt-(red)"]').click();
    await page.waitForLoadState('networkidle');

    await expect(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Onesie');
    const cartbadge = page.locator(('.shopping_cart_badge'), { hasText: '1' });

    await expect(cartbadge).toHaveText('1');

});

test('Cart data validation using variables', async ({ page }: { page: Page }) => {
    await page.waitForLoadState('domcontentloaded');
    const dropdown = page.locator('[data-test = "product-sort-container"]');
    await dropdown.selectOption({ label: 'Name (Z to A)' });

    await page.waitForLoadState('networkidle');

    await page.locator('[data-test = "add-to-cart-test.allthethings()-t-shirt-(red)"]').click();
    await page.locator('[data-test = "add-to-cart-sauce-labs-onesie"]').click();
    await page.waitForLoadState('domcontentloaded');

    const product2name = 'Test.allTheThings() T-Shirt (Red)';
    const product1name = 'Sauce Labs Onesie';

    //prices cannot be checked it keeps changing dynamically

    const cartbadgenum = '2';
    const product1quantity = '1';
    const product2quantity = '1';

    await page.locator('.shopping_cart_link').click();
    await page.waitForLoadState('networkidle');

    await expect(page.locator(('.inventory_item_name'),{hasText : "Sauce Labs Onesie"})).toHaveText(product1name);
    await expect(page.locator(('.inventory_item_name'),{hasText :"Test.allTheThings() T-Shirt (Red)"})).toHaveText(product2name);

    await expect(page.locator('.cart_quantity').nth(0)).toHaveText(product1quantity);
    await expect(page.locator('.cart_quantity').nth(1)).toHaveText(product2quantity);

    await expect(page.locator('.shopping_cart_badge')).toHaveText(cartbadgenum);

})




