# Plan: 003 — Tìm bước đang kẹt và quét camera 3×3 (GĐ2)

- Model lập Plan: Opus 5.6 · Trạng thái: Đang triển khai
- Đồng bộ với spec: CR-1

## Thiết kế

### Bối cảnh

- Site tĩnh Astro, không có backend. Solver đã có: lưới tô 54 ô, `validateFacelets` (kiểm tra hợp lệ), giải nhanh bằng cubing.js.
- Dùng lại từ 002: `describeMove` (mô tả nước bằng lời), `isoDiagram` (hình cube).
- Làm hoàn toàn ở FE. Không có API, không cần Bruno.

### 1. Tìm bước và chỉ dẫn

Mỗi lần gọi, `nextTurn` xem cube đang ở bước nào rồi trả về **một lượt**: cách cầm, các nước, kết quả.

| Bước | Cách tìm lượt kế |
|---|---|
| 1. Chữ thập trắng | Tìm chuỗi ngắn nhất làm tăng số cạnh trắng đúng chỗ, giữ nguyên các cạnh đã đúng |
| 2. Góc trắng | Thử 4 cách cầm × 4 vị trí mặt trên × lặp `R U R' U'` 1–5 lần, chọn ngắn nhất. Không có góc trắng ở tầng trên thì đẩy một góc kẹt ra |
| 3. Tầng giữa | Thử 4 cách cầm × 4 vị trí mặt trên × 2 công thức trái / phải. Không có cạnh phù hợp thì đẩy một cạnh kẹt ra |
| 4–7. Tầng cuối | Mỗi bước một công thức của khoá. Tìm số lần làm ít nhất trên 4 cách cầm; mỗi lần làm là một lượt |
| Cuối | Xoay mặt trên cho khớp |

**Đã thử nghiệm (bản nháp, 300 cube xáo ngẫu nhiên):** giải xong 300/300; trung bình 141 nước, nhiều nhất 192; khoảng 22 ms cho cả cube, lượt chậm nhất 58 ms nên không cần Web Worker.

### 2. Nhận màu

1. Người dùng đưa mặt cube vào khung ngắm; lấy màu trung vị ở giữa mỗi ô (bỏ viền và điểm loá).
2. Đủ 6 mặt thì so 54 ô với **6 ô tâm của chính cube đó**, trong hệ màu Lab, giảm trọng số độ sáng.
3. Gán sao cho mỗi màu đúng 9 ô, rồi tinh chỉnh vài vòng.
4. Ô có hai màu gần ngang nhau thì đánh dấu "?".
5. Cube chưa hợp lệ thì thử xoay hướng các mặt (4⁶ = 4.096 cách); đúng một cách hợp lệ thì tự sửa.

**Vì sao không so với màu cố định** — mô phỏng 400 cube mỗi điều kiện, tỷ lệ cube nhận đúng cả 54 ô:

| Điều kiện | Màu cố định | Ô tâm gần nhất | Ô tâm + mỗi màu 9 ô (chọn) |
|---|---|---|---|
| Sáng tốt | 100% | 100% | 100% |
| Đèn vàng | 32% | 47% | 98% |
| Rất tối | 19% | 33% | 76% |
| Loá nhiều | 1% | 2% | 79% |

**Kết quả bản đã viết (T8)**, trên ảnh tự vẽ có viền, lệch khung, nhiễu và loá: ban ngày 60/60, đèn vàng 58/60, đèn trắng xanh 60/60, tối vừa 60/60, loá nhẹ 60/60 cube đúng cả 54 ô.

Đây là số mô phỏng, chưa phải ảnh thật. Vì vậy có nhắc khi thiếu sáng và luôn có màn xem lại.

### 3. Riêng tư

- `getUserMedia` chỉ gọi sau khi bấm nút quét. Ảnh vẽ vào canvas trong bộ nhớ, chỉ giữ lại số màu.
- Test tự động xác nhận không có request nào phát sinh lúc quét.

### File dự kiến

- **Thêm:** `src/solver/beginner.ts`, `src/lib/cube-input.ts`, `src/components/CubeInput.astro`, `src/pages/[lang]/tools/where-am-i/index.astro`, `src/lib/scan/*`, `src/components/ScanDialog.astro`, các file test.
- **Sửa:** trang Solver, trang chủ, `guides/[...path].astro`, câu `lost` của Hỏi đáp, trang Quyền riêng tư, `src/i18n/ui/*`.

