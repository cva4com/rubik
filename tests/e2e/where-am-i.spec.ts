import { expect, test, type Page } from '@playwright/test';
import { CubeModel, parseMoves } from '../../src/cube';
import { isoDiagram } from '../../src/lib/cube-diagram';
import { toYellowTop } from '../../src/lib/cube-input';

const PATH = 'en/tools/where-am-i/';
/** Dãy màu trong hình, bỏ qua cách trình duyệt viết lại SVG. */
const colors = (svg: string) => [...svg.matchAll(/--cube-(\w+)/g)].map((m) => m[1]).filter((c) => c !== 'core');
const moves = (page: Page) => page.locator('#moves li b').allTextContents();

async function start(page: Page) {
  await page.goto(PATH);
  await page.locator('#example').click();
  await expect(page.locator('#msg')).toContainText('the cube is valid');
  await page.locator('#submit').click();
  await expect(page.locator('#guide')).toBeVisible();
}

test('Đang kẹt: cube chưa tô xong hoặc tô sai thì nút xem kết quả bị khoá (AC-1)', async ({ page }) => {
  await page.goto(PATH);
  await expect(page.locator('#msg')).toContainText('48 squares');
  await expect(page.locator('#submit')).toBeDisabled();
  await page.locator('#example').click();
  await expect(page.locator('#submit')).toBeEnabled();
  // Đổi một ô trắng thành vàng → trắng còn 8 ô
  await page.locator('.swatch[data-color="3"]').click();
  await page.locator('.cell:not([disabled])[style*="--cube-white"]').first().click();
  await expect(page.locator('#msg')).toContainText('White appears 8 times');
  await expect(page.locator('#submit')).toBeDisabled();
  await page.locator('#clear').click();
  await expect(page.locator('#msg')).toContainText('48 squares');
});

test('Đang kẹt: đi hết các lượt tới khi giải xong, quay lại được lượt trước (AC-2, 3, 5)', async ({ page }) => {
  await start(page);
  await expect(page.locator('#eyebrow')).toContainText('OF 7');
  await expect(page.locator('#title')).toBeFocused();
  await expect(page.locator('#back')).toBeDisabled();
  await expect(page.locator('#steps li.on')).toHaveCount(1);
  const first = await moves(page);
  expect(first.length).toBeGreaterThan(0);
  const before = await page.locator('#beforePic').innerHTML();
  await page.locator('#next').click();
  await page.locator('#back').click();
  expect(await moves(page)).toEqual(first);
  expect(await page.locator('#beforePic').innerHTML()).toBe(before);

  for (let i = 0; i < 60 && (await page.locator('#turnCard').isVisible()); i++) {
    // Áp đúng các nước đang hiện lên cube đang cầm: phải ra hình "Xoay xong sẽ thấy"
    const cells = await page.evaluate(() => JSON.parse(sessionStorage.getItem('rubik-a4:cube')!) as number[]);
    const shown = colors(await page.locator('#beforePic').innerHTML());
    const cube = ['', 'y', 'y2', "y'"]
      .map((h) => new CubeModel(3, toYellowTop(cells)).apply(parseMoves(h, 3)))
      .find((c) => String(colors(isoDiagram(c))) === String(shown));
    expect(cube, 'hình cách cầm phải là cube đang có').toBeTruthy();
    cube!.apply(parseMoves((await moves(page)).join(' '), 3));
    expect(colors(await page.locator('#afterPic').innerHTML())).toEqual(colors(isoDiagram(cube!)));
    await page.locator('#next').click();
  }
  await expect(page.locator('#title')).toContainText('Your cube is solved');
  await expect(page.locator('#steps li.done')).toHaveCount(7);
  await page.locator('#again').click();
  await expect(page.locator('#enter')).toBeVisible();
  await expect(page.locator('#enterTitle')).toBeFocused();
  await expect(page.locator('#submit')).toBeDisabled();
});

test('Đang kẹt: Xem 3D chỉ tải khi bấm, sang lượt khác thì ẩn (AC-3, 15)', async ({ page }) => {
  const scripts: string[] = [];
  page.on('request', (r) => r.resourceType() === 'script' && scripts.push(r.url()));
  await start(page);
  const loaded = scripts.length;
  await expect(page.locator('#view3d')).toBeHidden();
  await page.locator('#play3d').click();
  await expect(page.locator('#view3d')).toBeVisible();
  expect(scripts.length).toBeGreaterThan(loaded);
  await page.locator('#next').click();
  await expect(page.locator('#view3d')).toBeHidden();
});

test('Đang kẹt: màu được giữ khi sang Solver và quay lại (AC-7)', async ({ page }) => {
  await start(page);
  await page.locator('#next').click();
  const read = () => page.evaluate(() => sessionStorage.getItem('rubik-a4:cube'));
  const cube = await read();
  await page.goto('en/tools/solver/');
  await expect(page.locator('#msg')).toContainText('Valid cube');
  await page.goto(PATH);
  await expect(page.locator('#submit')).toBeEnabled();
  expect(await read()).toBe(cube);
});

test('Đang kẹt: 4 lối vào dẫn tới trang mới (AC-6)', async ({ page }) => {
  const link = 'a[href$="/en/tools/where-am-i/"]';
  for (const from of ['en/', 'en/guides/3x3-beginner/04-second-layer/', 'en/tools/solver/']) {
    await page.goto(from);
    await expect(page.locator(`main ${link}`).first(), from).toBeVisible();
  }
  await page.goto('en/help/');
  await page.locator('#lost summary').click();
  await page.locator(`#lost ${link}`).click();
  await expect(page.locator('h1')).toHaveText('Where am I stuck?');
});

test('Đang kẹt: không tràn ngang ở 360 px, cả hai màn hình (AC-15)', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  const overflow = () => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  for (const lang of ['vi', 'de', 'ta']) {
    await page.goto(`${lang}/tools/where-am-i/`);
    expect(await overflow(), lang).toBeLessThanOrEqual(0);
    await page.locator('#example').click();
    await page.locator('#submit').click();
    expect(await overflow(), `${lang} kết quả`).toBeLessThanOrEqual(0);
  }
});
