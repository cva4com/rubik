/** 002 T2: "Tự tạo trường hợp này" — các nước dựng case từ cube đã giải và mô tả bằng lời (AC-3, AC-4). */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { CubeModel } from '../../src/cube/model';
import { invertMoves, parseMoves } from '../../src/cube/notation';
import { LOCALES } from '../../src/i18n/locales';
import { describeMove, moveInfo, setupMoves, setupTokens, type Dir } from '../../src/lib/self-setup';

const ROOT = join(__dirname, '..', '..');
const ui = (lang: string) => JSON.parse(readFileSync(join(ROOT, 'src/i18n/ui', `${lang}.json`), 'utf8'));
const EN = ui('en');
const trFor = (lang: string) => {
  const d = ui(lang);
  return (k: string) => d[k] ?? EN[k] ?? `<<${k}>>`;
};

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

interface Case {
  where: string;
  alg: string;
  setup?: string;
  n: number;
}

/** Mọi minh họa cube NxN trong hướng dẫn (mọi ngôn ngữ) và thư viện thuật toán. */
function allCases(): Case[] {
  const out: Case[] = [];
  for (const file of walk(join(ROOT, 'src/content/guides')).filter((f) => /\.mdx?$/.test(f))) {
    for (const tag of readFileSync(file, 'utf8').match(/<AlgPlayer\b[^>]*>/g) ?? []) {
      if (/\bpuzzle=/.test(tag)) continue;
      const attr = (name: string) => new RegExp(`\\b${name}="([^"]*)"`).exec(tag)?.[1];
      const size = /\bsize=\{(\d+)\}/.exec(tag)?.[1];
      out.push({ where: file, alg: attr('alg')!, setup: attr('setup'), n: size ? Number(size) : 3 });
    }
  }
  for (const f of readdirSync(join(ROOT, 'src/data/algorithms')).filter((x) => x.endsWith('.json'))) {
    const data = JSON.parse(readFileSync(join(ROOT, 'src/data/algorithms', f), 'utf8'));
    const n = Number(String(data.puzzle)[0]);
    for (const c of data.cases) for (const a of c.algs) out.push({ where: `${f}:${c.id}`, alg: a.alg, n });
  }
  return out;
}

const startState = (c: Case) =>
  new CubeModel(c.n).apply(c.setup ? parseMoves(c.setup, c.n) : invertMoves(parseMoves(c.alg, c.n))).facelets();

describe('moveInfo / describeMove', () => {
  const vi = trFor('vi');
  const en = trFor('en');

  it('mô tả nước mặt ngoài, có dấu phẩy và nửa vòng', () => {
    expect(describeMove('R', vi).text).toBe('Xoay mặt phải 1/4 vòng lên trên');
    expect(describeMove("R'", vi).text).toBe('Xoay mặt phải 1/4 vòng xuống dưới');
    expect(describeMove('U', vi).text).toBe('Xoay mặt trên 1/4 vòng sang trái');
    expect(describeMove("U'", vi).hint).toBe('phần phía trước đi sang phải');
    expect(describeMove('F', en).text).toBe('Turn the front face a quarter turn clockwise');
    // B: chiều theo quy ước ký hiệu (nhìn thẳng vào mặt sau); gợi ý tả chiều nhìn từ phía trước.
    expect(describeMove('B', en).text).toBe('Turn the back face a quarter turn clockwise');
    expect(describeMove('B', en).hint).toBe('seen from the front, the top moves to the left');
    expect(describeMove("B'", vi).text).toBe('Xoay mặt sau 1/4 vòng ngược chiều kim đồng hồ');
    expect(describeMove("Bw'", en).text).toBe('Turn the 2 back layers a quarter turn counterclockwise');
    expect(describeMove('D2', vi).text).toBe('Xoay mặt dưới nửa vòng (180°)');
  });

  it('nước rộng, lớp trong, lát giữa, xoay cả khối', () => {
    expect(describeMove('Rw', vi).text).toBe('Xoay 2 lớp bên phải 1/4 vòng lên trên');
    expect(describeMove('r', vi).text).toBe('Xoay 2 lớp bên phải 1/4 vòng lên trên');
    expect(describeMove("3Lw'", en).text).toBe('Turn the 3 left layers a quarter turn up');
    expect(describeMove('2R', vi).text).toBe('Xoay lớp thứ 2 tính từ bên phải 1/4 vòng lên trên');
    expect(describeMove('M', vi).text).toBe('Xoay lớp giữa dọc (giữa L và R) 1/4 vòng xuống dưới');
    expect(describeMove("E'", en).text).toBe(
      'Turn the middle horizontal slice (between U and D) a quarter turn to the left',
    );
    expect(describeMove('S', en).hint).toBe('seen from the front, the top moves to the right');
    expect(describeMove("y'", vi).text).toBe('Xoay cả khối cube 1/4 vòng sang phải');
    expect(describeMove('x2', en).text).toBe('Turn the whole cube half a turn (180°)');
  });

  it('hướng mô tả khớp với mô hình cube: cùng trục và cùng chiều quay thì cùng hướng', () => {
    const tokens = [
      'R',
      'L',
      'U',
      'D',
      'F',
      'B',
      'M',
      'E',
      'S',
      'x',
      'y',
      'z',
      'Rw',
      'Lw',
      'Uw',
      'Dw',
      'Fw',
      'Bw',
      '2R',
      '2L',
    ];
    const seen = new Map<string, Dir>();
    for (const base of tokens)
      for (const tok of [base, `${base}'`]) {
        const [mv] = parseMoves(tok, 4);
        const key = `${mv.axis}:${Math.sign(mv.turns)}`;
        const dir = moveInfo(tok).dir;
        if (!seen.has(key)) seen.set(key, dir);
        expect(dir, tok).toBe(seen.get(key));
      }
    // R (trục x, chiều của R) = phía trước đi lên; U = phía trước sang trái; F = thuận chiều kim đồng hồ.
    expect(moveInfo('R').dir).toBe('up');
    expect(moveInfo('U').dir).toBe('left');
    expect(moveInfo('F').dir).toBe('cw');
    expect(seen.size).toBe(6);
  });
});

describe('setupTokens cho mọi minh họa (AC-3)', () => {
  const cases = allCases();

  it('có đủ minh họa để kiểm tra', () => {
    expect(cases.length).toBeGreaterThan(200);
  });

  it('áp các nước "Tự tạo" lên cube đã giải ra đúng trạng thái bắt đầu của minh họa', () => {
    for (const c of cases) {
      const tokens = setupTokens(c.alg, c.setup, c.n);
      const got = new CubeModel(c.n).apply(parseMoves(tokens.join(' '), c.n)).facelets();
      expect(got, `${c.where}: ${c.alg}`).toEqual(startState(c));
      expect(tokens.length, c.where).toBe(setupMoves(c.alg, c.setup, c.n).length);
    }
  });

  it('mọi nước đều mô tả được ở mọi ngôn ngữ, không còn chỗ trống {…}', () => {
    const tokens = new Set(cases.flatMap((c) => setupTokens(c.alg, c.setup, c.n)));
    for (const { code } of LOCALES) {
      const tr = trFor(code);
      for (const tok of tokens) {
        const d = describeMove(tok, tr);
        expect(d.text + d.hint, `${code} ${tok}`).not.toMatch(/[{}]|<</);
      }
    }
  });
});
