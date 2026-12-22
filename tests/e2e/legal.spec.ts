import { expect, test } from '@playwright/test';

test('Trang pháp lý: có tiêu đề, mục lục, nhãn bản mẫu; footer dẫn đúng (AC-38)', async ({ page }) => {
  await page.goto('vi/');
  for (const href of ['legal/privacy/', 'legal/terms/', 'legal/affiliate/', 'contact/']) {
    await expect(page.locator(`footer a[href$="/vi/${href}"]`).first()).toBeVisible();
  }
  await page.goto('vi/legal/privacy/');
  await expect(page.locator('h1')).toHaveText('Chính sách riêng tư');
  await expect(page.locator('.meta')).toContainText('không phải tư vấn pháp lý');
  expect(await page.locator('.toc a').count()).toBeGreaterThanOrEqual(5);
  await page.goto('en/legal/affiliate/');
  await expect(page.locator('article')).toContainText(/as an Amazon Associate/i);
});

test('Không có banner cookie, trang không tự đặt cookie', async ({ page, context }) => {
  await page.goto('en/');
  await page.goto('en/articles/gods-number-is-20/');
  expect(await context.cookies()).toEqual([]);
  await expect(page.locator('[class*="cookie" i], [id*="cookie" i]')).toHaveCount(0);
});

test('Liên hệ: chỉ qua GitHub, không có form', async ({ page }) => {
  await page.goto('vi/contact/');
  await expect(page.locator('form')).toHaveCount(0);
  const links = await page.locator('.ways a').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href));
  for (const l of links) expect(l).toMatch(/^https:\/\/github\.com\/cva4com\/Rubik\//);
});

test('404 theo ngôn ngữ của URL', async ({ page }) => {
  const res = await page.goto('vi/khong-ton-tai/');
  expect(res?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText('Không tìm thấy trang');
  await expect(page.locator('a.primary')).toHaveAttribute('href', /\/vi\/$/);
  await page.goto('ja/nope/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'ja');
});

test('Cộng đồng + bình luận chưa cấu hình vẫn dẫn tới Discussions (AC-35)', async ({ page }) => {
  await page.goto('vi/community/');
  await expect(page.locator('a.btn')).toHaveAttribute('href', /github\.com\/cva4com\/Rubik\/discussions/);
  await page.goto('vi/blog/look-ahead/');
  await expect(page.locator('.comments')).toBeVisible();
  await expect(page.locator('.comments a[href*="discussions"]')).toBeVisible();
});
