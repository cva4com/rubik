# Tiến độ và quyết định

Ảnh chụp ngày 26/12/2026, commit `0b86ec9`. Việc còn lại luôn xem ở [TODO.md](TODO.md); chi tiết từng việc ở `plan.md` và `changelog.md` của mỗi spec.

## Tình trạng

| Spec                                                         | Nội dung                                      | Code                                         | Test thủ công |
| ------------------------------------------------------------ | --------------------------------------------- | -------------------------------------------- | ------------- |
| [001](specs/001-rubik-a4-website/plan.md) Website            | Toàn bộ web, 18 ngôn ngữ                      | Xong T1–T39                                  | 0/66          |
| [002](specs/002-ho-tro-nguoi-moi/plan.md) Hỗ trợ người mới   | Tự tạo trường hợp, Lộ trình 7 ngày, Hỏi đáp   | Xong T1–T19                                  | 0/18          |
| [003](specs/003-tim-buoc-va-camera/plan.md) Tìm bước, camera | Đợt 1: Tôi đang kẹt ở đâu. Đợt 2: quét camera | Xong đợt 1, T8, T9; còn T10–T14 và T15 lần 2 | 0/17          |
| [004](specs/004-che-do-den-trang/plan.md) Đen trắng          | 14 cube trong 9 bài cho người mới             | Xong T1–T8                                   | 0/10          |

**Lộ trình:** GĐ2 là spec 003. GĐ3: camera và solver 2×2. GĐ4: đánh giá camera cho Pyraminx, Skewb và loại khác. Mỗi lần chỉ làm một giai đoạn.

## Quyết định đã chốt

| Quyết định                                                                                   | Ở đâu        |
| -------------------------------------------------------------------------------------------- | ------------ |
| Tên "Rubik A4"; Astro và Three.js; GitHub Pages                                              | 001 CR-1     |
| 18 ngôn ngữ, AI dịch hết, ghi nhãn chưa duyệt                                                | 001 CR-1     |
| Không đăng nhập, không xếp hạng, không đấu online; dữ liệu chỉ ở máy người dùng              | 001 CR-1     |
| Mua sắm chỉ dẫn link ra ngoài, không lưu giá, không dùng ảnh cửa hàng; mã affiliate điền sau | 001 T27, T28 |
| Chỉ dùng phong cách M1b                                                                      | 001 CR-2     |
| Liên hệ chỉ qua GitHub Issues và Discussions                                                 | 001 T33      |
| Đếm online: Cloudflare Worker và Durable Object                                              | 001 T36      |
| Logo "Rubik" về trang chủ, "A4" mở cva4.com                                                  | 001 CR-3     |
| Bài học cầm vàng trên, Solver cầm trắng trên                                                 | 002, 003     |
| Camera xử lý trong trình duyệt, không gửi ảnh; camera và chọn ảnh có sẵn; nút ở cả hai trang | 003 CR-1     |
| Đen trắng: mặc định tắt, một màu xám đậm, chỉ thí điểm ở bài 2×2 và 3×3 cho người mới        | 004 CR-1     |

## Thay đổi chưa có trong spec

Tìm thấy khi rà lịch sử git để bàn giao. Code đang chạy theo cột "Hiện tại"; spec chưa được sửa vì cần bạn xác nhận.

| Ngày       | Commit    | Spec 001 ghi                                        | Hiện tại                                                            |
| ---------- | --------- | --------------------------------------------------- | ------------------------------------------------------------------- |
| 2026-12-23 | `bf7c1d3` | Địa chỉ ban đầu `<tài khoản>.github.io/Rubik/`      | `https://cva4.com/rubik/`                                           |
| 2026-12-23 | `bf7c1d3` | Analytics nếu dùng thì chọn loại không đặt cookie   | Google Analytics 4, đặt cookie `_ga`                                |
| 2026-12-23 | `bf7c1d3` | AC-38: có dịch vụ đặt cookie thì hiện banner đồng ý | Chưa có banner; trang Quyền riêng tư đã nói về cookie ở 18 ngôn ngữ |

Ngoài ra, bảng "Dữ liệu lưu trên máy bạn" ở trang Quyền riêng tư còn thiếu ba khóa: `rubik-a4:7days`, `rubik-a4:bw`, `rubik-a4:cube`.

## Ý tưởng đã nêu, chưa chọn

Các gợi ý trong chat ngày 22/12/2026: thử thách hằng ngày (chung một scramble), luyện tập có nhắc ôn, đấu online 2 người qua Worker, luyện ký hiệu tương tác. Với chế độ đen trắng: mở rộng sang "Tự tạo trường hợp này", 2×2 Ortega và "Tôi đang kẹt ở đâu?".

## Chưa kiểm được bằng máy

- Điện thoại thật, iPhone Safari, fps trên máy tầm trung.
- Làm theo hướng dẫn trên cube thật.
- Quyền nhúng của 20 video YouTube; số liệu kỷ lục so với trang WCA.
- Chất lượng 16 bản dịch máy và bản tiếng Việt.
- Camera với ảnh thật: số 298/300 cube đúng là trên ảnh tự tạo.
