/**
 * Phía trình duyệt của bộ đếm online (T37, AC-40).
 * - Mở một WebSocket tới Worker; chỉ nhận `{"n": số}` và không gửi gì lên.
 * - Lỗi, bị từ chối, vượt quota (Cloudflare trả lỗi) → ẩn bộ đếm; thử lại theo backoff, tối đa vài lần.
 * - Tab ẩn quá 5 phút thì ngắt (không tính người đã rời máy); hiện lại thì kết nối lại.
 */
import { parseCountMessage } from '../../workers/online-counter/src/logic';

const MAX_RETRIES = 4;
const HIDDEN_DISCONNECT_MS = 5 * 60_000;

export function retryDelay(attempt: number): number {
  return Math.min(60_000, 2_000 * 2 ** attempt);
}

export function mountOnlineCounter(el: HTMLElement, endpoint: string, format: (n: number) => string): void {
  if (!endpoint || typeof WebSocket === 'undefined') return;
  const out = el.querySelector<HTMLElement>('[data-online-n]') ?? el;
  let ws: WebSocket | null = null;
  let attempt = 0;
  let retryTimer: number | undefined;
  let hiddenTimer: number | undefined;
  let stopped = false;

  const hide = () => {
    el.hidden = true;
  };

  const connect = () => {
    if (stopped || ws) return;
    let socket: WebSocket;
    try {
      socket = new WebSocket(endpoint);
    } catch {
      hide();
      return;
    }
    ws = socket;
    socket.onmessage = (e) => {
      const n = parseCountMessage(e.data);
      if (n === null || n < 1) return;
      attempt = 0;
      out.textContent = format(n);
      el.hidden = false;
    };
    socket.onclose = () => {
      ws = null;
      hide();
      if (stopped || document.hidden || attempt >= MAX_RETRIES) return;
      retryTimer = window.setTimeout(connect, retryDelay(attempt++));
    };
    socket.onerror = () => socket.close();
  };

  const disconnect = () => {
    window.clearTimeout(retryTimer);
    const s = ws;
    ws = null;
    if (s) {
      s.onclose = null;
      s.close(1000);
    }
    hide();
  };

  document.addEventListener('visibilitychange', () => {
    window.clearTimeout(hiddenTimer);
    if (document.hidden) {
      hiddenTimer = window.setTimeout(disconnect, HIDDEN_DISCONNECT_MS);
    } else if (!ws) {
      attempt = 0;
      connect();
    }
  });
  window.addEventListener('pagehide', () => {
    stopped = true;
    disconnect();
  });
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) {
      stopped = false;
      attempt = 0;
      connect();
    }
  });

  // Không chen vào lúc trang đang tải.
  const start = () => connect();
  if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(start, { timeout: 3000 });
  else setTimeout(start, 1500);
}
