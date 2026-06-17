/* ============================================================
   REVAI — Hero particle / data field  (experiment)

   A bespoke, dependency-free canvas field for the homepage hero.
   Reads as a calm "AI / data atmosphere": soft violet points
   drifting slowly, joined by faint links, with a gentle parallax
   and a very subtle mouse pull. It lives BEHIND the hero content
   and stays deliberately subordinate to the headline.

   Why hand-rolled instead of tsParticles: the site ships zero
   runtime dependencies and a bespoke-everything ethos; this engine
   is a few KB, keeps full control of the premium look, and meets
   the "keep page load fast / avoid heavy deps" requirement.

   ── Everything tunable lives in PARTICLE_CONFIG below. ──
   It manages its own rAF, reduced-motion, resize, off-screen and
   tab-hidden pausing; the caller just hands it a <canvas>.
   ============================================================ */

/** All look & feel knobs. Safe to tune; override per-call via initParticles(canvas, {...}). */
export const PARTICLE_CONFIG = {
  // — Density — count scales with hero area, capped per device class.
  countDesktop: 72,        // upper cap on larger screens
  countMobile: 30,         // upper cap on phones (lighter = smoother)
  countMin: 14,            // never drop below this
  areaPerParticle: 13500,  // 1 particle per this many CSS px² (drives spacing)

  // — Color (RGB triplets, matched to the brand violet tokens) —
  colorNear: '124, 58, 237',   // violet-500 — closer / brighter points
  colorFar:  '157, 107, 255',  // violet-400 — distant points
  colorLine: '124, 58, 237',   // connection lines

  // — Opacity (0–1) —
  particleOpacity: 0.55,   // peak dot alpha (then scaled by depth)
  lineOpacity: 0.16,       // peak link alpha (then scaled by closeness/depth)

  // — Size (CSS px, scaled by depth) —
  sizeMin: 0.7,
  sizeMax: 2.6,
  glowScale: 3.4,          // soft halo radius = core size × this

  // — Motion —
  speed: 0.20,             // base drift, CSS px / frame @60fps — slow & calm
  linkDistance: 134,       // px below which two points connect

  // — Mouse (very subtle; auto-disabled on touch/mobile) —
  mouseRadius: 175,        // px radius of cursor influence
  mouseStrength: 0.5,      // gentle pull toward cursor (0 disables)
  parallax: 16,            // px the whole field drifts with the cursor (depth-scaled)

  // — Responsive / behaviour —
  mobileBreakpoint: 768,   // ≤ this width (px) uses the mobile cap & disables mouse
  maxDPR: 2,               // cap device-pixel-ratio for fill-rate on retina
  reducedMotion: 'static', // 'static' = one frozen frame · 'hidden' = paint nothing
};

const TAU = Math.PI * 2;
const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);

/**
 * Start a particle field on `canvas`. Returns a controller with `destroy()`.
 * The field is self-contained: it sizes itself to the canvas box, respects
 * prefers-reduced-motion, and pauses when off-screen or the tab is hidden.
 */
