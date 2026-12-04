import { useEffect, useState, type CSSProperties } from 'react';
import { AbsoluteFill, Composition, Sequence, useCurrentFrame, interpolate, delayRender, continueRender } from 'remotion';
import { colors, fontFamily } from '@ai-guide/shared/tokens';
import { guide, phases, videoCopy } from '@ai-guide/shared/content';
import '@fontsource/noto-sans-jp/400.css';
import '@fontsource/noto-sans-jp/700.css';

const dark = { backgroundColor: colors.primary, color: colors.onDark };
function Frame({ children, light = false }: {children: React.ReactNode; light?: boolean}) {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ ...light ? { backgroundColor: colors.surface, color: colors.primary } : dark, fontFamily, padding: '110px 140px', opacity: interpolate(frame,[0,10],[0,1],{extrapolateRight:'clamp'}) }}>{children}</AbsoluteFill>;
}
const eyebrow: CSSProperties = { fontSize: 27, letterSpacing: 4, marginBottom: 48, fontWeight: 700 };
const mainText: CSSProperties = { fontSize: 100, fontWeight: 700, lineHeight: 1.6, letterSpacing: -3, whiteSpace: 'pre-line', margin: 0 };
function Intro() {
  return <Frame><div style={{ width: 80, height: 5, backgroundColor: colors.accentOnDark, marginTop: 85, marginBottom: 52 }}/><h1 style={{...mainText,fontSize:110}}>{videoCopy.first}</h1></Frame>;
}
function Memo({ ai = false, verified = false }: {ai?: boolean; verified?: boolean}) {
  const frame = useCurrentFrame();
  const draw = interpolate(frame,[8,28],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  return <div style={{width: 460, height: 430, border: `3px solid ${verified ? colors.accent : colors.border}`, padding: 52, backgroundColor: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative'}}>
    {ai ? <><div style={{display:'flex',gap:24,justifyContent:'center',alignItems:'center',height:190}}>{[0,1,2].map(i=><div key={i} style={{width:46,height:80+i*38,backgroundColor:colors.primary,transform:`scaleY(${draw})`,transformOrigin:'bottom'}}/>)}</div><div style={{borderTop:`2px solid ${colors.border}`,marginTop:28,paddingTop:24,fontSize:28,textAlign:'center',color:colors.secondary}}>?</div></> : <>{[1,.85,.95,.6].map((w,i)=><div key={i} style={{height:12,marginBottom:34,width:`${w*100*draw}%`,backgroundColor:i===0?colors.primary:colors.border}}/>)}{verified && <div style={{position:'absolute',right:35,bottom:30,fontSize:88,color:colors.primary}}>✓</div>}</>}
  </div>;
}
function Think() {
  return <Frame light><div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:90,flex:1,paddingBottom:100}}><h2 style={{...mainText,fontSize:88,maxWidth:850}}>{videoCopy.think}</h2><Memo/></div></Frame>;
}
function Discuss() {
  return <Frame><div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:70,flex:1,paddingBottom:100}}><h2 style={{...mainText,fontSize:86,maxWidth:920}}>{videoCopy.discuss}</h2><Memo ai/></div></Frame>;
}
function Verify() {
  return <Frame light><div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:70,flex:1,paddingBottom:100}}><h2 style={{...mainText,fontSize:88}}>{videoCopy.verify}</h2><Memo verified/></div></Frame>;
}
function Outro() {
  return <Frame><div style={eyebrow}>{guide.title}</div><div style={{ width: 80, height: 5, backgroundColor: colors.accentOnDark, marginBottom: 60 }}/><h2 style={{...mainText,fontSize:112}}>{videoCopy.end}</h2><p style={{fontSize:30,color:colors.mutedOnDark,marginTop:52}}>{videoCopy.credit}</p></Frame>;
}
export function GuideVideo() {
  const frame = useCurrentFrame();
  const [handle] = useState(()=>delayRender('Waiting for bundled Japanese fonts'));
  useEffect(()=>{document.fonts.ready.then(()=>continueRender(handle));},[handle]);
  const phase = frame<90?-1:frame<180?0:frame<270?1:2;
  return <AbsoluteFill style={{backgroundColor:colors.primary,fontFamily}}>
    <Sequence from={0} durationInFrames={90}><Intro/></Sequence>
    <Sequence from={90} durationInFrames={90}><Think/></Sequence>
    <Sequence from={180} durationInFrames={90}><Discuss/></Sequence>
    <Sequence from={270} durationInFrames={90}><Verify/></Sequence>
    <Sequence from={360} durationInFrames={90}><Outro/></Sequence>
    <div aria-hidden="true" style={{position:'absolute',left:140,right:140,bottom:85,display:'flex',gap:34}}>{phases.map((p,i)=><div key={p.title} style={{flex:1,borderTop:`3px solid ${phase===i?colors.accent:'#53677c'}`}}/>)}</div>
    <div style={{position:'absolute',bottom:0,left:0,width:`${(frame+1)/450*100}%`,height:6,backgroundColor:colors.accent}}/>
  </AbsoluteFill>;
}
export const VideoRoot = () => <Composition id="StudentAIGuide" component={GuideVideo} durationInFrames={450} fps={30} width={1920} height={1080}/>;
