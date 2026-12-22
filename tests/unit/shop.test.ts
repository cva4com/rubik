import { describe, expect, it } from 'vitest';
import { LOCALES } from '../../src/i18n/locales';
import { REGIONS, REGION_IDS, applyAffiliate, flagEmoji, isRegion, linkRel, pickLinks } from '../../src/shop/stores';
import affiliate from '../../src/data/shop/affiliate.json';

describe('pickLinks theo ngôn ngữ (T27)', () => {
  it.each(LOCALES.map((l) => [l.code, l.shopRegion] as const))('%s → khu vực %s hợp lệ, có link', (_code, region) => {
    expect(isRegion(region)).toBe(true);
    const links = pickLinks('GAN 356 M', region as never, affiliate);
    expect(links.length).toBeGreaterThanOrEqual(3);
    for (const l of links) {
      expect(() => new URL(l.url)).not.toThrow();
      expect(l.url.startsWith('https://')).toBe(true);
      expect(l.url).toContain('GAN+356+M');
      // Mã affiliate còn để trống → không link nào bị đánh dấu affiliate.
      expect(l.affiliate).toBe(false);
    }
  });

  it('vi → Shopee, Lazada, Tiki hiện trước', () => {
    expect(
      pickLinks('x x', 'sea-vn')
        .slice(0, 3)
        .map((l) => l.store),
    ).toEqual(['shopee', 'lazada', 'tiki']);
  });
  it('de → Amazon.de trước, có shop chuyên Rubik và AliExpress', () => {
    const l = pickLinks('x x', 'amazon-de');
    expect(l[0].name).toBe('Amazon.de');
    expect(l.some((x) => x.specialty)).toBe(true);
    expect(l.some((x) => x.store === 'aliexpress')).toBe(true);
  });
  it('mọi khu vực có ít nhất một kênh toàn cầu hoặc chuyên Rubik', () => {
    for (const r of REGION_IDS) {
      expect(REGIONS[r].some((s) => s.flag === 'world')).toBe(true);
    }
  });
  it('mã hoá ký tự đặc biệt trong từ khoá', () => {
    const [l] = pickLinks("Rubik's Cube 3x3 & more", 'amazon-us');
    expect(l.url).toBe("https://www.amazon.com/s?k=Rubik's+Cube+3x3+%26+more");
  });
});

describe('applyAffiliate', () => {
  it('ô trống → giữ nguyên', () => {
    expect(applyAffiliate('https://a.com/s?k=1', { params: { tag: '' } })).toEqual({
      url: 'https://a.com/s?k=1',
      affiliate: false,
    });
    expect(applyAffiliate('https://a.com/s?k=1', { wrap: '' }).affiliate).toBe(false);
    expect(applyAffiliate('https://a.com/s?k=1', undefined).affiliate).toBe(false);
  });
  it('có tag → gắn tham số', () => {
    const r = applyAffiliate('https://www.amazon.de/s?k=x', { params: { tag: 'rubika4-21' } });
    expect(r).toEqual({ url: 'https://www.amazon.de/s?k=x&tag=rubika4-21', affiliate: true });
  });
  it('có wrap → bọc link đã mã hoá', () => {
    const r = applyAffiliate('https://shopee.vn/search?keyword=x', { wrap: 'https://go.example/?u={url}' });
    expect(r.url).toBe('https://go.example/?u=https%3A%2F%2Fshopee.vn%2Fsearch%3Fkeyword%3Dx');
    expect(r.affiliate).toBe(true);
  });
  it('rel theo AC-34', () => {
    expect(linkRel(true)).toBe('sponsored nofollow noopener');
    expect(linkRel(false)).toBe('nofollow noopener');
  });
  it('mọi khoá affiliate của cửa hàng đều có trong affiliate.json', () => {
    const keys = new Set(REGION_IDS.flatMap((r) => REGIONS[r].map((s) => s.affiliateKey)));
    for (const k of keys) expect(Object.keys(affiliate)).toContain(k);
  });
  it('cờ', () => {
    expect(flagEmoji('vn')).toBe('🇻🇳');
    expect(flagEmoji('world')).toBe('🌏');
  });
});
