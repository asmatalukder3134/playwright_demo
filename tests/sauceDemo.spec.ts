import { test, expect } from '@playwright/test';

test('Sauce Demo Checkout Flow', async ({ page }) => {
  // Navigate to SauceDemo
  await page.goto('https://www.saucedemo.com/');
  await page.setViewportSize({ width: 1280, height: 720 });

  // Log current URL
  const currentUrl = page.url();
  console.log('title is:', currentUrl);

  // Login
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  // Playwright auto-handles alerts, but we simulate the check
  page.on('dialog', async (dialog) => {
    console.log('Alert detected:', dialog.message());
    await dialog.accept();
  });

  // Add to cart
  await page.click('[name="add-to-cart-sauce-labs-backpack"]');

  // Go to cart
  await page.click('[data-test="shopping-cart-badge"]');

  // Checkout
  await page.click('#checkout');
  await page.fill('#first-name', 'aaa');
  await page.fill('#last-name', '123');
  await page.fill('#postal-code', '7512');
  await page.click('#continue');

  const url2 = page.url();
  console.log('title2 is:', url2);

  // Verify finish button is visible and click
  const finishButton = page.locator('#finish');
  await expect(finishButton).toBeVisible();
  await finishButton.click();

  const url3 = page.url();
  console.log('title3 is:', url3);

  // Verify final text
  const actualText = 'Thank you for your order!';
  const expectedTextLocator = page.locator('text=Thank you for your order!');
  await expect(expectedTextLocator).toHaveText(actualText);
});
