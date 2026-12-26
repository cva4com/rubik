# Quy tắc của dự án Rubik A4

Gom từ các spec 001–004 và cách làm đã thống nhất trong chat. File này đủ để làm việc kể cả khi tài khoản Claude chưa cài các skill riêng.

## 1. Quy trình thêm hoặc đổi tính năng

1. **Hỏi rõ trước.** Thiếu thông tin hoặc mâu thuẫn thì hỏi, mỗi lượt một câu, có lựa chọn, đánh số "Câu x/y". Hỏi xong nhắc lại yêu cầu kèm mục Giả định và chờ xác nhận.
2. **Tạo thư mục** `docs/specs/NNN-ten/` (số lớn nhất cộng 1, viết thường, không dấu) gồm 4 file:
   - `spec.md`: làm gì. Tiêu chí nghiệm thu đánh mã `AC-n`, kiểm tra được. Đây là nguồn sự thật.
   - `plan.md`: làm thế nào. Việc `T1, T2...`, mỗi việc ghi AC, công sức, phụ thuộc, nhãn Model, trạng thái.
   - `test.md`: test tự động và checklist test thủ công dạng bảng.
   - `changelog.md`: prompt nguyên văn, hỏi đáp, `CR-n`, nhật ký triển khai.
3. **Mockup** (khi có giao diện): HTML một file và PNG trong `docs/mockups/`, tên `NNN-ten-mockup-NN-man-hinh[-trang-thai][-mobile]`. Số mockup đánh tiếp, lần cuối là M23. Đủ sáng / tối, 1280 px và mobile. **Chưa được duyệt thì chưa code giao diện.**
4. **Code** theo plan, cập nhật trạng thái việc và nhật ký ngay sau mỗi việc.
5. **Đối chiếu** từng AC với code, ghi kết quả vào plan.
6. **Kiểm tra** theo mục 5, rồi test thủ công (gõ "bắt đầu test NNN").

Các trường hợp khác:

| Việc                             | Làm ở đâu                                                                                 |
| -------------------------------- | ----------------------------------------------------------------------------------------- |
| Đổi yêu cầu của tính năng đã có  | `CR-n` mới trong changelog của tính năng đó, sửa spec → plan → test. Mã AC không dùng lại |
| Thêm hẳn một chức năng lớn       | Thư mục spec mới, ghi "Liên quan: NNN"                                                    |
| Lỗi nhỏ về giao diện             | Thêm việc vào plan của tính năng, không cần CR                                            |
| Lỗi từ mức trung bình trở lên    | Hồ sơ `docs/issues/NNN-ten/`, tìm nguyên nhân và được xác nhận rồi mới sửa                |
| Bắt đầu, dừng hoặc xong một việc | Cập nhật `docs/TODO.md`: mỗi việc một dòng có link, xong thì xóa dòng                     |

**Phân công Model:** việc `[OPUS]` là thuật toán, kiến trúc, lỗi chưa rõ nguyên nhân, riêng tư, đối chiếu spec. Việc `[SONNET]` là làm theo thiết kế đã rõ. Sonnet không tự làm việc `[OPUS]`, trừ khi người dùng yêu cầu trực tiếp.

## 2. Quy tắc code

- Sửa ít nhất, theo cách viết có sẵn, dùng lại hàm và component có sẵn (xem [ARCHITECTURE.md](ARCHITECTURE.md)).
- Không format lại dòng không sửa. File mới thì chạy Prettier cho riêng file đó.
- Comment bằng tiếng Việt, giải thích vì sao, kèm mã spec, ví dụ `(003, T9, AC-13)`.
- Không viết cứng chữ hiển thị: lấy từ `src/i18n/ui/*.json` qua `t(locale, key)`.
- Không viết cứng màu: lấy từ `src/styles/tokens.css`.
- Link trong web luôn qua `localizePath()`, vì base là `/rubik` và phải có `/` ở cuối.
- `localStorage` và `sessionStorage` luôn bọc `try/catch`. Khóa bắt đầu bằng `rubik-a4:`. Thêm khóa mới thì cập nhật bảng ở trang Quyền riêng tư.
- Phần nặng (Three.js, cubing.js, camera) chỉ tải khi cần.
- Không lưu bí mật vào repo. `ANTHROPIC_API_KEY` chỉ nằm trong `.env`.
- Không thêm thư viện, dịch vụ ngoài hay cookie khi chưa hỏi.

Tiêu chuẩn giao diện: chạy được bằng bàn phím, axe 0 lỗi ở hai theme, không tràn ở 360 px, vùng bấm khoảng 44 px.

## 3. Dịch 18 ngôn ngữ

Bản gốc là tiếng Anh: `src/content/<collection>/en/` và `src/i18n/ui/en.json`. Thuật ngữ ở `src/i18n/glossary.json`; trước khi dịch cần đọc thêm bài học cùng ngôn ngữ để dùng đúng từ và cách xưng hô.

- **Mã băm tính trên cả file tiếng Anh**, kể cả frontmatter. Đổi một chữ hay một ngày là 17 bản dịch thành lỗi thời và CI fail. Nếu có thể, đặt logic trong code thay vì sửa bài học (cách làm của spec 004).
- Giữ nguyên: ký hiệu xoay, thẻ `<AlgPlayer>`, biến `{n}`, địa chỉ link.
- Bản dịch máy luôn ghi `machine: true, reviewed: false`. Chỉ dùng `--mark-reviewed` khi có người đọc duyệt thật.

