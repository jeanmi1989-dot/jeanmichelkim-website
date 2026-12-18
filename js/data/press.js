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
     source   : 掲載媒体名・筆者名。言語で表記を変える場合は { fr, ja, en }
                （日本人の筆者名：日本語版は漢字、仏英版はローマ字。
                  ローマ字が未確認の方は漢字のまま）
     title    : 記事タイトル（原文のまま。不明なら "" ）
     date     : 掲載日・掲載号（表示用文字列）
     details  : 掲載号・ページ・対象公演などの書誌情報（3言語、任意）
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
    source: { fr: "Hiroko Ueda — Chopin Magazine", ja: "上田弘子 — 月刊『ショパン』", en: "Hiroko Ueda — Chopin Magazine" },
    title: "ジャン＝ミッシェル・キム ピアノ・リサイタル　ピアノ音楽の最高峰《ハンマークラヴィーア》を弾く",
    details: {
      fr: "Numéro d'octobre 2025, p. 59 — récital du 26 juillet 2025, Toppan Hall (Tokyo)",
      ja: "2025年10月号 59ページ — 2025年7月26日 トッパンホール（東京）公演",
      en: "October 2025 issue, p. 59 — recital of 26 July 2025, Toppan Hall, Tokyo"
    },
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
    source: { fr: "Haruhi Hata — Chopin Magazine", ja: "秦はるひ — 月刊『ショパン』", en: "Haruhi Hata — Chopin Magazine" },
    title: "おおらかな大器の相　ジャンミッシェル・キム ピアノリサイタル",
    details: {
      fr: "Numéro d'avril 2024, p. 45 — récital du 25 février 2024, Toppan Hall (Tokyo)",
      ja: "2024年4月号 45ページ — 2024年2月25日 トッパンホール（東京）公演",
      en: "April 2024 issue, p. 45 — recital of 25 February 2024, Toppan Hall, Tokyo"
    },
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
    source: { fr: "Tokihiko Umetsu — The Mainichi Shimbun", ja: "梅津時比古 — 毎日新聞", en: "Tokihiko Umetsu — The Mainichi Shimbun" },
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
    source: { fr: "Record Geijutsu", ja: "レコード芸術", en: "Record Geijutsu" },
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
      fr: "Entretien sur l'accompagnement de la mélodie, ses origines musicales et l'enregistrement de l'album Ivresse de l'aube.",
      ja: "歌曲伴奏への思い、音楽的な原点、CD『夜明けの恍惚』（Ivresse de l'aube）の制作について語ったインタビュー。",
      en: "Interview on song accompaniment, his musical origins and the making of the album Ivresse de l'aube."
    },
    source: { fr: "Hiroko Ueda — Ongaku no Tomo", ja: "上田弘子 — 音楽の友", en: "Hiroko Ueda — Ongaku no Tomo" },
    title: "歌曲伴奏が天職、本当に至福の時です",
    details: {
      fr: "Numéro de janvier 2024, p. 123 — propos recueillis par Hiroko Ueda",
      ja: "2024年1月号 123ページ — 取材・文：上田弘子",
      en: "January 2024 issue, p. 123 — interview and text by Hiroko Ueda"
    },
    originalLang: "ja",
    date: "01.2024",
    url: ""
  },
  {
    category: "interview",
    summary: {
      fr: "Entretien autour de l'album Ivresse de l'aube (Brenda Poupard, Jean-Michel Kim ; Klarthe).",
      ja: "アルバム『夜明けの恍惚』（Ivresse de l'aube／ブレンダ・プパール、ジャン・ミッシェル キム／Klarthe）についてのインタビュー。",
      en: "Interview about the album Ivresse de l'aube (Brenda Poupard, Jean-Michel Kim; Klarthe)."
    },
    source: { fr: "東端哲也 — Tower Records Mikiki (intoxicate)", ja: "東端哲也 — タワーレコード Mikiki（intoxicate）", en: "東端哲也 — Tower Records Mikiki (intoxicate)" },
    title: "ジャン＝ミッシェル・キム（Jean-Michel Kim）が奮闘した新たな<ジャポニスム>の形　フランス化した日本歌曲のアルバムを語る",
    originalLang: "ja",
    date: "28.12.2023",
    url: "https://mikiki.tokyo.jp/articles/-/36174"
  },

  /* ---------- 公演紹介 ---------- */
  {
    category: "preview",
    quote: {
      fr: "Le piano de Jean-Michel Kim, comme s'il sculptait la beauté musicale dans le temps et l'espace, est poétique et plein de relief, introspectif et passionné.",
      ja: "ジャンミッシェル・キムの奏でるピアノは、時空間から音楽美を彫刻してみせるかのように詩的で立体的、内省的かつ情熱的である。",
      en: "Jean-Michel Kim's piano playing, as if sculpting musical beauty out of time and space, is poetic and three-dimensional, introspective and passionate."
    },
    source: { fr: "飯田有抄 — Bravo", ja: "飯田有抄 — ぶらあぼ", en: "飯田有抄 — Bravo" },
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
    source: { fr: "飯田有抄 — Bravo", ja: "飯田有抄 — ぶらあぼ", en: "飯田有抄 — Bravo" },
    title: "日仏の舞台で活躍するピアニスト、ジャンミッシェル・キムが5つの傑作で描く光と影",
    originalLang: "ja",
    date: "10.2026",
    url: "https://ebravo.jp/archives/216128"
  },
  {
    category: "preview",
    source: { fr: "長井進之介 — Bravo", ja: "長井進之介 — ぶらあぼ", en: "長井進之介 — Bravo" },
    title: "ジャンミッシェル・キム 2020年春 ピアノリサイタル — フランスで育んだ音楽性を広がりのある選曲で披露",
    originalLang: "ja",
    date: "04.2020",
    url: "https://ebravo.jp/archives/62900"
  },

  /* ---------- テレビ出演（ページ最下部に控えめに表示） ---------- */
  /* 出演はご本人の証言と第三者による番組内容の記録で確認済み（2026年12月）。
     番組公式ページに出演者名の記載は無いため、リンクは「番組公式ページ」として示す。
     番組の映像・画像は掲載しない */
  {
    category: "television",
    summary: {
      fr: "Participation à l'épisode consacré au pianiste Nobuyuki Tsujii.",
      ja: "ピアニスト辻井伸行の特集回に出演。",
      en: "Appearance in the episode devoted to pianist Nobuyuki Tsujii."
    },
    source: { fr: "MBS / TBS network", ja: "MBS・TBS系列", en: "MBS / TBS network" },
    title: "情熱大陸",
    details: { fr: "Épisode n° 1413", ja: "第1413回", en: "Episode 1413" },
    originalLang: "ja",
    date: "19.07.2026",
    url: "https://www.mbs.jp/jounetsu/2026/07_19.shtml",
    linkLabel: { fr: "Page officielle de l'émission", ja: "番組公式ページ", en: "Official programme page" }
  },
  {
    category: "television",
    summary: {
      fr: "Participation à ce programme musical consacré au pianiste Nobuyuki Tsujii, autour de son concert à Paris (première diffusion).",
      ja: "ピアニスト辻井伸行のパリ公演に密着した音楽特番に出演（初回放送）。",
      en: "Appearance in this music special devoted to pianist Nobuyuki Tsujii and his Paris concert (first broadcast)."
    },
    source: { fr: "BS Fuji", ja: "BSフジ", en: "BS Fuji" },
    title: "辻井伸行×パリ ～ショパンが舞い降りた夜～",
    originalLang: "ja",
    date: "17.12.2017",
    url: "https://www.bsfuji.tv/tsujii/bn/07.html",
    linkLabel: { fr: "Page officielle de l'émission", ja: "番組公式ページ", en: "Official programme page" }
  }
];
