import type { SceneProps } from "../engine/types";
import {
  Card,
  CheckList,
  Code,
  Flow,
  Focus,
  Note,
  Reveal,
  Slide,
} from "../components/Slide";

export function HandsOn({ step }: SceneProps) {
  return (
    <Slide
      title="自分のWebサイトを、設計から改善まで作る"
      lead="初期化済みの環境を使い、1ページのサイトをローカルで動かすことを基本にします。"
      className="hands-on"
    >
      <Flow
        step={step}
        items={[
          {
            title: "準備・設計",
            detail: "テーマを決め、素材とdesign.mdを用意",
          },
          { title: "実装", detail: "設計を参照してCodexに制作を依頼" },
          { title: "確認・改善", detail: "画面を評価し、少なくとも1回修正" },
          { title: "保存", detail: "ビルド・表示・差分を確認して保存" },
        ]}
      />
      <div className="hands-on-scope">
        <div>
          <h2>今回扱う範囲</h2>
          <p>
            フロントエンドの表示と操作、PC・スマートフォンでの見え方、ローカル動作確認。
          </p>
        </div>
        <div>
          <h2>今回の必須範囲外</h2>
          <p>
            バックエンド、認証、決済、外部API、データベース、インターネット公開。
          </p>
        </div>
      </div>
      <Note>
        制作するサイトへのOpenAI
        API組み込みは不要です。Codexを使うための認証・利用枠は別途必要です。
      </Note>
    </Slide>
  );
}

export function Start({ step }: SceneProps) {
  return (
    <Slide
      title="まず、制作環境とテーマを確認する"
      lead="自由なテーマでも、誰に何を伝えるかを一文で説明できる範囲から始めます。"
    >
      <div className="two-columns">
        <div className="start-environment">
          <span className="eyebrow">環境を確認</span>
          <h2>配布フォルダをVS Codeで開く</h2>
          <CheckList
            items={[
              "READMEの手順と実行場所を確認",
              "Codexが利用できるか確認",
              "ターミナルで開発サーバーを起動",
            ]}
          />
          <Code label="配布プロジェクト内で実行">
            {
              "npm run dev\n# 表示されたLocalのURLをブラウザで開く\n# 起動中のターミナルは閉じない"
            }
          </Code>
        </div>
        <Focus active={step >= 1}>
          <div className="theme-sheet">
            <span className="eyebrow">テーマを決める</span>
            <h2>誰に、何を伝えるか</h2>
            <div>
              <span>制作テーマの例</span>
              <p>
                学生団体の紹介 / 研究の紹介 /<br />
                イベント案内 / ポートフォリオ
              </p>
            </div>
            <div>
              <span>一文で表す</span>
              <p>
                「新入生が活動内容を理解し、
                <br />
                見学方法を確認できるサイト」
              </p>
            </div>
            <div>
              <span>最初の範囲</span>
              <p>必要な情報を絞り、1ページにまとめる。</p>
            </div>
          </div>
        </Focus>
      </div>
      <Note>
        依存関係は事前準備で導入します。未導入の場合はREADMEに従い、ロックファイルがあればnpm
        ciを使います。
      </Note>
    </Slide>
  );
}

export function DesignPrompt({ step }: SceneProps) {
  return (
    <Slide
      title="設計の依頼：質問と資料から、要件を整理する"
      lead="最初に目的と素材を伝え、AIがまとめた設計書を自分で確認します。"
    >
      <div className="prompt-layout">
        <div className="prompt">
          <div className="prompt-label">Codexへの指示例：設計</div>
          <p>
            新入生に学生団体の活動を紹介する、
            <br />
            1ページのWebサイトを作りたいです。
          </p>
          <p>
            <strong>references/ と public/assets/ を確認し、</strong>
            <br />
            目的、対象者、掲載情報、デザイン、動作、完成条件を
            <br />
            私と対話して整理してください。
          </p>
          <p>
            未定の情報は確認事項として残し、
            <br />
            design.mdにまとめてください。
            <br />
            <strong>この段階では実装を始めないでください。</strong>
          </p>
        </div>
        <div className="prompt-check">
          <h2>設計書を読むときの確認</h2>
          <CheckList
            items={[
              "自分の制作目的と一致している",
              "掲載情報に不足や事実の誤りがない",
              "ボタンの動作が決まっている",
            ]}
          />
          <Reveal show={step >= 1}>
            <CheckList
              items={[
                "配色・文字・余白が具体的である",
                "未確定事項が明示されている",
                "完成条件を実際に確認できる",
              ]}
            />
            <div className="small-callout">
              内容を確認してから、実装を依頼する。
            </div>
          </Reveal>
        </div>
      </div>
    </Slide>
  );
}

