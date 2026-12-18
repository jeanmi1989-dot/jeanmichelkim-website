/* ============================================================
   render.js — 動的コンテンツの描画（スケジュール／批評／CD／写真）
   SCHEDULE, PRESS, DISCOGRAPHY, GALLERY (js/data/*.js) を
   読み込んで各ページに表示します。
   ============================================================ */

/* 画像が見つからない場合、優雅な代替表示にする */
function imgOrFallback(src, altText, extraClass) {
  src = I18N.asset(src);
  return `<img src="${src}" alt="${altText}" class="${extraClass || ""}"
    onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'img-missing ${extraClass || ""}',innerText:'${altText.replace(/'/g, "\\'")}'}))">`;
}

function sortedSchedule() {
  return [...SCHEDULE].sort((a, b) => a.date.localeCompare(b.date));
}

function todayLocal() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function isFuture(dateStr) {
  return dateStr >= todayLocal();
}

/* 公演の主ボタン：今後の公演のみ。チケットURL優先、無ければ主催者の情報ページ */
function concertCta(item) {
  if (!isFuture(item.date)) return null;
  if (item.ticketUrl) return { href: item.ticketUrl, key: "common.buyTickets" };
  if (item.infoUrl) return { href: item.infoUrl, key: "common.moreInfoOrganizer" };
  return null;
}

function upcomingItemHtml(item, lang) {
  const cta = concertCta(item);
  const ticket = cta
    ? `<a class="btn btn-small btn-gold" href="${cta.href}" target="_blank" rel="noopener">${I18N.get(cta.key, lang)}</a>`
    : "";
  const title = item.title ? `<div class="upcoming-title">${item.title[lang]}</div>` : "";
  const place = item.address
    ? `${item.address.street}, ${item.address.postalCode} ${item.address.locality}`
    : item.city[lang];
  const organizer = item.organizer
    ? `<div class="upcoming-organizer">${I18N.get("common.organizer", lang)} <a href="${item.organizer.url}" target="_blank" rel="noopener">${item.organizer.name}</a></div>`
    : "";
  return `
    <div class="upcoming-item">
      <div class="date-block">
        <div class="day">${I18N.formatDay(item.date)}</div>
        <div class="month">${I18N.formatMonth(item.date)}</div>
        <div class="year">${item.date.slice(0, 4)}</div>
      </div>
      <div class="upcoming-meta">
        ${title}
        <div class="venue">${item.venue[lang]}</div>
        <div class="city">${place}${item.time ? " · " + item.time : ""}</div>
        <div class="program">${item.program[lang]}</div>
        ${organizer}
      </div>
      ${ticket}
    </div>`;
}

/* ---------- HOME: featured concert banner ----------
   schedule.js の該当公演に highlight: true を付けると、
   トップページのヒーロー直下に大きな専用バナーとして表示されます。
   複数ある場合は日付が一番近いものを表示します。 */
function renderFeaturedConcert(lang) {
  const section = document.getElementById("featured-concert");
  if (!section) return;
  const item = sortedSchedule().find((s) => s.highlight && isFuture(s.date));
  if (!item) {
    section.style.display = "none";
    return;
  }
  section.style.display = "";
  document.getElementById("featured-concert-venue").textContent = item.title ? item.title[lang] : item.venue[lang];
  document.getElementById("featured-concert-date").textContent =
    `${item.title ? item.venue[lang] + ", " : ""}${item.city[lang]} — ${I18N.formatDate(item.date)}${item.time ? " · " + item.time : ""}`;
  document.getElementById("featured-concert-program").textContent = item.program[lang];
  const cta = document.getElementById("featured-concert-cta");
  const c = concertCta(item);
  if (c) {
    cta.href = c.href;
    cta.style.display = "";
    cta.textContent = I18N.get(c.key, lang);
  } else {
    cta.style.display = "none";
  }
}

