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
          <button class="link-arrow proj-link" type="button" data-proj-open="${i}">
            ${L('projects.linkText')}${icons.arrowUR}
          </button>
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
  </section>

  <div class="detail-modal" id="proj-modal" hidden>
    <div class="detail-backdrop" data-detail-close></div>
    <div class="detail-dialog" role="dialog" aria-modal="true" aria-labelledby="proj-modal-title">
      <button class="detail-close" type="button" data-detail-close aria-label="${get('projects.detail.close')}">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
      <div class="detail-body" id="proj-modal-body"></div>
    </div>
  </div>`;
}

function modalContent(p) {
  const d = get('projects.detail');
  const points = (p.solutionPoints || [])
    .map((s) => `<li><span class="tick">${icons.check}</span><span>${s}</span></li>`)
    .join('');
  const outcomes = (p.outcomes || [])
    .map((o) => `<span class="detail-chip"><span class="tick">${icons.check}</span><span>${o}</span></span>`)
    .join('');
  return `
    <span class="detail-tag">${p.tag}</span>
    <h2 class="detail-title" id="proj-modal-title">${p.title}</h2>
    <div class="detail-block detail-problem">
      <span class="detail-label detail-label-problem">${d.problemLabel}</span>
      <p>${p.problem || p.desc}</p>
    </div>
    <div class="detail-block detail-solution">
      <span class="detail-label detail-label-solution">${d.solutionLabel}</span>
      <p>${p.solutionIntro || ''}</p>
      ${points ? `<ul class="detail-list">${points}</ul>` : ''}
    </div>
    <div class="detail-block detail-result">
      <span class="detail-label detail-label-result">${d.resultLabel}</span>
      <p>${p.result || ''}</p>
    </div>
    ${outcomes ? `<div class="detail-outcomes"><span class="detail-label">${d.outcomesLabel}</span><div class="detail-chips">${outcomes}</div></div>` : ''}`;
}

export function initProjects() {
  // Load-more reveal
  const btn = document.querySelector('[data-projects-more]');
  if (btn) {
    const hidden = document.querySelectorAll('.proj-card.is-hidden');
    if (!hidden.length) {
      btn.style.display = 'none';
    } else {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.proj-card.is-hidden').forEach((c) => c.classList.remove('is-hidden'));
        btn.style.display = 'none';
      });
    }
  }

  // Detail modal
  const modal = document.getElementById('proj-modal');
  const body = document.getElementById('proj-modal-body');
  if (!modal || !body) return;

  const open = (i) => {
    const p = get('projects.items')[i];
    if (!p) return;
    body.innerHTML = modalContent(p);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modal.querySelector('.detail-close')?.focus();
  };
  const close = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-proj-open]').forEach((el) =>
    el.addEventListener('click', () => open(Number(el.getAttribute('data-proj-open')))),
  );
  modal.querySelectorAll('[data-detail-close]').forEach((el) => el.addEventListener('click', close));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) close();
  });
}
