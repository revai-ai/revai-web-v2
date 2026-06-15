import { get } from '../i18n/i18n.js';
import { icons } from './icons.js';
import {
  svcHero, sectionHead, cardGrid, useCaseGrid, featureItems, processSteps, checklist, ctaBox, aiappVisual,
} from './sections.js';

const buildIcons = [icons.app, icons.automation, icons.layers, icons.sparkle];
const integrationIcons = [icons.plug, icons.layers, icons.shield];

function prototypeSection() {
  return `
  <section class="section why-section" id="aiapp-prototype">
    <div class="container-wide">
      <div class="proto-grid">
        <div class="proto-copy reveal">
          <span class="eyebrow" data-i18n="aiapp.prototype.eyebrow">${get('aiapp.prototype.eyebrow')}</span>
          <h2 class="display-lg" data-i18n="aiapp.prototype.heading">${get('aiapp.prototype.heading')}</h2>
          <p class="lede proto-body" data-i18n="aiapp.prototype.body">${get('aiapp.prototype.body')}</p>
        </div>
        <div class="proto-card reveal d1">${checklist('aiapp.prototype.checklist')}</div>
      </div>
    </div>
  </section>`;
}

export function renderAiapp() {
  return `
  ${svcHero('aiapp', { visual: aiappVisual(), cta1Href: '#book-consultation', cta2Href: '/cenik', chipsKey: 'services.items.3.benefits' })}

  <section class="section" id="aiapp-build">
    <div class="container-wide">
      ${sectionHead('aiapp.build.eyebrow', 'aiapp.build.heading')}
      ${cardGrid('aiapp.build.cards', buildIcons, { cols: 2 })}
    </div>
  </section>

  <section class="section" id="aiapp-cases">
    <div class="container-wide">
      ${sectionHead('aiapp.cases.eyebrow', 'aiapp.cases.heading', true)}
      ${useCaseGrid('aiapp.cases.items', { cols: 2 })}
    </div>
  </section>

  ${prototypeSection()}

  <section class="section" id="aiapp-integrations">
    <div class="container-wide">
      ${sectionHead('aiapp.integrations.eyebrow', 'aiapp.integrations.heading')}
      ${featureItems('aiapp.integrations.items', integrationIcons)}
    </div>
  </section>

  <section class="section" id="aiapp-process">
    <div class="container-wide">
      ${sectionHead('aiapp.process.eyebrow', 'aiapp.process.heading', true)}
      ${processSteps('aiapp.process.steps')}
      ${ctaBox('aiapp.process.boxHeading', 'aiapp.process.boxBody', 'aiapp.process.boxCta', '#book-consultation')}
    </div>
  </section>`;
}