export function initParticles(canvas, options = {}) {
  if (!canvas || !canvas.getContext) return { destroy() {} };
  const ctx = canvas.getContext('2d');
  if (!ctx) return { destroy() {} };

  const cfg = { ...PARTICLE_CONFIG, ...options };
  const prefersReduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Two pre-rendered soft sprites (near/far tone). drawImage of a cached
  // gradient is far cheaper per frame than building a radial gradient inline.
  const sprites = [makeGlow(cfg.colorNear), makeGlow(cfg.colorFar)];

  let w = 0, h = 0, dpr = 1;
  let particles = [];
  let raf = 0, last = 0;
  let running = false, inView = true, pageVisible = true;

  // Cursor: x/y in canvas CSS px; nx/ny normalised −1..1 for parallax.
  const mouse = { x: -1e4, y: -1e4, nx: 0, ny: 0, active: false };
  const view = { x: 0, y: 0 };  // smoothed parallax offset
  let bounds = null;            // cached canvas rect for cursor math

  const isMobile = () => innerWidth <= cfg.mobileBreakpoint;

  function makeGlow(rgb) {
    const S = 64;
    const c = document.createElement('canvas');
    c.width = c.height = S;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
    grad.addColorStop(0,    `rgba(${rgb}, 0.95)`);
    grad.addColorStop(0.35, `rgba(${rgb}, 0.45)`);
    grad.addColorStop(1,    `rgba(${rgb}, 0)`);
    g.fillStyle = grad;
    g.fillRect(0, 0, S, S);
    return c;
  }

  function targetCount() {
    const cap = isMobile() ? cfg.countMobile : cfg.countDesktop;
    const byArea = Math.round((w * h) / cfg.areaPerParticle);
    return clamp(byArea, cfg.countMin, cap);
  }

  function spawn() {
    const depth = Math.random();                    // 0 = far · 1 = near
    const ang = Math.random() * TAU;
    const sp = cfg.speed * (0.45 + depth * 0.85);   // nearer points drift a touch faster
    const near = Math.random() < 0.5;
    return {
      x: Math.random() * w,
      y: Math.random() * h,
      bx: Math.cos(ang) * sp, by: Math.sin(ang) * sp, // constant base drift
      vx: 0, vy: 0,                                   // transient (mouse) velocity
      depth,
      size: cfg.sizeMin + (cfg.sizeMax - cfg.sizeMin) * depth,
      alpha: cfg.particleOpacity * (0.35 + depth * 0.65),
      sprite: near ? 0 : 1,
      core: `rgb(${near ? cfg.colorNear : cfg.colorFar})`,
    };
  }

  function build(n) {
    particles = new Array(n);
    for (let i = 0; i < n; i++) particles[i] = spawn();
  }

  function measure() {
    bounds = canvas.getBoundingClientRect();
    return bounds;
  }

  function resize() {
    const rect = measure();
    const nw = Math.max(1, rect.width);
    const nh = Math.max(1, rect.height);
    dpr = Math.min(cfg.maxDPR, devicePixelRatio || 1);

    // Keep the field steady across resizes by rescaling points into the new box
    // (no jarring teleport / re-randomise while the user drags the window).
    if (w && h && particles.length) {
      const sx = nw / w, sy = nh / h;
      for (const p of particles) { p.x *= sx; p.y *= sy; }
    }
    w = nw; h = nh;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); // draw in CSS px regardless of DPR

    const want = targetCount();
    if (particles.length !== want) build(want);

    draw(); // always leave a frame painted (first paint / paused / reduced-motion)
  }

  function step(dt) {
    // Ease the whole field toward the cursor-driven parallax target.
    const tx = mouse.active ? mouse.nx * cfg.parallax : 0;
    const ty = mouse.active ? mouse.ny * cfg.parallax : 0;
    view.x += (tx - view.x) * 0.04;
    view.y += (ty - view.y) * 0.04;

    const r = cfg.mouseRadius, r2 = r * r;
    for (const p of particles) {
      p.x += (p.bx + p.vx) * dt;
      p.y += (p.by + p.vy) * dt;

      if (mouse.active && cfg.mouseStrength) {
        const dx = mouse.x - p.x, dy = mouse.y - p.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < r2) {
          const d = Math.sqrt(d2) || 1;
          const f = (1 - d / r) * cfg.mouseStrength * 0.05;
          p.vx += (dx / d) * f;
          p.vy += (dy / d) * f;
        }
      }
      p.vx *= 0.93; p.vy *= 0.93; // relax mouse impulse back to the calm base drift

      const m = 50; // wrap with a margin so points fade in/out past the masked edge
      if (p.x < -m) p.x = w + m; else if (p.x > w + m) p.x = -m;
      if (p.y < -m) p.y = h + m; else if (p.y > h + m) p.y = -m;
    }
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const ox = view.x, oy = view.y;

    // Connection lines first (beneath the points). Keep one strokeStyle and
    // vary globalAlpha per link — cheaper than re-parsing an rgba() string.
    ctx.strokeStyle = `rgb(${cfg.colorLine})`;
    ctx.lineWidth = 1;
    const ld = cfg.linkDistance, ld2 = ld * ld;
    for (let i = 0; i < particles.length; i++) {
      const a = particles[i];
      const ax = a.x + ox * a.depth, ay = a.y + oy * a.depth;
      for (let j = i + 1; j < particles.length; j++) {
        const b = particles[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < ld2) {
          const d = Math.sqrt(d2);
          ctx.globalAlpha = (1 - d / ld) * cfg.lineOpacity * (0.45 + (a.depth + b.depth) * 0.275);
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(b.x + ox * b.depth, b.y + oy * b.depth);
          ctx.stroke();
        }
      }
    }

    // Points: soft halo sprite + a small crisp core so they read as defined dots.
    for (const p of particles) {
      const px = p.x + ox * p.depth, py = p.y + oy * p.depth;
      const gr = p.size * cfg.glowScale;
      ctx.globalAlpha = p.alpha;
      ctx.drawImage(sprites[p.sprite], px - gr, py - gr, gr * 2, gr * 2);
      ctx.globalAlpha = Math.min(1, p.alpha * 1.15);
      ctx.fillStyle = p.core;
      ctx.beginPath();
      ctx.arc(px, py, Math.max(0.6, p.size * 0.55), 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function frame(now) {
    raf = requestAnimationFrame(frame);
    const dt = clamp((now - last) / 16.667, 0.4, 2.4); // frame-rate independent, clamped
    last = now;
    step(dt);
    draw();
  }

  function start() {
    if (running || prefersReduced || !inView || !pageVisible) return;
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    running = false;
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
  }

  // — Listeners (debounced / passive; never touch layout state per frame) —
  let resizeT = 0;
  const onResize = () => { clearTimeout(resizeT); resizeT = setTimeout(resize, 150); };
  const onScroll = () => { bounds = null; }; // invalidate cached rect; re-measured on next move
  const onMove = (e) => {
    if (isMobile() || (!cfg.mouseStrength && !cfg.parallax)) return;
    const b = bounds || measure();
    const x = e.clientX - b.left, y = e.clientY - b.top;
    mouse.x = x; mouse.y = y;
    mouse.nx = clamp((x / w) * 2 - 1, -1, 1);
    mouse.ny = clamp((y / h) * 2 - 1, -1, 1);
    mouse.active = true;
  };
  const onLeave = () => { mouse.active = false; };
  const onVisibility = () => {
    pageVisible = document.visibilityState !== 'hidden';
    if (pageVisible) start(); else stop();
  };

  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((es) => { inView = es[0].isIntersecting; if (inView) start(); else stop(); }, { threshold: 0 })
    : null;
  const ro = 'ResizeObserver' in window ? new ResizeObserver(onResize) : null;

  // — Boot —
  resize(); // synchronous first paint (so there's never a blank flash)
  if (prefersReduced) {
    if (cfg.reducedMotion === 'hidden') ctx.clearRect(0, 0, w, h);
    // else keep the static frame already painted by resize() — a calm, frozen field.
  } else {
    addEventListener('resize', onResize, { passive: true });
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('visibilitychange', onVisibility);
    if (ro) ro.observe(canvas);
    if (io) io.observe(canvas); else start();
  }

  return {
    config: cfg,
    destroy() {
      stop();
      clearTimeout(resizeT);
      removeEventListener('resize', onResize);
      removeEventListener('scroll', onScroll);
      removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      if (io) io.disconnect();
      if (ro) ro.disconnect();
    },
  };
}
