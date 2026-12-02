// يولّد صفحات الموقع بالعربي (الجذر) والإنجليزي (/en/) من نفس القوالب
// التشغيل: node tools/build.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as AR from './data.mjs';
import { ui as uiAr } from './ui.ar.mjs';
import * as EN from './data.en.mjs';

const { px, site, heroMedia, pageImages, partners, svcCategory } = AR;
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pad = (n) => String(n).padStart(2, '0');

/* ---------- content per language ---------- */
const content = {
  ar: {
    T: uiAr,
    nav: AR.nav,
    services: AR.services.map((s) => ({ ...s, name: s.ar, alt: '' })),
    cats: AR.workCategories,
    work: AR.work.map((w) => ({ ...w, cat: svcCategory[w.svc], title: w.ar })),
    numbers: AR.numbers,
    method: AR.method,
    why: AR.why,
    testimonials: AR.testimonials.map((t) => ({ ...t, name: typeof t.name === 'string' ? t.name : t.name.ar, quote: t.quote.ar, work: t.work.ar })),
  },
  en: {
    T: EN.ui,
    nav: AR.nav.map((n, i) => ({ ...n, label: EN.nav[i] })),
    services: AR.services.map((s) => ({ ...s, ...EN.services[s.slug], alt: '' })),
    cats: AR.workCategories.map((c) => ({ key: c.key, label: EN.workCategories[c.key] })),
    work: AR.work.map((w) => ({ ...w, cat: svcCategory[w.svc], title: w.en })),
    numbers: AR.numbers.map((n, i) => ({ ...n, label: EN.numbers[i] })),
    method: EN.method,
    why: EN.why,
    testimonials: AR.testimonials.map((t) => ({ ...t, name: typeof t.name === 'string' ? t.name : t.name.en, quote: t.quote.en, work: t.work.en })),
  },
};

/* ---------- icons ---------- */
const icon = {
  arrow: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  menu: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M10 17h10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  close: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  pause: '<svg class="i i-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  play: '<svg class="i i-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>',
  playRound: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7.5v9l7.5-4.5z" fill="currentColor"/></svg>',
  check: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  quote: '<svg class="i" viewBox="0 0 48 48" aria-hidden="true"><path d="M20 10C11 13 6 20 6 29v9h14V24h-7c0-6 3-9 8-11zm22 0c-9 3-14 10-14 19v9h14V24h-7c0-6 3-9 8-11z" fill="currentColor"/></svg>',
  chevL: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  chevR: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  globe: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  whatsapp: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4a.5.5 0 0 0 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3z"/></svg>',
  facebook: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21z"/></svg>',
  youtube: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.6 2.6 0 0 0 2.4 7.2 27 27 0 0 0 2 12a27 27 0 0 0 .4 4.8 2.6 2.6 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8A27 27 0 0 0 22 12a27 27 0 0 0-.4-4.8zM10 15.1V8.9l5.2 3.1z"/></svg>',
  instagram: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor"/></svg>',
  x: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.8 3h3.1l-6.8 7.8 8 10.2h-6.3l-4.9-6.4L5.3 21H2.2l7.3-8.3L1.8 3h6.4l4.4 5.9zm-1.1 16.2h1.7L7.4 4.7H5.6z"/></svg>',
  linkedin: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-4.9c0-1.17-.02-2.68-1.63-2.68-1.64 0-1.89 1.28-1.89 2.6V21h-4z"/></svg>',
  tiktok: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.2v12.4a2.6 2.6 0 1 1-1.8-2.5V9.6a5.8 5.8 0 1 0 5 5.8V9.1a7.4 7.4 0 0 0 4.3 1.4V7.3a4.3 4.3 0 0 1-3.2-1.5z"/></svg>',
};

/* ---------- helpers ---------- */
const img = (id, alt, w = 1200, cls = '', eager = false) =>
  `<img class="${cls}" src="${px(id, w)}" srcset="${px(id, Math.round(w / 2))} ${Math.round(w / 2)}w, ${px(id, w)} ${w}w" sizes="(max-width: 800px) 100vw, 50vw" alt="${alt}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;

const socialList = (T, cls = '') => `<ul class="social ${cls}" aria-label="${T.socialAria}">
  ${site.social.map((s) => `<li><a href="${s.href}" aria-label="${s.name}">${icon[s.icon]}</a></li>`).join('')}
