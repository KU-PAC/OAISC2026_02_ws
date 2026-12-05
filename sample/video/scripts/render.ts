import { bundle } from '@remotion/bundler';
import { renderMedia, renderStill, selectComposition } from '@remotion/renderer';
import { fileURLToPath } from 'node:url';
import { mkdir, writeFile, readdir, unlink } from 'node:fs/promises';
import { browserPath } from '../../scripts/browser.ts';
import { guide, steps, adoptionNote } from '@ai-guide/shared/content';
import { research, videoConfig as config, references, gapNote, effectNote } from '@ai-guide/shared/research';

const out=fileURLToPath(new URL('../output/',import.meta.url));
await mkdir(out,{recursive:true});
const serveUrl=await bundle({entryPoint:fileURLToPath(new URL('../src/index.ts',import.meta.url))});
const browserExecutable=browserPath()??null;
const chromiumOptions={disableWebSecurity:false};
const composition=await selectComposition({serveUrl,id:'StudentAIGuide',browserExecutable,chromiumOptions});
// Render stills first so every scene can be reviewed before an expensive media render.
for(const frame of config.stills)await renderStill({serveUrl,composition,frame,output:`${out}/frame-${frame}.png`,browserExecutable,chromiumOptions});
if(!process.argv.includes('--stills-only')) {
  let reported=-1;
  await renderMedia({serveUrl,composition,codec:'h264',pixelFormat:'yuv420p',crf:20,concurrency:2,outputLocation:`${out}/ai-guide.mp4`,browserExecutable,chromiumOptions,onProgress:({progress})=>{
    const bucket=Math.floor(progress*10);if(bucket>reported){reported=bucket;console.log(`Video rendering: ${bucket*10}%`);}
  }});
  for(const name of await readdir(out))if(/^frame-\d+\.png$/.test(name)&&!config.stills.some(f=>name===`frame-${f}.png`))await unlink(`${out}/${name}`);
}
const description=`# ${research.title}\n\n${research.scope}\n\n研究上の問い：${research.question}\n\n国内の普及と検証知識、海外RCTでのAI使用中・使用後の評価、代替／補完の解釈、実践モデルと評価設計をつなぐ60秒の研究要約です。高校数学のRCTと大学物理の研究は対象・支援設計・比較条件が異なります。\n\n## 構成\n\n${config.chapters.map(b=>`- ${b.from/config.fps}〜${b.to/config.fps}秒：${b.label}。${b.subtitle}`).join('\n')}\n\n## 図表の出典と条件\n\n${adoptionNote}\n\n${gapNote}\n\n${effectNote}\n\n${references.map(r=>`- [${r.id}] [${r.title}](${r.url})：${r.detail}`).join('\n')}\n\n${research.limitation}\n\n## 実践提案\n\n${steps.map(s=>`${s.id}. ${s.title}`).join('\n')}\n\n${research.proposal}\n授業のルールと入力情報の利用条件を確認し、指定された方法で利用を開示する。個人の記録は因果効果の証明ではありません。\n\n原典確認日：${guide.checkedAt}\n元レポート：[本文](../../references/deep-research-report.md)\n詳細ガイド：[Webの起動手順](../../website/README.md)。\n\n無音／1920×1080／30fps／60秒／H.264。\n`;
await writeFile(`${out}/description.md`,description);
console.log(`Research video outputs in ${out}`);
