import { motion } from "motion/react";
import type { SceneProps } from "../engine/types";
import {
  Browser,
  Card,
  Code,
  Flow,
  Focus,
  Note,
  Reveal,
  Slide,
} from "../components/Slide";

export function WebRoles({ step }: SceneProps) {
  return (
    <Slide
      title="Webの画面は、役割の異なる技術で作る"
      lead="HTMLで意味と構造を定め、CSSで見た目を整え、JavaScriptで操作に応答します。"
    >
      <div className="three-columns role-columns">
        {[
          [
            "HTML",
            "情報の意味と構造",
            "<h1>イベントの案内</h1>",
            "見出し・文章・画像・リンク・ボタンを定義する。",
          ],
          [
            "CSS",
            "見た目と配置",
            "color: #0c2039;",
            "配色・文字・余白・レイアウト・アニメーションを指定する。",
          ],
          [
            "JavaScript",
            "動作と状態の更新",
            "setOpen(true);",
            "クリックに応答し、メニューや表示内容を変更する。",
          ],
        ].map(([name, title, code, detail], i) => (
          <Focus key={name} active={i <= step}>
            <div className={`role-card role-${i}`}>
              <span className="role-language">{name}</span>
              <h2>{title}</h2>
              <code>{code}</code>
              <p>{detail}</p>
            </div>
          </Focus>
        ))}
      </div>
      <Note>
        画像・SVG・動画・フォントなどの素材も、画面を構成するデータです。
      </Note>
    </Slide>
  );
}

export function WebDemo({ step }: SceneProps) {
  return (
    <Slide
      title="同じページに、見た目と動作を加える"
      lead="右側の画面は実際のHTML要素です。段階を進めると、CSSとJavaScriptの役割を確認できます。"
    >
      <div className="two-columns demo-columns">
        <div>
          <div className="demo-tabs">
            <span className={step === 0 ? "selected" : ""}>HTML</span>
            <span className={step === 1 ? "selected" : ""}>CSS</span>
            <span className={step === 2 ? "selected" : ""}>JavaScript</span>
          </div>
          <Code
            label={
              [
                "構造を記述する",
                "スタイルを指定する",
                "操作に応じて表示を変える",
              ][step]
            }
          >
            {
              [
                "<h1>学生向けAIイベント</h1>\n<p>Web制作の基本を学びます。</p>\n<button>詳細を見る</button>",
                ".event {\n  background: #0c2039;\n  color: #ffffff;\n  padding: 48px;\n}\nbutton { background: #c9ae76; }",
                'button.addEventListener("click", () => {\n  detail.hidden = !detail.hidden;\n});\n\n// 操作後の表示を、次の画面で確認',
              ][step]
            }
          </Code>
          <p className="support-text">
            {
              [
                "構造だけでも情報は表示できる。見出し、段落、ボタンには、それぞれ意味がある。",
                "同じ構造にスタイルを適用すると、情報の優先順位と操作箇所が伝わりやすくなる。",
                "JavaScriptは操作を受け取り、表示状態を更新する。この例では詳細を開く。",
              ][step]
            }
          </p>
        </div>
        <Browser>
          <div className={`event-demo ${step >= 1 ? "styled" : ""}`}>
            <span className="example-label">説明用の架空イベント</span>
            <h2>
              学生向け
              <br className={step === 0 ? "hidden" : ""} />
              AIイベント
            </h2>
            <p>Web制作の基本を学びます。</p>
            <button type="button" disabled>
              詳細を見る
            </button>
            <Reveal show={step >= 2}>
              <div className="event-detail">
                プログラム
                <br />
                <strong>講義・設計・制作実習</strong>
              </div>
            </Reveal>
          </div>
        </Browser>
      </div>
      <Note>
        ここでは段階表示で変化を再現します。実際の制作では、ボタン操作で開閉します。
      </Note>
    </Slide>
  );
}

export function Url({ step }: SceneProps) {
  return (
    <Slide
      title="URLは、取得する場所を表す"
      lead="URLの各部分は、通信の方法・接続先・取得するデータを指定します。"
    >
      <div className="url-display">
        <span className={step === 0 ? "url-active" : ""}>https://</span>
        <span className={step === 1 ? "url-active" : ""}>example.com</span>
        <span className={step === 2 ? "url-active" : ""}>/events</span>
      </div>
      <div className="three-columns url-details">
        {[
          [
            "通信の方法",
            "https://",
            "HTTPSは、HTTPによる通信を暗号化して保護する仕組み。",
          ],
          [
            "接続先の名前",
            "example.com",
            "ドメイン名。DNSを使って、接続に必要なIPアドレスを調べる。",
          ],
          [
            "取得先のパス",
            "/events",
            "サーバー上の資源や、アプリケーション内の表示先を表す。",
          ],
        ].map(([t, sub, d], i) => (
          <Focus active={step === i} key={t}>
            <Card title={t} tag={sub}>
              {d}
            </Card>
          </Focus>
        ))}
      </div>
      <Note>
        URLには、ポート番号・クエリ・フラグメントなどが付くこともあります。
      </Note>
    </Slide>
  );
}

