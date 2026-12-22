/**
 * Phần logic thuần của bộ đếm online (T37), không dùng API riêng của Cloudflare để test được bằng Vitest.
 * Không lưu IP, cookie hay bất kỳ dữ liệu nào của người xem: chỉ đếm số WebSocket đang mở.
 */

/** Đường dẫn WebSocket duy nhất của Worker. */
export const WS_PATH = '/ws';

/** Tách danh sách origin được phép từ biến môi trường (phân cách bằng dấu phẩy hoặc khoảng trắng). */
export function parseOrigins(raw: string | undefined): string[] {
  return (raw ?? '')
    .split(/[\s,]+/)
    .map((s) => s.trim().replace(/\/+$/, ''))
    .filter(Boolean);
}

/**
 * Origin có được phép kết nối không. Danh sách rỗng = cho phép mọi origin (chỉ dùng khi thử).
 * Hỗ trợ `http://localhost:*` để chạy thử máy cục bộ.
 */
export function isAllowedOrigin(origin: string | null, allowed: string[]): boolean {
  if (allowed.length === 0) return true;
  if (!origin) return false;
  const o = origin.replace(/\/+$/, '');
  return allowed.some((a) => {
    if (a.endsWith(':*')) {
      const prefix = a.slice(0, -2);
      return o === prefix || new RegExp(`^${escapeRe(prefix)}:\\d+$`).test(o);
    }
    return a === o;
  });
}

function escapeRe(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Thông điệp gửi cho trình duyệt: `{"n": số người online}`. */
export function countMessage(n: number): string {
  return JSON.stringify({ n: Math.max(0, Math.floor(n)) });
}

/** Đọc thông điệp từ Worker; trả về null nếu không hợp lệ. Dùng ở phía trình duyệt. */
export function parseCountMessage(data: unknown): number | null {
  if (typeof data !== 'string') return null;
  try {
    const v = JSON.parse(data) as { n?: unknown };
    return typeof v.n === 'number' && Number.isFinite(v.n) && v.n >= 0 ? Math.floor(v.n) : null;
  } catch {
    return null;
  }
}
