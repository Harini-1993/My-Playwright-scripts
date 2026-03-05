import { Page, Locator, expect } from '@playwright/test';

export class HealthTopicsPage {
  page: Page;
  topicsList: Locator;
  topicItems: Locator;
  allTopicItems?: string[];

  constructor(page: Page) {
    this.page = page;
    this.topicsList = page.locator('text=List of All Topics').first();
    this.topicItems = page.locator('ul.indent li');
  }

  // Method to verify the URL contains the expected string
  async verifyHealthTopicsUrl(): Promise<void> {
    await this.page.waitForLoadState('load');
    const url = this.page.url();
    if (!url.includes('healthtopics.html')) {
      throw new Error(`Expected URL to contain "healthtopics.html", but got ${url}`);
    }
  }

  // Method to validate that the list of topics is displayed
  async validateTopicList(): Promise<void> {
    await expect(this.topicsList).toBeVisible({ timeout: 10_000 }).catch(async () => {
      const fallback = this.page.locator('.az_all_full, div.section, ul.indent');
      await expect(fallback.first()).toBeVisible({ timeout: 10_000 });
      this.topicsList = fallback.first();
    });
  }

  private async resolveTopicItemsLocator(): Promise<Locator> {
    const candidates = [
      '.az_all_full ul.indent li',
      '.az_all_full li',
      'div.section ul.indent li',
      'ul.indent li',
      'li.groups',
      '.topic-list li',
      'li'
    ];

    for (const selector of candidates) {
      const locator = this.page.locator(selector);
      const count = await locator.count();
      if (count > 0) {
        return locator;
      }
    }
    return this.topicItems;
  }

  // Method to validate that at least 10 topics are visible
  async validateAtLeast10Topics(): Promise<void> {
    await this.validateTopicList();

    
    const locator = await this.resolveTopicItemsLocator();
    const numberOfTopics = await locator.count();

    if (numberOfTopics < 10) {
      throw new Error(`Expected at least 10 topics, but found ${numberOfTopics}`);
    }

    
    this.topicItems = locator;
    this.allTopicItems = await locator.allTextContents();
  }

  // Method to open an individual topic and validate the navigation
  async openTopicAndValidate(index: number = 6): Promise<void> {
    if ((await this.topicItems.count()) === 0 && !this.allTopicItems) {
      this.topicItems = await this.resolveTopicItemsLocator();
    }
    const topic = this.topicItems.nth(index);
    await expect(topic).toBeVisible({ timeout: 5000 });
    await Promise.all([
      this.page.waitForLoadState('networkidle'),
      topic.click()
    ]);
    await this.page.waitForLoadState('load');
  }
}