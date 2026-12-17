/* ============================================================
   tools/build.mjs — 検索エンジン向けの静的HTMLを生成する
   ------------------------------------------------------------
   使い方（サイトのフォルダで）:  node tools/build.mjs

   js/data/*.js を編集したあとに実行してください。
   ブラウザで使っている描画コード（js/render.js など）をそのまま使い、
   本文・タイトル・説明文・hreflang・構造化データ（JSON-LD）を書き込みます。
     ・ルートの *.html … フランス語（編集の元になるテンプレートを兼ねる）
     ・ja/*.html, en/*.html … 日本語・英語（毎回ルートから自動生成。直接編集しない）
   あわせて sitemap.xml も更新します。

   ・訪問者のブラウザでは、これまで通りJavaScriptが言語に合わせて
     表示を差し替えます（見た目・機能は変わりません）。
   ・何度実行しても同じ結果になります（<!--pr--> と SEO:BEGIN/END の
     間だけを書き換えます）。
   ============================================================ */

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://jeanmichelkim.com/";
const LANGS = ["fr", "ja", "en"];
const DIR = { fr: "", ja: "ja/", en: "en/" };
const OG_LOCALE = { fr: "fr_FR", ja: "ja_JP", en: "en_GB" };

const PAGES = [
  { file: "index.html", page: "home", url: "" },
  { file: "biography.html", page: "biography", url: "biography.html" },
  { file: "schedule.html", page: "schedule", url: "schedule.html" },
  { file: "beethoven.html", page: "beethoven", url: "beethoven.html" },
  { file: "press.html", page: "press", url: "press.html" },
  { file: "discography.html", page: "discography", url: "discography.html" },
  { file: "gallery.html", page: "gallery", url: "gallery.html" },
  { file: "contact.html", page: "contact", url: "contact.html" }
];

const SCRIPTS = [
  "js/data/content.js", "js/data/schedule.js", "js/data/press.js",
  "js/data/discography.js", "js/data/gallery.js",
  "js/i18n.js", "js/components.js", "js/render.js", "js/main.js"
];

/* JSON-LD 用の人物情報（サイト上で公開済みの事実のみ） */
const PERSON = {
  "@type": "Person",
  "@id": SITE + "#person",
  name: "Jean-Michel Kim",
  alternateName: ["Jean Michel Kim", "ジャン・ミッシェル キム", "ジャンミッシェル・キム", "ジャン＝ミッシェル・キム", "ジャン＝ミシェル・キム"],
  url: SITE,
  image: SITE + "images/portrait-home.jpg",
  birthPlace: { "@type": "Place", name: "Tokyo, Japon" },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Conservatoire national supérieur de musique et de danse de Paris (CNSMDP)" },
    { "@type": "EducationalOrganization", name: "École normale de musique de Paris" }
  ],
  award: [
    "Premier Prix et Prix du public, Concours international de piano Albert Roussel (2024)",
    "Premier Prix, Concours international de piano de Lagny (2017)",
    "Prix piano, Concours d'interprétation de la Mélodie française de Toulouse (2017)",
    "Prix Pro Musicis (2019)"
  ]
};

const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const write = (f, s) => fs.writeFileSync(path.join(ROOT, f), s);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/* ---------- ブラウザ用スクリプトを最小限の擬似DOMで実行 ---------- */
const PERSON_TEXT = {
  fr: { jobTitle: "Pianiste", description: "Pianiste classique né à Tokyo et établi en France." },
  ja: { jobTitle: "ピアニスト", description: "東京生まれ、フランスを拠点に活動するクラシックのピアニスト。" },
  en: { jobTitle: "Pianist", description: "Classical pianist born in Tokyo and based in France." }
};