</ul>`;

/* ---------- layout ---------- */
const head = (x, { title, desc }) => `<!doctype html>
<html lang="${x.T.lang}" dir="${x.T.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#14056B">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:locale" content="${x.T.locale}">
<link rel="alternate" hreflang="ar" href="${x.R}${x.file}">
<link rel="alternate" hreflang="en" href="${x.R}en/${x.file}">
<link rel="icon" type="image/png" href="${x.R}assets/img/favicon.png">
<link rel="preconnect" href="https://images.pexels.com">
<link rel="preload" href="${x.R}assets/fonts/${x.T.lang === 'ar' ? 'HacenTunisia-Bold.ttf' : 'MyriadPro-Bold.otf'}" as="font" type="font/${x.T.lang === 'ar' ? 'ttf' : 'otf'}" crossorigin>
<link rel="stylesheet" href="${x.R}assets/css/main.css">
</head>`;

const navLinks = (x, active) => x.C.nav.map((n) => `<li><a href="${x.L}${n.href}"${n.key === active ? ' aria-current="page"' : ''}>${n.label}</a></li>`).join('');

const langSwitch = (x, cls = '') =>
  `<a class="lang-switch ${cls}" href="${x.other}" lang="${x.T.switchLang}" hreflang="${x.T.switchLang}" aria-label="${x.T.switchAria}">${icon.globe}<span>${x.T.switchLabel}</span></a>`;

const header = (x, active) => `
<a class="skip" href="#main">${x.T.skip}</a>
<header class="site-header" data-header>
  <div class="container site-header__inner">
    <a class="brand" href="${x.L}index.html" aria-label="${x.T.homeAria}">
      <img src="${x.R}assets/img/logo-white.png" alt="${x.T.logoAlt}" width="140" height="47">
    </a>
    <nav class="main-nav" aria-label="${x.T.navAria}">
      <ul>${navLinks(x, active)}</ul>
    </nav>
    ${langSwitch(x, 'lang-switch--header')}
    <a class="btn btn--gold site-header__cta" href="${x.L}start-project.html">${x.T.startProject}</a>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" data-menu-toggle>
      <span class="sr-only">${x.T.menuOpen}</span>${icon.menu}
    </button>
  </div>
</header>
<div class="mobile-menu" id="mobile-menu" data-mobile-menu aria-hidden="true" inert>
  <div class="mobile-menu__top">
    <img src="${x.R}assets/img/logo-white.png" alt="${x.T.logoAlt}" width="120" height="40">
    <button class="menu-close" type="button" data-menu-close><span class="sr-only">${x.T.menuClose}</span>${icon.close}</button>
  </div>
  <ul class="mobile-menu__nav">${x.C.nav.map((n, i) => `<li style="--i:${i}"><a href="${x.L}${n.href}"${n.key === active ? ' aria-current="page"' : ''}>${n.label}</a></li>`).join('')}</ul>
  <div class="mobile-menu__foot" style="--i:${x.C.nav.length}">
    <a class="btn btn--gold btn--lg" href="${x.L}start-project.html">${x.T.startProject}</a>
    ${langSwitch(x, 'lang-switch--menu')}
    <div class="mobile-menu__contact">
      <a href="${site.phoneHref}" dir="ltr">${site.phone}</a>
      <a href="mailto:${site.email}">${site.email}</a>
    </div>
  </div>
</div>`;

const footer = (x) => `
<footer class="site-footer">
  <div class="arc arc--mint arc--footer" aria-hidden="true"></div>
  <div class="container">
    <div class="site-footer__top">
      <div class="site-footer__brand">
        <img src="${x.R}assets/img/logo-white.png" alt="${x.T.logoAlt}" width="160" height="54" loading="lazy">
        <p class="site-footer__tag">${x.T.footerTag}</p>
        <p>${x.T.footerText}</p>
        ${socialList(x.T)}
      </div>
      <div>
        <h2 class="site-footer__h">${x.T.links}</h2>
        <ul class="site-footer__links">${x.C.nav.map((n) => `<li><a href="${x.L}${n.href}">${n.label}</a></li>`).join('')}</ul>
      </div>
      <div>
        <h2 class="site-footer__h">${x.T.servicesH}</h2>
        <ul class="site-footer__links site-footer__links--cols">
          ${x.C.services.map((s) => `<li><a href="${x.L}services/${s.slug}.html">${s.name}</a></li>`).join('')}
        </ul>
      </div>
      <div>
        <h2 class="site-footer__h">${x.T.contactH}</h2>
        ${site.branches.map((b) => `<div class="site-footer__branch">
          <strong>${b.name[x.T.lang]}</strong>
          <ul class="site-footer__links">
            ${b.phones.map((p) => `<li><a href="${p.href}" dir="ltr">${p.label}</a></li>`).join('')}
            <li><a href="mailto:${b.email}">${b.email}</a></li>
          </ul>
        </div>`).join('')}
      </div>
    </div>
    <div class="site-footer__bottom">
      <p>${x.T.rights(2026)}</p>
      <ul>
        <li><a href="${x.L}privacy.html">${x.T.privacy}</a></li>
        <li><a href="${x.L}terms.html">${x.T.terms}</a></li>
        <li>${langSwitch(x, 'lang-switch--footer')}</li>
      </ul>
    </div>
  </div>
