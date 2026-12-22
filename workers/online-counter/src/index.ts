/**
 * Bộ đếm online cho Rubik A4 (T36: phương án C — Cloudflare Worker + Durable Object, WebSocket Hibernation).
 *
 * - Trình duyệt mở WebSocket tới `wss://<worker>/ws`; mỗi tab là một kết nối.
 * - Một Durable Object duy nhất ("global") giữ mọi kết nối. Khi có tab vào / ra, nó gửi `{"n": số kết nối}` cho tất cả.
 * - Trình duyệt không gửi gì lên (để không tốn quota 100.000 request/ngày của gói Free).
 * - Hibernation: object được ngủ khi không có sự kiện, không tính phí thời gian chạy.
 * - Không lưu trữ dữ liệu nào.
 */
import { DurableObject } from 'cloudflare:workers';
import { WS_PATH, countMessage, isAllowedOrigin, parseOrigins } from './logic';

export interface Env {
  PRESENCE: DurableObjectNamespace<Presence>;
  /** Ví dụ: "https://cva4com.github.io, http://localhost:*" */
  ALLOWED_ORIGINS?: string;
}

export class Presence extends DurableObject<Env> {
  async fetch(_request: Request): Promise<Response> {
    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    this.ctx.acceptWebSocket(server);
    this.broadcast();
    return new Response(null, { status: 101, webSocket: client });
  }

  async webSocketMessage(): Promise<void> {
    // Trình duyệt không cần gửi gì; bỏ qua mọi thông điệp.
  }

  async webSocketClose(ws: WebSocket, code: number): Promise<void> {
    try {
      ws.close(code === 1005 ? 1000 : code, 'bye');
    } catch {
      // đã đóng
    }
    this.broadcast(ws);
  }

  async webSocketError(ws: WebSocket): Promise<void> {
    this.broadcast(ws);
  }

  /** Gửi số kết nối hiện tại cho mọi tab, bỏ qua kết nối đang đóng. */
  private broadcast(closing?: WebSocket): void {
    const sockets = this.ctx.getWebSockets().filter((s) => s !== closing);
    const msg = countMessage(sockets.length);
    for (const s of sockets) {
      try {
        s.send(msg);
      } catch {
        // kết nối vừa đóng
      }
    }
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname !== WS_PATH) return new Response('Rubik A4 online counter', { status: 404 });
    if (request.headers.get('Upgrade')?.toLowerCase() !== 'websocket') {
      return new Response('Expected WebSocket', { status: 426 });
    }
    if (!isAllowedOrigin(request.headers.get('Origin'), parseOrigins(env.ALLOWED_ORIGINS))) {
      return new Response('Forbidden', { status: 403 });
    }
    const stub = env.PRESENCE.get(env.PRESENCE.idFromName('global'));
    return stub.fetch(request);
  },
} satisfies ExportedHandler<Env>;
