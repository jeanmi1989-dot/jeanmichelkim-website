/* ============================================================
   i18n.js — 多言語の仕組み（fr / ja / en）
   触らなくても動作します。文言を変えたいだけなら
   js/data/content.js を編集してください。

   言語ごとにURLが分かれています：
     /            … フランス語（既定）
     /ja/         … 日本語
     /en/         … 英語
   各ページの言語は <html data-site-lang="…"> で決まります
   （tools/build.mjs が自動で書き込みます）。
   言語ボタンは、同じページの別言語版へのリンクです。
   ============================================================ */

const I18N = (() => {
  const STORAGE_KEY = "pianist_site_lang";
  const SUPPORTED = ["fr", "ja", "en"];
  const LOCALE_MAP = { fr: "fr-FR", ja: "ja-JP", en: "en-GB" };
  const DIR = { fr: "", ja: "ja/", en: "en/" };

  const currentLang = (() => {
    const l = document.documentElement.getAttribute("data-site-lang");
    return SUPPORTED.includes(l) ? l : "fr";
  })();

  /* サイトのルート（画像・CSSの置き場所）への相対パス */
  const rootPrefix = currentLang === "fr" ? "" : "../";

  function currentFile() {
    const f = (window.location.pathname || "").split("/").pop();
    return !f || f === "index.html" ? "" : f;
  }

  /* 今見ているページの、指定言語版へのURL（相対） */
  function urlFor(lang) {
    return (rootPrefix + DIR[lang] + currentFile()) || "./";
  }

  /* images/… などサイト共通ファイルへのパス */
  function asset(src) {
    return /^(https?:)?\/\//.test(src) ? src : rootPrefix + src;
  }

  function resolve(path, root) {
    return path.split(".").reduce((node, key) => (node ? node[key] : undefined), root);
  }

  function get(path, lang) {
    lang = lang || currentLang;
    const val = resolve(path, CONTENT.ui[lang]);
    return val !== undefined ? val : path;
  }

  function rememberLang(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
  }

  function setLang(lang) {
    if (!SUPPORTED.includes(lang)) return;
    rememberLang(lang);
    if (lang !== currentLang) window.location.href = urlFor(lang);
  }

  function apply() {
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = get(key);
      if (val === undefined) return;
      if (el.hasAttribute("data-i18n-html")) el.innerHTML = val;
      else el.textContent = val;
    });

    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      // format: data-i18n-attr="placeholder:common.emailLabel"
      el.getAttribute("data-i18n-attr").split(";").forEach((pair) => {
        const [attr, key] = pair.split(":").map((s) => s.trim());
        if (attr && key) el.setAttribute(attr, get(key));
      });
    });

    document.querySelectorAll(".lang-switch [data-lang]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === currentLang);
    });

    /* 検索結果用タイトル・説明文（content.js の seo） */
    const page = document.body.dataset.page;
    const seo = page && CONTENT.ui[currentLang].seo && CONTENT.ui[currentLang].seo[page];
    const titleKey = document.body.dataset.titleKey;
    if (seo) {
      document.title = seo.title;
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute("content", seo.description);
    } else if (titleKey) {
      document.title = get(titleKey) + " — " + get("site.name");
    }
  }

  function lang() { return currentLang; }

  /* ブラウザの言語（初めての訪問者への案内表示用） */
  function browserLang() {
    const nav = (navigator.language || "").toLowerCase();
    if (nav.startsWith("fr")) return "fr";
    if (nav.startsWith("ja")) return "ja";
    return "en";
  }

  function savedLang() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  function formatDate(dateStr) {
    const d = new Date(dateStr + "T00:00:00");
    return new Intl.DateTimeFormat(LOCALE_MAP[currentLang], { day: "2-digit", month: "short", year: "numeric" }).format(d);
  }

  function formatDay(dateStr) {
    const d = new Date(dateStr + "T00:00:00");
    return d.getDate();
  }

  function formatMonth(dateStr) {
    const d = new Date(dateStr + "T00:00:00");
    return new Intl.DateTimeFormat(LOCALE_MAP[currentLang], { month: "short" }).format(d).replace(".", "");
  }

  return { setLang, rememberLang, apply, lang, get, urlFor, asset, browserLang, savedLang, formatDate, formatDay, formatMonth, SUPPORTED };
})();
