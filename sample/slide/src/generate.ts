import type PptxGenJSConstructor from 'pptxgenjs';
import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { guide, steps, useCases, adoption, adoptionNote, sources, checks } from '@ai-guide/shared/content';
import { colors, pptxFont } from '@ai-guide/shared/tokens';

const out = fileURLToPath(new URL('../output/', import.meta.url));
await mkdir(out,{recursive:true});
const PptxGenJS: typeof PptxGenJSConstructor = createRequire(import.meta.url)('pptxgenjs');
const deck = new PptxGenJS();
deck.layout = 'LAYOUT_WIDE';
deck.author = 'OAI SC Workshop';
deck.subject = '大学生の生成AI活用に関する実践提案';
deck.title = guide.title;
deck.company = 'OAI SC';
deck.theme = { headFontFace:pptxFont, bodyFontFace:pptxFont };
const hex = (value:string)=>value.replace('#','');
const C = Object.fromEntries(Object.entries(colors).map(([key,value])=>[key,hex(value)])) as Record<keyof typeof colors,string>;
const W=13.333333, H=7.5;
type Slide = ReturnType<typeof deck.addSlide>;
type TextOptions = Parameters<Slide['addText']>[1];
function text(slide:Slide, value:string, x:number,y:number,w:number,h:number, fontSize=20, opts:TextOptions={}) {
  slide.addText(value,{x,y,w,h,fontFace:pptxFont,fontSize,color:C.text,margin:0,breakLine:false,valign:'middle',lang:'ja-JP',...opts});
}
function line(slide:Slide,x:number,y:number,w:number,color=C.border,width=1) {
  slide.addShape(deck.ShapeType.line,{x,y,w,h:0,line:{color,width}});
}
function rect(slide:Slide,x:number,y:number,w:number,h:number,fill=C.surface) {
  slide.addShape(deck.ShapeType.rect,{x,y,w,h,line:{color:fill,transparency:100},fill:{color:fill}});
}
function base(index:number, category:string, title:string, dark=false) {
  const slide=deck.addSlide(); slide.background={color:dark?C.primary:C.background};
  const foreground=dark?C.onDark:C.primary;
  line(slide,.65,.62,.35,dark?C.accentOnDark:C.accent,2);
  text(slide,category,1.15,.47,9,.3,12,{color:dark?C.mutedOnDark:C.secondary,bold:true,charSpacing:1});
  text(slide,title,.65,1.0,12,.85,30,{color:foreground,bold:true});
  line(slide,.65,6.91,12.03,dark?'30435a':C.border);
  text(slide,guide.title,.65,7.05,10,.2,9,{color:dark?C.mutedOnDark:C.secondary});
  text(slide,`${String(index).padStart(2,'0')} / 05`,11.65,7.02,1,.25,10,{color:dark?C.mutedOnDark:C.secondary,align:'right'});
  return slide;
}

