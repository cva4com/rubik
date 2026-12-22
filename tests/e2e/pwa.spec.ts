import { expect, test } from '@playwright/test';

test('PWA: manifest hợp lệ, có icon', async ({ request }) => {
  const res = await request.get('manifest.webmanifest');
  const m = await res.json();
  expect(m.display).toBe('standalone');
  expect(m.icons.some((i: { sizes: string }) => i.sizes === '512x512')).toBe(true);
  for (const i of m.icons) expect((await request.get(i.src)).status()).toBe(200);
});

test('PWA: mất mạng vẫn mở được Chơi online và Timer (AC-37)', async ({ page, context }) => {
  await page.goto('vi/');
  await page.evaluate(async () => {
    const reg = await navigator.serviceWorker.ready;
    // Chờ cài đặt xong (lưu sẵn Play / Timer).
    while (!reg.active) await new Promise((r) => setTimeout(r, 100));
  });
  await page.reload(); // để service worker điều khiển trang
  await context.setOffline(true);

  await page.goto('vi/timer/');
  await expect(page.locator('h1, .display, #display').first()).toBeVisible();
  await page.goto('vi/play/');
  await expect(page.locator('canvas').first()).toBeVisible({ timeout: 15000 });
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.waitForTimeout(500);
  expect(errors).toEqual([]);

  // Trang chưa từng xem → lỗi mạng (không có bản lưu).
  const res = await page.goto('vi/gallery/').catch(() => null);
  expect(res === null || !res.ok()).toBe(true);
  await context.setOffline(false);
});