</footer>
<dialog class="lightbox" data-lightbox aria-label="${x.T.lightbox}">
  <button class="lightbox__close" type="button" data-lightbox-close><span class="sr-only">${x.T.close}</span>${icon.close}</button>
  <div class="lightbox__stage" data-lightbox-stage></div>
  <p class="lightbox__title" data-lightbox-title></p>
</dialog>
<div class="wa" data-wa>
  <div class="wa__menu" id="wa-menu" hidden>
    <p>${x.T.waChoose}</p>
    ${site.branches.map((b) => `<a href="${b.whatsapp}" target="_blank" rel="noopener">${b.name[x.T.lang]}</a>`).join('')}
  </div>
  <button class="wa-float" type="button" aria-expanded="false" aria-controls="wa-menu" aria-label="${x.T.waAria}" data-wa-toggle>${icon.whatsapp}</button>
</div>
<div class="cursor" aria-hidden="true" data-cursor></div>
<script src="${x.R}assets/js/main.js" defer></script>
</body>
</html>`;

const page = (x, { title, desc, active, body, bodyClass = '' }) =>
  `${head(x, { title, desc })}
<body class="${bodyClass}">
${header(x, active)}
<main id="main">
${body}
</main>
${footer(x)}`;

/* ---------- blocks ---------- */
const pageHero = (x, { title, lead, crumbs, imgId }) => `
<section class="page-hero page-hero--img">
  <div class="page-hero__media">${img(imgId, '', 1920, '', true)}</div>
  <div class="arc arc--gold arc--page" aria-hidden="true"></div>
  <div class="container page-hero__inner">
    <nav class="crumbs" aria-label="${x.T.crumbsAria}">
      <ol>
        <li><a href="${x.L}index.html">${x.T.home}</a></li>
        ${crumbs.map((c, i) => (i === crumbs.length - 1 ? `<li aria-current="page">${c.label}</li>` : `<li><a href="${x.L}${c.href}">${c.label}</a></li>`)).join('')}
      </ol>
    </nav>
    <h1 class="page-hero__title">${title}</h1>
    ${lead ? `<p class="page-hero__lead">${lead}</p>` : ''}
  </div>
</section>`;

const aboutBlock = (x, withCta = true) => {
  const A = x.T.about;
  return `
<section class="about section" id="about">
  <div class="container about__grid">
    <div class="about__text">
      <h2 class="h2">${A.h2}</h2>
      <p>${A.p1}</p>
      <p>${A.p2}</p>
      ${withCta ? `<a class="link-cta" href="${x.L}about.html">${A.cta}</a>` : ''}
    </div>
    <figure class="about__media">
      ${img(7984734, A.imgAlt, 1200)}
    </figure>
  </div>
  <div class="container mv">
    <div class="mv__item"><h3>${A.mission}</h3><p>${A.missionText}</p></div>
    <div class="mv__item"><h3>${A.vision}</h3><p>${A.visionText}</p></div>
  </div>
</section>`;
};

const numbersBlock = (x) => `
<section class="numbers" aria-labelledby="numbers-title">
  <div class="container">
    <h2 class="numbers__title" id="numbers-title">${x.T.numbersTitle}</h2>
    <dl class="numbers__list">
      ${x.C.numbers.map((n) => `<div class="numbers__item">
        <dt>${n.label}</dt>
        <dd><span class="num" data-count="${n.value}" data-prefix="${n.prefix}" data-suffix="${n.suffix}">${n.prefix}${n.value.toLocaleString('en-US')}${n.suffix}</span></dd>
      </div>`).join('')}
    </dl>
  </div>
