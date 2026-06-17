import { L, get } from '../i18n/i18n.js';
import { BOOKING_URL } from '../routes.js';
import { icons } from './icons.js';

function steps() {
  return get('process.steps')
    .map((s, i) => {
      const deliverables = s.deliverables
        .map(
          (d, di) => `
          <span class="deliverable">
            <span class="tick">${icons.check}</span>
            <span data-i18n="process.steps.${i}.deliverables.${di}">${d}</span>
          </span>`,
        )
        .join('');
      return `
        <div class="tl-step reveal d${(i % 3) + 1}">
          <div class="tl-rail">
            <div class="tl-node">${s.num}</div>
            <div class="tl-line"></div>
          </div>
          <div class="tl-card">
            <div class="tl-head">
              <h3 class="tl-title" data-i18n="process.steps.${i}.title">${s.title}</h3>
              <span class="tl-duration">${icons.clock}<span data-i18n="process.steps.${i}.duration">${s.duration}</span></span>
            </div>
            <p class="tl-desc" data-i18n="process.steps.${i}.desc">${s.desc}</p>
            <div class="tl-deliverables">
              <span class="tl-label" data-i18n="process.deliverablesLabel">${get('process.deliverablesLabel')}</span>
              ${deliverables}
            </div>
          </div>
        </div>`;
    })
    .join('');
}

export function renderProcess() {
  return `
  <section class="section" id="process">
    <div class="container-wide">
      <div class="process-grid">
        <aside class="process-aside reveal">
          <div class="head-block">
            <span class="eyebrow" data-i18n="process.eyebrow">${get('process.eyebrow')}</span>
            <h2 class="display-lg" data-i18n="process.heading">${get('process.heading')}</h2>
          </div>
          <a class="btn btn-primary process-cta" href="${BOOKING_URL}" target="_blank" rel="noopener">
            ${L('process.cta')}<span class="nest">${icons.arrowUR}</span>
          </a>
        </aside>
        <div class="timeline">${steps()}</div>
      </div>
    </div>
  </section>`;
}
