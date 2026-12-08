import { expect, test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { PimPage } from '../pages/PimPage';

test('adds an employee and displays the employee profile', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const pimPage = new PimPage(page);

  await loginPage.open();
  await loginPage.login('Admin', 'admin123');
  await expect(page).toHaveURL(/\/web\/index\.php\/dashboard\/index/);

  await pimPage.openModule();
  await pimPage.openAddEmployee();
  await pimPage.addEmployee('John123', 'Doe456');

  await expect(page).toHaveURL(/\/web\/index\.php\/pim\/viewPersonalDetails\/empNumber\/\d+/);
  await expect(pimPage.personalDetailsHeading).toBeVisible();
  await expect(pimPage.employeeNameHeading).toBeVisible();
});
