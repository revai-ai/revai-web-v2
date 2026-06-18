import { get } from '../i18n/i18n.js';
import { BOOKING_URL } from '../routes.js';
import { icons } from './icons.js';

function panels() {
  return get('story.scenes')
    .map(
      (s, i) => `
      <article class="story-panel" data-scene="${i}">
        <div class="sp-num">${s.num}</div>
        <span class="sp-tag" data-i18n="story.scenes.${i}.tag">${s.tag}</span>
        <h3 class="sp-title" data-i18n-html="story.scenes.${i}.title">${s.title}</h3>
        ${s.body ? `<p class="sp-body" data-i18n="story.scenes.${i}.body">${s.body}</p>` : ''}
        ${
          s.cta
            ? `<a class="btn btn-primary btn-sm sp-cta" href="${BOOKING_URL}" target="_blank" rel="noopener">
                 <span data-i18n="story.scenes.${i}.cta">${s.cta}</span><span class="nest">${icons.arrowUR}</span>
               </a>`
            : ''
        }
      </article>`,
    )
    .join('');
}

function dots() {
  return get('story.scenes')
    .map(
      (s, i) => `
      <div class="story-dot ${i === 0 ? 'on' : ''}" data-dot="${i}">
        <span>${s.num}</span><span class="bar"></span>
      </div>`,
    )
    .join('');
}

function fallback() {
  return get('story.scenes')
    .map(
      (s, i) => `
      <article class="card" style="margin-bottom:14px">
        <div class="card-inner" style="padding:1.8rem 2rem">
          <span class="sp-tag" style="color:var(--accent-deep)"><b style="color:var(--violet-300)">${s.num}</b> &nbsp;<span data-i18n="story.scenes.${i}.tag">${s.tag}</span></span>
          <h3 class="display-md" style="margin-top:.6rem" data-i18n-html="story.scenes.${i}.title">${s.title}</h3>
          ${s.body ? `<p class="lede" style="margin-top:.8rem" data-i18n="story.scenes.${i}.body">${s.body}</p>` : ''}
        </div>
      </article>`,
    )
    .join('');
}

export function renderStory() {
  return `
  <section class="story" id="story">
    <div class="container-wide" style="padding-top: var(--section-y); padding-bottom: clamp(2rem,4vw,3rem);">
      <div class="head-block reveal" style="text-align:center; align-items:center;">
        <span class="eyebrow" data-i18n="story.eyebrow">${get('story.eyebrow')}</span>
        <h2 class="display-lg" style="max-width:18ch; margin-inline:auto;" data-i18n="story.heading">${get('story.heading')}</h2>
      </div>
    </div>

    <div class="story-track" id="storyTrack">
      ${get('story.scenes').map((_, i) => `<div class="story-snap" data-snap="${i}"></div>`).join('')}
      <div class="story-stage">
        <video class="story-video" id="storyVideo" muted playsinline preload="auto" poster="/story/chaos_poster.jpg" aria-hidden="true">
          <source src="/story/chaos_web.mp4" type="video/mp4" />
        </video>
        <!-- iOS-only scrub surface: WebKit won't repaint a paused, programmatically
             seeked <video>, so on iPhone/iPad the controller hides the video and draws
             a pre-extracted frame sequence here instead. Hidden (and never touched) on
             every other engine, which keeps the video-scrub path. -->
        <canvas class="story-canvas" id="storyCanvas" aria-hidden="true"></canvas>
        <div class="story-mask"></div>
        <div class="story-panels">${panels()}</div>
        <div class="story-progress">${dots()}</div>
      </div>
    </div>

    <div class="story-fallback container-wide">${fallback()}</div>
  </section>`;
}
