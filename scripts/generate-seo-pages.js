/**
 * Builds the site's HTML pages.
 *
 * - Inner pages (services, projects, areas, about, contact) and 404.html are
 *   generated in full from scripts/site-content.js.
 * - The home page (index.html) is hand-built; only its shared header and
 *   footer (between the @partial markers) are refreshed from here.
 * - robots.txt and sitemap.xml are written too.
 */
const fs = require("fs");
const path = require("path");
const C = require("./site-content");

const { SITE, business } = C;
const ROOT = path.join(__dirname, "..");

// ---------------------------------------------------------------- helpers
function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
const ic = (name, extra = "") => `<svg class="ic"${extra}><use href="#i-${name}" /></svg>`;
const waBtn = (label = "WhatsApp Us", cls = "btn btn--whatsapp btn--lg", href = business.whatsappQuote) =>
  `<a class="${cls}" href="${href}" data-track="whatsapp_click" target="_blank" rel="noopener noreferrer">${ic("wa")} ${esc(label)}</a>`;
const waText = (text) => `${business.whatsapp}?text=${encodeURIComponent(text)}`;

function sectionHead(eyebrow, h2, lede, id) {
  return `<div class="section-head reveal">
            <p class="eyebrow">${esc(eyebrow)}</p>
            <h2${id ? ` id="${id}"` : ""}>${esc(h2)}</h2>${lede ? `\n            <p>${lede}</p>` : ""}
          </div>`;
}

function pageHero({ eyebrow, h1, lede, img, crumbs, ctas = true }) {
  const crumbHtml = `<nav class="crumbs" aria-label="Breadcrumb"><ol>${crumbs
    .map((c, i) =>
      i === crumbs.length - 1
        ? `<li aria-current="page">${esc(c.name)}</li>`
        : `<li><a href="${c.path}">${esc(c.name)}</a></li>`
    )
    .join("")}</ol></nav>`;
  const bg = img
    ? `<picture><img class="hero-bg" src="/assets/img/${img}.webp" alt="" fetchpriority="high" /></picture>`
    : "";
  return `<section class="hero hero--page${img ? "" : " hero--plain"}" aria-label="Introduction">
        ${bg}
        <div class="wrap hero-content">
          ${crumbHtml}
          <p class="eyebrow">${esc(eyebrow)}</p>
          <h1>${esc(h1)}</h1>
          <p class="lede">${esc(lede)}</p>${
            ctas
              ? `
          <div class="hero-ctas">
            <a class="btn btn--gold btn--lg" href="/contact/#quote">Book a Free Site Visit</a>
            ${waBtn()}
          </div>`
              : ""
          }
        </div>
        <div class="hero-curve" aria-hidden="true"><svg viewBox="0 0 1440 80" preserveAspectRatio="none"><path d="M0 80V40C240 0 480 0 720 24s480 56 720 16v40Z" /></svg></div>
      </section>`;
}

function steps(list, { eyebrow, h2, cta = true }) {
  return `<section class="section section--dark" aria-label="${esc(h2)}">
        <div class="wrap">
          ${sectionHead(eyebrow, h2)}
          <ol class="steps">
            ${list
              .map(
                (s, i) =>
                  `<li class="step reveal"><div class="step-top"><span class="step-num">${String(i + 1).padStart(2, "0")}</span>${ic(s.icon)}</div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`
              )
              .join("\n            ")}
          </ol>${cta ? `\n          <p class="center"><a class="btn btn--gold btn--lg" href="/contact/#quote">Start With a Free Site Visit</a></p>` : ""}
        </div>
      </section>`;
}

