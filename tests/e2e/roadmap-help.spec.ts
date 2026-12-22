/** 002: Lộ trình 7 ngày (AC-6, AC-7) và Hỏi đáp & sửa cube (AC-8). */
import { expect, test } from '@playwright/test';

test('lộ trình: đánh dấu hoàn thành, tải lại và đổi ngôn ngữ vẫn giữ, đặt lại được', async ({ page }) => {
  await page.goto('vi/guides/7-days/');
  const days = page.locator('details.day');
  await expect(days).toHaveCount(7);
  await expect(days.first()).toHaveClass(/cur/);
  await days.first().locator('[data-mark]').click();
  await expect(days.first()).toHaveClass(/done/);
  await expect(days.nth(1)).toHaveClass(/cur/);
  await expect(page.locator('#doneCount')).toHaveText('1/7');
  await page.reload();
  await expect(page.locator('#doneCount')).toHaveText('1/7');
  await page.goto('en/guides/7-days/');
  await expect(page.locator('#doneCount')).toHaveText('1/7');
  await expect(page.locator('details.day').nth(1)).toHaveAttribute('open', '');
  page.once('dialog', (d) => d.accept());
  await page.locator('#resetRoadmap').click();
  await expect(page.locator('#doneCount')).toHaveText('0/7');
});

test('lộ trình: link bài đọc mở đúng trang, "Tự tạo" mở hộp thoại', async ({ page }) => {
  await page.goto('en/guides/7-days/');
  const day3 = page.locator('details.day').nth(2);
  await day3.locator('summary').click();
  await day3.locator('[data-selfmake]').first().click();
  await expect(page.locator('#selfmake [data-sm-list] li')).toHaveCount(4);
  await page.keyboard.press('Escape');
  await day3.locator('.tasks a').first().click();
  await expect(page).toHaveURL(/\/en\/guides\/3x3-beginner\/03-corners\/$/);
});

test('có lối vào lộ trình ở trang chủ, trang Học giải và bước 1 khoá cơ bản (AC-7)', async ({ page }) => {
  for (const url of ['vi/', 'vi/guides/', 'vi/guides/3x3-beginner/01-intro/']) {
    await page.goto(url);
    await expect(page.locator('a.roadmap[href$="/vi/guides/7-days/"]').first(), url).toBeVisible();
  }
});

test('hỏi đáp: lọc không dấu, lọc theo nhóm, trạng thái rỗng, link ở footer', async ({ page }) => {
  await page.goto('vi/');
  await page.locator('footer a[href$="/vi/help/"]').click();
  await expect(page).toHaveURL(/\/vi\/help\/$/);
  const qas = page.locator('details.qa');
  expect(await qas.count()).toBeGreaterThanOrEqual(12);

  const box = page.locator('#helpFilter');
  await box.fill('bat mieng');
  await expect(page.locator('details.qa:visible')).not.toHaveCount(0);
  await expect(page.locator('details#popped')).toBeVisible();
  await expect(page.locator('details#lost')).toBeHidden();
  await box.fill('');
  await page.locator('.pills [data-cat="repair"]').click();
  await expect(page.locator('section.cat:visible')).toHaveCount(1);
  await page.locator('.pills [data-cat=""]').click();
  await box.fill('nổ tung zzz');
  await expect(page.locator('#helpEmpty')).toBeVisible();
  await expect(page.locator('#helpEmptyText')).toContainText('nổ tung zzz');
});

test.describe('màn hình hẹp (AC-10)', () => {
  test.use({ viewport: { width: 360, height: 740 } });
  for (const url of ['vi/guides/7-days/', 'vi/help/'])
    test(`${url} không tràn ngang`, async ({ page }) => {
      await page.goto(url);
      const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(over).toBeLessThanOrEqual(0);
    });
});
