/**
 * Ảnh Open Graph tự sinh theo tiêu đề (T30, AC-10).
 * Sau khi build, đọc từng trang HTML trong dist/, lấy `og:title`, `og:image`, nhãn mục và `lang`,
 * vẽ thẻ 1200×630 bằng satori (chữ → path), resvg → điểm ảnh, sharp → JPEG, ghi đúng vào đường dẫn `og:image`.
 * Phông: Inter (Latin, Việt, Cyrillic) + Noto Sans theo chữ viết; chỉ nạp các tập con (subset)
 * chứa ký tự thật sự có trong tiêu đề, nên chạy nhanh dù gói phông CJK lớn.
 */
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join, relative } from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';

const require = createRequire(import.meta.url);

interface Face {
  family: string;
  weight: number;
  file: string;
  ranges: [number, number][];
}

function parseCss(pkg: string, weight: number): Face[] {
  const cssPath = require.resolve(`${pkg}/${weight}.css`);
  const css = require('node:fs').readFileSync(cssPath, 'utf8') as string;
  const faces: Face[] = [];
  for (const block of css.split('@font-face').slice(1)) {
    const family = /font-family: '([^']+)'/.exec(block)?.[1];
    const file = /url\(\.\/files\/([^)]+\.woff)\) format\('woff'\)/.exec(block)?.[1];
    const range = /unicode-range: ([^;]+);/.exec(block)?.[1];
    if (!family || !file || !range) continue;
    const ranges = range.split(',').map((r) => {
      const [a, b] = r.trim().replace(/^U\+/i, '').split('-');
      return [parseInt(a, 16), parseInt(b ?? a, 16)] as [number, number];
    });
    faces.push({ family, weight, file: join(dirname(cssPath), 'files', file), ranges });
  }
  return faces;
}

const FACES: Face[] = [
  ...parseCss('@fontsource/inter', 800),
  ...parseCss('@fontsource/inter', 600),
  ...parseCss('@fontsource/noto-sans-jp', 700),
  ...parseCss('@fontsource/noto-sans-kr', 700),
  ...parseCss('@fontsource/noto-sans-sc', 700),
  ...parseCss('@fontsource/noto-sans-tc', 700),
  ...parseCss('@fontsource/noto-sans-thai', 700),
  ...parseCss('@fontsource/noto-sans-tamil', 700),
  ...parseCss('@fontsource/noto-sans-devanagari', 700),
];

/** Phông CJK ưu tiên theo ngôn ngữ (chữ Hán dùng chung nhưng nét khác nhau). */
const CJK_ORDER: Record<string, string[]> = {
  ja: ['Noto Sans JP', 'Noto Sans SC', 'Noto Sans TC', 'Noto Sans KR'],
  ko: ['Noto Sans KR', 'Noto Sans JP', 'Noto Sans SC', 'Noto Sans TC'],
  'zh-CN': ['Noto Sans SC', 'Noto Sans TC', 'Noto Sans JP', 'Noto Sans KR'],
  'zh-TW': ['Noto Sans TC', 'Noto Sans SC', 'Noto Sans JP', 'Noto Sans KR'],
};
const DEFAULT_CJK = ['Noto Sans SC', 'Noto Sans TC', 'Noto Sans JP', 'Noto Sans KR'];

let families: string[] = [];
const fileCache = new Map<string, Buffer>();
async function load(file: string): Promise<Buffer> {
  let buf = fileCache.get(file);
  if (!buf) {
    buf = await readFile(file);
    fileCache.set(file, buf);
  }
  return buf;
}

/** Mỗi tập con một tên riêng: satori chỉ dò sang phông khác khi tên khác nhau. */
const faceName = (f: Face) => `${f.family}|${f.file.split('/').pop()}`;

async function fontsFor(text: string, lang: string) {
  const cps = new Set([...text].map((c) => c.codePointAt(0)!));
  const order = [
    'Inter',
    'Noto Sans Thai',
    'Noto Sans Tamil',
    'Noto Sans Devanagari',
    ...(CJK_ORDER[lang] ?? DEFAULT_CJK),
  ];
  const picked: Face[] = [];
  for (const family of order) {
    for (const f of FACES.filter((x) => x.family === family)) {
      if (family === 'Inter' && f.ranges.some(([a, b]) => a <= 0x41 && b >= 0x41)) {
        picked.push(f); // luôn có tập Latin cơ bản
        continue;
      }
      if ([...cps].some((c) => f.ranges.some(([a, b]) => c >= a && c <= b))) picked.push(f);
    }
  }
  families = picked.map(faceName);
  return Promise.all(
    picked.map(async (f) => ({
      name: faceName(f),
      data: await load(f.file),
      weight: f.weight as 600 | 700 | 800,
      style: 'normal' as const,
    })),
  );
}

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({
  type,
  props: { style, children },
});

const STICKERS = ['#ffd500', '#ffd500', '#009b48', '#ffd500', '#b71234', '#ffd500', '#0046ad', '#ffd500', '#ff5800'];

