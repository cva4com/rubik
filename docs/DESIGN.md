# Thiết kế giao diện

Phong cách duy nhất là **M1b "Giới trẻ"**, chốt ngày 12/12/2026. Không có bộ chọn phong cách. Giá trị thật nằm ở [`src/styles/tokens.css`](../src/styles/tokens.css); file này chỉ nói cách dùng.

## Hai theme

| Theme | Đặc điểm                                             |
| ----- | ---------------------------------------------------- |
| Sáng  | Nền kem, viền đen 2 px, bóng đổ cứng (neo-brutalist) |
| Tối   | Nền gần đen, viền mảnh 1 px, màu nhấn neon           |

Mỗi màu viết một lần bằng `light-dark(sáng, tối)`. Theme theo hệ điều hành, hoặc ép bằng `data-theme` trên `<html>`.

## Màu

- Nhấn chính: xanh chanh `--color-accent`, chữ trên nó là `--color-on-accent`.
- Nhấn phụ: hồng, tím, xanh cyan. Mỗi màu có biến `--color-on-*` cho chữ.
- Màu `--cube-*` chỉ để vẽ cube, không dùng cho chữ. `--cube-dim` là ô bị bỏ qua ở chế độ đen trắng.
- Cặp chữ / nền mới phải đạt WCAG AA và được thêm vào `tests/unit/contrast.test.ts`.

## Chữ và bố cục

- Inter tự host cho Latin, tiếng Việt, Cyrillic. Trung, Nhật, Hàn, Hindi, Tamil, Thái dùng font hệ điều hành.
- Tiêu đề lớn, đậm. Lưới bento, bo góc lớn, menu và chip dạng pill.
- Khoảng cách theo bội số 4 px (`--space-*`). Khung rộng tối đa 1240 px.
- Chừa chỗ cho chữ dài: tiếng Đức, Nga, Tamil thường dài hơn tiếng Việt nhiều.

## Component có sẵn

`Button`, `Tile`, `BentoGrid`, `Chip`, `Tag`, `Badge`, `SectionHeader` trong `src/components/ui/`. Xem tất cả tại `/rubik/dev/ui/`. Hộp thoại dùng thẻ `<dialog>`; mẫu là `SelfSetupDialog.astro`.

## Hình ảnh

- Hình cube tự vẽ từ code. Không dùng logo hay ảnh của thương hiệu "Rubik's", không dùng ảnh của cửa hàng.
- Hình minh họa không chứa chữ, để dùng chung cho 18 ngôn ngữ.

## Mockup

| Mã      | Nội dung                                    | Spec                                        |
| ------- | ------------------------------------------- | ------------------------------------------- |
| M1–M12  | Toàn bộ website (dùng M1b, bỏ M1 và M1c)    | [001](specs/001-rubik-a4-website/spec.md)   |
| M13–M15 | Tự tạo trường hợp, Lộ trình 7 ngày, Hỏi đáp | [002](specs/002-ho-tro-nguoi-moi/spec.md)   |
| M16–M20 | Tôi đang kẹt ở đâu, camera, lối vào         | [003](specs/003-tim-buoc-va-camera/spec.md) |
| M21–M23 | Chế độ đen trắng                            | [004](specs/004-che-do-den-trang/spec.md)   |

M18 (hộp thoại camera) và phần camera của M19 đã duyệt nhưng **chưa code**. Mockup mới bắt đầu từ M24.
