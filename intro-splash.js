/* InternAbroads Dynamic Cinematic Intro:
   - Glowing global flight-network backdrop & inward particle convergence
   - Crisp frosted-glass brand emblem showcasing images/logo.png
   - Staggered spring tagline letters + origami paper plane drawing a glowing flight path
   - Radial glowing portal reveal opening directly onto the live homepage
   Test anytime by adding ?splash to the URL (e.g. index.html?splash). */
(function () {
  'use strict';

  var CONFIG = {
    logo: 'images/logo.png',
    logoAlt: 'InternAbroads — Global Internship Opportunities',
    tagline: 'Global Internship Opportunities',
    accent: 'Internship',
    homeOnly: true,
    oncePerSession: true,
    sessionKey: 'ia-splash-v2',
    durationMs: 3850,
    portalStartMs: 2800
  };

  var force = /[?&]splash\b/.test(location.search);
  var file = location.pathname.split('/').pop();
  if (!force && CONFIG.homeOnly && file !== '' && file !== 'index.html') return;
  if (!force && window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  try {
    if (!force && CONFIG.oncePerSession && sessionStorage.getItem(CONFIG.sessionKey)) return;
    sessionStorage.setItem(CONFIG.sessionKey, '1');
  } catch (e) {}

  var root = document.documentElement;
  var style = document.createElement('style');
  style.textContent =
    'html.ia-lock{overflow:hidden}' +
    '#ia-splash{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:24px;' +
      'background:radial-gradient(ellipse 70% 60% at 50% 44%,rgba(37,99,235,.32),transparent 65%),' +
      'radial-gradient(ellipse 45% 40% at 50% 56%,rgba(249,115,22,.18),transparent 70%),' +
      'linear-gradient(160deg,#0B2A6B 0%,#081B47 55%,#040D22 100%);overflow:hidden;will-change:mask-image,-webkit-mask-image,opacity}' +
    '#ia-splash-map{position:absolute;inset:0;background:url("assets/images/world-map-dots.svg") center 48%/min(1260px,95%) auto no-repeat;' +
      'filter:brightness(0) invert(1);opacity:.1;animation:ia-map-pulse 3.6s ease-in-out infinite;pointer-events:none}' +
    '#ia-splash-canvas{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}' +
    '.ia-s-box{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;text-align:center;max-width:100%;transition:transform .65s cubic-bezier(.22,1,.36,1),opacity .45s ease}' +
    '#ia-splash.portal .ia-s-box{transform:scale(.92);opacity:0}' +
    '.ia-s-emblem{position:relative;padding:22px 34px;border-radius:26px;background:rgba(255,255,255,.97);' +
      'box-shadow:0 24px 70px rgba(3,9,25,.6),0 0 60px rgba(249,115,22,.28),inset 0 0 0 1px rgba(255,255,255,.9);' +
      'opacity:0;transform:translateY(34px) scale(.86);animation:ia-emblem-in .95s cubic-bezier(.2,.9,.3,1.18) .42s forwards}' +
    '.ia-s-emblem::after{content:"";position:absolute;inset:-2px;border-radius:28px;z-index:-1;' +
      'background:linear-gradient(135deg,rgba(249,115,22,.7),rgba(59,130,246,.55),rgba(253,224,71,.7));filter:blur(12px);opacity:.65}' +
    '.ia-s-logo{display:block;width:min(330px,68vw);height:auto}' +
    '.ia-s-tag{display:flex;flex-wrap:wrap;justify-content:center;gap:.35em 1.05em;margin-top:26px;' +
      'font:700 clamp(.74rem,2.3vw,1rem)/1.2 Poppins,"Segoe UI",system-ui,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:rgba(255,255,255,.92);' +
      'text-shadow:0 4px 20px rgba(0,0,0,.45)}' +
    '.ia-s-word{display:inline-flex}.ia-s-word.acc{color:#FB923C}' +
    '.ia-s-ch{display:inline-block;opacity:0;transform:translateY(14px) scale(.85);filter:blur(4px);' +
      'animation:ia-letter-in .55s cubic-bezier(.2,.9,.3,1.2) forwards}' +
    '.ia-s-bar{width:min(240px,54vw);height:3px;margin-top:22px;overflow:hidden;border-radius:99px;background:rgba(255,255,255,.14)}' +
    '.ia-s-bar i{display:block;width:100%;height:100%;border-radius:99px;background:linear-gradient(90deg,#60A5FA,#FDE047,#F97316);' +
      'transform:scaleX(0);transform-origin:left;animation:ia-fill 2.45s cubic-bezier(.22,1,.36,1) .25s forwards}' +
    '#ia-portal-ring{position:fixed;top:50%;left:50%;width:0;height:0;border-radius:50%;transform:translate(-50%,-50%);' +
      'z-index:2147483001;pointer-events:none;opacity:0;border:3px solid rgba(255,255,255,.95);' +
      'box-shadow:0 0 32px 6px rgba(249,115,22,.85),0 0 70px 18px rgba(59,130,246,.55),inset 0 0 26px 4px rgba(253,224,71,.7)}' +
    '.ia-s-skip{position:fixed;right:20px;bottom:20px;z-index:2147483002;padding:8px 16px;border:1px solid rgba(255,255,255,.25);' +
      'border-radius:999px;background:rgba(8,22,56,.62);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);' +
      'color:rgba(255,255,255,.88);font:700 .78rem system-ui,sans-serif;letter-spacing:.05em;cursor:pointer;opacity:0;animation:ia-fade-in .4s ease .45s forwards}' +
    '.ia-s-skip:hover{background:#F97316;border-color:rgba(255,255,255,.6);color:#fff}' +
    '@keyframes ia-emblem-in{0%{opacity:0;transform:translateY(34px) scale(.86)}65%{opacity:1;transform:translateY(-4px) scale(1.02)}100%{opacity:1;transform:none}}' +
    '@keyframes ia-letter-in{to{opacity:1;transform:none;filter:blur(0)}}' +
    '@keyframes ia-fill{to{transform:scaleX(1)}}' +
    '@keyframes ia-fade-in{to{opacity:1}}' +
    '@keyframes ia-map-pulse{0%,100%{opacity:.08}50%{opacity:.15}}';
  root.appendChild(style);

  var splash = document.createElement('div');
  splash.id = 'ia-splash';
  splash.setAttribute('role', 'presentation');

  var mapBg = document.createElement('div');
  mapBg.id = 'ia-splash-map';
  splash.appendChild(mapBg);

  var canvas = document.createElement('canvas');
  canvas.id = 'ia-splash-canvas';
  splash.appendChild(canvas);

  var box = document.createElement('div');
  box.className = 'ia-s-box';

  var emblem = document.createElement('div');
  emblem.className = 'ia-s-emblem';
  var img = document.createElement('img');
  img.className = 'ia-s-logo';
  img.src = CONFIG.logo;
  img.alt = CONFIG.logoAlt;
  img.decoding = 'async';
  emblem.appendChild(img);
  box.appendChild(emblem);

  var n = 0;
  if (CONFIG.tagline) {
    var tag = document.createElement('div');
    tag.className = 'ia-s-tag';
    tag.setAttribute('aria-hidden', 'true');
    CONFIG.tagline.split(' ').forEach(function (word) {
      var w = document.createElement('span');
      w.className = 'ia-s-word' + (word === CONFIG.accent ? ' acc' : '');
      word.split('').forEach(function (c) {
        var s = document.createElement('span');
        s.className = 'ia-s-ch';
        s.textContent = c;
        s.style.animationDelay = (0.85 + n * 0.026) + 's';
        n++;
        w.appendChild(s);
      });
      tag.appendChild(w);
    });
    box.appendChild(tag);
  }

  var bar = document.createElement('div');
  bar.className = 'ia-s-bar';
  bar.innerHTML = '<i></i>';
  box.appendChild(bar);
  splash.appendChild(box);

  var portalRing = document.createElement('div');
  portalRing.id = 'ia-portal-ring';
  portalRing.setAttribute('aria-hidden', 'true');

  var skip = document.createElement('button');
  skip.type = 'button';
  skip.className = 'ia-s-skip';
  skip.textContent = 'Skip intro →';

  root.classList.add('ia-lock');
  root.appendChild(splash);
  root.appendChild(portalRing);
  root.appendChild(skip);

  /* ---- Canvas: Converging Particles + Global Hubs + Paper Plane Flight Path ---- */
  var ctx = canvas.getContext('2d');
  var width = 0;
  var height = 0;
  var dpr = 1;
  var particles = [];
  var sparks = [];
  var trail = [];
  var closed = false;
  var rafId = null;
  var startTime = null;

  var PALETTE = ['#ffffff', '#fde68a', '#fb923c', '#f97316', '#93c5fd'];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initParticles() {
    particles = [];
    for (var i = 0; i < 240; i++) {
      var angle = Math.random() * Math.PI * 2;
      var startR = Math.max(width, height) * (0.38 + Math.random() * 0.45);
      var targetR = 60 + Math.random() * 140;
      particles.push({
        sx: width / 2 + Math.cos(angle) * startR,
        sy: height / 2 + Math.sin(angle) * startR,
        tx: width / 2 + Math.cos(angle + 0.65) * targetR,
        ty: height / 2 + Math.sin(angle + 0.65) * (targetR * 0.56),
        size: 1.2 + Math.random() * 2.1,
        color: PALETTE[i % PALETTE.length],
        delay: Math.random() * 0.25,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function clamp01(v) { return Math.max(0, Math.min(1, v)); }
  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
  function easeInOutCubic(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  function samplePlane(t) {
    var p0 = { x: width * 0.08, y: height * 0.78 };
    var p1 = { x: width * 0.18, y: height * 0.15 };
    var p2 = { x: width * 0.86, y: height * 0.18 };
    var p3 = { x: width * 0.50, y: height * 0.50 };
    var u = 1 - t;
    var x = u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x;
    var y = u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y;
    var dx = 3 * u * u * (p1.x - p0.x) + 6 * u * t * (p2.x - p1.x) + 3 * t * t * (p3.x - p2.x);
    var dy = 3 * u * u * (p1.y - p0.y) + 6 * u * t * (p2.y - p1.y) + 3 * t * t * (p3.y - p2.y);
    return { x: x, y: y, angle: Math.atan2(dy, dx) };
  }

  function drawPlane(x, y, angle, alpha) {
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.globalAlpha = alpha;
    ctx.shadowColor = 'rgba(249,115,22,.9)';
    ctx.shadowBlur = 18;

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(22, 0); ctx.lineTo(-16, -12); ctx.lineTo(-9, -1); ctx.closePath(); ctx.fill();

    ctx.fillStyle = '#fde68a';
    ctx.beginPath();
    ctx.moveTo(22, 0); ctx.lineTo(-9, -1); ctx.lineTo(-12, 4); ctx.closePath(); ctx.fill();

    ctx.fillStyle = '#fed7aa';
    ctx.beginPath();
    ctx.moveTo(22, 0); ctx.lineTo(-12, 4); ctx.lineTo(-16, 12); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  function finish() {
    if (closed) return;
    closed = true;
    if (rafId) cancelAnimationFrame(rafId);
    root.classList.remove('ia-lock');
    if (splash.parentNode) splash.parentNode.removeChild(splash);
    if (portalRing.parentNode) portalRing.parentNode.removeChild(portalRing);
    if (skip.parentNode) skip.parentNode.removeChild(skip);
  }

  function frame(ts) {
    if (closed) return;
    if (!startTime) startTime = ts;
    var elapsed = ts - startTime;

    ctx.clearRect(0, 0, width, height);

    // 1. Inward orbital particles
    var pProg = clamp01(elapsed / 1450);
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      var lt = clamp01((pProg - p.delay) / (1 - p.delay));
      var e = easeOutCubic(lt);
      var x = p.sx + (p.tx - p.sx) * e;
      var y = p.sy + (p.ty - p.sy) * e;
      var pulse = 0.5 + 0.5 * Math.sin(elapsed * 0.005 + p.phase);
      ctx.globalAlpha = (0.35 + 0.65 * pulse) * Math.min(1, lt * 1.5);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(x, y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 2. Paper plane + glowing flight path (1.25s -> 2.82s)
    if (elapsed >= 1250) {
      var planeT = clamp01((elapsed - 1250) / 1570);
      var pos = samplePlane(easeInOutCubic(planeT));
      if (planeT < 1) {
        trail.push({ x: pos.x, y: pos.y });
        sparks.push({
          x: pos.x + (Math.random() - 0.5) * 6,
          y: pos.y + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 1.2,
          vy: (Math.random() - 0.5) * 1.2,
          life: 1,
          r: 1.4 + Math.random() * 1.8
        });
      }

      var trailFade = elapsed >= CONFIG.portalStartMs ? 1 - clamp01((elapsed - CONFIG.portalStartMs) / 420) : 1;
      if (trail.length > 1 && trailFade > 0.01) {
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = 'rgba(249,115,22,' + (0.45 * trailFade) + ')';
        ctx.lineWidth = 10;
        ctx.shadowColor = 'rgba(249,115,22,.85)';
        ctx.shadowBlur = 20;
        ctx.beginPath();
        ctx.moveTo(trail[0].x, trail[0].y);
        for (var j = 1; j < trail.length; j++) ctx.lineTo(trail[j].x, trail[j].y);
        ctx.stroke();

        ctx.shadowColor = 'rgba(255,255,255,.9)';
        ctx.shadowBlur = 8;
        ctx.strokeStyle = 'rgba(255,250,240,' + (0.95 * trailFade) + ')';
        ctx.lineWidth = 2.6;
        ctx.stroke();
        ctx.restore();
      }

      for (var s = sparks.length - 1; s >= 0; s--) {
        var sp = sparks[s];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.life -= 0.032;
        if (sp.life <= 0) {
          sparks.splice(s, 1);
        } else {
          ctx.fillStyle = 'rgba(253,224,71,' + (sp.life * trailFade) + ')';
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      drawPlane(pos.x, pos.y, pos.angle, planeT < 0.92 ? 1 : (1 - (planeT - 0.92) / 0.08));
    }

    // 3. Portal reveal onto the live homepage (2.80s -> 3.85s)
    if (elapsed >= CONFIG.portalStartMs) {
      splash.classList.add('portal');
      var pt = clamp01((elapsed - CONFIG.portalStartMs) / (CONFIG.durationMs - CONFIG.portalStartMs));
      var r = easeInOutCubic(pt) * 115;
      var mask = 'radial-gradient(circle at 50% 50%, transparent ' + r.toFixed(2) + 'vmax, black ' + (r + 0.5).toFixed(2) + 'vmax)';
      splash.style.webkitMaskImage = mask;
      splash.style.maskImage = mask;

      portalRing.style.width = (r * 2).toFixed(2) + 'vmax';
      portalRing.style.height = (r * 2).toFixed(2) + 'vmax';
      portalRing.style.opacity = pt < 0.85 ? '1' : String(1 - (pt - 0.85) / 0.15);

      if (pt >= 1) {
        finish();
        return;
      }
    }

    rafId = requestAnimationFrame(frame);
  }

  resize();
  initParticles();
  rafId = requestAnimationFrame(frame);

  window.addEventListener('resize', function () {
    if (!closed && (!startTime || performance.now() - startTime < 500)) {
      resize();
      initParticles();
    }
  });
  skip.addEventListener('click', finish);
  splash.addEventListener('click', finish);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') finish(); });
  window.addEventListener('pageshow', function (e) { if (e.persisted) finish(); });
  setTimeout(finish, 7000);
})();
