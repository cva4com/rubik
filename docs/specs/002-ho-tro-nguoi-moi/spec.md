# Spec: 002 — Hỗ trợ người mới

- Trạng thái: Hoàn thành GĐ1 (còn chờ test thủ công)
- Cập nhật gần nhất: CR-1 · 2026-12-22 21:23 · Model: Opus 5.5
- Liên quan: 001 — Rubik A4 website

## Mục tiêu

Giúp người chưa biết gì về Rubik học được cách giải. Làm theo giai đoạn, không làm tất cả một lúc. Spec này là **giai đoạn 1 (GĐ1)**:

- nút "Tự tạo trường hợp này";
- trang Hỏi đáp & sửa cube;
- Lộ trình 7 ngày.

## Lộ trình các giai đoạn

| GĐ | Nội dung | Trạng thái |
|---|---|---|
| GĐ1 | Nút "Tự tạo trường hợp này", Hỏi đáp & sửa cube, Lộ trình 7 ngày | Spec này |
| GĐ2 | "Tôi đang kẹt ở đâu?" (tô màu bằng tay), giải bằng camera 3x3 | CR sau |
| GĐ3 | Camera và solver 2x2 | CR sau |
| GĐ4 | Đánh giá camera cho Pyraminx, Skewb, các loại khác (nếu khả thi) | CR sau |

## Phạm vi

- **Bao gồm (GĐ1):**
  - Nút và hộp thoại "Tự tạo trường hợp này" cho mọi minh họa thuật toán cube NxN (2x2–5x5) trong hướng dẫn và thư viện thuật toán.
  - Trang Lộ trình 7 ngày, có lưu tiến độ trên máy.
  - Trang Hỏi đáp & sửa cube.
  - Chuỗi và nội dung mới đủ 18 ngôn ngữ.
- **Ngoài phạm vi:**
  - Mọi việc của GĐ2–GĐ4.
  - Nút "Tự tạo" cho Pyraminx, Megaminx, Skewb, Square-1.
  - Đăng nhập, lưu tiến độ lên máy chủ, dịch vụ ngoài mới.

## Yêu cầu và tiêu chí nghiệm thu

| Mã | Tiêu chí nghiệm thu | Phần | CR |
|---|---|---|---|
| AC-1 | Mỗi minh họa thuật toán cube NxN trong hướng dẫn và thư viện thuật toán có nút "Tự tạo trường hợp này". Minh họa Pyraminx, Megaminx, Skewb, Square-1 không có nút | FE | CR-1 |
| AC-2 | Bấm nút → hộp thoại gồm: (a) cách cầm cube đã giải, kèm hình; (b) danh sách các nước, mỗi nước có ký hiệu và mô tả bằng lời theo ngôn ngữ đang chọn; (c) hình trạng thái sau từng nước, nút Trước / Tiếp, nước đang làm được tô đậm; (d) bước cuối có hình đích và nút "Luyện giải" đưa về minh họa ở trạng thái bắt đầu | FE | CR-1 |
| AC-3 | Các nước "Tự tạo" đúng: áp lên cube đã giải ra đúng trạng thái bắt đầu của minh họa. Có test tự động cho mọi thuật toán trong hướng dẫn và thư viện | FE, Test | CR-1 |
| AC-4 | Mô tả bằng lời đúng cho mọi loại nước có trong nội dung: R L U D F B; kèm `'` và `2`; nước rộng (Rw, r, 2R, 3Rw); M E S; x y z. Đủ 18 ngôn ngữ | FE, Nội dung | CR-1 |
| AC-5 | Màu trên hình và 3D khớp cube chuẩn WCA khi cầm mặt vàng lên trên, xanh lá phía trước (cam bên phải) | FE | CR-1 |
| AC-6 | Trang Lộ trình 7 ngày `/{lang}/guides/7-days/`. Mỗi ngày có: mục tiêu, thời lượng 10–15 phút, danh sách việc (link tới bước hướng dẫn, nút Tự tạo, Chơi 3D, Bấm giờ), nút "Đánh dấu hoàn thành". Tiến độ lưu trên máy. Ngày 7 kết thúc bằng tự giải trọn 3x3 | FE, Nội dung | CR-1 |
| AC-7 | Có lối vào Lộ trình 7 ngày ở: trang chủ, trang Học giải, bước đầu của khoá 3x3 cơ bản | FE | CR-1 |
| AC-8 | Trang Hỏi đáp & sửa cube `/{lang}/help/`. Có từ 12 câu, chia 3 nhóm (Bắt đầu, Khi đang giải, Sửa cube). Dạng mở / đóng, có ô lọc nhanh, có hình minh họa tự vẽ. Có link ở footer và trang Liên hệ | FE, Nội dung | CR-1 |
| AC-9 | Chuỗi và nội dung mới có đủ 18 ngôn ngữ. Trang mới có trong tìm kiếm, sitemap, hreflang | FE, Nội dung | CR-1 |
| AC-10 | Không đăng nhập, không dịch vụ ngoài mới. Hộp thoại dùng `<dialog>`, dùng được bằng bàn phím. axe-core 0 lỗi ở 2 theme. Màn 360 px không tràn | FE | CR-1 |

