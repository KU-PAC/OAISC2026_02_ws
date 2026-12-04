import { bundle } from '@remotion/bundler';
import { renderMedia, renderStill, selectComposition } from '@remotion/renderer';
import { fileURLToPath } from 'node:url';
import { mkdir, writeFile } from 'node:fs/promises';
import { browserPath } from '../../scripts/browser.ts';
import { guide, steps } from '@ai-guide/shared/content';

const out = fileURLToPath(new URL('../output/', import.meta.url));
await mkdir(out, { recursive: true });
const serveUrl = await bundle({ entryPoint: fileURLToPath(new URL('../src/index.ts',import.meta.url)), onProgress: p=>{if(p===100) console.log('Video bundle ready');} });
const browserExecutable = browserPath() ?? null;
const chromiumOptions = { disableWebSecurity: false };
const composition = await selectComposition({ serveUrl, id:'StudentAIGuide', browserExecutable, chromiumOptions });
await renderMedia({ serveUrl, composition, codec:'h264', pixelFormat:'yuv420p', crf:20, concurrency:2, outputLocation:`${out}/ai-guide.mp4`, browserExecutable, chromiumOptions, onProgress:({progress})=>{if(progress===1) console.log('450 video frames rendered');} });
for (const frame of [45,135,225,315,405]) {
  await renderStill({serveUrl,composition,frame,output:`${out}/frame-${frame}.png`,browserExecutable,chromiumOptions});
}
const description = `# ${guide.title}\n\n生成AIを使った後、自分で説明できますか。元レポートの6手順を「自分で考える → AIと検討する → 確かめて自分で説明する」に要約した15秒の動画です。原典で確かめ、自分で修正し、AIなしで再現します。授業等のルールを優先し、指定に応じて利用を開示してください。学習効果を保証する手法ではありません。詳細ガイドは配布資料を参照してください。\n\n## 元の6手順\n\n${steps.map(s=>`${s.id}. ${s.title}`).join('\n')}\n\n参照元：[元レポート](../../references/deep-research-report.md)\n詳細ガイド：sample/website/README.md の起動手順を参照。\n\n無音／1920×1080／30fps／15秒／H.264。\n`;
await writeFile(`${out}/description.md`,description);
console.log(`Video, representative frames and description generated in ${out}`);
