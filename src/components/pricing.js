import { L, get } from '../i18n/i18n.js';
import { BOOKING_URL } from '../routes.js';
import { icons } from './icons.js';

const accentCta = (key = 'pricing.ctaLabel') =>
  `<a class="btn btn-accent tier-cta" href="${BOOKING_URL}" target="_blank" rel="noopener">${L(key)}<span class="nest">${icons.arrowUR}</span></a>`;
const ghostCta = (key = 'pricing.ctaLabel') =>
  `<a class="btn btn-ghost tier-cta" href="${BOOKING_URL}" target="_blank" rel="noopener">${L(key)}<span style="display:grid;place-items:center;width:18px;height:18px;color:var(--accent-deep)">${icons.arrowR}</span></a>`;

function featureList(ns, arr) {
  return `<ul class="tier-features">${arr
    .map((f, fi) => `<li><span class="tick">${icons.check}</span><span data-i18n="${ns}.${fi}">${f}</span></li>`)
    .join('')}</ul>`;
}

function sectionHead(headingKey, introKey) {
  return `
    <div class="price-head reveal">
      <h2 class="display-md" data-i18n="${headingKey}">${get(headingKey)}</h2>
      <p class="price-intro" data-i18n="${introKey}">${get(introKey)}</p>
    </div>`;
}

function note(cls, key) {
  return `<p class="${cls}" data-i18n="${key}">${get(key)}</p>`;
}

function voiceSection() {
  const cards = get('pricing.voice.packages')
    .map((p, i) => {
      const ns = `pricing.voice.packages.${i}`;
      const badge = p.badge ? `<span class="tier-badge" data-i18n="${ns}.badge">${p.badge}</span>` : '';
      return `
      <article class="price-card tier-card ${p.featured ? 'featured' : ''} reveal d${(i % 3) + 1}">
        ${badge}
        <span class="price-name" data-i18n="${ns}.name">${p.name}</span>
        <div class="price-amount" data-i18n="${ns}.price">${p.price}</div>
        <p class="price-desc" data-i18n="${ns}.desc">${p.desc}</p>
        ${featureList(`${ns}.features`, p.features)}
        ${p.featured ? accentCta() : ghostCta()}
      </article>`;
    })
    .join('');
  return `
  <section class="section price-section" id="price-voice">
    <div class="container-wide">
      <span class="price-eyebrow eyebrow" data-i18n="pricing.nav.0">${get('pricing.nav.0')}</span>
      ${sectionHead('pricing.voice.heading', 'pricing.voice.intro')}
      <div class="price-grid cols-3">${cards}</div>
      ${note('price-usage', 'pricing.voice.usageNote')}
      ${note('price-disclaimer', 'pricing.voice.disclaimer')}
    </div>
  </section>`;
}

function automationSection() {
  const benefits = get('pricing.automation.benefits')
    .map((b, i) => `<span class="chip"><span class="tick">${icons.check}</span><span data-i18n="pricing.automation.benefits.${i}">${b}</span></span>`)
    .join('');
  const cards = get('pricing.automation.packages')
    .map((p, i) => {
      const ns = `pricing.automation.packages.${i}`;
      const badge = p.badge ? `<span class="tier-badge" data-i18n="${ns}.badge">${p.badge}</span>` : '';
      return `
      <article class="price-card tier-card ${p.featured ? 'featured' : ''} reveal d${(i % 3) + 1}">
        ${badge}
        <span class="price-code" data-i18n="${ns}.name">${p.name}</span>
        <h3 class="price-title" data-i18n="${ns}.title">${p.title}</h3>
        ${featureList(`${ns}.features`, p.features)}
        <div class="price-amount price-amount-sm" data-i18n="${ns}.price">${p.price}</div>
        <div class="price-sub" data-i18n="${ns}.priceSub">${p.priceSub}</div>
        ${p.featured ? accentCta() : ghostCta()}
      </article>`;
    })
    .join('');
  return `
  <section class="section price-section" id="price-automation">
    <div class="container-wide">
      <span class="price-eyebrow eyebrow" data-i18n="pricing.nav.1">${get('pricing.nav.1')}</span>
      ${sectionHead('pricing.automation.heading', 'pricing.automation.intro')}
      <div class="price-benefits reveal">${benefits}</div>
      <div class="price-grid cols-3">${cards}</div>
      ${note('price-disclaimer', 'pricing.automation.disclaimer')}
    </div>
  </section>`;
}

