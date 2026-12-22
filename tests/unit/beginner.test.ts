/** 003 T2: chỉ dẫn theo cách giải cơ bản (AC-2, AC-3, AC-4, AC-5). */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { CubeModel, parseMoves, randomMoves } from '../../src/cube';
import {
  ALGS,
  STAGES,
  applyAlg,
  applyTurn,
  detectStage,
  heldStates,
  nextTurn,
  simplify,
  type CaseId,
  type Turn,
} from '../../src/solver/beginner';

function seeded(seed: number) {
  let s = seed >>> 0;
  return () => (s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32;
}
const SOLVED = [...new CubeModel(3).facelets()];
/** Trạng thái đầu của một công thức: cube đã giải rồi xoay `alg`. */
const after = (alg: string) => applyAlg(SOLVED, alg);

function solveAll(cells: number[]) {
  const turns: { turn: Turn; before: number[] }[] = [];
  let s = cells;
  for (let t = nextTurn(s); t; t = nextTurn(s)) {
    turns.push({ turn: t, before: s });
    s = applyTurn(s, t);
    if (turns.length > 40) throw new Error('Lặp vô hạn');
  }
  return { turns, end: s };
}

describe('applyAlg / simplify', () => {
  it('khớp với CubeModel', () => {
    const alg = "R U2 F' L D B2 y R' x2 M";
    expect(after(alg)).toEqual([...new CubeModel(3).apply(parseMoves(alg, 3)).facelets()]);
  });
  it('gộp nước liền nhau trên cùng mặt', () => {
    expect(simplify(['U', "U'", "L'"])).toEqual(["L'"]);
    expect(simplify(['U', 'U', 'R', 'R2', "F'"])).toEqual(['U2', "R'", "F'"]);
    expect(simplify(['R', 'U', "U'", "R'", 'F'])).toEqual(['F']);
  });
});

describe('nhận bước', () => {
  it('cube đã giải: không còn lượt nào', () => {
    expect(detectStage(SOLVED).stage).toBe('solved');
    expect(nextTurn(SOLVED)).toBeNull();
  });
  it('trường hợp trong bài học ra đúng bước', () => {
    expect(detectStage(after('F2'))).toMatchObject({ stage: 'cross', done: 3 });
    expect(detectStage(after("U R U' R'"))).toMatchObject({ stage: 'corners', done: 3 });
    expect(detectStage(after("F' U' F U R U R' U'"))).toMatchObject({ stage: 'middle', done: 3 });
    expect(detectStage(after("F U R U' R' F'")).stage).toBe('yellowCross');
    expect(detectStage(after("R U2 R' U' R U' R'")).stage).toBe('yellowFace');
    expect(nextTurn(after('U'))).toMatchObject({ stage: 'topEdges', caseId: 'align', moves: ["U'"] });
  });
});

describe('1.000 cube xáo ngẫu nhiên', () => {
  const rand = seeded(2026);
  const all = Array.from({ length: 1000 }, () =>
    solveAll([...new CubeModel(3).apply(randomMoves(3, 30, rand)).facelets()]),
  );
  const turns = all.flatMap((a) => a.turns);

  it('cube nào cũng giải xong (AC-5)', () => {
    for (const a of all) expect(a.end).toEqual(SOLVED);
  });

  it('không lùi bước, và lượt nào không phải "đẩy mảnh kẹt ra" ở bước 1–3 đều làm xong thêm phần (AC-3)', () => {
    for (const { turn, before } of turns) {
      const a = detectStage(before);
      const b = detectStage(applyTurn(before, turn));
      const idx = (s: string) => (s === 'solved' ? STAGES.length : STAGES.indexOf(s as Turn['stage']));
      expect(idx(b.stage), turn.caseId).toBeGreaterThanOrEqual(idx(a.stage));
      const insert = ['crossEdge', 'cornerInsert', 'edgeRight', 'edgeLeft'].includes(turn.caseId);
      if (insert && a.stage === b.stage) expect(b.done).toBeGreaterThan(a.done);
      if (turn.caseId.endsWith('Kick')) expect(b).toEqual(a);
    }
  });

  it('có đủ mọi trường hợp, không có nước thừa, màu mặt trước đúng', () => {
    const want: CaseId[] = [
      'crossEdge',
      'cornerInsert',
      'cornerKick',
      'edgeRight',
      'edgeLeft',
      'edgeKick',
      'crossDot',
      'crossL',
      'crossLine',
      'faceNone',
      'faceOne',
      'faceTwo',
      'headlights',
      'noHeadlights',
      'oneSideDone',
      'noSideDone',
      'align',
    ];
    expect(new Set(turns.map((t) => t.turn.caseId))).toEqual(new Set(want));
    for (const { turn, before } of turns) {
      expect(turn.moves.length).toBeGreaterThan(0);
      expect(simplify(turn.moves)).toEqual(turn.moves);
      const held = heldStates(before, turn).before;
      expect(held[4]).toBe(0);
      expect(held[22]).toBe(turn.front);
    }
  });

  it('từ bước 2 chỉ dùng công thức của khoá học, thêm tối đa phần chỉnh tầng trên (AC-4)', () => {
    const ok = new Set<string>();
    const algs = [...[1, 2, 3, 4, 5].map((n) => Array(n).fill(ALGS.corner).join(' ')), ...Object.values(ALGS), ''];
    for (const a of algs)
      for (const u of ['', 'U ', 'U2 ', "U' "]) ok.add(simplify((u + a).split(' ').filter(Boolean)).join(' '));
    for (const { turn } of turns) if (turn.stage !== 'cross') expect(ok, turn.caseId).toContain(turn.moves.join(' '));
  });

  it('cách cầm đúng như lời bài học ở tầng cuối', () => {
    for (const { turn, before } of turns) {
      const s = heldStates(before, turn).before;
      if (turn.caseId === 'crossLine') expect([s[3], s[5]]).toEqual([0, 0]);
      if (turn.caseId === 'crossL')
        expect([s[1], s[3], s[5], s[7]].map((c) => c === 0)).toEqual([true, true, false, false]);
      if (turn.caseId === 'faceOne') expect(s[6]).toBe(0);
      if (turn.caseId === 'faceNone') expect(s[38]).toBe(0);
      if (turn.caseId === 'faceTwo') expect(s[18]).toBe(0);
      if (turn.caseId === 'headlights') expect(s[45]).toBe(s[47]);
    }
  });

  it('số lần làm ở tầng cuối không vượt quá lời bài học', () => {
    const max: Record<string, number> = {};
    for (const a of all)
      for (const st of STAGES.slice(3)) {
        const n = a.turns.filter((t) => t.turn.stage === st && t.turn.caseId !== 'align').length;
        max[st] = Math.max(max[st] ?? 0, n);
      }
    expect(max).toEqual({ yellowCross: 3, yellowFace: 3, topCorners: 2, topEdges: 3 });
  });
});

it('ALGS khớp với công thức trong bài học', () => {
  const dir = join(__dirname, '../../src/content/guides/en/3x3-beginner');
  const text = readdirSync(dir)
    .map((f) => readFileSync(join(dir, f), 'utf8'))
    .join('\n');
  for (const a of Object.values(ALGS)) expect(text).toContain(`alg="${a}"`);
});
