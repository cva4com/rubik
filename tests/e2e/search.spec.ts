import { expect, test } from '@playwright/test';

for (const [lang, query] of [
  ['vi', 'CFOP'],
  ['en', 'CFOP'],
  ['th', 'CFOP'],
  ['ja', 'CFOP'],
  ['zh-cn', 'CFOP'],
] as const) {
  test(`Tìm kiếm ${lang}: "${query}" chỉ ra kết quả cùng ngôn ngữ (AC-36)`, async ({ page }) => {
    await page.goto(`${lang}/`);
    await page.locator('#searchOpen').click();
    const input = page.locator('#searchBox input');
    await expect(input).toBeVisible();
    await input.fill(query);
    const results = page.locator('.pagefind-ui__result-link');
    await expect(results.first()).toBeVisible({ timeout: 15000 });
    const hrefs = await results.evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).getAttribute('href')));
    expect(hrefs.length).toBeGreaterThan(0);
    for (const h of hrefs) expect(h).toContain(`/${lang}/`);
  });
}

test('Phím / mở ô tìm kiếm', async ({ page }) => {
  await page.goto('en/');
  await page.keyboard.press('/');
  await expect(page.locator('#searchDlg')).toBeVisible();
});