## Giả định

- **Cách cầm:** cube chuẩn màu WCA (trắng đối vàng, xanh lá đối xanh dương, đỏ đối cam). "Tự tạo" yêu cầu cầm mặt vàng lên trên, xanh lá phía trước, giống hình minh họa hiện có.
- **Các nước "Tự tạo":** lấy `setup` của minh họa nếu có, không thì lấy nghịch đảo của thuật toán. Không rút gọn hay tối ưu thêm.
- **Lộ trình 7 ngày:** dựa trên khoá 3x3 cơ bản hiện có, không viết lại hướng dẫn. Không khoá ngày, chỉ gợi ý làm theo thứ tự.
- **Tiến độ:** lưu ở `localStorage`, dùng chung trên mọi ngôn ngữ của cùng trình duyệt.
- **Nội dung:** AI viết, AI dịch, đánh dấu chưa duyệt. Hình hỏi đáp tự vẽ bằng SVG.

## Mockup

- Trạng thái: ✅ Đã duyệt 2026-12-22 21:33
- Thư mục: `docs/mockups/`

### M13. Hộp thoại "Tự tạo trường hợp này" (mới)
![M13](../../mockups/002-ho-tro-nguoi-moi-mockup-13-tu-tao.png)
[🔍 Xem mockup chi tiết (HTML)](../../mockups/002-ho-tro-nguoi-moi-mockup-13-tu-tao.html)
Trạng thái khác: [Bước cuối](../../mockups/002-ho-tro-nguoi-moi-mockup-13-tu-tao-xong.png) · [Mobile](../../mockups/002-ho-tro-nguoi-moi-mockup-13-tu-tao-mobile.png) · [Nút trên trang hướng dẫn](../../mockups/002-ho-tro-nguoi-moi-mockup-13-nut.png)

### M14. Lộ trình 7 ngày (mới)
![M14](../../mockups/002-ho-tro-nguoi-moi-mockup-14-lo-trinh.png)
[🔍 Xem mockup chi tiết (HTML)](../../mockups/002-ho-tro-nguoi-moi-mockup-14-lo-trinh.html)
Trạng thái khác: [Sáng](../../mockups/002-ho-tro-nguoi-moi-mockup-14-lo-trinh-sang.png) · [Mobile](../../mockups/002-ho-tro-nguoi-moi-mockup-14-lo-trinh-mobile.png)

### M15. Hỏi đáp & sửa cube (mới)
![M15](../../mockups/002-ho-tro-nguoi-moi-mockup-15-hoi-dap.png)
[🔍 Xem mockup chi tiết (HTML)](../../mockups/002-ho-tro-nguoi-moi-mockup-15-hoi-dap.html)
Trạng thái khác: [Sáng](../../mockups/002-ho-tro-nguoi-moi-mockup-15-hoi-dap-sang.png) · [Mobile](../../mockups/002-ho-tro-nguoi-moi-mockup-15-hoi-dap-mobile.png) · [Lọc không ra kết quả](../../mockups/002-ho-tro-nguoi-moi-mockup-15-hoi-dap-rong.png)
