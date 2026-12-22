# Plan: 002 — Hỗ trợ người mới (GĐ1)

- Model lập Plan: Opus 5.5 · Trạng thái: Hoàn thành (còn chờ test thủ công)
- Đồng bộ với spec: CR-1

## Thiết kế

### Bối cảnh

- Site Astro tĩnh, 18 ngôn ngữ, không có backend. Minh họa thuật toán dùng `AlgPlayer.astro`: ảnh tĩnh `isoDiagram`, bấm vào thì mở 3D bằng Three.js.
- Trạng thái bắt đầu của minh họa lấy từ `setup`; không có `setup` thì lấy nghịch đảo của `alg`. Nút "Tự tạo" dùng lại đúng chuỗi này, nên AC-3 đúng sẵn về mặt toán học.

### Phương án (FE thuần, không có BE / API)

**1. Tự tạo trường hợp (`src/lib/self-setup.ts` và `SelfSetupDialog.astro`)**

Tính toán:
- `setupMoves(alg, setup)`: trả về danh sách nước.
- `describeMove(move, locale)`: trả về `{face, text, hint}`, chuỗi lấy từ UI keys `move.*`.

Hình mỗi bước:
- `isoDiagram` được vẽ **trên trình duyệt** khi mở hộp thoại, bằng `CubeModel` và `cube-diagram.ts`. Hai phần này đã có trong bundle của AlgPlayer, nên HTML mỗi trang chỉ thêm một nút.
- Đổi so với bản đầu (SVG tạo lúc build): bản này nhẹ hơn, giao diện không đổi.
- Không tải Three.js khi mở hộp thoại.
- Thư viện thuật toán: mỗi thẻ case có nút riêng mang `data-alg` và `data-size`. "Luyện giải" cuộn về thẻ đó.

Hộp thoại:
- Một `<dialog>` duy nhất cho mỗi trang.
- Nút mang `data-setup-id`; JS nhỏ (dưới 3 KB) đổ nội dung vào hộp thoại.
- Phím ← → chuyển nước, Esc đóng.

Nút "Luyện giải": đóng hộp thoại, cuộn tới minh họa và đưa trình phát về đầu (`reset`).

Phạm vi:
- Chỉ hiện nút khi `puzzle` rỗng (cube NxN).
- Áp dụng cho `AlgPlayer` trong hướng dẫn và trang thuật toán.

**2. Lộ trình 7 ngày (`/[lang]/guides/7-days/`)**

Nội dung:
- Collection mới `roadmap`, mỗi ngôn ngữ một file `days.yaml` gồm 7 ngày.
- Mỗi ngày có: `title`, `goal`, `tasks[]` với `{kind: read|selfmake|play|timer|help, ref}`.
- `ref` trỏ tới slug bước hướng dẫn hoặc id thuật toán; link được kiểm tra lúc build.

Tiến độ: `localStorage['rubik-a4:7days']` = `{done: number[]}`. Đọc lỗi thì coi như chưa làm ngày nào.

Lối vào:
- Ô trên trang chủ.
- Một mục ở đầu "Lộ trình gợi ý" của trang Học giải.
- Callout ở bước 1 của khoá 3x3 cơ bản.

**3. Hỏi đáp & sửa cube (`/[lang]/help/`)**

Nội dung:
- Collection mới `faq`, mỗi ngôn ngữ một file YAML: `{id, cat: start|solving|repair, q, a (markdown ngắn), fig?, related[]}`.
- Hình là SVG tự vẽ trong `src/components/help/`, dùng chung cho mọi ngôn ngữ, không có chữ trong hình.

Hiển thị: `<details>`. Ô lọc nhanh lọc theo chữ ngay trên trang (bỏ dấu khi so khớp); các nút pill lọc theo nhóm.

Lối vào: link ở footer, trang Liên hệ, và ngày 7 của lộ trình.

**4. Dịch:** chuỗi và nội dung mới viết bằng vi và en, rồi dịch sang 16 ngôn ngữ còn lại theo quy trình T34 (meta `i18n`, chưa duyệt).

### File dự kiến thay đổi

- **Sửa:**
  - `src/components/AlgPlayer.astro`: thêm nút.
  - `src/pages/[lang]/guides/index.astro`
  - `src/pages/[lang]/index.astro`
  - `Footer.astro`
  - trang Liên hệ
  - `src/content.config.ts`
  - `src/i18n/ui/*.json` và meta
  - `scripts/check-translations.ts`: thêm 2 collection mới.
  - `src/cube/view.ts`, `src/lib/cube-diagram.ts`: chỉ khi bạn đồng ý sửa lỗi màu (xem "Phát hiện thêm").
