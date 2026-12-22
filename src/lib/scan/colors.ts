/**
 * Nhận màu cube 3x3 từ ảnh 6 mặt (003, T8). Hàm thuần, chạy hoàn toàn trên máy người dùng.
 *
 * Không so với bảng màu cố định vì ánh sáng làm lệch màu rất nhiều. Thay vào đó so 48 ô còn lại với 6 ô tâm
 * của chính cube đó, và ép mỗi màu có đúng 9 ô. Thứ tự mặt và số màu theo cách cầm của Solver:
 * U R F D L B = trắng, đỏ, xanh lá, vàng, cam, xanh dương.
 */
import { CubeModel } from '../../cube/model';
import { validateFacelets } from '../../solver/pieces';

export type RGB = readonly [number, number, number];
export interface Pixels {
  data: ArrayLike<number>;
  width: number;
  height: number;
}
export interface Square {
  x: number;
  y: number;
  size: number;
}

const middle = (v: number[]) => v.sort((a, b) => a - b)[v.length >> 1];

/**
 * Màu của mỗi ô (9 ô, trái → phải, trên → dưới) của mặt cube nằm trong `square`.
 * Lấy vùng giữa ô, bỏ các điểm sáng nhất (đốm loá) và tối nhất (viền, chữ in), rồi lấy trung vị.
 */
export function sampleFace(img: Pixels, square: Square): RGB[] {
  const cell = square.size / 3;
  const half = cell * 0.25;
  const step = Math.max(1, Math.floor(half / 7));
  const out: RGB[] = [];
  for (let row = 0; row < 3; row++)
    for (let col = 0; col < 3; col++) {
      const cx = square.x + (col + 0.5) * cell;
      const cy = square.y + (row + 0.5) * cell;
      const px: number[][] = [];
      for (let y = Math.round(cy - half); y <= cy + half; y += step)
        for (let x = Math.round(cx - half); x <= cx + half; x += step) {
          if (x < 0 || y < 0 || x >= img.width || y >= img.height) continue;
          const i = (y * img.width + x) * 4;
          px.push([img.data[i], img.data[i + 1], img.data[i + 2]]);
        }
      px.sort((a, b) => a[0] + a[1] + a[2] - b[0] - b[1] - b[2]);
      const keep = px.slice(Math.floor(px.length * 0.15), Math.ceil(px.length * 0.55));
      out.push(keep.length ? ([0, 1, 2].map((k) => middle(keep.map((q) => q[k]))) as unknown as RGB) : [0, 0, 0]);
    }
  return out;
}

/** Quá tối để nhận màu chắc chắn: ô sáng nhất trong mặt vẫn tối. */
export const tooDark = (samples: readonly RGB[]) => Math.max(...samples.flat()) < 95;

