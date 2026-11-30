# Matsuko Editor Lite

Matsuko Editor のブラウザ版を、Cloudflare Pages で公開するためのリポジトリです。

- `index.html`：ブラウザ版の本体（1 枚の HTML）。元のリポジトリ（Yahibo-Matsuko）の `apps/editor` で `npm run build:web` を実行すると `dist-pages/index.html` にできるものをそのまま置いています。**このファイルは直接編集しません**（画面を変えるときは元のリポジトリの `apps/editor/src/ui/` を直します）
- `_headers`：Cloudflare Pages の設定。`index.html` を毎回確かめに行くようにして、更新がすぐ届くようにしています

## Cloudflare Pages の設定

| 項目 | 値 |
| --- | --- |
| Production branch | `main` |
| Framework preset | None |
| Build command | （空欄） |
| Build output directory | `/` |

作ったプロジェクトやファイルは、開いたブラウザの中（localStorage など）に保存されます。サーバーには送られません。
