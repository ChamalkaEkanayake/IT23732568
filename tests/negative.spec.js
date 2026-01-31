import { test, expect } from '@playwright/test';

test.describe('Negative Functional Tests – Robustness', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  const negativeCases = [
    'ado machan ela bn',
    'thx u bro',
    '@@@###$$$',
    'mama gedhara pogiren',
    'mama gedhara yanavaa 😊',
    'MAMA GEDHARA YANAVAA',
    '123456',
    '',
    'mmmaaa geddhraa ynvaaa',
    'mamagedharayanavaapihetaennavanam'
  ];

  negativeCases.forEach((input, index) => {
    test(`Neg_Fun_000${index + 1}`, async ({ page }) => {
      const inputBox = page.locator('#singlishText');
      const outputBox = page.locator('#sinhalaText');

      await inputBox.fill(input);
      await page.waitForTimeout(500);

      const output = await outputBox.textContent();
      expect(output).not.toBeNull();
    });
  });

});
