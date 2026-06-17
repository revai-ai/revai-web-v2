import { L, get, getLang, setLang, onLangChange } from '../i18n/i18n.js';
import { icons, serviceIcons } from './icons.js';
import { ROUTES, BOOKING_URL, currentRoute } from '../routes.js';

const brandMark = `
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M6 18V6h5.6c2.4 0 4 1.5 4 3.8 0 1.7-.9 2.9-2.4 3.4L16 18h-3.2l-2.3-4.3H9V18H6Zm3-6.7h2.4c1 0 1.7-.6 1.7-1.6S12.4 8 11.4 8H9v3.3Z" fill="#fff"/>
    <circle cx="17" cy="7" r="1.7" fill="#E9D5FF"/>
  </svg>`;

const onHome = () => currentRoute() === 'home';
// Homepage section anchor; from a sub-page, prefix with '/' so it navigates home first.
const homeAnchor = (hash) => (onHome() ? hash : `/${hash}`);

// Each dropdown service now has its own page (order matches nav.dropdown).
const SERVICE_ROUTES = ['voice', 'automation', 'webDev', 'aiapp'];
const serviceHref = (i) => ROUTES[SERVICE_ROUTES[i]];
const isServiceActive = (i) => currentRoute() === SERVICE_ROUTES[i];

// Top-level links point at their dedicated pages.
function navItems() {
  return [
    { key: 'nav.projects', href: ROUTES.projects, route: 'projects' },
    { key: 'nav.pricing', href: ROUTES.pricing, route: 'pricing' },
    { key: 'nav.blog', href: ROUTES.blog, route: 'blog' },
    { key: 'nav.contact', href: ROUTES.contact, route: 'contact' },
  ];
}

function dropdownItems() {
  return get('nav.dropdown')
    .map(
      (it, i) => `
      <a class="dd-item ${isServiceActive(i) ? 'active' : ''}" href="${serviceHref(i)}" ${isServiceActive(i) ? 'aria-current="page"' : ''} data-close-dd>
        <span class="dd-ic">${serviceIcons[i]}</span>
        <span>
          <span class="dd-tt" data-i18n="nav.dropdown.${i}.label">${it.label}</span>
          <span class="dd-sub" data-i18n="nav.dropdown.${i}.sub">${it.sub}</span>
        </span>
      </a>`,
    )
    .join('');
}

export function renderNavbar() {
  const lang = getLang();
  const servicesActive = SERVICE_ROUTES.includes(currentRoute());
  const brandHref = onHome() ? '#top' : '/';
  return `
  <div class="nav-wrap">
    <nav class="nav" id="nav" aria-label="Hlavní navigace">
      <a class="brand" href="${brandHref}" aria-label="REVAI">
        <span class="brand-mark">${brandMark}</span>
        <span class="brand-name">REVAI</span>
      </a>

      <div class="nav-links">
        <div class="has-dd" id="servicesDd">
          <button class="nav-link ${servicesActive ? 'active' : ''}" type="button" aria-haspopup="true" aria-expanded="false">
            ${L('nav.services')}<span class="caret">${icons.chevron}</span>
          </button>
          <div class="dd-panel" role="menu">
            ${dropdownItems()}
          </div>
        </div>
        ${navItems()
          .map((it) => `<a class="nav-link ${currentRoute() === it.route ? 'active' : ''}" href="${it.href}">${L(it.key)}</a>`)
          .join('')}
      </div>

      <div class="nav-right">
        <div class="lang" role="group" aria-label="Language">
          <button type="button" data-lang="cs" class="${lang === 'cs' ? 'active' : ''}">CZ</button>
          <button type="button" data-lang="en" class="${lang === 'en' ? 'active' : ''}">EN</button>
        </div>
        <a class="btn btn-primary btn-sm nav-cta-desktop" href="${BOOKING_URL}" target="_blank" rel="noopener">
          ${L('nav.cta')}<span class="nest">${icons.arrowUR}</span>
        </a>
        <button class="nav-burger" id="navBurger" type="button" aria-label="Menu" aria-expanded="false">
          <span></span><span></span>
        </button>
      </div>
    </nav>
  </div>

  <div class="mobile-menu" id="mobileMenu">
    <a class="mm-link" href="${homeAnchor('#services')}" data-close-mm>${L('nav.services')}</a>
    <div class="mm-sub">
      ${get('nav.dropdown')
        .map(
          (it, i) =>
            `<a href="${serviceHref(i)}" data-close-mm data-i18n="nav.dropdown.${i}.label">${it.label}</a>`,
        )
        .join('')}
    </div>
    ${navItems().map((it) => `<a class="mm-link" href="${it.href}" data-close-mm>${L(it.key)}</a>`).join('')}
    <div class="mm-foot">
      <div class="lang" role="group" aria-label="Language">
        <button type="button" data-lang="cs" class="${lang === 'cs' ? 'active' : ''}">CZ</button>
        <button type="button" data-lang="en" class="${lang === 'en' ? 'active' : ''}">EN</button>
      </div>
      <a class="btn btn-primary btn-sm" href="${BOOKING_URL}" target="_blank" rel="noopener" data-close-mm>
        ${L('nav.cta')}<span class="nest">${icons.arrowUR}</span>
      </a>
    </div>
  </div>`;
}

export function initNavbar() {
  const nav = document.getElementById('nav');
  const dd = document.getElementById('servicesDd');
  const ddBtn = dd?.querySelector('.nav-link');
  const burger = document.getElementById('navBurger');
  const menu = document.getElementById('mobileMenu');

  // Scrolled state
  const onScroll = () => nav?.classList.toggle('scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Services dropdown (hover handled by CSS; click toggles for touch/keyboard)
  ddBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    const open = dd.classList.toggle('open');
    ddBtn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', (e) => {
    if (dd && !dd.contains(e.target)) {
      dd.classList.remove('open');
      ddBtn?.setAttribute('aria-expanded', 'false');
    }
  });
  dd?.querySelectorAll('[data-close-dd]').forEach((a) =>
    a.addEventListener('click', () => {
      dd.classList.remove('open');
      ddBtn?.setAttribute('aria-expanded', 'false');
    }),
  );

  // Mobile menu
  const closeMenu = () => {
    burger?.classList.remove('open');
    menu?.classList.remove('open');
    burger?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };
  burger?.addEventListener('click', () => {
    const open = !menu.classList.contains('open');
    burger.classList.toggle('open', open);
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });
  menu?.querySelectorAll('[data-close-mm]').forEach((a) => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMenu();
      dd?.classList.remove('open');
    }
  });

  // Language switcher (all .lang groups, desktop + mobile)
  const syncLang = (lang) => {
    document.querySelectorAll('.lang button').forEach((b) =>
      b.classList.toggle('active', b.getAttribute('data-lang') === lang),
    );
  };
  document.querySelectorAll('.lang button').forEach((b) =>
    b.addEventListener('click', () => setLang(b.getAttribute('data-lang'))),
  );
  onLangChange((lang) => {
    syncLang(lang);
    closeMenu();
  });
  syncLang(getLang());
}
