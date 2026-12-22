/** Tiến độ Lộ trình 7 ngày (002, T4): các ngày đã xong, lưu trên trình duyệt, dùng chung mọi ngôn ngữ. */
export const ROADMAP_KEY = 'rubik-a4:7days';

export function parseRoadmap(raw: string | null): number[] {
  try {
    const v = JSON.parse(raw ?? '') as { done?: unknown };
    if (!Array.isArray(v.done)) return [];
    return [...new Set(v.done.filter((n): n is number => Number.isInteger(n) && n >= 1 && n <= 7))].sort(
      (a, b) => a - b,
    );
  } catch {
    return [];
  }
}

export function loadRoadmap(): number[] {
  try {
    return parseRoadmap(localStorage.getItem(ROADMAP_KEY));
  } catch {
    return [];
  }
}

export function saveRoadmap(done: readonly number[]): void {
  try {
    localStorage.setItem(ROADMAP_KEY, JSON.stringify({ done }));
  } catch {
    /* Trình duyệt chặn lưu: tiến độ chỉ còn trong phiên này. */
  }
}
