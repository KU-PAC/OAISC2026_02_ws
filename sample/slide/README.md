# 編集可能なPowerPoint

`sample/` で以下を実行します。

```sh
npm run export:slide
```

- [本編5枚のPPTX](output/ai-guide.pptx)
- [出典と掲載条件](output/sources.md)

編集するソースは `src/generate.ts`。共通のタイトル・手順・数値は `../shared/content.ts`、色は `../shared/tokens.ts` を参照します。文字・図形・矢印・棒グラフをPowerPoint上でも編集できます。グラフには数値を持つワークブックを埋め込みます。

フォントは `Noto Sans CJK JP` を指定します。表示端末に同フォントを入れるか、PowerPoint上で使用する日本語フォントに置き換えて文字切れを確認してください。利用端末での編集結果を継続して使う場合は、再生成による上書きを避けるため別名保存します。

全体テストでは5枚、ネイティブ要素、グラフデータ、寸法を確認します。ノートにも原典・前提・参照先を記録しています。[仕様](spec.md)・[設計](design.md)・[全体README](../README.md) を参照してください。