- **Thêm:**
  - `src/lib/self-setup.ts`
  - `src/components/SelfSetupDialog.astro`
  - `src/pages/[lang]/guides/7-days.astro`
  - `src/pages/[lang]/help.astro`
  - `src/content/roadmap/*`
  - `src/content/faq/*`
  - `src/components/help/*.astro`
  - các file test.

### Nguyên tắc

- Sửa ít nhất, không đổi giao diện các trang ngoài mockup.
- Không thêm thư viện mới.
- Không đổi API; site không có API.

## Tổng quan phân công Model

| Model | Số việc | Công sức (điểm) | Tỷ lệ công sức |
|---|---|---|---|
| SONNET | 11 | 25 | 50% |
| OPUS | 8 | 25 | 50% |

## Danh sách công việc

> Sonnet KHÔNG được triển khai các việc gắn nhãn [OPUS].

### Phần Mockup

#### T1. Mockup M13–M15 `[OPUS]`
- **AC:** AC-1, AC-2, AC-6, AC-8 · **Công sức:** 3 · **Phụ thuộc:** —
- **Lý do cần Opus:** thiết kế luồng UX mới, nhiều bước.
- **Trạng thái:** ✅ Hoàn thành, đã duyệt 2026-12-22 21:33

### Phần FE / UI

#### T2. Thư viện mô tả nước xoay và tính bước `[OPUS]`
- **AC:** AC-3, AC-4 · **Công sức:** 5 · **Phụ thuộc:** —
- **Lý do cần Opus:** logic nhiều điều kiện (nước rộng, lát giữa, xoay cả khối, kích thước NxN); sai thì người học làm sai trên cube thật.
- **Mô tả:**
  - `self-setup.ts`: `setupMoves` và `describeMove`.
  - Thêm UI keys `move.face.*`, `move.dir.*`, `move.hint.*`, `selfmake.*` cho vi và en.
- **Tiêu chí hoàn thành:** unit test đủ mọi loại nước; test duyệt mọi `<AlgPlayer>` trong nội dung, áp setup lên cube đã giải và so với trạng thái bắt đầu của minh họa.
- **Trạng thái:** ✅ Hoàn thành (`tests/unit/self-setup.test.ts`: 6 test, hơn 1.300 minh họa)

#### T3. Nút và hộp thoại "Tự tạo" `[OPUS]`
- **AC:** AC-1, AC-2, AC-10 · **Công sức:** 5 · **Phụ thuộc:** T1, T2
- **Lý do cần Opus:** thay đổi `AlgPlayer` dùng ở hàng trăm trang; phải giữ hiệu năng (SVG lúc build, không tải thêm JS nặng).
- **Trạng thái:** ✅ Hoàn thành. Chuỗi mới mới có vi và en; 16 ngôn ngữ còn lại tạm hiện tiếng Anh cho tới T9

#### T4. Collection `roadmap` và trang Lộ trình 7 ngày `[SONNET]`
- **AC:** AC-6 · **Công sức:** 3 · **Phụ thuộc:** T1, T3
- **Trạng thái:** ✅ Hoàn thành (Opus 5.5, theo yêu cầu của bạn). Thiết kế cuối: mỗi ngày là file `src/content/roadmap/<lang>/day-N.md` (`title`, `summary` = mục tiêu, `tasks` = read / selfmake / play / timer / help; thân bài = danh sách luyện tập). Nhãn việc ghép từ chuỗi UI và tiêu đề bài hướng dẫn đã dịch

#### T5. Nội dung 7 ngày (vi, en) `[SONNET]`
- **AC:** AC-6 · **Công sức:** 2 · **Phụ thuộc:** T4
- **Trạng thái:** ✅ Hoàn thành (en, vi)

#### T6. Lối vào lộ trình (trang chủ, Học giải, bước 1) `[SONNET]`
- **AC:** AC-7 · **Công sức:** 2 · **Phụ thuộc:** T4
- **Trạng thái:** ✅ Hoàn thành: ô "Học giải" ở trang chủ, đầu trang Học giải, đầu bước 1 khoá 3x3 cơ bản. Thêm: link "Trợ giúp" ở footer, dòng dẫn tới Hỏi đáp ở trang Liên hệ

