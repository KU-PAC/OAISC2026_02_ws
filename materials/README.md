# 講義資料：AIと作るWebデザイン入門

公開URL：https://web-design-workshop.dev.kupac.org/

2026年12月5日改訂。47ページ、125段階。左右矢印か画面下のボタンで進行します。HTML・CSS・JavaScriptの概要を5ページ目で紹介し、6〜8ページで個別に説明します。8ページの詳細ボタンは実際に開閉できます。11ページはHTML → DOM → CSSの適用・位置計算 → 描画と、JavaScriptによる変更を示す図です。

## 講義の流れ

| ページ | 内容 |
| --- | --- |
| 1〜4 | 導入・ワークショップ登録とチェックイン・到達点・構成 |
| 5〜12 | HTML・CSS・JavaScript、URL・通信、DOMと描画、ローカル配信 |
| 13〜20 | 準備 → フレームワークを使う理由 → 開発サーバー → 確認と修正 → ビルド、ファイルと担当 |
| 21〜29 | 設計書・情報設計・配色・レスポンシブ・改善 |
| 30〜34 | 4媒体の作例を閲覧、実装をGitHubで確認、ChatGPT Sites・Work・PPTXの紹介 |
| 35 | ワークショップチェックアウト・スタジオ登録とチェックイン |
| 36〜45 | クローンから始めるVS Code + Codexでの制作実習 |
| 46〜47 | 振り返り・公式資料 |

以前の開発者ツールの説明、Props・State・TSXの個別講義、媒体別の出力方法を説明していた旧29〜31ページを削除しました。作例のプレビュー画像はこのリポジトリの成果物と公開Webサイトから取得し、`public/examples/`に保存しています。

## 参加手続きのQRコードとリンク

2ページ目（タイトルの次）でワークショップの登録・チェックイン、35ページ目（制作実習の直前）でワークショップのチェックアウト・スタジオ登録・スタジオチェックインを案内します。各ページでは左から順に手続きします。登録済みの方はLuma登録を省略できます。

| タイミング | 手続き | QRコードと同じリンク |
| --- | --- | --- |
| 冒頭 | ワークショップ登録 | [Lumaで登録する](https://luma.com/mqrmqmrf) |
| 冒頭 | ワークショップチェックイン | [フォームを開く](https://bit.ly/oaisc-check-in) |
| 制作実習の開始時 | ワークショップチェックアウト | [フォームを開く](https://bit.ly/oaisc-check-out) |
| 制作実習の開始時 | スタジオ登録 | [Lumaで登録する](https://luma.com/qw1f43d2) |
| 制作実習の開始時 | スタジオチェックイン | [フォームを開く](https://bit.ly/oaisc-studio-sessions) |

提供された`QRコード/`の5画像を`public/qr/`に同梱し、QR部分を投影用に大きく表示します。QR画像と下の操作ラベル・URLはクリックでき、同じURLを新しいタブで開きます。リンク先は元画像のQRコードを読み取って設定しています。

## 実習の前提と操作

Git、Node.js 22.12以上、VS Code、OpenAIのCodex拡張機能と認証を準備します。

```sh
git clone https://github.com/KU-PAC/OAISC2026_02_ws.git
cd OAISC2026_02_ws
code .
```

`code`が使えない場合はVS Codeの「ファイル」→「フォルダーを開く」で同フォルダを選択。以後はリポジトリのルートを開きます。「ターミナル」→「新しいターミナル」で起動します。

```sh
cd sample
npm ci
npm run dev
```

Local欄のURL（標準は `http://127.0.0.1:4173/`）をブラウザで開き、ターミナルは起動したままにします。Codexパネルで設計を相談し、`sample/website/design.md`、`src/main.tsx`、`src/style.css`を中心に改修します。ファイルのパスと依頼例は40〜41ページを参照してください。

確認時はブラウザの幅を変え、リンクやボタン、Tab操作を試します。改善を一度以上行い、設計書も更新します。最後はdevをCtrl+Cで停止し、新しいターミナルをルートから開いて実行します。

```sh
npm --prefix sample run build
npm --prefix sample run preview -w @ai-guide/website
# LocalのURLで確認後、Ctrl+C
git status --short
git diff -- sample/website/
```

VS Codeの「ファイル」→「すべて保存」とソース管理の差分で確認します。

## 講師による作例の実演

31ページで[公開サイト](https://student-ai-guide.dev.kupac.org/)に移り、Webの操作、末尾の動画再生、PDFとPPTXのダウンロードを確認します。32ページの各リンクで、GitHubの実装を開きます。

34ページでは、ユーザー提供の[ChatGPT Sites作例](https://student-ai-learning-review-jp.belovedmonk6.chatgpt.site/)と[PPTX作例](https://docs.google.com/presentation/d/100vvARO1qsVfwiNCYxVxYjaQfuNPDk6-/edit?usp=sharing&ouid=106833457352821208060&rtpof=true&sd=true)を開きます。PPTXは6枚の本文・図解・出典を確認済みです。ChatGPT Sitesの作例は外部取得で401になったため、閲覧可能なアカウントで講師が事前に開いておきます。共有設定は変更していません。

ChatGPTの紹介は2026年12月5日に公式の[Sites](https://learn.chatgpt.com/docs/sites)、[Work](https://learn.chatgpt.com/docs/get-started-with-work)、[ファイル制作](https://learn.chatgpt.com/docs/artifacts-viewer)で確認。資料を添付し、目的・構成・編集可能な出力・検証条件を指定する制作方法を説明します。資料制作にはWorkを推奨しています。

## 講義アプリの起動・検証・公開

リポジトリのルートから：

```sh
npm --prefix materials ci
npm --prefix materials run dev
npm --prefix materials run build
npm --prefix materials test
# 別ターミナルでpreviewを起動してからブラウザテスト
npm --prefix materials run preview -- --port 4180
# 別ターミナル
SLIDES_URL=http://127.0.0.1:4180 npm --prefix materials run test:browser
```

ブラウザテストでは全ページ・段階の往復、連続キー、画面サイズ変更、JavaScriptの実操作、外部通信なしでの表示、はみ出しを検証します。結果とスクリーンショットは`test-results/`に出力します。

公開は[infra/README.md](infra/README.md)に従い、`deploy.mjs --execute --site=materials`で講義だけを更新します。