type Lab = [number, number, number];
const linear = (v: number) => {
  const c = v / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const labF = (t: number) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
/** `white`: màu trắng đo được (tuyến tính) để bù ánh sáng lệch màu; độ sáng giữ nguyên. */
export function toLab([r, g, b]: RGB, white: RGB = [1, 1, 1]): Lab {
  const [R, G, B] = [linear(r) / white[0], linear(g) / white[1], linear(b) / white[2]];
  const x = labF((0.4124 * R + 0.3576 * G + 0.1805 * B) / 0.9505);
  const y = labF(0.2126 * R + 0.7152 * G + 0.0722 * B);
  const z = labF((0.0193 * R + 0.1192 * G + 0.9505 * B) / 1.089);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}
/** Độ sáng thay đổi theo góc nghiêng của mặt nên tính nhẹ hơn sắc màu. */
const LIGHT_WEIGHT = 0.45;
/** Không bình phương: một ô bị loá trắng xoá không được kéo các ô khác sang màu sai. */
const dist = (a: Lab, b: Lab) => Math.hypot((a[0] - b[0]) * LIGHT_WEIGHT, a[1] - b[1], a[2] - b[2]);

/**
 * Gán mỗi ô một màu, mỗi màu đúng `cap` ô, tổng chi phí nhỏ nhất.
 * Thêm từng ô; khi màu đã đầy thì đẩy dây chuyền ô khác sang màu còn chỗ (đường tăng ngắn nhất trên 6 màu).
 */
export function assignBalanced(cost: readonly (readonly number[])[], cap: number): number[] {
  const k = cost[0].length;
  const got: number[] = [];
  const size = new Array<number>(k).fill(0);
  cost.forEach((row, item) => {
    const d = [...row];
    const via = new Array<{ from: number; item: number } | null>(k).fill(null);
    for (let pass = 0; pass < k; pass++)
      for (let from = 0; from < k; from++)
        for (let j = 0; j < item; j++) {
          if (got[j] !== from) continue;
          for (let to = 0; to < k; to++) {
            const nd = d[from] + cost[j][to] - cost[j][from];
            if (to !== from && nd < d[to] - 1e-9) {
              d[to] = nd;
              via[to] = { from, item: j };
            }
          }
        }
    let end = -1;
    for (let c = 0; c < k; c++) if (size[c] < cap && (end < 0 || d[c] < d[end])) end = c;
    size[end]++;
    let c = end;
    for (let v = via[c]; v; v = via[c]) {
      got[v.item] = c;
      c = v.from;
    }
    got[item] = c;
  });
  return got;
}

export interface ScanResult {
  /** 54 màu theo thứ tự U R F D L B. */
  cells: number[];
  /** Các ô chưa chắc, nên nhắc người dùng kiểm tra lại. */
  unsure: number[];
}

/** Dưới mức này thì hai màu gần ngang nhau. 0 = ngang nhau, 1 = chắc chắn. */
const SURE = 0.35;

/** Ánh sáng đang ngả màu gì, đo trên các ô trắng: trung vị từng kênh, chuẩn hoá để kênh xanh lá = 1. */
function whiteOf(samples: readonly RGB[]): RGB {
  const ch = [0, 1, 2].map((k) => Math.max(0.01, middle(samples.map((s) => linear(s[k])))));
  return [ch[0] / ch[1], 1, ch[2] / ch[1]];
}

/** `faces[f]`: 9 màu đo được của mặt f (U R F D L B). Màu của mỗi mặt là màu ô tâm của nó. */
export function classify(faces: readonly (readonly RGB[])[]): ScanResult {
  const samples = faces.flat();
  const others = samples.map((_, i) => i).filter((i) => i % 9 !== 4);
  const cells = samples.map((_, i) => (i % 9 === 4 ? (i - 4) / 9 : -1));
  let lab: Lab[] = [];
  let refs: Lab[] = [];
  for (let round = 0; round < 6; round++) {
    // Vòng đầu chỉ biết ô tâm; các vòng sau dùng cả nhóm ô đã nhận là cùng màu
    const white = whiteOf(samples.filter((_, i) => cells[i] === 0));
    lab = samples.map((s) => toLab(s, white));
    refs = faces.map((_, f) => {
      const own = lab.filter((_, i) => cells[i] === f);
      return [0, 1, 2].map((k) => middle(own.map((o) => o[k]))) as Lab;
    });
    const got = assignBalanced(
      others.map((i) => refs.map((r) => dist(lab[i], r))),
      8,
    );
    const same = got.every((c, j) => cells[others[j]] === c);
    others.forEach((i, j) => (cells[i] = got[j]));
    if (same) break;
  }
  const unsure = others.filter((i) => {
    const d = refs.map((r) => dist(lab[i], r));
    const mine = d[cells[i]];
    const other = Math.min(...d.filter((_, c) => c !== cells[i]));
    return (other - mine) / (other + mine + 1e-9) < SURE;
  });
  return { cells, unsure };
}

/** Ô thứ i của mặt sau khi xoay mặt đó `q` lần 90° theo chiều kim đồng hồ lấy từ ô nào. */
const spin = (i: number, q: number) => {
  let r = Math.floor(i / 3);
  let c = i % 3;
  for (let k = 0; k < q; k++) [r, c] = [2 - c, r];
  return r * 3 + c;
};

/** Cạnh và góc: danh sách ô của từng mảnh, sắp theo mặt. */
const PIECES = (() => {
  const map = new Map<string, number[]>();
  new CubeModel(3).stickers.forEach((s, i) => {
    const k = String(s.pos);
    map.set(k, [...(map.get(k) ?? []), i]);
  });
  return [...map.values()].filter((p) => p.length > 1);
})();
const faceOf = (i: number) => Math.floor(i / 9);
const REAL = new Set(PIECES.map((p) => p.map(faceOf).sort().join('')));

export interface SpinFix {
  cells: number[];
  /** Các mặt đã xoay lại (chỉ số U R F D L B). */
  faces: number[];
}

/**
 * Chụp mặt bị xoay hướng: tìm cách xoay các mặt để cube hợp lệ (AC-11).
 * Trả về null nếu cube đã hợp lệ, không có cách nào, hoặc có nhiều hơn một cách.
 */
export function fixSpins(cells: readonly number[]): SpinFix | null {
  if (validateFacelets(cells).ok) return null;
  const found = new Map<string, SpinFix>();
  const cur = [...cells];
  const go = (f: number) => {
    if (found.size > 1) return;
    if (f === 6) {
      if (validateFacelets(cur).ok) {
        const faces = [0, 1, 2, 3, 4, 5].filter(
          (k) => cur.slice(k * 9, k * 9 + 9).join() !== cells.slice(k * 9, k * 9 + 9).join(),
        );
        found.set(cur.join(), { cells: [...cur], faces });
      }
      return;
    }
    const tried = new Set<string>();
    for (let q = 0; q < 4; q++) {
      for (let i = 0; i < 9; i++) cur[f * 9 + i] = cells[f * 9 + spin(i, q)];
      const look = cur.slice(f * 9, f * 9 + 9).join();
      if (tried.has(look)) continue;
      tried.add(look);
      // Mảnh nằm trọn trong các mặt đã xét phải có thật và không trùng nhau
      const seen = new Set<string>();
      const ok = PIECES.every((p) => {
        if (p.some((i) => faceOf(i) > f)) return true;
        const k = p
          .map((i) => cur[i])
          .sort()
          .join('');
        if (!REAL.has(k) || seen.has(k)) return false;
        seen.add(k);
        return true;
      });
      if (ok) go(f + 1);
    }
    for (let i = 0; i < 9; i++) cur[f * 9 + i] = cells[f * 9 + i];
  };
  go(0);
  return found.size === 1 ? [...found.values()][0] : null;
}
