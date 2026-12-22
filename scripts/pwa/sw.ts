/**
 * Service worker cho PWA (T31, AC-37), sinh lúc build.
 * - Cài đặt: lưu sẵn trang Chơi online và Timer (theo ngôn ngữ truyền qua `sw.js?lang=xx`) cùng mọi
 *   file JS / CSS / phông mà hai trang đó cần (dò theo chuỗi import trong dist/_astro).
 * - Khi dùng: trang HTML lấy mạng trước, mất mạng thì dùng bản đã lưu (trang đã xem cũng được lưu);
 *   file trong /_astro/ (tên có mã băm, không đổi) lấy cache trước.
 * - Mỗi lần build có phiên bản mới → cache cũ bị xoá khi service worker mới kích hoạt.
 */
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const ASSET_RE = /["'`(]\s*(?:\.\/|\/[\w-]*\/?_astro\/|\.\.\/_astro\/)?([\w.@-]+\.(?:js|mjs|css|woff2?|wasm))["'`)]/g;

async function collectAssets(dist: string, base: string, entryHtml: string[]): Promise<string[]> {
  const astroDir = join(dist, '_astro');
  const found = new Set<string>();
  const queue: string[] = [];
  const add = (name: string) => {
    if (!found.has(name) && existsSync(join(astroDir, name))) {
      found.add(name);
      queue.push(name);
    }
  };
  for (const file of entryHtml) {
    const html = await readFile(file, 'utf8');
    for (const m of html.matchAll(/(?:src|href)="[^"]*\/_astro\/([^"?#]+)"/g)) add(m[1]);
    for (const m of html.matchAll(/\/_astro\/([\w.@-]+\.(?:js|css|woff2?))/g)) add(m[1]);
  }
  while (queue.length) {
    const name = queue.shift()!;
    if (!/\.(js|mjs|css)$/.test(name)) continue;
    const text = await readFile(join(astroDir, name), 'utf8');
    for (const m of text.matchAll(ASSET_RE)) add(m[1]);
  }
  const prefix = `${base.replace(/\/?$/, '/')}_astro/`;
  return [...found].sort().map((n) => prefix + n);
}

export async function writeServiceWorker(dist: string, base: string, locales: readonly string[], log = console.log) {
  const b = base.replace(/\/?$/, '/');
  const pages = ['play/', 'timer/'];
  const entries = locales.flatMap((l) => pages.map((p) => join(dist, l, p, 'index.html'))).filter((f) => existsSync(f));
  const assets = await collectAssets(dist, base, entries);
  const shared = [...assets, `${b}manifest.webmanifest`, `${b}favicon.svg`, `${b}icons/icon-192.png`];
  const version = createHash('sha256')
    .update(JSON.stringify(shared))
    .update(String(Date.now()))
    .digest('hex')
    .slice(0, 12);
  const sw = `/* Rubik A4 service worker — sinh tự động lúc build (scripts/pwa/sw.ts). */
const VERSION = ${JSON.stringify(version)};
const BASE = ${JSON.stringify(b)};
const LOCALES = ${JSON.stringify(locales)};
const PAGES = ${JSON.stringify(pages)};
const SHARED = ${JSON.stringify(shared)};
const PRECACHE = 'rubik-a4-pre-' + VERSION;
const PAGES_CACHE = 'rubik-a4-pages';
const ASSETS_CACHE = 'rubik-a4-assets-' + VERSION;
const MAX_PAGES = 120;

function langOf() {
  const l = new URL(self.location.href).searchParams.get('lang');
  return LOCALES.includes(l) ? l : 'en';
}

self.addEventListener('install', (event) => {
  const lang = langOf();
  const urls = [...PAGES.map((p) => BASE + lang + '/' + p), ...SHARED];
  event.waitUntil(
    caches
      .open(PRECACHE)
      .then((c) => c.addAll(urls))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => (k.startsWith('rubik-a4-pre-') && k !== PRECACHE) || (k.startsWith('rubik-a4-assets-') && k !== ASSETS_CACHE))
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

async function trim(cache) {
  const keys = await cache.keys();
  for (const k of keys.slice(0, Math.max(0, keys.length - MAX_PAGES))) await cache.delete(k);
}

async function page(request) {
  const cache = await caches.open(PAGES_CACHE);
  try {
    const res = await fetch(request);
    if (res.ok && res.type === 'basic') {
      cache.put(request, res.clone()).then(() => trim(cache));
    }
    return res;
  } catch (err) {
    const hit = (await cache.match(request, { ignoreSearch: true })) || (await caches.match(request, { ignoreSearch: true }));
    if (hit) return hit;
    throw err;
  }
}

async function asset(request) {
  const hit = await caches.match(request);
  if (hit) return hit;
  const res = await fetch(request);
  if (res.ok && res.type === 'basic') (await caches.open(ASSETS_CACHE)).put(request, res.clone());
  return res;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return;
  if (url.pathname.startsWith(BASE + 'pagefind/')) return;
  if (req.mode === 'navigate') return event.respondWith(page(req));
  if (url.pathname.startsWith(BASE + '_astro/') || SHARED.includes(url.pathname)) return event.respondWith(asset(req));
});
`;
  await writeFile(join(dist, 'sw.js'), sw);
  log(`pwa: sw.js ${version}, lưu sẵn ${shared.length} file chung + ${pages.length} trang/ngôn ngữ`);
  return { version, assets: shared };
}
