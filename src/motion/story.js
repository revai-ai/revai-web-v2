/**
 * Scroll-scrubbed chaos-to-order video story (one pinned <video> for all 5 scenes).
 *
 * A single rAF loop drives video.currentTime from the pin progress while five glass
 * panels fade through in sequence. Nothing here triggers a framework re-render — the
 * loop writes straight to element refs (video + panels) each frame, and a lerp keeps
 * the scrub buttery. The video is encoded all-keyframe, so every fastSeek/currentTime
 * lands instantly with no decode lag, stutter, or delayed frame updates. Track heights
 * are set in px so the scroll range never depends on dynamic-viewport units. Honors
 * reduced motion (CSS swaps in a stacked fallback).
 */
export function initStory() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; // CSS shows stacked fallback

  const track = document.getElementById('storyTrack');
  const video = document.getElementById('storyVideo');
  const stage = track?.querySelector('.story-stage');
  if (!track || !video || !stage) return;

  const panels = Array.from(document.querySelectorAll('.story-panel'));
  const dots = Array.from(document.querySelectorAll('.story-dot'));
  const snaps = Array.from(track.querySelectorAll('.story-snap'));
  const N = panels.length || 1;

  const vh = () => window.innerHeight || document.documentElement.clientHeight || 800;

  // --- sizing (px so scroll range is deterministic) ---
  // Each scene gets ~1.12 viewports of scroll; the snap point sits at the scene's
  // settled centre so scroll-snap rests the page on each phase before the next.
  const sizeTrack = () => {
    const h = vh();
    const trackH = Math.round(N * 1.12 * h);
    stage.style.height = h + 'px';
    track.style.height = trackH + 'px';
    const r = Math.max(1, trackH - h);
    snaps.forEach((s, i) => {
      s.style.top = Math.round(((i + 0.5) / N) * r) + 'px';
    });
  };

  // --- range cached on layout; track's live rect.top gives pin progress per frame ---
  let range = 1;
  const measure = () => {
    range = Math.max(1, track.offsetHeight - vh());
  };

  // --- panel + dot state for a given progress ---
  const FADE = 0.18;
  const updatePanels = (progress) => {
    const prog = progress * N;
    panels.forEach((p, i) => {
      const local = prog - i;
      let op;
      let ty;
      if (local <= 0) {
        op = 0; ty = 30;
      } else if (local < FADE) {
        const t = local / FADE; op = t; ty = 30 * (1 - t);
      } else if (local < 1 - FADE || i === N - 1) {
        op = 1; ty = 0;
      } else if (local < 1) {
        const t = (local - (1 - FADE)) / FADE; op = 1 - t; ty = -26 * t;
      } else {
        op = 0; ty = -26;
      }
      p.style.opacity = String(op);
      p.style.setProperty('--py', ty + 'px');
    });
    const active = Math.min(Math.floor(prog + 0.0001), N - 1);
    dots.forEach((d, i) => d.classList.toggle('on', i === active));
  };

  // --- rAF scrub loop ---
  let smooth = 0;
  let dur = 0;
  // track.rect.top is 0 when the pin begins and -range when it ends.
  const targetProgress = () => Math.min(1, Math.max(0, -track.getBoundingClientRect().top / range));

  const seek = (p) => {
    const t = Math.min(p * dur, dur - 0.05);
    try {
      if (typeof video.fastSeek === 'function') video.fastSeek(t);
      else video.currentTime = t;
    } catch {}
  };

  const apply = (p) => {
    seek(p);
    updatePanels(p);
  };

  const tick = () => {
    requestAnimationFrame(tick);
    const target = targetProgress();
    if (Math.abs(target - smooth) < 0.0002) return; // idle frames are near-free
    // Snappy follow (all-keyframe video seeks instantly, so we can track scroll closely)
    smooth += (target - smooth) * 0.2;
    if (Math.abs(target - smooth) < 0.0008) smooth = target;
    apply(smooth);
  };

  const start = () => {
    dur = video.duration;
    if (!dur || Number.isNaN(dur)) return;
    sizeTrack();
    measure();
    try { video.pause(); } catch {}
    seek(0);
    updatePanels(0);
    requestAnimationFrame(tick);

    let rt;
    const onResize = () => {
      clearTimeout(rt);
      rt = setTimeout(() => { sizeTrack(); measure(); }, 150);
    };
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('load', () => { sizeTrack(); measure(); });
    // re-measure once images/fonts settle layout above the track
    setTimeout(() => { sizeTrack(); measure(); }, 600);
  };

  // Size the track + place snap points immediately (independent of video metadata).
  sizeTrack();
  measure();

  if (video.readyState >= 1) start();
  else video.addEventListener('loadedmetadata', start, { once: true });
}
