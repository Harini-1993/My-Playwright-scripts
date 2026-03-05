import { test, expect } from '@playwright/test';
 
test('Shopping cart flow on Demo Web Shop', async ({ page }) => {
 
  await page.goto('https://demowebshop.tricentis.com/');
  await page.click('a[href="/computers"]');
  await page.click('a[href="/notebooks"]');
  await page.click('a.product-title[href*="14.1-inch-laptop"]');
  await page.click('button#add-to-cart-button');
  await page.waitForSelector('a[href="/cart"]');
  await page.click('a[href="/cart"]');
  const productName = await page.locator('.product-name a').innerText();
  expect(productName).toBe('14.1-inch Laptop');
  const quantity = await page.locator('.cart-qty-input').inputValue();
  expect(quantity).toBe('1');
 
 
  await page.check('.remove-from-cart input');
 
 
  await page.click('input[name="updatecart"]');
 
 
  const message = await page.locator('.no-data').innerText();
  expect(message).toContain('Your Shopping Cart is empty!');
});