</section>`;

const servicesBlock = (x, { heading = true } = {}) => `
<section class="services section" id="services">
  <div class="container">
    ${heading ? `<div class="section-head">
      <h2 class="h2">${x.T.svc.h2}</h2>
      <p>${x.T.svc.p}</p>
    </div>` : ''}
    <div class="svc" data-services>
      <ol class="svc__list">
        ${x.C.services.map((s, i) => `<li class="svc__item${i === 0 ? ' is-active' : ''}" data-index="${i}">
          <button class="svc__btn" type="button" aria-expanded="${i === 0}" aria-controls="svc-panel-${i}">
            <span class="svc__num">${pad(i + 1)}</span>
            <span class="svc__name">${s.name}</span>
            ${s.alt ? `<span class="svc__en" lang="${s.altLang}" dir="${s.altDir}">${s.alt}</span>` : ''}
          </button>
          <div class="svc__inline">
            <p>${s.short}</p>
            <a class="link-cta" href="${x.L}services/${s.slug}.html">${x.T.svc.details}</a>
          </div>
        </li>`).join('')}
      </ol>
      <div class="svc__stage" aria-live="polite">
        ${x.C.services.map((s, i) => `<article class="svc__panel${i === 0 ? ' is-active' : ''}" id="svc-panel-${i}" data-panel="${i}"${i === 0 ? '' : ' hidden'}>
          <div class="svc__media">${img(s.img, s.name, 1200)}<span class="svc__panel-num" aria-hidden="true">${pad(i + 1)}</span></div>
          <div class="svc__body">
            <h3>${s.name}</h3>
            <p>${s.short}</p>
            <a class="link-cta" href="${x.L}services/${s.slug}.html">${x.T.svc.details}</a>
          </div>
        </article>`).join('')}
      </div>
    </div>
    ${heading ? `<div class="section-foot"><a class="btn btn--navy" href="${x.L}services.html">${x.T.svc.all}</a></div>` : ''}
  </div>
</section>`;

const innovationBlock = (x) => {
  const I = x.T.innov;
  return `
<section class="innov" aria-labelledby="innov-title">
  <div class="arc arc--gold arc--innov" aria-hidden="true"></div>
  <div class="container">
    <h2 class="innov__title" id="innov-title">
      <span>${I.parts[0]}</span>
      <span class="innov__op" aria-hidden="true">+</span>
      <span>${I.parts[1]}</span>
      <span class="innov__op" aria-hidden="true">=</span>
      <span class="innov__result">${I.parts[2]}</span>
    </h2>
    <div class="innov__grid">
      <p class="innov__lead">${I.lead}</p>
      <dl class="innov__pillars">
        ${I.pillars.map((p) => `<div><dt>${p.t}</dt><dd>${p.d}</dd></div>`).join('')}
      </dl>
    </div>
    <a class="btn btn--mint" href="${x.L}services/ai-solutions.html">${I.cta}</a>
  </div>
</section>`;
};

const workCard = (x, w) => {
  const svc = x.C.services.find((v) => v.slug === w.svc);
  const isVideo = w.type === 'video';
  const media = isVideo
    ? `<video data-src="${w.src}" poster="${x.R}assets/img/work/posters/${w.src.split('/').at(-2)}.jpg" muted playsinline loop preload="none" aria-hidden="true" data-card-video></video>`
    : img(w.img, '', 1000);
  const full = isVideo ? w.src : px(w.img, 1920);
  return `<li class="work-card" data-cat="${w.cat}">
    <button type="button" class="work-card__open" data-open="${w.type}" data-src="${full}" data-title="${w.title.replace(/"/g, '&quot;')}">
      <span class="work-card__media">${media}${isVideo ? `<span class="work-card__play" aria-hidden="true">${icon.playRound}</span>` : ''}</span>
      <span class="work-card__meta">
        <span class="work-card__cat">${svc.name}${isVideo ? ` · ${x.T.work.video}` : ''}</span>
        <span class="work-card__title">${w.title}</span>
      </span>
      <span class="work-card__go" aria-hidden="true">${icon.arrow}</span>
    </button>
  </li>`;
};

const workBlock = (x, { limit = 6, heading = true } = {}) => {
  const W = x.T.work;
  return `
<section class="work section" id="work">
  <div class="container">
    ${heading ? `<div class="section-head">
      <h2 class="h2">${W.h2}</h2>
      <p>${W.p}</p>
    </div>` : ''}
    <div class="filters" role="group" aria-label="${W.filtersAria}" data-filters>
      <button type="button" class="chip is-active" data-filter="all" aria-pressed="true">${W.all}</button>
      ${x.C.cats.filter((c) => x.C.work.some((w) => w.cat === c.key)).map((c) => `<button type="button" class="chip" data-filter="${c.key}" aria-pressed="false">${c.label}</button>`).join('')}
    </div>
    <ul class="work-grid" data-work-grid>
      ${x.C.work.slice(0, limit).map((w) => workCard(x, w)).join('')}
    </ul>
    <p class="work-empty" hidden data-work-empty>${W.empty}</p>
    ${heading ? `<div class="section-foot"><a class="btn btn--navy" href="${x.L}work.html">${W.cta}</a></div>` : ''}
  </div>
