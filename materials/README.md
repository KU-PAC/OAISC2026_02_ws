# OAI SC 第2回ワークショップ 講義スライド

「AIと作るWebデザイン入門」の講師用ウェブスライドです。全41 Scene、111 Step。企画書の順序に沿って、Webの仕組みから設計・実装・改善までを説明します。

## 起動

Node.js 22.12以上（動作確認：24.19.0）とnpmを使用します。リポジトリのルートではなく、`materials/` で実行してください。

```sh
cd materials
npm ci
npm run dev
```

ターミナルに表示されたLocalのURLをブラウザで開きます。最初のページの最初の段階を直接表示します。開発サーバーの停止はCtrl+Cです。

## 操作

| 操作              | 動作                                          |
| ----------------- | --------------------------------------------- |
| 右矢印キー / 次へ | 次のStepへ。最後のStepから次のSceneのStep 0へ |
| 左矢印キー / 前へ | 前のStepへ。Step 0から前のSceneの最後のStepへ |
| 全画面            | ブラウザ標準の全画面表示を切り替える          |
| 操作方法          | 操作説明を開く。Escまたは閉じるで終了         |

最初より前・最後より後には移動しません。1920×1080のキャンバス全体をウィンドウに合わせて等比拡大縮小し、余剰部分は黒く表示します。スクロールは無効です。ページ下部に現在の段階・進行状況・ページ番号を表示します。

OSの動きを減らす設定に対応しています。図解の進行は現在のStepに基づき、前後移動で同じ状態を再現します。説明用のメニューやボタンは、発表者の段階操作で変化する模型です。参考資料のリンクと発表用コントロールは実際に操作できます。

## ビルド・オフライン発表

```sh
npm run build
npm run preview
```

`dist/` にHTML・CSS・JavaScriptを生成します。生成したファイルはローカルHTTPサーバーで配信してください。`index.html` のダブルクリック（file URL）は対象外です。

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

ブラウザで `http://127.0.0.1:8080` を開きます。ビルド済みファイルの発表には外部ネットワーク・API・CDNを使いません。初回のパッケージ導入には通信が必要です。フォントはOS内の日本語フォントを使うため、端末ごとに字形が変わる場合があります。参考資料リンクを開く場合のみ外部通信が必要です。

ネット接続のない会場では、事前に `npm ci` とビルドを済ませ、使用端末で表示を確認してください。

## 講義構成

| ページ | 内容               | 主な視覚表現                                                                                |
| ------ | ------------------ | ------------------------------------------------------------------------------------------- |
| 01–03  | 導入・到達点・進行 | 設計書から画面への接続、カウント、時間配分例の棒グラフ                                      |
| 04–10  | Webの仕組み        | HTML/CSS/JSの段階表示、URL分解、通信のSVG、描画工程、ローカル配信、開発者ツールの模型       |
| 11–18  | 開発環境           | 技術の役割、開発とビルド、部品の階層、Props、Stateの開閉、TSX、作業ファイル、人間とAIの担当 |
| 19–27  | 設計とデザイン     | 設計書、具体的な要件、文字の階層、整列、トークンの変更、画面幅への対応、素材、改善サイクル  |
| 28–31  | 他媒体への応用     | 共通情報の分岐、PPTXとの違い、A4紙面、動画の時間軸                                          |
| 32–39  | 制作実習           | 手順・範囲・指示例・確認観点・不具合の伝え方・保存                                          |
| 40–41  | 振り返り・参考資料 | 学習内容の整理、公式ドキュメントへのリンク                                                  |

開催時間・開催日・会場などは未確定のため記載していません。90分の配分は企画書にある例として明記しました。イベント情報・時間・画面の例は、実在する開催情報ではありません。初心者を対象とした標準の講義構成を用意しており、当日の時間に応じた講義範囲の調整は講師が行います。

応用の章は制作手法の説明であり、PPTX/PDF/MP4の出力機能や参加者向けスターターはこのアプリには含みません。参加者が編集するデモの配置先は、企画どおり `sample/` です。

## 編集

```text
materials/
├── src/
│   ├── engine/             # 表示領域・進行・キー操作
│   │   ├── navigation.mjs  # 前後移動の純粋関数
│   │   ├── useNavigation.ts
│   │   ├── Stage.tsx
│   │   ├── Presentation.tsx
│   │   └── types.ts
│   ├── components/Slide.tsx # 本文・図解に使う小さな共通部品
│   ├── scenes/             # 実際の講義本文と図解
│   │   ├── Opening.tsx
│   │   ├── Web.tsx
│   │   ├── Development.tsx
│   │   ├── Design.tsx
│   │   ├── Applications.tsx
│   │   ├── Workshop.tsx
│   │   └── index.ts        # 順番・Step名・登録
│   └── index.css           # 共通デザインと各図解のスタイル
├── tests/
├── public/favicon.svg
├── design.md
└── package.json
```

講義全体を1つのアプリとしてまとめ、通信・インフラとフロントエンドで同じ進行エンジンを共有します。既存の `frontend/` と `infra/` は空のまま保持しています。

本文の編集は `src/scenes/` の各コンポーネントで行います。新しいSceneは `({ step }: SceneProps)` を受け取るコンポーネントを作り、`src/scenes/index.ts` に登録します。`steps` の配列長がStep数です。エンジンの変更は不要です。アニメーションは `step` から表示状態を導出し、タイマーで講義を自動進行させないでください。

## 検証

```sh
npm test
npm run build
```

`npm test` はStep優先の前後移動、1 StepのScene、境界、連続操作を確認します。

ブラウザ検証は、別のターミナルで `npm run preview -- --port 4173` を起動してから実行します。

```sh
npm run test:browser
```

ブラウザは標準で `/usr/bin/google-chrome` を使います。別の場所にある場合は `CHROME_PATH`、配信URLを変える場合は `SLIDES_URL` を指定します。

全Scene・Step、前後移動、連続キー入力、ボタン操作、操作説明、全画面切り替え、通常のアニメーションと状態復元、16:9の縮小、画面サイズ変更、外部リクエスト、オフラインでのページ操作、JavaScriptエラー、要素のはみ出しを確認し、`test-results/` に最終Stepの画像とJSONレポートを出力します。初期表示から外部ホストを遮断した検証も行います。

## 参照

構成・対象・技術要件は、[ワークショップ企画書](../docs/woekshop.md)、[プレゼンツール構想](../docs/presentation_tool.md)、[プロジェクトREADME](../readme.md)に基づきます。

技術説明の確認先：

- [React：Props](https://react.dev/learn/passing-props-to-a-component)、[State](https://react.dev/learn/state-a-components-memory)
- [Vite：開発とビルド](https://vite.dev/guide/)
- [Motion：Reactのアニメーション](https://motion.dev/docs/react-animation)
- [MDN：Web開発の学習](https://developer.mozilla.org/ja/docs/Learn_web_development)
- [PptxGenJS](https://gitbrent.github.io/PptxGenJS/)、[Playwright](https://playwright.dev/docs/intro)、[Remotion](https://www.remotion.dev/docs/)
