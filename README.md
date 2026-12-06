# Kenjitech Bio — Website

kenjitech.bio の公式サイト（静的HTML）。

## 構成

- `index.html` / `en/index.html`：トップ（日本語・英語）。プライバシーポリシーと特定商取引法に基づく表記は同じファイル内（`#privacy` / `#tokushoho`）
- `recruit/index.html`：採用情報
- `kenji/` / `kenji/en/`：個人顧問（検索に載せない設定。スタイルはページ内）
- `404.html`
- `assets/site.css` / `assets/site.js`：トップ・採用・404 の共通スタイルとスクリプト。変更したら、各HTMLの `?v=` の日付も変える

## GitHub Pages で公開する手順

1. リポジトリの **Settings → Pages** を開く
2. **Source** を「Deploy from a branch」、ブランチを `main` / `/(root)` にして保存
3. 数分後、`https://<ユーザー名>.github.io/kenjitech-bio/` で表示される

## 独自ドメイン（kenjitech.bio）をつなぐ

独自ドメインを使うときは、リポジトリ直下に `kenjitech.bio` と1行だけ書いた `CNAME` ファイルを置き、ドメイン管理画面で以下のDNSを追加する。

| 種類 | ホスト | 値 |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | `<ユーザー名>.github.io` |

反映後、Settings → Pages で **Enforce HTTPS** にチェックを入れる。

## 更新方法

HTML を編集して `main` に push すると自動で反映される。
