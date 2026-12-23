# Bộ đếm online — Rubik A4

T36 đã chọn phương án C: Cloudflare Worker và Durable Object, dùng WebSocket Hibernation.

- Mỗi tab mở một WebSocket tới `wss://<worker>/ws`.
- Durable Object `global` đếm số kết nối đang mở và gửi `{"n": số}` cho mọi tab.
- Không lưu dữ liệu nào, không cookie.
- Chỉ nhận kết nối từ origin trong `ALLOWED_ORIGINS` (file `wrangler.jsonc`).

## Cài đặt lần đầu

Chỉ làm một lần, trên máy có Node 22.

1. Tạo tài khoản Cloudflare miễn phí tại https://dash.cloudflare.com/sign-up.
2. Trong thư mục này, cài gói rồi đăng nhập:

   ```bash
   cd workers/online-counter
   npm install
   npx wrangler login
   ```

   Lệnh `wrangler login` mở trình duyệt để bạn đăng nhập Cloudflare.

3. Deploy:

   ```bash
   npx wrangler deploy
   ```

   Lần đầu deploy, Cloudflare hỏi tên miền con `*.workers.dev`. Khi xong, lệnh in ra địa chỉ dạng `https://rubik-a4-online.<tên>.workers.dev`.

4. Điền địa chỉ WebSocket vào `src/data/online.json` của site, đổi `https` thành `wss` và thêm `/ws`:

   ```json
   { "endpoint": "wss://rubik-a4-online.<tên>.workers.dev/ws" }
   ```

   Cách khác: đặt biến `PUBLIC_ONLINE_ENDPOINT` lúc build, ví dụ trong GitHub Actions.

5. Commit và push. Header sẽ hiện chấm xanh kèm số người online.

Dùng tên miền riêng cho site thì thêm tên miền đó vào `ALLOWED_ORIGINS` rồi deploy lại.

## Giới hạn gói miễn phí

Gói Workers Free cho 100.000 request mỗi ngày, tính cả request tới Durable Object và tin nhắn WebSocket gửi lên. Giới hạn đặt lại lúc 00:00 UTC.

- Mỗi lần mở trang tính khoảng 2 request (1 tới Worker, 1 tới Durable Object).
- Trình duyệt không gửi tin nhắn lên. Số người online do server đẩy xuống nên không tính vào quota.
- Như vậy gói miễn phí chịu được khoảng 50.000 lượt mở trang mỗi ngày.
- Vượt quota thì kết nối bị từ chối và bộ đếm tự ẩn. Phần còn lại của site không bị ảnh hưởng.

## Chạy thử trên máy

```bash
npx wrangler dev --port 8787
# ở thư mục gốc của site:
PUBLIC_ONLINE_ENDPOINT=ws://127.0.0.1:8787/ws npm run build && npx tsx scripts/serve-dist.ts
```

Mở http://localhost:4321/rubik/vi/ trong 3 tab, header hiện "3 đang online". Đóng một tab, số giảm còn 2.
