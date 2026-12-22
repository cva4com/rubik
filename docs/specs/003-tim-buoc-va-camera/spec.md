# Spec: 003 — Tìm bước đang kẹt và quét camera 3×3 (GĐ2)

- Trạng thái: Đang triển khai
- Cập nhật gần nhất: CR-1 · 2026-12-22 23:07 · Model: Opus 5.6
- Liên quan: 002 — Hỗ trợ người mới (GĐ1), 001 — Rubik A4 website (Solver, AC-26)

## Mục tiêu

Người mới đưa trạng thái cube thật vào web (tô tay hoặc quét camera), rồi biết mình đang ở bước nào và cần xoay gì tiếp, cho tới khi giải xong.

## Phạm vi

- **Bao gồm:**
  - **Đợt 1:** trang "Tôi đang kẹt ở đâu?" với tô màu bằng tay.
  - **Đợt 2:** quét 3×3 bằng camera hoặc ảnh có sẵn, ở trang mới và ở Solver.
- **Ngoài phạm vi:** 2×2 (GĐ3), 4×4, 5×5, Pyraminx, Skewb... (GĐ4); tự chụp khi nhận ra mặt cube; đăng nhập; lưu hoặc gửi ảnh; cube không theo màu chuẩn WCA khi quét.

## Yêu cầu và tiêu chí nghiệm thu

| Mã | Tiêu chí nghiệm thu | Phần | CR |
|---|---|---|---|
| AC-1 | Trang `/{lang}/tools/where-am-i/`: tô 54 ô theo cách cầm vàng trên, xanh lá trước. Có nút Cube ví dụ, Xóa hết. Cube sai thì báo lỗi cụ thể, nút xem kết quả bị khóa | FE | CR-1 |
| AC-2 | Báo đúng bước hiện tại trong 7 bước: chữ thập trắng, góc trắng, tầng giữa, chữ thập vàng, mặt vàng, xếp góc vàng, xếp cạnh vàng; kèm số phần đã xong (ví dụ 2/4 cạnh) và link tới bài học của bước đó | FE | CR-1 |
| AC-3 | Mỗi lượt chỉ dẫn gồm: hình cách cầm và màu mặt trước, danh sách nước có mô tả bằng lời, hình sau khi xoay xong, nút xem 3D. Các nước áp lên cube đó phải ra đúng hình | FE | CR-1 |
| AC-4 | Từ bước 2 trở đi chỉ dùng công thức có trong khoá 3×3 cơ bản. Bước 1 là chuỗi nước ngắn, không phá cạnh trắng đã đúng chỗ | FE | CR-1 |
| AC-5 | Bấm "Đã xoay xong, đi tiếp" lần lượt thì mọi cube hợp lệ đều tới trạng thái giải xong. Có nút quay lại lượt trước. Có test tự động trên ít nhất 1.000 cube xáo ngẫu nhiên | FE, Test | CR-1 |
| AC-6 | Có lối vào trang mới ở: ô Công cụ trên trang chủ, cuối mỗi bước của khoá 3×3 cơ bản, câu "không biết đang ở bước nào" trong Hỏi đáp, trang Solver | FE | CR-1 |
| AC-7 | Màu cube được giữ khi chuyển giữa trang mới và Solver trong cùng tab | FE | CR-1 |
| AC-8 | Nút "Quét bằng camera" ở cả hai trang mở hộp thoại: khung ngắm 3×3, nhắc mặt cần đưa vào và cách cầm, chụp lần lượt 6 mặt, chụp lại được mặt trước, đổi được camera trước / sau | FE | CR-1 |
| AC-9 | Không có camera, bị từ chối quyền hoặc camera lỗi: báo rõ, cho chọn ảnh có sẵn (mỗi mặt một ảnh), thử lại, hoặc tô tay | FE | CR-1 |
| AC-10 | Quét xong hiện màn xem lại: sửa được từng ô, đánh dấu "?" ô chưa chắc, chụp lại được từng mặt. Chỉ khi bấm "Dùng các màu này" mới thay màu trên trang | FE | CR-1 |
| AC-11 | Chụp mặt bị xoay hướng: nếu chỉ có đúng một cách xoay các mặt cho ra cube hợp lệ thì web tự sửa và báo cho người dùng; nếu không thì giữ nguyên và báo cần kiểm tra lại | FE | CR-1 |
| AC-12 | Bộ ảnh thử tự tạo (đèn vàng, tối vừa, lệch màu, loá nhẹ): ít nhất 90% cube nhận đúng cả 54 ô; phần còn lại phải sửa được ở màn xem lại | FE, Test | CR-1 |
| AC-13 | Ảnh và video chỉ xử lý trong trình duyệt: không gửi đi, không lưu. Camera tắt khi đóng hộp thoại, quét xong hoặc rời trang. Trang Quyền riêng tư có đoạn nói về camera | FE, Nội dung | CR-1 |
| AC-14 | Chuỗi mới đủ 18 ngôn ngữ; trang mới có trong tìm kiếm, sitemap, hreflang | FE, Nội dung | CR-1 |
| AC-15 | Dùng được bằng bàn phím; axe 0 lỗi ở 2 theme; không tràn ở 360 px. Phần camera chỉ tải khi bấm nút quét | FE | CR-1 |

