import { get } from '../i18n/i18n.js';
import { icons } from './icons.js';

function sections() {
  return get('gdpr.sections')
    .map((s, i) => `
      <article class="gdpr-section reveal d${(i % 3) + 1}">
        <span class="gdpr-num">${s.num}</span>
        <div class="gdpr-body">
          <h2 class="gdpr-title" data-i18n="gdpr.sections.${i}.title">${s.title}</h2>
          <div class="gdpr-text" data-i18n-html="gdpr.sections.${i}.body">${s.body}</div>
        </div>
      </article>`)
    .join('');
}

export function renderGdpr() {
  return `
  <header class="page-hero gdpr-hero" id="svc-top">
    <div class="svc-hero-glow" aria-hidden="true"></div>
    <div class="container page-hero-inner reveal">
      <span class="gdpr-badge"><span class="gdpr-badge-ic">${icons.shield}</span><span data-i18n="gdpr.badge">${get('gdpr.badge')}</span></span>
      <h1 class="display-xl" data-i18n-html="gdpr.heading">${get('gdpr.heading')}</h1>
      <p class="lede page-hero-sub" data-i18n="gdpr.desc">${get('gdpr.desc')}</p>
      <span class="gdpr-updated" data-i18n="gdpr.updated">${get('gdpr.updated')}</span>
    </div>
  </header>

  <section class="section" id="gdpr-content">
    <div class="container gdpr-list">
      ${sections()}
      <a class="link-arrow gdpr-back" href="/">
        <span style="display:grid;place-items:center;width:16px;height:16px;transform:rotate(180deg)">${icons.arrowR}</span>
        <span data-i18n="gdpr.backLink">${get('gdpr.backLink')}</span>
      </a>
    </div>
  </section>`;
}
