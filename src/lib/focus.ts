/**
 * Chế độ đen trắng (thí điểm, spec 004): ô nào giữ màu ở từng bài của khóa 2×2 và 3×3 cho người mới.
 * - Bảng nằm ở đây, không ghi vào bài học, để 18 bản dịch không bị lỗi thời.
 * - Quy tắc xét vị trí của ô LÚC CUBE ĐÃ GIẢI, nên cả mảnh đang xoay cũng giữ màu dù đang nằm sai chỗ.
 * - Mặt U của mô hình hiển thị vàng, mặt D hiển thị trắng (xem `cube-diagram.ts`).
 */
import { CubeModel, invertMoves, parseMoves, type Sticker } from '../cube';

const YELLOW = 0;

const layer = (n: number) => n - 1;
/** Số mặt ngoài mà mảnh chạm tới: 1 = tâm, 2 = cạnh, 3 = góc (cube 3×3). */
const outer = (s: Sticker, n: number) => s.pos.filter((c) => Math.abs(c) === layer(n)).length;
const isCenter = (s: Sticker, n: number) => n === 3 && outer(s, n) === 1;
const isEdge = (s: Sticker, n: number) => n === 3 && outer(s, n) === 2;
const onTop = (s: Sticker, n: number) => s.pos[1] === layer(n);
const onBottom = (s: Sticker, n: number) => s.pos[1] === -layer(n);

const RULES = {
  /** Bốn cạnh trắng, các tâm. */
  cross: (s, n) => isCenter(s, n) || (onBottom(s, n) && isEdge(s, n)),
  /** Tầng trắng, các tâm. */
  firstLayer: (s, n) => isCenter(s, n) || onBottom(s, n),
  /** Hai tầng dưới, các tâm. */
  twoLayers: (s, n) => isCenter(s, n) || !onTop(s, n),
  /** Hai tầng dưới, tâm vàng, ô vàng của bốn cạnh trên. */
  yellowCross: (s, n) => isCenter(s, n) || !onTop(s, n) || (isEdge(s, n) && s.color === YELLOW),
  /** Các tầng dưới, mọi ô vàng. */
  yellowFace: (s, n) => !onTop(s, n) || s.color === YELLOW,
  /** Tất cả, trừ ô mặt bên của bốn cạnh trên. */
  topCorners: (s, n) => !(onTop(s, n) && isEdge(s, n) && s.color !== YELLOW),
  /** Ô nào cũng quan trọng. */
  all: () => true,
} satisfies Record<string, (home: Sticker, n: number) => boolean>;

export type FocusRule = keyof typeof RULES;

/** Bài → quy tắc; bài có nhiều loại case thì tra thêm theo công thức. */
const FOCUS: Record<string, FocusRule | Record<string, FocusRule>> = {
  '2x2-beginner/01-first-layer': 'firstLayer',
  '2x2-beginner/02-orient-top': 'yellowFace',
  '2x2-beginner/03-last-corners': 'all',
  '3x3-beginner/02-cross': 'cross',
  '3x3-beginner/03-corners': 'firstLayer',
  '3x3-beginner/04-second-layer': 'twoLayers',
  '3x3-beginner/05-yellow-cross': 'yellowCross',
  '3x3-beginner/06-yellow-face': 'yellowFace',
  '3x3-beginner/07-finish': {
    "R' F R' B2 R F' R' B2 R2": 'topCorners',
    "R U' R U R U R U' R' U' R2": 'all',
  },
};

/** Quy tắc cho một cube trong bài, hoặc `null` nếu bài không thuộc thí điểm. */
export function focusFor(pathname: string, alg: string): FocusRule | null {
  const lesson = /\/guides\/([^/]+\/[^/]+)\/?$/.exec(pathname)?.[1];
  const entry = lesson ? FOCUS[lesson] : undefined;
  if (!entry) return null;
  return typeof entry === 'string' ? entry : (entry[alg] ?? null);
}

/**
 * Ô giữ màu (1) hay tô xám (0) ở trạng thái đầu của một AlgPlayer, theo thứ tự `facelets()`.
 * Dùng cho cả `isoDiagram(start, keep)` và `CubeView.setKeep(keep)` sau `setState(start)`.
 */
export function startKeep(rule: FocusRule, alg: string, setup: string | undefined, n: number): Uint8Array {
  const cube = new CubeModel(n);
  const test: (home: Sticker, n: number) => boolean = RULES[rule];
  // Đánh dấu khi cube còn đang giải xong, rồi xoay: dấu đi theo từng ô.
  for (const s of cube.stickers) s.color = test(s, n) ? 1 : 0;
  cube.apply(setup ? parseMoves(setup, n) : invertMoves(parseMoves(alg, n)));
  return cube.facelets();
}
