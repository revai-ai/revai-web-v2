import { get } from '../i18n/i18n.js';
import { icons } from './icons.js';
import { statsRow } from './sections.js';

function caseCard(c, i) {
  const ns = `references.cases.${i}`;
  const results = c.results
    .map(
      (r, ri) => `
      <div class="case-stat">
        <span class="case-stat-value" data-i18n="${ns}.results.${ri}.value">${r.value}</span>
        <span class="case-stat-label" data-i18n="${ns}.results.${ri}.label">${r.label}</span>
        ${r.detail ? `<span class="case-stat-detail" data-i18n="${ns}.results.${ri}.detail">${r.detail}</span>` : ''}
      </div>`,
    )
    .join('');
  return `
  <article class="case-card reveal d${(i % 2) + 1}">
    <div class="case-head">
      <div class="case-id">
        <h3 class="case-company" data-i18n="${ns}.company">${c.company}</h3>
        <span class="case-industry" data-i18n="${ns}.industry">${c.industry}</span>
      </div>
      <span class="case-quote-ic">${icons.quote}</span>
    </div>
    <p class="case-testimonial" data-i18n="${ns}.testimonial">${c.testimonial}</p>
    <div class="case-contact">
      <span class="case-avatar">${icons.user}</span>
      <div>
        <span class="case-name" data-i18n="${ns}.contactName">${c.contactName}</span>
        <span class="case-role" data-i18n="${ns}.contactRole">${c.contactRole}</span>
      </div>
    </div>
    <div class="case-results">
      <span class="case-results-label" data-i18n="references.resultsHeading">${get('references.resultsHeading')}</span>
      <div class="case-results-grid">${results}</div>
    </div>
  </article>`;
}

export function renderReferences() {
  const cases = get('references.cases').map(caseCard).join('');
  return `
  <header class="page-hero" id="svc-top">
    <div class="svc-hero-glow" aria-hidden="true"></div>
    <div class="container page-hero-inner reveal">
      <span class="eyebrow" data-i18n="references.hero.eyebrow">${get('references.hero.eyebrow')}</span>
      <h1 class="display-xl" data-i18n="references.hero.heading">${get('references.hero.heading')}</h1>
      ${statsRow('references.stats')}
    </div>
  </header>

  <section class="section" id="references-list">
    <div class="container-wide">
      <div class="case-grid">${cases}</div>
    </div>
  </section>`;
}
