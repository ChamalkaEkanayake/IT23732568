import { test, expect } from '@playwright/test';

test.describe('Positive Functional Tests – Singlish to Sinhala', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  const positiveCases = [
    { id: 'Pos_Fun_0001', input: 'mata gedhara wAda thiyenawaa.', expected: 'මට ගෙදර වැඩ තියෙනවා.' },
    { id: 'Pos_Fun_0002', input: 'mata yathura oonee.', expected: 'මට යතුර' },
    { id: 'Pos_Fun_0003', input: 'api heta enne naa.', expected: 'අපි හෙට එන්නේ නෑ' },
    { id: 'Pos_Fun_0004', input: 'oyaata awulak nA needha?', expected: 'ඔයාට අවුලක් නෑ නේද?' },
    { id: 'Pos_Fun_0005', input: 'ikmanata enna.', expected: 'ඉක්මනට එන්න' },
    { id: 'Pos_Fun_0006', input: 'mata ehema karanna widhihak nAhA.', expected: 'නැහැ' },
    { id: 'Pos_Fun_0007', input: 'api eliyata gihillaa passe film ekak balanawaa.', expected: 'අපි' },
    { id: 'Pos_Fun_0008', input: 'oya enavaanam chanuthi balan innavaa.', expected: 'එනවානම්' },
    { id: 'Pos_Fun_0009', input: 'karuNaakaralaa mata meka karala dhenna puLuvandha?', expected: 'කරුණාකරලා' },
    { id: 'Pos_Fun_0010', input: 'uba ohoma hitapan.', expected: 'හිටපන්' },
    { id: 'Pos_Fun_0011', input: 'nAA nAA ehema nAA.', expected: 'නැ නැ' },
    { id: 'Pos_Fun_0012', input: 'mama iiyee redhi heedhuwaa.', expected: 'හේදුවා' },
    { id: 'Pos_Fun_0013', input: 'oyaalaa kanavadha?', expected: 'ඔයාලා' },
    { id: 'Pos_Fun_0014', input: 'Whatsapp group call ekak thiyennee.', expected: 'Whatsapp' },
    { id: 'Pos_Fun_0015', input: 'api Dambulle yamu.', expected: 'Dambulle' },
    { id: 'Pos_Fun_0016', input: 'mata PDF eka labunaa.', expected: 'PDF' },
    { id: 'Pos_Fun_0017', input: 'Rs. 8500k yanawa wAdeeta.', expected: 'Rs.' },
    { id: 'Pos_Fun_0018', input: 'mamakadetayanavaa', expected: 'කඩේට' },
    { id: 'Pos_Fun_0019', input: 'mata chuu barayi.', expected: 'චූ' },
    { id: 'Pos_Fun_0020', input: 'beheth bonna.', expected: 'බෙහෙත්' },
    { id: 'Pos_Fun_0021', input: 'api yamu.', expected: 'අපි' },
    { id: 'Pos_Fun_0022', input: 'oya enne naeddha?', expected: 'නැද්ද' },
    { id: 'Pos_Fun_0023', input: 'api iiLaga sathiyee kaamaraya as karamu.', expected: 'සතියේ' },
    { id: 'Pos_Fun_0024', input: 'aayuboovan!', expected: 'ආයු' }
  ];

  for (const tc of positiveCases) {
    test(tc.id, async ({ page }) => {
      const inputBox = page.locator('#singlishText');
      const outputBox = page.locator('#sinhalaText');

      await inputBox.fill(tc.input);
      await page.waitForTimeout(500);

      const output = await outputBox.textContent();
      expect(output).toContain(tc.expected);
    });
  }

});
