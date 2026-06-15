import { L, get } from '../i18n/i18n.js';
import { icons } from './icons.js';
import { contactInfo } from '../i18n/content.js';
import {
  svcHero, sectionHead, cardGrid, useCaseGrid, featureItems, processSteps, statsRow, ctaBox, voiceVisual,
} from './sections.js';

const handleIcons = [icons.chat, icons.headset, icons.phone, icons.plug, icons.doc, icons.voice];
const whyIcons = [icons.clock, icons.coins, icons.sparkle];

function tryPanel() {
  return `
  <section class="section" id="try-agent">
    <div class="container">
      <div class="try-panel reveal">
        <div class="try-copy">
          <span class="eyebrow book-eyebrow" data-i18n="voice.try.eyebrow">${get('voice.try.eyebrow')}</span>
          <h2 class="display-md" data-i18n="voice.try.heading">${get('voice.try.heading')}</h2>
          <p class="try-body" data-i18n="voice.try.body">${get('voice.try.body')}</p>
          <a class="btn btn-on-dark btn-primary try-cta" href="tel:${contactInfo.phoneHref}">
            <span class="try-cta-ic">${icons.phone}</span>${L('voice.try.cta')}<span class="nest">${icons.arrowUR}</span>
          </a>
          <p class="try-tip" data-i18n="voice.try.tip">${get('voice.try.tip')}</p>
        </div>
        <div class="try-visual" aria-hidden="true">
          <span class="try-orb"><span class="try-ring"></span><span class="try-ring"></span>${icons.voice}</span>
        </div>
      </div>
    </div>
  </section>`;
}

export function renderVoice() {
  return `
  ${svcHero('voice', { visual: voiceVisual(), cta1Href: '#try-agent', cta2Href: '/cenik', chipsKey: 'services.items.0.benefits' })}

  <section class="section" id="voice-handles">
    <div class="container-wide">
      ${sectionHead('voice.handles.eyebrow', 'voice.handles.heading')}
      ${cardGrid('voice.handles.cards', handleIcons, { cols: 3 })}
    </div>
  </section>

  <section class="section why-section" id="voice-why">
    <div class="container-wide">
      ${sectionHead('voice.why.eyebrow', 'voice.why.heading')}
      ${featureItems('voice.why.items', whyIcons)}
      ${statsRow('voice.why.stats')}
    </div>
  </section>

  <section class="section" id="voice-process">
    <div class="container-wide">
      ${sectionHead('voice.process.eyebrow', 'voice.process.heading', true)}
      ${processSteps('voice.process.steps')}
    </div>
  </section>

  ${tryPanel()}

  <section class="section" id="voice-cases">
    <div class="container-wide">
      ${sectionHead('voice.cases.eyebrow', 'voice.cases.heading', true)}
      ${useCaseGrid('voice.cases.items', { cols: 3 })}
      ${ctaBox('voice.cases.boxHeading', 'voice.cases.boxBody', 'voice.cases.boxCta', '#book-consultation')}
    </div>
  </section>`;
}