function faqSection(items, { eyebrow = "Good to know", h2, tint = false }) {
  return `<section class="section${tint ? " section--tint" : ""}" aria-label="${esc(h2)}">
        <div class="wrap wrap--narrow">
          ${sectionHead(eyebrow, h2)}
          <div class="faq">
            ${items.map(([q, a]) => `<details class="reveal"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("\n            ")}
          </div>
        </div>
      </section>`;
}

function ctaBand(h2, text) {
  return `<section class="cta-band" aria-label="${esc(h2)}">
        <div class="wrap cta-inner reveal reveal--zoom">
          <h2>${esc(h2)}</h2>
          <p>${esc(text)}</p>
          <div class="hero-ctas">
            <a class="btn btn--gold btn--lg" href="/contact/#quote">Book a Free Site Visit</a>
            ${waBtn()}
          </div>
        </div>
      </section>`;
}

function checklist(items) {
  return `<ul class="check-list">${items.map((t) => `<li>${ic("check")} ${esc(t)}</li>`).join("")}</ul>`;
}

function quoteForm() {
  const options = C.services.map((s) => `<option>${esc(s.title)}</option>`).join("");
  return `<form class="quote-form aq-contact-form reveal reveal--right" novalidate>
            <h3 class="form-title">Request a Free Quote</h3>
            <div class="form-row">
              <label>Your name<input name="Name" type="text" autocomplete="name" required /></label>
              <label>Phone / WhatsApp<input name="Phone" type="tel" autocomplete="tel" required /></label>
            </div>
            <div class="form-row">
              <label>Community / area<input name="Area" type="text" placeholder="e.g. Arabian Ranches" /></label>
              <label>Service needed
                <select name="Service">${options}<option>Something else</option></select>
              </label>
            </div>
            <label>Tell us briefly what you need<textarea name="Details" rows="4" placeholder="e.g. Artificial grass for a 60 m² back garden"></textarea></label>
            <button class="btn btn--gold btn--block" type="submit">Request My Free Quote</button>
            <p class="form-note" data-form-note>Submitting opens WhatsApp with your enquiry pre-filled; nothing is sent until you press send. Prefer to talk? Call <a href="${business.phoneHref}" data-track="phone_click">${business.phoneDisplay}</a>.</p>
          </form>`;
}

// ---------------------------------------------------------------- partials
const SPRITE = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
      <defs>
        <symbol id="i-leaf" viewBox="0 0 24 24"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></symbol>
        <symbol id="i-shears" viewBox="0 0 24 24"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12"/></symbol>
        <symbol id="i-grass" viewBox="0 0 24 24"><path d="M3 21h18M5 21c0-4 1-7 3-9M9 21c0-5 .5-9 3-12M15 21c0-5-.5-9-3-12M19 21c0-4-1-7-3-9"/></symbol>
        <symbol id="i-drop" viewBox="0 0 24 24"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7z"/></symbol>
        <symbol id="i-grid" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></symbol>
        <symbol id="i-stones" viewBox="0 0 24 24"><ellipse cx="7" cy="16" rx="4" ry="3"/><ellipse cx="16.5" cy="17" rx="4.5" ry="3"/><ellipse cx="12" cy="9" rx="3.5" ry="2.5"/></symbol>
        <symbol id="i-flower" viewBox="0 0 24 24"><circle cx="12" cy="8" r="3"/><path d="M12 11v10M12 16c-2.5 0-4.5-1.5-5-4 2.5 0 4.5 1.5 5 4ZM12 18c2.5 0 4.5-1.5 5-4-2.5 0-4.5 1.5-5 4Z"/></symbol>
        <symbol id="i-tree" viewBox="0 0 24 24"><path d="M12 22v-6M12 16c4 0 7-2.5 7-6.5S16 2 12 2 5 5.5 5 9.5 8 16 12 16Z"/><path d="M9 22h6"/></symbol>
        <symbol id="i-pot" viewBox="0 0 24 24"><path d="M6 13h12l-1.5 8h-9L6 13Z"/><path d="M12 13V8M12 8c0-3 2-5 5-5 0 3-2 5-5 5ZM12 10c0-2.5-1.7-4-4-4 0 2.5 1.7 4 4 4Z"/></symbol>
        <symbol id="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></symbol>
        <symbol id="i-users" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></symbol>
        <symbol id="i-file" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></symbol>
        <symbol id="i-camera" viewBox="0 0 24 24"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3"/></symbol>
        <symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></symbol>
        <symbol id="i-pin" viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></symbol>
        <symbol id="i-home" viewBox="0 0 24 24"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/></symbol>
        <symbol id="i-building" viewBox="0 0 24 24"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/></symbol>
        <symbol id="i-check" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></symbol>
        <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></symbol>
        <symbol id="i-phone" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"/></symbol>
        <symbol id="i-mail" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></symbol>
        <symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></symbol>
        <symbol id="i-chat" viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></symbol>
        <symbol id="i-calendar" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></symbol>
        <symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></symbol>
        <symbol id="i-tool" viewBox="0 0 24 24"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></symbol>
        <symbol id="i-heart" viewBox="0 0 24 24"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></symbol>
        <symbol id="i-star" viewBox="0 0 24 24"><path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></symbol>
        <symbol id="i-close" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></symbol>
        <symbol id="i-chev" viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></symbol>
        <symbol id="i-wa" viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm5.8 14.01c-.24.68-1.42 1.3-1.95 1.35-.5.05-.97.23-3.27-.68-2.77-1.09-4.52-3.93-4.66-4.11-.13-.18-1.11-1.48-1.11-2.83 0-1.34.71-2 .96-2.28.25-.27.54-.34.72-.34l.52.01c.17.01.39-.06.61.47.24.55.79 1.9.86 2.04.07.14.11.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.29-.12.56.16.27.71 1.17 1.52 1.89 1.04.93 1.92 1.22 2.19 1.35.27.14.43.11.59-.07.16-.18.68-.8.86-1.07.18-.27.36-.23.61-.14.25.09 1.59.75 1.86.89.27.14.45.2.52.32.07.11.07.66-.17 1.3Z"/></symbol>
      </defs>
    </svg>`;

