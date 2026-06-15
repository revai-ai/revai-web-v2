// Lightweight route map. The site is a Vite multi-page app: each route has a real
// index.html entry, and main.js renders the matching page based on the path. Section
// links inside a page stay as in-page hash anchors; cross-page links use real hrefs.

export const ROUTES = {
  home: '/',
  voice: '/sluzby/hlasovi-agenti',
  automation: '/sluzby/automatizace-procesu',
  webDev: '/sluzby/tvorba-modernich-webu',
  aiapp: '/sluzby/ai-app-development',
  pricing: '/cenik',
  projects: '/projekty',
  references: '/reference',
  blog: '/blog',
  contact: '/kontakt',
  gdpr: '/gdpr',
};

// pathname (trailing-slash tolerant) → route key
const BY_PATH = Object.fromEntries(Object.entries(ROUTES).map(([k, v]) => [v, k]));

/** Resolve the current page key from location.pathname. */
export function currentRoute() {
  const path = location.pathname.replace(/\/+$/, '') || '/';
  return BY_PATH[path] || 'home';
}
