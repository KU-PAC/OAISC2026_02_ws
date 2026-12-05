# 最新の公開状態

確認日：2026年12月5日（Asia/Tokyo）。既存AWS構成へ研究レビュー版のサンプルを公開しました。

| 項目 | 結果 |
| --- | --- |
| 公開URL | https://student-ai-guide.dev.kupac.org |
| AWS | アカウント366950153268、プロファイルkupac、東京リージョン |
| S3 | oai-sc-2026-02-sample-366950153268 |
| CloudFront | E2EQR1OTW39E7F / dpnku0z1iv2ra.cloudfront.net |
| 更新対象 | サンプルのWeb・PDF・PPTX・60秒MP4・ポスター・説明文 |
| 公開用ファイル | 506ファイル、17,358,762バイト |
| キャッシュ更新 | CloudFront無効化の完了を確認 |
| 公開内容 | 全506ファイルのSHA-256・MIME・キャッシュ指定が準備済みファイルと一致 |
| HTTP | HTTPSのトップ200、HTTPからHTTPSへの301、存在しないアセットは実際の403/404 |
| 実ブラウザ | PC・390px表示、研究図表、アンカー、非同期コピー、60秒動画のメタデータと実再生。ブラウザエラーなし |

内容更新は `deploy.mjs --execute --site=sample`、公開検証は `verify.mjs --site=sample` を使用しました。インフラは既存の配信先を利用しています。

マニフェスト、公開検証記録、スクリーンショット、更新前index.htmlのS3バージョンはGit管理外の `.build/` に保存しています。内容更新の手順は [README.md](README.md) を参照してください。

---

# 初期化前の実施結果（履歴）

2026年12月5日にTerraform初期化前で停止した時点の記録です。現在の公開状態は上記を参照してください。

## 実装とパラメータ

- 講義：`https://web-design-workshop.dev.kupac.org`。ビルド元 `materials/`。
- サンプル：`https://student-ai-guide.dev.kupac.org`。ビルド元 `sample/website/`。
- AWSアカウント・プロファイル・リージョン・証明書・既存ゾーン・stateバケットは `ref/infra` から設定。
- リソース名は `oai-sc-2026-02` で分離。stateキーは `webpage/oai-sc-2026-02/terraform.tfstate`。
- 参照元の設定・リソース・state・planは変更していません。ロックファイルだけを再利用しています。

## 実行した確認

| 確認 | 結果 |
| --- | --- |
| Terraformの整形・HCL構文 | `terraform fmt -check materials/infra` 成功 |
| JS構文 | 準備・事前確認・配信・検証スクリプトの `node --check` 成功 |
| ローカルテスト | 8件成功。入力、証明書の対象、キャッシュ、MIME、アップロード順、公開先、配布ファイルの取り扱いを確認 |
| 講義ビルド | 4ファイル、472,583バイトを `.build/materials/` に準備 |
| サンプルビルド | 504ファイル、14,037,393バイトを `.build/sample/` に準備 |
| 配布ファイル | Webに同梱するPDF・PPTX・MP4が各媒体の出力とSHA-256で一致 |
| 実ブラウザ | ステージングした静的ファイルから、講義スライドとAI活用ガイドが別々に表示されることを確認。ブラウザエラーなし |
| サンプルのダウンロード | PDF・PPTX・MP4のHTTP応答と実ファイルのシグネチャを確認 |
| 存在しないアセット | HTMLへフォールバックせず404を返すことを確認 |
| 公開dry-run | `node materials/infra/deploy.mjs --dry-run` 成功。実際のAWS操作なし |

マニフェスト、ブラウザ確認結果、スクリーンショットはGit管理外の `.build/` に保存しています。配布するのは `.build/materials/`・`.build/sample/` のみです。

## AWSの読み取り確認

SSO期限切れをユーザーが再認証した後、`preflight.mjs` が成功しました。

| 対象 | 確認結果 |
| --- | --- |
| プロファイル | `kupac` |
| STSアカウント | `366950153268`、設定と一致 |
| ACM | 指定のus-east-1証明書がISSUED、両ホストをカバー |
| 公開ゾーン | `kupac.org`、Zone ID `Z065688913S02H8JQJUG` |
| 子ゾーン | `dev.kupac.org` へのNS委任なし |
| 公開予定ホスト | 2ホストとも同名DNSレコードなし |
| stateバケット | 指定アカウント所有のバケットにアクセス可能 |

AWSの確認は読み取りAPIのみです。state本文の取得・書き込み、リソース作成は行っていません。

## 未実行と次の作業

`terraform init`・`validate`・`plan`・`apply`、アップロード、CloudFront無効化、DNS作成は未実行です。`materials/infra/.terraform/` は作成していません。

次は [README.md](README.md) の手順で `terraform -chdir=materials/infra init` から開始できます。プロバイダースキーマに基づく検証、state・ロックの書き込み権限、AWSの作成権限、バケット名・CloudFront Aliasの最終競合は、その先の検証事項として残ります。
