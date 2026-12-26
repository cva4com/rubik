import { expect, test } from '@playwright/test';

test.use({ locale: 'vi-VN' });

const rubik = '.logo__home';

test('logo "Rubik": trang con → trang chủ ngôn ngữ → trang gốc, không bị chuyển hướng lại', async ({ page }) => {
  await page.goto('/rubik/vi/play/');
  await page.locator(rubik).click();
  await expect(page).toHaveURL(/\/rubik\/vi\/$/);

  await page.locator(rubik).click();
  await expect(page).toHaveURL(/\/rubik\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('h1')).toBeVisible();

  // Ở trang gốc, tải lại và bấm "Rubik" lần nữa vẫn ở lại
  await page.reload();
  await page.locator(rubik).click();
  await expect(page).toHaveURL(/\/rubik\/$/);
});

test('mở thẳng /rubik/ vẫn chuyển theo ngôn ngữ; "A4" trỏ về trang chính', async ({ page }) => {
  await page.goto('/rubik/');
  await expect(page).toHaveURL(/\/rubik\/vi\/$/);
  await expect(page.locator('.logo a[href="https://cva4.com/"]')).toHaveText('A4');
});