### Nguyên tắc

- Sửa ít nhất, không thêm thư viện, không đổi giao diện ngoài mockup.

## Tổng quan phân công Model

| Model | Số việc | Công sức (điểm) | Tỷ lệ công sức |
|---|---|---|---|
| SONNET | 9 | 23 | 52% |
| OPUS | 6 | 21 | 48% |

## Danh sách công việc

> Sonnet KHÔNG được triển khai các việc gắn nhãn [OPUS].

### Phần Mockup

#### T1. Mockup M16–M20 `[OPUS]`
- **AC:** AC-1, 3, 6, 8, 9, 10 · **Công sức:** 3 · **Phụ thuộc:** —
- **Lý do cần Opus:** thiết kế luồng nhiều bước, nhiều trạng thái.
- **Trạng thái:** ✅ Hoàn thành, đã duyệt 2026-12-22 23:08

### Đợt 1 — "Tôi đang kẹt ở đâu?"

#### T2. Bộ giải theo cách cơ bản `[OPUS]`
- **AC:** AC-2, 3, 4, 5 · **Công sức:** 5 · **Phụ thuộc:** —
- **Lý do cần Opus:** thuật toán nhiều điều kiện; sai thì người học làm hỏng cube thật.
- **Mô tả:** `src/solver/beginner.ts`: `detectStage(cube)`, `nextTurn(cube)` trả về `{stage, done, total, hold, moves, caseId}`. Viết lại từ bản thử theo mục Thiết kế 1; gộp nước liền nhau trên cùng mặt (`U U'` → bỏ, `U U` → `U2`).
- **Tiêu chí hoàn thành:** unit test 1.000 cube ngẫu nhiên giải xong; mỗi lượt không phá phần đã xong (trừ lượt đẩy mảnh kẹt ra); cách cầm khớp với lời trong bài học.
- **Trạng thái:** ✅ Hoàn thành (Opus 5.6): 11 test; 1.000/1.000 cube ngẫu nhiên giải xong, trung bình khoảng 136 nước trong 18 lượt; lượt chậm nhất đo được 23 ms

#### T3. Tách phần nhập màu dùng chung `[OPUS]`
- **AC:** AC-1, 7 · **Công sức:** 3 · **Phụ thuộc:** T1
- **Lý do cần Opus:** đụng trang Solver đang chạy ổn; đổi hai cách cầm dễ sai.
- **Mô tả:** `src/components/CubeInput.astro` và `src/lib/cube-input.ts`, tham số cách cầm (`white-up` / `yellow-up`). Dữ liệu chung luôn ở dạng trắng trên; lưu `sessionStorage['rubik-a4:cube']`. Solver chuyển sang dùng phần này, giao diện không đổi.
- **Tiêu chí hoàn thành:** test e2e Solver cũ vẫn đạt mà không phải sửa.
- **Trạng thái:** ✅ Hoàn thành (Opus 5.6): Solver giống hệt bản cũ từng điểm ảnh (1280 tối / sáng, 360 px), test e2e cũ đạt mà không sửa

#### T4. Trang nhập màu và kết quả (M16, M17) `[SONNET]`
- **AC:** AC-1, 2, 3, 5, 15 · **Công sức:** 5 · **Phụ thuộc:** T1, T2, T3
- **Mô tả:** `src/pages/[lang]/tools/where-am-i/index.astro`; dùng lại `describeMove`, `isoDiagram`, và `CubeView` (chỉ tải khi bấm Xem 3D).
- **Cách dùng phần đã có:**
  - Nhập màu: `<CubeInput locale={locale} hold="yellow-up" counts={false} />`; trong script gọi `mountCubeInput({ initial: blankCells(), validText, onChange(cells, result) })`. `result.ok` để mở khóa nút xem kết quả. Màu tự lưu trong tab.
  - Tìm bước: `let s = toYellowTop(input.get())`, rồi `detectStage(s)` (bước, số phần đã xong), `nextTurn(s)` (lượt kế, `null` là đã giải), `heldStates(s, turn)` (54 ô trước / sau để vẽ), `applyTurn(s, turn)` (đi tiếp). Giữ mảng các `s` để quay lại lượt trước.
  - Vẽ hình: `isoDiagram(new CubeModel(3, before))`, không phải đổi bảng màu. Mô tả nước: `describeMove(move, tr)`.
  - Lời dẫn theo `turn.caseId` (17 loại) và màu mặt trước theo `turn.front` (0–5: vàng, cam, xanh lá, trắng, đỏ, xanh dương).
  - Nút "Cube ví dụ": xáo ngẫu nhiên rồi `applyTurn` vài lượt để ra cube ở giữa chừng.
  - Quay lại từ `solved` thì hiện màn hoàn thành. Vùng kết quả cần `aria-live` và đưa focus về tiêu đề sau mỗi lượt.