export function Network({ step }: SceneProps) {
  return (
    <Slide
      title="サーバーはデータを返し、ブラウザが画面を作る"
      lead="URLへのアクセスから表示までを、静的なWebページの例で確認します。"
    >
      <div className="network-diagram">
        <svg
          viewBox="0 0 1640 470"
          role="img"
          aria-label="ブラウザがDNSで接続先を調べ、サーバーへリクエストし、HTMLと追加のファイルを受け取る流れ"
        >
          <defs>
            <marker
              id="network-arrow"
              markerWidth="10"
              markerHeight="10"
              refX="8"
              refY="5"
              orient="auto-start-reverse"
            >
              <path
                d="M1 1 8 5 1 9"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </marker>
          </defs>
          <rect
            className="svg-panel"
            x="20"
            y="70"
            width="340"
            height="330"
            rx="10"
          />
          <text x="190" y="145" className="svg-heading">
            ブラウザ
          </text>
          <text x="190" y="198">
            利用者のPC
          </text>
          <rect
            className="svg-screen"
            x="105"
            y="232"
            width="170"
            height="112"
            rx="4"
          />
          <path className="svg-ink" d="M124 259h100m-100 22h125m-125 22h80" />
          <rect
            className="svg-panel"
            x="640"
            y="4"
            width="330"
            height="120"
            rx="10"
          />
          <text x="805" y="55" className="svg-heading">
            DNS
          </text>
          <text x="805" y="93">
            名前からIPアドレスへ
          </text>
          <rect
            className="svg-panel"
            x="1270"
            y="70"
            width="340"
            height="330"
            rx="10"
          />
          <text x="1440" y="145" className="svg-heading">
            サーバー
          </text>
          <text x="1440" y="198">
            ファイルを配信
          </text>
          <g className="server-files">
            <text x="1440" y="262">
              HTML / CSS / JS
            </text>
            <text x="1440" y="308">
              画像・フォント
            </text>
          </g>
          <motion.path
            className="network-line"
            d="M360 120L640 65"
            animate={{ pathLength: step >= 0 ? 1 : 0 }}
            markerEnd="url(#network-arrow)"
          />
          <text x="493" y="56" className="svg-label">
            ① 接続先を調べる
          </text>
          <motion.path
            className="network-line"
            d="M360 204H1270"
            animate={{
              pathLength: step >= 1 ? 1 : 0,
              opacity: step >= 1 ? 1 : 0.1,
            }}
            markerEnd="url(#network-arrow)"
          />
          <text x="810" y="183">
            ② HTTPリクエスト
          </text>
          <motion.path
            className="network-line gold"
            d="M1270 298H360"
            animate={{
              pathLength: step >= 2 ? 1 : 0,
              opacity: step >= 2 ? 1 : 0.1,
            }}
            markerEnd="url(#network-arrow)"
          />
          <text x="810" y="278">
            ③ HTMLなどをレスポンス
          </text>
          <motion.path
            className="network-line"
            d="M360 380H1270"
            animate={{
              pathLength: step >= 3 ? 1 : 0,
              opacity: step >= 3 ? 1 : 0.1,
            }}
            markerEnd="url(#network-arrow)"
          />
          <text x="810" y="424">
            ④ CSS・JS・画像も取得して描画
          </text>
        </svg>
      </div>
      <div className="explanation-strip">
        <span className="explanation-number">0{step + 1}</span>
        <p>
          {
            [
              "DNSはドメイン名に対応するIPアドレスを調べる。キャッシュがあれば問い合わせを省ける。",
              "接続を確立し、必要な資源をHTTPで要求する。HTTPSでは通信を暗号化する。",
              "サーバーはHTMLなどのデータを返す。完成した画面の画像を送るわけではない。",
              "HTMLを解析し、参照された追加ファイルを取得する。ブラウザが処理し、画面に表示する。",
            ][step]
          }
        </p>
      </div>
      <p className="caption">
        一般的な流れを簡略化しています。実際の順序や通信回数は、キャッシュや通信方式によって変わります。
      </p>
    </Slide>
  );
}

