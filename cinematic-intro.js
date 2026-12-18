/* ==========================================================================
   InternAbroad — Cinematic Particle, Paper Plane & Portal Intro
   1. Thousands of particles coalesce to spell "INTERNABROAD"
   2. Tagline letters shimmer in, then fade cleanly during the finish
   3. Origami paper plane draws a glowing flight path into the center
   4. Screen opens like a glowing portal onto the live homepage
   ========================================================================== */

(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const overlay = document.getElementById('cinematicIntro');
  const canvas = document.getElementById('cinematicIntroCanvas');
  const taglineEl = document.getElementById('cinematicTagline');
  const portalRing = document.getElementById('cinematicPortalRing');
  const skipBtn = document.getElementById('cinematicSkipBtn');

  if (!overlay || !canvas || reducedMotion) {
    if (overlay) overlay.remove();
    if (portalRing) portalRing.remove();
    if (skipBtn) skipBtn.remove();
    document.body.classList.remove('intro-active');
    return;
  }

  const ctx = canvas.getContext('2d');
  const TAGLINE_TEXT = 'GLOBAL INTERNSHIPS · 14+ DESTINATIONS';

  // Split tagline into per-letter spans for crisp staggered fade
  const charSpans = [];
  for (const ch of TAGLINE_TEXT) {
    const span = document.createElement('span');
    span.className = 'intro-char';
    span.textContent = ch === ' ' ? '\u00A0' : ch;
    taglineEl.appendChild(span);
    charSpans.push(span);
  }

  let width = 0;
  let height = 0;
  let dpr = 1;
  let particles = [];
  let ambientMotes = [];
  let trailSparks = [];
  let flightPoints = [];
  let startTime = null;
  let finished = false;
  let rafId = null;

  const TIMING = {
    PARTICLE_END: 1850,
    TAGLINE_IN_START: 1350,
    TAGLINE_IN_END: 2250,
    PLANE_START: 1650,
    PLANE_END: 3280,
    TAGLINE_OUT_START: 2950,
    PORTAL_START: 3260,
    PORTAL_END: 4520
  };

  const PALETTE = [
    '#ffffff',
    '#ffffff',
    '#fde68a',
    '#fb923c',
    '#f97316',
    '#93c5fd'
  ];

  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
  const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  function setupCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // Sample thousands of particles that spell "INTERNABROAD"
  function buildParticles() {
    const off = document.createElement('canvas');
    off.width = width;
    off.height = height;
    const octx = off.getContext('2d');

    const fontSize = Math.max(36, Math.min(width * 0.105, 118));
    octx.clearRect(0, 0, width, height);
    octx.fillStyle = '#ffffff';
    octx.font = `800 ${fontSize}px Poppins, Manrope, sans-serif`;
    octx.textAlign = 'center';
    octx.textBaseline = 'middle';
    octx.fillText('INTERNABROAD', width / 2, height * 0.45);

    const imgData = octx.getImageData(0, 0, width, height).data;
    const step = Math.max(3, Math.round(Math.min(width, 1440) / 310));
    particles = [];

    for (let y = 0; y < height; y += step) {
      for (let x = 0; x < width; x += step) {
        const alpha = imgData[(y * width + x) * 4 + 3];
        if (alpha > 140) {
          const angle = Math.random() * Math.PI * 2;
          const dist = Math.max(width, height) * (0.35 + Math.random() * 0.55);
          const color = PALETTE[Math.floor(Math.random() * PALETTE.length)];
          particles.push({
            tx: x + (Math.random() - 0.5) * 1.1,
            ty: y + (Math.random() - 0.5) * 1.1,
            sx: width / 2 + Math.cos(angle) * dist,
            sy: height * 0.45 + Math.sin(angle) * dist,
            swirl: (Math.random() - 0.5) * 2.2,
            delay: Math.random() * 0.24,
            size: 1.15 + Math.random() * 1.45,
            color,
            twinklePhase: Math.random() * Math.PI * 2
          });
        }
      }
    }

    // Add background depth motes for subtle spatial richness
    ambientMotes = Array.from({ length: 65 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -0.15 - Math.random() * 0.3,
      r: 0.8 + Math.random() * 1.6,
      alpha: 0.18 + Math.random() * 0.42
    }));
  }

  // Sweeping flight path for the origami paper plane (lower-left -> high arc -> center portal core)
  function sampleFlightPath(t) {
    const p0 = { x: width * 0.06, y: height * 0.78 };
    const p1 = { x: width * 0.22, y: height * 0.14 };
    const p2 = { x: width * 0.88, y: height * 0.20 };
    const p3 = { x: width * 0.50, y: height * 0.47 };

    const u = 1 - t;
    const x = u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x;
    const y = u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y;

    const dx =
      3 * u * u * (p1.x - p0.x) +
      6 * u * t * (p2.x - p1.x) +
      3 * t * t * (p3.x - p2.x);
    const dy =
      3 * u * u * (p1.y - p0.y) +
      6 * u * t * (p2.y - p1.y) +
      3 * t * t * (p3.y - p2.y);

    return { x, y, angle: Math.atan2(dy, dx) };
  }

  function drawPaperPlane(x, y, angle, scale, alpha) {
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale);
    ctx.globalAlpha = alpha;

    // Soft glow around the plane
    ctx.shadowColor = 'rgba(251, 146, 60, 0.9)';
    ctx.shadowBlur = 22;

    // Upper wing
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(24, 0);
    ctx.lineTo(-18, -14);
    ctx.lineTo(-10, -1);
    ctx.closePath();
    ctx.fill();

    // Inner fold shadow
    ctx.fillStyle = '#fde68a';
    ctx.beginPath();
    ctx.moveTo(24, 0);
    ctx.lineTo(-10, -1);
    ctx.lineTo(-14, 5);
    ctx.closePath();
    ctx.fill();

    // Lower wing
    ctx.fillStyle = '#fed7aa';
    ctx.beginPath();
    ctx.moveTo(24, 0);
    ctx.lineTo(-14, 5);
    ctx.lineTo(-18, 13);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  function drawFlightTrail(points, fadeOut) {
    if (points.length < 2 || fadeOut <= 0.01) return;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Outer warm orange glow ribbon
    ctx.strokeStyle = `rgba(249, 115, 22, ${0.42 * fadeOut})`;
    ctx.lineWidth = 12;
    ctx.shadowColor = 'rgba(249, 115, 22, 0.85)';
    ctx.shadowBlur = 24;
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(points[i].x, points[i].y);
    }
    ctx.stroke();

    // Inner golden-white core
    ctx.shadowBlur = 10;
    ctx.shadowColor = 'rgba(255, 255, 255, 0.9)';
    ctx.strokeStyle = `rgba(255, 247, 237, ${0.95 * fadeOut})`;
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.restore();
  }

  function updateTagline(elapsed) {
    const n = charSpans.length;
    if (elapsed >= TIMING.TAGLINE_IN_START && elapsed < TIMING.TAGLINE_OUT_START) {
      const p = clamp01((elapsed - TIMING.TAGLINE_IN_START) / (TIMING.TAGLINE_IN_END - TIMING.TAGLINE_IN_START));
      const visibleCount = Math.floor(p * n);
      for (let i = 0; i <= visibleCount && i < n; i++) {
        charSpans[i].classList.add('is-in');
      }
    } else if (elapsed >= TIMING.TAGLINE_OUT_START) {
      const pOut = clamp01((elapsed - TIMING.TAGLINE_OUT_START) / 360);
      const outCount = Math.floor(pOut * n);
      for (let i = 0; i <= outCount && i < n; i++) {
        charSpans[i].classList.add('is-out');
      }
    }
  }

  function cleanupIntro() {
    if (finished) return;
    finished = true;
    if (rafId) cancelAnimationFrame(rafId);
    document.body.classList.remove('intro-active', 'intro-revealing');
    overlay.remove();
    portalRing.remove();
    skipBtn.remove();
  }

  function frame(timestamp) {
    if (finished) return;
    if (!startTime) startTime = timestamp;
    const elapsed = timestamp - startTime;

    ctx.clearRect(0, 0, width, height);

    // 1. Ambient depth motes
    for (const m of ambientMotes) {
      m.x += m.vx;
      m.y += m.vy;
      if (m.y < -10) m.y = height + 10;
      ctx.fillStyle = `rgba(255, 255, 255, ${m.alpha})`;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Coalescing word particles ("INTERNABROAD")
    const particleGlobalT = clamp01(elapsed / TIMING.PARTICLE_END);
    const portalFade = elapsed >= TIMING.PORTAL_START
      ? 1 - clamp01((elapsed - TIMING.PORTAL_START) / 480)
      : 1;

    if (portalFade > 0.01) {
      for (const p of particles) {
        const localT = clamp01((particleGlobalT - p.delay) / (1 - p.delay));
        const eased = easeOutCubic(localT);
        const swirlOffset = (1 - eased) * p.swirl * 95;
        const x = p.sx + (p.tx - p.sx) * eased + Math.cos(localT * 6 + p.twinklePhase) * swirlOffset * 0.25;
        const y = p.sy + (p.ty - p.sy) * eased + Math.sin(localT * 6 + p.twinklePhase) * swirlOffset * 0.25;
        const shimmer = 0.78 + 0.22 * Math.sin(elapsed * 0.005 + p.twinklePhase);

        ctx.globalAlpha = Math.min(1, localT * 1.4) * shimmer * portalFade;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    // 3. Tagline letter reveal & fade-out
    updateTagline(elapsed);

    // 4. Origami Paper Plane + Glowing Flight Path
    if (elapsed >= TIMING.PLANE_START) {
      const planeT = clamp01((elapsed - TIMING.PLANE_START) / (TIMING.PLANE_END - TIMING.PLANE_START));
      const easedPlane = easeInOutCubic(planeT);
      const pos = sampleFlightPath(easedPlane);

      if (planeT < 1) {
        flightPoints.push({ x: pos.x, y: pos.y });
        // Emit glowing stardust sparks behind plane
        for (let s = 0; s < 2; s++) {
          trailSparks.push({
            x: pos.x + (Math.random() - 0.5) * 8,
            y: pos.y + (Math.random() - 0.5) * 8,
            vx: (Math.random() - 0.5) * 1.4,
            vy: (Math.random() - 0.5) * 1.4,
            life: 1,
            r: 1.2 + Math.random() * 2
          });
        }
      }

      const trailFade = elapsed >= TIMING.PORTAL_START
        ? 1 - clamp01((elapsed - TIMING.PORTAL_START) / 520)
        : 1;

      drawFlightTrail(flightPoints, trailFade);

      // Update & draw sparks
      for (let i = trailSparks.length - 1; i >= 0; i--) {
        const sp = trailSparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.life -= 0.028;
        if (sp.life <= 0) {
          trailSparks.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(253, 224, 71, ${sp.life * trailFade})`;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
        ctx.fill();
      }

      const planeAlpha = planeT < 0.94 ? 1 : 1 - (planeT - 0.94) / 0.06;
      drawPaperPlane(pos.x, pos.y, pos.angle, 1.08, planeAlpha * trailFade);
    }

    // 5. Portal Reveal opening onto live index.html
    if (elapsed >= TIMING.PORTAL_START) {
      document.body.classList.add('intro-revealing');
      const portalT = clamp01((elapsed - TIMING.PORTAL_START) / (TIMING.PORTAL_END - TIMING.PORTAL_START));
      const easedPortal = easeInOutCubic(portalT);
      const radiusVmax = easedPortal * 115;

      const maskVal = `radial-gradient(circle at 50% 50%, transparent ${radiusVmax.toFixed(2)}vmax, black ${(radiusVmax + 0.5).toFixed(2)}vmax)`;
      overlay.style.webkitMaskImage = maskVal;
      overlay.style.maskImage = maskVal;

      const diameter = `${(radiusVmax * 2).toFixed(2)}vmax`;
      portalRing.style.width = diameter;
      portalRing.style.height = diameter;
      portalRing.style.opacity = portalT < 0.85 ? '1' : String(1 - (portalT - 0.85) / 0.15);

      if (portalT >= 1) {
        cleanupIntro();
        return;
      }
    }

    rafId = requestAnimationFrame(frame);
  }

  skipBtn.addEventListener('click', cleanupIntro);
  window.addEventListener('resize', () => {
    if (!finished && (!startTime || performance.now() - startTime < 600)) {
      setupCanvas();
      buildParticles();
    }
  });

  function startIntro() {
    if (rafId || finished) return;
    setupCanvas();
    buildParticles();
    rafId = requestAnimationFrame(frame);
  }

  if (document.fonts && document.fonts.ready) {
    Promise.race([
      document.fonts.load('800 72px Poppins'),
      new Promise((resolve) => setTimeout(resolve, 260))
    ]).then(startIntro).catch(startIntro);
  } else {
    startIntro();
  }
})();