function runPage(page, html, lang, file) {
  const els = {};
  const known = (id) => html.includes(`id="${id}"`) ||
    Object.values(els).some((e) => typeof e.innerHTML === "string" && e.innerHTML.includes(`id="${id}"`));
  const makeEl = (id) => ({
    id, innerHTML: undefined, textContent: undefined, href: undefined, style: {}, dataset: {},
    classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
    addEventListener() {}, setAttribute() {}, querySelectorAll: () => []
  });
  const document = {
    body: { dataset: { page } },
    documentElement: { lang, getAttribute: (n) => (n === "data-site-lang" ? lang : null), classList: { add() {}, remove() {} } },
    getElementById: (id) => (known(id) ? (els[id] ||= makeEl(id)) : null),
    querySelector: () => null,
    querySelectorAll: () => [],
    addEventListener() {}
  };
  const ctx = vm.createContext({
    document,
    window: { location: { search: "", pathname: "/" + DIR[lang] + file, hash: "" }, addEventListener() {}, dispatchEvent() {} },
    localStorage: { getItem: () => null, setItem() {} },
    navigator: { language: lang },
    IntersectionObserver: class { observe() {} },
    CustomEvent: class {},
    URLSearchParams, Intl, Date, console
  });
  for (const f of SCRIPTS) vm.runInContext(read(f), ctx, { filename: f });
  vm.runInContext("renderHeader(); renderFooter(); renderPage();", ctx);
  const data = vm.runInContext("({ CONTENT, SCHEDULE, DISCOGRAPHY, get: (k) => I18N.get(k), isFuture })", ctx);
  return { els, data };
}

/* ---------- HTMLへの差し込み ---------- */
function setAttr(tag, name, value) {
  tag = tag.replace(new RegExp(`\\s${name}="[^"]*"`), "");
  return value == null ? tag : tag.replace(/>$/, ` ${name}="${esc(value)}">`);
}

/* JavaScriptで非表示にされても、静的HTMLでは見せておく要素 */
const KEEP_VISIBLE = new Set(["schedule-past"]);

function inject(html, els) {
  // 外側の要素（header 等）を先に、その中の要素はあとで
  for (const el of Object.values(els)) {
    const id = reEsc(el.id);
    html = html.replace(new RegExp(`<[a-z0-9]+\\b[^>]*\\sid="${id}"[^>]*>`), (open) => {
      if (el.href !== undefined) open = setAttr(open, "href", el.href);
      if (el.style.display !== undefined && !KEEP_VISIBLE.has(el.id)) {
        open = setAttr(open, "style", el.style.display === "none" ? "display:none;" : null);
      }
      return open;
    });
    let content;
    if (typeof el.innerHTML === "string") content = el.innerHTML;
    else if (typeof el.textContent === "string") content = esc(el.textContent);
    if (content === undefined) continue;
    const re = new RegExp(`(<([a-z0-9]+)\\b[^>]*\\sid="${id}"[^>]*>)(?:<!--pr-->[\\s\\S]*?<!--/pr-->)?(</\\2>)`);
    html = html.replace(re, (m, open, tag, close) => `${open}<!--pr-->${content}<!--/pr-->${close}`);
  }
  return html;
}

function fillI18n(html, get) {
  return html.replace(/<([a-z0-9]+)((?:\s[^>]*?)?\sdata-i18n="([^"]+)"[^>]*)>([\s\S]*?)<\/\1>/g,
    (m, tag, attrs, key) => {
      const v = get(key);
      return `<${tag}${attrs}>${/\sdata-i18n-html/.test(attrs) ? v : esc(v)}</${tag}>`;
    });
}

/* ---------- JSON-LD ---------- */
function tzOffset(date, time, country) {
  if (country === "JP") return "+09:00";
  const d = new Date(`${date}T${time || "12:00"}:00Z`);
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Paris", timeZoneName: "shortOffset" }).formatToParts(d);
  const off = parts.find((p) => p.type === "timeZoneName").value.replace("GMT", "") || "+0";
  const [h, mm] = off.split(":");
  return `${h[0]}${String(Math.abs(parseInt(h, 10))).padStart(2, "0")}:${mm || "00"}`;
}

function eventLd(item, lang) {
  const country = item.address ? item.address.country : undefined;
  const ev = {
    "@type": "MusicEvent",
    name: item.title ? item.title[lang] : `Jean-Michel Kim — ${item.venue[lang]}`,
    startDate: item.time ? `${item.date}T${item.time}:00${tzOffset(item.date, item.time, country)}` : item.date,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: item.venue[lang],
      address: item.address
        ? { "@type": "PostalAddress", streetAddress: item.address.street, postalCode: item.address.postalCode, addressLocality: item.address.locality, addressCountry: item.address.country }
        : item.city[lang]
    },
    performer: { "@id": PERSON["@id"] },
    description: item.program[lang],
    image: SITE + "images/portrait-home.jpg",
    url: SITE + DIR[lang] + (item.series === "beethoven32" ? "beethoven.html" : "schedule.html")
  };
  if (item.organizer) ev.organizer = { "@type": "Organization", name: item.organizer.name, url: item.organizer.url };
  if (item.works) ev.workPerformed = item.works.map((w) => ({ "@type": "MusicComposition", name: w.title, composer: { "@type": "Person", name: w.composer } }));
  return ev;
}