#### T7. Collection `faq`, trang Hỏi đáp, ô lọc, hình SVG `[SONNET]`
- **AC:** AC-8, AC-10 · **Công sức:** 5 · **Phụ thuộc:** T1
- **Trạng thái:** ✅ Hoàn thành: `/[lang]/help/`; mỗi câu là file `src/content/faq/<lang>/<id>.md` (`title` = câu hỏi, `cat`, `order`, `fig`); `HelpFigure.astro` có 3 hình

#### T8. Nội dung hỏi đáp, 12+ câu (vi, en) `[OPUS]`
- **AC:** AC-8 · **Công sức:** 3 · **Phụ thuộc:** T7
- **Lý do cần Opus:** hướng dẫn sửa phần cứng; sai có thể làm hỏng cube.
- **Trạng thái:** ✅ Hoàn thành: 12 câu (en, vi)

#### T9. Dịch sang 16 ngôn ngữ còn lại `[SONNET]`
- **AC:** AC-4, AC-9 · **Công sức:** 5 · **Phụ thuộc:** T2, T5, T8
- **Trạng thái:** ✅ Hoàn thành (Sonnet 5.6): 89 chuỗi UI và 19 file nội dung cho mỗi ngôn ngữ, đánh dấu máy dịch, chưa duyệt. zh-tw chuyển từ zh-cn bằng OpenCC. `check-translations`: 0 lỗi thời, 0 còn thiếu

#### T10. Đưa vào tìm kiếm, sitemap, hreflang; `check-translations` hỗ trợ collection mới `[SONNET]`
- **AC:** AC-9 · **Công sức:** 2 · **Phụ thuộc:** T4, T7
- **Trạng thái:** ✅ Hoàn thành: thêm `roadmap`, `faq` vào `TRANSLATABLE_COLLECTIONS`; 2 trang mới có `data-pagefind-body`, có trong sitemap, có hreflang và ảnh OG

### Phần kiểm thử

#### T11. Test e2e, axe, 360 px `[SONNET]`
- **AC:** AC-1 → AC-10 · **Công sức:** 2 · **Phụ thuộc:** T3–T10
- **Trạng thái:** ✅ Hoàn thành (Sonnet 5.6, chạy lại sau T9): lint, astro check 0 lỗi; vitest 1721 qua; Playwright 68/68 qua; 18 ngôn ngữ ở 360 px không tràn ngang (trang chủ, lộ trình, hỏi đáp, bước 2 khoá 3x3, hộp thoại Tự tạo)

#### T12. Đối chiếu code với spec, cập nhật tài liệu `[OPUS]`
- **AC:** tất cả · **Công sức:** 2 · **Phụ thuộc:** T11
- **Lý do cần Opus:** rà soát nhiều phần.
- **Trạng thái:** ✅ Hoàn thành (2026-12-22 22:30, Opus 5.6). Kết quả:

| AC | Kết quả | Căn cứ |
|---|---|---|
| AC-1 | ✅ Đạt | Quét `dist`: 990/990 minh họa NxN có nút, 108/108 minh họa loại khác không có; không trang nào có nút mà thiếu hộp thoại |
| AC-2 | ✅ Đạt | e2e `self-setup.spec.ts` |
| AC-3 | ✅ Đạt | `self-setup.test.ts`, hơn 1.300 minh họa |
| AC-4 | ✅ Đạt sau khi sửa | Tìm ra lỗi, sửa ở T16 |
| AC-5 | ✅ Đạt | T13 |
| AC-6 | ✅ Đạt | 7 ngày × 18 ngôn ngữ; e2e tiến độ |
| AC-7 | ✅ Đạt | Quét `dist`: 3 lối vào ở cả 18 ngôn ngữ |
| AC-8 | ✅ Đạt | 12 câu, 3 nhóm, 3 hình; link ở footer và Liên hệ |
| AC-9 | ✅ Đạt | Sitemap, hreflang đủ 18; tìm kiếm ra trang mới ở vi, en, ja, zh-cn, th, hi, ta |
| AC-10 | ✅ Đạt sau khi sửa | axe 0 lỗi ở hộp thoại, trang Lộ trình, trang Hỏi đáp (2 theme, 1280 và 360 px); chỉ dùng bàn phím được; 360 px không tràn. Sửa thêm logo (T15) và nút tốc độ (T18) |

