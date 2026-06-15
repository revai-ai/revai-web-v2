import { L, get } from '../i18n/i18n.js';
import { icons } from './icons.js';

const VISIBLE = 6;

function tagIcon(tag) {
  const t = tag.toLowerCase();
  if (t.includes('voice')) return icons.voice;
  if (t.includes('chatbot')) return icons.chat;
  if (t.includes('automat')) return icons.automation;
  return icons.app;
}

function cards() {
  return get('projects.items')
    .map((p, i) => `
      <article class="proj-card card reveal d${(i % 3) + 1}${i >= VISIBLE ? ' is-hidden' : ''}">
        <div class="card-inner proj-inner">
          <div class="proj-top">
            <span class="proj-ic">${tagIcon(p.tag)}</span>
            <span class="proj-tag" data-i18n="projects.items.${i}.tag">${p.tag}</span>
          </div>
          <h3 class="proj-title" data-i18n="projects.items.${i}.title">${p.title}</h3>
          <p class="proj-desc" data-i18n="projects.items.${i}.desc">${p.desc}</p>
          <a class="link-arrow proj-link" href="#book-consultation">
            ${L('projects.linkText')}${icons.arrowUR}
          </a>
        </div>
      </article>`)
    .join('');
}

export function renderProjects() {
  return `
  <header class="page-hero" id="svc-top">
    <div class="svc-hero-glow" aria-hidden="true"></div>
    <div class="container page-hero-inner reveal">
      <span class="eyebrow" data-i18n="projects.hero.eyebrow">${get('projects.hero.eyebrow')}</span>
      <h1 class="display-xl" data-i18n="projects.hero.heading">${get('projects.hero.heading')}</h1>
      <p class="lede page-hero-sub" data-i18n="projects.hero.sub">${get('projects.hero.sub')}</p>
    </div>
  </header>

  <section class="section" id="projects-list">
    <div class="container-wide">
      <div class="proj-grid">${cards()}</div>
      <div class="load-more-wrap">
        <button class="btn btn-ghost" type="button" data-projects-more>
          ${L('projects.loadMore')}<span style="display:grid;place-items:center;width:18px;height:18px;color:var(--accent-deep)">${icons.chevron}</span>
        </button>
      </div>
    </div>
  </section>`;
}

export function initProjects() {
  const btn = document.querySelector('[data-projects-more]');
  if (!btn) return;
  const hidden = document.querySelectorAll('.proj-card.is-hidden');
  if (!hidden.length) {
    btn.style.display = 'none';
    return;
  }
  btn.addEventListener('click', () => {
    document.querySelectorAll('.proj-card.is-hidden').forEach((c) => c.classList.remove('is-hidden'));
    btn.style.display = 'none';
  });
}
