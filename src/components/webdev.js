import { L, get } from '../i18n/i18n.js';
import { BOOKING_URL } from '../routes.js';
import { icons } from './icons.js';

// Icon sets per section (icons.js SVGs carry no intrinsic size — CSS sizes them).
const buildIcons = [icons.web, icons.layers, icons.film];
const whyIcons = [icons.sparkle, icons.gauge, icons.target];

/** Reuse the verified homepage web-dev benefits as hero feature chips. */
function heroChips() {
  return get('services.items.2.benefits')
    .map(
      (b, i) => `
      <span class="chip">
        <span class="tick">${icons.check}</span>
        <span data-i18n="services.items.2.benefits.${i}">${b}</span>
      </span>`,
    )
    .join('');
}

function sectionHead(ebKey, hdKey, center = false) {
  return `
    <div class="wb-head ${center ? 'center' : ''} reveal">
      <span class="eyebrow" data-i18n="${ebKey}">${get(ebKey)}</span>
      <h2 class="display-lg" data-i18n="${hdKey}">${get(hdKey)}</h2>
    </div>`;
}

function buildCards() {
  return get('webDev.build.cards')
    .map(
      (c, i) => `
      <article class="card wb-card reveal d${(i % 3) + 1}">
        <div class="card-inner wb-card-inner">
          <div class="wb-top">
            <span class="wb-ic">${buildIcons[i]}</span>
            <span class="wb-num">0${i + 1}</span>
          </div>
          <h3 class="wb-title" data-i18n="webDev.build.cards.${i}.title">${c.title}</h3>
          <p class="wb-desc" data-i18n="webDev.build.cards.${i}.desc">${c.desc}</p>
        </div>
      </article>`,
    )
    .join('');
}

function whyItems() {
  return get('webDev.why.items')
    .map(
      (it, i) => `
      <div class="why-item reveal d${(i % 3) + 1}">
        <span class="why-ic">${whyIcons[i]}</span>
        <h3 class="why-title" data-i18n="webDev.why.items.${i}.title">${it.title}</h3>
        <p class="why-desc" data-i18n="webDev.why.items.${i}.desc">${it.desc}</p>
      </div>`,
    )
    .join('');
}

function processSteps() {
  return get('webDev.process.steps')
    .map(
      (s, i) => `
      <div class="wp-step reveal d${(i % 4) + 1}">
        <div class="wp-node">${s.num}</div>
        <h3 class="wp-title" data-i18n="webDev.process.steps.${i}.title">${s.title}</h3>
        <p class="wp-desc" data-i18n="webDev.process.steps.${i}.desc">${s.desc}</p>
      </div>`,
    )
    .join('');
}

function tierCards() {
  return get('webDev.tiers.items')
    .map((t, i) => {
      const features = t.features
        .map(
          (f, fi) => `
          <li>
            <span class="tick">${icons.check}</span>
            <span data-i18n="webDev.tiers.items.${i}.features.${fi}">${f}</span>
          </li>`,
        )
        .join('');
      const badge = t.badge
        ? `<span class="tier-badge" data-i18n="webDev.tiers.items.${i}.badge">${t.badge}</span>`
        : '';
      const cta = t.featured
        ? `<a class="btn btn-accent tier-cta" href="${BOOKING_URL}" target="_blank" rel="noopener">
             ${L('webDev.tiers.cta')}<span class="nest">${icons.arrowUR}</span>
           </a>`
        : `<a class="btn btn-ghost tier-cta" href="${BOOKING_URL}" target="_blank" rel="noopener">
             ${L('webDev.tiers.cta')}<span style="display:grid;place-items:center;width:18px;height:18px;color:var(--accent-deep)">${icons.arrowR}</span>
           </a>`;
      return `
        <article class="tier-card ${t.featured ? 'featured' : ''} reveal d${(i % 3) + 1}">
          ${badge}
          <h3 class="tier-name" data-i18n="webDev.tiers.items.${i}.name">${t.name}</h3>
          <p class="tier-desc" data-i18n="webDev.tiers.items.${i}.desc">${t.desc}</p>
          <ul class="tier-features">${features}</ul>
          ${cta}
        </article>`;
    })
    .join('');
}

export function renderWebDev() {
  return `
  <header class="svc-hero" id="svc-top">
    <div class="svc-hero-glow" aria-hidden="true"></div>
    <div class="container svc-hero-inner">
      <div class="svc-hero-copy reveal">
        <span class="eyebrow" data-i18n="webDev.hero.eyebrow">${get('webDev.hero.eyebrow')}</span>
        <h1 class="display-xl" data-i18n-html="webDev.hero.heading">${get('webDev.hero.heading')}</h1>
        <p class="lede svc-hero-sub" data-i18n="webDev.hero.body">${get('webDev.hero.body')}</p>
        <div class="svc-hero-ctas">
          <a class="btn btn-primary" href="${BOOKING_URL}" target="_blank" rel="noopener">
            ${L('webDev.hero.cta1')}<span class="nest">${icons.arrowUR}</span>
          </a>
          <a class="btn btn-ghost" href="/cenik">
            ${L('webDev.hero.cta2')}<span style="display:grid;place-items:center;width:18px;height:18px;color:var(--accent-deep)">${icons.arrowR}</span>
          </a>
        </div>
        <div class="svc-hero-chips">${heroChips()}</div>
      </div>

      <div class="svc-hero-visual reveal d2" aria-hidden="true">
        <div class="browser">
          <div class="browser-bar">
            <span class="bw-dot"></span><span class="bw-dot"></span><span class="bw-dot"></span>
            <span class="bw-url">revai.cz</span>
          </div>
          <div class="browser-screen">
            <div class="bw-nav">
              <span class="bw-logo"></span>
              <span class="bw-navlinks"><i></i><i></i><i></i></span>
              <span class="bw-cta"></span>
            </div>
            <div class="bw-hero">
              <span class="bw-tag"></span>
              <span class="bw-h h1"></span>
              <span class="bw-h h2"></span>
              <span class="bw-line"></span>
              <span class="bw-line short"></span>
              <span class="bw-btn"></span>
            </div>
            <div class="bw-cards">
              <span class="bw-mini"></span><span class="bw-mini"></span><span class="bw-mini"></span>
            </div>
          </div>
        </div>
        <span class="bw-float bw-float-1">${icons.sparkle}</span>
        <span class="bw-float bw-float-2">${icons.web}</span>
      </div>
    </div>
  </header>

  <section class="section" id="web-build">
    <div class="container-wide">
      ${sectionHead('webDev.build.eyebrow', 'webDev.build.heading')}
      <div class="wb-grid">${buildCards()}</div>
    </div>
  </section>

  <section class="section why-section" id="web-why">
    <div class="container-wide">
      ${sectionHead('webDev.why.eyebrow', 'webDev.why.heading')}
      <div class="why-grid">${whyItems()}</div>
    </div>
  </section>

  <section class="section" id="web-process">
    <div class="container-wide">
      ${sectionHead('webDev.process.eyebrow', 'webDev.process.heading', true)}
      <div class="wp-grid">${processSteps()}</div>
    </div>
  </section>

  <section class="section" id="web-tiers">
    <div class="container-wide">
      ${sectionHead('webDev.tiers.eyebrow', 'webDev.tiers.heading', true)}
      <div class="tier-grid">${tierCards()}</div>
      <p class="tier-note" data-i18n="webDev.tiers.note">${get('webDev.tiers.note')}</p>
    </div>
  </section>`;
}
