/** Chế độ đen trắng (spec 004). */
import { expect, test, type Page } from '@playwright/test';

const L1 = 'vi/guides/2x2-beginner/01-first-layer/';
const toggle = (p: Page) => p.locator('[data-bw-toggle]');
/** Số ô xám đang hiện trong hình tĩnh đầu tiên. */
const grayShown = (p: Page) =>
  p
    .locator('.alg-player .poster')
    .first()
    .evaluate(
      (el) =>
        [...el.querySelectorAll('polygon[fill="var(--cube-dim)"]')].filter((x) => x.getBoundingClientRect().width > 0)
          .length,
    );

test('mặc định tắt; bấm một nút đổi mọi cube; nhớ khi sang bài và tải lại (AC-1, 2, 6, 10)', async ({ page }) => {
  await page.goto(L1);
  await expect(toggle(page)).toHaveCount(2);
  await expect(toggle(page).first()).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('.bw p').first()).toBeHidden();

  await toggle(page).first().click();
  await expect(toggle(page).nth(1)).toHaveAttribute('aria-pressed', 'true');
  await expect(toggle(page).first()).toContainText('Bật');
  await expect(page.locator('.bw p').first()).toHaveText('Ô có màu: cần nhìn. Ô xám: bỏ qua.');

  await page.goto('vi/guides/3x3-beginner/03-corners/');
  await expect(toggle(page).first()).toHaveAttribute('aria-pressed', 'true');
  await page.reload();
  await expect(toggle(page).first()).toHaveAttribute('aria-pressed', 'true');

  await toggle(page).first().click();
  await page.reload();
  await expect(toggle(page).first()).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('html')).not.toHaveAttribute('data-bw');
});

test('bước mà ô nào cũng quan trọng có dòng giải thích riêng (AC-6)', async ({ page }) => {
  await page.goto('vi/guides/2x2-beginner/03-last-corners/');
  await toggle(page).click();
  await expect(page.locator('.bw p')).toHaveText('Bước này ô nào cũng quan trọng nên cube vẫn đủ màu.');
});

test('bài ngoài thí điểm không có nút (AC-1)', async ({ page }) => {
  for (const path of ['vi/guides/2x2-ortega/02-oll/', 'vi/guides/3x3-cfop/03-oll/']) {
    await page.goto(path);
    await expect(page.locator('.alg-player').first()).toBeVisible();
    await expect(toggle(page)).toHaveCount(0);
  }
});

test('không có JavaScript của player: đã bật từ trước thì hình tĩnh đã xám ngay (AC-5, 7)', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('rubik-a4:bw', '1'));
  await page.route(/\.js(\?.*)?$/, (r) => r.abort());
  await page.goto(L1);
  await expect(page.locator('html')).toHaveAttribute('data-bw', '');
  expect(await grayShown(page)).toBeGreaterThan(0);
});

test('không có WebGL: hình tĩnh đổi theo nút (AC-5)', async ({ page }) => {
  await page.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...rest: unknown[]) {
      return type.startsWith('webgl') ? null : (get as (...a: unknown[]) => unknown).call(this, type, ...rest);
    } as typeof get;
  });
  await page.goto(L1);
  expect(await grayShown(page)).toBe(0);
  await toggle(page).first().click();
  expect(await grayShown(page)).toBeGreaterThan(0);
});

test('trình duyệt chặn lưu trữ: nút vẫn chạy (AC-2)', async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.getItem = Storage.prototype.setItem = () => {
      throw new Error('blocked');
    };
  });
  await page.goto(L1);
  await toggle(page).first().click();
  await expect(toggle(page).first()).toHaveAttribute('aria-pressed', 'true');
});

test('bàn phím, nút đủ cao, không tràn ở 360 px (AC-9)', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto(L1);
  await toggle(page).first().focus();
  await page.keyboard.press('Space');
  await expect(toggle(page).first()).toHaveAttribute('aria-pressed', 'true');
  expect((await toggle(page).first().boundingBox())!.height).toBeGreaterThanOrEqual(44);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
});
