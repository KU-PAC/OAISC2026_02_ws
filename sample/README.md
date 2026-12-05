# 大学生のための生成AI活用ガイド：4媒体の作例

同じ原稿・手順・配色を使ったWebサイト、編集可能なPowerPoint、A4研究ブリーフ、60秒研究要約動画です。ブラウザスライド・SNS画像は制作対象に含めません。

公開版：[大学生の生成AI利用と学習成果](https://student-ai-guide.dev.kupac.org)。AWSでの更新手順は [公開用README](../materials/infra/README.md) を参照してください。

今回の編集・図解・媒体別の工夫は [制作テクニック](../docs/production-techniques.md) にまとめています。[ブラウザ版ChatGPTでの再現手順](../docs/chatgpt-reproduction/README.md) には、共通design.mdとレポートの2ファイルを添付して使える [Web用プロンプト](../docs/chatgpt-reproduction/website-prompt.md) と [PPTX用プロンプト](../docs/chatgpt-reproduction/slides-prompt.md) を用意しています。

## 起動

Node.js 22.12以上とnpmを使用します。検証環境はLinux、Node.js 24.19.0、npm 11.17.0です。

```sh
cd sample
npm ci
npm run dev
```

`npm run dev` は `website/vite.config.ts` を指定してWebサイトの作例を起動し、`http://127.0.0.1:4173` をブラウザで開きます。自動で開かない場合は、このURLへアクセスしてください。教材用の `materials/` の開発サーバー（通常ポート5173）とは別のURLです。終了はCtrl+Cです。依存関係の導入後、Webの表示に外部API・外部フォント配信は必要ありません。

| 操作 | `sample/` から実行するコマンド |
| --- | --- |
| Webサイト | `npm run dev` |
| A4紙面のプレビュー | `npm run dev:flyer`（ポート4174） |
| 動画の編集・プレビュー | `npm run dev:video`（Remotion Studio、ポート4175） |
| TypeScriptの確認 | `npm run check` |
| Web・チラシの静的ビルド | `npm run build` |
| PPTX生成 | `npm run export:slide` |
| PPTXの描画プレビュー（LibreOffice・Poppler・FFmpegが必要） | `npm run preview -w @ai-guide/slide` |
| PDF・PNG生成 | `npm run export:flyer` |
| MP4・確認用フレーム・説明文生成 | `npm run export:video` |
| 全媒体を再生成し、Webの配布ファイルも更新 | `npm run export` |
| 生成済みファイルをWebの配布先へコピー | `npm run sync:downloads` |
| ブラウザ・実ファイルの検証 | `npm test` |

PDF・動画の生成にはChromiumが必要です。インストール済みChromeを検出できない場合は `npx playwright install chromium` を実行します。別のChromeを指定する場合は `CHROME_PATH` に実行ファイルの絶対パスを設定してください。Remotionは同じブラウザを利用します。

## 作例と成果物

| 媒体 | 内容・技術 | 生成物 |
| --- | --- | --- |
| [Webサイト](website/README.md) | React・Vite・CSS・SVG。国内調査・実験研究・統合解釈・実践と評価。補足作例・質問例コピー・動画と成果物の配布 | `website/dist/` |
| [PowerPoint](slide/README.md) | PptxGenJS。本編5枚＋文献付録1枚。国内2グラフ・実験の効果とCI・機序図・実践と評価 | [ai-guide.pptx](slide/output/ai-guide.pptx) |
| [A4研究ブリーフ](flyer/README.md) | React・CSS・Playwright。A4縦・片面。3点の数値図・代替／補完の比較表・実践と評価 | [PDF](flyer/output/ai-guide.pdf)、[PNG](flyer/output/ai-guide.png) |
| [動画](video/README.md) | React・Remotion。1920×1080、30fps、60秒、無音。普及から検証技能・実験・支援設計・実践と評価へ | [MP4](video/output/ai-guide.mp4)、[説明文](video/output/description.md) |

各 `output/` とWebの `public/downloads/` は作例として保存します。`dist/`・`node_modules/`・`test-results/` はGit管理外です。公開URLは未設定で、PPTX・紙面・動画では詳細ガイドを同梱の配布資料から参照します。

Webのダウンロード用ファイルは作例として同梱しています。原稿や配色を変更した場合は `npm run export` で生成し直してください。`npm run build` だけではPDF・PPTX・MP4は更新されません。

## 原稿と共通情報の編集

- [編集方針](references/content.md)：媒体横断の意味と出典の扱い。
- [原典確認記録](references/sources.md)：数値の確認状況と掲載判断。
- `shared/content.ts`：共通タイトル、6手順、用途、確認事項、数値・出典、説明用作例、工程の担当・記録、評価軸。
- `shared/research.ts`：原典照合済みの知識・実験データ、研究条件・文献・動画の章構成。
- `shared/figures.tsx`：利用経験率・知識・推定効果と信頼区間のSVG図。
- `shared/tokens.ts`：配色とフォント。Web・紙面・動画に同じ色を使い、PPTX用に16進数へ変換。
- 各媒体の `spec.md`：掲載内容と分量。
- 各媒体の `design.md`：実際の寸法・文字・出力・検証方針。

例えば、共通タイトルや主色を変更して `npm run export` を実行すると、4媒体とWebの配布ファイルに反映されます。媒体別の短縮原稿・配置はそれぞれのフォルダで編集します。生成物を直接直すと再生成で上書きされるため、継続する変更はソースに反映してください。

## 検証

`npm run build` → `npm run export` → `npm test` の順で確認できます。テストでは、ビルド済みWebの320・390・768・1440px表示、コピー成功と失敗時の代替操作、アンカー、作例の原典確認・修正・初稿への復帰とキーボード操作、動画ポスター、元レポート、最新出力とダウンロードの一致、外部通信なしでの表示を確認します。

出力確認には `python3`、Popplerの `pdfinfo`・`pdftotext`、FFmpegの `ffprobe` を使用します。PPTXのOpenXMLを開き、6枚・ネイティブ文字／図形・2グラフと埋め込みワークブックを確認します。PDFはA4・1ページと6手順・図表数値・CIラベルの抽出、MP4はH.264・30fps・1800フレーム・60秒を確認します。結果は `test-results/report.json`、Webのスクリーンショットは同じフォルダに出力します。

PowerPointでの見え方・文字編集は利用する端末でも確認してください。日本語フォントの差で折り返しが変わる場合があります。

## 素材・依存関係

写真・生成画像・音源は使用せず、文字、CSS、SVG、PowerPointのネイティブ要素で構成しています。Web・紙面・動画の日本語フォントは `@fontsource/noto-sans-jp` の400・700を同梱します。ライセンスは [SIL OFL 1.1](shared/assets/OFL-NotoSansJP.txt) です。PPTXは端末側の `Noto Sans CJK JP` を指定し、フォント自体は埋め込みません。

Remotionの利用・配布には [公式ライセンス](https://www.remotion.dev/license) が適用されます。依存関係はロックファイルで固定し、間接依存の `ws`・`image-size`・`esbuild` は修正版を `overrides` で指定しています。

研究発表への改訂では、元レポートの「普及→検証知識→即時成果と独立遂行→代替／補完→実践と評価」を媒体別に再構成しています。[原典確認と判断](references/sources.md)、[design.mdとの対応](references/content.md) を参照してください。