- **Tiêu chí hoàn thành:** khớp mockup; đi hết các lượt tới màn giải xong.
- **Trạng thái:** ✅ Hoàn thành (Sonnet 5.6). Thẻ "Cách nhập" chưa có phần camera, sẽ thêm ở T11

#### T5. Lối vào (M20) và link qua lại với Solver `[SONNET]`
- **AC:** AC-6, 7 · **Công sức:** 2 · **Phụ thuộc:** T4
- **Mô tả:** Trang chủ, `guides/[...path].astro` (chỉ khoá `3x3-beginner`), câu `lost` của Hỏi đáp, trang Solver.
- **Tiêu chí hoàn thành:** 4 lối vào ở cả 18 ngôn ngữ.
- **Trạng thái:** ✅ Hoàn thành (Sonnet 5.6): trang chủ, 7 bài 3x3-beginner, Hỏi đáp `lost`, Solver

#### T6. Chuỗi vi, en và dịch 16 ngôn ngữ (đợt 1) `[SONNET]`
- **AC:** AC-14 · **Công sức:** 3 · **Phụ thuộc:** T4, T5
- **Mô tả:** Khóa `where.*`; theo quy trình dịch của 002, đúng thuật ngữ bài học.
- **Tiêu chí hoàn thành:** `check-translations`: 0 thiếu, 0 lỗi thời.
- **Trạng thái:** ✅ Hoàn thành (Sonnet 5.6): 73 khóa `where.*` ở 18 ngôn ngữ; check-translations 0 thiếu, 0 lỗi thời

#### T7. Test e2e, axe, 360 px, tìm kiếm (đợt 1) `[SONNET]`
- **AC:** AC-1, 2, 3, 5, 6, 7, 14, 15 · **Công sức:** 2 · **Phụ thuộc:** T4–T6
- **Mô tả:** `tests/e2e/where-am-i.spec.ts`.
- **Tiêu chí hoàn thành:** toàn bộ test đạt.
- **Trạng thái:** ✅ Hoàn thành (Sonnet 5.6): 6 test e2e mới; unit 1756, e2e 75/75; axe 0 lỗi (2 theme, 1280 và 360 px)

### Đợt 2 — Quét camera

#### T8. Nhận màu từ ảnh `[OPUS]`
- **AC:** AC-10, 11, 12 · **Công sức:** 5 · **Phụ thuộc:** —
- **Lý do cần Opus:** xử lý ảnh, ánh sáng thay đổi; cần đo đạc và chỉnh.
- **Mô tả:** `src/lib/scan/colors.ts`, theo mục Thiết kế 2: lấy mẫu, đổi sang Lab, gán 9 ô mỗi màu, độ chắc chắn, tự sửa hướng mặt. Hàm thuần, không phụ thuộc trình duyệt.
- **Tiêu chí hoàn thành:** bộ ảnh thử tự tạo đạt AC-12.
- **Trạng thái:** ✅ Hoàn thành (Opus 5.6): 298/300 cube đúng cả 54 ô trên bộ ảnh tự tạo (5 điều kiện sáng, 2 bộ màu nhựa). Tự sửa mặt chụp bị xoay: 150/150. So với thiết kế ban đầu có thêm cân bằng trắng theo nhóm ô trắng và cách tính ít bị ô loá chi phối

