// Shared render helpers for the service detail pages (voice / automation / aiapp).
// They reuse the homepage + webdev design system (.svc-hero, .wb-*, .why-*, .wp-*,
// .card, .btn, .chip, .reveal). Page components compose these with their own copy.

import { L, get } from '../i18n/i18n.js';
import { BOOKING_URL } from '../routes.js';
import { icons } from './icons.js';

export function sectionHead(ebKey, hdKey, center = false) {
  return `
    <div class="wb-head ${center ? 'center' : ''} reveal">
      <span class="eyebrow" data-i18n="${ebKey}">${get(ebKey)}</span>
      <h2 class="display-lg" data-i18n="${hdKey}">${get(hdKey)}</h2>
    </div>`;
}

/** Service hero: copy column + decorative visual column. */
export function svcHero(ns, { visual = '', cta1Href = BOOKING_URL, cta2Href = '/cenik', chipsKey } = {}) {
  const h = `${ns}.hero`;
  const chips = chipsKey
    ? `<div class="svc-hero-chips">${get(chipsKey)
        .map(
          (b, i) =>
            `<span class="chip"><span class="tick">${icons.check}</span><span data-i18n="${chipsKey}.${i}">${b}</span></span>`,
        )
        .join('')}</div>`
    : '';
  return `
  <header class="svc-hero" id="svc-top">
    <div class="svc-hero-glow" aria-hidden="true"></div>
    <div class="container svc-hero-inner">
      <div class="svc-hero-copy reveal">
        <span class="eyebrow" data-i18n="${h}.eyebrow">${get(`${h}.eyebrow`)}</span>
        <h1 class="display-xl" data-i18n-html="${h}.heading">${get(`${h}.heading`)}</h1>
        <p class="lede svc-hero-sub" data-i18n="${h}.body">${get(`${h}.body`)}</p>
        <div class="svc-hero-ctas">
          <a class="btn btn-primary" href="${cta1Href}" target="_blank" rel="noopener">
            ${L(`${h}.cta1`)}<span class="nest">${icons.arrowUR}</span>
          </a>
          <a class="btn btn-ghost" href="${cta2Href}">
            ${L(`${h}.cta2`)}<span style="display:grid;place-items:center;width:18px;height:18px;color:var(--accent-deep)">${icons.arrowR}</span>
          </a>
        </div>
        ${chips}
      </div>
      <div class="svc-hero-visual reveal d2" aria-hidden="true">${visual}</div>
    </div>
  </header>`;
}

/** Icon card grid for "what we build / automate / handle". cols ∈ {2,3}. */
export function cardGrid(ns, iconsArr, { cols = 3 } = {}) {
  return `<div class="wb-grid cols-${cols}">${get(ns)
    .map(
      (c, i) => `
      <article class="card wb-card reveal d${(i % 3) + 1}">
        <div class="card-inner wb-card-inner">
          <div class="wb-top">
            <span class="wb-ic">${iconsArr[i % iconsArr.length]}</span>
            <span class="wb-num">0${i + 1}</span>
          </div>
          <h3 class="wb-title" data-i18n="${ns}.${i}.title">${c.title}</h3>
          <p class="wb-desc" data-i18n="${ns}.${i}.desc">${c.desc}</p>
        </div>
      </article>`,
    )
    .join('')}</div>`;
}

/** Numbered "use cases / workflows" grid. cols ∈ {2,3}. */
export function useCaseGrid(ns, { cols = 3 } = {}) {
  return `<div class="uc-grid cols-${cols}">${get(ns)
    .map(
      (c, i) => `
      <article class="uc-card reveal d${(i % 3) + 1}">
        <span class="uc-num">0${i + 1}</span>
        <div class="uc-body">
          <h3 class="uc-title" data-i18n="${ns}.${i}.title">${c.title}</h3>
          <p class="uc-desc" data-i18n="${ns}.${i}.desc">${c.desc}</p>
        </div>
      </article>`,
    )
    .join('')}</div>`;
}

/** Icon-tile feature items for "why it matters / how systems connect". */
export function featureItems(ns, iconsArr) {
  return `<div class="why-grid">${get(ns)
    .map(
      (it, i) => `
      <div class="why-item reveal d${(i % 3) + 1}">
        <span class="why-ic">${iconsArr[i % iconsArr.length]}</span>
        <h3 class="why-title" data-i18n="${ns}.${i}.title">${it.title}</h3>
        <p class="why-desc" data-i18n="${ns}.${i}.desc">${it.desc}</p>
      </div>`,
    )
    .join('')}</div>`;
}

/** Numbered process steps (violet node badges). */
export function processSteps(ns) {
  return `<div class="wp-grid">${get(ns)
    .map(
      (s, i) => `
      <div class="wp-step reveal d${(i % 4) + 1}">
        <div class="wp-node">${s.num}</div>
        <h3 class="wp-title" data-i18n="${ns}.${i}.title">${s.title}</h3>
        <p class="wp-desc" data-i18n="${ns}.${i}.desc">${s.desc}</p>
      </div>`,
    )
    .join('')}</div>`;
}