export function Rendering({ step }: SceneProps) {
  return (
    <Slide
      title="ブラウザは、構造とスタイルから画面を描く"
      lead="HTMLとCSSは、解析・位置計算・描画という処理を経て、表示につながります。"
    >
      <div className="render-sources">
        <div>
          <span>HTML</span>
          <code>&lt;h1&gt;開催概要&lt;/h1&gt;</code>
          <small>DOM：要素の構造</small>
        </div>
        <div>
          <span>CSS</span>
          <code>font-size: 32px;</code>
          <small>スタイル：見た目の指定</small>
        </div>
      </div>
      <Flow
        step={step}
        items={[
          { title: "解析", detail: "DOMとスタイル情報を構築する" },
          { title: "位置計算", detail: "表示する要素の位置と大きさを決める" },
          { title: "描画・合成", detail: "文字や図形を描き、画面に表示する" },
        ]}
      />
      <Reveal show={step >= 2}>
        <div className="render-loop">
          <svg viewBox="0 0 1500 55" aria-hidden="true">
            <path d="M1420 2v35H80V2m-10 12 10-12 10 12" />
          </svg>
          <p>JavaScriptでDOMやスタイルを変更すると、必要な処理を再実行する。</p>
        </div>
      </Reveal>
      <Note>
        Webページは、プログラムから構造・見た目・状態を変更できる視覚表現です。
      </Note>
    </Slide>
  );
}

export function Local({ step }: SceneProps) {
  return (
    <Slide
      title="localhostでは、自分のPCが配信元になる"
      lead="開発サーバーとブラウザを同じPCで動かし、インターネットに公開せず確認します。"
    >
      <div className="local-comparison">
        <div className={`local-pc ${step === 0 ? "emphasized" : ""}`}>
          <span className="eyebrow">今回の制作</span>
          <h2>自分のPC</h2>
          <div className="local-inner">
            <div>
              <b>Vite</b>
              <p>開発サーバー</p>
            </div>
            <span className="double-arrow">⇄</span>
            <div>
              <b>ブラウザ</b>
              <p>画面を表示</p>
            </div>
          </div>
          <code>http://localhost:5173</code>
          <p>
            localhostは自分自身を指す名前。
            <br />
            5173は接続先のポート番号の例。
          </p>
        </div>
        <div className={`remote-host ${step === 1 ? "emphasized" : ""}`}>
          <span className="eyebrow">外部公開する場合</span>
          <h2>インターネット上の配信先</h2>
          <div className="local-inner">
            <div>
              <b>配信サーバー</b>
              <p>ビルドしたファイル</p>
            </div>
            <span className="double-arrow">⇄</span>
            <div>
              <b>利用者</b>
              <p>別のPC・スマートフォン</p>
            </div>
          </div>
          <code>https://example.com</code>
          <p>
            配信先とアクセス設定が必要。
            <br />
            今回の制作実習はローカル確認まで。
          </p>
        </div>
      </div>
      <Note>
        localhostのURLを他の人に送っても、その人のPCからあなたのページは開けません。
      </Note>
    </Slide>
  );
}

export function DevTools({ step }: SceneProps) {
  const tabs = ["Elements", "Network", "Console", "Device Toolbar"];
  return (
    <Slide
      title="開発者ツールで、画面の根拠を調べる"
      lead="表示だけで判断せず、構造・取得ファイル・エラー・画面幅を確かめます。"
    >
      <div className="devtools-layout">
        <Browser>
          <div className="devtools-page">
            <h2>学生向けAIイベント</h2>
            <p>Web制作の基本を学びます。</p>
            <span>開催概要を見る</span>
          </div>
          <div className="devtools">
            <div className="devtools-tabs">
              {tabs.map((t, i) => (
                <span key={t} className={step === i ? "active" : ""}>
                  {t}
                </span>
              ))}
            </div>
            <pre>
              {
                [
                  "<main>\n  <h1>学生向けAIイベント</h1>\n  <p>Web制作の基本を学びます。</p>\n</main>\n\nh1 { color: #0c2039; }",
                  "名前                 状態        種類\nindex.html          200         document\nindex.css           200         stylesheet\nmain.js             200         script\nlogo.svg            200         image",
                  '> console.log("ページを確認")\nページを確認\n\nエラーが出たら、本文と発生した操作を記録する。',
                  "画面幅を変更して確認\n\n□ 文字が重なっていないか\n□ 横方向にはみ出していないか\n□ ボタンを操作できるか",
                ][step]
              }
            </pre>
          </div>
        </Browser>
        <div className="devtools-explain">
          <span className="eyebrow">講師による実演</span>
          <h2>{tabs[step]}</h2>
          <p>
            {
              [
                "DOMの構造と適用中のCSSを見る。文字色や余白をその場で変更し、見た目との関係を確かめる。",
                "ブラウザが要求したファイル、状態コード、取得にかかった時間などを調べる。",
                "JavaScriptの出力とエラーを調べる。赤い表示の有無だけでなく、エラー本文を読む。",
                "狭い画面幅を再現する。表示と操作の確認に使い、最後は可能な範囲で実機でも確認する。",
              ][step]
            }
          </p>
          <div className="small-callout">
            Elementsでの一時的な変更は、通常、ソースファイルには保存されません。
          </div>
        </div>
      </div>
    </Slide>
  );
}