export function ImplementationPrompt({ step }: SceneProps) {
  return (
    <Slide
      title="実装の依頼：参照先・範囲・検証を指定する"
      lead="設計書の内容を確定したら、使用する環境と確認してほしいことを渡します。"
    >
      <div className="prompt-layout">
        <div className="prompt">
          <div className="prompt-label">Codexへの指示例：実装</div>
          <p>
            <strong>design.mdとAGENTS.mdを確認し、</strong>
            <br />
            定義された要件に従って実装してください。
          </p>
          <p>
            既存のReact + Vite環境を使い、
            <br />
            references/ と public/assets/ の資料・素材を参照し、
            <br />
            PCとスマートフォンの両方で閲覧できるようにしてください。
          </p>
          <p>
            外部サービスへの公開は行わず、
            <br />
            <strong>ビルドと可能な範囲の動作確認を行い、</strong>
            <br />
            変更内容・検証結果・残る問題を説明してください。
          </p>
        </div>
        <div className="prompt-check">
          <h2>AIの作業を確認する</h2>
          <CheckList
            items={[
              "指定した設計と素材を参照したか",
              "追加した依存関係は必要か",
              "ビルドと動作確認の結果はどうか",
            ]}
          />
          <Reveal show={step >= 1}>
            <div className="small-callout">
              AIの「完了」という説明に加え、自分のブラウザで表示と操作を確認します。
            </div>
            <p className="support-text">
              作業ルールの例：設計書を読む／事実を補わない／外部公開をしない／変更と検証結果を説明する。
            </p>
          </Reveal>
        </div>
      </div>
    </Slide>
  );
}

export function Review({ step }: SceneProps) {
  return (
    <Slide
      title="成果物を、目的・表示・操作の3つで確認する"
      lead="design.mdを開き、完成条件とブラウザの実際の状態を照合します。"
    >
      <div className="three-columns review-columns">
        {[
          [
            "目的と情報",
            [
              "想定ユーザーに必要な情報がある",
              "原稿・日時・リンク先が正しい",
              "次に取る行動が分かる",
            ],
          ],
          [
            "表示とデザイン",
            [
              "情報の優先順位が伝わる",
              "文字・余白・配色が揃っている",
              "狭い画面でも読める",
            ],
          ],
          [
            "操作と品質",
            [
              "リンク・ボタンが動く",
              "キーボードでも操作できる",
              "エラーとビルド結果を確認した",
            ],
          ],
        ].map(([t, items], i) => (
          <Focus active={i <= step} key={String(t)}>
            <Card title={String(t)} tag={`確認 ${i + 1}`}>
              <CheckList items={items as string[]} />
            </Card>
          </Focus>
        ))}
      </div>
      <div className="review-record">
        <span>改善点の記録</span>
        <p>どこで ／ 何が起きたか ／ どうなってほしいか</p>
      </div>
      <Note>
        「見やすくして」だけでなく、問題の場所と期待する状態を伝えます。
      </Note>
    </Slide>
  );
}

export function ImprovementPrompt({ step }: SceneProps) {
  return (
    <Slide
      title="改善の依頼：観察した問題と、期待を伝える"
      lead="一度にすべてを変えず、確認できる単位で修正し、もう一度評価します。"
    >
      <div className="prompt-layout">
        <div className="prompt">
          <div className="prompt-label">Codexへの指示例：改善</div>
          <p>
            幅390pxで見ると、開催概要の文章と画像が重なり、
            <br />
            本文の右側が読めなくなっています。
          </p>
          <p>
            <strong>狭い画面では画像と文章を縦に配置し、</strong>
            <br />
            横にはみ出さず読めるよう修正してください。
          </p>
          <p>
            ネイビーを基調にした配色は維持し、
            <br />
            変更したレイアウト要件をdesign.mdにも反映してください。
            <br />
            <strong>
              修正後は同じ画面幅で確認し、ビルド結果を説明してください。
            </strong>
          </p>
        </div>
        <div className="prompt-check">
          <h2>伝える情報を揃える</h2>
          <div className="improvement-points">
            <div>
              <span>観察</span>
              <p>幅390px、開催概要で文章が重なる</p>
            </div>
            <div>
              <span>期待</span>
              <p>縦に配置し、本文を読める状態にする</p>
            </div>
            <Reveal show={step >= 1}>
              <div>
                <span>確認</span>
                <p>設計書を更新し、同じ条件で再確認する</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </Slide>
  );
}

