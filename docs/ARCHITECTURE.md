# Kiến trúc Rubik A4

Bản đồ code để tìm đúng chỗ cần sửa. Lý do của từng lựa chọn nằm ở mục "Kiến trúc chi tiết" trong [plan 001](specs/001-rubik-a4-website/plan.md).

## Tổng quan

- **Astro 7**, xuất trang tĩnh, TypeScript. Mỗi trang sinh 18 bản từ `src/pages/[lang]/`.
- **Three.js** cho cube NxN; **cubing.js** cho scramble, solver nhanh và Pyraminx, Megaminx, Skewb, Square-1.
- Không có backend. Phần duy nhất ngoài GitHub Pages là Worker đếm người online, **chưa deploy**.
- Dữ liệu người dùng chỉ ở trình duyệt.

`npm run build` = `astro build` (kèm ảnh OG và service worker) → `pagefind` tạo chỉ mục tìm kiếm.

## Thư mục

| Đường dẫn                      | Nội dung                                                                     |
| ------------------------------ | ---------------------------------------------------------------------------- |
| `src/pages/[lang]/`            | Các trang. `[kind]` là Bài viết và Blog                                      |
| `src/pages/dev/`               | Trang thử component và cube, không cho máy tìm kiếm lập chỉ mục              |
| `src/layouts/BaseLayout.astro` | Khung chung: SEO, hreflang, theme, PWA, Google Analytics                     |
| `src/components/`              | `ui/` (nút, ô bento...), `layout/` (header, footer), và các khối lớn         |
| `src/cube/`                    | Lõi cube: mô hình, ký hiệu, kéo thả, vẽ 3D, kiểm chứng thuật toán            |
| `src/solver/`                  | `pieces.ts` (hợp lệ, giải nhanh), `beginner.ts` (từng lượt theo cách cơ bản) |
| `src/lib/`                     | Logic của từng trang và component                                            |
| `src/timer/`, `src/shop/`      | Đồng hồ và thống kê WCA; cửa hàng theo khu vực                               |
| `src/i18n/`                    | 18 ngôn ngữ, chuỗi giao diện, thuật ngữ, fallback                            |
| `src/content/<loại>/<lang>/`   | Nội dung có chữ, bản `en` là gốc                                             |
| `src/data/`                    | Dữ liệu không dịch và cấu hình                                               |
| `src/styles/tokens.css`        | Màu, chữ, khoảng cách                                                        |
| `scripts/`                     | Dịch, kiểm bản dịch, ảnh OG, service worker, máy chủ thử, sinh F2L / CLL     |
| `workers/online-counter/`      | Cloudflare Worker, có `package.json` riêng                                   |
| `docs/tools/`                  | Công cụ ghi bản dịch khi không có API key                                    |

Schema của mọi loại nội dung ở `src/content.config.ts`. Thêm loại nội dung cần dịch thì thêm cả vào `TRANSLATABLE_COLLECTIONS` trong `src/i18n/translatable.ts`.

## Dùng lại trước khi viết mới

| Cần                                        | Dùng                                                               |
| ------------------------------------------ | ------------------------------------------------------------------ |
| Trạng thái cube, đọc công thức             | `CubeModel`, `parseMoves`, `invertMoves` (`src/cube`)              |
| Cube 3D                                    | `CubeView` (`src/cube/view.ts`)                                    |
| Hình cube tĩnh                             | `isoDiagram`, `topDiagram` (`src/lib/cube-diagram.ts`)             |
| Minh họa công thức trong bài               | `<AlgPlayer>`                                                      |
| Tả nước xoay bằng lời                      | `describeMove` (`src/lib/self-setup.ts`)                           |
| Nhập màu 54 ô                              | `<CubeInput>` và `mountCubeInput` (`src/lib/cube-input.ts`)        |
| Kiểm tra cube hợp lệ, giải nhanh           | `validateFacelets`, `solvePieces` (`src/solver/pieces.ts`)         |
| Bước hiện tại, lượt kế tiếp                | `detectStage`, `nextTurn`, `applyTurn` (`src/solver/beginner.ts`)  |
| Ô nào giữ màu ở chế độ đen trắng           | `focusFor`, `startKeep` (`src/lib/focus.ts`)                       |
| Camera, đọc màu từ ảnh (chưa có giao diện) | `src/lib/scan/camera.ts`, `src/lib/scan/colors.ts`                 |
| Đường dẫn, chuỗi, bản dịch                 | `localizePath`, `t`, `alternates` (`src/i18n`), `resolveLocalized` |

Thứ tự ô: mặt U R F D L B, mỗi mặt 9 ô. Màu 0–5 ở cách cầm trắng trên: trắng, đỏ, xanh lá, vàng, cam, xanh dương.

## Lưu trên trình duyệt

| Khóa                   | Nơi              | Dùng cho                           |
| ---------------------- | ---------------- | ---------------------------------- |
| `rubik-a4:theme`       | `localStorage`   | Theme                              |
| `rubik-a4:locale`      | `localStorage`   | Ngôn ngữ đã chọn                   |
| `rubik-a4:timer`       | `localStorage`   | Phiên và kết quả Timer             |
| `rubik-a4:learned`     | `localStorage`   | Bài và thuật toán đã học           |
| `rubik-a4:7days`       | `localStorage`   | Lộ trình 7 ngày                    |
| `rubik-a4:shop-region` | `localStorage`   | Khu vực mua sắm                    |
| `rubik-a4:bw`          | `localStorage`   | Chế độ đen trắng                   |
| `rubik-a4:cube`        | `sessionStorage` | Màu cube dùng chung giữa hai trang |

Đổi tên khóa là người dùng mất dữ liệu cũ.

## Cấu hình và dịch vụ ngoài

| File                           | Dùng cho                  | Trạng thái 26/12/2026   |
| ------------------------------ | ------------------------- | ----------------------- |
| `src/data/analytics.json`      | Google Analytics 4        | Đang bật                |
| `src/data/online.json`         | Địa chỉ Worker đếm online | Trống, bộ đếm ẩn        |
| `src/data/community.json`      | giscus                    | Thiếu 2 id              |
| `src/data/shop/affiliate.json` | Mã affiliate              | Trống, dùng link thường |
| `src/data/records.json`        | Kỷ lục WCA, cập nhật tay  | Cần đối chiếu WCA       |
| `.env` (không commit)          | `ANTHROPIC_API_KEY`       | Không bắt buộc          |

Biến lúc build: `SITE_URL`, `BASE_PATH`, `OG=0`, `PUBLIC_ONLINE_ENDPOINT`. Lúc test: `CHROMIUM_PATH`.

## CI và deploy

- `ci.yml`: chạy với pull request và nhánh khác `main`.
- `deploy.yml`: push lên `main` → chạy lại toàn bộ CI → build → GitHub Pages.
- Quay lại bản cũ: `git revert` commit lỗi rồi push.