#### T9. Điều khiển camera và ảnh có sẵn `[OPUS]`
- **AC:** AC-8, 9, 13 · **Công sức:** 3 · **Phụ thuộc:** —
- **Lý do cần Opus:** quyền camera, khác biệt iOS / Android; liên quan riêng tư.
- **Mô tả:** `src/lib/scan/camera.ts`: mở (ưu tiên camera sau), đổi camera, tắt hẳn khi đóng / ẩn tab / rời trang; đọc ảnh có sẵn đúng chiều xoay; mã lỗi rõ ràng.
- **Tiêu chí hoàn thành:** test với camera giả của Chromium; đèn camera tắt sau khi đóng.
- **Trạng thái:** ✅ Hoàn thành (Opus 5.6): 8 test; thử với camera giả của Chromium đọc đúng 9/9 ô, camera tắt sau khi đóng, báo đúng khi bị từ chối quyền

#### T10. Hộp thoại quét và màn xem lại (M18) `[SONNET]`
- **AC:** AC-8, 9, 10, 11, 15 · **Công sức:** 5 · **Phụ thuộc:** T3, T8, T9
- **Mô tả:** `src/components/ScanDialog.astro`, `src/lib/scan/dialog.ts`, tải khi bấm nút.
- **Cách dùng phần đã có:**
  - `openCamera(video, onStop, signal)` trả về `{ facing, canSwitch, switch(), stop() }`; lỗi là `CameraFailure` với `code`: `unsupported`, `denied`, `none`, `busy`, `failed`. Truyền `AbortController.signal` và gọi `abort()` khi đóng hộp thoại lúc đang chờ cấp quyền.
  - Video để `object-fit: cover`, không lật gương. Chụp: `grab(video, guideSquare(video.videoWidth, video.videoHeight, hộp.clientWidth, hộp.clientHeight, 0.6))` rồi `sampleFace(g.pixels, g.square)`; 0.6 là cỡ khung ngắm so với cạnh ngắn, phải khớp CSS.
  - `tooDark(samples)` thì hiện câu nhắc thiếu sáng.
  - Ảnh có sẵn: `openImage(file)`, hiện ảnh trong cùng khung ngắm để người dùng thấy ô đã khớp chưa, rồi mới lấy màu như trên.
  - Thứ tự nhắc: Trước, Phải, Sau, Trái (giữ vàng ở trên), Trên (xanh dương ở phía trên khung), Dưới (xanh lá ở phía trên khung). Các hướng này là cách cầm **vàng trên**.
  - `classify(faces)` nhận 6 mặt theo thứ tự trắng, đỏ, xanh lá, vàng, cam, xanh dương ở cách cầm **trắng trên**. Mặt chụp khi cầm vàng trên bị ngược 180° so với cách đó, nên đảo thứ tự 9 ô (`[...samples].reverse()`) của **cả 6 mặt** trước khi gọi. Viết một test cho đoạn đổi này.
  - Sau đó nếu cube chưa hợp lệ thì gọi `fixSpins(cells)`; khác `null` thì dùng `cells` mới và báo các mặt đã tự xoay (`faces`).
  - Bấm "Dùng các màu này" thì gọi `input.set(cells)`.
- **Tiêu chí hoàn thành:** khớp mockup, đủ 3 trạng thái.
- **Trạng thái:** ⏸ Chờ Sonnet

#### T11. Gắn vào hai trang (M19) `[SONNET]`
- **AC:** AC-7, 8 · **Công sức:** 1 · **Phụ thuộc:** T10
- **Mô tả:** Nút quét ở trang mới và Solver.
- **Tiêu chí hoàn thành:** quét ở trang này, dùng được ở trang kia.
- **Trạng thái:** ⏸ Chờ Sonnet

#### T12. Cập nhật Quyền riêng tư `[SONNET]`
- **AC:** AC-13 · **Công sức:** 1 · **Phụ thuộc:** T9
- **Mô tả:** Đoạn về camera ở 18 ngôn ngữ, sửa ngày cập nhật.
- **Tiêu chí hoàn thành:** nội dung khớp đúng với code.
- **Trạng thái:** ⏸ Chờ Sonnet

#### T13. Dịch chuỗi camera `[SONNET]`
- **AC:** AC-14 · **Công sức:** 2 · **Phụ thuộc:** T10
- **Mô tả:** Khóa `scan.*`.
- **Tiêu chí hoàn thành:** 0 thiếu, 0 lỗi thời.
- **Trạng thái:** ⏸ Chờ Sonnet

