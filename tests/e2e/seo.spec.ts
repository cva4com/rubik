import { expect, test } from '@playwright/test';

async function ld(page: import('@playwright/test').Page) {
  return page
    .locator('script[type="application/ld+json"]')
    .evaluateAll((els) => els.map((e) => JSON.parse(e.textContent ?? '{}') as Record<string, unknown>));
}

test('SEO bài viết: meta OG, ảnh OG tồn tại, JSON-LD Article + BreadcrumbList (AC-10)', async ({ page, request }) => {
  await page.goto('vi/articles/gods-number-is-20/');
  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'article');
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'vi');
  const img = await page.locator('meta[property="og:image"]').getAttribute('content');
  expect(img).toMatch(/\/Rubik\/og\/vi\/articles\/gods-number-is-20\.jpg$/);
  const res = await request.get(new URL(img!).pathname);
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('image/jpeg');

  const data = await ld(page);
  const article = data.find((d) => d['@type'] === 'Article')!;
  expect(article.headline).toBeTruthy();
  expect(article.datePublished).toBeTruthy();
  expect(article.image).toBe(img);
  const crumbs = data.find((d) => d['@type'] === 'BreadcrumbList')!;
  expect((crumbs.itemListElement as unknown[]).length).toBe(3);
});

test('SEO bước hướng dẫn: breadcrumb 4 cấp, mọi trang có canonical + hreflang', async ({ page }) => {
  await page.goto('en/guides/3x3-beginner/02-cross/');
  const data = await ld(page);
  const crumbs = data.find((d) => d['@type'] === 'BreadcrumbList')!;
  expect((crumbs.itemListElement as { name: string }[]).map((i) => i.name).length).toBe(4);
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
  await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(19);
});

test('robots.txt trỏ tới sitemap', async ({ request }) => {
  const res = await request.get('robots.txt');
  expect(await res.text()).toContain('sitemap-index.xml');
});
