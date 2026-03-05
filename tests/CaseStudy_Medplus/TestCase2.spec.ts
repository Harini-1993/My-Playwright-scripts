import { test, expect } from '@playwright/test';
import { HomePage } from '../PageObjects_Medplus/HomePage_Medplus';
import { HeaderComponent } from '../PageObjects_Medplus/HeaderNavigationMenu';

test('Validate site-wide header navigation consistency', async ({ page }) => {
    const home = new HomePage(page);
    const header = new HeaderComponent(page);

    // 1. Open MedlinePlus and navigate to Health Topics -> Asthma
    await page.goto('https://medlineplus.gov/');
    await home.waitForNetworkIdle();
    await home.waitForVisible(home.linkHealthTopics);
    await home.navigateToHealthTopics();
    await page.waitForLoadState('load');

    // navigate to "A" then click "Asthma"
    try {
        await page.getByRole('link', { name: /^A$/i }).first().click();
    } catch {
        const aText = page.getByText('A', { exact: true }).first();
        if ((await aText.count()) > 0) await aText.click();
    }
    const asthma = page.getByRole('link', { name: /Asthma/i }).first();
    await expect(asthma).toBeVisible({ timeout: 8000 });
    await asthma.click();
    await page.waitForLoadState('load');

    //  Verify header is visible
    await header.verifyVisible();

    //  Click "Drugs & Supplements"
    await expect(header.links.drugs).toBeVisible({ timeout: 8000 });
    await header.links.drugs.click();
    await page.waitForLoadState('load');

    //  Verify redirection to Drugs landing (heading or URL contains 'drug')
    const drugsTitle = page
        .locator('h1, h2, .page-title')
        .filter({ hasText: /Drugs|Drugs & Supplements|Drugs and Supplements/i })
        .first();
    try {
        await expect(drugsTitle).toBeVisible({ timeout: 8000 });
    } catch {
        expect(page.url().toLowerCase()).toContain('drug');
    }


    // navigate to "I" then click "Ibuprofen"and confirm header still displays
    try {
        await page.getByRole('link', { name: /^I$/i }).first().click();
    } catch {
        const aText = page.getByText('I', { exact: true }).first();
        if ((await aText.count()) > 0) await aText.click();
    }
    const Ibuprofen = page.getByRole('link', { name: /Ibuprofen/i }).first();
    await expect(Ibuprofen).toBeVisible({ timeout: 8000 });
    await Ibuprofen.click();
    await page.waitForLoadState('load');
    await header.verifyVisible();

    //  Click "Medical Tests" and verify landing and header intact
    await expect(header.links.medicalTests).toBeVisible({ timeout: 8000 });
    await header.links.medicalTests.click();
    await page.waitForLoadState('load');

    const medTestsTitle = page
        .locator('h1, h2, .page-title')
        .filter({ hasText: /Medical Tests/i })
        .first();
    try {
        await expect(medTestsTitle).toBeVisible({ timeout: 8000 });
    } catch {
        expect(page.url().toLowerCase()).toContain('medical-test');
    }

    await header.verifyVisible();
});