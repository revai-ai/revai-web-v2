import { get } from '../i18n/i18n.js';
import { partners } from '../i18n/content.js';

function logos() {
  return partners
    .map(
      (p) => `<span class="proof-logo" title="${p.name}"><img src="${p.src}" alt="${p.name}" loading="lazy" decoding="async"></span>`,
    )
    .join('');
}

export function renderProof() {
  // The track animates translateX(0) -> -50%, so each half must be at least as
  // wide as the container or blank space appears on the right mid-scroll. One set
  // (~673px) is narrower than the ~1300px container-wide, so we need 2 sets per
  // half = 4 copies total. Keep this in sync with the 68s duration in CSS (the
  // per-cycle travel = 2 sets; halving the copies would also halve the duration).
  const set = logos();
  return `
  <section class="proof" aria-label="Partners">
    <div class="container-wide">
      <p class="proof-label" data-i18n="social.label">${get('social.label')}</p>
      <div class="marquee">
        <div class="marquee-track">${set}${set}${set}${set}</div>
      </div>
    </div>
  </section>`;
}
