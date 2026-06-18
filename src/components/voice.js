import { get, getLang, onLangChange } from '../i18n/i18n.js';
import { icons } from './icons.js';
import {
  svcHero, sectionHead, cardGrid, useCaseGrid, featureItems, processSteps, statsRow, ctaBox, voiceVisual,
} from './sections.js';

// Vapi config is read from Vite env vars (VITE_ prefix → inlined at build time via
// import.meta.env, NOT process.env). These values are public by design — they only
// permit starting a call to our assistant — so shipping them in the client bundle is
// expected. Changing a value requires a fresh build/deploy to take effect.
const VAPI_PUBLIC_KEY = import.meta.env.VITE_VAPI_PUBLIC_KEY;
const VAPI_ASSISTANT_ID_CS = import.meta.env.VITE_VAPI_ASSISTANT_ID_CS;
const VAPI_ASSISTANT_ID_EN = import.meta.env.VITE_VAPI_ASSISTANT_ID_EN;
// Single-assistant fallback if the language-specific IDs aren't configured.
const VAPI_ASSISTANT_ID = import.meta.env.VITE_VAPI_ASSISTANT_ID;

// Pick the assistant matching the visitor's current language, falling back to the
// generic ID so the button still works on single-assistant setups.
function assistantIdForLang() {
  const byLang = getLang() === 'cs' ? VAPI_ASSISTANT_ID_CS : VAPI_ASSISTANT_ID_EN;
  return byLang || VAPI_ASSISTANT_ID;
}

const handleIcons = [icons.chat, icons.headset, icons.phone, icons.plug, icons.doc, icons.voice];
const whyIcons = [icons.clock, icons.coins, icons.sparkle];

function tryPanel() {
  return `
  <section class="section" id="try-agent">
    <div class="container">
      <div class="try-panel reveal">
        <div class="try-copy">
          <span class="eyebrow book-eyebrow" data-i18n="voice.try.eyebrow">${get('voice.try.eyebrow')}</span>
          <h2 class="display-md" data-i18n="voice.try.heading">${get('voice.try.heading')}</h2>
          <p class="try-body" data-i18n="voice.try.body">${get('voice.try.body')}</p>
          <div class="try-call" data-vapi>
            <button class="btn btn-on-dark btn-primary try-cta" type="button" data-vapi-toggle>
              <span class="try-cta-ic" data-vapi-icon>${icons.phone}</span>
              <span data-vapi-label>${get('voice.try.cta')}</span>
              <span class="nest">${icons.arrowUR}</span>
            </button>
            <div class="vapi-live" data-vapi-live hidden>
              <span class="vapi-dot" aria-hidden="true"></span>
              <span class="vapi-live-label" data-vapi-status></span>
            </div>
            <div class="vapi-vol" data-vapi-vol hidden aria-hidden="true">
              <div class="vapi-vol-bar" data-vapi-vol-bar></div>
            </div>
          </div>
          <p class="try-tip" data-i18n="voice.try.tip">${get('voice.try.tip')}</p>
        </div>
        <div class="try-visual" aria-hidden="true">
          <span class="try-orb"><span class="try-ring"></span><span class="try-ring"></span>${icons.voice}</span>
        </div>
      </div>
    </div>
  </section>`;
}

export function renderVoice() {
  return `
  ${svcHero('voice', { visual: voiceVisual(), cta1Href: '#try-agent', cta2Href: '/cenik', chipsKey: 'services.items.0.benefits' })}

  <section class="section" id="voice-handles">
    <div class="container-wide">
      ${sectionHead('voice.handles.eyebrow', 'voice.handles.heading')}
      ${cardGrid('voice.handles.cards', handleIcons, { cols: 3 })}
    </div>
  </section>

  <section class="section why-section" id="voice-why">
    <div class="container-wide">
      ${sectionHead('voice.why.eyebrow', 'voice.why.heading')}
      ${featureItems('voice.why.items', whyIcons)}
      ${statsRow('voice.why.stats')}
    </div>
  </section>

  <section class="section" id="voice-process">
    <div class="container-wide">
      ${sectionHead('voice.process.eyebrow', 'voice.process.heading', true)}
      ${processSteps('voice.process.steps')}
    </div>
  </section>

  ${tryPanel()}

  <section class="section" id="voice-cases">
    <div class="container-wide">
      ${sectionHead('voice.cases.eyebrow', 'voice.cases.heading', true)}
      ${useCaseGrid('voice.cases.items', { cols: 3 })}
      ${ctaBox('voice.cases.boxHeading', 'voice.cases.boxBody', 'voice.cases.boxCta')}
    </div>
  </section>`;
}

