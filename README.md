# Matsuko Editor Lite

Matsuko Editor のブラウザ版を、Cloudflare Pages で公開するためのリポジトリです。

- `index.html`：ブラウザ版の本体（1 枚の HTML）。**自動で更新されるので、直接編集しません**（画面を変えるときは元のリポジトリの `apps/editor/src/ui/` を直します）
- `.github/workflows/sync.yml`：15 分ごとに、元のリポジトリ（Yahibo-Matsuko）のブラウザ版 `src/matsuko-editor.html` を取ってきて、変わっていれば `index.html` を更新して push します。すぐ反映したいときは、GitHub の Actions →「Sync from Yahibo-Matsuko」→「Run workflow」。取ってくる元のブランチは、このファイルの `SRC_BRANCH` で決めます
- `scripts/wrap.mjs`：Artifact 用の断片を、ふつうの Web ページの形にする（PWA の設定とホーム画面のアイコンも付ける）
- `manifest.webmanifest`・`*.png`：ホーム画面に追加したときの名前とアイコン（元の画像は Yahibo-Matsuko の `apps/editor/icon-src/`、作り直したら `apps/editor/public-web/` からここへ写す）
- `_headers`：Cloudflare Pages の設定。`index.html` を毎回確かめに行くようにして、更新がすぐ届くようにしています

## Cloudflare Pages の設定

| 項目 | 値 |
| --- | --- |
| Production branch | `main` |
| Framework preset | None |
| Build command | （空欄） |
| Build output directory | `/` |

作ったプロジェクトやファイルは、開いたブラウザの中（localStorage など）に保存されます。サーバーには送られません。
