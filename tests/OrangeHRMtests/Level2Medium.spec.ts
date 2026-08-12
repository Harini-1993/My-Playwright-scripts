import { test, expect, Page } from '@playwright/test';

async function searchEmployee(page: Page, name: string) {
    await page.getByText('PIM', { exact: true }).click();
    await page.getByRole('link', { name: 'Employee List' }).click();
    await page.waitForLoadState('networkidle');
    await page.getByPlaceholder('Type for hints...').first().fill(name);
    await page.getByRole('button', { name: 'Search' }).click();
    await page.waitForLoadState('networkidle');
}
test.beforeEach('Valid Login', async ({ page }: { page: Page }) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.waitForLoadState('networkidle');
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});

test('Search employee list by valid name returns matching result', async ({ page }) => {
    await searchEmployee(page, 'Rahul Das');

    const dataRows = page.locator('.oxd-table-card');
    await expect(dataRows).toHaveCount(1);
    await expect(page.getByRole('cell', { name: 'Rahul' })).toBeVisible();
    await expect(page.getByRole('cell', { name: 'Das' })).toBeVisible();
});

test('Search employee list by invalid name shows no records message', async ({ page }) => {
    await searchEmployee(page, 'zzzxxxyyy123');

    await expect(page.getByText('No Records Found').first()).toBeVisible();
    await expect(page.locator('.oxd-table-card')).toHaveCount(0);
});
//Add a new employee, then find them

test('Add a new employee, then find them', async ({ page }: { page: Page }) => {
    await page.getByRole('link', { name: 'PIM' }).click();
    await page.waitForLoadState('networkidle');
    await page.getByRole('button', { name: ' Add ' }).click();
    await page.waitForLoadState('networkidle');

    const firstName = 'Test123';
    const lastName = 'user';
    const empID = String(Date.now()).slice(-6);

    await page.getByPlaceholder('First Name', { exact: true }).fill(firstName);
    await page.getByPlaceholder('Last Name', { exact: true }).fill(lastName);
    await page.locator('.oxd-input-group', { hasText: 'Employee Id' }).locator('input').fill(empID);



    await page.getByRole('button', { name: ' Save ' }).click();
    await page.waitForLoadState('networkidle');
    await page.getByRole('link', { name: 'PIM' }).click();
    await page.waitForLoadState('networkidle');

    await page.getByPlaceholder('Type for hints...').first().fill(`${firstName} ${lastName}`);
    await page.locator('.oxd-input-group', { hasText: 'Employee Id' }).locator('input').fill(empID);
    await page.getByRole('button', { name: ' Search ' }).click();
    await page.waitForLoadState('networkidle');

    const rows = page.locator('.oxd-table-body').getByRole('row');
    await expect(rows).toHaveCount(1);

    const cells = rows.first().getByRole('cell');
    await expect(cells.nth(1)).toHaveText(empID);
    await expect(cells.nth(2)).toHaveText(firstName);
    await expect(cells.nth(3)).toHaveText(lastName);

});

//Dependent dropdown — Job Title
test('checking a dependant dropdown', async ({ page }: { page: Page }) => {

    await page.getByRole('link', { name: 'Admin' }).click();
    await page.waitForLoadState('networkidle');
    await page.locator('.oxd-topbar-body-nav').locator('li', { hasText: 'Job ' }).click();
    await page.getByRole('menuitem', { name: 'Job Titles' }).click();
    await page.waitForLoadState('networkidle');

    await page.getByRole('button', { name: ' Add ' }).click();
    await page.waitForLoadState('networkidle');

    const jobTitle = 'missmalini';
    await page.locator(('.oxd-input-group'), { hasText: 'Job Title' }).locator('input').fill(jobTitle);

    await page.getByRole('button', { name: ' Save ' }).click();
    await page.waitForLoadState('networkidle');

    await page.getByRole('link', { name: 'PIM' }).click();
    await page.waitForLoadState('networkidle');

    await page.locator('.oxd-select-text-input').nth(2).click();
    await page.getByRole('option', { name: (jobTitle) }).click();


    await page.getByRole('button', { name: ' Search ' }).click();
    await page.waitForLoadState('networkidle');


    const rows = page.locator('.oxd-table-body').getByRole('row');
    await expect(rows).toHaveCount(1);

    const cells = rows.first().getByRole('cell');
    await expect(cells.nth(4)).toHaveText(jobTitle);

});


//Multi-filter table verification
test('looping and validating each status in a table', async ({ page }: { page: Page }) => {

    await page.getByRole('link', { name: 'PIM' }).click();
    await page.waitForLoadState('networkidle');
    await page.getByRole('link', { name: 'Employee List' }).click();
    await page.waitForLoadState('networkidle');
    expect(page.url()).toContain('/viewEmployeeList');

    await page.locator('.oxd-select-text.oxd-select-text--active').nth(0).click();
    await page.getByRole('option', { name: 'Full-Time Permanent' }).click();

    await page.getByRole('button', { name: ' Search ' }).click();
    await page.waitForLoadState('networkidle');

    const rows = page.locator('.oxd-table-body [role="row"]');
  const rowCount = await rows.count(); 
  expect(rowCount).toBeGreaterThan(0);

  

  for (let i = 0; i < rowCount; i++) {
    const statusCell = rows.nth(i).locator('[role="cell"]').nth(5);
    const statusText = (await statusCell.innerText()).trim();
    expect(statusText, `Row ${i} should show Full-Time Permanent`).toBe('Full-Time Permanent');
  }



})