/* ---------- HOME ---------- */
function renderHome(lang) {
  renderFeaturedConcert(lang);

  const introEl = document.getElementById("home-intro-text");
  if (introEl) {
    introEl.innerHTML = CONTENT.ui[lang].pages.home.introText.map((p) => `<p>${p}</p>`).join("");
  }

  const upcoming = sortedSchedule().filter((s) => isFuture(s.date)).slice(0, 3);
  const upcomingEl = document.getElementById("home-upcoming");
  if (upcomingEl) {
    upcomingEl.innerHTML = upcoming.length
      ? upcoming.map((i) => upcomingItemHtml(i, lang)).join("")
      : `<p class="section-intro">—</p>`;
  }

  const pressEl = document.getElementById("home-press");
  const homeQuote = PRESS.find((x) => x.quote);
  if (pressEl && homeQuote) {
    const p = homeQuote;
    pressEl.innerHTML = pressBodyHtml(p, lang);
  }

  const discoEl = document.getElementById("home-disco");
  if (discoEl && DISCOGRAPHY[0]) {
    const d = DISCOGRAPHY[0];
    discoEl.innerHTML = `
      <div class="frame-photo is-square">${imgOrFallback(d.cover, d.title[lang])}</div>
      <div>
        <h3 class="section-title" style="font-size:2rem;">${d.title[lang]}</h3>
        <p class="meta" style="font-family:var(--font-ui); text-transform:uppercase; letter-spacing:.06em; color:var(--color-ink-faint); font-size:.8rem; margin:.4em 0 1em;">${d.label} — ${d.year}</p>
        <p>${d.description[lang]}</p>
        <a class="btn" href="discography.html">${I18N.get("common.moreInfo", lang)}</a>
      </div>`;
  }
}

/* ---------- SCHEDULE PAGE ---------- */
function renderSchedulePage(lang) {
  const all = sortedSchedule();
  const upcoming = all.filter((s) => isFuture(s.date));
  const past = all.filter((s) => !isFuture(s.date)).reverse();

  const upcomingEl = document.getElementById("schedule-upcoming");
  if (upcomingEl) {
    upcomingEl.innerHTML = upcoming.length
      ? upcoming.map((i) => upcomingItemHtml(i, lang)).join("")
      : `<p class="section-intro">—</p>`;
  }

  const pastEl = document.getElementById("schedule-past");
  const pastToggle = document.getElementById("schedule-past-toggle");
  if (pastEl) {
    pastEl.innerHTML = past.map((i) => upcomingItemHtml(i, lang)).join("");
    pastEl.classList.add("is-hidden");
    pastEl.style.display = "none";
  }
  if (pastToggle) {
    pastToggle.textContent = I18N.get("common.showPast", lang);
    pastToggle.onclick = () => {
      const hidden = pastEl.style.display === "none";
      pastEl.style.display = hidden ? "block" : "none";
      pastToggle.textContent = I18N.get(hidden ? "common.hidePast" : "common.showPast", lang);
    };
  }
}