**Có API key:** `npm run translate` (xem README).

**Không có API key** (cách đã dùng từ đầu dự án): Claude dịch trong chat rồi ghi bằng [`tools/apply-translations.ts`](tools/apply-translations.ts).

1. Thêm khóa vào `src/i18n/ui/en.json`, hoặc viết file nội dung tiếng Anh.
2. Để bản dịch nháp ở một thư mục tạm **ngoài repo**: `<lang>.json` chỉ gồm khóa mới, hoặc `<lang>/<collection>/...` với nội dung.
3. Chạy thử với `--dry-run`, rồi chạy thật:

   ```bash
   npx tsx docs/tools/apply-translations.ts ui <thư-mục-tạm> --model <tên-model> --dry-run
   npx tsx docs/tools/apply-translations.ts content <thư-mục-tạm> --model <tên-model>
   npm run i18n:check -- --fail-on=stale
   ```

`zh-tw` từng được tạo từ `zh-cn` bằng OpenCC `s2twp` rồi sửa từ cho hợp Đài Loan (影片, 連結, 帳號, 選單, 螢幕, 魔術方塊, 教學).

## 4. Bẫy đã gặp

| Chỗ                                | Cần nhớ                                                                                                                                                                         |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hai cách cầm cube                  | Solver cầm **trắng trên**; bài học và "Tôi đang kẹt ở đâu?" cầm **vàng trên**. Dữ liệu chung luôn là trắng trên. Đổi bằng `toYellowTop` / `fromYellowTop`                       |
| Màu khi vàng trên, xanh lá trước   | Cam bên phải, đỏ bên trái. Từng bị lật gương, đã sửa ở `YELLOW_TOP` (`src/cube/view.ts`) và `cube-diagram.ts`; hai chỗ phải khớp nhau                                           |
| `setState` / `encodeState`         | Chỉ giữ màu, mất danh tính ô. Muốn theo dõi ô thì tính theo trạng thái đầu, như `startKeep`                                                                                     |
| Nước mặt sau `B`                   | Câu chính nói theo quy ước ký hiệu, dòng gợi ý mới tả chiều nhìn từ phía trước                                                                                                  |
| WebGL                              | Canvas đã `dispose()` thì không dùng lại được, phải thay canvas mới                                                                                                             |
| Chia chunk trong `astro.config.ts` | Giữ nhóm `preload-helper` tách khỏi `cubing`. Gộp lại là mọi trang có hình minh họa tải thêm 1,8 MB                                                                             |
| Base URL                           | `/rubik` viết thường. `/Rubik/` trong tài liệu và checklist cũ là địa chỉ trước ngày 23/12/2026                                                                                 |
| Trang gốc `/rubik/`                | Mở thẳng thì chuyển theo ngôn ngữ; đi từ trong web tới thì ở lại, hiện trang tiếng Anh                                                                                          |
| Trang thẻ của Blog / Bài viết      | Tên thẻ mỗi ngôn ngữ khác nhau nên dùng `switchPath`, không có hreflang                                                                                                         |
| Google Analytics                   | Chỉ chạy khi hostname đúng tên miền thật, nên chạy thử không thấy là bình thường                                                                                                |
| `OG=0`                             | Build nhanh vì bỏ ảnh OG, nhưng test SEO sẽ fail. Trước khi chạy E2E đầy đủ phải build không có `OG=0`                                                                          |
| `astro preview`                    | Không dùng cho test. Dùng `npx tsx scripts/serve-dist.ts`                                                                                                                       |
| CRLF                               | Một số file trên Windows dùng CRLF, git lưu LF. Sửa bằng script thì giữ kiểu xuống dòng của file. `git diff` hiện cả file đổi thì xem lại bằng `git diff --ignore-space-at-eol` |
| Prettier                           | CI kiểm cả `CLAUDE.md` và `docs/*.md`, chỉ bỏ qua `docs/specs` và `docs/mockups`                                                                                                |
| `.github/workflows/`               | Claude trên cloud từng không ghi được vào thư mục này; khi đó gửi file để người dùng tự chép                                                                                    |

## 5. Kiểm tra trước khi giao

```bash
npm run lint
npm run format:check
npm run check
npm test
npm run i18n:check -- --fail-on=stale
npm run build
npm run test:e2e
```

Thứ tự này giống CI. Lần đầu chạy E2E cần `npx playwright install chromium`; có Chromium sẵn thì đặt `CHROMIUM_PATH`. Mốc ngày 26/12/2026: 1.796 unit test, 85 E2E, 0 bản dịch thiếu hay lỗi thời.

axe chưa có trong `devDependencies`; các lần trước chạy riêng bằng axe-core.

## 6. Giao việc

- Git: người dùng tự làm. Đưa `git add` từng file, một message tiếng Anh, một message tiếng Việt, dạng `feat(004): ...`.
- Push lên `main` là deploy thẳng lên web nếu CI xanh.
- Báo rõ phần nào đã kiểm bằng máy, phần nào cần thử trên điện thoại hoặc cube thật.
