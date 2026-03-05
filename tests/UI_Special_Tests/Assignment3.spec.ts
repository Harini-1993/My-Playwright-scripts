import { test, expect, Page, Locator } from '@playwright/test';

test('test3', async ({ page }: { page: Page }) => {
    await page.goto('https://demowebshop.tricentis.com/');
    await page.waitForLoadState('networkidle'); 

    const ComputersLink = page.getByRole('link', { name: 'Computers' }).nth(2);
    await ComputersLink.hover();

    await page.waitForTimeout(12000);

    await page.getByRole('link', { name: 'Notebooks' }).click();
    await page.getByRole('button', { name: 'Add to cart' }).click();
    await page.getByRole('button', { name: 'Go to cart' }).click();
    await page.getByRole('link', { name: '-inch Laptop' }).click();
    await expect(page.locator('input[name="itemquantity5975746"]')).toHaveValue('1');
    await expect(page.locator('a', { hasText: '14.1-inch Laptop' })).toHaveText('14.1-inch Laptop');
    await page.locator('input[name="removefromcart"]').check();
    await page.getByRole('button', { name: 'Update shopping cart' }).click();

    const ShoppingText = await page.locator('div.order-summary-content');
    await expect(ShoppingText).toHaveText('our Shopping Cart is empty!');
});