# Plan: 004 — Chế độ đen trắng (thí điểm)

- Model lập Plan: Opus 5.6 · Trạng thái: Code xong, chờ test thủ công
- Đồng bộ với spec: CR-1

## Thiết kế

### Bối cảnh

- Giai đoạn dự án: Đang phát triển. Làm hoàn toàn ở FE: site tĩnh, không có API nên không cần Bruno hay load test.
- **Tính khả thi: làm được, đã thử.** Chạy thử quy tắc giữ màu trên cả 14 cube bằng `CubeModel` và `isoDiagram` thật, xem hình đầu và cuối của từng cube đều đúng.
- 14 cube giống hệt nhau ở cả 18 ngôn ngữ, nên quy tắc nằm trong **một bảng ở code**. Không sửa file bài học, vì sửa sẽ làm 17 bản dịch thành lỗi thời.

### 1. Quy tắc giữ màu — `src/lib/focus.ts`

- `RULES`: mỗi quy tắc là hàm nhận vị trí **lúc cube đã giải** của một ô (`pos`, `normal`, `color`) và trả về có giữ màu không. Bảy quy tắc: `cross`, `firstLayer`, `twoLayers`, `yellowCross`, `yellowFace`, `topCorners`, `all`.
- `FOCUS`: bảng từ bài (ví dụ `2x2-beginner/01-first-layer`) sang quy tắc. Riêng `3x3-beginner/07-finish` có hai cube nên tra thêm theo công thức.
- `focusFor(pathname, alg)` trả về tên quy tắc hoặc `null` (không thuộc thí điểm nên không có nút).
- Mặt U của mô hình hiển thị vàng (`color === 0`), mặt D hiển thị trắng.

### 2. Vẽ

- `isoDiagram(cube, keep?)`: thêm tham số tuỳ chọn, ô không giữ thì tô `--cube-dim`. Không truyền thì kết quả như cũ.
- `CubeView.setKeep(keep | null)`: đổi màu ô bằng `setColorAt`; `build()` phải dùng lại `keep` hiện có.
- Màu xám `#5b606b`: biến `--cube-dim` trong `tokens.css` và hằng số trong `view.ts`, giống cách sáu màu cube đang khai báo.

> **Bẫy cần tránh:** `encodeState` / `setState` chỉ giữ màu, tạo lại ô theo thứ tự mặt nên **mất danh tính ô**. AlgPlayer gọi `setState(st.start)` mỗi khi tua. Vì vậy phải tính `keep` theo thứ tự ô **của trạng thái đầu** (`st.start`), không dùng thứ tự của cube đã giải.

**Cách dùng cho T4** (T2, T3 đã xong):

- Lúc build: `focusFor(Astro.url.pathname, alg)`; có quy tắc thì `keep = startKeep(rule, alg, setup, size)`, vẽ hình tĩnh thứ hai bằng `isoDiagram(start, keep)`.
- Trên trình duyệt: gắn `data-focus={rule}` vào figure; trong `activate()` gọi `view.setKeep(bật ? keep : null)` sau `setState`; khi bấm nút gọi lại `setKeep` cho mọi player đang mở. Không cần gọi lại khi tua.
- Cube đủ màu (`bw.all`): khi `keep` không có số 0.

### 3. Nút và ghi nhớ

- `AlgPlayer.astro`: có quy tắc thì vẽ sẵn hai hình tĩnh, thêm nút và dòng chú thích dưới cube. CSS chọn hình theo `<html data-bw>`.
- Script nhỏ chạy trước khi vẽ trang đọc `localStorage['rubik-a4:bw']` rồi đặt `data-bw`, nên không nháy (cùng cách với theme). Đọc và ghi đều có `try/catch`.
- Nút dùng `aria-pressed`; chữ "Bật / Tắt" đặt `aria-hidden` để trình đọc màn hình không đọc trạng thái hai lần.
- 5 chuỗi mới: `bw.label`, `bw.on`, `bw.off`, `bw.note`, `bw.all`.

### File dự kiến

