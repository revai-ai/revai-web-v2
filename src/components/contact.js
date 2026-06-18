import { L, get } from '../i18n/i18n.js';
import { BOOKING_URL } from '../routes.js';
import { icons } from './icons.js';

function teamCards() {
  return get('contact.team')
    .map((m, i) => `
      <article class="team-card card reveal d${(i % 2) + 1}">
        <div class="card-inner team-inner">
          <span class="team-avatar">${icons.user}</span>
          <div class="team-body">
            <h3 class="team-name" data-i18n="contact.team.${i}.name">${m.name}</h3>
            <span class="team-role" data-i18n="contact.team.${i}.role">${m.role}</span>
            <div class="team-contact">
              <a href="tel:${m.phoneHref}">${icons.phone}<span data-i18n="contact.team.${i}.phone">${m.phone}</span></a>
              <a class="team-email" href="mailto:${m.email}">${icons.mail}<span>${m.email}</span></a>
            </div>
          </div>
        </div>
      </article>`)
    .join('');
}

function infoCards() {
  const c = get('contact.cards');
  const card = (icon, label, lines) => `
    <div class="info-card reveal">
      <span class="info-ic">${icon}</span>
      <div class="info-body">${label}${lines}</div>
    </div>`;
  return `
    ${card(
      icons.mail,
      `<span class="info-label" data-i18n="contact.cards.emailLabel">${c.emailLabel}</span>`,
      `<a class="info-main" href="mailto:${c.email}">${c.email}</a><span class="info-note" data-i18n="contact.cards.emailNote">${c.emailNote}</span>`,
    )}
    ${card(
      icons.phone,
      `<span class="info-label" data-i18n="contact.cards.phoneLabel">${c.phoneLabel}</span>`,
      `<a class="info-main" href="tel:${c.phoneHref}" data-i18n="contact.cards.phone">${c.phone}</a><span class="info-note" data-i18n="contact.cards.phoneNote">${c.phoneNote}</span>`,
    )}
    ${card(
      icons.pin,
      `<span class="info-label" data-i18n="contact.cards.addressLabel">${c.addressLabel}</span>`,
      `<span class="info-main" data-i18n="contact.cards.address">${c.address}</span>`,
    )}
    ${card(
      icons.clock,
      `<span class="info-label" data-i18n="contact.cards.hoursLabel">${c.hoursLabel}</span>`,
      c.hours.map((h, i) => `<span class="info-note" data-i18n="contact.cards.hours.${i}">${h}</span>`).join(''),
    )}`;
}

function form() {
  const f = get('contact.form');
  const options = f.serviceOptions
    .map((o, i) => `<option value="${i === 0 ? '' : o}"${i === 0 ? ' disabled selected' : ''} data-i18n="contact.form.serviceOptions.${i}">${o}</option>`)
    .join('');
  return `
  <form class="contact-form card reveal d1" id="contact-form" novalidate>
    <div class="card-inner contact-form-inner">
      <h2 class="display-md form-heading" data-i18n="contact.form.heading">${f.heading}</h2>
      <div class="field-grid">
        <label class="field">
          <span data-i18n="contact.form.name">${f.name}</span>
          <input type="text" name="name" required placeholder="${f.namePh}" data-i18n-placeholder="contact.form.namePh" />
        </label>
        <label class="field">
          <span data-i18n="contact.form.email">${f.email}</span>
          <input type="email" name="email" required placeholder="${f.emailPh}" data-i18n-placeholder="contact.form.emailPh" />
        </label>
        <label class="field">
          <span data-i18n="contact.form.phone">${f.phone}</span>
          <input type="tel" name="phone" placeholder="${f.phonePh}" data-i18n-placeholder="contact.form.phonePh" />
        </label>
        <label class="field">
          <span data-i18n="contact.form.company">${f.company}</span>
          <input type="text" name="company" placeholder="${f.companyPh}" data-i18n-placeholder="contact.form.companyPh" />
        </label>
        <label class="field field-wide">
          <span data-i18n="contact.form.serviceLabel">${f.serviceLabel}</span>
          <select name="service" required>${options}</select>
        </label>
        <label class="field field-wide">
          <span data-i18n="contact.form.message">${f.message}</span>
          <textarea name="message" rows="4" required placeholder="${f.messagePh}" data-i18n-placeholder="contact.form.messagePh"></textarea>
        </label>
        <input class="hp-field" type="text" name="_honeypot" tabindex="-1" autocomplete="off" aria-hidden="true" />
      </div>
      <button class="btn btn-primary form-submit" type="submit">
        <span class="form-submit-label" data-i18n="contact.form.submit">${f.submit}</span><span class="nest">${icons.send}</span>
      </button>
      <p class="form-status" data-form-status role="status" aria-live="polite"></p>
      <p class="form-gdpr" data-i18n-html="contact.form.gdpr">${f.gdpr}</p>
    </div>
  </form>`;
}

