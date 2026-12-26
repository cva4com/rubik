/**
 * Ghi bản dịch do Claude dịch ngay trong chat (không cần ANTHROPIC_API_KEY) vào repo, đúng định dạng của
 * `npm run translate`: kiểm tra biến / code / link còn nguyên, ghi mã băm để `i18n:check` không báo lỗi thời.
 * Công cụ này không nằm trong web và không chạy trong CI.
 *
 *   npx tsx docs/tools/apply-translations.ts ui <thư-mục> --model claude-sonnet-5-6
 *     <thư-mục>/<lang>.json      chỉ gồm khóa mới / khóa sửa. Khóa phải có sẵn trong src/i18n/ui/en.json.
 *
 *   npx tsx docs/tools/apply-translations.ts content <thư-mục> --model claude-sonnet-5-6
 *     <thư-mục>/<lang>/<collection>/<đường-dẫn như bản en>.md(x)   frontmatter chỉ cần trường được dịch.
 *
 * Thêm --dry-run để chỉ kiểm tra. Có một lỗi bất kỳ thì không ghi file nào.
 * Bản dịch luôn được ghi là chưa duyệt (reviewed: false).
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import {
  TARGET_LOCALES,
  hashText,
  interpolationVars,
  listContentSources,
  parseDoc,
  pickTranslatableFields,
  protect,
  stringifyDoc,
  targetPath,
} from '../../scripts/i18n/core';
import { readUi, readUiMeta, writeUi, writeUiMeta, type UiDict } from '../../scripts/i18n/ui';
import type { Locale } from '../../src/i18n/locales';

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { model: { type: 'string' }, 'dry-run': { type: 'boolean', default: false } },
});
const [mode, dirArg] = positionals;
if ((mode !== 'ui' && mode !== 'content') || !dirArg || !existsSync(dirArg) || !values.model) {
  console.error(
    'Cách dùng: npx tsx docs/tools/apply-translations.ts <ui|content> <thư-mục> --model <tên-model> [--dry-run]',
  );
  process.exit(2);
}
const root = process.cwd();
const dir = resolve(dirArg);
const model = values.model;
const today = new Date().toISOString().slice(0, 10);
const errors: string[] = [];
const writes: (() => void)[] = [];
const sorted = (list: readonly string[]) => [...list].sort().join('\n');

const unknown = readdirSync(dir).filter(
  (n) => !(TARGET_LOCALES as readonly string[]).includes(n.replace(/\.json$/, '')),
);
for (const name of unknown) errors.push(`${name}: không phải mã ngôn ngữ đích`);

if (mode === 'ui') {
  const en = readUi(root, 'en');
  for (const locale of TARGET_LOCALES) {
    const file = join(dir, `${locale}.json`);
    if (!existsSync(file)) continue;
    const add = JSON.parse(readFileSync(file, 'utf8')) as UiDict;
    const dict = readUi(root, locale);
    const meta = readUiMeta(root, locale);
    for (const [key, value] of Object.entries(add)) {
      const source = en[key];
      if (source === undefined) errors.push(`${locale}: khóa lạ "${key}"`);
      else if (typeof value !== 'string' || !value.trim()) errors.push(`${locale}: "${key}" trống`);
      else if (sorted(interpolationVars(value)) !== sorted(interpolationVars(source)))
        errors.push(`${locale}: "${key}" sai biến {…}`);
      else {
        dict[key] = value;
        // Chuỗi giao diện tiếng Việt từ trước tới nay không gắn nhãn máy dịch.
        meta.keys[key] = { hash: hashText(source), machine: locale !== 'vi', reviewed: false };
      }
    }
    if (locale !== 'vi') Object.assign(meta, { model, translatedAt: today });
    writes.push(() => {
      writeUi(root, locale, dict, en);
      writeUiMeta(root, locale, meta);
      console.log(`✔ ui ${locale}: ${Object.keys(add).length} khóa`);
    });
  }
} else {
  for (const locale of TARGET_LOCALES as readonly Locale[]) {
    for (const source of listContentSources(root)) {
      const file = join(dir, locale, source.collection, ...source.rel.split('/'));
      if (!existsSync(file)) continue;
      const label = `${locale}/${source.collection}/${source.rel}`;
      const text = readFileSync(source.path, 'utf8');
      const en = parseDoc(text);
      const draft = parseDoc(readFileSync(file, 'utf8'));
      const fields: Record<string, unknown> = {};
      for (const key of Object.keys(pickTranslatableFields(en.data))) {
        if (typeof draft.data[key] === 'string' && draft.data[key].trim()) fields[key] = draft.data[key];
        else errors.push(`${label}: thiếu trường "${key}"`);
      }
      // Code, thẻ <AlgPlayer>, biểu thức {…} và địa chỉ link phải giống hệt bản tiếng Anh.
      if (sorted(protect(draft.body).tokens) !== sorted(protect(en.body).tokens))
        errors.push(`${label}: code, thẻ hoặc link khác bản tiếng Anh`);
      const data: Record<string, unknown> = { ...en.data, ...fields };
      data.i18n = {
        source: 'en',
        sourceHash: hashText(text),
        machine: true,
        reviewed: false,
        translatedAt: today,
        model,
      };
      const target = targetPath(root, source, locale);
      writes.push(() => {
        mkdirSync(dirname(target), { recursive: true });
        writeFileSync(target, stringifyDoc(data, draft.body), 'utf8');
        console.log(`✔ ${label}`);
      });
    }
  }
}

if (writes.length === 0) errors.push('không tìm thấy file bản dịch nào đúng tên');
if (errors.length > 0) {
  for (const e of errors) console.error(`✘ ${e}`);
  console.error(`${errors.length} lỗi, chưa ghi file nào.`);
  process.exit(1);
}
if (values['dry-run']) console.log(`Kiểm tra xong, ${writes.length} file hợp lệ (chưa ghi).`);
else for (const write of writes) write();
