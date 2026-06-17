import { L, get } from '../i18n/i18n.js';
import { icons } from './icons.js';

const VISIBLE = 6;

function cards() {
  return get('blog.items')
    .map((a, i) => `
      <article class="blog-card card reveal d${(i % 3) + 1}${i >= VISIBLE ? ' is-hidden' : ''}">
        <div class="card-inner blog-inner">
          <div class="blog-meta">
            <span class="blog-cat" data-i18n="blog.items.${i}.category">${a.category}</span>
            <span class="blog-date">${icons.calendar}<span data-i18n="blog.items.${i}.date">${a.date}</span></span>
          </div>
          <h3 class="blog-title" data-i18n="blog.items.${i}.title">${a.title}</h3>
          <p class="blog-excerpt" data-i18n="blog.items.${i}.excerpt">${a.excerpt}</p>
          <div class="blog-foot">
            <button class="link-arrow blog-more" type="button" data-blog-open="${i}">${L('blog.readMore')}${icons.arrowR}</button>
          </div>
        </div>
      </article>`)
    .join('');
}

export function renderBlog() {
  return `
  <header class="page-hero" id="svc-top">
    <div class="svc-hero-glow" aria-hidden="true"></div>
    <div class="container page-hero-inner reveal">
      <span class="eyebrow" data-i18n="blog.hero.eyebrow">${get('blog.hero.eyebrow')}</span>
      <h1 class="display-xl" data-i18n="blog.hero.heading">${get('blog.hero.heading')}</h1>
      <p class="lede page-hero-sub" data-i18n="blog.hero.sub">${get('blog.hero.sub')}</p>
    </div>
  </header>

  <section class="section" id="blog-list">
    <div class="container-wide">
      <div class="blog-grid">${cards()}</div>
      <div class="load-more-wrap">
        <button class="btn btn-ghost" type="button" data-blog-more>
          ${L('blog.loadMore')}<span style="display:grid;place-items:center;width:18px;height:18px;color:var(--accent-deep)">${icons.chevron}</span>
        </button>
      </div>
    </div>
  </section>

  <div class="detail-modal" id="blog-modal" hidden>
    <div class="detail-backdrop" data-detail-close></div>
    <div class="detail-dialog" role="dialog" aria-modal="true" aria-labelledby="blog-modal-title">
      <button class="detail-close" type="button" data-detail-close aria-label="${get('blog.readMore')}">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
      <div class="detail-body" id="blog-modal-body"></div>
    </div>
  </div>`;
}

function modalContent(a) {
  return `
    <span class="detail-tag">${a.category}</span>
    <h2 class="detail-title" id="blog-modal-title">${a.title}</h2>
    <div class="detail-meta">
      <span>${icons.calendar}${a.date}</span>
    </div>
    <div class="detail-article">${a.body || `<p>${a.excerpt}</p>`}</div>`;
}

export function initBlog() {
  // Load-more reveal
  const btn = document.querySelector('[data-blog-more]');
  if (btn) {
    const hidden = document.querySelectorAll('.blog-card.is-hidden');
    if (!hidden.length) {
      btn.style.display = 'none';
    } else {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.blog-card.is-hidden').forEach((c) => c.classList.remove('is-hidden'));
        btn.style.display = 'none';
      });
    }
  }

  // Detail modal
  const modal = document.getElementById('blog-modal');
  const body = document.getElementById('blog-modal-body');
  if (!modal || !body) return;

  const open = (i) => {
    const a = get('blog.items')[i];
    if (!a) return;
    body.innerHTML = modalContent(a);
    modal.querySelector('.detail-dialog').scrollTop = 0;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modal.querySelector('.detail-close')?.focus();
  };
  const close = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-blog-open]').forEach((el) =>
    el.addEventListener('click', () => open(Number(el.getAttribute('data-blog-open')))),
  );
  modal.querySelectorAll('[data-detail-close]').forEach((el) => el.addEventListener('click', close));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) close();
  });
}
