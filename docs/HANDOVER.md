# Bàn giao Rubik A4 sang tài khoản Claude khác

Ngày 26/12/2026 · commit lúc rà soát: `0b86ec9` · Model: Opus 5.6

Phạm vi: xóa Project **KKRB** trên Claude và làm tiếp ở tài khoản Claude khác. Repo `cva4com/Rubik` trên GitHub và thư mục trên máy giữ nguyên.

## 1. Đã xóa được chưa?

**Được, sau khi bạn commit và push các file ở mục 2.** Trước lúc đó, tài liệu bàn giao chỉ có trên máy bạn.

- [ ] Commit và push xong, tab **Actions** xanh.
- [ ] Mở repo trên GitHub, thấy `docs/HANDOVER.md` và `docs/PROMPTS.md`.
- [ ] Nếu còn dùng bản ở `G:\GitHub\Rubik` (máy hoặc ổ khác): chạy `git status` ở đó, không còn gì chưa push. Tôi chỉ xem được bản ở `C:\Github\Rubik`.
- [ ] Bản lưu 8 skill mở được (mục 5).
- [ ] Thử prompt P1 trong `docs/PROMPTS.md` trên tài khoản mới, Claude trả lời đúng tình trạng dự án.

Đủ 5 mục thì xóa Project. Nên làm mục cuối trước khi xóa, vì lúc đó còn quay lại hỏi chat cũ được. Theo tôi biết, xóa Project là xóa luôn các chat và bộ nhớ của nó, gồm cả chat này, và không khôi phục được.

## 2. Lệnh commit

```bash
git add .gitignore CLAUDE.md docs/HANDOVER.md docs/PROMPTS.md docs/RULES.md docs/ARCHITECTURE.md docs/DESIGN.md docs/PROGRESS.md docs/TODO.md docs/tools/apply-translations.ts docs/specs/001-rubik-a4-website/test.md docs/specs/001-rubik-a4-website/changelog.md
```

Chọn một trong hai:

```bash
git commit -m "docs: add handover docs, project rules and prompt library"
```

```bash
git commit -m "docs: thêm tài liệu bàn giao, quy tắc dự án và bộ prompt"
```

```bash
git push
```

`.gitignore` có sẵn thay đổi của bạn từ trước: thêm một dòng bỏ qua file zip. Nếu Git hiện cả file đổi thì chỉ do khác kiểu xuống dòng, không sao.

## 3. Đã lưu những gì

| File                               | Nội dung                                                                        |
| ---------------------------------- | ------------------------------------------------------------------------------- |
| `CLAUDE.md`                        | Điểm vào cho Claude: đọc gì, quy tắc quan trọng nhất                            |
| `docs/RULES.md`                    | Quy trình, quy tắc code, cách dịch, các bẫy đã gặp, lệnh kiểm tra               |
| `docs/ARCHITECTURE.md`             | Bản đồ code, hàm dùng lại, khóa lưu trữ, cấu hình, deploy                       |
| `docs/DESIGN.md`                   | Phong cách, màu, component, danh sách mockup                                    |
| `docs/PROGRESS.md`                 | Tình trạng từng spec, quyết định đã chốt, chỗ code khác spec, ý tưởng chưa chọn |
| `docs/PROMPTS.md`                  | 16 prompt, gồm prompt sẵn cho việc còn lại                                      |
| `docs/tools/apply-translations.ts` | Ghi bản dịch khi không có API key                                               |

Không tạo PRD.md và TASKS.md vì đã có thứ tương đương: `docs/specs/*/spec.md` và `docs/TODO.md`. Hai bản cùng nội dung sẽ dần lệch nhau.

## 4. Tìm thấy khi rà soát

Đã xử lý:

1. **Công cụ dịch sắp mất.** Script ghi bản dịch không cần API key trước nay chỉ là file tạm trong phiên chat. Đã viết lại thành `docs/tools/apply-translations.ts`, có kiểm tra lỗi, và đã thử.
2. **Mất một mục test.** Changelog 001 ghi đã thêm mục test logo nhưng trùng mã NN-7 nên chưa vào `test.md`. Đã khôi phục thành NN-8 và cập nhật NN-2.
3. **Bẫy và cách làm chỉ có trong chat** đã gom vào `RULES.md`.

