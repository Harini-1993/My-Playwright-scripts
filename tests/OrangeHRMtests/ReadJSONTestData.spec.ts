import { test, expect } from '@playwright/test';
import { readFileSync } from 'fs';
import path from 'path';

interface LoginCard {
  username: string;
  password: string;
  expectSuccess: boolean;
}

const rawText = readFileSync(path.join('C:/Users/Lakshmipathih/PlaywrightPractice/tests/OrangeHRMtests', 'logindata.json'), 'utf-8');
const loginCards: LoginCard[] = JSON.parse(rawText);

loginCards.forEach((card, index) => {
  test(`Login attempt ${index + 1} - ${card.username}`, async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByPlaceholder('Username').fill(card.username);
    await page.getByPlaceholder('Password').fill(card.password);
    await page.getByRole('button', { name: 'Login' }).click();

    if (card.expectSuccess) {
      await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    } else {
      await expect(page.getByText('Invalid credentials')).toBeVisible();
    }
  });
});