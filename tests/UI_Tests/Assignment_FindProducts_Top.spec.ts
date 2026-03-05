import { Page, test, expect } from '@playwright/test';

test('search for "Top" and print results', async ({ page }) => {
    // 1. Navigate to the website
    await page.goto('https://automationexercise.com');

    // 2. Verify home page is visible (nav link "Home" should be visible)
    await expect(page.locator('a:has-text("Home")')).toBeVisible();
    await expect(page.locator('a:has-text("Products")')).toBeVisible();
    page.waitForLoadState("networkidle");
    await page.getByRole('link', { name: 'Products' }).click();
    

    // 3. Search for a product - Top
    const searchInput = page.locator('input#search_product, input[name="search"], input[placeholder*="Search"]');
    const searchButton = page.locator('button#submit_search, button:has-text("Search"), button:has-text("search")');
    await searchInput.fill('Top');
    await Promise.all([
        page.waitForTimeout(5000),
        searchButton.click()
    ]);

    // 4. Verify "SEARCHED PRODUCTS" is visible
    await expect(page.locator('h2', { hasText: /searched products/i })).toBeVisible();

    // 5. Locate all products in the search result
    const productContainers = page.locator('.features_items .col-sm-4, .features_items > .product, .product-list .product, .single-products, .product-item, .product');

    const count = await productContainers.count();
    const matched: string[] = [];
    const notMatched: string[] = [];

    // 6 and 7 Loop through each product, verify it contains 'top' in name, and classify
    for (let i = 0; i < count; i++) {
        const container = productContainers.nth(i);
        let name = await container.locator('h2, h3, h4, .product-name, .productinfo p, .productinfo > p, .name, p').first().innerText().catch(() => '');
        if (!name) {
            name = (await container.innerText()).split('\n').map(s => s.trim()).find(Boolean) ?? '';
        }
        const normalized = name.toLowerCase();
        if (normalized.includes('Top')) {
            matched.push(name.trim());
            expect(normalized).toContain('top');
        } else {
            notMatched.push(name.trim());
        }
    }
    // 8.Print both arrays to the console
    await test.step('Print matched and not-matched arrays', async () => {
        console.log('Matched products:', matched);
        console.log('Other products:', notMatched);
    });


});


