import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'csv-parse/sync';
import { expect, test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

type LoginCase = {
  Username: string;
  Password: string;
  Expected: 'Dashboard' | 'Invalid credentials';
};

const csvPath = join(__dirname, '../test_data/loginData.csv');
const loginCases = parse<LoginCase>(readFileSync(csvPath), {
  columns: true,
  skip_empty_lines: true,
  trim: true,
});

test.describe('CSV-driven login validation', () => {
  test.afterEach(async ({}, testInfo) => {
    const outcome = testInfo.status === testInfo.expectedStatus ? 'PASS' : 'FAIL';
    console.log(`${outcome}: ${testInfo.title}`);
  });

  for (const loginCase of loginCases) {
    test(`${loginCase.Username} login expects ${loginCase.Expected}`, async ({ page }) => {
      const loginPage = new LoginPage(page);

      await loginPage.open();
      await loginPage.login(loginCase.Username, loginCase.Password);

      if (loginCase.Expected === 'Dashboard') {
        await expect(page).toHaveURL(/\/web\/index\.php\/dashboard\/index/);
        await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
      } else {
        await expect(page.getByText('Invalid credentials', { exact: true })).toBeVisible();
      }
    });
  }
});
