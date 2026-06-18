// Consistent line-icon set (24px grid, 1.6 stroke, round caps). Functional UI icons only.

const stroke = 'fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';

export const icons = {
  arrowUR: `<svg viewBox="0 0 24 24" ${stroke}><path d="M7 17 17 7M8 7h9v9"/></svg>`,
  arrowR: `<svg viewBox="0 0 24 24" ${stroke}><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
  check: `<svg viewBox="0 0 24 24" ${stroke}><path d="M5 12.5 10 17 19 7"/></svg>`,
  chevron: `<svg viewBox="0 0 24 24" ${stroke}><path d="m6 9 6 6 6-6"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" ${stroke}><path d="M12 5v14M5 12h14"/></svg>`,

  // service icons
  voice: `<svg viewBox="0 0 24 24" ${stroke}><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6"/></svg>`,
  automation: `<svg viewBox="0 0 24 24" ${stroke}><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M8.5 6h7M6 8.5v3a3 3 0 0 0 3 3h0M18 8.5v3a3 3 0 0 1-3 3h0"/></svg>`,
  web: `<svg viewBox="0 0 24 24" ${stroke}><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18M7 6.5h.01M9.5 6.5h.01"/></svg>`,
  app: `<svg viewBox="0 0 24 24" ${stroke}><path d="M9 8 5 12l4 4M15 8l4 4-4 4"/><path d="m13 5-2 14" opacity=".55"/></svg>`,

  // web-dev service page icons
  layers: `<svg viewBox="0 0 24 24" ${stroke}><path d="M12 3 3 7.5 12 12l9-4.5L12 3Z"/><path d="m3 12 9 4.5L21 12M3 16.5 12 21l9-4.5"/></svg>`,
  film: `<svg viewBox="0 0 24 24" ${stroke}><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18M3 15h18M9 4v16M15 4v16"/></svg>`,
  sparkle: `<svg viewBox="0 0 24 24" ${stroke}><path d="M12 3l1.7 4.9L18.5 9.6 13.7 11.3 12 16.2 10.3 11.3 5.5 9.6l4.8-1.7L12 3Z"/><path d="M18.5 14.2l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z"/></svg>`,
  gauge: `<svg viewBox="0 0 24 24" ${stroke}><path d="M4 19a8 8 0 1 1 16 0"/><path d="m12 19 4.2-5"/><circle cx="12" cy="19" r="1.3" fill="currentColor" stroke="none"/></svg>`,
  target: `<svg viewBox="0 0 24 24" ${stroke}><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/></svg>`,

  // secondary-page icons
  chat: `<svg viewBox="0 0 24 24" ${stroke}><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-5.4A8 8 0 1 1 21 12Z"/><path d="M9 11h6M9 14h3"/></svg>`,
  headset: `<svg viewBox="0 0 24 24" ${stroke}><path d="M5 13v-1a7 7 0 0 1 14 0v1"/><rect x="3" y="13" width="4" height="6" rx="1.6"/><rect x="17" y="13" width="4" height="6" rx="1.6"/><path d="M19 19a3 3 0 0 1-3 3h-2.5"/></svg>`,
  plug: `<svg viewBox="0 0 24 24" ${stroke}><path d="M6 8h12M8 8V4M16 8V4M7 8v3a5 5 0 0 0 10 0V8M12 16v5"/></svg>`,
  doc: `<svg viewBox="0 0 24 24" ${stroke}><path d="M7 3h7l4 4v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/><path d="M14 3v4h4M9 12.5h6M9 16h4"/></svg>`,
  coins: `<svg viewBox="0 0 24 24" ${stroke}><circle cx="12" cy="12" r="8.5"/><path d="M12 7v10M9.6 9.3c.5-.8 1.4-1.3 2.4-1.3 1.4 0 2.5.8 2.5 1.9 0 1-1 1.6-2.5 1.6s-2.5.7-2.5 1.7 1.1 1.9 2.5 1.9c1 0 1.9-.5 2.4-1.2"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" ${stroke}><path d="M12 3l7 3v5c0 4.4-3 8.2-7 9.5C8 19.2 5 15.4 5 11V6l7-3Z"/><path d="m9 11.8 2 2 4-4"/></svg>`,
  users: `<svg viewBox="0 0 24 24" ${stroke}><circle cx="9" cy="8" r="3.2"/><path d="M3.5 19a5.6 5.6 0 0 1 11 0M16 5.1a3.2 3.2 0 0 1 0 6M16.8 13.6a5.6 5.6 0 0 1 3.7 5.4"/></svg>`,
  user: `<svg viewBox="0 0 24 24" ${stroke}><circle cx="12" cy="8" r="3.6"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" ${stroke}><path d="M12 21s7-5.5 7-11a7 7 0 0 0-14 0c0 5.5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/></svg>`,
  quote: `<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M7 7c-2.2 0-3.8 1.8-3.8 4.2C3.2 13.7 5 15.4 7.2 15.4c.3 0 .6 0 .9-.1-.5 1.3-1.6 2.2-3 2.6l.6 1.6c2.9-.7 5-3.3 5-6.5V11C10.7 8.7 9.1 7 7 7Zm10 0c-2.2 0-3.8 1.8-3.8 4.2 0 2.5 1.8 4.2 4 4.2.3 0 .6 0 .9-.1-.5 1.3-1.6 2.2-3 2.6l.6 1.6c2.9-.7 5-3.3 5-6.5V11C20.7 8.7 19.1 7 17 7Z"/></svg>`,
  bolt: `<svg viewBox="0 0 24 24" ${stroke}><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/></svg>`,
  send: `<svg viewBox="0 0 24 24" ${stroke}><path d="M21 3 3 10.5l6.6 2.4M21 3l-7 18-3.4-7.1M21 3 9.6 12.9"/></svg>`,
  calendar: `<svg viewBox="0 0 24 24" ${stroke}><rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 3v4M16 3v4"/></svg>`,

  // socials (filled glyphs)
  linkedin: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6 0h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95C20.5 8.75 21 11.3 21 14.3V21h-4v-5.9c0-1.4-.03-3.2-1.95-3.2-1.96 0-2.26 1.53-2.26 3.1V21H9V9Z"/></svg>`,
  facebook: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 9V7c0-1 .3-1.5 1.6-1.5H17V2.2c-.4-.05-1.4-.2-2.6-.2-2.7 0-4.4 1.6-4.4 4.6V9H7.5v3.5H10V22h4v-9.5h2.7l.4-3.5H14Z"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg>`,

  mail: `<svg viewBox="0 0 24 24" ${stroke}><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" ${stroke}><path d="M5 4h3l1.5 5-2 1.5a11 11 0 0 0 5 5l1.5-2 5 1.5v3a2 2 0 0 1-2.2 2A16 16 0 0 1 3 6.2 2 2 0 0 1 5 4Z"/></svg>`,
  phoneOff: `<svg viewBox="0 0 24 24" ${stroke}><path d="M11 5.5 12.5 9l-2 1.5a11 11 0 0 0 3 3L15 11.5l5 1.5v3a2 2 0 0 1-2.2 2 16 16 0 0 1-6.2-2M7.5 4.5 6 4H5a2 2 0 0 0-2 2.2 16 16 0 0 0 2.3 7M3 3l18 18"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" ${stroke}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
};

export const serviceIcons = [icons.voice, icons.automation, icons.web, icons.app];