function card(title: string, section: string, siteName: string): Node {
  const size = title.length > 70 ? 52 : title.length > 40 ? 64 : 76;
  const cube = h(
    'div',
    {
      display: 'flex',
      flexShrink: 0,
      flexWrap: 'wrap',
      width: 252,
      height: 252,
      padding: 12,
      gap: 12,
      background: '#111118',
      borderRadius: 36,
    },
    STICKERS.map((c) => h('div', { width: 64, height: 64, background: c, borderRadius: 14 })),
  );
  return h(
    'div',
    {
      width: 1200,
      height: 630,
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: 64,
      background: 'linear-gradient(135deg, #0b0b10 0%, #17121f 100%)',
      color: '#f5f5f7',
      fontFamily: currentFamilies.map((f) => `"${f}"`).join(', '),
    },
    [
      h('div', { display: 'flex', alignItems: 'center', gap: 16, fontSize: 40, fontWeight: 800 }, [
        h('span', {}, 'Rubik'),
        h('span', { background: '#c8ff2e', color: '#0b0b10', padding: '2px 14px', borderRadius: 12 }, 'A4'),
        section
          ? h(
              'span',
              { marginLeft: 20, fontSize: 26, fontWeight: 600, color: '#a1a1b5', textTransform: 'uppercase' },
              section,
            )
          : h('span', {}, ''),
      ]),
      h('div', { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 48 }, [
        h(
          'div',
          {
            display: 'flex',
            flex: 1,
            maxWidth: 740,
            fontSize: size,
            fontWeight: 800,
            lineHeight: 1.12,
            letterSpacing: -1.5,
          },
          title,
        ),
        cube,
      ]),
      h('div', { display: 'flex', fontSize: 26, fontWeight: 600, color: '#a1a1b5' }, siteName),
    ],
  );
}

type Fonts = Awaited<ReturnType<typeof fontsFor>>;
let currentFamilies: string[] = [];

export async function renderOg(
  title: string,
  section: string,
  siteName: string,
  lang: string,
  prebuilt?: { fonts: Fonts; families: string[] },
): Promise<Buffer> {
  let fonts: Fonts;
  if (prebuilt) {
    fonts = prebuilt.fonts;
    families = prebuilt.families;
  } else {
    fonts = await fontsFor(`${title}${section}${siteName}RubikA4`, lang);
  }
  currentFamilies = families;
  const svg = await satori(card(title, section, siteName) as never, { width: 1200, height: 630, fonts });
  const img = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 }, font: { loadSystemFonts: false } }).render();
  // JPEG: nhỏ (~30 KB) và mã hoá nhanh hơn PNG nhiều lần; mạng xã hội đều nhận.
  return sharp(img.pixels, { raw: { width: img.width, height: img.height, channels: 4 } })
    .jpeg({ quality: 82 })
    .toBuffer();
}

const meta = (html: string, prop: string) =>
  new RegExp(`<meta[^>]+property="${prop}"[^>]+content="([^"]*)"`).exec(html)?.[1];
const decode = (s: string) =>
  s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

async function* htmlFiles(dir: string): AsyncGenerator<string> {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* htmlFiles(p);
    else if (e.name.endsWith('.html')) yield p;
  }
}

/** Vẽ ảnh OG cho mọi trang trong `distDir` có `og:image` trỏ vào `<base>og/`. */
export async function generateOgImages(distDir: string, base: string, log: (m: string) => void = console.log) {
  const start = Date.now();
  const seen = new Set<string>();
  const jobs: { out: string; title: string; section: string; site: string; lang: string }[] = [];
  const marker = base.replace(/\/?$/, '/');
  for await (const file of htmlFiles(distDir)) {
    const html = await readFile(file, 'utf8');
    const image = meta(html, 'og:image');
    const at = image?.indexOf(`${marker}og/`) ?? -1;
    if (!image || at < 0) continue;
    const rel = image.slice(at + marker.length);
    if (seen.has(rel)) continue;
    seen.add(rel);
    const url = meta(html, 'og:url');
    jobs.push({
      out: join(distDir, rel),
      title: decode(meta(html, 'og:title') ?? ''),
      section: decode(/<meta name="rubik:section" content="([^"]*)"/.exec(html)?.[1] ?? ''),
      site: url ? `${new URL(url).host}${base.replace(/\/$/, '')}` : 'Rubik A4',
      lang: /<html lang="([^"]+)"/.exec(html)?.[1] ?? 'en',
    });
  }
  // Nạp phông một lần cho mỗi ngôn ngữ (gộp mọi ký tự), để satori không phải phân tích lại phông mỗi ảnh.
  const byLang = new Map<string, typeof jobs>();
  for (const j of jobs) byLang.set(j.lang, [...(byLang.get(j.lang) ?? []), j]);
  let n = 0;
  for (const [lang, list] of byLang) {
    const fonts = await fontsFor(list.map((j) => j.title + j.section + j.site).join('') + 'RubikA4', lang);
    const prebuilt = { fonts, families: [...families] };
    for (const j of list) {
      await mkdir(dirname(j.out), { recursive: true });
      await writeFile(j.out, await renderOg(j.title, j.section, j.site, lang, prebuilt));
      n++;
    }
  }
  log(`og: ${n} ảnh trong ${((Date.now() - start) / 1000).toFixed(1)}s (${relative(process.cwd(), distDir)})`);
}
