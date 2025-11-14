import { test } from '@playwright/test';
import { MacysPage } from '../pages/MacysPage';

test('Test Macy\'s Login Page', async ({ page }) => {
  const macys = new MacysPage();

  macys.printLoginDetails(); // Just prints for now
  await macys.navigateToHome(page);

  // You can add assertions or login interactions here
});
