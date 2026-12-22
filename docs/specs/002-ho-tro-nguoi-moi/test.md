# Test: 002 — Hỗ trợ người mới (GĐ1)

- Đồng bộ với spec: CR-1

## Test tự động

- **Framework:** Vitest (unit) và Playwright (e2e, axe-core), đã có sẵn.
- **Test sẽ viết:**
  - `tests/unit/self-setup.test.ts`:
    - `describeMove` với mọi loại nước, cho vi và en;
    - mọi `<AlgPlayer>` NxN trong nội dung: áp setup lên cube đã giải, so với trạng thái bắt đầu (AC-3, AC-4);
    - đủ 18 ngôn ngữ có đủ key `move.*`.
  - `tests/unit/roadmap.test.ts`: mọi `ref` trỏ tới trang hoặc thuật toán có thật (AC-6).
  - `tests/e2e/self-setup.spec.ts`:
    - mở hộp thoại, đi Tiếp / Trước bằng phím, Esc đóng, Luyện giải (AC-2);
    - minh họa Pyraminx không có nút (AC-1).
  - `tests/e2e/roadmap.spec.ts`: đánh dấu hoàn thành, tải lại trang vẫn giữ tiến độ, đặt lại tiến độ (AC-6).
  - `tests/e2e/help.spec.ts`:
    - lọc "bat mieng" (không dấu) ra câu "bật miếng";
    - lọc không ra kết quả thì hiện trạng thái rỗng (AC-8).
  - `tests/e2e/roadmap-help.spec.ts`: lối vào lộ trình ở 3 nơi (AC-7); link footer tới Hỏi đáp; không tràn ở 360 px (AC-10).
  - axe trên 3 trang mới × 2 theme (chạy tay bằng axe-core, dự án chưa có gói axe trong devDependencies).
- **Lệnh chạy:**
  - `npx vitest run`
  - `CHROMIUM_PATH=… npx playwright test`
  - `npx tsx scripts/check-translations.ts --fail-on=stale`

## Checklist test thủ công

### FE / UI

Lần test gần nhất: chưa test

| # | Mục kiểm thử | Kết quả | Thời gian | Ghi chú |
|---|---|---|---|---|
| FE-1 | Bước 3 khoá 3x3 cơ bản: thấy nút "Tự tạo trường hợp này" dưới minh họa (AC-1) | ⬜ Chưa test | | |
| FE-2 | Trang Pyraminx: minh họa không có nút (AC-1) | ⬜ Chưa test | | |
| FE-3 | Cầm cube thật đã giải, làm theo từng nước trong hộp thoại: hình sau mỗi nước khớp cube trong tay (AC-2, AC-3, AC-5) | ⬜ Chưa test | | |
| FE-4 | Bước cuối bấm "Luyện giải", làm công thức trên cube thật: cube về trạng thái mong đợi (AC-2) | ⬜ Chưa test | | |
| FE-5 | Đổi sang en, ja: mô tả nước đúng ngôn ngữ, dễ hiểu (AC-4) | ⬜ Chưa test | | |
| FE-6 | Một thuật toán có M, x, B hoặc nước rộng (ví dụ trong thư viện OLL): làm theo lời mô tả ra đúng hình (AC-4) | ⬜ Chưa test | | |
| FE-7 | Lộ trình 7 ngày: đánh dấu ngày 1, tải lại trang, đổi ngôn ngữ: vẫn còn tiến độ (AC-6) | ⬜ Chưa test | | |
| FE-8 | Các link trong từng ngày mở đúng trang hoặc đúng hộp thoại Tự tạo (AC-6) | ⬜ Chưa test | | |
| FE-9 | Thấy lối vào lộ trình ở trang chủ, trang Học giải, bước 1 khoá cơ bản (AC-7) | ⬜ Chưa test | | |
| FE-10 | Hỏi đáp: lọc "rít" ra câu về độ căng; bấm pill "Sửa cube" chỉ còn nhóm đó; link footer mở đúng trang (AC-8) | ⬜ Chưa test | | |
| FE-11 | Điện thoại thật: hộp thoại Tự tạo hiện từ dưới lên, cuộn được, không tràn (AC-10) | ⬜ Chưa test | | |
| FE-12 | Chỉ dùng bàn phím: mở hộp thoại, chuyển nước, đóng, focus trở về nút (AC-10) | ⬜ Chưa test | | |
| FE-13 | Tìm kiếm "sửa cube" và "7 ngày" ra trang mới (AC-9) | ⬜ Chưa test | | |
| FE-14 | Trang chủ: 4 ô ở "Học giải" và nút phụ đầu trang mở đúng khoá học, không còn trang 404 (T14) | ⬜ Chưa test | | |
| FE-15 | Logo vẫn về trang chủ, nút ngôn ngữ vẫn mở danh sách (T15) | ⬜ Chưa test | | |
| FE-16 | Mở vài ngôn ngữ bạn đọc được: bản dịch ở Lộ trình, Hỏi đáp, hộp thoại Tự tạo dễ hiểu (AC-4, AC-9) | ⬜ Chưa test | | |
| FE-17 | Blog → bấm một thẻ → đổi ngôn ngữ: mở trang Blog của ngôn ngữ đó, không 404 (T17) | ⬜ Chưa test | | |
| FE-18 | Điện thoại thật: header gọn, nút ngôn ngữ một dòng, không đè logo (T19) | ⬜ Chưa test | | |