#### T14. Test e2e camera, axe, 360 px `[SONNET]`
- **AC:** AC-8, 9, 10, 13, 15 · **Công sức:** 2 · **Phụ thuộc:** T10–T13
- **Mô tả:** Camera giả của Chromium phát video tự tạo; kiểm tra không có request nào mang ảnh ra ngoài.
- **Tiêu chí hoàn thành:** toàn bộ test đạt.
- **Trạng thái:** ⏸ Chờ Sonnet

#### T15. Đối chiếu code với spec `[OPUS]`
- **AC:** tất cả · **Công sức:** 2 · **Phụ thuộc:** T7, T14
- **Lý do cần Opus:** rà soát nhiều phần.
- **Mô tả:** Đối chiếu lần 1 sau đợt 1, lần 2 sau đợt 2.
- **Tiêu chí hoàn thành:** mọi AC có căn cứ.
- **Trạng thái:** 🔄 Lần 1 (đợt 1) ✅ xong (Opus 5.6), kết quả ở dưới; lần 2 ❌ bị chặn, chờ T14

### Kết quả đối chiếu lần 1 (đợt 1)

| AC | Kết quả | Căn cứ |
|---|---|---|
| AC-1 | ✅ | e2e: chưa tô đủ, tô sai, xóa hết, nút bị khóa |
| AC-2 | ✅ | unit `detectStage`; 25 cube đi hết trên trang; link bài học theo từng bước |
| AC-3 | ✅ | 255 lượt trên trang: áp các nước đang hiện lên cube độc lập đều ra đúng hình (đã đưa vào e2e) |
| AC-4 | ✅ | unit: chỉ dùng công thức của khoá |
| AC-5 | ✅ | unit 1.000 cube; e2e quay lại lượt trước |
| AC-6 | ✅ | Có link ở trang chủ, Hỏi đáp, Solver và 7 bài, đủ 18 ngôn ngữ |
| AC-7 | ✅ | e2e; tải lại trang màu vẫn còn |
| AC-14 | ✅ | 0 thiếu, 0 lỗi thời; có trong tìm kiếm, sitemap, hreflang. Đã sửa 10 bản dịch |
| AC-15 | ✅ | axe 0 lỗi, không tràn ở 360 px. Đã sửa một chỗ mất focus. Phần camera xét ở lần 2 |

Chưa kiểm được bằng máy: làm theo trên cube thật, thao tác trên điện thoại thật (FE-1…FE-9).

## Phát hiện thêm (chưa sửa, cần xác nhận)

1. **Ô tô màu nhỏ trên điện thoại:** rộng khoảng 20 px ở màn 360 px, 23 px ở màn 390 px (nên từ 24 px trở lên). Solver cũng vậy từ trước. Muốn to hơn phải đổi bố cục lưới, tức là sửa mockup.
2. **Tên màu tiếng Việt không thống nhất:** lời hướng dẫn ghi "xanh lá", còn tên màu dùng chung với Solver là "Lục", "Lam". Đề xuất đổi thành "Xanh lá", "Xanh dương" (ảnh hưởng cả Solver).

## Rủi ro và rollback

| Rủi ro | Cách giảm |
|---|---|
| Nhận màu ngoài đời kém hơn mô phỏng (đỏ và cam dễ lẫn nhất) | Màn xem lại, đánh dấu "?", nhắc thiếu sáng; test bằng cube thật ở nhiều chỗ sáng (test.md) |
| Tách phần nhập màu làm hỏng Solver | Giữ nguyên test e2e của Solver, chạy trước và sau |
| Trình duyệt trong app (Facebook, Zalo) chặn camera | Báo rõ, cho chọn ảnh hoặc tô tay |
| Người học xoay nhầm một nước | Hình "xoay xong sẽ thấy", nút quay lại lượt trước, link nhập lại màu |

**Rollback:** đợt 1 và đợt 2 độc lập. Gỡ nút quét là tắt đợt 2; gỡ lối vào là ẩn trang mới.

## Git (người dùng tự làm)

AI không commit, không push. Nên commit riêng từng đợt: `feat(003): trang Tôi đang kẹt ở đâu`, `feat(003): quét cube bằng camera`.
