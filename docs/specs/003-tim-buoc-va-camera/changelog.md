# Changelog: 003 — Tìm bước đang kẹt và quét camera 3×3

## CR-1 · 2026-12-22 23:07 · Model: Opus 5.6
- **Loại:** Tạo tính năng (GĐ2 trong lộ trình của 002)
- **Liên quan:** 002 (GĐ1), 001 (Solver)

### Prompt

```text
lập kế hoạch GĐ2
```

### Câu hỏi làm rõ

| # | Câu hỏi | Trả lời của người dùng |
|---|---|---|
| 1 | Câu 1/3: Sau khi người mới nhập màu cube, trang "Tôi đang kẹt ở đâu?" nên chỉ dẫn tới mức nào? | Bước hiện tại + nước cần làm (Recommended) |
| 2 | Câu 2/3: Quét màu 3x3 bằng camera nên hoạt động thế nào? | Camera trực tiếp + chọn ảnh có sẵn (Recommended) |
| 3 | Câu 3/3: Nút quét camera nên có ở những trang nào? | Cả Solver và "Tôi đang kẹt ở đâu?" (Recommended) |
| 4 | Mình hiểu yêu cầu GĐ2 như trên, đúng chưa? | Đúng, hãy bắt đầu |
| 5 | Mockup GĐ2 (M16–M20) đã sẵn sàng. Bạn duyệt chưa? | Duyệt, bắt đầu code FE/UI |

### Đã sửa
- Tạo spec (AC-1 → AC-15), plan (T1 → T15), test (FE-1 → FE-17), mockup M16–M20.

## Nhật ký triển khai
- 2026-12-22 23:07 — T1: làm xong mockup M16–M20, chờ duyệt (Opus 5.6). Thử nghiệm trước: bộ giải cơ bản đạt 300/300 cube; mô phỏng nhận màu theo ô tâm · CR-1
- 2026-12-22 23:08 — Mockup M16–M20 được duyệt · CR-1
- 2026-12-22 23:19 — T2, T3, T8, T9 hoàn thành (Opus 5.6). Việc [SONNET] chiếm 56% công sức còn lại nên Opus chỉ làm việc [OPUS]. Kiểm tra: lint, prettier, astro check 0 lỗi; vitest 1756 qua; Playwright 69/69 qua. Chưa có gì mới hiện trên giao diện · CR-1
- 2026-12-22 23:45 — T4–T7 hoàn thành (Sonnet 5.6) · CR-1. Trang `tools/where-am-i/`, 4 lối vào, chữ 18 ngôn ngữ (16 bản dịch máy, chưa người soát), test e2e. Khác mockup: thẻ "Cách nhập" chưa nhắc camera (chờ T11); nút ghi "Quay lại lượt trước" thay cho "nước trước" vì lùi cả một lượt; tên bước 1 và 4 dùng "Dấu cộng" theo đúng bài học.
- 2026-12-22 23:55 — T15 lần 1 (Opus 5.6): đợt 1 đạt AC-1…7, 14, 15 sau khi sửa. Đã sửa: câu "cube hợp lệ" tiếng Nga bị dịch thành "đã giải đúng"; thuật ngữ và cách xưng hô lệch bài học ở id, ms, zh-tw, de, hi, ta, ko, th, ja; bấm "Nhập cube khác" bị mất focus; test e2e chưa so các nước với hình. Kiểm tra: lint, prettier, astro check 0 lỗi; vitest 1756 qua; Playwright 75/75 qua. Hai phát hiện chờ xác nhận ở plan.md · CR-1