function headerHtml(currentPath) {
  const items = C.nav
    .map((n) => `<li><a href="${n.href}"${n.href === currentPath ? ' aria-current="page"' : ""}>${esc(n.label)}</a></li>`)
    .join("\n            ");
  return `${SPRITE}
    <div class="scroll-progress" aria-hidden="true"></div>
    <a class="skip" href="#main">Skip to content</a>

    <header class="site-header" id="top">
      <div class="wrap header-inner">
        <a class="brand" href="/" aria-label="Sunny Star Landscaping home page">
          <img src="/assets/img/logo-light.png" width="162" height="88" alt="Sunny Star Landscaping LLC" />
        </a>
        <nav class="main-nav" id="main-nav" aria-label="Main navigation">
          <ul>
            ${items}
          </ul>
          <a class="nav-call" href="${business.phoneHref}" data-track="phone_click">${ic("phone")} ${business.phoneDisplay}</a>
        </nav>
        <a class="header-pill" href="${business.phoneHref}" data-track="phone_click" aria-label="Call Sunny Star on ${business.phoneDisplay}">${ic("phone")}<span>Call Us</span></a>
        <button class="burger" type="button" aria-expanded="false" aria-controls="main-nav" aria-label="Open menu"><span></span><span></span><span></span></button>
      </div>
    </header>`;
}

function footerHtml() {
  const svcLinks = (list) =>
    list.map((s) => `<li><a href="/services/#${s.slug}">${esc(s.short)}</a></li>`).join("\n            ");
  return `<footer class="site-footer">
      <div class="wrap footer-grid">
        <div class="footer-brand">
          <a href="/" aria-label="Sunny Star Landscaping home page"><img src="/assets/img/logo-light.png" width="162" height="88" alt="Sunny Star Landscaping LLC" loading="lazy" /></a>
          <p>Gardening, landscaping, irrigation and garden maintenance for villas, communities and commercial properties across Dubai.</p>
          <ul class="footer-contact">
            ${business.contacts.map((c) => `<li>${ic("phone")}<a href="${c.href}" data-track="phone_click">${c.name}: ${c.phone}</a></li>`).join("\n            ")}
            <li>${ic("mail")}<a href="mailto:${business.email}">${business.email}</a></li>
            <li>${ic("clock")}${business.hours}</li>
          </ul>
        </div>
        <div>
          <h3>Landscaping</h3>
          <ul>
            ${svcLinks(C.services.slice(0, 5))}
          </ul>
        </div>
        <div>
          <h3>Finishes</h3>
          <ul>
            ${svcLinks(C.services.slice(5))}
          </ul>
        </div>
        <div>
          <h3>Company</h3>
          <ul>
            <li><a href="/about/">About Us</a></li>
            <li><a href="/projects/">Projects</a></li>
            <li><a href="/areas/">Areas We Serve</a></li>
            <li><a href="/#faq">FAQ</a></li>
            <li><a href="/contact/">Contact</a></li>
          </ul>
        </div>
      </div>
      <div class="wrap footer-bottom">
        <p>© <span data-year>2026</span> Sunny Star Landscaping LLC. All rights reserved.</p>
        <p>Gardening &amp; Landscaping Services in Dubai, UAE</p>
      </div>
    </footer>

    <a class="float-wa" href="${business.whatsapp}" data-track="whatsapp_click" target="_blank" rel="noopener noreferrer" aria-label="Chat with Sunny Star on WhatsApp">${ic("wa")}</a>
    <a class="to-top" href="#top" aria-label="Back to top">${ic("arrow", ' style="transform:rotate(-90deg)"')}</a>
    <div class="mobile-bar">
      <a class="mobile-bar__call" href="${business.phoneHref}" data-track="phone_click">${ic("phone")} Call</a>
      <a class="mobile-bar__wa" href="${business.whatsappQuote}" data-track="whatsapp_click" target="_blank" rel="noopener noreferrer">${ic("wa")} WhatsApp</a>
    </div>`;
}

// ---------------------------------------------------------------- JSON-LD
function localBusinessLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: business.name,
    url: SITE + "/",
    image: business.logo,
    logo: business.logo,
    email: business.email,
    telephone: "+971566620246",
    areaServed: { "@type": "City", name: "Dubai", containedInPlace: { "@type": "Country", name: "United Arab Emirates" } },
    address: { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" },
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "08:00", closes: "18:00" },
    ],
    contactPoint: business.contacts.map((c) => ({
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: "+971" + c.phone.replace(/\s/g, "").slice(1),
      areaServed: "AE",
      availableLanguage: ["en"],
    })),
    knowsAbout: ["Gardening services in Dubai", "Landscape maintenance", "Irrigation systems", "Lawn care", "Artificial grass", "Garden renovation"],
  };
}
function servicesLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Gardening and landscaping services in Dubai",
    itemListElement: C.services.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: s.title,
        description: s.text,
        url: `${SITE}/services/#${s.slug}`,
        provider: { "@type": "HomeAndConstructionBusiness", name: business.name, url: SITE + "/" },
        areaServed: { "@type": "City", name: "Dubai" },
      },
    })),
  };
}
function faqLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
}
function breadcrumbLd(crumbs) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: SITE + c.path })),
  };
}

