/**
 * Chỉ dẫn theo cách giải cơ bản (003, T2): cube đang ở bước nào của khoá 3x3-beginner và lượt xoay kế tiếp.
 *
 * Trạng thái là 54 ô theo thứ tự U R F D L B, màu 0..5 = vàng, cam, xanh lá, trắng, đỏ, xanh dương
 * (cách cầm của khoá học: vàng trên, xanh lá trước — cùng bảng màu với `isoDiagram`).
 * Sau mỗi lượt cube luôn được đưa về cách cầm chuẩn này; `hold` cho biết phải quay cả khối thế nào trước khi xoay.
 */
import { CubeModel } from '../cube/model';
import { formatMove, parseMoves } from '../cube/notation';

export const STAGES = ['cross', 'corners', 'middle', 'yellowCross', 'yellowFace', 'topCorners', 'topEdges'] as const;
export type Stage = (typeof STAGES)[number];

/** Công thức đúng như trong bài học (src/content/guides/.../3x3-beginner). */
export const ALGS = {
  corner: "R U R' U'",
  edgeRight: "U R U' R' U' F' U F",
  edgeLeft: "U' L' U L U F U' F'",
  yellowCross: "F R U R' U' F'",
  sune: "R U R' U R U2 R'",
  topCorners: "R' F R' B2 R F' R' B2 R2",
  topEdges: "R U' R U R U R U' R' U' R2",
} as const;

export type CaseId =
  | 'crossEdge'
  | 'cornerInsert'
  | 'cornerKick'
  | 'edgeRight'
  | 'edgeLeft'
  | 'edgeKick'
  | 'crossDot'
  | 'crossL'
  | 'crossLine'
  | 'faceNone'
  | 'faceOne'
  | 'faceTwo'
  | 'headlights'
  | 'noHeadlights'
  | 'oneSideDone'
  | 'noSideDone'
  | 'align';

export type Hold = '' | 'y' | 'y2' | "y'";

export interface Turn {
  stage: Stage;
  caseId: CaseId;
  /** Quay cả khối từ cách cầm chuẩn trước khi xoay. */
  hold: Hold;
  /** Màu tâm của mặt hướng về người cầm sau khi `hold`. */
  front: number;
  /** Các nước, theo cách cầm sau `hold`; không có nước thừa. */
  moves: string[];
}

export type Cells = readonly number[];

const HOLDS: readonly Hold[] = ['', 'y', 'y2', "y'"];
const UNHOLD: Record<Hold, Hold> = { '': '', y: "y'", y2: 'y2', "y'": 'y' };
const TOPS = ['', 'U', 'U2', "U'"] as const;
const TURNS = ['U', 'R', 'F', 'D', 'L', 'B'].flatMap((f) => [f, `${f}'`, `${f}2`]);

/** Hoán vị ô của một chuỗi: ô i sau khi xoay lấy màu từ ô perm[i]. */
const perms = new Map<string, number[]>();
function permOf(alg: string): number[] {
  let p = perms.get(alg);
  if (!p) {
    const cube = new CubeModel(3);
    const id = (s: { pos: readonly number[]; normal: readonly number[] }) => `${s.pos}|${s.normal}`;
    const slots = cube.stickers.map(id);
    cube.apply(parseMoves(alg, 3));
    const from = new Map(cube.stickers.map((s, i) => [id(s), i]));
    p = slots.map((s) => from.get(s)!);
    perms.set(alg, p);
  }
  return p;
}

/** Áp một chuỗi nước (kể cả quay cả khối) lên 54 ô. */
export function applyAlg(cells: Cells, alg: string): number[] {
  if (!alg) return [...cells];
  const p = permOf(alg);
  return p.map((i) => cells[i]);
}