</section>`;
};

const clientsBlock = (x) => `
<section class="clients section" aria-labelledby="clients-title">
  <div class="container">
    <div class="section-head section-head--row">
      <h2 class="h2" id="clients-title">${x.T.clients.h2}</h2>
      <p>${x.T.clients.p}</p>
    </div>
    <ul class="logo-wall">
      ${partners.map((p) => {
        const logo = `<img src="${x.R}assets/img/partners/${p.file}" alt="${p.name}" loading="lazy" decoding="async">`;
        return `<li class="logo-wall__item${p.color ? ' logo-wall__item--color' : ''}">${p.href ? `<a href="${p.href}" target="_blank" rel="noopener">${logo}</a>` : logo}</li>`;
      }).join('')}
    </ul>
  </div>
</section>`;

const methodBlock = (x) => `
<section class="method section" aria-labelledby="method-title">
  <div class="container">
    <div class="section-head">
      <h2 class="h2" id="method-title">${x.T.method.h2}</h2>
      <p>${x.T.method.p}</p>
    </div>
    <ol class="steps">
      ${x.C.method.map((m, i) => `<li class="step"><span class="step__num">${pad(i + 1)}</span><h3>${m.t}</h3><p>${m.d}</p></li>`).join('')}
    </ol>
  </div>
</section>`;

const whyBlock = (x) => `
<section class="why section" aria-labelledby="why-title">
  <div class="container why__grid">
    <div class="why__aside">
      <h2 class="h2" id="why-title">${x.T.why.h2}</h2>
      <p class="why__lead">${x.T.why.lead}</p>
      <figure class="why__media">${img(8938280, x.T.why.imgAlt, 1000)}</figure>
    </div>
    <ul class="why__list">
      ${x.C.why.map((w) => `<li><h3>${w.t}</h3><p>${w.d}</p></li>`).join('')}
    </ul>
  </div>
</section>`;

const testimonialsBlock = (x) => {
  const S = x.T.testi;
  const list = x.C.testimonials;
  const rtl = x.T.dir === 'rtl';
  return `
<section class="testi" aria-labelledby="testi-title">
  <div class="container">
    <div class="testi__head">
      <h2 class="h2" id="testi-title">${S.h2}</h2>
      <p>${S.p}</p>
    </div>
    <div class="slider" data-slider aria-roledescription="carousel" aria-label="${S.aria}">
      <div class="slider__track" data-track>
        ${list.map((t, i) => `<figure class="slide${i === 0 ? ' is-active' : ''}" role="group" aria-roledescription="slide" aria-label="${S.of(i + 1, list.length)}"${i === 0 ? '' : ' hidden'}>
          <div class="slide__body">
            <span class="slide__mark">${icon.quote}</span>
            <blockquote><p${t.quote ? '' : ' class="is-pending"'}>${t.quote || S.pending(t.name)}</p></blockquote>
            <figcaption>
              <strong>${t.name}</strong>
              <span class="slide__work"><span>${S.delivered}</span> ${t.work}</span>
            </figcaption>
          </div>
        </figure>`).join('')}
      </div>
      <div class="slider__controls">
        <button type="button" class="round-btn" data-prev aria-label="${S.prev}">${rtl ? icon.chevR : icon.chevL}</button>
        <div class="slider__dots" data-dots>
          ${list.map((_, i) => `<button type="button" class="dot${i === 0 ? ' is-active' : ''}" aria-label="${S.show(i + 1)}"${i === 0 ? ' aria-current="true"' : ''}></button>`).join('')}
        </div>
        <button type="button" class="round-btn" data-next aria-label="${S.next}">${rtl ? icon.chevL : icon.chevR}</button>
      </div>
    </div>
  </div>
</section>`;
};

const serviceOptions = (x) =>
  x.C.services.map((s) => `<option value="${s.slug}">${s.name}</option>`).join('') + `<option value="other">${x.T.form.other}</option>`;

const contactForm = (x, id = 'contact-form') => {
  const F = x.T.form;
  return `
<form class="form" id="${id}" novalidate data-form>
  <div class="form__row">
    <div class="field"><label for="${id}-name">${F.name}</label><input id="${id}-name" name="name" autocomplete="name" required><p class="field__err" hidden>${F.nameErr}</p></div>
    <div class="field"><label for="${id}-company">${F.company}</label><input id="${id}-company" name="company" autocomplete="organization"></div>
  </div>
  <div class="form__row">
    <div class="field"><label for="${id}-email">${F.email}</label><input id="${id}-email" name="email" type="email" autocomplete="email" dir="ltr" required><p class="field__err" hidden>${F.emailErr}</p></div>
    <div class="field"><label for="${id}-phone">${F.phone}</label><input id="${id}-phone" name="phone" type="tel" autocomplete="tel" dir="ltr" required><p class="field__err" hidden>${F.phoneErr}</p></div>
  </div>
  <div class="field"><label for="${id}-service">${F.service}</label>
    <select id="${id}-service" name="service" required><option value="">${F.choose}</option>${serviceOptions(x)}</select>
    <p class="field__err" hidden>${F.serviceErr}</p></div>
  <div class="field"><label for="${id}-msg">${F.msg}</label><textarea id="${id}-msg" name="message" rows="4"></textarea></div>
  <button class="btn btn--gold btn--lg" type="submit">${F.send}</button>
  <div class="form__done" hidden tabindex="-1" data-done>
    <strong>${F.doneT}</strong>
    <p>${F.doneP}</p>
  </div>
