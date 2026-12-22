# Changelog: 002 — Hỗ trợ người mới

## CR-1 · 2026-12-22 21:23 · Model: Opus 5.5
- **Loại:** Tạo tính năng
- **Liên quan:** 001 — Rubik A4 website (đã hoàn thành T1–T38)

### Prompt

```text
tiếp tục triển khai plan
nếu đã triển khai xong thì hỏi tôi về các tính năng mới
```

### Câu hỏi làm rõ

| # | Câu hỏi | Trả lời của người dùng |
|---|---|---|
| 1 | Bạn muốn thêm tính năng mới nào cho Rubik A4? (gợi ý: Giải bằng camera / Thử thách hằng ngày / Luyện tập theo bài / Đấu online 2 người) | Giải bằng camera,1) Giải bằng camera, <br>2) Từ cục rubik hoàn trỉnh, hướng dẫn xoay để tạo ra ví dụ để bắt đầu học các giải<br>3) Gợi ý thêm tính năng khác dành cho người mới chưa biết gì. |
| 2 | Câu 1/3: Tính năng giải bằng camera áp dụng cho loại cube nào? | 2x2, 3x3 và các loại rubik khác nếu có thể. hoạch triển khai dần dần. không 1 lúc làm tất cả các việc. |
| 3 | Câu 2/3: "Từ cube hoàn chỉnh, hướng dẫn xoay để tạo ví dụ" — bạn muốn nó hoạt động thế nào? | Nút "Tự tạo trường hợp này" (Recommended) |
| 4 | Câu 3/3: Bạn muốn thêm tính năng nào cho người mới hoàn toàn? (chọn được nhiều mục) | "Tôi đang kẹt ở đâu?", Lộ trình 7 ngày, Hỏi đáp & sửa cube |
| 5 | Mình hiểu yêu cầu của bạn như trên, đúng chưa? | triển khai tính năng GĐ1: nút "Tự tạo trường hợp này", Hỏi đáp & sửa cube, Lộ trình 7 ngày. |
| 6 | Mockup M13 (Tự tạo trường hợp), M14 (Lộ trình 7 ngày), M15 (Hỏi đáp & sửa cube) đã sẵn sàng. Bạn duyệt chưa? | Duyệt, bắt đầu code FE/UI |
| 7 | Sửa lỗi màu lật gương (đỏ/cam bị đổi bên khi cầm vàng trên) trên toàn site, làm trước nút Tự tạo? | Sửa luôn (Recommended) |

### Đã sửa
- Tạo spec (AC-1 → AC-10), plan (T1 → T13), test, mockup M13–M15.

## Nhật ký triển khai
- 2026-12-22 21:33 — T1 mockup M13–M15 được duyệt · CR-1
- 2026-12-22 21:36 — T13 hoàn thành (Opus 5.5): `YELLOW_TOP` đổi sang vàng / cam / xanh lá / trắng / đỏ / xanh dương ở `src/cube/view.ts` và `src/lib/cube-diagram.ts`; 1711 unit test vẫn qua · CR-1
- 2026-12-22 21:38 — T2 hoàn thành (Opus 5.5): `src/lib/self-setup.ts`; 50 chuỗi `move.*`, `selfmake.*` cho en, vi; `tests/unit/self-setup.test.ts` · CR-1
- 2026-12-22 21:50 — T3 hoàn thành (Opus 5.5): `SelfSetupDialog.astro`, `self-setup-ui.ts`; nút trong `AlgPlayer.astro` và thẻ case của thư viện thuật toán; `tests/e2e/self-setup.spec.ts` (5 test); axe 0 lỗi ở 2 theme. Đổi cách làm: hình vẽ trên trình duyệt thay vì lúc build. Kiểm tra: lint, prettier, astro check 0 lỗi; vitest 1717 qua; Playwright 61/62 qua (1 test SEO lỗi vì build nhanh `OG=0` không tạo ảnh OG, không liên quan) · CR-1
- 2026-12-22 21:52 — Bạn chọn "tiếp tục triển khai các công việc của Sonnet" ở popup phân công → Opus 5.5 làm tiếp các việc [SONNET] · CR-1
- 2026-12-22 22:10 — T4, T5, T6, T7, T8, T10 hoàn thành (Opus 5.5): trang Lộ trình 7 ngày, trang Hỏi đáp, collection `roadmap` và `faq` (en, vi), 39 chuỗi UI mới, lối vào ở trang chủ / Học giải / bước 1 / footer / Liên hệ. Kiểm tra: lint, prettier, astro check 0 lỗi; vitest 1721 qua; Playwright 68/68 qua (build đủ ảnh OG); axe: 2 trang mới không có lỗi riêng (lỗi chung của header xem "Phát hiện thêm" số 3). Còn T9 (dịch 16 ngôn ngữ), T11 (chạy lại test), T12 · CR-1
- 2026-12-22 22:18 — T14, T15 (sửa lỗi có sẵn, bạn đồng ý) và T9, T11 hoàn thành (Sonnet 5.6). Đã ghi 338 file vào repo. Kiểm tra: lint, astro check 0 lỗi; prettier đã định dạng lại `Header.astro`; vitest 1721 qua; Playwright 68/68 qua; check-translations 0 lỗi thời, 0 thiếu. Còn T12 [OPUS] · CR-1
- 2026-12-22 22:30 — T12 hoàn thành (Opus 5.6): đối chiếu AC-1 → AC-10, kết quả ở plan. Thêm và làm luôn T16 (mô tả nước `B`, ngữ pháp và thuật ngữ bản dịch); sửa tiếp T15 (logo trên desktop, lần trước báo xong nhưng chưa hết vì lượt axe thiếu nhóm luật). Kiểm tra: lint, prettier, astro check 0 lỗi; vitest 1721 qua; Playwright 68/68 qua. Hai lỗi có sẵn mới ghi ở "Phát hiện thêm" số 5, 6 · CR-1
- 2026-12-22 22:54 — Bạn chọn "Sửa 3 lỗi có sẵn" → T17, T18, T19 hoàn thành (Opus 5.6). Kiểm tra: lint, prettier, astro check 0 lỗi; vitest 1721 qua; Playwright 69/69 qua; 0 link nội bộ hỏng · CR-1
