import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { fileURLToPath } from 'node:url';
import { LOCALES } from './src/i18n/locales';
import { generateOgImages } from './scripts/og/render';
import { writeServiceWorker } from './scripts/pwa/sw';

/**
 * Trang thật: https://cva4.com/rubik/ (GitHub Pages phân biệt hoa thường, base phải đúng `/rubik`).
 * Đổi tên miền: đặt SITE_URL=https://ten-mien và BASE_PATH=/ (xem README).
 */
const site = process.env.SITE_URL ?? 'https://cva4.com';
const base = process.env.BASE_PATH ?? '/rubik';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  vite: {
    build: {
      rolldownOptions: {
        output: {
          // cubing.js chạy một phần trong Web Worker: gom riêng để worker không kéo theo mã trang (dùng `document`).
          // Helper preload của Vite phải nằm nhóm riêng, nếu không nó bị gom vào chunk cubing và trang nào
          // có AlgPlayer cũng tải ngay 1,8 MB cubing.js (T35).
          codeSplitting: {
            groups: [
              { name: 'preload-helper', test: /preload-helper/, priority: 2 },
              { name: 'cubing', test: /[\\/]node_modules[\\/]cubing[\\/]/, priority: 1 },
            ],
          },
        },
      },
    },
  },
  integrations: [
    mdx(),
    {
      // Ảnh Open Graph theo tiêu đề từng trang (T30). Đặt OG=0 để bỏ qua khi build thử cho nhanh.
      name: 'rubik-og-images',
      hooks: {
        'astro:build:done': async ({ dir, logger }) => {
          if (process.env.OG === '0') return logger.info('og: bỏ qua (OG=0)');
          await generateOgImages(fileURLToPath(dir), base, (m) => logger.info(m));
        },
      },
    },
    {
      // Service worker cho PWA (T31): lưu sẵn trang Chơi online và Timer để dùng khi mất mạng.
      name: 'rubik-pwa',
      hooks: {
        'astro:build:done': async ({ dir, logger }) => {
          await writeServiceWorker(
            fileURLToPath(dir),
            base,
            LOCALES.map((l) => l.code),
            (m) => logger.info(m),
          );
        },
      },
    },
    sitemap({
      // Trang gốc chỉ để chuyển hướng ngôn ngữ, không đưa vào sitemap.
      filter: (page) => {
        const path = new URL(page).pathname;
        return path !== `${base.replace(/\/$/, '')}/` && !path.includes('/dev/');
      },
      i18n: {
        defaultLocale: 'en',
        locales: Object.fromEntries(LOCALES.map((l) => [l.code, l.htmlLang])),
      },
    }),
  ],
});