export function Troubleshooting({ step }: SceneProps) {
  return (
    <Slide
      title="エラーは、起きた条件と本文を伝える"
      lead="原因を推測して指示する前に、実行場所・操作・メッセージを確認します。"
    >
      <div className="trouble-table">
        <div className="trouble-header">
          <span>症状</span>
          <span>最初に確認すること</span>
          <span>AIに渡す情報</span>
        </div>
        {[
          [
            "ページが開かない",
            "開発サーバーは起動中か。LocalのURLは正しいか。",
            "実行したコマンド・作業フォルダ・ターミナルの出力",
          ],
          [
            "画面が崩れる",
            "どの画面幅・操作で起きるか。再現するか。",
            "問題の箇所・画面幅・期待する表示",
          ],
          [
            "エラーで止まる",
            "ターミナルとConsoleのエラー本文を読む。",
            "最初のエラー本文・発生直前の変更・再現手順",
          ],
        ].map(([a, b, c], i) => (
          <Focus active={i <= step} key={a}>
            <div className="trouble-row">
              <h2>{a}</h2>
              <p>{b}</p>
              <p>{c}</p>
            </div>
          </Focus>
        ))}
      </div>
      <Note>
        認証や利用枠などで制作が止まったら、エラーを記録して講師・補助スタッフに相談します。
      </Note>
    </Slide>
  );
}

export function Save({ step }: SceneProps) {
  return (
    <Slide
      title="最終確認を行い、変更内容を保存する"
      lead="動いている画面に加え、ビルド結果と設計書・ファイルの差分を確かめます。"
    >
      <div className="two-columns">
        <div>
          <Code label="完成状態を確認するコマンド例">
            {
              "npm run build\n# 配信用のファイルを生成\n\nnpm run preview\n# 表示されたURLでビルド結果を確認\n\ngit diff\n# 変更内容を確認"
            }
          </Code>
          <p className="support-text">
            Gitはファイルの変更履歴を管理する道具です。コミットすると、その時点の状態を履歴として残せます。
          </p>
        </div>
        <div className="save-checks">
          <h2>保存前の確認</h2>
          <CheckList
            items={[
              "ローカルでページを表示できる",
              "主要な操作と狭い画面の表示を確認した",
              "少なくとも1回は改善を行った",
            ]}
          />
          <Reveal show={step >= 1}>
            <CheckList
              items={[
                "design.mdと実装が一致している",
                "ビルドが成功し、結果を確認した",
                "変更差分を読み、保存内容を確認した",
              ]}
            />
            <div className="small-callout">
              Gitを使う場合は、変更を確認してからコミットします。外部への公開は今回の範囲に含めません。
            </div>
          </Reveal>
        </div>
      </div>
    </Slide>
  );
}

export function Finish({ step }: SceneProps) {
  return (
    <article className="finish">
      <span className="cover-kicker">今日の振り返り</span>
      <h1>
        仕組みを理解し、
        <br />
        設計し、確かめる。
      </h1>
      <div className="finish-principles">
        {[
          ["理解する", "技術の役割を区別する"],
          ["設計する", "制作意図をdesign.mdに残す"],
          ["確かめる", "成果物を評価し、改善する"],
        ].map(([t, d], i) => (
          <Focus active={i <= step} key={t}>
            <div>
              <span>0{i + 1}</span>
              <h2>{t}</h2>
              <p>{d}</p>
            </div>
          </Focus>
        ))}
      </div>
      <Reveal show={step >= 2}>
        <div className="finish-share">
          <h2>制作物を共有する</h2>
          <p>
            誰のためのサイトか ／ 工夫した点 ／
            改善した点を、一つずつ紹介してください。
          </p>
        </div>
      </Reveal>
    </article>
  );
}

export function References() {
  return (
    <Slide
      title="参考資料"
      lead="講義の内容を確認したいときや、制作を続けたいときの公式資料です。"
    >
      <div className="reference-links">
        {[
          [
            "Webの基本",
            "MDN Web Docs：Webの学習",
            "https://developer.mozilla.org/ja/docs/Learn_web_development",
          ],
          ["React", "コンポーネント・Props・State", "https://react.dev/learn"],
          [
            "Vite / Node.js",
            "開発環境とJavaScript実行環境",
            "https://vite.dev/guide/",
          ],
          [
            "Motion",
            "Reactでのアニメーション",
            "https://motion.dev/docs/react",
          ],
          [
            "出力への応用",
            "PptxGenJS / Playwright / Remotion",
            "https://www.remotion.dev/docs/",
          ],
        ].map(([t, d, url]) => (
          <a key={t} href={url} target="_blank" rel="noreferrer">
            <span>{t}</span>
            <div>
              <h2>{d}</h2>
              <p>{url.replace("https://", "")}</p>
            </div>
            <span className="reference-link-label">公式資料</span>
          </a>
        ))}
      </div>
      <p className="references-extra">
        <a href="https://nodejs.org/en/learn" target="_blank" rel="noreferrer">
          Node.js
        </a>
        <a
          href="https://gitbrent.github.io/PptxGenJS/"
          target="_blank"
          rel="noreferrer"
        >
          PptxGenJS
        </a>
        <a
          href="https://playwright.dev/docs/intro"
          target="_blank"
          rel="noreferrer"
        >
          Playwright
        </a>
      </p>
      <Note>
        構成は本リポジトリの企画文書に基づきます。説明用のイベント名・時間配分・画面例は架空または例示です。
      </Note>
    </Slide>
  );
}
