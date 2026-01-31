import { test, expect } from '@playwright/test';

test('Pos_UI_0001 – Real-time output update', async ({ page }) => {
  await page.goto('/');

  const inputBox = page.locator('#singlishText');
  const outputBox = page.locator('#sinhalaText');

  await inputBox.type('mata gedhara wAda thiyenawaa', { delay: 100 });
  await page.waitForTimeout(500);

  const output = await outputBox.textContent();
  expect(output).toContain('ගෙදර');
});
