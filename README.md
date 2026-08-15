# White Bridge Partners 公式サイト

社会保険労務士法人ホワイトブリッジパートナーズの公式ブランドサイト。
Next.js 15 (App Router) + TypeScript + Tailwind CSS + Framer Motion で構築。

## セットアップ

```bash
npm install
npm run dev      # 開発サーバー起動 (http://localhost:3000)
npm run build    # 本番ビルド
npm run start    # 本番サーバー起動
npm run lint     # ESLint
npm run typecheck # 型チェック (tsc --noEmit)
```

`npm run build` / `npm run lint` / `npm run typecheck` はいずれもエラーなく完了することを確認済みです。

## 技術構成

- Next.js 15 (App Router) / React 19 / TypeScript (strict)
- Tailwind CSS v3(デザイントークンは `tailwind.config.ts` に集約)
- Framer Motion(`components/motion/FadeIn.tsx`, `components/motion/LineDraw.tsx` の2種類のみを使い回し)
- コンテンツ: `content/journal/*.mdx`(gray-matter + next-mdx-remote/rsc)
  - 記事取得ロジックは `lib/journal.ts` に集約。将来 microCMS 等へ移行する場合は、このファイルの内部実装を差し替えるだけで済む設計。
- フォント: `next/font/google` で Noto Sans JP / Noto Serif JP / Inter / Cormorant Garamond を読み込み、CSS変数化

## ページ一覧

| パス | 内容 |
| --- | --- |
| `/` | トップページ(HERO〜CONTACTの10セクション) |
| `/about` | 私たちについて(名称の由来・法人概要) |
| `/philosophy` | 理念(PHILOSOPHY・BRIDGEの深掘り) |
| `/message` | 法人代表メッセージ |
| `/kobe-message` | 神戸オフィス代表メッセージ |
| `/services` | サービス一覧(12項目) |
| `/services/[slug]` | サービス個別ページ(例: `/services/advisory`) |
| `/offices` | 拠点一覧(中嶋事務所・つのふり事務所) |
| `/team` | 代表2名紹介 |
| `/recruit` | 採用情報 |
| `/journal` | Bridge Journal 記事一覧 |
| `/journal/[slug]` | Bridge Journal 記事詳細(MDX) |
| `/contact` | お問い合わせ |
| `/privacy` | プライバシーポリシー |

サイトマップ(`/sitemap.xml`)・robots(`/robots.txt`)・OGP画像(`/opengraph-image`)は自動生成されます。

## ディレクトリ構成

```
app/            各ページ(App Router)
components/
  layout/       Header, Footer
  ui/           Container, SectionHeading, Button, Card, BridgeLine, PageHero
  home/         トップページの10セクション
  motion/       FadeIn, LineDraw(アニメーション共通コンポーネント)
  team/         代表メッセージ共通コンポーネント
  contact/      お問い合わせフォーム
content/journal/  Bridge Journal 記事(MDX)
data/           サイト全体の定数・サービス・拠点・代表者データ
lib/            記事取得・metadata生成・構造化データ(JSON-LD)のヘルパー
```

## デザインシステム

- カラー: ネイビー `#0D1B2A` / ゴールド `#B79A5B` / ホワイト・ライトグレー・チャコール(`tailwind.config.ts` の `theme.extend.colors`)
- タイポグラフィ: 見出し=Cormorant Garamond + Noto Serif JP、本文=Inter + Noto Sans JP
- ゴールドは見出し・ボタン・細線・アイコンなど、限定的なアクセントとしてのみ使用
- モーション: `FadeIn`(フェード+スライドイン)、`LineDraw`(橋の線を思わせるSVGストロークアニメーション)のみを使用し、演出を抑制

## CMSについて

現状は `content/journal/*.mdx` によるローカルMarkdown/MDX管理です。将来microCMSなど外部CMSへ移行する場合は、`lib/journal.ts` の関数(`getAllJournalEntries` / `getJournalEntryBySlug`)の内部実装をAPI呼び出しに差し替えるだけで、ページ側のコードは変更不要です。

## お問い合わせフォームについて(重要)

`/contact` のフォームは、現状 **メールソフト起動(mailto)による仮実装** です。送信ボタンを押すと、入力内容を件名・本文に埋め込んだ `mailto:` リンクが開きます。バックエンドの送信処理は接続されていません。

