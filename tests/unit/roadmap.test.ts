/** 002 T4/T5: Lộ trình 7 ngày — tiến độ và liên kết nội dung (AC-6). */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import matter from 'gray-matter';
import { describe, expect, it } from 'vitest';
import { parseMoves } from '../../src/cube/notation';
import { parseRoadmap } from '../../src/lib/roadmap';

const ROOT = join(__dirname, '..', '..');

describe('parseRoadmap', () => {
  it('đọc danh sách ngày đã xong, bỏ giá trị lạ, sắp xếp, bỏ trùng', () => {
    expect(parseRoadmap('{"done":[3,1,1,9,0,"2",2.5,7]}')).toEqual([1, 3, 7]);
  });
  it('dữ liệu hỏng hoặc trống → chưa xong ngày nào', () => {
    expect(parseRoadmap(null)).toEqual([]);
    expect(parseRoadmap('xyz')).toEqual([]);
    expect(parseRoadmap('{"done":5}')).toEqual([]);
  });
});

describe('nội dung lộ trình', () => {
  const dir = join(ROOT, 'src/content/roadmap/en');
  const files = readdirSync(dir).filter((f) => f.endsWith('.md'));

  it('có đủ 7 ngày, mỗi ngày một số', () => {
    const days = files.map((f) => matter(readFileSync(join(dir, f), 'utf8')).data.day).sort();
    expect(days).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it('mọi bài "read" trỏ tới bài hướng dẫn có thật; mọi công thức "selfmake" đọc được', () => {
    for (const f of files) {
      const { data } = matter(readFileSync(join(dir, f), 'utf8'));
      for (const task of data.tasks as { kind: string; ref?: string; alg?: string; setup?: string }[]) {
        if (task.kind === 'read') {
          const base = join(ROOT, 'src/content/guides/en', task.ref!);
          expect(existsSync(`${base}.mdx`) || existsSync(`${base}.md`), `${f}: ${task.ref}`).toBe(true);
        }
        if (task.kind === 'selfmake') {
          expect(() => parseMoves(task.alg!, 3), f).not.toThrow();
          if (task.setup) expect(() => parseMoves(task.setup!, 3), f).not.toThrow();
        }
      }
    }
  });
});