{
  const s=base(1,'利用の広がり','生成AIを使う学生が増えている');
  text(s,'92.2',.72,2.1,3.35,1.1,76,{bold:true,color:C.primary});
  text(s,'%',4.0,2.68,.5,.5,30,{color:C.secondary});
  text(s,'2025年の利用経験率',.75,3.44,4.6,.45,22,{bold:true});
  text(s,'一度使った経験と、現在の利用を\n区別して読み取る。',.75,4.2,5.05,1.1,23,{color:C.secondary,breakLine:false});
  s.addChart(deck.ChartType.bar,[{name:'利用経験率',labels:adoption.map(d=>`${d.year}年`),values:adoption.map(d=>d.value)}],{
    x:6.1,y:2.0,w:6.5,h:3.75,barDir:'col',catAxisLabelFontFace:pptxFont,catAxisLabelFontSize:14,
    valAxisLabelFontFace:pptxFont,valAxisLabelFontSize:11,valAxisMinVal:0,valAxisMaxVal:100,valAxisMajorUnit:50,
    chartColors:[C.primary],showLegend:false,showTitle:false,showValue:true,dataLabelColor:C.primary,dataLabelPosition:'outEnd',dataLabelFormatCode:'0.0',dataLabelFontFace:pptxFont,dataLabelFontSize:16,
    valGridLine:{color:C.border,size:1},catAxisLineColor:C.border,valAxisLineColor:C.background,
  });
  text(s,adoptionNote,.75,5.95,11.85,.65,10,{color:C.secondary});
  s.addNotes([`原典確認日：${guide.checkedAt}`, ...sources.map(x=>`${x.title}\n${x.url}\n${x.detail}`),adoptionNote].join('\n\n'));
}
{
  const s=base(2,'場面に合わせる','学習・研究・就活で、AIの役割を選ぶ');
  useCases.forEach((c,i)=>{
    const x=.75+(i%2)*6.05,y=2.15+Math.floor(i/2)*1.92;
    line(s,x,y,5.65,C.border);
    text(s,c.name,x,y+.17,1.3,.35,14,{color:C.secondary,bold:true});
    text(s,c.role,x,y+.66,5.65,.5,23,{bold:true});
    text(s,c.check,x,y+1.23,5.65,.45,13,{color:C.secondary});
  });
  text(s,'自分が確認することを決めてから、AIに手伝ってもらう。',.75,6.3,11.8,.32,17,{bold:true});
  s.addNotes([guide.sourceLabel,'元レポートの場面別プロンプトを要約。学習効果・内定率を保証する内容ではない。'].join('\n\n'));
}
{
  const s=base(3,'検証と引用','使う力と、確かめる力をそろえる');
  const columns=[{label:'出力を受け取ったら',title:'原典を開く',body:'文献の実在・統計の対象・\n主張との対応を確かめる。'}, {label:'提出する前に',title:'引用・開示を確認',body:'授業で決められた書き方と、\nAI利用を示す方法を確認する。'}];
  columns.forEach((c,i)=>{const x=.75+i*6.05;rect(s,x,2.18,5.65,3.55);text(s,c.label,x+.35,2.52,4.95,.3,13,{color:C.secondary});text(s,c.title,x+.35,3.15,4.95,.65,29,{bold:true});line(s,x+.35,4.1,.5,C.accent,2);text(s,c.body,x+.35,4.47,4.95,.85,20);});
  text(s,'AIに「確認して」と頼むだけで、検証を終えない。',.75,6.15,11.8,.45,19,{bold:true});
  s.addNotes([guide.sourceLabel,'D2の検証・引用技能の割合は原典未確認のため不掲載。spec.mdの定性的な説明への切り替え方針を適用。'].join('\n\n'));
}
{
  const s=base(4,'成果と理解','課題の出来と、AIなしの理解を分けて測る');
  const data=[{label:'AIを使っている間',title:'作業の成果',body:'品質・所要時間・根拠の確認',sub:'提出前の評価基準で振り返る'}, {label:'AIを外した後',title:'自分の力',body:'説明・類題・後日の再現',sub:'自分の言葉で理由まで説明する'}];
  data.forEach((c,i)=>{const x=.75+i*6.05;line(s,x,2.2,5.65,C.primary,2);text(s,c.label,x,2.42,5.65,.35,14,{color:C.secondary});text(s,c.title,x,3.08,5.65,.65,34,{bold:true});text(s,c.body,x,4.13,5.65,.5,20);text(s,c.sub,x,4.85,5.65,.4,14,{color:C.secondary});});
  rect(s,.75,5.67,11.7,.7);text(s,'学習効果は課題や支援の設計に依存する。両方の観点で確かめる。',1.0,5.8,11.2,.4,17,{bold:true});
  s.addNotes([guide.sourceLabel,'海外研究の結果を国内学生全体へ一般化しない。原典未確認の個別研究の得点・効果量は掲載しない。'].join('\n\n'));
}
{
  const s=base(5,'実践する','次の課題で、6つの手順を試す',true);
  steps.forEach((step,i)=>{
    const x=.75+(i%3)*4.02,y=2.22+Math.floor(i/3)*1.3;
    line(s,x,y,3.6,'30435a');text(s,String(step.id).padStart(2,'0'),x,y+.17,.55,.4,15,{color:C.accentOnDark});
    text(s,step.title,x+.65,y+.15,2.98,.5,20,{bold:true,color:C.onDark});
    text(s,step.short,x+.65,y+.77,2.98,.3,12,{color:C.mutedOnDark});
    if(i!==2&&i!==5) s.addShape(deck.ShapeType.line,{x:x+3.65,y:y+.43,w:.25,h:0,line:{color:C.accentOnDark,width:1.4,beginArrowType:'none',endArrowType:'triangle'}});
  });
  text(s,'最後にAIを閉じて、自分で説明する。',.75,5.18,11.8,.6,27,{bold:true,color:C.onDark});
  text(s,'元レポートの提案。授業のルールを優先し、指定に応じて利用を開示。',.75,6.05,11.8,.28,11,{color:C.mutedOnDark});
  text(s,'詳細ガイドは配布資料を参照',.75,6.48,11.8,.2,10,{color:C.mutedOnDark});
  s.addNotes([guide.sourceLabel,guide.proposal,...steps.map(s=>`${s.id}. ${s.title}：${s.body}`),...checks.map(c=>`${c.title}：${c.body}`),'詳細ガイドは、同梱のsample/website/README.mdの起動手順を参照。'].join('\n\n'));
}
await deck.writeFile({fileName:`${out}/ai-guide.pptx`});
await writeFile(`${out}/sources.md`, `# PPTXの参照元\n\n${guide.sourceLabel}\n\n原典確認日：${guide.checkedAt}\n\n${sources.map(s=>`- [${s.title}](${s.url})：${s.detail}`).join('\n')}\n\n${adoptionNote}\n\n検証・引用技能の割合と個別研究の効果量は、原典未確認のため不掲載。\n`);
console.log(`Editable PPTX generated in ${out}`);
