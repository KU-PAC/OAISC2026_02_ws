# 60秒の研究要約動画

`sample/` で以下を実行します。

```sh
npm run dev:video
npm run export:video
```

Remotion Studioは `http://localhost:4175`。`StudentAIGuide` を選択すると、各章・任意のフレームを確認できます。

- [MP4](output/ai-guide.mp4)
- [出典・条件・構成の説明文](output/description.md)
- 代表PNG：120・360・600・780・1080・1440・1710フレーム（`output/frame-番号.png`）

構成は普及（0〜8秒）、検証知識（8〜16秒）、海外RCT（16〜30秒）、支援設計（30〜42秒）、実践モデル（42〜54秒）、評価（54〜60秒）。23秒では同じ実験の棒グラフがAIあり練習からAIなし試験へ変化します。

実装は `src/Video.tsx`、共通データと章構成は `../shared/research.ts`、出力は `scripts/render.ts`。`video/` から `node --import tsx scripts/render.ts --stills-only` で代表画面だけを先に描画できます。

無音・1920×1080・30fps・60秒・H.264。MP4と説明文を一緒に配布してください。Chromiumの導入・指定は [全体README](../README.md) を参照。Remotionには [公式ライセンス](https://www.remotion.dev/license) が適用されます。