</form>`;
};

const contactBlock = (x) => {
  const K = x.T.contact;
  return `
<section class="contact" id="contact" aria-labelledby="contact-title">
  <div class="contact__bg">${img(39470846, '', 1920)}</div>
  <div class="container contact__grid">
    <div class="contact__text">
      <h2 class="h2" id="contact-title">${K.h2}</h2>
      <p>${K.p}</p>
      <div class="branches">
        ${site.branches.map((b) => `<div class="branch">
          <h3 class="branch__name">${b.name[x.T.lang]}</h3>
          <p class="branch__addr">${b.address[x.T.lang]}</p>
          <ul class="contact__info">
            <li><span>${K.phone}</span><span class="branch__phones">${b.phones.map((p) => `<a href="${p.href}" dir="ltr">${p.label}</a>`).join('')}</span></li>
            <li><span>${K.email}</span><a href="mailto:${b.email}">${b.email}</a></li>
            <li><span>${K.wa}</span><a href="${b.whatsapp}" target="_blank" rel="noopener">${K.waText}</a></li>
          </ul>
        </div>`).join('')}
      </div>
      ${socialList(x.T, 'social--light')}
    </div>
    <div class="contact__card">
      <h3>${K.card}</h3>
      ${contactForm(x)}
    </div>
  </div>
</section>`;
};

/* ---------- pages ---------- */
const routes = [];
const add = (file, render) => routes.push({ file, render });

add('index.html', (x) => {
  const H = x.T.hero;
  return page(x, {
    ...x.T.pages.home, active: 'home', bodyClass: 'is-home',
    body: `
<section class="hero" aria-labelledby="hero-title">
  <div class="hero__media">
    <video class="hero__video" muted loop playsinline preload="none" poster="${heroMedia.poster}" data-hero-video data-src-desktop="${heroMedia.desktop}" data-src-mobile="${heroMedia.mobile}"></video>
  </div>
  <div class="hero__shade" aria-hidden="true"></div>
  <div class="container hero__inner">
    <h1 class="hero__title" id="hero-title">
      <span class="hero__line"><span>${H.l1}</span></span>
      <span class="hero__line"><span>${H.l2}</span></span>
    </h1>
    <div class="hero__copy">
      <p class="hero__sub">${H.sub}</p>
      <p class="hero__body">${H.body}</p>
      <div class="hero__ctas">
        <a class="btn btn--mint btn--lg" href="#services">${H.cta1}</a>
        <a class="btn btn--ghost btn--lg" href="${x.L}start-project.html">${H.cta2}</a>
      </div>
    </div>
  </div>
  <div class="arc arc--gold arc--hero" aria-hidden="true"></div>
  <div class="arc arc--mint arc--hero-sm" aria-hidden="true"></div>
</section>
${aboutBlock(x)}
${numbersBlock(x)}
${servicesBlock(x)}
${innovationBlock(x)}
${workBlock(x)}
${clientsBlock(x)}
${methodBlock(x)}
${whyBlock(x)}
${testimonialsBlock(x)}
${contactBlock(x)}`,
  });
});

add('about.html', (x) => {
  const P = x.T.pages.about;
  return page(x, {
    title: P.title, desc: P.desc, active: 'about',
    body: `
${pageHero(x, { title: P.h1, lead: P.lead, crumbs: [{ label: P.h1 }], imgId: pageImages.about })}
${aboutBlock(x, false)}
${numbersBlock(x)}
${methodBlock(x)}
${whyBlock(x)}
${contactBlock(x)}`,
  });
});

add('services.html', (x) => {
  const P = x.T.pages.services;
  return page(x, {
    title: P.title, desc: P.desc, active: 'services',
    body: `
${pageHero(x, { title: P.h1, lead: x.T.svc.p, crumbs: [{ label: P.h1 }], imgId: pageImages.services })}
<section class="section svc-index">
  <div class="container">
    <ul class="svc-cards">
      ${x.C.services.map((s, i) => `<li class="svc-card">
        <a href="${x.L}services/${s.slug}.html">
          <div class="svc-card__media">${img(s.img, s.name, 900)}</div>
          <div class="svc-card__body">
            <span class="svc-card__num">${pad(i + 1)}</span>
            <h2>${s.name}</h2>
            ${s.alt ? `<span class="svc-card__en" lang="${s.altLang}" dir="${s.altDir}">${s.alt}</span>` : ''}
            <p>${s.short}</p>
            <span class="link-cta">${x.T.svc.details}</span>
          </div>
        </a>
      </li>`).join('')}
    </ul>
  </div>