// ---------------------------------------------------------------- page bodies
function servicesBody(page) {
  const jump = C.services.map((s) => `<li><a href="#${s.slug}">${ic(s.icon)} ${esc(s.short)}</a></li>`).join("");
  const rows = C.services
    .map(
      (s, i) => `<article class="svc-row" id="${s.slug}">
            <figure class="svc-row-media reveal ${i % 2 ? "reveal--right" : "reveal--left"}">
              <img src="/assets/img/${s.img}.webp" width="720" height="540" loading="lazy" alt="${esc(s.alt)}" />
              <span class="svc-row-num">${String(i + 1).padStart(2, "0")}</span>
            </figure>
            <div class="svc-row-body reveal ${i % 2 ? "reveal--left" : "reveal--right"}">
              <span class="badge-ic">${ic(s.icon)}</span>
              <h2>${esc(s.title)}</h2>
              <p class="svc-row-lede">${esc(s.text)}</p>
              <p class="muted">${esc(s.long)}</p>
              <ul class="tick-grid">${s.features.map((f) => `<li>${ic("check")} ${esc(f)}</li>`).join("")}</ul>
              <div class="svc-row-ctas">
                <a class="btn btn--gold" href="/contact/#quote">Get a Free Quote</a>
                <a class="text-link" href="${waText(`Hello Sunny Star Landscaping, I'd like to ask about ${s.title}.`)}" data-track="whatsapp_click" target="_blank" rel="noopener noreferrer">Ask on WhatsApp ${ic("arrow")}</a>
              </div>
            </div>
          </article>`
    )
    .join("\n          ");
  return `${pageHero({ ...page.hero, crumbs: page.crumbs })}

      <section class="section section--jump" aria-label="Our services">
        <div class="wrap">
          ${sectionHead("What we do", "Your Vision, Our Landscaping", "Quality work, reliable service and customer satisfaction on every project, from small gardens to big spaces. Jump to a service:")}
          <ul class="jump-nav reveal">${jump}</ul>
          <div class="svc-rows">
          ${rows}
          </div>
        </div>
      </section>

      <section class="section section--tint" aria-label="Why choose Sunny Star">
        <div class="wrap">
          ${sectionHead("The Sunny Star difference", "Why Choose Sunny Star?", "Good landscaping starts with understanding how you want to use your outdoor space.")}
          <div class="card-grid card-grid--4">
            <div class="mini-card reveal"><span class="badge-ic">${ic("leaf")}</span><h3>Practical Recommendations</h3><p>Solutions shaped around your space, priorities and maintenance needs.</p></div>
            <div class="mini-card reveal"><span class="badge-ic">${ic("star")}</span><h3>Careful Finishing</h3><p>Attention to planting, edges, tidy work areas and the details that complete a garden.</p></div>
            <div class="mini-card reveal"><span class="badge-ic">${ic("chat")}</span><h3>Clear Communication</h3><p>A straightforward discussion of scope, scheduling and next steps.</p></div>
            <div class="mini-card reveal"><span class="badge-ic">${ic("sun")}</span><h3>Dubai-Aware Care</h3><p>Landscape choices considered for local heat, water use and outdoor living.</p></div>
          </div>
        </div>
      </section>

      ${steps(C.steps, { eyebrow: "How it works", h2: "From First Call to Finished Garden" })}

      ${faqSection(C.servicesFaq, { h2: "Landscaping Service FAQs" })}

      ${ctaBand("Not Sure Which Service You Need?", "Tell us about your garden and we'll recommend the right mix of design, planting and care, starting with a free site visit.")}`;
}

function projectsBody(page) {
  const cats = Object.entries(C.CAT);
  const filters = [`<button type="button" class="chip is-active" data-filter="all">All <span>${C.work.length}</span></button>`]
    .concat(
      cats.map(([key, label]) => `<button type="button" class="chip" data-filter="${key}">${esc(label)} <span>${C.work.filter((w) => w[1] === key).length}</span></button>`)
    )
    .join("");
  const items = C.work
    .map(
      ([n, cat, alt]) =>
        `<a class="work-item reveal reveal--zoom" href="/assets/recent-work/${n}.jpg" data-cat="${cat}" data-caption="${esc(alt)}"><img src="/assets/img/work/${n}.webp" loading="lazy" alt="${esc(alt)}" /><span>${esc(C.CAT[cat])}</span></a>`
    )
    .join("\n            ");
  const school = C.schoolPhotos
    .map(
      ([n, alt]) =>
        `<a class="school-thumb reveal reveal--zoom" href="/assets/american-school-sharjah-${n}.jpg" data-caption="${esc(alt)}"><img src="/assets/img/school-${n}.webp" width="720" height="540" loading="lazy" alt="${esc(alt)}" /></a>`
    )
    .join("\n              ");
  return `${pageHero({ ...page.hero, crumbs: page.crumbs })}

      <section class="section" aria-label="Featured project">
        <div class="wrap">
          <div class="split split--feature">
            <figure class="split-media split-media--wide reveal reveal--left">
              <img src="/assets/img/school-main.webp" width="1200" height="900" alt="Landscaping with hedges and palms at the American School Sharjah" />
              <span class="tag">Featured project</span>
            </figure>
            <div class="reveal reveal--right">
              <p class="eyebrow">Selected work</p>
              <h2>American School Sharjah</h2>
              <p class="muted">A school-wide landscaping project covering irrigation, decorative gravel, planting and artificial grass for the sports and play areas.</p>
              <dl class="facts">
                <div><dt>Location</dt><dd>Sharjah, UAE</dd></div>
                <div><dt>Property</dt><dd>School campus</dd></div>
                <div><dt>Scope</dt><dd>Irrigation, gravel, planting, artificial grass</dd></div>
              </dl>
              ${checklist(["Irrigation system installation", "Gravel design and landscape detailing", "Planting beds and greenery", "Artificial turf for sports and play areas"])}
            </div>
          </div>
          <div class="school-grid">
              ${school}
          </div>
        </div>
      </section>

      <section class="section section--tint" aria-label="Recent project photos">
        <div class="wrap">
          ${sectionHead("Project gallery", "Recent Gardens & Outdoor Spaces", `${C.work.length} real photos from our landscaping, planting and garden finishing work. Filter by type and tap any photo to enlarge it.`)}
          <div class="filters reveal" role="group" aria-label="Filter photos">${filters}</div>
          <div class="work-grid" data-lightbox>
            ${items}
          </div>
        </div>
      </section>

      ${ctaBand("Your Garden Could Be Next", "Book a free site visit and we'll show you what's possible for your outdoor space.")}`;
}

function areasBody(page) {
  const blocks = C.areaGroups
    .map(
      (g, i) => `<article class="svc-row">
            <figure class="svc-row-media reveal ${i % 2 ? "reveal--right" : "reveal--left"}">
              <img src="/assets/img/${g.img}.webp" width="720" height="540" loading="lazy" alt="${esc(g.alt)}" />
            </figure>
            <div class="svc-row-body reveal ${i % 2 ? "reveal--left" : "reveal--right"}">
              <p class="eyebrow">${esc(g.eyebrow)}</p>
              <h2>${esc(g.title)}</h2>
              <p class="muted">${esc(g.text)}</p>
              <ul class="area-chips">${g.communities.map((c) => `<li>${ic("pin")} ${esc(c)}</li>`).join("")}</ul>
              <div class="svc-row-ctas"><a class="text-link" href="/contact/#quote">Book a visit in this area ${ic("arrow")}</a></div>
            </div>
          </article>`
    )
    .join("\n          ");
  return `${pageHero({ ...page.hero, crumbs: page.crumbs })}

      <section class="section" aria-label="Local knowledge">
        <div class="wrap split">
          <div class="reveal reveal--left">
            <p class="eyebrow">Local knowledge matters</p>
            <h2>Dubai Is Not One Garden</h2>
            <p class="muted">Coastal villas, mature estates and new handovers each need different planting, soil care and community know-how. We plan each garden for its setting, so it copes with the heat, the water and the way you live.</p>
            ${checklist(["Planting chosen for sun, shade and salt", "Irrigation set for local soil and season", "Guidance on community rules for new work"])}
            <p><a class="btn btn--gold" href="/contact/#quote">Check Your Area, Free Quote</a></p>
          </div>
          <div class="area-cloud reveal reveal--right" aria-label="Communities we serve">
            <h3>Communities we serve</h3>
            <ul>${C.areas.map((a) => `<li>${ic("pin")} ${esc(a)}</li>`).join("")}</ul>
            <p class="muted small">Not listed? We serve all of Dubai, just ask.</p>
          </div>
        </div>
      </section>

      <section class="section section--tint" aria-label="Areas by type">
        <div class="wrap">
          ${sectionHead("Across Dubai", "Landscaping Suited to Every Community")}
          <div class="svc-rows">
          ${blocks}
          </div>
        </div>
      </section>

      ${faqSection(C.areasFaq, { h2: "Service Area Questions" })}

      ${ctaBand("In Dubai? You're in Our Service Area.", "Tell us your community and what you have in mind, and we'll arrange a free site visit.")}`;
}

function aboutBody(page) {
  return `${pageHero({ ...page.hero, crumbs: page.crumbs })}

      <section class="section" aria-label="Our story">
        <div class="wrap split">
          <div class="reveal reveal--left">
            <p class="eyebrow">Our story</p>
            <h2>Green Spaces, Beautiful Places</h2>
            <p class="muted">Sunny Star Landscaping LLC turns outdoor visions into green, welcoming places, from small gardens to large villa landscapes across Dubai.</p>
            <p class="muted">We started with a simple idea: homeowners shouldn't have to juggle different people for design, planting, irrigation and upkeep. One accountable team that plans the garden, builds it and then looks after it gets better results, and makes life easier for the people who live there.</p>
            ${checklist(["Quality work on every project", "Reliable service you can count on", "Customer satisfaction first", "Built for the Dubai climate"])}
          </div>
          <figure class="split-media reveal reveal--right">
            <img src="/assets/img/about-story.webp" width="720" height="900" loading="lazy" alt="Stepping-stone garden path between palms and planting" />
          </figure>
        </div>
      </section>

      <div class="trust-bar trust-bar--flat">
        <div class="wrap trust-grid">
          <div class="trust-item reveal">${ic("leaf")}<strong data-count="10">10</strong><span>Landscaping services, one team</span></div>
          <div class="trust-item reveal">${ic("pin")}<strong data-count="16" data-suffix="+">16+</strong><span>Dubai communities served</span></div>
          <div class="trust-item reveal">${ic("camera")}<strong data-count="44" data-suffix="+">44+</strong><span>Project photos to browse</span></div>
          <div class="trust-item reveal">${ic("file")}<strong class="pop">Free</strong><span>Site visit &amp; written quote</span></div>
        </div>
      </div>

      <section class="section section--tint" aria-label="How we work">
        <div class="wrap">
          ${sectionHead("How we work", "The Standards Behind Every Visit")}
          <div class="card-grid card-grid--4">
            <div class="mini-card reveal"><span class="badge-ic">${ic("heart")}</span><h3>Honest Advice</h3><p>We recommend what your garden actually needs, even when that means a smaller job.</p></div>
            <div class="mini-card reveal"><span class="badge-ic">${ic("users")}</span><h3>Our Own Team</h3><p>The people who quote your job are the people who carry it out and maintain it.</p></div>
            <div class="mini-card reveal"><span class="badge-ic">${ic("camera")}</span><h3>Proof, Not Promises</h3><p>Photos and progress updates on WhatsApp, so you can see the work as it happens.</p></div>
            <div class="mini-card reveal"><span class="badge-ic">${ic("sun")}</span><h3>Built for This Climate</h3><p>Heat-tolerant planting, water-wise irrigation and materials that cope with summer sun.</p></div>
          </div>
        </div>
      </section>

      <section class="section" aria-label="Who we serve">
        <div class="wrap">
          ${sectionHead("Who we serve", "Homes, Communities & Commercial Properties")}
          <div class="card-grid card-grid--3">
            <article class="serve-card reveal"><div class="svc-media"><img src="/assets/img/serve-villa.webp" width="720" height="540" loading="lazy" alt="Modern villa garden with a water feature" /></div><div class="svc-body"><span class="badge-ic">${ic("home")}</span><h3>Villa Owners</h3><p>Garden design, makeovers and regular care for private villas and townhouses.</p></div></article>
            <article class="serve-card reveal"><div class="svc-media"><img src="/assets/img/area-new.webp" width="720" height="540" loading="lazy" alt="Landscaped residential community courtyard" /></div><div class="svc-body"><span class="badge-ic">${ic("users")}</span><h3>Communities &amp; Buildings</h3><p>Shared gardens, planter beds and entrances for residential buildings and communities.</p></div></article>
            <article class="serve-card reveal"><div class="svc-media"><img src="/assets/img/serve-commercial.webp" width="720" height="540" loading="lazy" alt="Commercial landscaping with hedges and palms" /></div><div class="svc-body"><span class="badge-ic">${ic("building")}</span><h3>Schools &amp; Commercial</h3><p>Planting, irrigation and artificial turf for schools, offices and commercial sites.</p></div></article>
          </div>
        </div>
      </section>

      ${steps(C.steps, { eyebrow: "Our method", h2: "One Team, From First Visit to Ongoing Care" })}

      <section class="section" aria-label="Meet the team">
        <div class="wrap">
          ${sectionHead("Talk to us directly", "Speak to Our Team", "No call centres. Call or WhatsApp the people who will look after your garden.")}
          <div class="card-grid card-grid--2 team-grid">
            ${business.contacts
              .map(
                (c) => `<div class="team-card reveal"><span class="avatar" aria-hidden="true">${c.name[0]}</span><div><h3>${c.name}</h3><p class="muted">Sunny Star Landscaping</p><div class="team-actions"><a class="btn btn--outline" href="${c.href}" data-track="phone_click">${ic("phone")} ${c.phone}</a><a class="btn btn--whatsapp" href="${c.wa}" data-track="whatsapp_click" target="_blank" rel="noopener noreferrer">${ic("wa")} WhatsApp</a></div></div></div>`
              )
              .join("\n            ")}
          </div>
        </div>
      </section>

      ${ctaBand("Let's Look After Your Garden Together", "Book a free site visit and meet the team that will design, build and care for your outdoor space.")}`;
}

function contactBody(page) {
  const cards = [
    { icon: "phone", label: "Call Riaz", value: "056 662 0246", href: "tel:+971566620246", track: "phone_click" },
    { icon: "phone", label: "Call Najeeb", value: "050 150 8148", href: "tel:+971501508148", track: "phone_click" },
    { icon: "wa", label: "WhatsApp", value: "Chat with us now", href: business.whatsappQuote, track: "whatsapp_click", ext: true },
    { icon: "mail", label: "Email", value: business.email, href: `mailto:${business.email}` },
    { icon: "pin", label: "Service area", value: "All of Dubai, UAE" },
    { icon: "clock", label: "Working hours", value: business.hours },
  ]
    .map((c) => {
      const inner = `<span class="badge-ic">${ic(c.icon)}</span><span><small>${esc(c.label)}</small>${esc(c.value)}</span>`;
      return c.href
        ? `<a class="contact-card reveal" href="${c.href}"${c.track ? ` data-track="${c.track}"` : ""}${c.ext ? ' target="_blank" rel="noopener noreferrer"' : ""}>${inner}</a>`
        : `<div class="contact-card reveal">${inner}</div>`;
    })
    .join("\n              ");
  const next = [
    { icon: "chat", title: "We Reply", text: "We get back to you during working hours, usually the same day." },
    { icon: "camera", title: "Quick Questions", text: "We may ask for a few photos so we arrive prepared." },
    { icon: "search", title: "Free Site Visit", text: "We visit, listen and look at sun, shade, soil and water." },
    { icon: "file", title: "Written Quote", text: "You receive a clear written quotation, with no obligation." },
  ];
  return `${pageHero({ ...page.hero, crumbs: page.crumbs })}

      <section class="section" id="quote" aria-label="Contact details and quote form">
        <div class="wrap split split--form">
          <div class="reveal reveal--left">
            <p class="eyebrow">Reach us directly</p>
            <h2>Talk to a Real Person, Fast</h2>
            <p class="muted">Call, WhatsApp or email our Dubai team, or send the form and we'll arrange your free site visit.</p>
            <div class="contact-cards">
              ${cards}
            </div>
          </div>
          ${quoteForm()}
        </div>
      </section>

      ${steps(next, { eyebrow: "What happens next", h2: "From Enquiry to Site Visit", cta: false })}

      <section class="section" aria-label="No pressure">
        <div class="wrap split">
          <figure class="split-media reveal reveal--left">
            <img src="/assets/img/why.webp" width="720" height="900" loading="lazy" alt="Garden pathway lined with planting and lanterns" />
          </figure>
          <div class="reveal reveal--right">
            <p class="eyebrow">Zero risk</p>
            <h2>No Pressure, No Obligation</h2>
            <p class="muted">The site visit and written quotation are free. If you decide not to go ahead, that's fine; you'll still have honest advice about your garden.</p>
            ${checklist(["Free site visit anywhere in Dubai", "Written quote with clear inclusions", "Honest advice, even for small jobs"])}
          </div>
        </div>
      </section>

      ${faqSection(C.contactFaq, { h2: "Before You Get in Touch", tint: true })}`;
}

// ---------------------------------------------------------------- pages
const pages = [
  {
    id: "home",
    static: true, // Hand-built: only the shared partials are refreshed.
    file: "index.html",
    path: "/",
  },
  {
    id: "services",
    file: path.join("services", "index.html"),
    path: "/services/",
    title: "Gardening Services in Dubai | Sunny Star Landscaping",
    description:
      "Browse gardening and landscaping services in Dubai from Sunny Star, including maintenance, irrigation, lawn care, planting and garden makeovers.",
    ogImage: `${SITE}/assets/img/hero-services.webp`,
    crumbs: [{ name: "Home", path: "/" }, { name: "Services", path: "/services/" }],
    hero: { eyebrow: "Our services", h1: "Gardening & Landscaping Services in Dubai", lede: "From small gardens to big spaces we do it all: design, planting, lawns, irrigation, artificial grass, gravel and regular care, delivered by one reliable team.", img: "hero-services" },
    body: servicesBody,
    ld: () => [servicesLd(), faqLd(C.servicesFaq)],
  },
  {
    id: "projects",
    file: path.join("projects", "index.html"),
    path: "/projects/",
    title: "Landscaping Projects in Dubai | Sunny Star",
    description:
      "View Sunny Star landscaping projects in Dubai, including irrigation, gravel design, artificial grass, planting and recent garden photos.",
    ogImage: `${SITE}/assets/img/school-main.webp`,
    crumbs: [{ name: "Home", path: "/" }, { name: "Projects", path: "/projects/" }],
    hero: { eyebrow: "Projects & portfolio", h1: "Landscaping Projects in Dubai & the UAE", lede: "Real work from our team: American School Sharjah plus recent irrigation, planting, artificial grass, gravel and garden finishing projects.", img: "hero-projects" },
    body: projectsBody,
    ld: () => [],
  },
  {
    id: "areas",
    file: path.join("areas", "index.html"),
    path: "/areas/",
    title: "Landscaping Areas We Serve in Dubai | Sunny Star",
    description:
      "Sunny Star provides gardening and landscaping services across Dubai communities including Palm Jumeirah, Emirates Hills, Dubai Hills Estate and Arabian Ranches.",
    ogImage: `${SITE}/assets/img/hero-areas.webp`,
    crumbs: [{ name: "Home", path: "/" }, { name: "Areas", path: "/areas/" }],
    hero: { eyebrow: "Areas we serve", h1: "Landscaping Across Dubai's Communities", lede: "Coastal villas, established estates, family neighbourhoods and new handovers: our team works across Dubai every week. If your community isn't listed, just ask.", img: "hero-areas" },
    body: areasBody,
    ld: () => [faqLd(C.areasFaq)],
  },
  {
    id: "about",
    file: path.join("about", "index.html"),
    path: "/about/",
    title: "About Sunny Star Landscaping | Dubai Garden Care",
    description:
      "Learn about Sunny Star Landscaping LLC in Dubai. Quality work, reliable service and practical garden care for outdoor spaces.",
    ogImage: `${SITE}/assets/img/hero-about.webp`,
    crumbs: [{ name: "Home", path: "/" }, { name: "About Us", path: "/about/" }],
    hero: { eyebrow: "About us", h1: "About Sunny Star Landscaping", lede: "Your vision, our landscaping. One accountable Dubai team for garden design, installation, maintenance and makeovers.", img: "hero-about" },
    body: aboutBody,
    ld: () => [],
  },
  {
    id: "contact",
    file: path.join("contact", "index.html"),
    path: "/contact/",
    title: "Contact Sunny Star Landscaping Dubai | Request a Quote",
    description:
      "Contact Sunny Star Landscaping in Dubai by phone, WhatsApp or email to discuss gardening services and request a free site visit.",
    ogImage: `${SITE}/assets/img/cta-bg.webp`,
    crumbs: [{ name: "Home", path: "/" }, { name: "Contact", path: "/contact/" }],
    hero: { eyebrow: "Contact us", h1: "Book Your Free Site Visit", lede: "Free site visits anywhere in Dubai, with no pressure and no obligation. Call, WhatsApp or send the form below.", img: null, ctas: false },
    body: contactBody,
    ld: () => [faqLd(C.contactFaq)],
  },
];

function renderPage(page) {
  const canonical = SITE + page.path;
  const ld = [localBusinessLd(), ...page.ld(), breadcrumbLd(page.crumbs)];
  const heroImg = page.hero.img ? `\n    <link rel="preload" as="image" href="/assets/img/${page.hero.img}.webp" fetchpriority="high" />` : "";
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${esc(page.title)}</title>
    <meta name="description" content="${esc(page.description)}" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <meta name="theme-color" content="#0e241b" />
    <link rel="canonical" href="${canonical}" />
    <link rel="icon" type="image/png" href="/assets/Sunny%20Star%20Landscaping%20logo.png" />

    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${esc(business.name)}" />
    <meta property="og:locale" content="en_AE" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:title" content="${esc(page.title)}" />
    <meta property="og:description" content="${esc(page.description)}" />
    <meta property="og:image" content="${page.ogImage}" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(page.title)}" />
    <meta name="twitter:description" content="${esc(page.description)}" />
    <meta name="twitter:image" content="${page.ogImage}" />

    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&amp;display=swap" />${heroImg}
    <link rel="stylesheet" href="/assets/styles.css" />
    <script>document.documentElement.classList.add("js");</script>
    <script defer src="/assets/seo-runtime.js"></script>
    <script defer src="/assets/main.js"></script>
    ${ld.map((b) => `<script type="application/ld+json">${JSON.stringify(b)}</script>`).join("\n    ")}
  </head>
  <body data-page="${page.id}">
    ${headerHtml(page.path)}

    <main id="main">
      ${page.body(page)}
    </main>

    ${footerHtml()}
  </body>
</html>
`;
}

function refreshPartials(file, currentPath) {
  let html = fs.readFileSync(file, "utf8");
  const swap = (name, content) => {
    const re = new RegExp(`(<!-- @partial:${name} -->)[\\s\\S]*?(<!-- /@partial:${name} -->)`);
    if (!re.test(html)) throw new Error(`${file}: missing @partial:${name} markers`);
    html = html.replace(re, `$1\n    ${content}\n    $2`);
  };
  swap("top", headerHtml(currentPath));
  swap("bottom", footerHtml());
  fs.writeFileSync(file, html);
}

function notFoundPage() {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Page not found | Sunny Star Landscaping</title>
    <meta name="robots" content="noindex, follow" />
    <meta name="description" content="The page you requested was not found. Return to Sunny Star Landscaping or contact our Dubai team." />
    <link rel="canonical" href="${SITE}/404.html" />
    <link rel="icon" type="image/png" href="/assets/Sunny%20Star%20Landscaping%20logo.png" />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&amp;display=swap" />
    <link rel="stylesheet" href="/assets/styles.css" />
    <script>document.documentElement.classList.add("js");</script>
    <script defer src="/assets/main.js"></script>
  </head>
  <body data-page="404">
    ${headerHtml("")}
    <main id="main">
      <section class="hero hero--page hero--plain hero--404" aria-label="Page not found">
        <div class="wrap hero-content">
          <p class="eyebrow">Error 404</p>
          <h1>Page not found</h1>
          <p class="lede">Sorry, that page doesn't exist. Head back to the homepage or get in touch with our Dubai team.</p>
          <div class="hero-ctas">
            <a class="btn btn--gold btn--lg" href="/">Go to Homepage</a>
            <a class="btn btn--whatsapp btn--lg" href="/contact/">Contact Us</a>
          </div>
        </div>
      </section>
    </main>
    ${footerHtml()}
  </body>
</html>
`;
}

// ---------------------------------------------------------------- write
for (const page of pages) {
  const out = path.join(ROOT, page.file);
  if (page.static) {
    refreshPartials(out, page.path);
    console.log("refreshed partials in", page.file);
    continue;
  }
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, renderPage(page));
  console.log("wrote", page.file);
}

fs.writeFileSync(path.join(ROOT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
fs.writeFileSync(
  path.join(ROOT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url>\n    <loc>${SITE}${p.path}</loc>\n  </url>`).join("\n")}
</urlset>
`
);
fs.writeFileSync(path.join(ROOT, "404.html"), notFoundPage());
console.log("wrote robots.txt, sitemap.xml, 404.html");