| File | Thay đổi |
|---|---|
| `src/lib/focus.ts` | Mới: quy tắc và bảng |
| `src/lib/cube-diagram.ts` | Thêm tham số tuỳ chọn cho `isoDiagram` |
| `src/cube/view.ts` | Thêm `setKeep` |
| `src/styles/tokens.css` | Thêm `--cube-dim` |
| `src/components/AlgPlayer.astro`, `src/lib/alg-player.ts` | Nút, hình tĩnh thứ hai, nối với cube 3D |
| `src/pages/[lang]/guides/[...path].astro` | Script đặt `data-bw` trước khi vẽ |
| `src/i18n/ui/*.json`, `src/i18n/ui/meta/*.json` | 5 chuỗi × 18 ngôn ngữ |
| `tests/unit/focus.test.ts`, `tests/e2e/bw.spec.ts` | Mới |

### Nguyên tắc

- Sửa ít nhất, không thêm thư viện, không đổi giao diện ngoài mockup, không sửa lỗi khác ngoài phạm vi.

## Tổng quan phân công Model

| Model | Số việc | Công sức (điểm) | Tỷ lệ công sức |
|---|---|---|---|
| SONNET | 4 | 9 | 50% |
| OPUS | 4 | 9 | 50% |

Cả tính năng gọn trong một đợt, không cần chia.

## Danh sách công việc

> Sonnet KHÔNG được triển khai các việc gắn nhãn [OPUS].

### Phần FE / UI

#### T1. Mockup M21–M23 `[SONNET]`
- **AC:** AC-1, AC-6 · **Công sức:** 2 · **Phụ thuộc:** —
- **Mô tả:** dựng từ trang bài học thật, có trước / sau, sáng / tối, desktop / mobile.
- **Trạng thái:** ✅ Hoàn thành (Opus 5.6), đã duyệt

#### T2. Quy tắc giữ màu và unit test `[OPUS]`
- **AC:** AC-1, AC-3 · **Công sức:** 3 · **Phụ thuộc:** T1
- **Lý do cần Opus:** logic nhiều điều kiện chồng nhau; sai một ô là dạy sai người mới.
- **Mô tả:** viết `focus.ts` theo mục 1. Test đọc mọi `<AlgPlayer>` trong hai khóa ở 18 ngôn ngữ: đủ 14 cube, cube nào cũng có quy tắc, số ô xám khớp bảng trong spec.
- **Tiêu chí hoàn thành:** test đạt; bài ngoài thí điểm trả về `null`.
- **Trạng thái:** ✅ Hoàn thành (Opus 5.6)

#### T3. Khử màu ở hình tĩnh và cube 3D `[OPUS]`
- **AC:** AC-3, AC-4, AC-5, AC-10 · **Công sức:** 3 · **Phụ thuộc:** T2
- **Lý do cần Opus:** đụng lõi vẽ cube dùng chung nhiều trang; có bẫy mất danh tính ô nêu ở mục 2.
- **Mô tả:** `isoDiagram(cube, keep?)`, `CubeView.setKeep`, `--cube-dim`. Unit test: sau từng nước của cả 14 cube, tập ô giữ màu khớp giữa hai cách tính (theo ô thật và qua `setState`).
- **Tiêu chí hoàn thành:** không truyền `keep` thì SVG giống hệt trước khi sửa.
- **Trạng thái:** ✅ Hoàn thành (Opus 5.6)

#### T4. Nút bật/tắt, chú thích, ghi nhớ `[SONNET]`
- **AC:** AC-1, AC-2, AC-6, AC-7, AC-9 · **Công sức:** 3 · **Phụ thuộc:** T3
- **Mô tả:** theo mục 3 và mockup. Nút dưới cube; đổi một nút thì mọi cube trong trang đổi theo.
- **Tiêu chí hoàn thành:** khớp mockup ở 2 theme, 1280 px và 360 px.
- **Trạng thái:** ✅ Hoàn thành (Sonnet 5.6)

#### T5. Dịch 5 chuỗi sang 18 ngôn ngữ `[SONNET]`
- **AC:** AC-8 · **Công sức:** 2 · **Phụ thuộc:** T4
- **Mô tả:** dùng từ khớp bài học của từng ngôn ngữ; cập nhật file meta.
- **Tiêu chí hoàn thành:** `check-translations --fail-on=stale` báo 0 thiếu, 0 lỗi thời.
- **Trạng thái:** ✅ Hoàn thành (Sonnet 5.6)