</section>
${innovationBlock(x)}
${contactBlock(x)}`,
  });
});

AR.services.forEach((_, i) => {
  add(`services/${AR.services[i].slug}.html`, (x) => {
    const list = x.C.services;
    const s = list[i];
    const prev = list[(i - 1 + list.length) % list.length];
    const next = list[(i + 1) % list.length];
    return page(x, {
      title: `${s.name}${x.T.pages.suffix}`, desc: s.intro, active: 'services',
      body: `
<section class="svc-hero">
  <div class="container svc-hero__grid">
    <div class="svc-hero__text">
      <nav class="crumbs" aria-label="${x.T.crumbsAria}">
        <ol>
          <li><a href="${x.L}index.html">${x.T.home}</a></li>
          <li><a href="${x.L}services.html">${x.T.servicesH}</a></li>
          <li aria-current="page">${s.name}</li>
        </ol>
      </nav>
      <span class="svc-hero__num">${pad(i + 1)} / ${pad(list.length)}</span>
      <h1 class="svc-hero__title">${s.name}</h1>
      ${s.alt ? `<p class="svc-hero__en" lang="${s.altLang}" dir="${s.altDir}">${s.alt}</p>` : ''}
      <p class="svc-hero__intro">${s.intro}</p>
      <a class="btn btn--gold btn--lg" href="${x.L}start-project.html?service=${s.slug}">${s.cta}</a>
    </div>
    <figure class="svc-hero__media">
      ${img(s.img, s.name, 1400, '', true)}
      <span class="arc arc--mint arc--svc" aria-hidden="true"></span>
    </figure>
  </div>
</section>
<section class="section svc-detail">
  <div class="container svc-detail__grid">
    <h2 class="h2">${x.T.svc.included(s.name)}</h2>
    <ul class="ticks">
      ${s.items.map((it) => `<li>${icon.check}<span>${it}</span></li>`).join('')}
    </ul>
  </div>
</section>
${methodBlock(x)}
<nav class="svc-pager" aria-label="${x.T.svc.otherAria}">
  <div class="container svc-pager__grid">
    <a class="svc-pager__link" href="${x.L}services/${prev.slug}.html"><span>${x.T.svc.prev}</span><strong>${prev.name}</strong></a>
    <a class="svc-pager__link svc-pager__link--next" href="${x.L}services/${next.slug}.html"><span>${x.T.svc.next}</span><strong>${next.name}</strong></a>
  </div>
</nav>
${contactBlock(x)}`,
    });
  });
});

add('work.html', (x) => {
  const P = x.T.pages.work;
  return page(x, {
    title: P.title, desc: P.desc, active: 'work',
    body: `
${pageHero(x, { title: P.h1, lead: P.lead, crumbs: [{ label: P.h1 }], imgId: pageImages.work })}
${workBlock(x, { limit: x.C.work.length, heading: false })}
${clientsBlock(x)}
${contactBlock(x)}`,
  });
});

add('case-study.html', (x) => {
  const K = x.T.caseStudy;
  return page(x, {
    ...x.T.pages.case, active: 'work',
    body: `
${pageHero(x, { title: K.title, lead: K.lead, crumbs: [{ label: x.T.pages.work.h1, href: 'work.html' }, { label: K.crumb }], imgId: pageImages.case })}
<section class="section case">
  <div class="container">
    <dl class="case__facts">
      ${K.facts.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}
    </dl>
    <div class="case__body">
      <section><h2 class="h3">${K.challengeH}</h2><p>${K.challenge}</p></section>
      <section><h2 class="h3">${K.solutionH}</h2><p>${K.solution}</p></section>
      <section><h2 class="h3">${K.resultsH}</h2>
        <p>${K.results}</p>
        <ul class="case__results">${K.metrics.map((m) => `<li><strong>—</strong><span>${m}</span></li>`).join('')}</ul>
      </section>
    </div>
    <div class="case__gallery">
      ${img(7598021, K.imgAlt, 1200)}
      ${img(7661590, K.imgAlt, 1200)}
    </div>
  </div>
</section>
${contactBlock(x)}`,
  });
});

add('contact.html', (x) => {
  const P = x.T.pages.contact;
  return page(x, {
    title: P.title, desc: P.desc, active: 'contact', bodyClass: 'is-contact',
    body: `