/* ---------- PRESS PAGE ---------- */
function escHtml(str) {
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

const PRESS_CATEGORIES = ["review", "award", "distinction", "interview", "preview", "television"];

function pressBodyHtml(p, lang) {
  const translated = p.originalLang === "ja" && lang !== "ja" && p.quote
    ? `<span class="press-note">${I18N.get("common.translatedFromJa", lang)}</span>`
    : "";
  const kind = p.kind ? `<div class="press-kind">${I18N.get("press.kinds." + p.kind, lang)}</div>` : "";
  const quote = p.quote ? `<blockquote>&ldquo;${p.quote[lang]}&rdquo;</blockquote>` : "";
  const summary = p.summary ? `<p class="press-summary">${escHtml(p.summary[lang])}</p>` : "";
  const title = p.title ? `<div class="press-title">${escHtml(p.title)}</div>` : "";
  const details = p.details ? `<div class="press-details">${escHtml(p.details[lang])}</div>` : "";
  const date = p.date ? `<span class="press-date">${p.date}</span>` : "";
  return `
      ${kind}${quote}${summary}
      <cite>${escHtml(typeof p.source === "string" ? p.source : p.source[lang])}</cite>${date}${translated}
      ${title}${details}`;
}

function pressItemHtml(p, lang) {
  const label = p.linkLabel ? p.linkLabel[lang] : I18N.get("common.readArticle", lang);
  const link = p.url
    ? `<a class="press-link" href="${p.url}" target="_blank" rel="noopener">${label} &rarr;</a>`
    : "";
  return `
    <div class="press-quote press-${p.category || "review"} reveal">${pressBodyHtml(p, lang)}
      ${link}
    </div>`;
}

function renderPressPage(lang) {
  const el = document.getElementById("press-list");
  if (el) {
    el.innerHTML = PRESS_CATEGORIES.map((cat) => {
      const items = PRESS.filter((p) => (p.category || "review") === cat);
      if (!items.length) return "";
      return `<h2 class="subsection-title">${I18N.get("press.categories." + cat, lang)}</h2>` +
        items.map((p) => pressItemHtml(p, lang)).join("");
    }).join("");
    initScrollReveal();
  }
}

/* ---------- DISCOGRAPHY PAGE ---------- */
function discoCardHtml(d, lang) {
  const listen = d.listenUrl ? `<a href="${d.listenUrl}" target="_blank" rel="noopener">${I18N.get("common.listen", lang)}</a>` : "";
  const buy = d.buyUrl ? `<a href="${d.buyUrl}" target="_blank" rel="noopener">${I18N.get("common.buy", lang)}</a>` : "";
  const label = d.labelUrl ? `<a href="${d.labelUrl}" target="_blank" rel="noopener">${d.label.split(" — ")[0]}</a>` : "";
  return `
    <div class="disco-card reveal">
      <div class="cover">${imgOrFallback(d.cover, d.title[lang])}</div>
      <h3>${d.title[lang]}</h3>
      <p class="meta">${d.label} — ${d.year}</p>
      <p>${d.description[lang]}</p>
      ${d.distinction ? `<p class="disco-distinction">${d.distinction[lang]}</p>` : ""}
      <div class="links">${listen}${buy}${label}</div>
    </div>`;
}

function renderDiscographyPage(lang) {
  const el = document.getElementById("disco-grid");
  if (el) {
    el.innerHTML = DISCOGRAPHY.map((d) => discoCardHtml(d, lang)).join("");
    initScrollReveal();
  }
}

/* ---------- GALLERY PAGE ---------- */
function renderGalleryPage(lang) {
  const el = document.getElementById("gallery-grid");
  if (!el) return;
  el.innerHTML = GALLERY.map((g, idx) =>
    `<div class="gallery-item reveal" data-index="${idx}">${imgOrFallback(g.src, g.alt[lang])}<span class="photo-credit">© Jean-Baptiste Millot</span></div>`
  ).join("");
  initScrollReveal();

  el.querySelectorAll(".gallery-item").forEach((item) => {
    item.addEventListener("click", () => openLightbox(parseInt(item.dataset.index, 10)));
  });
}

let lightboxIndex = 0;
function openLightbox(index) {
  lightboxIndex = index;
  const lang = I18N.lang();
  const box = document.getElementById("lightbox");
  const img = document.getElementById("lightbox-img");
  img.src = I18N.asset(GALLERY[index].src);
  img.alt = GALLERY[index].alt[lang];
  box.classList.add("is-open");
}
function closeLightbox() { document.getElementById("lightbox").classList.remove("is-open"); }
function navLightbox(delta) {
  lightboxIndex = (lightboxIndex + delta + GALLERY.length) % GALLERY.length;
  openLightbox(lightboxIndex);
}

/* ---------- BEETHOVEN PROJECT PAGE ---------- */
function renderBeethovenPage(lang) {
  const el = document.getElementById("beethoven-concerts");
  if (el) {
    const items = sortedSchedule().filter((s) => s.series === "beethoven32");
    el.innerHTML = items.map((i) => upcomingItemHtml(i, lang)).join("");
  }
}

/* ---------- BIOGRAPHY PAGE ---------- */
function renderBiography(lang) {
  const bioEl = document.getElementById("bio-text");
  if (bioEl) {
    bioEl.innerHTML = CONTENT.profile[lang].longBio.map((p) => `<p>${p}</p>`).join("");
  }
  const factsEl = document.getElementById("bio-facts");
  if (factsEl) {
    factsEl.innerHTML = CONTENT.profile[lang].facts
      .map((f) => `<li><span class="label">${f.label}</span><span class="value">${f.value}</span></li>`)
      .join("");
  }
}

/* ---------- CONTACT PAGE ---------- */
/* メールアドレスはコード上に一切残さない方針のため、
   コンタクト先はフォーム（Formspree）とSNSのみを表示する */
function renderContactInfo(lang) {
  const c = CONTENT.contactDetails;
  const social = document.getElementById("contact-social");
  if (social) {
    /* instagram / facebook 等は、contactDetails に無ければ自動的に非表示になる */
    social.innerHTML = ["youtube", "instagram", "facebook"]
      .filter((key) => c[key] && c[key].url)
      .map((key) => `<a href="${c[key].url}" target="_blank" rel="noopener">${c[key].label}</a>`)
      .join("");
  }
}

/* ---------- Scroll reveal ---------- */
function initScrollReveal() {
  const items = document.querySelectorAll(".reveal:not(.is-observed)");
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("is-visible"); });
  }, { threshold: 0.12 });
  items.forEach((el) => { el.classList.add("is-observed"); obs.observe(el); });
}
