/**
 * Phần chạy trên trình duyệt của hộp thoại "Tự tạo trường hợp này" (002, T3, mockup M13).
 * Một <dialog id="selfmake"> cho mỗi trang; mọi nút `[data-selfmake]` dùng chung.
 * Hình sau từng nước vẽ ngay trên trình duyệt bằng CubeModel + isoDiagram (không tải Three.js).
 */
import { CubeModel } from '../cube/model';
import { formatMove } from '../cube/notation';
import { isoDiagram } from './cube-diagram';
import { describeMove, setupMoves } from './self-setup';

const fill = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? `{${k}}`));

let mounted = false;

export function mountSelfSetup() {
  if (mounted) return;
  const found = document.getElementById('selfmake') as HTMLDialogElement | null;
  if (!found) return;
  const dlg: HTMLDialogElement = found;
  mounted = true;
  const dict = JSON.parse(dlg.dataset.i18n ?? '{}') as Record<string, string>;
  const tr = (k: string) => dict[k] ?? k;
  const $ = <T extends Element = HTMLElement>(sel: string) => dlg.querySelector<T>(sel)!;

  const lead = $('[data-sm-lead]');
  const list = $<HTMLOListElement>('[data-sm-list]');
  const pic = $('[data-sm-pic]');
  const cap = $('[data-sm-cap]');
  const bar = $('[data-sm-bar]');
  const holdPic = $('[data-sm-hold-pic]');
  const stepsBody = $('[data-sm-steps]');
  const doneBody = $('[data-sm-done]');
  const footSteps = $('[data-sm-foot-steps]');
  const footDone = $('[data-sm-foot-done]');
  const prev = $<HTMLButtonElement>('[data-sm-prev]');
  const next = $<HTMLButtonElement>('[data-sm-next]');
  const doneText = $('[data-sm-done-text]');
  const donePic = $('[data-sm-done-pic]');

  let opener: HTMLElement | null = null;
  let alg = '';
  let tokens: string[] = [];
  let pics: string[] = [];
  let idx = 0;

  function show(i: number) {
    idx = i;
    const done = i >= tokens.length;
    stepsBody.hidden = done;
    footSteps.hidden = done;
    doneBody.hidden = !done;
    footDone.hidden = !done;
    if (done) {
      donePic.innerHTML = pics[pics.length - 1];
      $<HTMLButtonElement>('[data-sm-practice]').focus();
      return;
    }
    [...list.children].forEach((li, k) => {
      li.classList.toggle('done', k < i);
      li.classList.toggle('cur', k === i);
      if (k === i) li.setAttribute('aria-current', 'step');
      else li.removeAttribute('aria-current');
    });
    list.children[i]?.scrollIntoView({ block: 'nearest' });
    pic.innerHTML = pics[i + 1];
    cap.textContent = fill(tr('selfmake.after'), { i: i + 1, count: tokens.length, move: tokens[i] });
    bar.style.width = `${((i + 1) / tokens.length) * 100}%`;
    prev.disabled = i === 0;
  }

  function open(btn: HTMLElement) {
    const host = btn.closest<HTMLElement>('.alg-player');
    const src = btn.dataset.alg !== undefined ? btn.dataset : (host?.dataset ?? {});
    const n = Number(src.size ?? 3);
    alg = src.alg ?? '';
    let moves;
    try {
      moves = setupMoves(alg, src.setup || undefined, n);
    } catch {
      return;
    }
    if (!moves.length) return;
    opener = btn;
    tokens = moves.map((m) => formatMove(m, n));
    const cube = new CubeModel(n);
    pics = [isoDiagram(cube)];
    for (const m of moves) pics.push(isoDiagram(cube.apply(m)));
    holdPic.innerHTML = pics[0];
    lead.textContent = fill(tr('selfmake.lead'), { count: tokens.length, alg });
    doneText.textContent = fill(tr('selfmake.done.text'), { alg });
    list.replaceChildren(
      ...tokens.map((tok, k) => {
        const d = describeMove(tok, tr);
        const li = document.createElement('li');
        const num = document.createElement('span');
        num.className = 'n';
        num.textContent = String(k + 1);
        const key = document.createElement('span');
        key.className = 'k mono';
        key.textContent = tok;
        const txt = document.createElement('span');
        txt.className = 'd';
        txt.textContent = d.text;
        const hint = document.createElement('small');
        hint.textContent = d.hint;
        txt.append(hint);
        li.append(num, key, txt);
        return li;
      }),
    );
    dlg.showModal();
    show(0);
    next.focus();
  }

  function close() {
    dlg.close();
  }

  document.addEventListener('click', (e) => {
    const btn = (e.target as Element | null)?.closest<HTMLElement>('[data-selfmake]');
    if (btn) open(btn);
  });
  next.addEventListener('click', () => show(idx + 1));
  prev.addEventListener('click', () => idx > 0 && show(idx - 1));
  $('[data-sm-restart]').addEventListener('click', () => {
    show(0);
    next.focus();
  });
  for (const b of dlg.querySelectorAll('[data-sm-close]')) b.addEventListener('click', close);
  // Bấm ra ngoài hộp thoại (vùng nền) thì đóng.
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) close();
  });
  dlg.addEventListener('keydown', (e) => {
    if (doneBody.hidden === false) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      show(idx + 1);
    } else if (e.key === 'ArrowLeft' && idx > 0) {
      e.preventDefault();
      show(idx - 1);
    }
  });
  dlg.addEventListener('close', () => opener?.focus());
  $('[data-sm-practice]').addEventListener('click', () => {
    const target = opener;
    opener = null;
    close();
    const player = target?.closest<HTMLElement>('.alg-player');
    const host = player ?? target?.closest<HTMLElement>('.card') ?? target;
    host?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (player) {
      player.querySelector<HTMLButtonElement>('[data-act="reset"]')?.click();
      player.querySelector<HTMLButtonElement>('[data-act="play"]')?.focus({ preventScroll: true });
    } else target?.focus({ preventScroll: true });
  });
}
