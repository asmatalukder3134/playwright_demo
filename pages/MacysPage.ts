import { Page } from '@playwright/test';
import testData from '../test_data/testData.json';

export class MacysPage {
  private uname: string;
  private pw: string;
  private url: string;

  constructor() {
    this.uname = testData.uname;
    this.pw = testData.pw;
    this.url = testData.url;
  }

  public printLoginDetails(): void {
    console.log(`Username: ${this.uname}`);
    console.log(`Password: ${this.pw}`);
    console.log(`URL: ${this.url}`);
  }

  public async navigateToHome(page: Page): Promise<void> {
    await page.goto(this.url);
  }
}