// Live "talk to our AI voice assistant" button (browser WebRTC via the Vapi Web SDK).
// Purely client-side — no backend / serverless function. The SDK is dynamically
// imported so it only loads on the voice page, keeping the main bundle lean.
export function initVoice() {
  const root = document.querySelector('[data-vapi]');
  if (!root) return;

  const btn = root.querySelector('[data-vapi-toggle]');
  const iconEl = root.querySelector('[data-vapi-icon]');
  const labelEl = root.querySelector('[data-vapi-label]');
  const liveEl = root.querySelector('[data-vapi-live]');
  const statusEl = root.querySelector('[data-vapi-status]');
  const volEl = root.querySelector('[data-vapi-vol]');
  const volBar = root.querySelector('[data-vapi-vol-bar]');

  // Guard: without a public key the SDK can't start a call, so disable the button
  // and log a clear message rather than crashing on click.
  if (!VAPI_PUBLIC_KEY) {
    console.error('voice: VITE_VAPI_PUBLIC_KEY is not configured — call button disabled');
    btn.disabled = true;
    btn.title = get('voice.try.unavailable');
    return;
  }

  let vapi = null;          // SDK instance (created lazily on first interaction)
  let state = 'idle';       // 'idle' | 'connecting' | 'active'

  const render = () => {
    const active = state === 'active';
    const connecting = state === 'connecting';
    iconEl.innerHTML = active ? icons.phoneOff : icons.phone;
    labelEl.textContent = connecting
      ? get('voice.try.connecting')
      : active ? get('voice.try.end') : get('voice.try.cta');
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
    btn.disabled = connecting;
    liveEl.hidden = !active;
    volEl.hidden = !active;
    if (active) statusEl.textContent = get('voice.try.live');
    if (!active) volBar.style.width = '0%';
  };

  // Keep idle/active labels correct if the visitor switches language.
  onLangChange(render);
  render();

  const setVolume = (vol) => {
    volBar.style.width = `${Math.min((vol || 0) * 100, 100)}%`;
  };

  const ensureInstance = async () => {
    if (vapi) return vapi;
    const { default: Vapi } = await import('@vapi-ai/web');
    vapi = new Vapi(VAPI_PUBLIC_KEY);
    vapi.on('call-start', () => { state = 'active'; render(); });
    vapi.on('call-end', () => { state = 'idle'; setVolume(0); render(); });
    vapi.on('volume-level', setVolume);
    vapi.on('error', (e) => {
      console.error('voice: Vapi error', e);
      state = 'idle';
      render();
    });
    // Optional diagnostics.
    vapi.on('speech-start', () => console.debug('voice: assistant speech-start'));
    vapi.on('speech-end', () => console.debug('voice: assistant speech-end'));
    return vapi;
  };

  btn.addEventListener('click', async () => {
    if (state === 'active') {
      vapi?.stop();
      return;
    }
    const assistantId = assistantIdForLang();
    if (!assistantId) {
      console.error('voice: no Vapi assistant ID configured for the current language');
      btn.disabled = true;
      btn.title = get('voice.try.unavailable');
      return;
    }
    try {
      state = 'connecting';
      render();
      const v = await ensureInstance();
      await v.start(assistantId);
      // 'call-start' flips state → 'active'; if it never fires the catch resets us.
    } catch (e) {
      console.error('voice: failed to start call', e);
      state = 'idle';
      render();
    }
  });

  // Cleanup: stop any active call when leaving the page (the app is a hard-nav SPA,
  // but this also covers HMR teardown in dev).
  window.addEventListener('pagehide', () => { vapi?.stop(); }, { once: true });
}
