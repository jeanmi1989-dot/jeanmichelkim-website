# ピアニスト公式サイト — 編集・公開ガイド

ビルド不要（Node.jsなどのインストール不要）の静的サイトです。
HTML/CSS/JSのファイルをそのまま編集して、そのままアップロードすれば公開できます。

## 1. まずはローカルで確認する

`index.html` をダブルクリックしてブラウザで開けば、その場で確認できます。
（写真が無い箇所は自動でプレースホルダー表示になります）

## 2. 内容を編集する — 触るのはこの5ファイルだけ

すべて `js/data/` フォルダの中にあります。コードは書かず、日本語・フランス語・英語の
文章と数値を書き換えるだけで反映されます。

| ファイル | 編集する内容 |
|---|---|
| `js/data/content.js` | サイト名、各ページの見出し、トップページの紹介文、**プロフィール本文（経歴）** |
| `js/data/schedule.js` | **コンサートの追加・編集**（日付・都市・会場・プログラム） |
| `js/data/press.js` | 批評・レビューの引用 |
| `js/data/discography.js` | CD情報 |
| `js/data/gallery.js` | ギャラリー写真のリスト |

各ファイルの先頭にコメントで書き方の説明が入っています。
`【要編集】` と書かれている部分は、公開前に必ずご自身の内容に差し替えてください。

### コンサートを1件追加する例（`js/data/schedule.js`）

```js
{
  date: "2026-12-05",
  time: "20:00",
  city: { fr: "Nice", ja: "ニース", en: "Nice" },
  venue: { fr: "Opéra de Nice", ja: "ニース歌劇場", en: "Opéra de Nice" },
  program: {
    fr: "Liszt — Années de pèlerinage",
    ja: "リスト：巡礼の年",
    en: "Liszt — Années de pèlerinage"
  },
  ticketUrl: "https://...",
  featured: false
},
```

配列 `SCHEDULE` の中にこのブロックを1つ追加するだけです。日付順の並び替え・
「今後の公演／過去の公演」の振り分けは自動で行われます。

**データを編集したら、公開前に必ず `node tools/build.mjs` を実行してください**（下の「8. 検索エンジン対応」参照）。

## 3. 写真を入れる

`images/README.md` を参照してください。ファイル名を合わせて `images/` フォルダに
置くだけで反映されます（コード変更不要）。

## 4. 公開する（デプロイ）

このサイトは **GitHub Pages** で公開されています（GitHubリポジトリに
push すると、1分ほどで自動的に本番サイトへ反映されます）。

- リポジトリ: https://github.com/jeanmi1989-dot/jeanmichelkim-website
- 公開URL: https://jeanmichelkim.com

通常は、Claudeに「〇〇を直して」と依頼すれば、編集からpushまで
すべて代行します。手動で更新する場合は、変更後に以下を実行してください。

```
git add -A
git commit -m "変更内容のメモ"
git push
```

お問い合わせフォームは **Formspree**（https://formspree.io）を利用しています。
届いたメッセージは登録したGmail宛に届きます。

## 5. サイト構成

```
index.html         トップページ
biography.html      プロフィール（経歴）
schedule.html        コンサート・カレンダー
press.html            批評・レビュー
discography.html      ディスコグラフィー（CD）
gallery.html           写真ギャラリー
contact.html            コンタクト
css/style.css            デザイン（配色・フォント・レイアウト）
js/i18n.js                言語切り替えの仕組み（触らなくてOK）
js/components.js          共通ヘッダー・フッター（ナビゲーションの追加はここ）
js/render.js               動的表示の仕組み（触らなくてOK）
js/main.js                  起動処理（触らなくてOK）
js/data/                     ← 編集するのはここだけ
images/                        写真・動画
```

## 6. 言語切り替えについて（2026年12月から言語別URL）

| 言語 | URL |
|---|---|
| フランス語（既定） | https://jeanmichelkim.com/ |
| 日本語 | https://jeanmichelkim.com/ja/ |
| 英語 | https://jeanmichelkim.com/en/ |

- `ja/` と `en/` のHTMLは `node tools/build.mjs` が自動生成します。**直接編集しないでください**
  （ルートのフランス語HTMLと `js/data/` を編集 → build）。
- 右上の「FR / JA / EN」は同じページの別言語版へのリンクです。選んだ言語は記憶され、
  次回以降はその言語のページに自動で移ります。
- 以前の `?lang=ja` などのリンクも引き続き使えます（該当言語のページに移ります）。
- 初めての訪問者には、ブラウザの言語が違う場合だけ「日本語のページはこちら」などの小さな
  案内を表示します（検索エンジンのため、自動では移動しません）。
- 各ページには hreflang（言語版どうしの対応）と canonical を設定しています。

## 7. 素材（写真・映像）の作り方

Higgsfieldを使った素材制作のガイドを `HIGGSFIELD_GUIDE.md` にまとめています。
サイトの雰囲気（アイボリー×黒×ゴールド、エディトリアルな余白）に合わせた
プロンプト例も記載しています。

## 8. 検索エンジン対応（2026年12月追加）

サイトの文章はJavaScriptで表示しているため、そのままでは検索エンジンや
外部ツールが本文を読み取れないことがありました。そこで、

- `node tools/build.mjs` を実行すると、各HTMLに本文・タイトル・説明文・構造化データ（JSON-LD）が
  書き込まれ、日本語版・英語版（`ja/`, `en/`）と `sitemap.xml` も生成されます。
- 訪問者のブラウザでは従来通り、言語に合わせて表示が差し替わります。
- HTML内の `<!--pr-->〜<!--/pr-->` と `SEO:BEGIN〜SEO:END` の間は自動生成です。
  直接編集せず、`js/data/` を編集してから build を実行してください。
- 検索結果に出るタイトル・説明文は `js/data/content.js` の `seo`（3言語）で編集します。
- 公演が終了しても、ブラウザ上では自動で「過去の公演」に移ります。ただし静的HTMLと
  構造化データは build 実行時点の内容なので、公演後やデータ更新時に build を実行してください。

その他：`robots.txt`（全ページ許可＋sitemapの場所）、`_config.yml`（READMEなどの
編集用ファイルをサイトとして公開しない設定）。`survey.html` は意図的に noindex です。

### ページ

- `beethoven.html` — ベートーヴェン全32ソナタ企画ページ（確定した事実のみ）。
  `schedule.js` で `series: "beethoven32"` を付けた公演が自動で一覧に出ます。
  他都市での公演が決まったら、同じ series を付けて追加するだけで載ります。

### 自動ビルド（GitHub Actions）

`.github/workflows/build-site.yml` が、次のときに自動で build を実行します。

- `js/`・`tools/`・ルートの `*.html` を変更して main に push したとき
- 毎日 1 回（パリ時間の早朝）… 終了した公演が自動的に「過去の公演」へ移ります
- GitHub の「Actions」タブから手動で実行したとき

結果に変更があったときだけ自動コミットし、GitHub Pages に公開を依頼します。
build や検証が失敗した場合は何も公開されず、GitHub から失敗通知メールが届きます。
**自動コミットが入るため、手元で編集を始める前に必ず `git pull` してください。**

### 元に戻す方法

2026年12月の更新前の状態には `before-seo-2026-12` というタグを付けてあります。
