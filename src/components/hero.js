import { L, get } from '../i18n/i18n.js';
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
    <div class="container hero-inner">
      <div class="hero-media reveal" aria-hidden="true">
        <div class="hero-glow"></div>
        <video class="hero-video" autoplay muted loop playsinline preload="auto" poster="/story/revai_poster.jpg">
          <source src="/story/revai-HD.mp4" type="video/mp4" />
        </video>
      </div>

      <div class="hero-copy reveal d1">
        <h1 class="display-xl" data-i18n-html="hero.headline">${get('hero.headline')}</h1>

        <p class="hero-sub lede" data-i18n="hero.sub">${get('hero.sub')}</p>

        <div class="hero-ctas">
          <a class="btn btn-primary" href="#book-consultation">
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
