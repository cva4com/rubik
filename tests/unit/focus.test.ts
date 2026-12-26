/** Chế độ đen trắng (spec 004): quy tắc giữ màu cho mọi cube của hai khóa người mới. */
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { CubeModel, decodeState, encodeState, invertMoves, parseMoves } from '../../src/cube';
import { isoDiagram } from '../../src/lib/cube-diagram';
import { focusFor, startKeep } from '../../src/lib/focus';
import { LOCALES } from '../../src/i18n/locales';

const GUIDES = join(__dirname, '../../src/content/guides');
const COURSES = ['2x2-beginner', '3x3-beginner'];

interface Player {
  lesson: string;
  alg: string;
  setup?: string;
  n: number;
}
function players(lang: string): Player[] {
  return COURSES.flatMap((course) =>
    readdirSync(join(GUIDES, lang, course))
      .sort()
      .flatMap((file) =>
        [...readFileSync(join(GUIDES, lang, course, file), 'utf8').matchAll(/<AlgPlayer\s[^>]*>/g)].map(([tag]) => ({
          lesson: `${course}/${file.replace(/\.mdx$/, '')}`,
          alg: /\balg="([^"]*)"/.exec(tag)![1],
          setup: /\bsetup="([^"]*)"/.exec(tag)?.[1],
          n: Number(/\bsize=\{(\d)\}/.exec(tag)?.[1] ?? 3),
        })),
      ),
  );
}
const url = (lang: string, lesson: string) => `/rubik/${lang}/guides/${lesson}/`;
const VI = players('vi');
const startOf = (p: Player) =>
  new CubeModel(p.n).apply(p.setup ? parseMoves(p.setup, p.n) : invertMoves(parseMoves(p.alg, p.n)));

/** Số ô xám của từng cube, theo bảng "Ô giữ màu" trong spec. */
const GRAY: [string, number][] = [
  ['2x2-beginner/01-first-layer', 12],
  ['2x2-beginner/01-first-layer', 12],
  ['2x2-beginner/02-orient-top', 8],
  ['2x2-beginner/03-last-corners', 0],
  ['3x3-beginner/02-cross', 40],
  ['3x3-beginner/02-cross', 40],
  ['3x3-beginner/03-corners', 28],
  ['3x3-beginner/03-corners', 28],
  ['3x3-beginner/04-second-layer', 20],
  ['3x3-beginner/04-second-layer', 20],
  ['3x3-beginner/05-yellow-cross', 16],
  ['3x3-beginner/06-yellow-face', 12],
  ['3x3-beginner/07-finish', 4],
  ['3x3-beginner/07-finish', 0],
];

describe('focusFor (AC-1)', () => {
  it.each(LOCALES.map((l) => l.code))('%s: đủ 14 cube, cube nào cũng có quy tắc', (lang) => {
    const list = players(lang);
    expect(list).toHaveLength(14);
    for (const p of list) expect(focusFor(url(lang, p.lesson), p.alg), `${p.lesson} "${p.alg}"`).not.toBeNull();
  });

  it('bài ngoài thí điểm và trang khác: không có', () => {
    for (const path of [
      '2x2-ortega/02-oll',
      '3x3-cfop/03-oll',
      '4x4/01-centers',
      '3x3-beginner',
      '3x3-beginner/01-intro',
    ])
      expect(focusFor(url('vi', path), "R U R' U'"), path).toBeNull();
    expect(focusFor('/rubik/vi/play/', "R U R' U'")).toBeNull();
  });
});

describe('ô giữ màu (AC-3)', () => {
  it('số ô xám khớp bảng trong spec', () => {
    const got = VI.map((p) => [
      p.lesson,
      startKeep(focusFor(url('vi', p.lesson), p.alg)!, p.alg, p.setup, p.n).filter((k) => !k).length,
    ]);
    expect(got).toEqual(GRAY);
  });

  it.each(VI.filter((p) => /first-layer|03-corners/.test(p.lesson)))(
    '$lesson "$alg": góc trắng đang xoay ở trên giữ đủ ba màu',
    (p) => {
      const start = startOf(p);
      const keep = startKeep('firstLayer', p.alg, p.setup, p.n);
      const f = start.facelets();
      const nn = p.n * p.n;
      // Góc trước-phải-trên: U hàng cuối cột cuối, R hàng đầu cột đầu, F hàng đầu cột cuối
      const corner = [nn - 1, nn, 2 * nn + p.n - 1];
      expect(corner.map((i) => keep[i])).toEqual([1, 1, 1]);
      expect(corner.map((i) => f[i])).toContain(3);
    },
  );
});

describe('xám đi theo ô (AC-4, AC-5)', () => {
  it.each(VI)('$lesson "$alg": sau từng nước, cube tạo lại từ trạng thái đầu khớp với ô thật', (p) => {
    const rule = focusFor(url('vi', p.lesson), p.alg)!;
    const keep = startKeep(rule, p.alg, p.setup, p.n);
    const start = startOf(p);
    // Cách cube 3D làm: setState tạo lại ô, ô thứ i mang keep[i]
    const rebuilt = decodeState(encodeState(start));
    const marks = decodeState(encodeState(start));
    marks.stickers.forEach((s, i) => (s.color = keep[i]));
    parseMoves(p.alg, p.n).forEach((m, k, all) => {
      rebuilt.apply(m);
      marks.apply(m);
      // Cách tính độc lập: đi ngược từ cube đã giải tới sau nước k
      const rest = invertMoves(all.slice(k + 1));
      const truth = startKeep(rule, '', undefined, p.n);
      const solved = new CubeModel(p.n);
      solved.stickers.forEach((s, i) => (s.color = truth[i]));
      expect([...marks.facelets()]).toEqual([...solved.apply(rest).facelets()]);
    });
    expect(rebuilt.isSolved()).toBe(true);
  });
});

describe('isoDiagram (AC-10)', () => {
  it('không truyền keep hoặc giữ hết: hình y như cũ, không có ô xám', () => {
    for (const p of VI) {
      const cube = startOf(p);
      const plain = isoDiagram(cube);
      expect(plain).not.toContain('--cube-dim');
      expect(isoDiagram(cube, new Uint8Array(6 * p.n * p.n).fill(1))).toBe(plain);
    }
  });

  it('tô xám đúng số ô nhìn thấy, ô còn lại giữ nguyên màu', () => {
    for (const p of VI) {
      const cube = startOf(p);
      const keep = startKeep(focusFor(url('vi', p.lesson), p.alg)!, p.alg, p.setup, p.n);
      const nn = p.n * p.n;
      const fills = (svg: string) => [...svg.matchAll(/fill="var\(--cube-(\w+)\)"/g)].map((m) => m[1]);
      const [a, b] = [fills(isoDiagram(cube)), fills(isoDiagram(cube, keep))];
      expect(b.filter((c) => c === 'dim')).toHaveLength([...keep.slice(0, 3 * nn)].filter((k) => !k).length);
      b.forEach((c, i) => c !== 'dim' && expect(c).toBe(a[i]));
    }
  });
});