export function renderContact() {
  return `
  <header class="page-hero" id="svc-top">
    <div class="svc-hero-glow" aria-hidden="true"></div>
    <div class="container page-hero-inner reveal">
      <span class="eyebrow" data-i18n="contact.hero.eyebrow">${get('contact.hero.eyebrow')}</span>
      <h1 class="display-xl" data-i18n="contact.hero.heading">${get('contact.hero.heading')}</h1>
      <p class="lede page-hero-sub" data-i18n="contact.hero.sub">${get('contact.hero.sub')}</p>
      <div class="page-hero-ctas">
        <a class="btn btn-primary" href="#contact-form">
          ${L('contact.hero.cta')}<span class="nest">${icons.arrowUR}</span>
        </a>
      </div>
    </div>
  </header>

  <section class="section" id="contact-team">
    <div class="container-wide">
      <div class="wb-head center reveal">
        <span class="eyebrow" data-i18n="contact.teamHeading">${get('contact.teamHeading')}</span>
      </div>
      <div class="team-grid">${teamCards()}</div>
    </div>
  </section>

  <section class="section" id="contact-info">
    <div class="container-wide">
      <div class="contact-grid">
        <div class="contact-info-col">
          <div class="head-block reveal">
            <span class="eyebrow" data-i18n="contact.infoHeading">${get('contact.infoHeading')}</span>
            <p class="contact-info-intro" data-i18n="contact.infoIntro">${get('contact.infoIntro')}</p>
          </div>
          <div class="info-grid">${infoCards()}</div>
          <div class="quick-box reveal">
            <h3 class="quick-heading" data-i18n="contact.quickHeading">${get('contact.quickHeading')}</h3>
            <p class="quick-body" data-i18n="contact.quickBody">${get('contact.quickBody')}</p>
            <a class="btn btn-on-dark btn-primary" href="${BOOKING_URL}" target="_blank" rel="noopener">
              ${L('contact.quickCta')}<span class="nest">${icons.arrowUR}</span>
            </a>
          </div>
        </div>
        ${form()}
      </div>
    </div>
  </section>`;
}

export function initContact() {
  const formEl = document.getElementById('contact-form');
  if (!formEl) return;
  const status = formEl.querySelector('[data-form-status]');
  const label = formEl.querySelector('.form-submit-label');
  const submitBtn = formEl.querySelector('.form-submit');
  formEl.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!formEl.checkValidity()) {
      formEl.reportValidity();
      return;
    }
    const original = label?.textContent;
    if (label) label.textContent = get('contact.form.submitting');
    if (submitBtn) submitBtn.disabled = true;
    status.textContent = '';
    status.className = 'form-status';

    const fd = new FormData(formEl);
    const payload = {
      name: fd.get('name') || '',
      email: fd.get('email') || '',
      phone: fd.get('phone') || '',
      company: fd.get('company') || '',
      service: fd.get('service') || '',
      message: fd.get('message') || '',
      _honeypot: fd.get('_honeypot') || '',
    };

    try {
      const response = await fetch('/.netlify/functions/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error('Email sending failed');
      status.textContent = get('contact.form.success');
      status.className = 'form-status is-ok';
      formEl.reset();
    } catch {
      status.textContent = get('contact.form.error');
      status.className = 'form-status is-error';
    } finally {
      if (label) label.textContent = original || get('contact.form.submit');
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}
