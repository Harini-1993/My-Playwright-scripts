import { expect, Locator, Page } from '@playwright/test';

export class HomePage {
    readonly page: Page;
    readonly linkHealthTopics: Locator;
    readonly whatsNewSection: Locator;
    readonly newsItems: Locator;
    readonly rssLink: Locator;
    readonly rssFeedLink: Locator;
    readonly xmlFeedContent: Locator;


    constructor(page: Page) {
        this.page = page;
        this.linkHealthTopics = page.getByRole('link', { name: /^Health Topics$/i })
        this.whatsNewSection = page.getByRole('link', { name: 'What\'s New' });
        this.newsItems = page.getByRole('link', { name: 'Medical Encyclopedia Articles' });
        this.rssLink = page.getByRole('link',{name: 'Subscribe to RSS'});
        this.rssFeedLink = page.locator('//a[@href="https://www.nlm.nih.gov/listserv/rss_podcasts.html" and text()="NLM RSS Feeds for News and Webcasts"]');
        this.xmlFeedContent = page.getByRole('link', { name: 'What\'s New on MedlinePlus' })
    }

    async waitForNetworkIdle(): Promise<void> {
        await this.page.waitForLoadState('networkidle');
    }

    async waitForVisible(
        locators: Locator | Locator[],
        timeout: number = 10000
    ): Promise<void> {
        const list = Array.isArray(locators) ? locators : [locators];
        for (const locator of list) {
            await expect(locator).toBeVisible({ timeout });
        }
    }

    async navigateToHealthTopics(): Promise<void> {
        await this.linkHealthTopics.click();
    }



}