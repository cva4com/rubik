/** Dữ liệu trang Mua sắm (T28): ghép dữ liệu chung (src/data/products) với tên / mô tả theo ngôn ngữ. */
import { getCollection, type CollectionEntry } from 'astro:content';
import { resolveLocalized } from '../i18n/fallback';
import { getLocaleInfo, type Locale } from '../i18n';
import type { RegionId } from '../shop/stores';

export type ProductType = CollectionEntry<'productData'>['data']['type'];

/** Nhóm lọc "Loại" theo mockup M11. */
export const CATEGORIES = ['2x2', '3x3', 'big', 'other', 'accessory'] as const;
export type Category = (typeof CATEGORIES)[number];

export function categoryOf(type: ProductType): Category {
  if (type === '2x2' || type === '3x3') return type;
  if (/^\dx\d$/.test(type)) return 'big';
  if (['pyraminx', 'megaminx', 'skewb', 'square-1'].includes(type)) return 'other';
  return 'accessory';
}

export interface Product {
  id: string;
  name: string;
  blurb: string;
  brand: string;
  type: ProductType;
  category: Category;
  query: string;
  magnetic: boolean;
  kids: boolean;
  isFallback: boolean;
}

export async function getProducts(locale: Locale): Promise<Product[]> {
  const data = await getCollection('productData');
  const texts = resolveLocalized(await getCollection('products'), locale);
  const bySlug = new Map(texts.map((t) => [t.slug, t]));
  return data
    .sort((a, b) => a.data.order - b.data.order)
    .flatMap((d) => {
      const text = bySlug.get(d.id);
      if (!text) return [];
      return [
        {
          id: d.id,
          name: text.entry.data.name,
          blurb: text.entry.data.blurb,
          brand: d.data.brand,
          type: d.data.type,
          category: categoryOf(d.data.type),
          query: d.data.query,
          magnetic: d.data.magnetic,
          kids: d.data.kids,
          isFallback: text.isFallback,
        },
      ];
    });
}

export function defaultRegion(locale: Locale): RegionId {
  return getLocaleInfo(locale).shopRegion as RegionId;
}
