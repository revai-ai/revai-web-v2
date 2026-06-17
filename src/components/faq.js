import { L, get } from '../i18n/i18n.js';
import { BOOKING_URL } from '../routes.js';
import { icons } from './icons.js';

function items() {
  return get('faq.items')
    .map(
      (it, i) => `
      <div class="faq-item" data-faq>
        <button class="faq-q" type="button" aria-expanded="false">
          <span data-i18n="faq.items.${i}.q">${it.q}</span>
          <span class="faq-icon">${icons.plus}</span>
        </button>
        <div class="faq-a-wrap">
          <div class="faq-a">
            <p data-i18n="faq.items.${i}.a">${it.a}</p>
          </div>
        </div>
      </div>`,
    )
    .join('');
}

export function renderFaq() {
  return `
  <section class="section" id="faq">
    <div class="container-wide">
      <div class="faq-grid">
        <aside class="faq-aside reveal">
          <div class="head-block">
            <span class="eyebrow" data-i18n="faq.eyebrow">${get('faq.eyebrow')}</span>
            <h2 class="display-lg" data-i18n="faq.heading">${get('faq.heading')}</h2>
          </div>
          <div class="faq-bottom">
            <span class="fb-text" data-i18n="faq.bottom">${get('faq.bottom')}</span>
            <a class="btn btn-ghost btn-sm" href="${BOOKING_URL}" target="_blank" rel="noopener">
              ${L('faq.cta')}<span style="display:grid;place-items:center;width:16px;height:16px;color:var(--accent-deep)">${icons.arrowR}</span>
            </a>
          </div>
        </aside>
        <div class="faq-list">${items()}</div>
      </div>
    </div>
  </section>`;
}

export function initFaq() {
  const faqs = Array.from(document.querySelectorAll('[data-faq]'));
  faqs.forEach((item) => {
    const btn = item.querySelector('.faq-q');
    btn?.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      // single-open accordion
      faqs.forEach((f) => {
        f.classList.remove('open');
        f.querySelector('.faq-q')?.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}
