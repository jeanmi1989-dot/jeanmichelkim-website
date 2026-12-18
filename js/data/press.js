/* ============================================================
   press.js — 批評・メディア掲載
   ------------------------------------------------------------
   ★ 新しい項目を追加する方法：
     配列 PRESS に { ... } をコピー＆追加してください。
     Pressページでは category ごとに見出しを分けて表示します。
     トップページには、引用（quote）のある先頭の項目が表示されます。

   ★ 各項目の意味：
     category : 種類（下のどれか1つ。混同しないこと）
                "review"      … 批評（演奏会評・録音評）
                "award"       … 受賞報道
                "distinction" … 録音作品の評価（特選盤など）
                "interview"   … インタビュー
                "television"  … テレビ出演（番組の映像・画像は権利確認まで掲載しない）
                "preview"     … 公演紹介
     kind     : review の内訳 "concert"（演奏会評）/ "recording"（録音評）
     quote    : 短い引用（3言語）。原文に忠実に。原文未確認なら付けない
     summary  : 引用の代わりに事実を短く書く場合（3言語、任意）
     source   : 掲載媒体名・筆者名
     title    : 記事タイトル（原文のまま。不明なら "" ）
     date     : 掲載日・掲載号（表示用文字列）
     url      : 記事・資料へのリンク（無ければ "" ）
     originalLang : 原文の言語（"fr" / "ja" / "en"）。日本語原文を
                    他言語で表示するときは「日本語からの翻訳」と自動表示
   ============================================================ */