/** Các ô của từng khối con. */
const PIECES = (() => {
  const map = new Map<string, number[]>();
  new CubeModel(3).stickers.forEach((s, i) => {
    const k = String(s.pos);
    map.set(k, [...(map.get(k) ?? []), i]);
  });
  return [...map.values()];
})();
const onFace = (p: number[], f: number) => p.some((i) => Math.floor(i / 9) === f);
const BOTTOM_EDGES = PIECES.filter((p) => p.length === 2 && onFace(p, 3));
const BOTTOM_CORNERS = PIECES.filter((p) => p.length === 3 && onFace(p, 3));
const MIDDLE_EDGES = PIECES.filter((p) => p.length === 2 && !onFace(p, 3) && !onFace(p, 0));
const TOP_EDGES = PIECES.filter((p) => p.length === 2 && onFace(p, 0));
const TOP_CORNERS = PIECES.filter((p) => p.length === 3 && onFace(p, 0));
const EDGES = PIECES.filter((p) => p.length === 2);
/** Mảnh ở vị trí trước-phải của tầng `list`. */
const frontRight = (list: number[][]) => list.find((p) => onFace(p, 2) && onFace(p, 1))!;
const FR_CORNER = frontRight(BOTTOM_CORNERS);
const FR_EDGE = frontRight(MIDDLE_EDGES);

const centre = (cells: Cells, i: number) => cells[Math.floor(i / 9) * 9 + 4];
const home = (cells: Cells, p: number[]) => p.every((i) => cells[i] === centre(cells, i));
const count = (cells: Cells, list: number[][]) => list.filter((p) => home(cells, p)).length;
const yellow = (cells: Cells, idx: number[]) => idx.filter((i) => cells[i] === cells[4]).length;
const bestTop = (cells: Cells, list: number[][]) => Math.max(...TOPS.map((u) => count(applyAlg(cells, u), list)));

/** Cạnh vàng tính theo các góc đã xếp; đủ 4 cạnh nhưng tầng trên còn lệch thì chưa xong (còn 1 nước xoay mặt trên). */
function topEdgesDone(cells: Cells): number {
  const aligned = TOPS.map((u) => applyAlg(cells, u)).find((s) => count(s, TOP_CORNERS) === 4);
  const done = aligned ? count(aligned, TOP_EDGES) : 0;
  return done === 4 && count(cells, TOP_CORNERS) < 4 ? 3 : done;
}

export interface Progress {
  stage: Stage | 'solved';
  /** Số phần đã xong của bước hiện tại, trên tổng 4. */
  done: number;
  total: 4;
}

/** Bước đầu tiên chưa xong. */
export function detectStage(cells: Cells): Progress {
  const steps: [Stage, number][] = [
    ['cross', count(cells, BOTTOM_EDGES)],
    ['corners', count(cells, BOTTOM_CORNERS)],
    ['middle', count(cells, MIDDLE_EDGES)],
    ['yellowCross', yellow(cells, [1, 3, 5, 7])],
    ['yellowFace', yellow(cells, [0, 2, 6, 8])],
    ['topCorners', bestTop(cells, TOP_CORNERS)],
    ['topEdges', topEdgesDone(cells)],
  ];
  for (const [stage, done] of steps) if (done < 4) return { stage, done, total: 4 };
  return { stage: 'solved', done: 4, total: 4 };
}

/** Bỏ nước thừa: gộp các nước liền nhau trên cùng một mặt. */
export function simplify(moves: readonly string[]): string[] {
  const out: { face: string; n: number }[] = [];
  for (const m of moves) {
    const face = m[0];
    const n = m.endsWith('2') ? 2 : m.endsWith("'") ? 3 : 1;
    const last = out[out.length - 1];
    if (last?.face === face) {
      last.n = (last.n + n) % 4;
      if (!last.n) out.pop();
    } else out.push({ face, n });
  }
  return out.map(({ face, n }) => face + ['', '', '2', "'"][n]);
}

