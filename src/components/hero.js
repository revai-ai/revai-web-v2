import { L, get } from '../i18n/i18n.js';
import { BOOKING_URL } from '../routes.js';
import { icons } from './icons.js';

function stats() {
  return get('hero.stats')
    .map(
      (s, i) => `
      <div class="stat">
        <div class="stat-value" data-i18n="hero.stats.${i}.value">${s.value}</div>
        <div class="stat-label" data-i18n="hero.stats.${i}.label">${s.label}</div>
      </div>`,
    )
    .join('');
}

export function renderHero() {
  return `
  <header class="hero" id="top">
    <!-- EXPERIMENT: soft particle / data-field background (replaces the wordmark
         video for this branch). Both layers sit behind .hero-inner (z-index 2). -->
    <div class="hero-haze" aria-hidden="true"></div>
    <canvas class="hero-particles" aria-hidden="true"></canvas>

    <div class="container hero-inner">
      <div class="hero-copy reveal d1">
        <h1 class="display-xl" data-i18n-html="hero.headline">${get('hero.headline')}</h1>

        <p class="hero-sub lede" data-i18n="hero.sub">${get('hero.sub')}</p>

        <div class="hero-ctas">
          <a class="btn btn-primary" href="${BOOKING_URL}" target="_blank" rel="noopener">
            ${L('hero.cta1')}<span class="nest">${icons.arrowUR}</span>
          </a>
          <a class="btn btn-ghost" href="#services">
            ${L('hero.cta2')}<span style="display:grid;place-items:center;width:18px;height:18px;color:var(--accent-deep)">${icons.arrowR}</span>
          </a>
        </div>
      </div>

      <div class="hero-stats reveal d3">
        ${stats()}
      </div>
    </div>
  </header>`;
}
