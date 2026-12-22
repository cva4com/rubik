import { describe, expect, it } from 'vitest';
import { countMessage, isAllowedOrigin, parseCountMessage, parseOrigins } from '../../workers/online-counter/src/logic';
import { retryDelay } from '../../src/lib/online-counter';
import online from '../../src/data/online.json';

describe('bộ đếm online — Worker (T37, AC-40)', () => {
  it('tách danh sách origin', () => {
    expect(parseOrigins('https://a.github.io, http://localhost:*  https://b.com/')).toEqual([
      'https://a.github.io',
      'http://localhost:*',
      'https://b.com',
    ]);
    expect(parseOrigins(undefined)).toEqual([]);
  });

  it('chỉ nhận origin trong danh sách, localhost với mọi cổng', () => {
    const allowed = parseOrigins('https://cva4com.github.io, http://localhost:*');
    expect(isAllowedOrigin('https://cva4com.github.io', allowed)).toBe(true);
    expect(isAllowedOrigin('http://localhost:4321', allowed)).toBe(true);
    expect(isAllowedOrigin('http://localhost', allowed)).toBe(true);
    expect(isAllowedOrigin('https://evil.example', allowed)).toBe(false);
    expect(isAllowedOrigin('https://cva4com.github.io.evil.example', allowed)).toBe(false);
    expect(isAllowedOrigin('http://localhost.evil:80', allowed)).toBe(false);
    expect(isAllowedOrigin(null, allowed)).toBe(false);
    expect(isAllowedOrigin(null, [])).toBe(true);
  });

  it('thông điệp số người: tạo và đọc lại', () => {
    expect(countMessage(3)).toBe('{"n":3}');
    expect(countMessage(-2)).toBe('{"n":0}');
    expect(parseCountMessage(countMessage(42))).toBe(42);
    expect(parseCountMessage('{"n":"x"}')).toBeNull();
    expect(parseCountMessage('not json')).toBeNull();
    expect(parseCountMessage(new ArrayBuffer(2))).toBeNull();
  });
});

describe('bộ đếm online — trình duyệt', () => {
  it('thời gian chờ thử lại tăng dần, tối đa 60 giây', () => {
    expect([0, 1, 2, 3].map(retryDelay)).toEqual([2000, 4000, 8000, 16000]);
    expect(retryDelay(10)).toBe(60000);
  });

  it('cấu hình endpoint là wss:// hoặc để trống (ẩn bộ đếm)', () => {
    expect(online.endpoint === '' || /^wss:\/\/[^\s]+\/ws$/.test(online.endpoint)).toBe(true);
  });
});
