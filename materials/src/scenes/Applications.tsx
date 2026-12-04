import { motion } from "motion/react";
import type { SceneProps } from "../engine/types";
import { Card, Code, Focus, Note, Reveal, Slide } from "../components/Slide";

export function Media({ step }: SceneProps) {
  return (
    <Slide
      title="設計情報を共有し、媒体ごとに表現を作る"
      lead="Webで扱う文章・素材・デザイン設定は、スライド、チラシ、動画にも活用できます。"
    >
      <div className="media-diagram">
        <div className="media-source">
          <span className="eyebrow">共通で管理する情報</span>
          <h2>イベント情報</h2>
          <p>名称・説明・対象者・素材</p>
          <div className="media-source-divider" />
          <h2>デザイン設定</h2>
          <p>配色・フォント・余白</p>
        </div>
        <svg
          className="media-branches"
          viewBox="0 0 300 570"
          aria-hidden="true"
        >
          {[65, 205, 345, 485].map((y, i) => (
            <motion.path
              key={y}
              d={`M0 275H120V${y}H295`}
              animate={{ pathLength: step >= i ? 1 : 0.12 }}
              transition={{ duration: 0.5 }}
            />
          ))}
        </svg>
        <div className="media-outputs">
          {[
            ["Webサイト", "React + Vite / Web"],
            ["スライド", "React / Web、PptxGenJS / PPTX"],
            ["チラシ・画像", "React + CSS + Playwright / PDF・PNG"],
            ["動画", "React + Remotion / MP4"],
          ].map(([t, d], i) => (
            <Focus active={i <= step} key={t}>
              <div className="media-output">
                <h2>{t}</h2>
                <p>{d}</p>
              </div>
            </Focus>
          ))}
        </div>
      </div>
      <Note>
        情報は共有できますが、画面比率・読む距離・操作・出力形式に合わせたレイアウトが必要です。
      </Note>
    </Slide>
  );
}

export function SlidesOutput({ step }: SceneProps) {
  return (
    <Slide
      title="ブラウザスライドとPPTXは、出力方法を分ける"
      lead="同じ原稿と配色から、それぞれの表示形式に合う要素を生成します。"
    >
      <div className="output-compare">
        <div>
          <span className="eyebrow">ブラウザで表示</span>
          <div className="mini-slide">
            <span>学生向けイベント</span>
            <h2>Web制作を学ぶ</h2>
            <div className="mini-slide-rule" />
            <p>講義・設計・制作実習</p>
          </div>
          <h2>React + CSS + Motion</h2>
          <p>
            16:9の画面に、文章・図解・段階表示を構成する。この講義資料も同じ仕組み。
          </p>
        </div>
        <Focus active={step >= 1}>
          <span className="eyebrow">PowerPointで編集</span>
          <div className="mini-pptx">
            <div className="pptx-selection">
              <span>Web制作を学ぶ</span>
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="pptx-shape">図形</div>
            <p>編集可能なテキスト・図形を生成</p>
          </div>
          <h2>PptxGenJS</h2>
          <p>
            テキストや図形など、PowerPointの要素を生成する。画像化した箇所は文字や図形として編集できない。
          </p>
        </Focus>
      </div>
      <Note>
        ブラウザ画面の自動変換ではありません。原稿・設定を共有し、PPTX用の配置処理を別に用意します。
      </Note>
    </Slide>
  );
}

export function Flyer({ step }: SceneProps) {
  return (
    <Slide
      title="印刷物と画像は、出力サイズを先に決める"
      lead="A4の紙面とSNS画像では、縦横比・文字の大きさ・読まれ方が異なります。"
    >
      <div className="flyer-layout">
        <div className="flyer-paper">
          <span>説明用の架空イベント</span>
          <h2>
            学生向け
            <br />
            AIイベント
          </h2>
          <div className="flyer-rule" />
          <h3>Web制作の基本を学ぶ</h3>
          <p>
            講義で仕組みを理解し、
            <br />
            設計と制作に取り組みます。
          </p>
          <div className="flyer-meta">対象者・プログラム・申込方法</div>
          <div className="flyer-caption">A4：210 × 297 mm</div>
        </div>
        <div className="flyer-explain">
          <Code label="出力までの流れ">
            {
              "React + CSSで紙面を構成\n           ↓\nブラウザでフォントと画像を読み込む\n           ↓\nPlaywrightでPDF / PNGを生成"
            }
          </Code>
          <Reveal show={step >= 1}>
            <div className="two-columns compact">
              <Card title="PDFで確認">
                改ページ・余白・文字切れ・画像解像度を確認。印刷用途では仕上がりも確かめる。
              </Card>
              <Card title="PNGで確認">
                画像の幅と高さを指定。小さく表示しても主要な文字が読めるかを確認。
              </Card>
            </div>
          </Reveal>
        </div>
      </div>
      <Note>
        フォントと画像の読み込みが終わってから出力し、生成されたファイルを開いて確認します。
      </Note>
    </Slide>
  );
}

export function Video({ step }: SceneProps) {
  return (
    <Slide
      title="動画は、時刻に対応する画面を作る"
      lead="Remotionでは、フレーム番号に応じてReactの表示を変え、動画に書き出せます。"
    >
      <div className="video-layout">
        <div className="video-frame">
          <span className="video-example">説明用の15秒動画</span>
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="eyebrow">
              {["導入", "内容の紹介", "次の行動"][step]}
            </span>
            <h2>
              {["Web制作を学ぶ", "講義・設計・制作", "開催概要を確認"][step]}
            </h2>
            <p>
              {
                [
                  "学生向けAIイベント",
                  "自分のサイトを、実際に作る",
                  "対象者・プログラム・申込方法",
                ][step]
              }
            </p>
          </motion.div>
          <span className="video-time">
            {["00:00", "00:05", "00:10"][step]} / 00:15
          </span>
        </div>
        <div className="video-notes">
          <h2>時間を設計する</h2>
          <p>
            フレーム番号から、文字の位置や透明度を決める。視聴者が読める表示時間を取る。
          </p>
          <div className="formula">
            <b>30 fps × 15 秒</b>
            <span>450フレーム</span>
          </div>
          <p className="caption">
            説明用の計算例。実際のfpsと長さは制作時に決めます。
          </p>
        </div>
      </div>
      <div className="timeline">
        {["導入 0–5秒", "内容 5–10秒", "行動 10–15秒"].map((t, i) => (
          <div className={i === step ? "active" : ""} key={t}>
            <span>{t}</span>
            <motion.div animate={{ scaleX: i <= step ? 1 : 0 }} />
          </div>
        ))}
      </div>
      <Note>
        スライドは発表者の操作、動画は時間が表示を進めます。音源・フォントの利用条件も確認します。
      </Note>
    </Slide>
  );
}
