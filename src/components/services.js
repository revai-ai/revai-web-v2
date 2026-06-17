import { L, get } from '../i18n/i18n.js';
import { ROUTES, BOOKING_URL } from '../routes.js';
import { icons, serviceIcons } from './icons.js';

// Each service card links to its dedicated page (order matches services.items).
const SERVICE_ROUTES = ['voice', 'automation', 'webDev', 'aiapp'];

function cards() {
  return get('services.items')
    .map((s, i) => {
      const benefits = s.benefits
        .map(
          (b, bi) => `
          <span class="chip">
            <span class="tick">${icons.check}</span>
            <span data-i18n="services.items.${i}.benefits.${bi}">${b}</span>
          </span>`,
        )
        .join('');
      return `
        <div class="service-card card reveal d${(i % 4) + 1}">
          <div class="card-inner">
            <div class="service-body">
              <div class="service-top">
                <span class="service-ic">${serviceIcons[i]}</span>
                <span class="service-num">${s.num}</span>
              </div>
              <h3 class="service-title" data-i18n="services.items.${i}.title">${s.title}</h3>
              <p class="service-desc" data-i18n="services.items.${i}.desc">${s.desc}</p>
              <div class="service-benefits">${benefits}</div>
              <a class="link-arrow service-link" href="${ROUTES[SERVICE_ROUTES[i]]}">
                ${L('services.link')}${icons.arrowUR}
              </a>
            </div>
          </div>
        </div>`;
    })
    .join('');
}

export function renderServices() {
  return `
  <section class="section" id="services">
    <div class="container-wide">
      <div class="services-head reveal">
        <div class="head-block">
          <span class="eyebrow" data-i18n="services.eyebrow">${get('services.eyebrow')}</span>
          <h2 class="display-lg" data-i18n="services.heading">${get('services.heading')}</h2>
        </div>
      </div>
      <div class="services-grid">${cards()}</div>
      <div class="services-cta reveal">
        <a class="btn btn-accent" href="${BOOKING_URL}" target="_blank" rel="noopener">
          ${L('services.cta')}<span class="nest">${icons.arrowUR}</span>
        </a>
      </div>
    </div>
  </section>`;
}
