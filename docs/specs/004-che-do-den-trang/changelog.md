# Changelog: 004 — Chế độ đen trắng (thí điểm)

## CR-1 · 2026-12-26 14:47 · Model: Opus 5.6
- **Loại:** Tạo tính năng

### Prompt

```text
Lên kế hoạch cho tính năng mới: Chế độ đen trắng

* Chỉ thực hiện nếu ý tưởng khả thi
* Chỉ nên áp dụng thí điểm chức năng này cho người mới và các mức cơ bản, rubik 2x2
* Khi chuyển sang chế độ này:
   * Tất cả các ô không quan trọng sẽ chuyển sang chỉ có màu đen trắng xám
   * Các ô quan trọng, các ô mục tiêu thì sẽ vẫn giữ nguyên
* Thêm các thông tin quan trọng khác nếu cần
* Hãy hỏi thêm những vấn đề chưa dõ
```

### Câu hỏi làm rõ

| # | Câu hỏi | Trả lời của người dùng |
|---|---|---|
| 1 | Câu 1/5: Thí điểm chế độ đen trắng ở những khóa học nào? | 2×2 và 3×3 cho người mới (Recommended) |
| 2 | Câu 2/5: Khi bật chế độ này, những ô nào giữ nguyên màu? (số cột theo ảnh mẫu) | Mảnh đang xoay, chỗ đến, phần đã xong (Recommended) |
| 3 | Câu 3/5: Các ô không quan trọng hiện thế nào? | Một màu xám đậm (Recommended) |
| 4 | Câu 4/5: Chế độ này dùng ở đâu trong đợt thí điểm? | Chỉ cube trong bài học (Recommended) |
| 5 | Câu 5/5: Dự án Rubik A4 đang ở giai đoạn nào? | Đang phát triển (Recommended) |
| — | Mình hiểu yêu cầu "Chế độ đen trắng" như vừa nêu trong chat, đúng chưa? | Đúng, hãy bắt đầu |

## Nhật ký triển khai
- 2026-12-26 14:47 — T1 xong (Opus 5.6): mockup M21–M23, chờ duyệt. Đã chạy thử quy tắc giữ màu trên cả 14 cube · CR-1
- 2026-12-26 14:54 — Mockup M21–M23 được duyệt · CR-1
- 2026-12-26 14:54 — T2, T3 xong (Opus 5.6): `focus.ts`, `isoDiagram(cube, keep?)`, `CubeView.setKeep`, `--cube-dim`. Kiểm tra: 40 test mới, tổng 1796 unit và 77 test trình duyệt đạt; so 12 cặp hình 3D thật với hình tĩnh, giống nhau. Trang web chưa đổi gì vì chưa có nút (T4) · CR-1
- 2026-12-26 15:07 — T4–T6 xong (Sonnet 5.6): nút dưới 14 cube, 5 chuỗi × 18 ngôn ngữ, `tests/e2e/bw.spec.ts`. Kiểm tra: lint, astro check, prettier sạch; 1796 unit, 84 test trình duyệt đạt; bản dịch 0 thiếu; axe 0 lỗi, không tràn ở 360 px. Còn T7 (Opus) · CR-1
- 2026-12-26 15:34 — T7 xong, thêm và xong T8 (Opus 5.6): 10/10 AC đạt. T8 sửa lỗi có sẵn: cube 3D biến mất khi cuộn đi rồi quay lại, ở mọi bài học. Kiểm tra: lint, astro check, prettier sạch; 1796 unit, 85 test trình duyệt đạt · CR-1