const tokens = (alg: string) => parseMoves(alg, 3).map((m) => formatMove(m, 3));
const makeTurn = (cells: Cells, stage: Stage, caseId: CaseId, hold: Hold, ...algs: string[]): Turn => ({
  stage,
  caseId,
  hold,
  front: applyAlg(cells, hold)[22],
  moves: simplify(algs.filter(Boolean).flatMap(tokens)),
});

/** Bước 1: chuỗi ngắn nhất đưa thêm một cạnh trắng vào đúng chỗ mà không phá cạnh đã đúng. */
function crossTurn(cells: Cells): Turn {
  const keep = BOTTOM_EDGES.filter((p) => home(cells, p));
  const white = cells[31];
  // Chỉ vị trí của 4 cạnh trắng là đáng quan tâm → số trạng thái nhỏ, tìm theo chiều rộng rất nhanh
  const key = (s: Cells) => {
    let k = '';
    for (const [a, b] of EDGES) if (s[a] === white || s[b] === white) k += `${a}${s[a]}${s[b]};`;
    return k;
  };
  const seen = new Set([key(cells)]);
  let front: { moves: string[]; s: number[] }[] = [{ moves: [], s: [...cells] }];
  for (let depth = 0; depth < 8; depth++) {
    const next: typeof front = [];
    for (const { moves, s } of front)
      for (const m of TURNS) {
        if (moves.length && moves[moves.length - 1][0] === m[0]) continue;
        const t = applyAlg(s, m);
        const k = key(t);
        if (seen.has(k)) continue;
        seen.add(k);
        const path = [...moves, m];
        if (count(t, BOTTOM_EDGES) > keep.length && keep.every((p) => home(t, p)))
          return makeTurn(cells, 'cross', 'crossEdge', '', path.join(' '));
        next.push({ moves: path, s: t });
      }
    front = next;
  }
  throw new Error('Không tìm được nước cho chữ thập trắng');
}

/** Bước 2 và 3: thử mọi cách cầm × vị trí tầng trên × công thức, lấy lượt ngắn nhất không phá phần đã xong. */
function insertTurn(
  cells: Cells,
  stage: 'corners' | 'middle',
  list: number[][],
  below: number[][],
  options: { caseId: CaseId; alg: string }[],
): Turn | null {
  let best: Turn | null = null;
  for (const hold of HOLDS) {
    const held = applyAlg(cells, hold);
    const keep = [...below, ...list].filter((p) => home(held, p));
    const n = count(held, list);
    for (const top of TOPS)
      for (const { caseId, alg } of options) {
        const after = applyAlg(applyAlg(held, top), alg);
        if (count(after, list) <= n || !keep.every((p) => home(after, p))) continue;
        const turn = makeTurn(cells, stage, caseId, hold, top, alg);
        if (!best || turn.moves.length < best.moves.length) best = turn;
      }
  }
  return best;
}

const CORNER_OPTIONS = [1, 2, 3, 4, 5].map((n) => ({
  caseId: 'cornerInsert' as const,
  alg: Array(n).fill(ALGS.corner).join(' '),
}));
const EDGE_OPTIONS = [
  { caseId: 'edgeRight' as const, alg: ALGS.edgeRight },
  { caseId: 'edgeLeft' as const, alg: ALGS.edgeLeft },
];

/** Không có mảnh phù hợp ở tầng trên: đẩy một mảnh kẹt (vị trí trước-phải) ra ngoài. */
function kickTurn(cells: Cells, stage: Stage, caseId: CaseId, slot: number[], alg: string): Turn {
  const hold = HOLDS.find((h) => !home(applyAlg(cells, h), slot))!;
  return makeTurn(cells, stage, caseId, hold, alg);
}

/** Cách cầm đầu tiên thoả điều kiện của bài học; không có thì giữ nguyên cách cầm. */
const holdWhere = (cells: Cells, ok: (s: Cells) => boolean): Hold | undefined =>
  HOLDS.find((h) => ok(applyAlg(cells, h)));

