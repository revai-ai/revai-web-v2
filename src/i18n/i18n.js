import { content } from './content.js';

const STORAGE_KEY = 'revai-lang';
const subscribers = new Set();

function detectInitial() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'cs' || saved === 'en') return saved;
  } catch {}
  return 'cs'; // Czech agency — Czech is the default
}

let lang = detectInitial();

export function getLang() {
  return lang;
}

/** Resolve a dot-path (supports numeric array indices) against the current language tree. */
export function get(path) {
  const segs = path.split('.');
  let node = content[lang];
  for (const s of segs) {
    if (node == null) return '';
    node = node[s];
  }
  return node == null ? '' : node;
}

/** Resolve a dot-path against a specific language (used for language-stable data). */
export function getFor(targetLang, path) {
  const segs = path.split('.');
  let node = content[targetLang];
  for (const s of segs) {
    if (node == null) return '';
    node = node[s];
  }
  return node == null ? '' : node;
}

/**
 * Render-time helper. Emits an element whose text is the current-language value AND
 * carries the data attribute used to swap it later — guaranteeing the two stay in sync.
 */
export function L(path, { tag = 'span', cls, html = false } = {}) {
  const val = get(path);
  const attr = html ? 'data-i18n-html' : 'data-i18n';
  const classAttr = cls ? ` class="${cls}"` : '';
  return `<${tag}${classAttr} ${attr}="${path}">${val}</${tag}>`;
}

export function onLangChange(cb) {
  subscribers.add(cb);
  return () => subscribers.delete(cb);
}

export function setLang(next) {
  if (next !== 'cs' && next !== 'en') return;
  if (next === lang) return;
  lang = next;
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {}
  applyI18n();
  subscribers.forEach((cb) => cb(lang));
}

/** Swap all translatable text/markup in place. DOM structure, video and ScrollTriggers persist. */
export function applyI18n() {
  document.documentElement.lang = lang === 'cs' ? 'cs' : 'en';
  // The active page sets data-title-key on <html>; default to the homepage title.
  // Keeps <title> correct across language switches without re-rendering.
  const titleKey = document.documentElement.getAttribute('data-title-key') || 'meta.title';
  document.title = get(titleKey);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = get(el.getAttribute('data-i18n'));
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    el.innerHTML = get(el.getAttribute('data-i18n-html'));
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    el.setAttribute('aria-label', get(el.getAttribute('data-i18n-aria')));
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    el.setAttribute('placeholder', get(el.getAttribute('data-i18n-placeholder')));
  });
}
