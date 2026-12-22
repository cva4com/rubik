/**
 * "Tự tạo trường hợp này" (002, T2): từ cube đã giải, các nước cần xoay để có trạng thái bắt đầu của minh họa,
 * kèm mô tả bằng lời cho người mới. Cách cầm: vàng trên, xanh lá trước (giống mọi hình minh họa).
 *
 * Hướng xoay mô tả theo chuyển động mà người cầm nhìn thấy:
 * - R, M', x, L', Rw…: phần phía trước đi lên / xuống.
 * - U, E', y, D'…: phần phía trước đi sang trái / phải.
 * - F, S, z, B'…: nhìn từ phía trước, phần trên cùng đi sang phải (thuận chiều kim đồng hồ) / trái.
 */
import { formatMove, invertMoves, parseMoves } from '../cube/notation';
import type { Move } from '../cube/model';

/** Các nước "Tự tạo": `setup` nếu có, không thì nghịch đảo của `alg` (đúng như AlgPlayer dựng trạng thái bắt đầu). */
export function setupMoves(alg: string, setup: string | undefined, n: number): Move[] {
  return setup ? parseMoves(setup, n) : invertMoves(parseMoves(alg, n));
}

/** Ký hiệu ngắn của từng nước "Tự tạo". */
export function setupTokens(alg: string, setup: string | undefined, n: number): string[] {
  return setupMoves(alg, setup, n).map((m) => formatMove(m, n));
}

export type Dir = 'up' | 'down' | 'left' | 'right' | 'cw' | 'ccw';
export type Target =
  | { kind: 'face'; face: string }
  | { kind: 'wide'; face: string; count: number }
  | { kind: 'layer'; face: string; depth: number }
  | { kind: 'slice'; slice: 'M' | 'E' | 'S' }
  | { kind: 'cube' };

export interface MoveInfo {
  token: string;
  target: Target;
  /** Hướng của 1/4 vòng; với nửa vòng thì hướng không quan trọng. */
  dir: Dir;
  half: boolean;
}

/** Hướng 1/4 vòng thuận (không dấu ') của mỗi chữ cái, theo chuyển động người cầm nhìn thấy. */
const CW_DIR: Record<string, Dir> = {
  R: 'up',
  L: 'down',
  U: 'left',
  D: 'right',
  F: 'cw',
  B: 'ccw',
  M: 'down',
  E: 'right',
  S: 'cw',
  x: 'up',
  y: 'left',
  z: 'cw',
};
const OPPOSITE: Record<Dir, Dir> = { up: 'down', down: 'up', left: 'right', right: 'left', cw: 'ccw', ccw: 'cw' };
const TOKEN = /^(\d+)?([URFDLBurfdlbMESxyz])(w)?(2)?(')?$/;

/** Phân tích một ký hiệu do `formatMove` tạo ra (hoặc viết tay theo WCA) thành thông tin để mô tả. */
export function moveInfo(token: string): MoveInfo {
  const m = TOKEN.exec(token);
  if (!m) throw new Error(`Không mô tả được nước "${token}"`);
  const [, pre, letter, wide, two, prime] = m;
  const upper = letter.toUpperCase();
  let target: Target;
  if (letter === 'x' || letter === 'y' || letter === 'z') target = { kind: 'cube' };
  else if (letter === 'M' || letter === 'E' || letter === 'S') target = { kind: 'slice', slice: letter };
  else if (wide || letter !== upper) target = { kind: 'wide', face: upper, count: pre ? Number(pre) : 2 };
  else if (pre && Number(pre) > 1) target = { kind: 'layer', face: upper, depth: Number(pre) };
  else target = { kind: 'face', face: upper };
  const base = CW_DIR[letter === upper || letter === 'x' || letter === 'y' || letter === 'z' ? letter : upper];
  return { token, target, dir: prime ? OPPOSITE[base] : base, half: Boolean(two) };
}

/** Bộ dịch: trả chuỗi theo khoá UI (khoá `selfmake.*`, `move.*`). */
export type Tr = (key: string) => string;

const fill = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? `{${k}}`));

/** Tên phần được xoay, ví dụ "mặt phải", "2 lớp bên phải", "cả khối cube". */
export function targetName(target: Target, tr: Tr): string {
  switch (target.kind) {
    case 'face':
      return tr(`move.face.${target.face}`);
    case 'wide':
      return fill(tr('move.wide'), { count: target.count, side: tr(`move.side.${target.face}`) });
    case 'layer':
      return fill(tr('move.layer'), { depth: target.depth, side: tr(`move.side.${target.face}`) });
    case 'slice':
      return tr(`move.slice.${target.slice}`);
    case 'cube':
      return tr('move.cube');
  }
}

/** Mô tả một nước bằng lời: câu chính và gợi ý ngắn. */
export function describeMove(token: string, tr: Tr): { token: string; text: string; hint: string } {
  const info = moveInfo(token);
  const what = targetName(info.target, tr);
  // Mặt sau: câu chính nói chiều theo quy ước ký hiệu (nhìn thẳng vào mặt đó), gợi ý nói chiều nhìn từ phía trước.
  const back = 'face' in info.target && info.target.face === 'B';
  const dir = back ? OPPOSITE[info.dir] : info.dir;
  const text = info.half
    ? fill(tr('move.half'), { what })
    : fill(tr('move.quarter'), { what, dir: tr(`move.dir.${dir}`) });
  const hint = info.half ? tr('move.hint.half') : tr(`move.hint.${info.dir}`);
  return { token, text: text.charAt(0).toUpperCase() + text.slice(1), hint };
}
