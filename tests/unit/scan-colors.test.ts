/** 003 T8: nhận màu từ ảnh tự tạo (AC-10, AC-11, AC-12). */
import { describe, expect, it } from 'vitest';
import { CubeModel, randomMoves } from '../../src/cube';
import {
  assignBalanced,
  classify,
  fixSpins,
  sampleFace,
  tooDark,
  type Pixels,
  type RGB,
} from '../../src/lib/scan/colors';
import { validateFacelets } from '../../src/solver/pieces';

function seeded(seed: number) {
  let s = seed >>> 0;
  return () => (s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32;
}
const rand = seeded(11);
const gauss = () => Math.sqrt(-2 * Math.log(1 - rand())) * Math.cos(2 * Math.PI * rand());
const scramble = () => [...new CubeModel(3).apply(randomMoves(3, 30, rand)).facelets()] as number[];

/** Màu nhựa thật (sRGB) của vài hãng cube khác nhau, không phải màu vẽ trên web. */
const PLASTICS: RGB[][] = [
  [
    [235, 238, 240],
    [196, 30, 45],
    [20, 155, 75],
    [240, 210, 30],
    [245, 110, 30],
    [20, 80, 190],
  ],
  [
    [225, 225, 220],
    [180, 20, 35],
    [40, 175, 60],
    [225, 225, 40],
    [255, 130, 40],
    [10, 95, 215],
  ],
];
interface Light {
  cast: RGB;
  dim: number;
  noise: number;
  glare: number;
}
const lin = (v: number) => (v / 255) ** 2.2;
const enc = (v: number) => Math.max(0, Math.min(255, 255 * Math.max(0, v) ** (1 / 2.2)));
const SIZE = 120;

/** Vẽ ảnh một mặt: viền đen, sáng không đều, nhiễu, đốm loá; mặt lệch khung một chút. */
function photo(colors: number[], plastic: RGB[], light: Light): Pixels {
  const data = new Uint8ClampedArray(SIZE * SIZE * 4);
  const dx = gauss() * 2.5;
  const dy = gauss() * 2.5;
  const scale = 0.93 + rand() * 0.14;
  const tilt = 1 + gauss() * 0.12;
  const gx = gauss() * 0.15;
  const gy = gauss() * 0.15;
  const spots = Array.from({ length: 9 }, () => (rand() < light.glare ? [rand(), rand(), 0.25 + rand() * 0.25] : null));
  for (let y = 0; y < SIZE; y++)
    for (let x = 0; x < SIZE; x++) {
      const u = ((x - SIZE / 2 - dx) / (SIZE * scale) + 0.5) * 3;
      const v = ((y - SIZE / 2 - dy) / (SIZE * scale) + 0.5) * 3;
      const c = Math.floor(u);
      const r = Math.floor(v);
      const fu = u - c;
      const fv = v - r;
      const inside = c >= 0 && c < 3 && r >= 0 && r < 3 && fu > 0.07 && fu < 0.93 && fv > 0.07 && fv < 0.93;
      const base: RGB = inside ? plastic[colors[r * 3 + c]] : [15, 15, 18];
      const shade = light.dim * tilt * (1 + gx * (u - 1.5) + gy * (v - 1.5));
      const spot = inside ? spots[r * 3 + c] : null;
      const shine = spot && Math.hypot(fu - spot[0], fv - spot[1]) < spot[2] ? 0.5 : 0;
      for (let k = 0; k < 3; k++) {
        const val = lin(base[k]) * light.cast[k] * shade;
        data[(y * SIZE + x) * 4 + k] = enc(val * (1 - shine) + shine) + gauss() * light.noise;
      }
    }
  return { data, width: SIZE, height: SIZE };
}
const scan = (cells: number[], light: Light, plastic = PLASTICS[0]) =>
  classify(
    Array.from({ length: 6 }, (_, f) =>
      sampleFace(photo(cells.slice(f * 9, f * 9 + 9), plastic, light), { x: 0, y: 0, size: SIZE }),
    ),
  );

const LIGHTS: Record<string, Light> = {
  'ban ngày': { cast: [1, 1, 1], dim: 0.9, noise: 4, glare: 0 },
  'đèn vàng': { cast: [1.15, 0.85, 0.5], dim: 0.75, noise: 6, glare: 0.03 },
  'đèn trắng xanh': { cast: [0.8, 0.95, 1.2], dim: 0.8, noise: 6, glare: 0.03 },
  'tối vừa': { cast: [1.05, 0.95, 0.8], dim: 0.3, noise: 9, glare: 0 },
  'loá nhẹ': { cast: [1, 1, 1], dim: 0.9, noise: 5, glare: 0.12 },
};

describe('nhận màu từ ảnh tự tạo (AC-12)', () => {
  for (const [name, light] of Object.entries(LIGHTS))
    it(`${name}: ít nhất 90% cube đúng cả 54 ô`, () => {
      const N = 60;
      let ok = 0;
      let wrong = 0;
      let flagged = 0;
      for (let n = 0; n < N; n++) {
        const cells = scramble();
        const r = scan(cells, light, PLASTICS[n % 2]);
        const bad = cells.map((c, i) => (r.cells[i] === c ? -1 : i)).filter((i) => i >= 0);
        if (!bad.length) ok++;
        wrong += bad.length;
        flagged += bad.filter((i) => r.unsure.includes(i)).length;
        for (let c = 0; c < 6; c++) expect(r.cells.filter((x) => x === c)).toHaveLength(9);
      }
      console.info(`${name}: ${ok}/${N} cube đúng hết, ${wrong} ô sai, ${flagged} ô sai có dấu "?"`);
      expect(ok / N).toBeGreaterThanOrEqual(0.9);
    });

  it('ban ngày: ít ô bị đánh dấu "?"', () => {
    let n = 0;
    for (let i = 0; i < 20; i++) n += scan(scramble(), LIGHTS['ban ngày']).unsure.length;
    expect(n / 20).toBeLessThan(3);
  });

  it('nhắc khi quá tối', () => {
    const face = scramble().slice(0, 9);
    const at = (dim: number) =>
      tooDark(sampleFace(photo(face, PLASTICS[0], { ...LIGHTS['ban ngày'], dim }), { x: 0, y: 0, size: SIZE }));
    expect(at(0.9)).toBe(false);
    expect(at(0.05)).toBe(true);
  });
});

describe('assignBalanced', () => {
  it('ra tổng chi phí nhỏ nhất (so với thử mọi cách)', () => {
    for (let t = 0; t < 60; t++) {
      const cost = Array.from({ length: 6 }, () => Array.from({ length: 3 }, () => Math.floor(rand() * 50)));
      const total = (a: number[]) => a.reduce((s, c, i) => s + cost[i][c], 0);
      let best = Infinity;
      const all = (a: number[]) => {
        if (a.length === 6) best = Math.min(best, total(a));
        else for (let c = 0; c < 3; c++) if (a.filter((x) => x === c).length < 2) all([...a, c]);
      };
      all([]);
      const got = assignBalanced(cost, 2);
      for (let c = 0; c < 3; c++) expect(got.filter((x) => x === c)).toHaveLength(2);
      expect(total(got)).toBe(best);
    }
  });
});

describe('fixSpins (AC-11)', () => {
  const turnFace = (cells: number[], f: number) => {
    const out = [...cells];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) out[f * 9 + c * 3 + (2 - r)] = cells[f * 9 + r * 3 + c];
    return out;
  };

  it('chụp nghiêng 1 hoặc 2 mặt: tự sửa đúng, hoặc không sửa; không bao giờ trả về cube không hợp lệ', () => {
    let fixed = 0;
    let right = 0;
    let slow = 0;
    for (let n = 0; n < 150; n++) {
      const cells = scramble();
      let bad = turnFace(cells, n % 6);
      if (n % 2) bad = turnFace(turnFace(bad, (n + 2) % 6), (n + 2) % 6);
      const t0 = performance.now();
      const r = fixSpins(bad);
      slow = Math.max(slow, performance.now() - t0);
      if (!r) continue;
      fixed++;
      expect(validateFacelets(r.cells).ok).toBe(true);
      if (r.cells.join() === cells.join()) right++;
    }
    console.info(`fixSpins: sửa ${fixed}/150, đúng ${right}, chậm nhất ${slow.toFixed(0)} ms`);
    expect(right / fixed).toBeGreaterThan(0.95);
    expect(fixed).toBeGreaterThan(75);
  });

  it('cube hợp lệ hoặc sai màu: không đụng tới', () => {
    const cells = scramble();
    expect(fixSpins(cells)).toBeNull();
    expect(fixSpins(cells.map((c, i) => (i === 0 ? (c + 1) % 6 : c)))).toBeNull();
  });
});