function webSection() {
  const prices = get('pricing.web.prices');
  const cards = get('webDev.tiers.items')
    .map((t, i) => {
      const featured = i === 1;
      const badge = featured ? `<span class="tier-badge" data-i18n="pricing.web.badge">${get('pricing.web.badge')}</span>` : '';
      return `
      <article class="price-card tier-card ${featured ? 'featured' : ''} reveal d${(i % 3) + 1}">
        ${badge}
        <h3 class="price-name" data-i18n="webDev.tiers.items.${i}.name">${t.name}</h3>
        <div class="price-amount" data-i18n="pricing.web.prices.${i}">${prices[i]}</div>
        <p class="price-desc" data-i18n="webDev.tiers.items.${i}.desc">${t.desc}</p>
        ${featureList(`webDev.tiers.items.${i}.features`, t.features)}
        ${featured ? accentCta() : ghostCta()}
      </article>`;
    })
    .join('');
  return `
  <section class="section price-section" id="price-web">
    <div class="container-wide">
      <span class="price-eyebrow eyebrow" data-i18n="pricing.nav.2">${get('pricing.nav.2')}</span>
      ${sectionHead('pricing.web.heading', 'pricing.web.intro')}
      <div class="price-grid cols-3">${cards}</div>
      ${note('price-disclaimer', 'pricing.web.disclaimer')}
    </div>
  </section>`;
}

function aiappSection() {
  const cards = get('pricing.aiapp.types')
    .map((t, i) => {
      const ns = `pricing.aiapp.types.${i}`;
      const featured = i === 1;
      const badge = featured ? `<span class="tier-badge" data-i18n="pricing.aiapp.badge">${get('pricing.aiapp.badge')}</span>` : '';
      return `
      <article class="price-card price-card-soft tier-card ${featured ? 'featured' : ''} reveal d${(i % 3) + 1}">
        ${badge}
        <h3 class="price-name" data-i18n="${ns}.name">${t.name}</h3>
        <span class="price-subtitle" data-i18n="${ns}.subtitle">${t.subtitle}</span>
        <p class="price-desc" data-i18n="${ns}.desc">${t.desc}</p>
        <div class="price-note" data-i18n="${ns}.priceNote">${t.priceNote}</div>
        ${featured ? accentCta('pricing.aiapp.cta') : ghostCta('pricing.aiapp.cta')}
      </article>`;
    })
    .join('');
  return `
  <section class="section price-section" id="price-aiapp">
    <div class="container-wide">
      <span class="price-eyebrow eyebrow" data-i18n="pricing.nav.3">${get('pricing.nav.3')}</span>
      ${sectionHead('pricing.aiapp.heading', 'pricing.aiapp.intro')}
      <div class="price-grid cols-3">${cards}</div>
      ${note('price-disclaimer', 'pricing.aiapp.disclaimer')}
    </div>
  </section>`;
}

function priceNav() {
  const targets = ['#price-voice', '#price-automation', '#price-web', '#price-aiapp'];
  return `<div class="price-nav reveal">${get('pricing.nav')
    .map((label, i) => `<a class="price-nav-btn" href="${targets[i]}" data-i18n="pricing.nav.${i}">${label}</a>`)
    .join('')}</div>`;
}

export function renderPricing() {
  return `
  <header class="page-hero" id="svc-top">
    <div class="svc-hero-glow" aria-hidden="true"></div>
    <div class="container page-hero-inner reveal">
      <span class="eyebrow" data-i18n="pricing.hero.eyebrow">${get('pricing.hero.eyebrow')}</span>
      <h1 class="display-xl" data-i18n="pricing.hero.heading">${get('pricing.hero.heading')}</h1>
      ${priceNav()}
    </div>
  </header>
  ${voiceSection()}
  ${automationSection()}
  ${webSection()}
  ${aiappSection()}`;
}
