/** 003 T3: dữ liệu màu dùng chung giữa hai cách cầm (AC-7). */
import { describe, expect, it } from 'vitest';
import { CubeModel, parseMoves, randomMoves } from '../../src/cube';
import { blankCells, flipSlot, fromYellowTop, parseCells, solvedCells, toYellowTop } from '../../src/lib/cube-input';
import { applyTurn, nextTurn } from '../../src/solver/beginner';

describe('đổi cách cầm trắng trên ↔ vàng trên', () => {
  const scrambled = [...new CubeModel(3).apply(randomMoves(3, 30)).facelets()];

  it('cube đã giải và cube trống đổi cách cầm vẫn như cũ', () => {
    expect(toYellowTop(solvedCells())).toEqual(solvedCells());
    expect(toYellowTop(blankCells())).toEqual(blankCells());
  });

  it('đổi đi rồi đổi lại không mất dữ liệu, kể cả ô chưa tô', () => {
    const partial = scrambled.map((c, i) => (i % 5 === 0 && i % 9 !== 4 ? -1 : c));
    expect(fromYellowTop(toYellowTop(partial))).toEqual(partial);
  });

  it('khớp với việc lật cube thật (z2)', () => {
    // Cube xáo ở cách cầm trắng trên, lật z2: màu ô tâm trên thành vàng (3) = số 0 của bảng vàng trên
    const real = [...new CubeModel(3, scrambled).apply(parseMoves('z2', 3)).facelets()];
    const relabel = [3, 4, 2, 0, 1, 5];
    expect(toYellowTop(scrambled)).toEqual(real.map((c) => relabel[c]));
  });

  it('cube nhập ở Solver giải được bằng chỉ dẫn cơ bản', () => {
    let s = toYellowTop(scrambled);
    for (let t = nextTurn(s); t; t = nextTurn(s)) s = applyTurn(s, t);
    expect(fromYellowTop(s)).toEqual(solvedCells());
  });

  it('tên vị trí mảnh', () => {
    expect(flipSlot('UFR')).toBe('DFL');
    expect(flipSlot('BL')).toBe('BR');
  });
});

describe('parseCells', () => {
  it('nhận dữ liệu đúng, bỏ dữ liệu hỏng', () => {
    expect(parseCells(JSON.stringify(blankCells()))).toEqual(blankCells());
    for (const bad of [
      null,
      '',
      '{}',
      '[1,2]',
      JSON.stringify(Array(54).fill(0)),
      JSON.stringify(solvedCells().map((c) => c + 0.5)),
    ])
      expect(parseCells(bad)).toBeNull();
  });
});
