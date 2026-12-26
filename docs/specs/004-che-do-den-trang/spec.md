# Spec: 004 — Chế độ đen trắng (thí điểm)

- Trạng thái: Đang triển khai
- Cập nhật gần nhất: CR-1 · 2026-12-26 14:47 · Model: Opus 5.6
- Liên quan: 001 — Rubik A4 website (bài học, cube 3D)

## Mục tiêu

Người mới bật chế độ này trong bài học để chỉ còn thấy màu ở những ô cần chú ý, nhờ đó dễ theo dõi mảnh cần xếp.

## Phạm vi

- **Bao gồm:** 14 cube xoay trong 9 bài: 2×2 cho người mới (3 bài, 4 cube) và 3×3 cho người mới (6 bài, 10 cube).
- **Ngoài phạm vi:** "Tôi đang kẹt ở đâu?", hộp "Tự tạo trường hợp này", Solver, Chơi 3D, 2×2 Ortega, CFOP, các loại cube khác; đo số liệu sử dụng riêng cho thí điểm.

## Yêu cầu và tiêu chí nghiệm thu

| Mã | Tiêu chí nghiệm thu | Phần | CR |
|---|---|---|---|
| AC-1 | Dưới mỗi cube trong 14 cube có nút "Chế độ đen trắng: Bật / Tắt". Cube ở các bài khác không có nút | FE | CR-1 |
| AC-2 | Mặc định tắt. Bấm một nút thì mọi cube trong trang đổi theo. Lựa chọn được nhớ khi sang bài khác và khi tải lại. Trình duyệt chặn lưu trữ thì nút vẫn chạy trong trang đang mở | FE | CR-1 |
| AC-3 | Khi bật, mỗi cube giữ màu đúng theo bảng "Ô giữ màu" bên dưới | FE | CR-1 |
| AC-4 | Các ô còn lại là một màu xám đậm. Ô nào giữ màu thì vẫn giữ màu khi phát, tua, lùi, về đầu, tới cuối, và khi cuộn cube ra khỏi màn hình rồi quay lại | FE | CR-1 |
| AC-5 | Hình tĩnh (hiện trước khi cube 3D tải xong, hoặc khi máy không có WebGL) giữ màu giống cube 3D | FE | CR-1 |
| AC-6 | Khi bật, dưới nút có dòng "Ô có màu: cần nhìn. Ô xám: bỏ qua." Hai cube không có ô xám thì ghi "Bước này ô nào cũng quan trọng nên cube vẫn đủ màu." | FE | CR-1 |
| AC-7 | Đã bật từ trước thì mở bài mới là thấy ngay bản đen trắng, không nháy bản đủ màu | FE | CR-1 |
| AC-8 | Chữ mới đủ 18 ngôn ngữ. Không sửa nội dung bài học | FE, Nội dung | CR-1 |
| AC-9 | Dùng được bằng bàn phím, nút cao ít nhất 44 px, axe 0 lỗi ở 2 theme, không tràn ở 360 px | FE | CR-1 |
| AC-10 | Khi tắt, cube giống hệt hiện nay | FE | CR-1 |

### Ô giữ màu

| Bài | Ô giữ màu | Số ô xám |
|---|---|---|
| 2×2 bước 1 | Bốn góc trắng (gồm góc đang xoay) | 12/24 |
| 2×2 bước 2 | Tầng trắng đã xong, mọi ô vàng | 8/24 |
| 2×2 bước 3 | Tất cả | 0/24 |
| 3×3 bước 2 | Bốn cạnh trắng, sáu tâm | 40/54 |
| 3×3 bước 3 | Tầng trắng, sáu tâm | 28/54 |
| 3×3 bước 4 | Hai tầng dưới (gồm cạnh đang xoay), sáu tâm | 20/54 |
| 3×3 bước 5 | Hai tầng dưới, tâm vàng, ô vàng của bốn cạnh trên | 16/54 |
| 3×3 bước 6 | Hai tầng dưới, mọi ô vàng | 12/54 |
| 3×3 bước 7, xếp góc | Tất cả, trừ ô mặt bên của bốn cạnh trên | 4/54 |
| 3×3 bước 7, xếp cạnh | Tất cả | 0/54 |

## Giả định

- **Mặc định tắt**, dùng chung một lựa chọn cho cả 2×2 và 3×3, chỉ nhớ trên trình duyệt đó.
- **Một màu xám đậm**, không dùng trắng hay xám nhạt, vì trắng là màu mục tiêu ở các bước đầu.
- **Càng về cuối càng ít ô xám**, vì phần đã xếp xong vẫn giữ màu. Lợi ích rõ nhất ở 2×2 bước 1–2 và 3×3 bước 2–6.
- **Nút đặt ngay dưới từng cube**, không đặt một nút đầu trang, để bấm là thấy cube đổi ngay, nhất là trên điện thoại.
- **Đánh giá thí điểm** bằng phản hồi của người dùng, không đo tự động.

## Mockup

- Trạng thái: ✅ Đã duyệt 2026-12-26 14:54
- Thư mục: `docs/mockups/`
- Mockup HTML bấm thử được: nút bật/tắt, các nút phát từng bước, nút đổi theme.

### M21. Bài 2×2 (sửa)
- Dựa trên: trang bài học đang chạy
- Thay đổi: thêm nút và dòng chú thích dưới mỗi cube; cube có ô xám khi bật

| Trước | Sau (đang bật) |
|---|---|
| ![Trước](../../mockups/004-che-do-den-trang-mockup-21-bai-2x2-truoc.png) | ![Sau](../../mockups/004-che-do-den-trang-mockup-21-bai-2x2.png) |

[🔍 Xem mockup chi tiết (HTML)](../../mockups/004-che-do-den-trang-mockup-21-bai-2x2.html)

Trạng thái khác: [Đang tắt](../../mockups/004-che-do-den-trang-mockup-21-bai-2x2-tat.png) · [Sáng](../../mockups/004-che-do-den-trang-mockup-21-bai-2x2-sang.png) · [Mobile](../../mockups/004-che-do-den-trang-mockup-21-bai-2x2-mobile.png)

### M22. Bài 3×3 (sửa)
- Dựa trên: trang bài học đang chạy
- Thay đổi: như M21; các tâm giữ màu

| Trước | Sau (đang bật) |
|---|---|
| ![Trước](../../mockups/004-che-do-den-trang-mockup-22-bai-3x3-truoc.png) | ![Sau](../../mockups/004-che-do-den-trang-mockup-22-bai-3x3.png) |

[🔍 Xem mockup chi tiết (HTML)](../../mockups/004-che-do-den-trang-mockup-22-bai-3x3.html)

Trạng thái khác: [Đang tắt](../../mockups/004-che-do-den-trang-mockup-22-bai-3x3-tat.png) · [Sáng](../../mockups/004-che-do-den-trang-mockup-22-bai-3x3-sang.png) · [Mobile](../../mockups/004-che-do-den-trang-mockup-22-bai-3x3-mobile.png)

### M23. Bước mà ô nào cũng quan trọng (trạng thái đặc biệt)
![M23](../../mockups/004-che-do-den-trang-mockup-23-du-mau.png)

[🔍 Xem mockup chi tiết (HTML)](../../mockups/004-che-do-den-trang-mockup-23-du-mau.html)

Trạng thái khác: [Mobile](../../mockups/004-che-do-den-trang-mockup-23-du-mau-mobile.png)