## Giả định

- **Nhận màu:** tự viết (so với màu 6 ô tâm), không dùng dịch vụ AI, không thêm thư viện.
- **Màu cube:** chuẩn WCA. Cube màu khác thì tô tay theo màu tương ứng.
- **Cách cầm:** trang mới và lúc quét dùng vàng trên, xanh lá trước. Solver giữ nguyên trắng trên như hiện nay; web tự đổi giữa hai cách.
- **Số nước:** cách cơ bản dài, trung bình khoảng 140 nước. Người muốn giải nhanh dùng Solver.
- **Giữ màu giữa hai trang:** lưu tạm trong tab, đóng tab là mất.
- **Camera** cần HTTPS; GitHub Pages đã có sẵn.

## Mockup

- Trạng thái: ✅ Đã duyệt 2026-12-22 23:08
- Thư mục: `docs/mockups/`

### M16. Tôi đang kẹt ở đâu? — nhập màu (mới)
![M16](../../mockups/003-tim-buoc-va-camera-mockup-16-nhap-mau.png)
[🔍 Xem mockup chi tiết (HTML)](../../mockups/003-tim-buoc-va-camera-mockup-16-nhap-mau.html)
Trạng thái khác: [Chưa tô xong](../../mockups/003-tim-buoc-va-camera-mockup-16-nhap-mau-trong.png) · [Lỗi](../../mockups/003-tim-buoc-va-camera-mockup-16-nhap-mau-loi.png) · [Sáng](../../mockups/003-tim-buoc-va-camera-mockup-16-nhap-mau-sang.png) · [Mobile](../../mockups/003-tim-buoc-va-camera-mockup-16-nhap-mau-mobile.png)

### M17. Kết quả và chỉ dẫn từng lượt (mới)
![M17](../../mockups/003-tim-buoc-va-camera-mockup-17-ket-qua.png)
[🔍 Xem mockup chi tiết (HTML)](../../mockups/003-tim-buoc-va-camera-mockup-17-ket-qua.html)
Trạng thái khác: [Đã giải xong](../../mockups/003-tim-buoc-va-camera-mockup-17-ket-qua-xong.png) · [Sáng](../../mockups/003-tim-buoc-va-camera-mockup-17-ket-qua-sang.png) · [Mobile](../../mockups/003-tim-buoc-va-camera-mockup-17-ket-qua-mobile.png)

### M18. Hộp thoại quét camera (mới)
![M18](../../mockups/003-tim-buoc-va-camera-mockup-18-camera.png)
[🔍 Xem mockup chi tiết (HTML)](../../mockups/003-tim-buoc-va-camera-mockup-18-camera.html)
Trạng thái khác: [Không có camera](../../mockups/003-tim-buoc-va-camera-mockup-18-camera-khong-co-camera.png) · [Xem lại](../../mockups/003-tim-buoc-va-camera-mockup-18-camera-xem-lai.png) · [Sáng](../../mockups/003-tim-buoc-va-camera-mockup-18-camera-sang.png) · [Mobile](../../mockups/003-tim-buoc-va-camera-mockup-18-camera-mobile.png)

### M19. Solver (sửa)
- Dựa trên: giao diện hiện tại (chụp từ site). Thay đổi: thêm nút "Quét bằng camera" và link tới trang mới.

| Trước | Sau |
|---|---|
| ![Trước](../../mockups/003-tim-buoc-va-camera-mockup-19-solver-truoc.png) | ![Sau](../../mockups/003-tim-buoc-va-camera-mockup-19-solver.png) |

[🔍 Xem mockup chi tiết (HTML)](../../mockups/003-tim-buoc-va-camera-mockup-19-solver.html) · [Mobile](../../mockups/003-tim-buoc-va-camera-mockup-19-solver-mobile.png)

### M20. Lối vào trang mới (sửa trang chủ, bài học, Hỏi đáp)
![M20](../../mockups/003-tim-buoc-va-camera-mockup-20-loi-vao.png)
[🔍 Xem mockup chi tiết (HTML)](../../mockups/003-tim-buoc-va-camera-mockup-20-loi-vao.html)
