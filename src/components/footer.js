import { get } from '../i18n/i18n.js';
import { contactInfo } from '../i18n/content.js';
import { icons } from './icons.js';
import { ROUTES, currentRoute } from '../routes.js';

const brandMark = `
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M6 18V6h5.6c2.4 0 4 1.5 4 3.8 0 1.7-.9 2.9-2.4 3.4L16 18h-3.2l-2.3-4.3H9V18H6Zm3-6.7h2.4c1 0 1.7-.6 1.7-1.6S12.4 8 11.4 8H9v3.3Z" fill="#fff"/>
    <circle cx="17" cy="7" r="1.7" fill="#E9D5FF"/>
  </svg>`;

const socialIcon = { LinkedIn: icons.linkedin, Facebook: icons.facebook, Instagram: icons.instagram };

function linkCol(title, key, hrefs) {
  const items = get(key)
    .map(
      (label, i) =>
        `<a class="footer-link" href="${hrefs[i] || '#'}" data-i18n="${key}.${i}">${label}</a>`,
    )
    .join('');
  return `
    <div>
      <div class="footer-col-title" data-i18n="${title}">${get(title)}</div>
      <nav class="footer-links">${items}</nav>
    </div>`;
}

export function renderFooter() {
  // Footer columns now link to dedicated pages.
  // footer.services: Voice · Process automation · Modern websites · AI app
  const servicesHrefs = [ROUTES.voice, ROUTES.automation, ROUTES.webDev, ROUTES.aiapp];
  // footer.company: References · Pricing · Blog · Contact
  const companyHrefs = [ROUTES.references, ROUTES.pricing, ROUTES.blog, ROUTES.contact];
  // footer.legal: GDPR · Security (both on the GDPR page)
  const legalHrefs = [ROUTES.gdpr, ROUTES.gdpr];

  const socials = contactInfo.socials
    .map(
      (s) =>
        `<a class="footer-social" href="${s.href}" aria-label="${s.name}" title="${s.name}">${socialIcon[s.name] || ''}</a>`,
    )
    .join('');

  return `
  <footer class="footer">
    <div class="container-wide footer-inner">
      <div class="footer-grid">
        <div class="footer-brand">
          <a class="brand" href="#top" aria-label="REVAI">
            <span class="brand-mark">${brandMark}</span>
            <span class="brand-name">REVAI</span>
          </a>
          <p class="footer-tagline" data-i18n="footer.tagline">${get('footer.tagline')}</p>
          <div class="footer-contact">
            <a href="mailto:${contactInfo.email}">${contactInfo.email}</a>
            <a href="tel:${contactInfo.phoneHref}">${contactInfo.phone}</a>
          </div>
          <div class="footer-socials">${socials}</div>
        </div>

        ${linkCol('footer.servicesTitle', 'footer.services', servicesHrefs)}
        ${linkCol('footer.companyTitle', 'footer.company', companyHrefs)}
        ${linkCol('footer.legalTitle', 'footer.legal', legalHrefs)}
      </div>

      <div class="footer-bottom">
        <span class="fb-meta" data-i18n="footer.legalNotice">${get('footer.legalNotice')}</span>
        <span class="fb-rights">© <span id="year">2026</span> REVAI · <span data-i18n="footer.rights">${get('footer.rights')}</span></span>
      </div>
    </div>
  </footer>`;
}