function yellowCrossTurn(cells: Cells): Turn {
  const Y = cells[4];
  const line = holdWhere(cells, (s) => s[3] === Y && s[5] === Y);
  if (line !== undefined) return makeTurn(cells, 'yellowCross', 'crossLine', line, ALGS.yellowCross);
  const l = holdWhere(cells, (s) => s[1] === Y && s[3] === Y);
  if (l !== undefined) return makeTurn(cells, 'yellowCross', 'crossL', l, ALGS.yellowCross);
  return makeTurn(cells, 'yellowCross', 'crossDot', '', ALGS.yellowCross);
}

function yellowFaceTurn(cells: Cells): Turn {
  const Y = cells[4];
  const n = yellow(cells, [0, 2, 6, 8]);
  // Góc trước-trái: ô trên = 6, ô mặt trước = 18, ô mặt trái = 38
  const [caseId, slot]: [CaseId, number] = n === 1 ? ['faceOne', 6] : n === 0 ? ['faceNone', 38] : ['faceTwo', 18];
  return makeTurn(
    cells,
    'yellowFace',
    caseId,
    holdWhere(cells, (s) => s[slot] === Y)!,
    ALGS.sune,
  );
}

function topCornersTurn(cells: Cells): Turn {
  // "Đèn pha": hai góc cùng màu ở một mặt bên, cầm về phía sau
  const hold = holdWhere(cells, (s) => s[45] === s[47]);
  return makeTurn(cells, 'topCorners', hold === undefined ? 'noHeadlights' : 'headlights', hold ?? '', ALGS.topCorners);
}

function topEdgesTurn(cells: Cells): Turn {
  const top = TOPS.find((u) => count(applyAlg(cells, u), TOP_CORNERS) === 4)!;
  const aligned = applyAlg(cells, top);
  if (count(aligned, TOP_EDGES) === 4) return makeTurn(cells, 'topEdges', 'align', '', top);
  const hold = holdWhere(aligned, (s) => s[46] === s[49]);
  return makeTurn(cells, 'topEdges', hold === undefined ? 'noSideDone' : 'oneSideDone', hold ?? '', top, ALGS.topEdges);
}

/** Lượt xoay kế tiếp; null khi cube đã giải. Cube phải hợp lệ (đã qua `validateFacelets`). */
export function nextTurn(cells: Cells): Turn | null {
  switch (detectStage(cells).stage) {
    case 'cross':
      return crossTurn(cells);
    case 'corners':
      return (
        insertTurn(cells, 'corners', BOTTOM_CORNERS, BOTTOM_EDGES, CORNER_OPTIONS) ??
        kickTurn(cells, 'corners', 'cornerKick', FR_CORNER, ALGS.corner)
      );
    case 'middle':
      return (
        insertTurn(cells, 'middle', MIDDLE_EDGES, [...BOTTOM_EDGES, ...BOTTOM_CORNERS], EDGE_OPTIONS) ??
        kickTurn(cells, 'middle', 'edgeKick', FR_EDGE, ALGS.edgeRight)
      );
    case 'yellowCross':
      return yellowCrossTurn(cells);
    case 'yellowFace':
      return yellowFaceTurn(cells);
    case 'topCorners':
      return topCornersTurn(cells);
    case 'topEdges':
      return topEdgesTurn(cells);
    default:
      return null;
  }
}

/** Trạng thái khi đang cầm theo `turn.hold` (trước khi xoay) và sau khi xoay xong, cùng cách cầm đó. */
export function heldStates(cells: Cells, turn: Turn): { before: number[]; after: number[] } {
  const before = applyAlg(cells, turn.hold);
  return { before, after: applyAlg(before, turn.moves.join(' ')) };
}

/** Làm xong một lượt, đưa cube về cách cầm chuẩn. */
export function applyTurn(cells: Cells, turn: Turn): number[] {
  return applyAlg(heldStates(cells, turn).after, UNHOLD[turn.hold]);
}
