import { useEffect, useState, type CSSProperties } from 'react';
import { AbsoluteFill, Composition, Sequence, useCurrentFrame, interpolate, delayRender, continueRender } from 'remotion';
import { colors as c, fontFamily } from '@ai-guide/shared/tokens';
import { steps } from '@ai-guide/shared/content';
import { research, videoConfig as config, mechanisms, effects } from '@ai-guide/shared/research';
import { AdoptionFigure, GapFigure } from '@ai-guide/shared/figures';
import '@fontsource/noto-sans-jp/400.css';
import '@fontsource/noto-sans-jp/700.css';

const ease=(frame:number,start:number,duration=18)=>interpolate(frame,[start,start+duration],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
const small:CSSProperties={fontSize:27,color:c.secondary,lineHeight:1.7};
const strong:CSSProperties={fontSize:40,fontWeight:700,lineHeight:1.65};
const sourceLines=[
  '［1, 2］全国大学生協連・第60回／第61回概要報告。各年30大学生協。標本構成に差があり、個人の追跡ではない。',
  '［3］仙台大学AI教育研究チーム（2025）pp.56・59。大学・大学院生のAI利用者 n=1,148、Web調査・自己申告。',
  '［4］Bastani et al.（2025）, PNAS, Table 1。トルコ・高校数学RCT。日本の大学生へ直接一般化しない。',
  '［4, 5］と元レポートの統合解釈。矢印は定性的な機序モデルであり、効果量や発生確率を表さない。',
  '元レポートの統合提案。確立した固有の学習法ではない。授業のルール・入力情報・指定された利用開示を確認する。',
  '元レポート「成果を測る評価指標」を再構成。自己記録は、AIの因果効果を証明する実験ではない。',
];
function RightNote({label,children}: {label:string;children:React.ReactNode}) {
  return <div style={{borderLeft:`2px solid ${c.border}`,paddingLeft:47,width:660}}><div style={{...small,marginBottom:26}}>{label}</div>{children}</div>;
}
function PracticeAndExam({frame}: {frame:number}) {
  const switchAt=690, p=ease(frame,switchAt,28), after=p>.5;
  const x=(v:number)=>200+(v+10)/55*630, base=x(0);
  return <div style={{display:'flex',gap:80,alignItems:'flex-start'}}>
    <div style={{width:1020}}>
      <div style={{display:'flex',gap:24,alignItems:'center',marginBottom:25}}><span style={{background:after?c.surface:c.primary,color:after?c.secondary:'#fff',padding:'12px 26px',fontSize:29,fontWeight:700}}>練習 / AI利用可</span><span style={{color:c.accent,fontSize:38}}>→</span><span style={{background:after?c.primary:c.surface,color:after?'#fff':c.secondary,padding:'12px 26px',fontSize:29,fontWeight:700}}>試験 / AI利用不可</span></div>
      <svg viewBox="0 0 990 340" width="1020" role="img" aria-label={after?'AIなしの試験：Base マイナス5.4、Tutor マイナス0.4ポイント':'AIありの練習：Base プラス13.7、Tutor プラス36.1ポイント'}>
        {[-10,0,10,20,30,40].map(v=><g key={v}><line x1={x(v)} x2={x(v)} y1="25" y2="280" stroke={v===0?c.secondary:c.border} strokeWidth={v===0?2:1}/><text x={x(v)} y="319" textAnchor="middle" fontSize="26" fill={c.secondary}>{v>0?'+':''}{v}</text></g>)}
        {[0,1].map(i=>{
          const a=effects[i*2], b=effects[i*2+1], value=a.value+(b.value-a.value)*p, y=66+i*137;
          return <g key={a.tool}><text x="0" y={y+39} fontSize="32" fill={c.primary} fontWeight="700">{a.tool}</text><rect x={Math.min(base,x(value))} y={y} width={Math.abs(x(value)-base)} height="60" fill={c.primary}/>{(p===0||p===1)&&<text x={value>0?x(value)+17:base+17} y={y+43} fontSize="40" fill={c.primary} fontWeight="700">{value>0?'+':''}{value.toFixed(1)}</text>}</g>;
        })}
      </svg><p style={{...small,fontSize:24,margin:'12px 0 0'}}>同じ実験の対照群との差 / 得点（0〜1）×100のポイント</p>
    </div>
    <RightNote label="高校数学RCT / 約1,000人">
      <div style={strong}>{after?<>Base群では成績が低下。<br/>Tutor群も有意な改善を<br/>示さなかった。</>:<>AI支援を使える練習では、<br/>両群の成績が改善。</>}</div>
      <p style={{...small,marginTop:33}}>Base：一般的な対話支援<br/>Tutor：ヒント等の制約付き支援</p>
      <p style={{...small,fontSize:24}}>信頼区間と測定条件は<br/>PPTX・A4の研究図表に記載。</p>
    </RightNote>
  </div>;
}
function Mechanism() {
  return <div>
    <div style={{display:'grid',gridTemplateColumns:'360px 1fr 1fr',gap:80,...small,marginBottom:20}}><span>AIへの委任</span><span>学習者の認知活動</span><span>独立遂行への含意</span></div>
    {mechanisms.map((m,i)=><div key={m.name} style={{display:'grid',gridTemplateColumns:'360px 1fr 1fr',gap:80,marginBottom:24}}>{[m.input,m.process,m.outcome].map((value,j)=><div key={value} style={{padding:'22px 25px',background:j===2?c.primary:c.surface,color:j===2?'#fff':c.primary,fontSize:32,lineHeight:1.6,fontWeight:700,position:'relative'}}>{j===0&&<span style={{display:'block',fontSize:22,color:c.secondary,fontWeight:400,marginBottom:5}}>{i===0?'代替':'補完'}</span>}{value}{j<2&&<span style={{position:'absolute',right:-57,top:36,color:c.accent,fontSize:38}}>→</span>}</div>)}</div>)}
    <div style={{borderTop:`1px solid ${c.border}`,paddingTop:20,display:'flex',gap:35,alignItems:'baseline',marginTop:30}}><strong style={{fontSize:29,whiteSpace:'nowrap'}}>大学生での改善例［5］</strong><span style={{fontSize:27,lineHeight:1.7}}>Kestin et al.：米国・大学物理194人。構造化チューターと対面授業を比較。<br/>AI群の直後成績が改善。単一大学・2単元で、長期保持の結果ではない。</span></div>
  </div>;
}
function Method({frame}: {frame:number}) {
  const stage=frame<1350?0:frame<1440?1:2;
  const labels=['自力：準備','AI：検討支援','自力：検証・修正・再現'];
  return <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1.18fr',gap:65}}>
    {labels.map((name,i)=><div key={name} style={{borderTop:`5px solid ${i===stage?c.accent:c.border}`,paddingTop:27,position:'relative'}}>
      <div style={{fontSize:32,fontWeight:700,color:c.primary,marginBottom:30}}>{name}</div>
      {i===0&&<><h2 style={{fontSize:39,margin:'0 0 28px'}}>01 自分で考える</h2><p style={strong}>目的・仮説・初稿</p><p style={small}>初稿を残し、不明点を言語化する。</p></>}
      {i===1&&<><h2 style={{fontSize:39,margin:'0 0 28px'}}>02 AIと検討する</h2><p style={{...strong,fontSize:37}}>ヒント・反論・比較案</p><p style={small}>自分の説明と照らして検討する。</p></>}
      {i===2&&<div>{steps.slice(2).map(s=><p key={s.id} style={{fontSize:34,fontWeight:s.id===5?700:400,margin:'0 0 23px',lineHeight:1.6}}>0{s.id} {s.title}</p>)}</div>}
      {i<2&&<span style={{position:'absolute',right:-48,top:50,color:c.accent,fontSize:45}}>→</span>}
    </div>)}
  </div>;
}
function Body({index,frame}: {index:number;frame:number}) {
  if(index===0)return <div style={{display:'flex',gap:100,alignItems:'center'}}><div style={{width:960}}><AdoptionFigure progress={ease(frame,10,25)}/></div><RightNote label="国内・反復横断調査"><div style={strong}>利用経験は急速に拡大。<br/>現在利用や利用頻度とは<br/>異なる指標である。</div><p style={{...small,marginTop:38}}>次に、出力を検証する知識と、<br/>本人の学習成果を検討する。</p></RightNote></div>;
  if(index===1)return <div style={{display:'flex',gap:100,alignItems:'center'}}><div style={{width:960}}><GapFigure progress={ease(frame,250,25)}/></div><RightNote label="対象：AI利用者 n=1,148"><div style={strong}>約6割が、検証・引用の<br/>方法を知らないと回答。</div><p style={{...small,marginTop:35}}>測定しているのは知識の自己認識。<br/>技能テストの不合格率ではない。</p><p style={{...small,marginTop:30}}>利用の普及だけでは、<br/>適切な活用能力を判断できない。</p></RightNote></div>;
  if(index===2)return <PracticeAndExam frame={frame}/>;
  if(index===3)return <Mechanism/>;
  if(index===4)return <Method frame={frame}/>;
  return <div><div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1.18fr',gap:65}}>{[
    {when:'取り組み中',name:'効率',metric:'調査・作成・検証の時間'},
    {when:'提出前',name:'成果物の品質',metric:'ルーブリック・検証済み引用'},
    {when:'直後・翌日・1週間後',name:'AIなしの独立遂行',metric:'理由の説明・類題・未知問題'},
  ].map(e=><div key={e.name} style={{borderTop:`3px solid ${c.primary}`,paddingTop:28}}><div style={small}>{e.when}</div><h2 style={{fontSize:42,margin:'35px 0'}}>{e.name}</h2><p style={{fontSize:30,lineHeight:1.8}}>{e.metric}</p></div>)}</div><div style={{background:c.primary,color:'#fff',fontSize:37,fontWeight:700,padding:'24px 32px',marginTop:50}}>AI利用中の成果と、AIを外した本人の能力を両方測る。</div></div>;
}
export function GuideVideo() {
  const frame=useCurrentFrame();
  const current=config.chapters.findIndex(c=>frame>=c.from&&frame<c.to);
  const [handle]=useState(()=>delayRender('Waiting for bundled Japanese fonts'));
  useEffect(()=>{document.fonts.ready.then(()=>continueRender(handle));},[handle]);
  return <AbsoluteFill style={{fontFamily,background:'#fff',color:c.primary}}>
    <div style={{position:'absolute',left:88,right:88,top:44,display:'flex',justifyContent:'space-between',...small,fontSize:25}}><strong>{research.title}</strong><span>調査・研究レビュー / 国内調査と海外RCT</span></div>
    <div style={{position:'absolute',left:88,right:88,top:103,height:1,background:c.border}}/>
    {config.chapters.map((chapter,i)=><Sequence key={chapter.label} from={chapter.from} durationInFrames={chapter.to-chapter.from+(i<5?12:0)}>
      <AbsoluteFill style={{opacity:ease(frame,chapter.from,12)*(1-ease(frame,chapter.to,12))}}>
        <div style={{position:'absolute',left:88,top:142,display:'flex',gap:20,alignItems:'center',fontSize:25,color:c.secondary}}><span style={{width:40,height:3,background:c.accent}}/>{String(i+1).padStart(2,'0')} / {chapter.label}</div>
        <h1 style={{position:'absolute',left:88,right:88,top:188,margin:0,fontSize:60,lineHeight:1.5,letterSpacing:-1.5}}>{chapter.title}</h1>
        <p style={{position:'absolute',left:88,right:88,top:288,margin:0,...small,fontSize:30}}>{chapter.subtitle}</p>
        <div style={{position:'absolute',left:88,right:88,top:391}}><Body index={i} frame={frame}/></div>
        <div style={{position:'absolute',left:88,right:88,top:1004,fontSize:22,color:c.secondary,lineHeight:1.6}}>{sourceLines[i]}</div>
      </AbsoluteFill>
    </Sequence>)}
    <div style={{position:'absolute',left:88,right:88,top:917,display:'flex',gap:26}}>{config.chapters.map((b,i)=><div key={b.label} style={{flex:1}}><div style={{height:3,background:c.border,marginBottom:13}}><div style={{height:3,width:`${interpolate(frame,[b.from,b.to-1],[0,100],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}%`,background:c.accent}}/></div><span style={{fontSize:23,color:i===current?c.primary:c.secondary,fontWeight:i===current?700:400}}>{b.label}</span></div>)}</div>
  </AbsoluteFill>;
}
export const VideoRoot=()=> <Composition id="StudentAIGuide" component={GuideVideo} durationInFrames={config.frames} fps={config.fps} width={1920} height={1080}/>;
