import { test, expect, Page } from '@playwright/test';
import { HomePage } from '../Page_Objects/HomePage';
import { SignInPage } from '../Page_Objects/SignInPage';
import { NavBar } from '../Page_Objects/components/NavBar';

test.describe('Verify Account Activity Transactions', () => {
  test('Verify the results for each account', async ({ page }: { page: Page }) => {
    const homePage = new HomePage(page);
    const loginPage = new SignInPage(page);
    const navbar = new NavBar(page);

    await homePage.visit();
    await homePage.clickOnSignIn();
    await loginPage.login(
      process.env.zeroBankUserName as string,
      process.env.zeroBankPassword as string);

    // Bypass SSL / go directly to Transfer Funds page
    await page.goto('http://zero.webappsecurity.com/bank/transfer-funds.html', {waitUntil: 'networkidle'});
    await navbar.clickOnTab('Account Activity');

    await page.waitForTimeout(2000);
    await page.selectOption('#aa_accountId', '2');
    const checkingRows = page.locator('#all_transactions_for_account tbody tr');
    await expect(checkingRows).toHaveCount(3);

    await page.waitForTimeout(2000);
    await page.selectOption('#aa_accountId', '4');
    const loanRows = page.locator('#all_transactions_for_account tbody tr');
    await expect(loanRows).toHaveCount(2);

    await page.waitForTimeout(2000);
    await page.selectOption('#aa_accountId', '6');
    const noResults = page.locator('.well');
    await expect(noResults).toBeVisible();
  });
});
