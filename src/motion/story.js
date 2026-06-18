/**
 * Scroll-scrubbed chaos-to-order story (one pinned visual for all 5 scenes).
 *
 * A single rAF loop drives the visual from the pin progress while five glass panels
 * fade through in sequence. Nothing here triggers a framework re-render — the loop
 * writes straight to element refs each frame, and a lerp keeps the scrub buttery.
 *
 * Two rendering backends, chosen by engine:
 *   • Default (desktop, Android, …): scrub a paused <video>. The clip is encoded
 *     all-keyframe so every fastSeek/currentTime lands instantly with no decode lag.
 *   • iOS/WebKit: WebKit does NOT repaint a paused, programmatically seeked inline
 *     <video>, so on iPhone/iPad we hide the video and draw a pre-extracted JPEG frame
 *     sequence onto a <canvas> instead (decode-free, buttery, identical look). The
 *     video path is left completely untouched on every other engine.
 *
 * Track heights are set in px so the scroll range never depends on dynamic-viewport
 * units. Honors reduced motion (CSS swaps in a stacked fallback).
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

  // --- rAF scrub loop (shared by both backends) ---
  let smooth = 0;
  // track.rect.top is 0 when the pin begins and -range when it ends.
  const targetProgress = () => Math.min(1, Math.max(0, -track.getBoundingClientRect().top / range));

  // renderVisual(progress) is installed by whichever backend starts.
  let renderVisual = () => {};
  const apply = (p) => {
    renderVisual(p);
    updatePanels(p);
  };

  const tick = () => {
    requestAnimationFrame(tick);
    const target = targetProgress();
    if (Math.abs(target - smooth) < 0.0002) return; // idle frames are near-free
    // Snappy follow (both backends settle instantly, so we can track scroll closely)
    smooth += (target - smooth) * 0.2;
    if (Math.abs(target - smooth) < 0.0008) smooth = target;
    apply(smooth);
  };

  const beginLoop = () => {
    sizeTrack();
    measure();
    apply(0);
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

  // Size the track + place snap points immediately (independent of media readiness).
  sizeTrack();
  measure();

  // ========================= video backend (default) =========================
  let dur = 0;
  const seek = (p) => {
    const t = Math.min(p * dur, dur - 0.05);
    try {
      if (typeof video.fastSeek === 'function') video.fastSeek(t);
      else video.currentTime = t;
    } catch {}
  };
  const startVideo = () => {
    dur = video.duration;
    if (!dur || Number.isNaN(dur)) return;
    try { video.pause(); } catch {}
    renderVisual = seek;
    beginLoop();
  };

  // ===================== canvas frame-sequence backend (iOS) =====================
  const FRAMES = 145;
  const frameUrl = (i) => `/story/frames/frame-${String(i + 1).padStart(3, '0')}.jpg`;
  const startCanvas = () => {
    const canvas = document.getElementById('storyCanvas');
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) { startVideo(); return; } // safety: fall back to video

    // Stop the (now-unused) ~8 MB video from downloading, and hand the stage to the canvas.
    try {
      video.removeAttribute('src');
      video.querySelector('source')?.remove();
      video.load();
    } catch {}
    video.style.display = 'none';
    canvas.style.display = 'block';

    const frames = new Array(FRAMES);
    let firstReady = false;

    // device-pixel-accurate backing store (capped so huge DPRs don't bloat the buffer)
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    const sizeCanvas = () => {
      const r = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.round(r.width * dpr));
      const h = Math.max(1, Math.round(r.height * dpr));
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    };

    // nearest decoded frame around idx, so a partial preload still scrubs (no blanks)
    const pick = (idx) => {
      const ok = (f) => f && f.complete && f.naturalWidth;
      if (ok(frames[idx])) return frames[idx];
      for (let d = 1; d < FRAMES; d++) {
        if (ok(frames[idx - d])) return frames[idx - d];
        if (ok(frames[idx + d])) return frames[idx + d];
      }
      return null;
    };

    // replicate object-fit:contain + object-position (50% x; 23% y on phones, 50% on wider)
    const draw = (img) => {
      const cw = canvas.width, ch = canvas.height;
      const s = Math.min(cw / img.naturalWidth, ch / img.naturalHeight);
      const dw = img.naturalWidth * s, dh = img.naturalHeight * s;
      const oy = window.innerWidth <= 760 ? 0.23 : 0.5;
      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, (cw - dw) * 0.5, (ch - dh) * oy, dw, dh);
    };

    const drawAt = (p) => {
      const idx = Math.max(0, Math.min(FRAMES - 1, Math.round(p * (FRAMES - 1))));
      const img = pick(idx);
      if (img) draw(img);
    };

    renderVisual = drawAt;
    sizeCanvas();

    // keep the backing store + current frame correct across rotation/resize
    let crt;
    window.addEventListener('resize', () => {
      clearTimeout(crt);
      crt = setTimeout(() => { sizeCanvas(); drawAt(smooth); }, 150);
    }, { passive: true });

    // Preload frames. The first to arrive paints immediately (no blank gap); since the
    // rAF loop early-returns while idle, redraw manually as the on-screen frame loads.
    for (let i = 0; i < FRAMES; i++) {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        if (!firstReady) { firstReady = true; sizeCanvas(); drawAt(smooth); }
        else if (Math.round(smooth * (FRAMES - 1)) === i) drawAt(smooth);
      };
      img.src = frameUrl(i);
      frames[i] = img;
    }

    beginLoop();
  };

  // ----- pick a backend: iOS/WebKit gets the canvas, everything else keeps the video -----
  const ua = navigator.userAgent || '';
  const isIOS =
    /iP(hone|ad|od)/.test(ua) ||
    (navigator.platform === 'MacIntel' && (navigator.maxTouchPoints || 0) > 1); // iPadOS 13+ poses as Mac
  // QA escape hatch: append ?storycanvas to force the canvas path on any device.
  const useCanvas = isIOS || /[?&]storycanvas\b/.test(location.search);

  if (useCanvas) {
    startCanvas();
  } else if (video.readyState >= 1) {
    startVideo();
  } else {
    video.addEventListener('loadedmetadata', startVideo, { once: true });
  }
}
