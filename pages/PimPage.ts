import type { Locator, Page } from '@playwright/test';

export class PimPage {
  readonly personalDetailsHeading: Locator;
  readonly employeeNameHeading: Locator;

  constructor(private readonly page: Page) {
    this.personalDetailsHeading = page.getByRole('heading', { name: 'Personal Details' });
    this.employeeNameHeading = page.getByRole('heading', { name: 'John123 Doe456' });
  }

  async openModule(): Promise<void> {
    await this.page.getByRole('link', { name: 'PIM' }).click();
  }

  async openAddEmployee(): Promise<void> {
    await this.page.getByRole('link', { name: 'Add Employee' }).click();
  }

  async addEmployee(firstName: string, lastName: string): Promise<void> {
    await this.page.getByRole('textbox', { name: 'First Name' }).fill(firstName);
    await this.page.getByRole('textbox', { name: 'Last Name' }).fill(lastName);
    await this.page.getByRole('button', { name: 'Save' }).click();
  }
}
