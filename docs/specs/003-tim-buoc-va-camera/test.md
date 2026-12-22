# Test: 003 — Tìm bước đang kẹt và quét camera 3×3 (GĐ2)

- Đồng bộ với spec: CR-1

## Test tự động

- **Framework:** Vitest và Playwright, đã có sẵn.
- **Test sẽ viết:**
  - `tests/unit/beginner.test.ts`: 1.000 cube ngẫu nhiên giải xong; đúng bước; không phá phần đã xong; chỉ dùng công thức của khoá (AC-2, 3, 4, 5).
  - `tests/unit/cube-input.test.ts`: đổi qua lại hai cách cầm không mất dữ liệu (AC-7).
  - `tests/unit/scan-colors.test.ts`: bộ ảnh tự tạo, tỷ lệ đúng, đánh dấu "?", tự sửa hướng mặt (AC-10, 11, 12).
  - `tests/e2e/where-am-i.spec.ts` (đã viết, 6 test đạt): nhập, báo lỗi, đi hết các lượt, lối vào, giữ màu, 360 px (AC-1, 2, 3, 5, 6, 7, 15).
  - `tests/e2e/scan.spec.ts`: camera giả, từ chối quyền, chọn ảnh, xem lại, tắt camera, không gửi ảnh (AC-8, 9, 10, 13).
  - `tests/e2e/solver.spec.ts`: giữ nguyên, phải vẫn đạt.
- **Lệnh chạy:** `npx vitest run` · `CHROMIUM_PATH=… npx playwright test` · `npx tsx scripts/check-translations.ts --fail-on=stale` (AC-14)

## Checklist test thủ công

### FE / UI — Đợt 1

Lần test gần nhất: chưa test

| # | Mục kiểm thử | Kết quả | Thời gian | Ghi chú |
|---|---|---|---|---|
| FE-1 | Tô màu một cube thật đang xáo: đủ 54 ô thì xem được kết quả (AC-1) | ⬜ Chưa test | | |
| FE-2 | Tô sai cố ý (10 ô vàng): báo lỗi đúng màu, nút bị khóa (AC-1) | ⬜ Chưa test | | |
| FE-3 | Bước và số phần đã xong đúng với cube trong tay (AC-2) | ⬜ Chưa test | | |
| FE-4 | Làm theo từng lượt trên cube thật: hình "xoay xong sẽ thấy" khớp cube, làm tới khi giải xong (AC-3, AC-4, AC-5) | ⬜ Chưa test | | |
| FE-5 | Bấm quay lại lượt trước: về đúng cách cầm và hình cũ (AC-5) | ⬜ Chưa test | | |
| FE-6 | 4 lối vào mở đúng trang (AC-6) | ⬜ Chưa test | | |
| FE-7 | Chuyển sang Solver rồi quay lại: màu còn nguyên (AC-7) | ⬜ Chưa test | | |
| FE-8 | Đổi sang vài ngôn ngữ bạn đọc được: lời chỉ dẫn dễ hiểu (AC-14) | ⬜ Chưa test | | |
| FE-9 | Điện thoại thật: tô màu và đọc chỉ dẫn thoải mái, không tràn (AC-15) | ⬜ Chưa test | | |

### FE / UI — Đợt 2 (camera)

Lần test gần nhất: chưa test

| # | Mục kiểm thử | Kết quả | Thời gian | Ghi chú |
|---|---|---|---|---|
| FE-10 | Android Chrome: quét đủ 6 mặt ban ngày, màu đúng (AC-8, AC-12) | ⬜ Chưa test | | |
| FE-11 | iPhone Safari: mở camera sau, quét đủ 6 mặt (AC-8) | ⬜ Chưa test | | |
| FE-12 | Quét buổi tối dưới đèn vàng: số ô sai ít, sửa được ở màn xem lại (AC-10, AC-12) | ⬜ Chưa test | | |
| FE-13 | Từ chối quyền camera: thấy hướng dẫn, chọn 6 ảnh có sẵn vẫn ra kết quả (AC-9) | ⬜ Chưa test | | |
| FE-14 | Cố ý xoay ngang một mặt khi chụp: web tự sửa hoặc báo kiểm tra lại (AC-11) | ⬜ Chưa test | | |
| FE-15 | Đóng hộp thoại giữa chừng: đèn camera tắt, màu cũ trên trang còn nguyên (AC-10, AC-13) | ⬜ Chưa test | | |
| FE-16 | Quét ở Solver rồi bấm Giải: lời giải đúng với cube thật (AC-7, AC-8) | ⬜ Chưa test | | |
| FE-17 | Trang Quyền riêng tư có đoạn về camera, đúng thực tế (AC-13) | ⬜ Chưa test | | |
