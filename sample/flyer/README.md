# A4チラシ

`sample/` で依存関係を導入し、以下を実行します。

```sh
npm run dev:flyer
npm run export:flyer
```

プレビューは `http://127.0.0.1:4174`。画面上の「印刷する」でも印刷できます。書き出し処理は別のローカルサーバーを起動・終了するため、プレビューの事前起動は不要です。

- [A4 PDF](output/ai-guide.pdf)
- [確認用PNG](output/ai-guide.png)

編集先は `src/main.tsx`（構成）、`src/copy.ts`（紙面用短縮原稿）、`src/style.css`（mm・pt）。Chromiumの検出・導入方法は [全体README](../README.md) を参照してください。

出力後はPDFを実寸で開き、文字と端の欠けを確認します。Webの配布ファイルも更新する場合は `sample/` で `npm run sync:downloads` の後、Webを再ビルドします。[仕様](spec.md)・[設計](design.md) を合わせて更新してください。