/** Centered stat row (reuses .stat / .stat-value / .stat-label). */
export function statsRow(ns) {
  return `<div class="svc-stats reveal">${get(ns)
    .map(
      (s, i) => `
      <div class="stat">
        <div class="stat-value" data-i18n="${ns}.${i}.value">${s.value}</div>
        <div class="stat-label" data-i18n="${ns}.${i}.label">${s.label}</div>
      </div>`,
    )
    .join('')}</div>`;
}

/** Check-marked list (e.g. prototype guarantees). */
export function checklist(ns) {
  return `<div class="svc-checklist">${get(ns)
    .map(
      (c, i) => `
      <div class="svc-check"><span class="tick">${icons.check}</span><span data-i18n="${ns}.${i}">${c}</span></div>`,
    )
    .join('')}</div>`;
}

/** Outcome cards from an array of plain sentences. */
export function outcomeList(ns) {
  return `<div class="outcome-grid">${get(ns)
    .map(
      (o, i) => `
      <div class="outcome-item reveal d${(i % 2) + 1}"><span class="tick">${icons.check}</span><span data-i18n="${ns}.${i}">${o}</span></div>`,
    )
    .join('')}</div>`;
}

/** Highlighted CTA banner (heading + body + accent button). */
export function ctaBox(headingKey, bodyKey, ctaKey, href = BOOKING_URL) {
  return `
  <div class="cta-box reveal">
    <div class="cta-box-text">
      <h3 class="cta-box-heading" data-i18n="${headingKey}">${get(headingKey)}</h3>
      <p class="cta-box-body" data-i18n="${bodyKey}">${get(bodyKey)}</p>
    </div>
    <a class="btn btn-accent cta-box-btn" href="${href}" target="_blank" rel="noopener">
      ${L(ctaKey)}<span class="nest">${icons.arrowUR}</span>
    </a>
  </div>`;
}

/* ---- Hero visuals (pure decoration) ---- */

export function voiceVisual() {
  const bars = Array.from({ length: 11 }, (_, i) => `<span style="--i:${i}"></span>`).join('');
  return `
  <div class="viz viz-call">
    <div class="vc-top">
      <span class="vc-avatar">${icons.headset}</span>
      <div class="vc-meta">
        <span class="vc-name">AI Voice Agent</span>
        <span class="vc-status"><i></i>Online · 24/7</span>
      </div>
      <span class="vc-timer">00:42</span>
    </div>
    <div class="vc-wave">${bars}</div>
    <div class="vc-actions"><span class="vc-call">${icons.phone}</span></div>
  </div>
  <span class="bw-float bw-float-1">${icons.chat}</span>
  <span class="bw-float bw-float-2">${icons.voice}</span>`;
}

export function automationVisual() {
  return `
  <div class="viz viz-flow">
    <div class="vf-inputs">
      <span class="vf-chip">${icons.mail}<i>Email</i></span>
      <span class="vf-chip">${icons.doc}<i>Dokumenty</i></span>
      <span class="vf-chip">${icons.users}<i>Procesy</i></span>
    </div>
    <div class="vf-core"><span class="vf-node">${icons.automation}</span><span class="vf-node-label">AI</span></div>
    <div class="vf-output"><span class="vf-chip vf-done">${icons.check}<i>Hotovo</i></span></div>
    <svg class="vf-lines" viewBox="0 0 320 220" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id="vfG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#A78BFA"/><stop offset="1" stop-color="#7C3AED"/></linearGradient></defs>
      <path d="M96 46 C150 46 150 110 168 110" fill="none" stroke="url(#vfG)" stroke-width="1.6" opacity=".5"/>
      <path d="M96 110 L168 110" fill="none" stroke="url(#vfG)" stroke-width="1.6" opacity=".5"/>
      <path d="M96 174 C150 174 150 110 168 110" fill="none" stroke="url(#vfG)" stroke-width="1.6" opacity=".5"/>
      <path d="M224 110 L268 110" fill="none" stroke="url(#vfG)" stroke-width="2" opacity=".65"/>
    </svg>
  </div>
  <span class="bw-float bw-float-1">${icons.plug}</span>
  <span class="bw-float bw-float-2">${icons.gauge}</span>`;
}

export function aiappVisual() {
  const bars = [42, 70, 54, 90, 64, 78].map((h) => `<i style="height:${h}%"></i>`).join('');
  return `
  <div class="viz viz-app">
    <aside class="va-side"><span class="va-logo"></span><span></span><span class="va-on"></span><span></span><span></span></aside>
    <div class="va-main">
      <div class="va-head"><span class="va-h"></span><span class="va-dot"></span></div>
      <div class="va-row"><span class="va-bubble"></span></div>
      <div class="va-row va-right"><span class="va-bubble va-accent"></span></div>
      <div class="va-chart">${bars}</div>
    </div>
  </div>
  <span class="bw-float bw-float-1">${icons.sparkle}</span>
  <span class="bw-float bw-float-2">${icons.app}</span>`;
}
