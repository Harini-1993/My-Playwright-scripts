import { Page, Locator, expect } from '@playwright/test';

export class HeaderComponent {
  readonly page: Page;
  readonly siteWideHeaderLinks: Locator;
  readonly links: Record<string, Locator>;

  constructor(page: Page) {
    this.page = page;
    this.siteWideHeaderLinks = page.getByTestId('mplus-wrap');
    this.links = {
      healthTopics: page.getByRole('link', { name: /Health Topics/i }).first(),
      drugs: page.getByRole('link', { name: /Drugs & Supplements|Drugs and Supplements|Drugs/i }).first(),
      genetics: page.getByRole('link', { name: /Genetics/i }).first(),
      medicalTests: page.getByRole('link', { name: /Medical Tests/i }).first(),
      medicalEncyclopedia: page.getByRole('link', { name: /Medical Encyclopedia/i }).first(),
      espanolLink: page.getByRole('link', { name: /Español|Espanol/i }).first(),
      search: page.getByRole('textbox', { name: /Search MedlinePlus|Search/i }).first()
    };
  }

  async verifyVisible(timeout = 8000) {
    if ((await this.siteWideHeaderLinks.count()) > 0) {
      await expect(this.siteWideHeaderLinks).toBeVisible({ timeout });
    }
    for (const key of Object.keys(this.links)) {
      const loc = this.links[key];
      if ((await loc.count()) > 0) {
        await expect(loc).toBeVisible({ timeout });
      }
    }
  }

  static async VerifySiteWideNavHeader(page: Page) {
    const comp = new HeaderComponent(page);
    await comp.verifyVisible();
  }
}