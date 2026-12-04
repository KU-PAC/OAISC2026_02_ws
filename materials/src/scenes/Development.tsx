import { motion } from "motion/react";
import type { SceneProps } from "../engine/types";
import { Browser, Card, Code, Focus, Note, Slide } from "../components/Slide";

export function Stack({ step }: SceneProps) {
  return (
    <Slide
      title="React・Vite・Node.jsは、役割が異なる"
      lead="画面を作るライブラリと、開発を支えるツール・実行環境を区別します。"
    >
      <div className="stack-diagram">
        <div className="stack-development">
          <span className="eyebrow">開発するPC</span>
          <Focus active={step >= 0}>
            <div className="stack-layer">
              <b>Node.js</b>
              <span>JavaScriptをPC上で実行する環境</span>
            </div>
          </Focus>
          <Focus active={step >= 1}>
            <div className="stack-layer inset">
              <b>npm</b>
              <span>パッケージを導入・管理し、定義されたコマンドを実行</span>
            </div>
            <div className="stack-layer inset vite">
              <b>Vite</b>
              <span>開発サーバー・コード変換・ビルドを提供</span>
            </div>
          </Focus>
          <div className="stack-source">
            ソースコード：React / TypeScript / CSS
          </div>
        </div>
        <svg className="stack-bridge" viewBox="0 0 150 230" aria-hidden="true">
          <path d="M4 115h130m-18-12 18 12-18 12" />
          <text x="70" y="77">
            変換・配信
          </text>
        </svg>
        <Focus active={step >= 2} className="stack-browser">
          <Browser>
            <div className="stack-react">
              <svg viewBox="0 0 200 180" aria-hidden="true">
                <g>
                  <ellipse cx="100" cy="90" rx="88" ry="32" />
                  <ellipse
                    cx="100"
                    cy="90"
                    rx="88"
                    ry="32"
                    transform="rotate(60 100 90)"
                  />
                  <ellipse
                    cx="100"
                    cy="90"
                    rx="88"
                    ry="32"
                    transform="rotate(120 100 90)"
                  />
                  <circle cx="100" cy="90" r="7" />
                </g>
              </svg>
              <h2>React</h2>
              <p>
                部品と状態からUIを構築する。
                <br />
                今回のUIはブラウザで実行する。
              </p>
            </div>
          </Browser>
        </Focus>
      </div>
      <Note>Node.jsを使うことは、バックエンドを作ることを意味しません。</Note>
    </Slide>
  );
}

export function ViteFlow({ step }: SceneProps) {
  return (
    <Slide
      title="開発中の確認と、配信用の生成を分ける"
      lead="開発は変更しやすさを重視し、ビルドでは配信に使う静的ファイルを生成します。"
    >
      <div className="workflow-lanes">
        <div className={`workflow-lane ${step === 0 ? "active" : ""}`}>
          <span className="eyebrow">開発中</span>
          <code>npm run dev</code>
          <div className="workflow-line">
            <span>ソースを編集</span>
            <b>→</b>
            <span>Viteが変更を反映</span>
            <b>→</b>
            <span>ブラウザで確認</span>
          </div>
          <p>
            HMRにより、変更を素早く画面へ反映する。開発サーバーを起動したまま作業する。
          </p>
        </div>
        <div className={`workflow-lane ${step >= 1 ? "active" : ""}`}>
          <span className="eyebrow">完成状態の確認</span>
          <code>npm run build</code>
          <div className="workflow-line">
            <span>React・TS・CSS</span>
            <b>→</b>
            <span>配信用ファイルを生成</span>
            <b>→</b>
            <span>dist/</span>
          </div>
          <p>
            生成後に <code>npm run preview</code>{" "}
            で確認する。previewは本番運用用のサーバーではない。
          </p>
        </div>
      </div>
      <Note>
        これらは配布プロジェクトのpackage.jsonに定義するコマンドです。実行するフォルダも確認します。
      </Note>
    </Slide>
  );
}

