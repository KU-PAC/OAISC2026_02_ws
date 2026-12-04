import React, { useState, type CSSProperties } from 'react';
import { createRoot } from 'react-dom/client';
import { guide, steps, phases, adoption, adoptionNote, useCases, checks, sources } from '@ai-guide/shared/content';
import { cssVariables } from '@ai-guide/shared/tokens';
import '@ai-guide/shared/base.css';
import report from '../../references/deep-research-report.md?raw';
import reportUrl from '../../references/deep-research-report.md?url';
import './style.css';

function SectionHeading({ label, title, children }: {label: string; title: string; children?: React.ReactNode}) {
  return <div className="section-heading"><p className="eyebrow">{label}</p><h2>{title}</h2>{children && <p className="section-lead">{children}</p>}</div>;
}
function Prompt({ name, prompt }: {name: string; prompt: string}) {
  const [status, setStatus] = useState('');
  const [manual, setManual] = useState(false);
  async function copy() {
    try { await navigator.clipboard.writeText(prompt); setStatus('コピーしました'); setManual(false); }
    catch { setStatus('質問例を選択してコピーしてください'); setManual(true); }
  }
  return <div className="prompt"><p className="small-label">AIへの質問例</p><p>{prompt}</p><div className="copy-row"><button type="button" aria-label={`${name}の質問例をコピー`} onClick={copy}>質問例をコピー</button><span role="status">{status}</span></div>{manual && <textarea aria-label={`${name}の質問例を手動コピー`} readOnly value={prompt} onFocus={e=>e.currentTarget.select()} />}</div>;
}
function AdoptionChart() {
  return <figure className="chart"><div className="chart-heading"><span>生成AIの利用経験率</span><span className="chart-unit">% ／ 各調査年</span></div><svg viewBox="0 0 600 290" role="img" aria-label={adoption.map(d=>`${d.year}年 ${d.value}%`).join('、')}>
    {[0,50,100].map(v=><g key={v}><line x1="55" x2="580" y1={230-v*1.8} y2={230-v*1.8} stroke="var(--color-border)"/><text x="40" y={235-v*1.8} textAnchor="end" fill="var(--color-secondary)" fontSize="14">{v}</text></g>)}
    {adoption.map((d,i)=><g key={d.year}><rect x={95+i*170} y={230-d.value*1.8} width="92" height={d.value*1.8} fill={i===2?'var(--color-primary)':'var(--color-secondary)'}/><rect x={95+i*170} y={230-d.value*1.8} width="92" height="4" fill="var(--color-accent)"/><text x={141+i*170} y={216-d.value*1.8} textAnchor="middle" fill="var(--color-text)" fontSize="23" fontWeight="700">{d.value}</text><text x={141+i*170} y="265" textAnchor="middle" fill="var(--color-secondary)" fontSize="16">{d.year}年</text></g>)}
    </svg><figcaption>{adoptionNote} <a href="#sources">出典を見る</a></figcaption></figure>;
}
function App() {
  return <div style={cssVariables as CSSProperties}>
    <a className="skip-link" href="#main">本文へ移動</a>
    <header className="header"><div className="header-inner"><a href="#top" className="brand"><span className="brand-mark" aria-hidden="true"><i/><i/><i/></span><span>STUDY WITH AI<small>{guide.title}</small></span></a><nav aria-label="ページ内ナビゲーション"><a href="#context">利用と学び</a><a href="#practice">6つの手順</a><a href="#cases">場面別の使い方</a><a href="#sources">出典</a></nav></div></header>
    <main id="main">
      <section className="hero" id="top"><div className="hero-inner"><div className="hero-copy"><p className="eyebrow">考える力を、手元に残す。</p><h1>AIを使った後、<br/>自分で説明<br className="desktop-break"/>できますか。</h1><p className="hero-subtitle">{guide.subtitle}</p><p className="hero-description">課題を早く終えることと、理解が自分の力になること。両方を確かめながら、AIを思考の相手にするための実践ガイドです。</p><a className="button" href="#practice">実践の6手順を見る</a><p className="hero-meta">学習 / レポート / 研究 / 就活</p></div>
      <div className="hero-diagram" aria-label="自分で考える、AIと検討する、確かめて自分で説明するという3段階"><div className="diagram-top"><span>学びを自分の力にする流れ</span><span className="diagram-line"/></div>{phases.map((p,i)=><React.Fragment key={p.title}><div className={`phase phase-${i}`}><span className="phase-number">{String(i+1).padStart(2,'0')}</span><div><h2>{p.title}</h2><p>{p.detail}</p></div></div>{i<2 && <div className="phase-connector" aria-hidden="true">↓</div>}</React.Fragment>)}<p className="diagram-note">元レポートの6手順を3段階に要約</p></div></div><div className="hero-bottom"><span>成果を確かめる。理解を残す。</span><span>STUDENT AI GUIDE</span></div></section>

      <section className="section" id="context"><div className="container"><SectionHeading label="利用の広がり" title="使うことから、確かめることへ。">生成AIの利用経験は広がっています。一度使ったことがある割合と、現在の利用頻度は異なる指標です。数値の意味も読み分けましょう。</SectionHeading><div className="context-grid"><AdoptionChart/><div className="context-copy"><h3>利用経験が増えても、<br/>検証は自分の仕事。</h3><p>授業・研究、レポートの参考、翻訳や相談など、利用の場面はさまざまです。便利な出力が得られたときほど、根拠を確かめる手順が必要になります。</p><ul className="line-list"><li><strong>文献・統計</strong><span>実在と内容を原典で確認する。</span></li><li><strong>引用・開示</strong><span>授業が指定する方法を確認する。</span></li></ul><p className="note">「使える」と「正しさを確かめられる」を、別々に点検します。</p></div></div></div></section>

      <section className="section evidence" id="learning"><div className="container"><SectionHeading label="成果と理解" title="課題の出来と、理解の定着を分ける。">AIを使っている間の成果と、AIを外した後の自分の能力。確認するタイミングを分けると、学びを振り返りやすくなります。</SectionHeading><div className="comparison"><div><span className="small-label">AIを使っている間</span><h3>作業の成果を確かめる</h3><p>課題の品質、作業時間、表現の明確さ。</p><ul><li>主張と根拠は対応しているか</li><li>修正によって説明がよくなったか</li></ul></div><div><span className="small-label">AIを外した後</span><h3>自分の力を確かめる</h3><p>自分の言葉での説明、類題、後日の再現。</p><ul><li>理由まで説明できるか</li><li>条件が変わっても応用できるか</li></ul></div></div><p className="evidence-note">元レポートは、海外研究では学習成果の改善例と、無AI試験・長期保持で改善しない例があると整理しています。効果は課題や支援の設計に依存し、日本の大学生への因果的な一般化には限界があります。</p></div></section>

      <section className="section" id="practice"><div className="container"><SectionHeading label="実践する" title="次の課題で試す、6つの手順。">AIの前に自分の考えを置き、出力を確かめて、自分で説明する。元レポートが提案する運用原則を、課題の進め方に落とし込みます。</SectionHeading><ol className="steps">{steps.map(s=><li key={s.id}><span className="step-number">{String(s.id).padStart(2,'0')}</span><h3>{s.title}</h3><p>{s.body}</p></li>)}</ol><p className="note proposal">{guide.proposal} 元レポートでは「Human–AI sandwich」と呼んでいます。</p></div></section>

      <section className="section case-section" id="cases"><div className="container"><SectionHeading label="場面に合わせる" title="AIに、どんな役割を頼みますか。">自分がすることと、AIに手伝ってもらうことを決める。以下の質問例は元レポートのプロンプトを短縮した作例です。対象の文章や事実メモを添えて使います。</SectionHeading><div className="cases">{useCases.map(c=><article className="case" key={c.id}><div className="case-heading"><span className="case-tag">{c.name}</span><h3>{c.role}</h3></div><p>{c.body}</p><p className="case-check"><strong>自分で確認</strong>{c.check}</p><Prompt name={c.name} prompt={c.prompt}/></article>)}</div></div></section>

      <section className="section" id="evaluate"><div className="container"><SectionHeading label="振り返る" title="時間・品質・自力での再現を記録する。">「早く終わった」だけで終えず、課題の評価基準と後日の自力確認も残します。これは自分の使い方を点検する記録で、因果効果を証明する実験ではありません。</SectionHeading><div className="table-scroll"><table><caption>次の課題で残す記録の例</caption><thead><tr><th scope="col">観点</th><th scope="col">記録すること</th><th scope="col">確かめるタイミング</th></tr></thead><tbody><tr><th scope="row">時間</th><td>調査・作成・検証にかかった時間</td><td>課題に取り組んでいる間</td></tr><tr><th scope="row">品質</th><td>授業の評価基準、根拠の妥当性、引用の確認</td><td>提出する前</td></tr><tr><th scope="row">自力での再現</th><td>AIなしの説明、類題、誤答した理由</td><td>直後・翌日・1週間後</td></tr></tbody></table></div><p className="note">時間をおいた再確認は元レポートの実践提案です。同じ基準で振り返り、改善したと感じた理由も記録しましょう。</p></div></section>

      <section className="section closing" id="check"><div className="container"><SectionHeading label="利用前・提出前に" title="4つの確認を、習慣に。">所属大学・授業・指導教員のルールを確認し、使った範囲と、自分で確かめた範囲を説明できるようにします。</SectionHeading><div className="checks">{checks.map(c=><div key={c.title}><span className="check-icon" aria-hidden="true">✓</span><div><h3>{c.title}</h3><p>{c.body}</p></div></div>)}</div><div className="closing-action"><p>次の課題で試し、<br/>最後にAIを閉じて説明する。</p><a className="button button-light" href="#practice">6つの手順を見返す</a></div></div></section>
    </main>
    <footer id="sources"><div className="container"><div className="footer-head"><div><p className="eyebrow">資料と出典</p><h2>根拠まで、たどれるように。</h2></div><span>原典確認日 {guide.checkedAt}</span></div><ol className="sources">{sources.map(s=><li key={s.id}><a href={s.url} target="_blank" rel="noreferrer">{s.title}</a><p>{s.detail}</p></li>)}</ol><p className="note">本文の実践例・研究上の留意点は提供された元レポートの要約です。原典を確認していない検証・引用技能の割合と、個別研究の効果量は掲載していません。元レポートの情報時点は2026年末です。</p><details className="report"><summary>元レポートを読む</summary><p>元レポートの引用記号は原文のままです。上記の確認済み原典とは区別してください。</p><a href={reportUrl} download="deep-research-report.md">元レポートをダウンロード</a><pre>{report}</pre></details><div className="downloads"><h3>手元で使う</h3><p>同じガイドを、配布・発表・上映に使える形式で用意しました。</p><div><a href="./downloads/ai-guide.pdf" download>A4実践シート（PDF）</a><a href="./downloads/ai-guide.pptx" download>発表資料（PPTX）</a><a href="./downloads/ai-guide.mp4" download>15秒の動画（MP4）</a></div></div><div className="footer-bottom"><span>STUDY WITH AI</span><span>{guide.title}</span></div></div></footer>
  </div>;
}
document.title = guide.title;
createRoot(document.getElementById('root')!).render(<App/>);
