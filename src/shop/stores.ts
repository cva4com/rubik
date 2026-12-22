/**
 * Quy tắc chọn nơi bán theo khu vực (T27, AC-33, AC-34).
 *
 * - Mỗi sản phẩm chỉ khai báo từ khoá tìm kiếm (`query`); link được dựng thành trang tìm kiếm của
 *   từng cửa hàng. Cách này không bị "chết link" khi cửa hàng đổi trang sản phẩm.
 * - Khu vực mặc định lấy theo ngôn ngữ (`shopRegion` trong `src/i18n/locales.ts`); người xem đổi được.
 * - Mã affiliate nằm ở `src/data/shop/affiliate.json`. Ô để trống → link thường, không gắn nhãn
 *   affiliate. Ô có giá trị → gắn tham số / bọc link và đánh dấu `affiliate: true`.
 * Hàm thuần, chạy được ở cả build và trình duyệt.
 */

export type StoreId =
  'amazon' | 'aliexpress' | 'temu' | 'shopee' | 'lazada' | 'tiki' | 'taobao' | 'jd' | 'thecubicle' | 'speedcubeshop';

export interface StoreDef {
  id: StoreId;
  /** Tên hiển thị (tên thương hiệu, không dịch). */
  name: string;
  /** Dựng URL tìm kiếm từ từ khoá đã mã hoá. */
  search: (q: string) => string;
  /** Khoá trong affiliate.json (vd. `amazon.de`, `aliexpress`). */
  affiliateKey: string;
  /** Cờ hiển thị: mã quốc gia ISO hai chữ, hoặc `world`. */
  flag: string;
  /** Shop chuyên Rubik (hiện nhãn riêng). */
  specialty?: boolean;
}

const amazon = (tld: string, flag: string): StoreDef => ({
  id: 'amazon',
  name: `Amazon.${tld}`,
  search: (q) => `https://www.amazon.${tld}/s?k=${q}`,
  affiliateKey: `amazon.${tld}`,
  flag,
});
const shopee = (host: string, flag: string, label: string): StoreDef => ({
  id: 'shopee',
  name: `Shopee ${label}`,
  search: (q) => `https://${host}/search?keyword=${q}`,
  affiliateKey: `shopee.${flag}`,
  flag,
});
const lazada = (host: string, flag: string, label: string): StoreDef => ({
  id: 'lazada',
  name: `Lazada ${label}`,
  search: (q) => `https://${host}/catalog/?q=${q}`,
  affiliateKey: `lazada.${flag}`,
  flag,
});

const ALIEXPRESS: StoreDef = {
  id: 'aliexpress',
  name: 'AliExpress',
  search: (q) => `https://www.aliexpress.com/wholesale?SearchText=${q}`,
  affiliateKey: 'aliexpress',
  flag: 'world',
};
const TEMU: StoreDef = {
  id: 'temu',
  name: 'Temu',
  search: (q) => `https://www.temu.com/search_result.html?search_key=${q}`,
  affiliateKey: 'temu',
  flag: 'world',
};
const THECUBICLE: StoreDef = {
  id: 'thecubicle',
  name: 'TheCubicle',
  search: (q) => `https://www.thecubicle.com/search?q=${q}`,
  affiliateKey: 'thecubicle',
  flag: 'world',
  specialty: true,
};
const SPEEDCUBESHOP: StoreDef = {
  id: 'speedcubeshop',
  name: 'SpeedCubeShop',
  search: (q) => `https://speedcubeshop.com/search?q=${q}`,
  affiliateKey: 'speedcubeshop',
  flag: 'world',
  specialty: true,
};
const TIKI: StoreDef = {
  id: 'tiki',
  name: 'Tiki',
  search: (q) => `https://tiki.vn/search?q=${q}`,
  affiliateKey: 'tiki',
  flag: 'vn',
};
const TAOBAO: StoreDef = {
  id: 'taobao',
  name: '淘宝 Taobao',
  search: (q) => `https://s.taobao.com/search?q=${q}`,
  affiliateKey: 'taobao',
  flag: 'cn',
};
const JD: StoreDef = {
  id: 'jd',
  name: '京东 JD',
  search: (q) => `https://search.jd.com/Search?keyword=${q}`,
  affiliateKey: 'jd',
  flag: 'cn',
};

