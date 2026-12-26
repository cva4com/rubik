/** Cube 3D trong bài học: rời màn hình thì giải phóng WebGL, quay lại phải dựng được cube mới (AC-16, spec 004 AC-4). */
import { expect, test } from '@playwright/test';

test('cuộn cube ra khỏi màn hình rồi quay lại: cube 3D vẫn vẽ và phát được', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('vi/guides/3x3-cfop/03-oll/');
  const player = page.locator('.alg-player').first();
  const canvas = player.locator('canvas');
  const scrollTo = (top: 'end' | 'player') =>
    top === 'end'
      ? page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }))
      : player.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));

  await scrollTo('player');
  await expect(canvas).toHaveJSProperty('hidden', false);
  await scrollTo('end');
  await expect(canvas).toHaveJSProperty('hidden', true);
  await scrollTo('player');
  await expect(player.locator('.poster')).toHaveJSProperty('hidden', true);

  const lost = await canvas.evaluate((c) => (c as HTMLCanvasElement).getContext('webgl2')?.isContextLost());
  expect(lost).toBe(false);
  await player.locator('[data-act="end"]').click();
  expect(errors).toEqual([]);
});