Cần bạn quyết định:

4. **Google Analytics và cookie.** Commit `bf7c1d3` ngày 23/12 bật GA4, có đặt cookie, nhưng web chưa có banner đồng ý như AC-38 yêu cầu. Dùng prompt P13. Đây không phải tư vấn pháp lý.
5. **Trang Quyền riêng tư** thiếu 3 khóa lưu trên máy. Cũng nằm trong P13.

Có thể dọn, không gấp: thư mục `Claude outputs/` trong repo là bản chép thừa của mockup và workflow; file `Rubik-A4-cap-nhat-2026-12-22.zip` trên máy là bản cập nhật cũ. Tôi không xóa gì.

## 5. Lưu ý khi sang tài khoản mới

**Những thứ không đi theo repo**

| Thứ                           | Cần làm                                                                                                                                                                          |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 8 skill riêng                 | Tải lên từ bản lưu của bạn: `clarify-before-acting`, `model-routing-plan`, `code-change-plan`, `test-checklist`, `issue-investigation`, `plan-explain-doc`, `archify-vi`, `todo` |
| Skill `todo` (`/todo`, `/hi`) | Đang trỏ tới tài liệu TODO riêng tư của tài khoản cũ. Ở tài khoản mới phải tạo tài liệu mới rồi sửa link và các id trong skill                                                   |
| Tài liệu TODO chung           | Chứa việc của nhiều dự án khác, không thuộc Project KKRB. Nếu định bỏ hẳn tài khoản cũ thì xuất tài liệu này ra trước                                                            |
| Bộ nhớ của Claude             | Không cần chuyển cho Rubik A4, phần có ích đã nằm trong repo                                                                                                                     |
| `.env`                        | Không có trên máy ở `C:\Github\Rubik`. Chỉ cần nếu muốn dịch bằng API                                                                                                            |

Nếu chưa cài skill thì vẫn làm được, vì quy trình cốt lõi đã nằm trong `RULES.md`.

**Bắt đầu**

1. Tạo Project mới, mở bằng ứng dụng Claude trên máy và thêm thư mục `C:\Github\Rubik`; hoặc mở thư mục đó bằng Claude Code.
2. Gửi prompt P1.
3. Chỉ mở một bản repo để làm việc, và `git pull` trước khi bắt đầu.

**Không bị ảnh hưởng khi đổi tài khoản Claude:** web đang chạy, tên miền, GitHub Pages, Google Analytics.

**Nếu sau này đổi cả tài khoản GitHub** thì đó là việc riêng, cần sửa: tên miền và Pages, `repo` và `discussionsUrl` trong `src/data/community.json`, `ALLOWED_ORIGINS` của Worker, link repo trong các trang pháp lý ở 18 ngôn ngữ.

## 6. Kết quả kiểm tra

Chạy trên bản sao sạch của commit `0b86ec9`, cài lại từ đầu, giống khi tải repo về máy mới (Node 22, Linux):

| Kiểm tra                      | Kết quả                                                                                                                      |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `npm ci`                      | Cài được, 491 gói                                                                                                            |
| ESLint, Prettier, astro check | 0 lỗi                                                                                                                        |
| Unit test                     | 1.796 / 1.796 đạt                                                                                                            |
| Bản dịch                      | 0 thiếu, 0 lỗi thời                                                                                                          |
| Build (`OG=0`)                | Thành công, 18 ngôn ngữ                                                                                                      |
| E2E                           | **Chưa chạy lại**, máy này không cài được Chromium. Lần gần nhất 85/85 đạt lúc 15:34 ngày 26/12; CI sẽ chạy lại khi bạn push |
| Test thủ công                 | Chưa mục nào được test, còn 111 mục                                                                                          |

Đợt này không sửa code của web, chỉ thêm tài liệu và một công cụ trong `docs/`.

## 7. Nên làm tiếp

1. Test thủ công spec 004 trên web thật, rồi 003 đợt 1 (prompt P8).
2. Chốt chuyện cookie (P13).
3. Quét camera 3×3 (P12).
