import './styles/main.css';

import { applyI18n } from './i18n/i18n.js';
import { currentRoute } from './routes.js';
import { renderNavbar, initNavbar } from './components/navbar.js';
import { renderHero } from './components/hero.js';
import { renderProof } from './components/proof.js';
import { renderStory } from './components/story.js';
import { renderServices } from './components/services.js';
import { renderProcess } from './components/process.js';
import { renderFaq, initFaq } from './components/faq.js';
import { renderBook } from './components/book.js';
import { renderFooter } from './components/footer.js';
import { renderWebDev } from './components/webdev.js';
import { renderVoice, initVoice } from './components/voice.js';
import { renderAutomation } from './components/automation.js';
import { renderAiapp } from './components/aiapp.js';
import { renderPricing } from './components/pricing.js';
import { renderProjects, initProjects } from './components/projects.js';
import { renderReferences } from './components/references.js';
import { renderBlog, initBlog } from './components/blog.js';
import { renderContact, initContact } from './components/contact.js';
import { renderGdpr } from './components/gdpr.js';
import { initReveal } from './motion/reveal.js';
import { initStory } from './motion/story.js';
import { initParticles } from './motion/particles.js';

const app = document.getElementById('app');
const route = currentRoute();

// Per-route page config: body renderer, whether to append the shared Book section,
// and an optional post-mount init hook.
const PAGES = {
  voice: { body: renderVoice, book: true, init: initVoice },
  automation: { body: renderAutomation, book: true },
  aiapp: { body: renderAiapp, book: true },
  webDev: { body: renderWebDev, book: true },
  pricing: { body: renderPricing, book: true },
  projects: { body: renderProjects, book: true, init: initProjects },
  references: { body: renderReferences, book: true },
  blog: { body: renderBlog, init: initBlog },
  contact: { body: renderContact, init: initContact },
  gdpr: { body: renderGdpr },
};

// Drives <title> (read by applyI18n, also across language switches).
document.documentElement.setAttribute('data-title-key', route === 'home' ? 'meta.title' : `${route}.meta.title`);

if (route === 'home') {
  app.innerHTML = `
    ${renderNavbar()}
    <main id="main">
      ${renderHero()}
      ${renderProof()}
      ${renderStory()}
      ${renderServices()}
      ${renderProcess()}
      ${renderFaq()}
      ${renderBook()}
    </main>
    ${renderFooter()}
  `;
} else {
  const page = PAGES[route];
  app.innerHTML = `
    ${renderNavbar()}
    <main id="main">
      ${page.body()}
      ${page.book ? renderBook() : ''}
    </main>
    ${renderFooter()}
  `;
}

// Sync <html lang>, <title> and any swapped text to the active language.
applyI18n();

// Interactions
initNavbar();
initFaq();

// Motion (shared)
initReveal();

// Homepage-only motion + hero particle field; sub-pages run their own init hook.
if (route === 'home') {
  initStory();

  // EXPERIMENT: soft particle / data-field hero background. The controller owns
  // its own rAF, reduced-motion handling and off-screen pausing — fire and forget.
  const heroCanvas = document.querySelector('.hero-particles');
  if (heroCanvas) initParticles(heroCanvas);
} else {
  PAGES[route].init?.();
}

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// Content is injected by JS, so the browser's native hash scroll fires against an
// empty document. Re-run it once the DOM exists (e.g. arriving via "/#services").
if (location.hash) {
  const target = document.querySelector(location.hash);
  if (target) {
    requestAnimationFrame(() => {
      const prev = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = 'auto';
      target.scrollIntoView();
      document.documentElement.style.scrollBehavior = prev;
    });
  }
}