function albumLd(d, lang) {
  const [labelName, catalog] = d.label.split(" — ");
  return {
    "@type": "MusicAlbum",
    name: d.title[lang],
    byArtist: (d.performers || ["Jean-Michel Kim"]).map((n) => (n === "Jean-Michel Kim" ? { "@id": PERSON["@id"] } : { "@type": "Person", name: n })),
    datePublished: d.year,
    image: SITE + d.cover,
    albumRelease: { "@type": "MusicRelease", name: d.title.fr, catalogNumber: catalog, recordLabel: { "@type": "Organization", name: labelName } }
  };
}

function jsonLd(page, data, lang) {
  const person = { ...PERSON, ...PERSON_TEXT[lang], sameAs: [data.CONTENT.contactDetails.youtube.url] };
  const graph = [
    person,
    { "@type": "WebSite", "@id": SITE + "#website", url: SITE, name: "Jean-Michel Kim", inLanguage: ["fr", "ja", "en"], publisher: { "@id": PERSON["@id"] } }
  ];
  const upcoming = data.SCHEDULE.filter((s) => data.isFuture(s.date)).sort((a, b) => a.date.localeCompare(b.date));
  const ev = (s) => eventLd(s, lang);
  if (page === "home" || page === "schedule") graph.push(...upcoming.map(ev));
  if (page === "beethoven") graph.push(...upcoming.filter((s) => s.series === "beethoven32").map(ev));
  if (page === "discography") graph.push(...data.DISCOGRAPHY.map((d) => albumLd(d, lang)));
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 1).replace(/</g, "\\u003c");
}

function seoBlock(p, data, lang) {
  const seo = data.CONTENT.ui[lang].seo[p.page];
  const url = SITE + DIR[lang] + p.url;
  const alternates = LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE}${DIR[l]}${p.url}">`).join("\n");
  return `<!-- SEO:BEGIN — tools/build.mjs が自動生成。直接編集しないでください（文言は js/data/content.js の seo） -->
<title>${esc(seo.title)}</title>
<meta name="description" content="${esc(seo.description)}">
<link rel="canonical" href="${url}">
${alternates}
<link rel="alternate" hreflang="x-default" href="${SITE}${p.url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Jean-Michel Kim">
<meta property="og:title" content="${esc(seo.title)}">
<meta property="og:description" content="${esc(seo.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}images/hero.jpg">
<meta property="og:locale" content="${OG_LOCALE[lang]}">
${LANGS.filter((l) => l !== lang).map((l) => `<meta property="og:locale:alternate" content="${OG_LOCALE[l]}">`).join("\n")}
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">
${jsonLd(p.page, data, lang)}
</script>
<!-- SEO:END -->`;
}

/* ---------- main ---------- */
function buildPage(p, html, lang) {
  const { els, data } = runPage(p.page, html, lang, p.file);
  html = html.replace(/<!-- SEO:BEGIN[\s\S]*?<!-- SEO:END -->/, () => seoBlock(p, data, lang));
  html = inject(html, els);
  return fillI18n(html, data.get);
}

/* ルートのフランス語ページから、別言語フォルダ用のHTMLを作る */
function toLangFolder(html, lang) {
  return html
    .replace(/<html lang="[a-z]+" data-site-lang="[a-z]+">/, `<html lang="${lang}" data-site-lang="${lang}">`)
    .replace(/\b(href|src)="(css|js|images)\//g, '$1="../$2/');
}

for (const l of ["ja", "en"]) fs.mkdirSync(path.join(ROOT, l), { recursive: true });

for (const p of PAGES) {
  const fr = buildPage(p, read(p.file), "fr");
  write(p.file, fr);
  for (const l of ["ja", "en"]) write(DIR[l] + p.file, buildPage(p, toLangFolder(fr, l), l));
  console.log("built", p.file, "(fr, ja, en)");
}

/* lastmod は付けない（毎日のビルドで不要な差分を出さないため） */
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${PAGES.flatMap((p) => LANGS.map((lang) => `  <url>
    <loc>${SITE}${DIR[lang]}${p.url}</loc>
${LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${DIR[l]}${p.url}"/>`).join("\n")}
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${p.url}"/>
  </url>`)).join("\n")}
</urlset>
`;
write("sitemap.xml", sitemap);
console.log("built sitemap.xml");