const PRESS = [

  /* ---------- 批評（演奏会評・録音評） ---------- */
  {
    category: "review", kind: "concert",
    quote: {
      fr: "Plongé dans la musique, Jean-Michel Kim devient l'incarnation même des notes qu'il joue. Rarement a-t-on vu un musicien si habité par son art.",
      ja: "音楽に深く没入すると、ジャン・ミッシェル キムは、自ら奏でる音符そのものの化身となる。これほどまでに芸術に全身を捧げた音楽家を目にすることは、めったにない。",
      en: "Immersed in the music, Jean-Michel Kim becomes the very embodiment of the notes he plays. Rarely has one seen a musician so completely possessed by his art."
    },
    source: "Victoria Okada — Crescendo Magazine",
    title: "Jean-Michel Kim à la Salle Cortot : l’art de se fondre dans la musique",
    originalLang: "fr",
    date: "21.12.2024",
    url: "https://www.crescendo-magazine.be/jean-michel-kim-a-la-salle-cortot-lart-de-se-fondre-dans-la-musique/"
  },
  {
    category: "review", kind: "concert",
    quote: {
      fr: "Par la richesse de sa palette expressive et, plus encore, par la sincérité de son approche musicale, Kim nous a offert un moment qui purifie l'âme.",
      ja: "多彩な表現力を持ち、何より音楽への真摯なアプローチのキムゆえに、心洗われる時間だった。",
      en: "Through the richness of his expressive palette and, above all, the sincerity of his approach to music, Kim gave us an experience that left the spirit renewed."
    },
    source: "Hiroko Ueda — 月刊『ショパン』/ Chopin Magazine",
    title: "",
    originalLang: "ja",
    date: "10.2025",
    url: ""
  },
  {
    category: "review", kind: "concert",
    quote: {
      fr: "Dans cette œuvre hors du commun, son interprétation, constamment logique et sincère, […] révélait l'ampleur sereine d'un artiste promis à un grand avenir.",
      ja: "この稀有の作品を、論理的で常に真摯な態度に終始し、……おおらかな大器の相を感じさせる演奏であった。",
      en: "In this extraordinary work, his consistently logical and sincere approach […] revealed the broad, generous bearing of an artist of great promise."
    },
    source: "Haruhi Hata — 月刊『ショパン』/ Chopin Magazine",
    title: "",
    originalLang: "ja",
    date: "04.2024",
    url: ""
  },
  {
    category: "review", kind: "recording",
    quote: {
      fr: "Un disque stupéfiant.",
      ja: "これは驚がくの一枚。",
      en: "An astonishing recording."
    },
    source: "Tokihiko Umetsu — 毎日新聞 / The Mainichi Shimbun",
    title: "",
    originalLang: "ja",
    date: "18.01.2024",
    url: ""
  },

  /* ---------- 受賞報道 ---------- */
  {
    category: "award",
    source: "Bertrand Boissard — Diapason",
    title: "Concours Albert Roussel : victoire du pianiste français Jean-Michel Kim",
    originalLang: "fr",
    date: "02.10.2024",
    url: "https://www.diapasonmag.fr/a-la-une/concours-albert-roussel-victoire-du-pianiste-francais-jean-michel-kim-50836.html"
  },

  /* ---------- 録音作品の評価 ---------- */
  {
    category: "distinction",
    summary: {
      fr: "« Tokyo Opera City Recital Live » (Keisuke Tsushima, violon / Jean-Michel Kim, piano ; Octavia Records) a été distingué « Jun-tokusen-ban » (disque recommandé) par la revue Record Geijutsu.",
      ja: "對馬佳祐との『東京オペラシティ・リサイタル・ライヴ』（オクタヴィア・レコード）が、レコード芸術誌の準特選盤に選出。",
      en: "“Tokyo Opera City Recital Live” (Keisuke Tsushima, violin / Jean-Michel Kim, piano; Octavia Records) was selected as a “Jun-tokusen-ban” (recommended recording) by Record Geijutsu magazine."
    },
    source: "レコード芸術 / Record Geijutsu",
    title: "",
    originalLang: "ja",
    date: "",
    url: "https://www.philiahall.com/html/series/220720.php",
    linkLabel: { fr: "Source : Philia Hall", ja: "出典：フィリアホール", en: "Source: Philia Hall" }
  },

  /* ---------- インタビュー ---------- */
  {
    category: "interview",
    summary: {
      fr: "Entretien autour de l'album Ivresse de l'aube (Brenda Poupard, Jean-Michel Kim ; Klarthe).",
      ja: "アルバム『夜明けの恍惚』（Ivresse de l'aube／ブレンダ・プパール、ジャン・ミッシェル キム／Klarthe）についてのインタビュー。",
      en: "Interview about the album Ivresse de l'aube (Brenda Poupard, Jean-Michel Kim; Klarthe)."
    },
    source: "東端哲也 — Tower Records Mikiki (intoxicate)",
    title: "ジャン＝ミッシェル・キム（Jean-Michel Kim）が奮闘した新たな<ジャポニスム>の形　フランス化した日本歌曲のアルバムを語る",
    originalLang: "ja",
    date: "28.12.2023",
    url: "https://mikiki.tokyo.jp/articles/-/36174"
  },

  /* ---------- テレビ出演 ---------- */
  /* 出演の事実はご本人の申告による。番組公式ページに出演者名の記載は無いため、
     リンクは「番組公式ページ」として示す */
  {
    category: "television",
    summary: {
      fr: "Participation à l'épisode de « Jōnetsu Tairiku », série documentaire de MBS (réseau TBS), consacré au pianiste Nobuyuki Tsujii.",
      ja: "MBS・TBS系列のドキュメンタリー番組『情熱大陸』（辻井伸行の回）に出演。",
      en: "Appearance in the episode of “Jōnetsu Tairiku”, the MBS (TBS network) documentary series, devoted to pianist Nobuyuki Tsujii."
    },
    source: "MBS / TBS系列",
    title: "情熱大陸　辻井伸行",
    originalLang: "ja",
    date: "19.07.2026",
    url: "https://www.mbs.jp/jounetsu/2026/07_19.shtml",
    linkLabel: { fr: "Page officielle de l'émission", ja: "番組公式ページ", en: "Official programme page" }
  },
  {
    category: "television",
    summary: {
      fr: "Participation à ce programme musical de BS Fuji consacré au pianiste Nobuyuki Tsujii à Paris (première diffusion le 17 décembre 2017).",
      ja: "ピアニスト辻井伸行のパリ公演とショパンゆかりの地を訪ねるBSフジの音楽特番に出演（初回放送：2017年12月17日）。",
      en: "Appearance in this BS Fuji music special following pianist Nobuyuki Tsujii in Paris (first broadcast 17 December 2017)."
    },
    source: "BSフジ / BS Fuji",
    title: "辻井伸行×パリ ～ショパンが舞い降りた夜～",
    originalLang: "ja",
    date: "17.12.2017",
    url: "https://www.bsfuji.tv/tsujii/bn/07.html",
    linkLabel: { fr: "Page officielle de l'émission", ja: "番組公式ページ", en: "Official programme page" }
  },

  /* ---------- 公演紹介 ---------- */
  {
    category: "preview",
    quote: {
      fr: "Le piano de Jean-Michel Kim, comme s'il sculptait la beauté musicale dans le temps et l'espace, est poétique et plein de relief, introspectif et passionné.",
      ja: "ジャンミッシェル・キムの奏でるピアノは、時空間から音楽美を彫刻してみせるかのように詩的で立体的、内省的かつ情熱的である。",
      en: "Jean-Michel Kim's piano playing, as if sculpting musical beauty out of time and space, is poetic and three-dimensional, introspective and passionate."
    },
    source: "飯田有抄 — ぶらあぼ / Bravo",
    title: "自身のピアニズムを名曲プロに乗せて",
    originalLang: "ja",
    date: "02.2024",
    url: "https://ebravo.jp/digitalmagazine/bravo/202402/pageindices/index53.html"
  },
  {
    category: "preview",
    quote: {
      fr: "On pourra savourer le pianisme de Kim, riche en contrastes d'ombre et de lumière.",
      ja: "キムの陰影と光彩のコントラスト豊かなピアニズムを堪能できるだろう。",
      en: "Audiences can savour Kim's pianism, rich in contrasts of shadow and light."
    },
    source: "飯田有抄 — ぶらあぼ / Bravo",
    title: "日仏の舞台で活躍するピアニスト、ジャンミッシェル・キムが5つの傑作で描く光と影",
    originalLang: "ja",
    date: "10.2026",
    url: "https://ebravo.jp/archives/216128"
  },
  {
    category: "preview",
    source: "長井進之介 — ぶらあぼ / Bravo",
    title: "ジャンミッシェル・キム 2020年春 ピアノリサイタル — フランスで育んだ音楽性を広がりのある選曲で披露",
    originalLang: "ja",
    date: "04.2020",
    url: "https://ebravo.jp/archives/62900"
  }
];
