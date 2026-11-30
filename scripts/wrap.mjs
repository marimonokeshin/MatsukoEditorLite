// Yahibo-Matsuko の src/matsuko-editor.html（Artifact 用の断片：<title> から始まり、<style> のあとに画面と <script> が続く）を、
// ふつうの Web ページ（doctype・head・body のそろった 1 枚の HTML）にする。使い方：node scripts/wrap.mjs 断片.html 出力.html
import { readFileSync, writeFileSync } from 'node:fs';

const [src, dst] = process.argv.slice(2);
const f = readFileSync(src, 'utf8');
const i = f.indexOf('</style>');
/* 途中で切れたファイルや、別のページを置かないよう、中身を確かめる */
if (!f.startsWith('<title>') || i < 0 || !f.includes('<script type="module">') || !f.trimEnd().endsWith('</script>') || f.length < 100000) {
  throw new Error('ブラウザ版の HTML の形が想定と違うので、更新しませんでした');
}
/* ホーム画面のアイコン（iPad・iPhone）は、断片の中の data: のものを外して、このリポジトリに置いたファイルを使う。PWA の設定（manifest）も付ける */
const head = f.slice(0, i + 8).trim().replace(/<link rel="apple-touch-icon"[^>]*>\n?/, '');
const pwa = '<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">';
const body = f.slice(i + 8).trim();
const out = `<!doctype html>\n<html lang="ja">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n${head}\n${pwa}\n</head>\n<body>\n${body}\n</body>\n</html>\n`;
writeFileSync(dst, out);
console.log(`${dst}（${Math.round(out.length / 1024)} KB）`);