#### T6. Test trình duyệt `[SONNET]`
- **AC:** AC-1, AC-2, AC-4, AC-5, AC-6, AC-7, AC-9, AC-10 · **Công sức:** 2 · **Phụ thuộc:** T4, T5
- **Mô tả:** viết `tests/e2e/bw.spec.ts` theo test.md, chạy lại toàn bộ test cũ.
- **Trạng thái:** ✅ Hoàn thành (Sonnet 5.6)

#### T7. Đối chiếu code với spec `[OPUS]`
- **AC:** tất cả · **Công sức:** 2 · **Phụ thuộc:** T6
- **Lý do cần Opus:** rà soát để tìm lỗi tinh vi.
- **Mô tả:** đi từng AC trên bản build, chụp cube 3D thật giữa chừng công thức và so với hình tĩnh.
- **Trạng thái:** ✅ Hoàn thành (Opus 5.6), kết quả ở dưới

#### T8. Sửa lỗi cube 3D biến mất khi cuộn đi rồi quay lại `[OPUS]`
- **AC:** AC-4 · **Công sức:** 1 · **Phụ thuộc:** —
- **Lý do cần Opus:** lỗi chưa rõ nguyên nhân, tìm ra khi làm T7.
- **Mô tả:** lỗi có sẵn, ảnh hưởng mọi bài học. `dispose()` hủy hẳn WebGL của canvas nhưng lần sau vẫn dùng lại canvas đó. Sửa: `deactivate()` thay bằng canvas mới. Người dùng đã đồng ý sửa luôn.
- **Trạng thái:** ✅ Hoàn thành (Opus 5.6), test `tests/e2e/alg-player.spec.ts`

### Kết quả đối chiếu với spec

| AC | Kết quả | Căn cứ |
|---|---|---|
| AC-1 | ✅ | Bản build: nút có ở đúng 9 bài × 18 ngôn ngữ, 14 cube mỗi ngôn ngữ |
| AC-2 | ✅ | e2e; quay lại bằng nút Back cũng đúng |
| AC-3 | ✅ | unit: số ô xám khớp bảng |
| AC-4 | ✅ | Đọc màu 2.808 ô trên cube 3D thật của 14 cube, qua tắt, bật, tới, lùi, tới cuối, về đầu, phát hết, cuộn đi rồi quay lại: 0 ô sai (sau khi sửa T8) |
| AC-5 | ✅ | e2e khi không có WebGL |
| AC-6 | ✅ | e2e cả hai loại chú thích |
| AC-7 | ✅ | Mạng chậm: không khung hình nào hiện bản đủ màu |
| AC-8 | ✅ | 0 thiếu, 0 lỗi thời; bài học không đổi. Đã sửa chữ Bật / Tắt tiếng Tamil |
| AC-9 | ✅ | axe 0 lỗi; 360 px không tràn ở 18 ngôn ngữ; nút cao từ 44 px |
| AC-10 | ✅ | 990 hình tĩnh giống hệt bản đang chạy |

Chưa kiểm được bằng máy: điện thoại thật, người mới dùng thử (FE-8, FE-10).

## Phát hiện thêm (chưa sửa, cần xác nhận)

Chưa có.

## Rủi ro và rollback

| Rủi ro | Cách xử lý |
|---|---|
| Người học quen nhìn ô xám, gặp cube thật đủ màu thì lúng túng | Mặc định tắt, bật/tắt ngay cạnh cube để so hai kiểu |
| Hình tĩnh nặng gấp đôi vì vẽ sẵn hai bản | Mỗi hình vài KB và nén tốt; chỉ có ở 9 bài |
| Sửa lõi vẽ cube làm hỏng trang khác | Tham số tuỳ chọn, có test so kết quả cũ |

Rollback: xóa bảng `FOCUS` là mọi nút biến mất, cube về như cũ.

## Mở rộng sau thí điểm (chưa làm)

- Hộp "Tự tạo trường hợp này", 2×2 Ortega: thêm quy tắc vào bảng.
- "Tôi đang kẹt ở đâu?": phải tự tính ô quan trọng trên cube của người dùng.

## Git (người dùng tự làm)

- Commit message gợi ý: `docs(004): plan và mockup chế độ đen trắng`
