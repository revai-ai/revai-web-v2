import { icons } from './icons.js';
import {
  svcHero, sectionHead, cardGrid, useCaseGrid, featureItems, processSteps, outcomeList, automationVisual,
} from './sections.js';

const automateIcons = [icons.doc, icons.mail, icons.users, icons.shield, icons.gauge, icons.layers];
const connectIcons = [icons.plug, icons.automation, icons.shield];

export function renderAutomation() {
  return `
  ${svcHero('automation', { visual: automationVisual(), cta1Href: '#book-consultation', cta2Href: '/cenik', chipsKey: 'services.items.1.benefits' })}

  <section class="section" id="auto-automate">
    <div class="container-wide">
      ${sectionHead('automation.automate.eyebrow', 'automation.automate.heading')}
      ${cardGrid('automation.automate.cards', automateIcons, { cols: 3 })}
    </div>
  </section>

  <section class="section" id="auto-workflows">
    <div class="container-wide">
      ${sectionHead('automation.workflows.eyebrow', 'automation.workflows.heading', true)}
      ${useCaseGrid('automation.workflows.items', { cols: 3 })}
    </div>
  </section>

  <section class="section why-section" id="auto-connect">
    <div class="container-wide">
      ${sectionHead('automation.connect.eyebrow', 'automation.connect.heading')}
      ${featureItems('automation.connect.items', connectIcons)}
    </div>
  </section>

  <section class="section" id="auto-process">
    <div class="container-wide">
      ${sectionHead('automation.process.eyebrow', 'automation.process.heading', true)}
      ${processSteps('automation.process.steps')}
    </div>
  </section>

  <section class="section" id="auto-outcomes">
    <div class="container-wide">
      ${sectionHead('automation.outcomes.eyebrow', 'automation.outcomes.heading', true)}
      ${outcomeList('automation.outcomes.items')}
    </div>
  </section>`;
}
