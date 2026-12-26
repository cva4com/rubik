# Bộ prompt cho Rubik A4

Chép prompt, thay phần trong `[ ]`, bỏ dòng không cần. Prompt cố ý ngắn vì quy tắc đã nằm trong [RULES.md](RULES.md); Claude Code tự đọc `CLAUDE.md`, còn chat thường cần câu "Đọc CLAUDE.md..." ở đầu.

**Chọn nhanh:** phiên mới dùng P1 · tính năng mới dùng P2 · đổi yêu cầu dùng P5 · lỗi dùng P6 · làm tiếp camera dùng P12.

## Bắt đầu

### P1. Mở phiên mới

```text
Đọc CLAUDE.md, docs/RULES.md và docs/TODO.md trong repo Rubik.
Cho tôi biết: việc nào đang chờ tôi chốt, việc nào đang dở, và một việc nên làm tiếp.
Chưa sửa file nào.
```

## Thêm tính năng: P2 → P3 → P4 → P7

### P2. Lên kế hoạch tính năng mới

Nên dùng Opus.

```text
Đọc CLAUDE.md và docs/RULES.md trước.
Lên kế hoạch cho tính năng mới: [tên tính năng]

* Mục đích: [ai dùng, giải quyết việc gì]
* Hoạt động thế nào: [mô tả]
* Có ở những trang nào: [trang]
* Không làm: [điều không muốn]
* Ảnh tham khảo: [nếu có]

Trước khi viết plan:
* Đọc code liên quan theo docs/ARCHITECTURE.md, dùng lại phần có sẵn.
* Xem tính năng có trùng hay mâu thuẫn với spec cũ trong docs/specs không.
* Cho biết có khả thi không. Chỗ nào chưa rõ thì hỏi tôi từng câu một.

Sau khi tôi xác nhận: tạo docs/specs/NNN-ten/ đủ 4 file và mockup sáng, tối, mobile.
Dừng ở đó chờ tôi duyệt mockup, chưa code.
```

### P3. Duyệt mockup và bắt đầu code

```text
Duyệt mockup [M24–M25] của spec [NNN].
Triển khai plan theo thứ tự phụ thuộc, đúng phân công Model.
Giao diện phải khớp mockup; cần làm khác thì dừng và hỏi.
Xong mỗi việc thì cập nhật plan.md và changelog.md.
```

Cần sửa mockup:

```text
Mockup [M24] cần sửa: [góp ý]. Sửa xong chụp lại và hỏi duyệt, chưa code.
```

### P4. Làm tiếp sau khi đổi Model hoặc hết hạn mức

```text
Tiếp tục spec [NNN]. Đọc plan.md, changelog.md và git status để biết đang ở đâu.
Không làm lại việc đã xong. Làm các việc dành cho Model đang dùng.
```

## Thay đổi và sửa lỗi

### P5. Đổi yêu cầu của tính năng đã có

```text
Đổi yêu cầu của spec [NNN]:
* Hiện tại: [đang thế nào]
* Muốn đổi thành: [mong muốn]
* Giữ nguyên: [phần không được đụng]

Ghi thành CR mới, sửa theo thứ tự spec → plan → test. Đổi giao diện thì cập nhật mockup và chờ tôi duyệt.
Cho tôi xem danh sách AC và việc bị ảnh hưởng trước khi code.
```

### P6. Báo lỗi

```text
Có lỗi ở trang [địa chỉ]:
* Các bước: [1, 2, 3]
* Kết quả: [thấy gì]
* Đúng ra phải: [mong đợi]
* Thiết bị, trình duyệt, ngôn ngữ, theme: [...]

Tìm nguyên nhân gốc và cách tái hiện trước, chưa sửa.
Cho tôi biết mức độ, file cần sửa và chỗ khác có bị cùng lỗi không.
Tôi đồng ý rồi mới sửa, kèm một test để lỗi không quay lại.
```

## Kiểm tra và bàn giao

### P7. Đối chiếu và kiểm tra trước khi commit

Nên dùng Opus.

```text
Đối chiếu code của spec [NNN] với từng AC trong spec.md, ghi kết quả và căn cứ vào plan.md.
Chạy đủ các lệnh ở mục 5 của docs/RULES.md, build có ảnh OG trước khi chạy E2E.
Kiểm tra thêm: axe ở 2 theme, 360 px không tràn, dùng được bằng bàn phím.
Cập nhật docs/TODO.md và docs/PROGRESS.md.
Cuối cùng đưa lệnh git add từng file và 2 commit message (Anh, Việt). Không tự commit.
```

### P8. Test thủ công

```text
Bắt đầu test [NNN]
```

Chưa cài skill `test-checklist` thì dùng:

```text
Đọc docs/specs/[NNN-ten]/test.md. Hỏi tôi lần lượt từng mục chưa test trong Checklist test thủ công,
mỗi lượt một mục, chọn Pass / Fail / Bỏ qua / Bị chặn, rồi ghi kết quả và giờ vào bảng ngay.
Test trên web thật https://cva4.com/rubik/. Gặp Fail thì ghi lại, chưa sửa.
```

Thứ tự nên test: 004 → 003 đợt 1 → 002 → 001.

