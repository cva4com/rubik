/**
 * Máy chủ tĩnh nhỏ phục vụ thư mục dist/ dưới đường dẫn base (mặc định /rubik/), giống GitHub Pages.
 * Dùng cho test E2E (Playwright) vì `astro preview` có thể tự chạy nền trong một số môi trường.
 *   npx tsx scripts/serve-dist.ts --port 4321
 */
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { createGzip } from 'node:zlib';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const { values } = parseArgs({ options: { port: { type: 'string', default: '4321' } } });
const DIST = resolve(fileURLToPath(new URL('../dist', import.meta.url)));
const BASE = `/${(process.env.BASE_PATH ?? '/rubik').replace(/^\/|\/$/g, '')}/`.replace(/^\/\/$/, '/');
const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.webmanifest': 'application/manifest+json',
};

/** Nén gzip các tệp văn bản như GitHub Pages, để số đo Lighthouse (T35) sát thực tế. */
const COMPRESSIBLE = new Set(['.html', '.js', '.css', '.json', '.xml', '.svg', '.webmanifest']);

function send(req: IncomingMessage, res: ServerResponse, status: number, file: string) {
  const type = TYPES[extname(file)] ?? 'application/octet-stream';
  const gzip = COMPRESSIBLE.has(extname(file)) && /\bgzip\b/.test(String(req.headers['accept-encoding'] ?? ''));
  res.writeHead(
    status,
    gzip ? { 'content-type': type, 'content-encoding': 'gzip', vary: 'Accept-Encoding' } : { 'content-type': type },
  );
  const stream = createReadStream(file);
  if (gzip) stream.pipe(createGzip()).pipe(res);
  else stream.pipe(res);
}

createServer((req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost');
  const pathname = decodeURIComponent(url.pathname);
  const notFound = join(DIST, '404.html');
  if (!pathname.startsWith(BASE)) {
    if (pathname === BASE.slice(0, -1)) {
      res.writeHead(301, { location: BASE }).end();
      return;
    }
    return existsSync(notFound) ? send(req, res, 404, notFound) : res.writeHead(404).end();
  }
  let file = normalize(join(DIST, pathname.slice(BASE.length)));
  if (!file.startsWith(DIST)) return res.writeHead(403).end();
  if (existsSync(file) && statSync(file).isDirectory()) {
    if (!pathname.endsWith('/')) {
      res.writeHead(301, { location: `${pathname}/` }).end();
      return;
    }
    file = join(file, 'index.html');
  }
  if (existsSync(file)) return send(req, res, 200, file);
  return existsSync(notFound) ? send(req, res, 404, notFound) : res.writeHead(404).end();
}).listen(Number(values.port), () => console.log(`dist/ tại http://localhost:${values.port}${BASE}`));
