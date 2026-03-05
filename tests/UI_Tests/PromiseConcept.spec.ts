import { test, expect, Page } from '@playwright/test';
 
test.only('Login and Logout without await', async ({ page }: { page: Page }) => {
    page.goto('http://secure.smartbearsoftware.com/samples/TestComplete11/WebOrders/Login.aspx?ReturnUrl=%2fsamples%2fTestComplete11%2fWebOrders%2fDefault.aspx%27')
 
    page.getByRole('textbox', { name: 'Username:' }).fill('Tester');
    page.getByRole('textbox', { name: 'Password:' }).fill('test');
    page.getByRole('button', { name: 'Login' }).click();
 
    expect(page.getByRole('heading', { name: 'Web Orders' })).toBeVisible();
 
    page.getByRole('link', { name: 'Logout' }).click();
    expect(page).toHaveURL(/Login\.aspx/);
});
 
test('Login and Logout with await', async ({ page }: { page: Page }) => {
    await page.goto('http://secure.smartbearsoftware.com/samples/TestComplete11/WebOrders/Login.aspx?ReturnUrl=%2fsamples%2fTestComplete11%2fWebOrders%2fDefault.aspx%27');
 
    await page.getByRole('textbox', { name: 'Username:' }).fill('Tester');
    await page.getByRole('textbox', { name: 'Password:' }).fill('test');
    await page.getByRole('button', { name: 'Login' }).click();
 
    await expect(page.getByRole('heading', { name: 'Web Orders' })).toBeVisible();
 
    await page.getByRole('link', { name: 'Logout' }).click();
    await expect(page).toHaveURL(/Login\.aspx/);
});
 
test('Login and Logout with promise all', async ({ page }: { page: Page }) => {
    await page.goto('http://secure.smartbearsoftware.com/samples/TestComplete11/WebOrders/Login.aspx?ReturnUrl=%2fsamples%2fTestComplete11%2fWebOrders%2fDefault.aspx%27');
 
    await page.getByRole('textbox', { name: 'Username:' }).fill('Tester');
    await page.getByRole('textbox', { name: 'Password:' }).fill('test');
 
    //wait for all promises to complete
    await Promise.all([
         page.waitForURL('http://secure.smartbearsoftware.com/samples/TestComplete11/WebOrders/Default.aspx'),
         page.getByRole('button', { name: 'Login' }).click(),
    ])
 
    await expect(page.getByRole('heading', { name: 'Web Orders' })).toBeVisible();
 
    await page.getByRole('link', { name: 'Logout' }).click();
    await expect(page).toHaveURL(/Login\.aspx/);
});
 
test('Login and Logout with promise all fails', async ({ page }: { page: Page }) => {
    await page.goto('http://secure.smartbearsoftware.com/samples/TestComplete11/WebOrders/Login.aspx?ReturnUrl=%2fsamples%2fTestComplete11%2fWebOrders%2fDefault.aspx%27');
 
    await page.getByRole('textbox', { name: 'Username:' }).fill('Tester');
    await page.getByRole('textbox', { name: 'Password:' }).fill('test');
 
    //wait for all promises to complete
    await Promise.all([
         page.waitForURL('**/Default.aspx'),
         page.getByRole('button', { name: 'Loginnn' }).click(),
    ])
 
    await expect(page.getByRole('heading', { name: 'Web Orders' })).toBeVisible();
 
    await page.getByRole('link', { name: 'Logout' }).click();
    await expect(page).toHaveURL(/Login\.aspx/);
});
 
//Promising function for login
async function login(page: Page, user: string, pass: string): Promise<void> {
  await page.goto('/Login.aspx');
  await page.getByLabel('Username:').fill(user);
  await page.getByLabel('Password:').fill(pass);
  await Promise.all([
    page.waitForURL('**/Default.aspx'),
    page.getByRole('button', { name: 'Login' }).click(),
  ]);
}
 
test('Dashboard test after login', async ({ page }) => {
  await login(page, 'Tester', 'test');
  await expect(page.getByText('Web Orders')).toBeVisible();
});