## Nội dung

### P9. Thêm bài học, bài viết hoặc câu hỏi thường gặp

```text
Thêm [bài học / bài viết / blog / câu Hỏi đáp] về: [chủ đề]
* Người đọc: [người mới / đã biết giải]
* Ý chính: [...]

Theo schema trong src/content.config.ts và cách viết của các bài cùng loại.
Viết bản tiếng Anh và tiếng Việt trước, cho tôi duyệt bản tiếng Việt.
Công thức xoay phải qua test thuật toán. Số liệu phải có nguồn và ngày.
Tôi duyệt xong mới dịch 16 ngôn ngữ còn lại.
```

### P10. Dịch không cần API key

```text
Dịch các phần còn thiếu hoặc lỗi thời sang đủ 18 ngôn ngữ theo mục 3 của docs/RULES.md.
Tôi không có API key: bạn tự dịch, để bản nháp ngoài repo, ghi bằng docs/tools/apply-translations.ts.
Dùng đúng thuật ngữ trong src/i18n/glossary.json và cách xưng hô của bài học cùng ngôn ngữ.
Kết thúc khi i18n:check báo 0 thiếu, 0 lỗi thời.
```

### P11. Cập nhật kỷ lục WCA

```text
Kiểm tra src/data/records.json với trang chính thức của WCA. Liệt kê kỷ lục đã đổi kèm nguồn, chờ tôi xác nhận rồi mới sửa.
Cập nhật ngày kiểm tra. Xem các bài viết có nhắc số liệu cũ không và chỉ báo lại, chưa sửa.
```

## Prompt sẵn cho việc còn lại

### P12. Quét camera 3×3 (spec 003, đợt 2)

```text
Đọc CLAUDE.md, docs/RULES.md và cả thư mục docs/specs/003-tim-buoc-va-camera.
Triển khai đợt 2: T10 → T14. Mockup M18, M19 đã duyệt.
[Tôi đồng ý cho Opus làm các việc SONNET này. / Dùng Sonnet theo phân công.]

* Dùng lại src/lib/scan/camera.ts và colors.ts, không viết lại.
* Làm đúng mục "Cách dùng phần đã có" của T10, nhất là bước đảo 9 ô khi cầm vàng trên; viết test cho bước đó.
* Không gửi hay lưu ảnh. Camera phải tắt khi đóng hộp thoại.
* Solver cũ giữ nguyên hành vi.

Xong T14 thì dừng, nhắc tôi dùng Opus cho T15 lần 2.
```

### P13. Cookie của Google Analytics

```text
Google Analytics đang đặt cookie nhưng web chưa có banner đồng ý, trái AC-38 của spec 001 (xem docs/PROGRESS.md).
So sánh ngắn: (a) thêm banner, chỉ tải GA khi đồng ý; (b) đổi sang loại thống kê không cookie; (c) giữ nguyên và sửa spec.
Nêu ảnh hưởng tới số liệu, trang Quyền riêng tư và 18 ngôn ngữ. Tôi chọn rồi mới lập CR.
Nhân tiện bổ sung 3 khóa lưu trữ còn thiếu vào trang Quyền riêng tư.
```

### P14. Hai việc nhỏ đang chờ chốt ở spec 003

```text
Xử lý 2 mục "Phát hiện thêm" của spec 003:
* Đổi tên màu tiếng Việt "Lục", "Lam" thành "Xanh lá", "Xanh dương", cả ở Solver: [có / không]
* Làm to ô tô màu trên điện thoại: [có / không]. Nếu có thì làm mockup trước, chờ tôi duyệt.
```

### P15. Bật bộ đếm online, bình luận, affiliate

```text
Hướng dẫn tôi từng bước bật [bộ đếm online / bình luận giscus / mã affiliate], mỗi lượt một bước, chờ tôi báo xong.
Tôi tự đăng nhập các dịch vụ. Khi tôi gửi địa chỉ hoặc id thì bạn điền vào đúng file cấu hình trong src/data và chạy test liên quan.
```

### P16. Giai đoạn 3: camera và solver 2×2

Chỉ nên làm sau khi camera 3×3 đã thử trên cube thật.

```text
Đọc CLAUDE.md, docs/RULES.md, spec 002 (lộ trình các giai đoạn) và spec 003.
Lên kế hoạch GĐ3: camera và solver cho 2×2, theo đúng cách của P2 trong docs/PROMPTS.md.
Lưu ý: 2×2 không có ô tâm nên cách nhận màu của 3×3 không dùng thẳng được. Đánh giá khả thi và thử trên ảnh tự tạo trước.
```

## Viết prompt tốt hơn

- **Một prompt một tính năng.** Nhiều ý thì đánh số và nói rõ làm cái nào trước.
- **Nói cả điều không muốn.** "Không đụng Solver" giúp tránh lỗi nhiều hơn mô tả dài.
- **Đưa ví dụ cụ thể**, như `đang ở A, bấm B, phải ra C`.
- **Đọc kỹ mục Giả định** trước khi xác nhận. Phần lớn kết quả sai ý bắt đầu từ đó.
- **Commit sau mỗi đợt**, trước khi giao việc mới.