const SPECIALTY = [THECUBICLE, SPEEDCUBESHOP];
const amazonRegion = (tld: string, flag: string) => [amazon(tld, flag), ...SPECIALTY, ALIEXPRESS, TEMU];
const seaRegion = (host: [string, string], flag: string, label: string) => [
  shopee(host[0], flag, label),
  lazada(host[1], flag, label),
  ALIEXPRESS,
  TEMU,
  ...SPECIALTY,
];

/** Danh sách cửa hàng theo khu vực, xếp theo thứ tự ưu tiên. */
export const REGIONS = {
  'amazon-us': amazonRegion('com', 'us'),
  'amazon-pl': amazonRegion('pl', 'pl'),
  'amazon-jp': amazonRegion('co.jp', 'jp'),
  'amazon-br': amazonRegion('com.br', 'br'),
  'amazon-fr': amazonRegion('fr', 'fr'),
  'amazon-de': amazonRegion('de', 'de'),
  'amazon-in': amazonRegion('in', 'in'),
  'amazon-es': amazonRegion('es', 'es'),
  'amazon-it': amazonRegion('it', 'it'),
  'sea-vn': [
    shopee('shopee.vn', 'vn', 'Việt Nam'),
    lazada('www.lazada.vn', 'vn', 'Việt Nam'),
    TIKI,
    ALIEXPRESS,
    ...SPECIALTY,
  ],
  'sea-my': seaRegion(['shopee.com.my', 'www.lazada.com.my'], 'my', 'Malaysia'),
  'sea-id': seaRegion(['shopee.co.id', 'www.lazada.co.id'], 'id', 'Indonesia'),
  'sea-th': seaRegion(['shopee.co.th', 'www.lazada.co.th'], 'th', 'Thailand'),
  cn: [TAOBAO, JD, ALIEXPRESS],
  global: [ALIEXPRESS, ...SPECIALTY, TEMU, amazon('com', 'us')],
} satisfies Record<string, StoreDef[]>;

export type RegionId = keyof typeof REGIONS;
export const REGION_IDS = Object.keys(REGIONS) as RegionId[];

export function isRegion(v: unknown): v is RegionId {
  return typeof v === 'string' && v in REGIONS;
}

/** Một mục trong affiliate.json: tham số gắn thêm vào URL, hoặc mẫu bọc link có `{url}`. */
export interface AffiliateEntry {
  params?: Record<string, string>;
  wrap?: string;
}
export type AffiliateConfig = Record<string, AffiliateEntry | string | undefined>;

export interface ShopLink {
  store: StoreId;
  name: string;
  flag: string;
  url: string;
  affiliate: boolean;
  specialty: boolean;
}

/** Áp mã affiliate (nếu đã điền) lên một URL. */
export function applyAffiliate(
  url: string,
  entry: AffiliateEntry | string | undefined,
): { url: string; affiliate: boolean } {
  if (!entry || typeof entry === 'string') return { url, affiliate: false };
  const params = Object.entries(entry.params ?? {}).filter(([, v]) => typeof v === 'string' && v.trim() !== '');
  let out = url;
  if (params.length) {
    const u = new URL(out);
    for (const [k, v] of params) u.searchParams.set(k, v.trim());
    out = u.toString();
  }
  const wrap = entry.wrap?.trim();
  if (wrap && wrap.includes('{url}')) out = wrap.replace('{url}', encodeURIComponent(out));
  return { url: out, affiliate: out !== url };
}

/** Các link mua của một sản phẩm cho một khu vực, theo thứ tự ưu tiên. */
export function pickLinks(query: string, region: RegionId, config: AffiliateConfig = {}): ShopLink[] {
  const q = encodeURIComponent(query.trim()).replace(/%20/g, '+');
  return REGIONS[region].map((s) => {
    const { url, affiliate } = applyAffiliate(s.search(q), config[s.affiliateKey]);
    return { store: s.id, name: s.name, flag: s.flag, url, affiliate, specialty: Boolean(s.specialty) };
  });
}

/** Cờ emoji từ mã quốc gia; `world` → 🌏. */
export function flagEmoji(flag: string): string {
  if (flag === 'world' || flag.length !== 2) return '🌏';
  return String.fromCodePoint(...[...flag.toUpperCase()].map((c) => 0x1f1a5 + c.charCodeAt(0)));
}

/** Thuộc tính cho thẻ `<a>` dẫn ra cửa hàng (AC-34). */
export function linkRel(affiliate: boolean): string {
  return affiliate ? 'sponsored nofollow noopener' : 'nofollow noopener';
}
