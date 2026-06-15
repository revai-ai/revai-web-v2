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
            <span class="blog-read">${icons.clock}<span data-i18n="blog.items.${i}.readTime">${a.readTime}</span></span>
            <span class="link-arrow blog-more">${L('blog.readMore')}${icons.arrowR}</span>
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
  </section>`;
}

export function initBlog() {
  const btn = document.querySelector('[data-blog-more]');
  if (!btn) return;
  const hidden = document.querySelectorAll('.blog-card.is-hidden');
  if (!hidden.length) {
    btn.style.display = 'none';
    return;
  }
  btn.addEventListener('click', () => {
    document.querySelectorAll('.blog-card.is-hidden').forEach((c) => c.classList.remove('is-hidden'));
    btn.style.display = 'none';
  });
}
