import { L, get } from '../i18n/i18n.js';
import { BOOKING_URL } from '../routes.js';
import { icons } from './icons.js';

function checklist() {
  return get('book.checklist')
    .map(
      (c, i) => `
      <div class="book-check">
        <span class="tick">${icons.check}</span>
        <span data-i18n="book.checklist.${i}">${c}</span>
      </div>`,
    )
    .join('');
}

function inputNodes() {
  const ys = [50, 118, 186, 254];
  return get('book.streams')
    .map(
      (label, i) => `
      <g>
        <rect x="8" y="${ys[i] - 20}" width="108" height="40" rx="12" fill="rgba(255,255,255,0.06)" stroke="rgba(196,181,253,0.35)"/>
        <text x="62" y="${ys[i] + 5}" text-anchor="middle" fill="#E9E2FF" font-size="14" font-family="General Sans, sans-serif" font-weight="500" data-i18n="book.streams.${i}">${label}</text>
      </g>`,
    )
    .join('');
}

function connectors() {
  const ys = [50, 118, 186, 254];
  const paths = ys.map((y) => `M116,${y} C168,${y} 176,170 210,170`);
  const stroke = paths
    .map((d) => `<path d="${d}" fill="none" stroke="url(#flowG)" stroke-width="1.6" opacity="0.55"/>`)
    .join('');
  const dots = paths
    .map(
      (d, i) =>
        `<circle r="3.4" class="flow-dot"><animateMotion dur="2.6s" begin="${i * 0.4}s" repeatCount="indefinite" path="${d}"/></circle>`,
    )
    .join('');
  const outPath = 'M290,170 L388,170';
  const outStroke = `<path d="${outPath}" fill="none" stroke="url(#flowG)" stroke-width="2" opacity="0.7"/>`;
  const outDots = [0, 1]
    .map(
      (k) =>
        `<circle r="3.8" fill="#fff"><animateMotion dur="1.5s" begin="${k * 0.75}s" repeatCount="indefinite" path="${outPath}"/></circle>`,
    )
    .join('');
  return stroke + outStroke + dots + outDots;
}

export function renderBook() {
  return `
  <section class="section book" id="book-consultation">
    <div class="container-wide">
      <div class="book-panel reveal">
        <div class="book-grid">
          <div class="book-copy">
            <span class="eyebrow book-eyebrow" data-i18n="book.eyebrow">${get('book.eyebrow')}</span>
            <h2 class="display-lg" data-i18n-html="book.heading">${get('book.heading')}</h2>
            <p class="book-body" data-i18n="book.body">${get('book.body')}</p>
            <a class="btn btn-on-dark btn-primary book-cta" href="${BOOKING_URL}" target="_blank" rel="noopener">
              ${L('book.cta')}<span class="nest">${icons.arrowUR}</span>
            </a>
            <div class="book-checklist">${checklist()}</div>
          </div>

          <div class="book-diagram">
            <div class="dg-label" data-i18n="book.illoLabel">${get('book.illoLabel')}</div>
            <svg viewBox="0 0 480 320" role="img" aria-label="${get('book.illoLabel')}">
              <defs>
                <linearGradient id="flowG" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stop-color="#A78BFA"/>
                  <stop offset="1" stop-color="#7C3AED"/>
                </linearGradient>
                <linearGradient id="nodeG" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stop-color="#8B5CF6"/>
                  <stop offset="1" stop-color="#5B21B6"/>
                </linearGradient>
              </defs>
              ${connectors()}
              ${inputNodes()}
              <!-- central orchestration node -->
              <rect x="210" y="138" width="80" height="64" rx="18" fill="url(#nodeG)"/>
              <text x="250" y="166" text-anchor="middle" fill="#fff" font-size="13" font-weight="600" font-family="Clash Display, sans-serif">REVAI</text>
              <text x="250" y="184" text-anchor="middle" fill="rgba(255,255,255,0.7)" font-size="9" letter-spacing="1.5" font-family="General Sans, sans-serif">AI LAYER</text>
              <!-- output node -->
              <rect x="388" y="146" width="84" height="48" rx="14" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.4)"/>
              <text x="430" y="175" text-anchor="middle" fill="#fff" font-size="15" font-weight="700" letter-spacing="2" font-family="Clash Display, sans-serif" data-i18n="book.out">${get('book.out')}</text>
            </svg>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}