export function Components({ step }: SceneProps) {
  return (
    <Slide
      title="Reactでは、画面を部品に分けて組み立てる"
      lead="コンポーネントは、表示と処理をまとめた再利用可能なUIの部品です。"
    >
      <div className="two-columns component-layout">
        <div className="component-tree">
          <div className="tree-root">App</div>
          <div className="tree-branches">
            {[
              "Header",
              "Hero",
              "EventInformation",
              "EventCard × 3",
              "Footer",
            ].map((name, i) => (
              <motion.div
                key={name}
                animate={{
                  backgroundColor: step >= 1 && i === 3 ? "#0c2039" : "#eef2f6",
                  color: step >= 1 && i === 3 ? "#ffffff" : "#0c2039",
                  x: step >= 1 && i === 3 ? 14 : 0,
                }}
              >
                <code>{name}</code>
                <span>
                  {
                    [
                      "ナビゲーション",
                      "最も伝えたい内容",
                      "開催概要",
                      "繰り返す情報",
                      "補足情報",
                    ][i]
                  }
                </span>
              </motion.div>
            ))}
          </div>
        </div>
        <Browser>
          <div className="component-preview">
            <div className="component-block header">Header</div>
            <div className="component-block hero">
              Hero<p>学生向けAIイベント</p>
            </div>
            <div className="component-block info">EventInformation</div>
            <div
              className={`component-card-row ${step >= 1 ? "highlight" : ""}`}
            >
              {["講義", "設計", "制作"].map((t) => (
                <div key={t}>
                  <span>EventCard</span>
                  <b>{t}</b>
                </div>
              ))}
            </div>
            <div className="component-block footer">Footer</div>
          </div>
        </Browser>
      </div>
      <Note>
        {step === 0
          ? "どの情報をまとめるかで、部品の分け方を考えます。"
          : "同じ部品を再利用すると、見た目と動作を揃え、一括で修正しやすくなります。"}
      </Note>
    </Slide>
  );
}

export function Props({ step }: SceneProps) {
  return (
    <Slide
      title="Propsは、部品へ渡すデータ"
      lead="同じコンポーネントでも、文章や設定を渡し分けることで、異なる内容を表示できます。"
    >
      <div className="two-columns props-layout">
        <Code label="App.tsx：同じ部品に異なるデータを渡す">
          {
            '<EventCard\n  title="講義"\n  description="Webの仕組みを学ぶ"\n/>\n\n<EventCard\n  title="制作"\n  description="自分のサイトを作る"\n/>'
          }
        </Code>
        <div className="props-results">
          {[
            ["講義", "Webの仕組みを学ぶ"],
            ["制作", "自分のサイトを作る"],
          ].map(([t, d], i) => (
            <Focus active={i <= step} key={t}>
              <div className="props-arrow">title / description ↓</div>
              <div className="example-event-card">
                <span>EventCard</span>
                <h2>{t}</h2>
                <p>{d}</p>
              </div>
            </Focus>
          ))}
        </div>
      </div>
      <Note>
        Propsは親から子へ渡します。子のコンポーネントは、受け取ったPropsを直接書き換えません。
      </Note>
    </Slide>
  );
}

export function State({ step }: SceneProps) {
  return (
    <Slide
      title="Stateが変わると、対応する画面が更新される"
      lead="開閉などの変化する情報をStateで保持し、その値に応じてUIを記述します。"
    >
      <div className="two-columns state-layout">
        <div>
          <Code label="メニューの開閉：状態に対して表示を定義">
            {
              "const [open, setOpen] = useState(false);\n\n<button onClick={() => setOpen(!open)}>\n  メニュー\n</button>\n\n{open && <nav>\n  開催概要　プログラム\n</nav>}"
            }
          </Code>
          <div className="state-value">
            <span>現在のState</span>
            <motion.code
              key={step}
              initial={{ opacity: 0.4 }}
              animate={{ opacity: 1 }}
            >
              open = {step === 1 ? "true" : "false"}
            </motion.code>
          </div>
        </div>
        <div>
          <Browser>
            <div className="state-preview">
              <div className="state-nav">
                <b>学生向けイベント</b>
                <span className="mock-button">メニュー</span>
              </div>
              <motion.div
                className="state-menu"
                initial={false}
                animate={{
                  height: step === 1 ? 80 : 0,
                  opacity: step === 1 ? 1 : 0,
                }}
              >
                <span>開催概要</span>
                <span>プログラム</span>
              </motion.div>
              <div className="state-page">
                <h2>AIとWeb制作を学ぶ</h2>
                <p>講義と制作実習で、基本を確かめます。</p>
              </div>
            </div>
          </Browser>
          <div className="state-cycle">
            <span>操作</span>
            <b>→</b>
            <span>Stateを更新</span>
            <b>→</b>
            <span>再描画</span>
          </div>
          <p className="support-text">
            {
              [
                "初期状態：falseなので、メニューを表示しない。",
                "クリック後：trueに更新し、メニューを表示する。",
                "もう一度クリック：falseに戻し、メニューを閉じる。",
              ][step]
            }
          </p>
        </div>
      </div>
      <Note>
        宣言的UI：変更の手順を並べるのではなく、「現在の状態なら何を表示するか」を定義します。
      </Note>
    </Slide>
  );
}

