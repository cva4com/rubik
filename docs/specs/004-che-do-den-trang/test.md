# Test: 004 — Chế độ đen trắng (thí điểm)

- Đồng bộ với spec: CR-1

## Test tự động

- **Framework:** Vitest và Playwright, đã có sẵn.
- **Test sẽ viết:**
  - `tests/unit/focus.test.ts` (đã viết, 40 test đạt): đủ 14 cube ở 18 ngôn ngữ đều có quy tắc; số ô xám khớp bảng; bài khác không có quy tắc; giữ đúng ô sau từng nước; không truyền `keep` thì hình như cũ (AC-1, 3, 4, 10).
  - `tests/e2e/bw.spec.ts` (đã viết, 7 test đạt): mặc định tắt; bấm một nút đổi mọi cube; nhớ khi sang bài và tải lại; không nháy; hình tĩnh khi không có WebGL; dòng chú thích hai loại; bàn phím; 360 px; bài ngoài thí điểm không có nút (AC-1, 2, 5, 6, 7, 9).
  - `tests/e2e/alg-player.spec.ts` (đã viết, 1 test đạt): cuộn cube đi rồi quay lại vẫn vẽ được (AC-4).
  - Test cũ phải vẫn đạt (AC-10).
- **Lệnh chạy:** `npx vitest run` · `CHROMIUM_PATH=… npx playwright test` · `npx tsx scripts/check-translations.ts --fail-on=stale` (AC-8)

## Checklist test thủ công

### FE / UI

Lần test gần nhất: chưa test

| # | Mục kiểm thử | Kết quả | Thời gian | Ghi chú |
|---|---|---|---|---|
| FE-1 | Bài 2×2 bước 1: bấm nút, chỉ bốn góc trắng còn màu, các ô khác xám đậm (AC-1, AC-3) | ⬜ Chưa test | | |
| FE-2 | Phát, tua, lùi, về đầu, tới cuối: mảnh đang theo dõi luôn giữ màu, không ô nào đổi giữa màu và xám (AC-4) | ⬜ Chưa test | | |
| FE-3 | Đi hết 9 bài: ô giữ màu đúng phần bài đang dạy, đọc lời bài thấy khớp (AC-3) | ⬜ Chưa test | | |
| FE-4 | Bật ở bài 2×2, sang bài 3×3, tải lại trang: vẫn bật và không nháy bản đủ màu (AC-2, AC-7) | ⬜ Chưa test | | |
| FE-5 | 2×2 bước 3 và cube thứ hai của 3×3 bước 7: cube đủ màu, có dòng giải thích (AC-6) | ⬜ Chưa test | | |
| FE-6 | Tắt chế độ: cube như trước. Bài CFOP, Ortega, 4×4 không có nút (AC-1, AC-10) | ⬜ Chưa test | | |
| FE-7 | Giao diện khớp mockup M21–M23 ở theme sáng và tối (AC-1, AC-6) | ⬜ Chưa test | | |
| FE-8 | Điện thoại thật: nút dễ bấm, cuộn lên xuống cube vẫn đúng màu, không tràn (AC-4, AC-9) | ⬜ Chưa test | | |
| FE-9 | Đổi sang vài ngôn ngữ bạn đọc được: chữ trên nút và chú thích dễ hiểu (AC-8) | ⬜ Chưa test | | |
| FE-10 | Nhờ một người chưa biết chơi thử bật và tắt: chế độ này có giúp dễ theo dõi hơn không? Ghi lại nhận xét | ⬜ Chưa test | | |
