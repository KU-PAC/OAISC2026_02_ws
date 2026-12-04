import { copyFile, mkdir } from 'node:fs/promises';
const files = [['flyer/output/ai-guide.pdf','ai-guide.pdf'],['slide/output/ai-guide.pptx','ai-guide.pptx'],['video/output/ai-guide.mp4','ai-guide.mp4']] as const;
const target = new URL('../website/public/downloads/',import.meta.url);
await mkdir(target,{recursive:true});
for(const [from,to] of files) await copyFile(new URL(`../${from}`,import.meta.url),new URL(to,target));
console.log('PDF, PPTX and MP4 copied into website/public/downloads');