export function TypeScript({ step }: SceneProps) {
  return (
    <Slide
      title="TSXは、型とUIを一緒に記述する形式"
      lead="TypeScriptはデータの型を検査し、JSXはJavaScriptの中でUIの構造を表します。"
    >
      <div className="two-columns">
        <Code label="EventCard.tsx">
          {
            "type Props = {\n  title: string;\n  capacity: number;\n};\nfunction EventCard({ title, capacity }: Props) {\n  return <article>\n    <h2>{title}</h2>\n    <p>定員：{capacity}名</p>\n  </article>;\n}"
          }
        </Code>
        <div className="explain-rows">
          <Focus active={step === 0}>
            <div>
              <span className="eyebrow">TypeScript</span>
              <h2>渡すデータの型を確認する</h2>
              <p>
                titleは文字列、capacityは数値。型の不一致を開発中に見つけやすくする。
              </p>
            </div>
          </Focus>
          <Focus active={step >= 1}>
            <div>
              <span className="eyebrow">JSX / TSX</span>
              <h2>部品が返すUIを記述する</h2>
              <p>
                波括弧の中でデータを参照し、見出しや段落に埋め込む。TSXは型付きのJSX記述に使う拡張子。
              </p>
            </div>
          </Focus>
        </div>
      </div>
      <Note>
        ブラウザにTSXをそのまま渡すのではなく、開発ツールでJavaScriptへ変換します。
      </Note>
    </Slide>
  );
}

export function Workspace({ step }: SceneProps) {
  const rows = [
    ["design.md", "何を、誰に、どのように作るか"],
    ["AGENTS.md", "AIが守る作業ルール"],
    ["references/", "原稿・参考資料・素材の出典"],
    ["public/assets/", "実際に表示する画像やロゴ"],
    ["src/", "React・TypeScript・CSSの実装"],
    ["package.json", "依存関係と実行コマンド"],
    ["package-lock.json", "依存パッケージの解決結果を記録"],
  ];
  return (
    <Slide
      title="ワークスペースの中に、設計・資料・実装を揃える"
      lead="VS Codeでプロジェクトのフォルダ全体を開き、Codexが参照できる場所に情報を置きます。"
    >
      <div className="workspace-layout">
        <div className="file-tree">
          <div className="file-tree-head">制作プロジェクト</div>
          {rows.map(([name, detail], i) => (
            <div
              className={(step === 0 ? i < 4 : i >= 4) ? "active" : ""}
              key={name}
            >
              <code>{name}</code>
              <span>{detail}</span>
            </div>
          ))}
        </div>
        <div className="workspace-side">
          <Card title="README.mdで手順を確認" tag="まず読む">
            起動するフォルダ、必要な環境、コマンド、確認方法を読む。
          </Card>
          <Card title="ターミナルと差分を見る" tag="作業を確認">
            Codexが実行するコマンドと、変更されたファイルを確認する。必要に応じてエラー本文を渡す。
          </Card>
        </div>
      </div>
      <Note>
        design.mdはReactやViteの必須ファイルではなく、今回採用する設計管理の方法です。
      </Note>
    </Slide>
  );
}

export function Responsibilities({ step }: SceneProps) {
  return (
    <Slide
      title="人間が目的を決め、AIと実装・検証を進める"
      lead="AIに作業を任せるためにも、人間が判断できる設計と確認基準を用意します。"
    >
      <div className="responsibility-table">
        <div className="responsibility-head">
          <span>工程</span>
          <span>人間が担うこと</span>
          <span>AIに委任すること</span>
        </div>
        {[
          [
            "設計",
            "目的・ユーザー・優先順位を決める",
            "質問し、要件や設計案を整理する",
          ],
          ["実装", "要件と制約を確認する", "コードを書く・コマンドを実行する"],
          [
            "検証",
            "見た目・使いやすさ・内容を評価する",
            "ビルド・動作確認・不具合調査を行う",
          ],
          ["改善", "変更方針と完成を判断する", "設計書と実装を更新する"],
        ].map(([a, b, c], i) => (
          <Focus active={i <= step} key={a}>
            <div className="responsibility-row">
              <b>{a}</b>
              <p>{b}</p>
              <p>{c}</p>
            </div>
          </Focus>
        ))}
      </div>
      <Note>
        成果物の正しさ、公開する情報、利用する素材、最終的な意思決定は、人間が確認します。
      </Note>
    </Slide>
  );
}