#### T16. Sửa mô tả nước mặt sau và chỉnh bản dịch `[OPUS]`
- **AC:** AC-4, AC-9 · **Công sức:** 3 · **Phụ thuộc:** T9, T12
- **Lý do cần Opus:** lỗi tìm ra khi đối chiếu; sai thì người học xoay ngược chiều.
- **Mô tả:**
  - Nước `B`, `Bw`: câu chính từng ghi "ngược chiều kim đồng hồ" (nhìn từ trước), trái với bài Ký hiệu và trang Hỏi đáp. Nay câu chính theo quy ước ký hiệu, dòng gợi ý vẫn tả chiều nhìn từ phía trước. Áp dụng cho mọi ngôn ngữ.
  - Sửa ngữ pháp câu mô tả nước rộng / lớp trong: de, es, fr, it, pt-br, pl, ru, th, hi.
  - Đổi thuật ngữ cho khớp bài hướng dẫn: id, ms, ta, ja, ko, zh-cn, zh-tw, pl, hi.
- **Trạng thái:** ✅ Hoàn thành

#### T13. Sửa bảng màu khi cầm vàng trên (nếu bạn đồng ý) `[OPUS]`
- **AC:** AC-5 · **Công sức:** 3 · **Phụ thuộc:** —
- **Lý do cần Opus:** đổi màu ở mọi hình và 3D trên toàn site; phải kiểm tra lại hình của mọi bước hướng dẫn.
- **Mô tả:** đổi `YELLOW_TOP` thành `[vàng, cam, xanh lá, trắng, đỏ, xanh dương]` ở `src/cube/view.ts` và `src/lib/cube-diagram.ts`; cập nhật test ảnh, rà mô tả màu trong nội dung (ví dụ "góc đỏ-xanh").
- **Trạng thái:** ✅ Hoàn thành (bạn đồng ý sửa, 2026-12-22 21:33). Rà nội dung: câu duy nhất nói vị trí màu (4x4, bước tâm) mô tả cách cầm trắng trên nên vẫn đúng

### Sửa lỗi có sẵn (bạn đồng ý sửa, 2026-12-22 22:01)

#### T14. Sửa link khoá học hỏng ở trang chủ `[SONNET]`
- **AC:** — (lỗi có sẵn) · **Công sức:** 1 · **Phụ thuộc:** —
- **Trạng thái:** ✅ Hoàn thành: 4 link ở ô "Học giải" và thêm 1 link cùng lỗi ở nút phụ đầu trang (`guides/3x3/`) trong `src/pages/[lang]/index.astro`

#### T15. Sửa tên đọc của logo và nút ngôn ngữ `[SONNET]`
- **AC:** AC-10 · **Công sức:** 1 · **Phụ thuộc:** —
- **Trạng thái:** ✅ Hoàn thành: `aria-label` trong `Header.astro` thành "Rubik A4 — Trang chủ" và "VI — Chọn ngôn ngữ của bạn"; axe không còn báo lỗi này ở header. T12 phát hiện logo vẫn lỗi trên desktop (khoảng trắng giữa "Rubik" và "A4" bị nén khi build), đã sửa thêm

#### T17. Đổi ngôn ngữ ở trang thẻ không còn 404 `[OPUS]`
- **AC:** — (lỗi có sẵn) · **Công sức:** 1 · **Phụ thuộc:** —
- **Lý do cần Opus:** đụng layout dùng chung và hreflang của toàn site.
- **Trạng thái:** ✅ Hoàn thành (2026-12-22 22:54): `BaseLayout` có thêm `switchPath`; trang thẻ của Blog / Bài viết dẫn về trang danh sách ở ngôn ngữ kia và không khai báo hreflang. Quét `dist`: 0 link nội bộ hỏng (trước là 288). Thêm 1 test ở `tests/e2e/seo.spec.ts`

#### T18. Tên đọc của nút tốc độ `[SONNET]`
- **AC:** AC-10 · **Công sức:** 1 · **Phụ thuộc:** —
- **Trạng thái:** ✅ Hoàn thành: "1× — Tốc độ", cập nhật khi đổi tốc độ; axe 0 lỗi ở trang hướng dẫn, 2 theme