本番公開前に、以下のいずれかで実際の送信処理を接続することを推奨します。

- Next.js の Route Handler(`app/api/contact/route.ts`)を作成し、SendGrid / Resend 等のメール送信APIと連携
- Formspree / HubSpot Forms 等の外部フォームサービスと連携

## 本番公開までに差し替えが必要な情報

以下はすべて仮の情報・プレースホルダーです。公開前に必ず正式な情報へ差し替えてください。

### 法人情報(`data/site.ts`)
- `url`: 本番ドメイン(現状はダミードメイン)
- `email`: `hello@sr-wbp.jp`(反映済み)
- 電話番号: 方針により非掲載(サイト上のどこにも表示していません)
- `headOfficeAddress`: 中嶋事務所の住所を反映済み(山形県山形市旅篭町2丁目2-26 庄司ビル5階)
- `establishedOn` / `establishedOnDisplay`: 設立日(2025年9月5日)を反映済み
- `corporateNumber`: 法人番号(7390005009132)を反映済み
- `sns`: SNSアカウントURL(note, X, Facebookなど運用するもの)

### 拠点情報(`data/offices.ts`)
- 中嶋事務所(山形県山形市旅篭町2丁目2-26 庄司ビル5階)・つのふり事務所(兵庫県神戸市中央区琴ノ緒町4丁目5-7 商工印刷ビル220)の住所は反映済みです
- 電話番号は方針により非掲載です
- 拠点外観の写真は未取得のため、現状は各事務所のロゴ(`public/logo/nakajima_logo.jpg`, `public/logo/tsunofuri_logo.jpg`)を表示しています。外観写真が用意できましたら、`app/offices/page.tsx` の該当箇所を `next/image` で差し替え・併用してください

### 代表者情報(`data/team.ts`)
- 法人代表: 中嶋 英統(Hidenori Nakajima)/ 神戸オフィス代表: 角振 摩利子(Mariko Tsunofuri)— 氏名・経歴・資格・プロフィール写真(`public/team/nakajima.png`, `public/team/tsunofuri.png`)はすべて反映済みです
- 経歴・メッセージ本文は、いただいた原稿をもとに作成した文章です。事実確認の上、必要に応じて修正してください。

### その他
- `/recruit` の募集職種・雇用条件(現状は一般的なプレースホルダー内容)
- `/privacy` のプライバシーポリシー本文(一般的な雛形です。専門家の確認を推奨します)
- OGP画像(`app/opengraph-image.tsx`)は動的生成のブランドカードです。写真ベースのOGP画像に差し替える場合は `app/opengraph-image.tsx` を編集するか、`public/` に画像を配置し `layout.tsx` の `openGraph.images` を設定してください。
- ファビコン(現状未設定。`app/icon.png` 等を追加してください)
- HERO・各セクションの背景は写真素材を使わず、光・グラデーション・SVGラインによる抽象表現で構成しています。ブランド写真(オフィス風景・代表者ポートレート等)を用意できた場合は、`components/home/Hero.tsx` や `app/offices/page.tsx` の該当箇所に `next/image` で差し込むことを推奨します。

## ロゴについて

`public/logo/` に横長版(`WhiteBridge_yoko_white.png`)と縦積み版(`WhiteBridge_tate_white.png`)を配置し、以下のように使い分けています。

- ヘッダー: 横長版(常時ライト背景のため、黒文字ロゴがそのまま使用可能)
- フッター: 縦積み版(背景をネイビーからライトグレーに変更して使用)

いずれも黒文字のロゴのため、ネイビー背景の上には配置していません(HEROなど)。ネイビー背景でもロゴを使いたい場合は、白抜き(反転)版の書き出しをご用意ください。

## アクセシビリティ

- 見出し階層(h1〜h3)を各ページで整理
- 「メインコンテンツへ移動」スキップリンクを設置
- フォーカスリング(`:focus-visible`)をゴールドで統一
- 装飾用SVG・アイコンには `aria-hidden="true"` を付与
- コントラスト比を意識したカラー設計(本文はチャコール、背景はホワイト/ミスト/ネイビー)

## SEO

- `lib/metadata.ts` で各ページの title / description / OGP / canonical を一元生成
- `lib/structured-data.ts` で組織(LegalService)・記事(Article)のJSON-LD構造化データを出力
- `app/sitemap.ts` / `app/robots.ts` で動的にsitemap.xml / robots.txtを生成
