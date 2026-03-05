import { readFileSync } from 'fs';
import { test, expect, Page, BrowserContext, Locator } from '@playwright/test';

let context: BrowserContext;
let page: Page;

interface UserRecord {
    TestCaseID: string;
    Product: string;
    Quantity: string;
    Customer: string;
    Street: string;
    City: string;
    Zip: string;
    Card: string;
    Expire: string;
    Result: string;

}

const rawData: string = readFileSync('./tests/TestData/Weborder_All_ScenarioData.json', 'utf-8');
const users: UserRecord[] = JSON.parse(rawData);




test.beforeAll(async ({ browser }) => {
    test.setTimeout(120000);
    context = await browser.newContext();
    page = await context.newPage();
    await page.goto('http://secure.smartbearsoftware.com/samples/TestComplete11/WebOrders/Login.aspx');
    await page.getByPlaceholder('Username').fill('Tester');
    await page.getByPlaceholder('Password').fill('test');
    await page.getByRole('button', { name: 'Login' }).click();
});

test.afterAll(async ({ browser }) =>  {
    test.setTimeout(120000)
    context = await browser.newContext();
    page = await context.newPage();
    await page.getByRole('link', { name: 'Logout' }).click();
    const loginButton: Locator = page.locator('#ctl00_MainContent_login_button');
    await expect(loginButton).toBeVisible();
});




for (const record of users) {
    test(`WebOrder AllScenario TC: ${record.TestCaseID}`, async ({ page }: { page: Page }) => {
        await page.goto('http://secure.smartbearsoftware.com/samples/TestComplete11/WebOrders/Login.aspx?ReturnUrl=%2fsamples%2fTestComplete11%2fWebOrders%2fProcess.aspx');
        await page.getByRole('link', { name: 'Order', exact: true }).click();
        await page.getByRole('combobox', { name: 'Product:*' }).fill(record.Product);
        await page.getByRole('textbox', { name: 'Quantity:*' }).fill(record.Quantity);
        await page.getByRole('textbox', { name: 'Customer name:*' }).fill(record.Customer);
        await page.getByRole('textbox', { name: 'Street:*' }).fill(record.Street);
        await page.getByRole('textbox', { name: 'City:*' }).fill(record.City);
        await page.getByRole('textbox', { name: 'Zip:*' }).fill(record.Zip);
        await page.getByRole('radio', { name: 'Visa' }).check();
        await page.getByRole('textbox', { name: 'Card Nr:*' }).fill(record.Card);
        await page.getByRole('textbox', { name: 'Expire date (mm/yy):*' }).fill(record.Expire);
        await page.getByRole('link', { name: 'Process' }).click();



        if (record.Result.trim() === 'New order has been successfully added.') {
        const successMsg = page.locator("//strong[normalize-space()='New order has been successfully added.']");
        await expect(successMsg).toHaveText(record.Result.trim());
        console.log(`[${record.TestCaseID}] Order created successfully`);
      } else {
        const errorMsg = page.locator("//span[@style='color: red; display: inline;']");
        await expect(errorMsg).toContainText(record.Result.trim());
        console.log(`[${record.TestCaseID}] Validation message verified`);
      }
    

    });
}