#### T19. Header trên điện thoại hẹp `[SONNET]`
- **AC:** AC-10 · **Công sức:** 1 · **Phụ thuộc:** —
- **Trạng thái:** ✅ Hoàn thành: nút ngôn ngữ nằm một dòng từ 351 px; dưới 420 px thu khoảng cách để không đè logo; dưới 351 px vẫn xuống dòng để không tràn

## Phát hiện thêm

| # | Vấn đề | Vị trí | Ảnh hưởng | Đề xuất |
|---|---|---|---|---|
| 2 | ✅ Đã sửa ở T14 — Ô "Học giải" ở trang chủ có 4 link **không tồn tại** (404): `guides/2x2/`, `guides/3x3/`, `guides/cfop/`, `guides/big-cubes/`. Đường dẫn đúng là `guides/2x2-beginner/`, `guides/3x3-beginner/`, `guides/3x3-cfop/`, `guides/4x4/` | `src/pages/[lang]/index.astro` (biến `levels`) | Người bấm từ trang chủ vào trang lỗi | Sửa 4 đường dẫn (khoảng 5 phút) |
| 3 | ✅ Đã sửa ở T15 — axe-core 4.14 báo `label-content-name-mismatch` (mức nghiêm trọng) trên mọi trang: logo có `aria-label="Trang chủ Rubik A4"` nhưng chữ hiện là "Rubik A4"; nút ngôn ngữ có `aria-label="Chọn ngôn ngữ của bạn"` nhưng chữ hiện là "VI". Lần kiểm tra ở T35 dùng bản axe cũ hơn nên chưa thấy | `src/components/layout/Header.astro` | Người dùng điều khiển bằng giọng nói gọi theo chữ trên màn hình có thể không bấm được | Cho `aria-label` bắt đầu bằng chữ đang hiện, ví dụ "Rubik A4 — Trang chủ", "VI — Chọn ngôn ngữ" |
| 1 | ✅ Đã sửa ở T13 — Bảng màu khi cầm vàng trên bị **lật gương**: hiện tại là đỏ bên phải, cam bên trái. Cube chuẩn WCA cầm vàng trên, xanh lá trước thì **cam bên phải, đỏ bên trái** | `src/cube/view.ts:18` (`YELLOW_TOP`), `src/lib/cube-diagram.ts:9` | Mọi hình và 3D của hướng dẫn, thuật toán. Người cầm cube thật thấy màu hai bên ngược với hình; với "Tự tạo" thì hình sau mỗi nước sẽ không khớp cube trong tay | Làm T13 trước T3. Mockup M13 đã vẽ theo màu đúng |

| 4 | ✅ Đã sửa ở T19 — Ở màn hình 360 px, nút ngôn ngữ xuống 2 dòng (🌐 trên, mã ngôn ngữ dưới) | `src/components/layout/Header.astro` | Chỉ là hình thức | Thêm `white-space: nowrap` và kiểm tra lại độ rộng header |
| 5 | ✅ Đã sửa ở T18 — Nút tốc độ của trình phát có chữ "1×" nhưng tên đọc là "Tốc độ" (axe `label-content-name-mismatch`) | `src/components/AlgPlayer.astro`, `src/lib/alg-player.ts` | Người điều khiển bằng giọng nói khó gọi nút | Tên đọc "1× — Tốc độ", cập nhật khi đổi tốc độ |
| 6 | ✅ Đã sửa ở T17 — Ở trang lọc theo thẻ của Blog và Bài viết, đổi ngôn ngữ dẫn tới trang 404 vì tên thẻ mỗi ngôn ngữ khác nhau; `hreflang` của các trang đó cũng trỏ sai. Có 288 link hỏng | `src/pages/[lang]/[kind]/[...rest].astro` | Người đổi ngôn ngữ gặp trang lỗi; ảnh hưởng SEO | Ở trang thẻ, link đổi ngôn ngữ về trang danh sách của ngôn ngữ kia và bỏ `hreflang` |

## Rủi ro và rollback

- Hộp thoại thêm SVG vào mọi trang có minh họa. Đo kích thước `dist` trước và sau; nếu tăng quá 15% thì chuyển sang vẽ SVG bằng JS lúc mở hộp thoại.
- Rollback: các trang và collection mới độc lập; nút trong `AlgPlayer` gỡ bằng một dòng.

## Git (người dùng tự làm)

AI không commit, không push. Gợi ý commit sau khi xong: `feat(002): tự tạo trường hợp, lộ trình 7 ngày, hỏi đáp & sửa cube`.
