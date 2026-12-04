import { type CSSProperties } from 'react';
import { createRoot } from 'react-dom/client';
import { guide, steps, useCases, checks } from '@ai-guide/shared/content';
import { cssVariables } from '@ai-guide/shared/tokens';
import '@ai-guide/shared/base.css';
import './style.css';
import { stepSummaries } from './copy';

function Flyer() {
  return <div className="preview" style={cssVariables as CSSProperties}><div className="toolbar"><span>A4実践シート / 210 × 297mm</span><button onClick={()=>window.print()}>印刷する</button></div><article className="sheet" aria-label="A4実践シート">
    <header className="paper-header"><div className="paper-kicker"><span>STUDY WITH AI</span><span>学習・レポート・研究・就活</span></div><p className="paper-title">{guide.title}</p><h1>AIを使った後、<br/>自分で説明できますか。</h1><p className="intro">時間短縮と、自力での理解を一緒に確かめる。<br/>AIにヒントや反論を求め、自分の考えを深めるための実践シートです。</p></header>
    <main className="paper-main"><section><div className="paper-section-heading"><h2>次の課題で試す、6つの手順</h2><span>元レポートの提案</span></div><ol className="paper-steps">{steps.map((s,i)=><li key={s.id}><span>{String(s.id).padStart(2,'0')}</span><div><h3>{s.title}</h3><p>{stepSummaries[i]}</p></div></li>)}</ol></section>
    <section className="paper-cases"><h2>場面に合わせて、AIの役割を決める</h2><div>{useCases.map(c=><article key={c.id}><h3>{c.name}<span>{c.short}</span></h3><p>{c.check}</p></article>)}</div></section>
    <section className="paper-checks"><h2>利用前・提出前に確認する</h2><ul>{checks.map(c=><li key={c.title}><span aria-hidden="true">□</span><strong>{c.title}</strong></li>)}</ul><p>授業の指定を優先し、出典・入力情報・利用を開示する方法を確かめます。</p></section>
    <aside className="paper-action"><strong>最後にAIを閉じて、説明・再現する。</strong><span>詳細ガイドは配布資料を参照</span></aside></main>
    <footer className="paper-footer"><p>{guide.sourceLabel}</p><p>効果を保証する手法ではありません。所属大学・授業・指導教員のルールに従って利用してください。</p><div><span>STUDENT AI GUIDE</span><span>実践シート</span></div></footer>
  </article></div>;
}
document.title = `${guide.title}｜A4実践シート`;
createRoot(document.getElementById('root')!).render(<Flyer/>);