${pageHero(x, { title: P.h1, lead: P.lead, crumbs: [{ label: P.h1 }], imgId: pageImages.contact })}
${contactBlock(x)}`,
  });
});

add('start-project.html', (x) => {
  const S = x.T.start;
  const F = x.T.form;
  return page(x, {
    ...x.T.pages.start, active: '',
    body: `
${pageHero(x, { title: S.title, lead: S.lead, crumbs: [{ label: S.title }], imgId: pageImages.start })}
<section class="section start">
  <div class="container start__wrap">
    <ol class="stepper" data-stepper-nav>
      ${S.steps.map((t, i) => `<li${i === 0 ? ' class="is-current" aria-current="step"' : ''}><span>${i + 1}</span>${t}</li>`).join('')}
    </ol>
    <form class="form start__form" novalidate data-stepper>
      <fieldset class="start__step is-current" data-step="0">
        <legend class="h3">${S.steps[0]}</legend>
        <div class="form__row">
          <div class="field"><label for="sp-company">${S.company}</label><input id="sp-company" name="company" autocomplete="organization" required><p class="field__err" hidden>${S.companyErr}</p></div>
          <div class="field"><label for="sp-sector">${S.sector}</label><input id="sp-sector" name="sector" placeholder="${S.sectorPh}" required><p class="field__err" hidden>${S.sectorErr}</p></div>
        </div>
        <div class="form__row">
          <div class="field"><label for="sp-name">${S.name}</label><input id="sp-name" name="name" autocomplete="name" required><p class="field__err" hidden>${S.nameErr}</p></div>
          <div class="field"><label for="sp-email">${F.email}</label><input id="sp-email" name="email" type="email" dir="ltr" autocomplete="email" required><p class="field__err" hidden>${F.emailErr}</p></div>
        </div>
        <div class="field"><label for="sp-phone">${F.phone}</label><input id="sp-phone" name="phone" type="tel" dir="ltr" autocomplete="tel" required><p class="field__err" hidden>${F.phoneErr}</p></div>
        <div class="start__nav"><button type="button" class="btn btn--navy btn--lg" data-next-step>${S.next1}</button></div>
      </fieldset>
      <fieldset class="start__step" data-step="1" hidden>
        <legend class="h3">${S.steps[1]}</legend>
        <p class="start__hint">${S.hint}</p>
        <div class="choice-grid">
          ${x.C.services.map((s) => `<label class="choice"><input type="checkbox" name="services" value="${s.slug}"><span>${s.name}</span></label>`).join('')}
        </div>
        <p class="field__err" hidden data-services-err>${S.servicesErr}</p>
        <div class="start__nav">
          <button type="button" class="btn btn--line btn--lg" data-prev-step>${S.back}</button>
          <button type="button" class="btn btn--navy btn--lg" data-next-step>${S.next2}</button>
        </div>
      </fieldset>
      <fieldset class="start__step" data-step="2" hidden>
        <legend class="h3">${S.steps[2]}</legend>
        <div class="field"><label for="sp-details">${S.details}</label><textarea id="sp-details" name="details" rows="6" required></textarea><p class="field__err" hidden>${S.detailsErr}</p></div>
        <div class="start__nav">
          <button type="button" class="btn btn--line btn--lg" data-prev-step>${S.back}</button>
          <button type="submit" class="btn btn--gold btn--lg">${S.send}</button>
        </div>
      </fieldset>
      <div class="form__done" hidden tabindex="-1" data-done>
        <strong>${F.doneT}</strong>
        <p>${S.doneP}</p>
      </div>
    </form>
  </div>
</section>`,
  });
});

const legal = (key) => (x) => {
  const title = x.T[key];
  return page(x, {
    title: `${title}${x.T.pages.suffix}`, desc: title, active: '',
    body: `
${pageHero(x, { title, crumbs: [{ label: title }], imgId: pageImages.legal })}
<section class="section legal"><div class="container legal__body"><p>${x.T.legalText(title)}</p></div></section>`,
  });
};
add('privacy.html', legal('privacy'));
add('terms.html', legal('terms'));

/* ---------- write ---------- */
let count = 0;
for (const lang of ['ar', 'en']) {
  const dir = lang === 'ar' ? '' : 'en/';
  for (const { file, render } of routes) {
    const full = dir + file;
    const R = '../'.repeat(full.split('/').length - 1);
    const x = {
      C: content[lang], T: content[lang].T, file, R, L: R + dir,
      other: R + (lang === 'ar' ? 'en/' : '') + file,
    };
    const out = join(root, full);
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, render(x), 'utf8');
    count += 1;
  }
}
console.log(`Built ${count} pages (ar + en).`);
