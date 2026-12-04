# 約15秒の動画

`sample/` で以下を実行します。

```sh
npm run dev:video
npm run export:video
```

編集・プレビューは `http://localhost:4175` のRemotion Studio。`StudentAIGuide` を選択し、任意のフレームで確認できます。書き出しはプレビューサーバーの事前起動なしで実行できます。

- [MP4](output/ai-guide.mp4)
- [添付説明文](output/description.md)
- 確認用PNG：`output/frame-45.png`・`frame-135.png`・`frame-225.png`・`frame-315.png`・`frame-405.png`

構成・時間・動きは `src/Video.tsx`、共通原稿は `../shared/content.ts`、出力処理は `scripts/render.ts`。Chromiumの導入・指定は [全体README](../README.md) を参照してください。初回はバンドル生成に少し時間がかかります。

映像は無音・1920×1080・30fps・15秒・H.264です。MP4だけでなく添付説明文も一緒に配布してください。Remotionの利用には [公式ライセンス](https://www.remotion.dev/license) が適用されます。[仕様](spec.md)・[設計](design.md) に原稿の要約方針を記録しています。
