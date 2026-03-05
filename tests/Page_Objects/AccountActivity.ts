import { expect, Locator, Page } from "@playwright/test";
export class AccountActivityPage {
    readonly page: Page;
    readonly showTransactionsTab: Locator;
    readonly findTransactionsTab: Locator;
    readonly checkNumberOfRecs: Locator;
    readonly noRecsFound: Locator;
   
    constructor(page: Page) {
        this.page = page;
        this.showTransactionsTab = page.getByRole('link', { name: 'Show Transactions' });
        this.findTransactionsTab = page.getByRole('link', { name: 'Find Transactions' });      
        this.checkNumberOfRecs = page.locator('#all_transactions_for_account tbody tr');
        this.noRecsFound = page.locator('.well');
    }

    async chooseTransactionType(option: string){
        await this.page.selectOption('#aa_accountId', option);
    }

    async clickOnAccActivityTab(tabName: string) {
        switch (tabName) {
            case "Show Transactions":
                await this.showTransactionsTab.click();
                break;
            case "Find Transactions":
                await this.findTransactionsTab.click();
                break;
            default:
                throw new Error(`Tab "${tabName}" does not exist.`);
        }
    }



}

