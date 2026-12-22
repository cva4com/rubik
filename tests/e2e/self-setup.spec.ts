/** 002 T3: hộp thoại "Tự tạo trường hợp này" (AC-1, AC-2, AC-10). */
import { expect, test } from '@playwright/test';

test('mở hộp thoại, chuyển nước bằng nút và phím, bước cuối Luyện giải', async ({ page }) => {
  await page.goto('vi/guides/3x3-beginner/03-corners/');
  const player = page.locator('figure.alg-player').first();
  const btn = player.locator('[data-selfmake]');
  await expect(btn).toHaveText('Tự tạo trường hợp này');
  await btn.click();

  const dlg = page.locator('#selfmake');
  await expect(dlg).toBeVisible();
  const items = dlg.locator('[data-sm-list] li');
  const count = await items.count();
  expect(count).toBeGreaterThan(0);
  await expect(items.first()).toHaveClass(/cur/);
  await expect(items.first().locator('.d')).not.toBeEmpty();
  await expect(dlg.locator('[data-sm-prev]')).toBeDisabled();
  await expect(dlg.locator('[data-sm-pic] svg')).toBeVisible();

  await dlg.locator('[data-sm-next]').click();
  await expect(items.nth(1)).toHaveClass(/cur/);
  await expect(items.first()).toHaveClass(/done/);
  await page.keyboard.press('ArrowLeft');
  await expect(items.first()).toHaveClass(/cur/);

  for (let i = 0; i < count; i++) await page.keyboard.press('ArrowRight');
  await expect(dlg.locator('[data-sm-done]')).toBeVisible();
  await expect(dlg.locator('[data-sm-practice]')).toBeFocused();
  await dlg.locator('[data-sm-practice]').click();
  await expect(dlg).toBeHidden();
  await expect(player.locator('[data-status]')).toContainText('0');
});

test('Esc đóng hộp thoại và trả focus về nút', async ({ page }) => {
  await page.goto('en/guides/3x3-beginner/03-corners/');
  const btn = page.locator('[data-selfmake]').first();
  await btn.click();
  await expect(page.locator('#selfmake')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#selfmake')).toBeHidden();
  await expect(btn).toBeFocused();
});

test('minh họa Pyraminx không có nút Tự tạo', async ({ page }) => {
  await page.goto('en/guides/pyraminx/02-last-layer/');
  await expect(page.locator('figure.alg-player').first()).toBeVisible();
  await expect(page.locator('[data-selfmake]')).toHaveCount(0);
});

test('thư viện thuật toán: mỗi case có nút Tự tạo', async ({ page }) => {
  await page.goto('en/algorithms/pll/');
  const cards = page.locator('#cards .card');
  await expect(cards.first().locator('[data-selfmake]')).toBeVisible();
  expect(await page.locator('#cards [data-selfmake]').count()).toBe(await cards.count());
  await cards.first().locator('[data-selfmake]').click();
  await expect(page.locator('#selfmake [data-sm-list] li').first()).toBeVisible();
});

test.describe('màn hình hẹp (AC-10)', () => {
  test.use({ viewport: { width: 360, height: 740 } });
  test('hộp thoại không tràn ngang', async ({ page }) => {
    await page.goto('vi/guides/3x3-beginner/03-corners/');
    await page.locator('[data-selfmake]').first().click();
    const dlg = page.locator('#selfmake');
    await expect(dlg).toBeVisible();
    const box = (await dlg.boundingBox())!;
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(360);
    const overflow = await dlg.evaluate((el) => el.scrollWidth - el.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
});
