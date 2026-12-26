# Rubik A4

Trang tĩnh học giải Rubik, chơi 3D, bấm giờ, 18 ngôn ngữ, không đăng nhập. Chạy tại https://cva4.com/rubik/ (GitHub Pages, repo `cva4com/Rubik`).

## Đọc trước khi làm

| Cần biết               | File                                         |
| ---------------------- | -------------------------------------------- |
| Quy tắc bắt buộc, bẫy  | [docs/RULES.md](docs/RULES.md)               |
| Còn việc gì            | [docs/TODO.md](docs/TODO.md)                 |
| Đã làm và đã chốt gì   | [docs/PROGRESS.md](docs/PROGRESS.md)         |
| Code nằm ở đâu         | [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) |
| Màu, chữ, component    | [docs/DESIGN.md](docs/DESIGN.md)             |
| Yêu cầu từng tính năng | `docs/specs/NNN-ten/spec.md` (nguồn sự thật) |
| Prompt mẫu             | [docs/PROMPTS.md](docs/PROMPTS.md)           |
| Đổi tài khoản, máy     | [docs/HANDOVER.md](docs/HANDOVER.md)         |

Đọc `RULES.md` và `TODO.md` ở đầu mỗi phiên. Các file khác chỉ đọc khi việc đụng tới.

## Quy tắc quan trọng nhất

- Trả lời và viết tài liệu bằng tiếng Việt.
- Không commit, push, tạo nhánh hay thay đổi git. Cuối việc đưa lệnh `git add` từng file và hai commit message (Anh, Việt) để người dùng tự chạy.
- Tính năng mới: spec, plan, test, changelog trong `docs/specs/NNN-ten/`. Có giao diện thì mockup phải được duyệt trước khi code.
- Sửa ít nhất. Lỗi hay ý tưởng ngoài phạm vi thì ghi vào "Phát hiện thêm" của plan và hỏi, không tự sửa.
- Chuỗi giao diện mới phải đủ 18 ngôn ngữ. Sửa file tiếng Anh làm 17 bản dịch lỗi thời và CI fail.
- Không đăng nhập, không backend, không thêm thư viện khi chưa hỏi.

## Quản lý công việc

- Dùng docs/TODO.md: Có

## Giai đoạn dự án

- Giai đoạn: Đang phát triển
- Cập nhật: 2026-12-26
