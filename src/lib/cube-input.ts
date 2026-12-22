/**
 * Phần nhập màu cube 3x3 dùng chung cho Solver và "Tôi đang kẹt ở đâu?" (003, T3; giao diện: CubeInput.astro).
 *
 * Dữ liệu chung luôn ở cách cầm của Solver: trắng trên, xanh lá trước, ô theo thứ tự U R F D L B,
 * màu 0..5 = trắng, đỏ, xanh lá, vàng, cam, xanh dương, -1 = chưa tô.
 * Trang dùng cách cầm vàng trên thì đổi bằng `toYellowTop` / `fromYellowTop`.
 */
import { validateFacelets, type ValidationError } from '../solver/pieces';

export type CubeHold = 'white-up' | 'yellow-up';

/** Lật cube 180° quanh trục trước-sau (z2): đổi trên ↔ dưới, phải ↔ trái. */
const FLIP_FACE = [3, 4, 2, 0, 1, 5];
/** Ô `i` ở cách cầm này nằm ở đâu trong cách cầm kia (áp hai lần thì về như cũ). */
export const flipIndex = (i: number) => FLIP_FACE[Math.floor(i / 9)] * 9 + 8 - (i % 9);
/** Số màu ở bảng màu trắng trên ↔ bảng màu vàng trên. */
export const flipColor = (c: number) => (c < 0 ? c : FLIP_FACE[c]);

const flip = (cells: readonly number[]) => cells.map((_, i) => flipColor(cells[flipIndex(i)]));
/** Trắng trên → vàng trên, bảng màu của `beginner.ts` và `isoDiagram` (0 = vàng). */
export const toYellowTop = (cells: readonly number[]): number[] => flip(cells);
export const fromYellowTop = (cells: readonly number[]): number[] => flip(cells);

/** Tên vị trí mảnh (vd. UFR) khi cầm vàng trên. */
export const flipSlot = (slot: string) => [...slot].map((f) => ({ U: 'D', D: 'U', R: 'L', L: 'R' })[f] ?? f).join('');

/** Cube trống: chỉ có màu 6 ô tâm. */
export const blankCells = (): number[] => Array.from({ length: 54 }, (_, i) => (i % 9 === 4 ? (i - 4) / 9 : -1));
export const solvedCells = (): number[] => Array.from({ length: 54 }, (_, i) => Math.floor(i / 9));

export const CUBE_KEY = 'rubik-a4:cube';

/** Đọc dữ liệu đã lưu; sai định dạng hoặc sai ô tâm thì bỏ. */
export function parseCells(raw: string | null): number[] | null {
  try {
    const v: unknown = JSON.parse(raw ?? '');
    if (!Array.isArray(v) || v.length !== 54) return null;
    if (!v.every((c, i) => Number.isInteger(c) && c >= -1 && c < 6 && (i % 9 !== 4 || c === (i - 4) / 9))) return null;
    return v as number[];
  } catch {
    return null;
  }
}

/** Giữ màu trong tab để chuyển qua lại giữa hai trang (AC-7). */
export function loadCells(): number[] | null {
  try {
    return parseCells(sessionStorage.getItem(CUBE_KEY));
  } catch {
    return null;
  }
}
export function saveCells(cells: readonly number[]): void {
  try {
    sessionStorage.setItem(CUBE_KEY, JSON.stringify(cells));
  } catch {
    /* Trình duyệt chặn lưu: màu chỉ còn trên trang này. */
  }
}

export type Validation = ReturnType<typeof validateFacelets>;

export interface CubeInputOptions {
  /** Màu ban đầu khi trong tab chưa có cube nào. */
  initial: number[];
  /** Câu hiện khi cube hợp lệ. */
  validText: string;
  /** Gọi mỗi khi màu thay đổi (kể cả lần đầu). */
  onChange(cells: readonly number[], result: Validation): void;
}

export interface CubeInput {
  readonly msgs: Record<string, string>;
  get(): number[];
  /** Thay toàn bộ màu (cách cầm trắng trên) và lưu lại. */
  set(cells: readonly number[]): void;
  message(text: string): void;
}

const NAMES = ['white', 'red', 'green', 'yellow', 'orange', 'blue'];

/** Gắn hành vi cho `<CubeInput>` trên trang (mỗi trang một cái). */
export function mountCubeInput({ initial, validText, onChange }: CubeInputOptions): CubeInput {
  const net = document.getElementById('net')!;
  const msg = document.getElementById('msg')!;
  const msgs = JSON.parse(document.getElementById('msgs')!.textContent ?? '{}') as Record<string, string>;
  const yellowUp = net.dataset.hold === 'yellow-up';
  const buttons = [...net.querySelectorAll<HTMLButtonElement>('.cell')];
  const swatches = [...document.querySelectorAll<HTMLButtonElement>('.swatch')];
  let cells = loadCells() ?? initial;
  let paint = Number(swatches.find((b) => b.getAttribute('aria-checked') === 'true')?.dataset.color ?? 0);

  const fmt = (key: string, vars: Record<string, string | number> = {}) =>
    (msgs[key] ?? key).replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? ''));

  function errorText(e: ValidationError): string {
    switch (e.code) {
      case 'incomplete':
        return fmt('solver.err.incomplete', { n: e.count });
      case 'colorCount':
        return fmt('solver.err.colorCount', { color: msgs[`solver.color.${e.color}`], n: e.count });
      case 'badPiece':
      case 'duplicatePiece':
        return fmt(`solver.err.${e.code}`, { slot: yellowUp ? flipSlot(e.slot) : e.slot });
      default:
        return fmt(`solver.err.${e.code}`);
    }
  }

  function render() {
    for (const b of buttons) {
      const c = cells[Number(b.dataset.i)];
      b.style.background = c >= 0 ? `var(--cube-${NAMES[c]})` : '';
      b.classList.toggle('empty', c < 0);
    }
    for (const el of document.querySelectorAll<HTMLElement>('[data-count]')) {
      const n = cells.filter((x) => x === Number(el.dataset.count)).length;
      el.textContent = `${n}/9`;
      el.classList.toggle('bad', n !== 9);
    }
    const res = validateFacelets(cells);
    msg.textContent = res.ok ? validText : errorText(res.error);
    msg.classList.toggle('error', !res.ok && res.error.code !== 'incomplete');
    onChange(cells, res);
  }

  function set(next: readonly number[]) {
    cells = [...next];
    saveCells(cells);
    render();
  }

  for (const b of swatches)
    b.addEventListener('click', () => {
      paint = Number(b.dataset.color);
      for (const x of swatches) x.setAttribute('aria-checked', String(x === b));
    });
  net.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('.cell');
    if (!b || b.disabled) return;
    const next = [...cells];
    next[Number(b.dataset.i)] = paint;
    set(next);
  });
  render();

  return {
    msgs,
    get: () => [...cells],
    set,
    message(text) {
      msg.textContent = text;
    },
  };
}
