import { test, expect, Page } from '@playwright/test';
import { HomePage } from '../Page_Objects/HomePage';
import { SignInPage } from '../Page_Objects/SignInPage';
import { NavBar } from '../Page_Objects/components/NavBar';
import { BasePage } from '../Page_Objects/BasePage';
import { AccountActivityPage } from '../Page_Objects/AccountActivity';

test.describe('Verify Show Transactions in Account Activity', () => {
  test('Verify the records for different account', async ({ page }: { page: Page }) => {
    const homePage = new HomePage(page);
    const loginPage = new SignInPage(page);
    const navbar = new NavBar(page);
    const waitTime = new BasePage(page);
    const accountActivityPage = new AccountActivityPage(page);

    await homePage.visit();
    await homePage.clickOnSignIn();
    await loginPage.login(
      process.env.zeroBankUserName as string,
      process.env.zeroBankPassword as string);
       await page.goto('http://zero.webappsecurity.com/bank/transfer-funds.html', {waitUntil: 'networkidle'});
       await navbar.clickOnTab('Account Activity');
       await accountActivityPage.clickOnAccActivityTab('Show Transactions');
       
       await waitTime.wait(2000);
       await accountActivityPage.chooseTransactionType('2');
       await expect(accountActivityPage.checkNumberOfRecs).toHaveCount(3);

      await waitTime.wait(2000);
      await accountActivityPage.chooseTransactionType('2');
      await expect(accountActivityPage.checkNumberOfRecs).toHaveCount(3);

      await waitTime.wait(2000);
      await accountActivityPage.chooseTransactionType('4');
      await expect(accountActivityPage.checkNumberOfRecs).toHaveCount(2);

      await waitTime.wait(2000);
      await accountActivityPage.chooseTransactionType('6');
      await expect(accountActivityPage.noRecsFound).toBeVisible();


  });


});