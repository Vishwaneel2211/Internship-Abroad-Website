/* InternAbroad kinetic intro animation:
   - Same clean #F8FAFF / #0F2A5C / #EA580C palette as the original splash
   - Soft breathing dotted world map, pulsing global destination nodes & floating depth particles
   - Springing logo with subtle light-sheen sweep + 3D wave tagline letters + live destination pill
   - Feathered radial iris reveal opening directly into the homepage
   Test any time by opening index.html?splash */
(function () {
  'use strict';

  var CONFIG = {
    logo: 'images/logo.png',
    logoAlt: 'InternAbroad',
    tagline: 'Global Internship Opportunities',
    accent: 'Internship',
    homeOnly: true,
    oncePerSession: true,
    sessionKey: 'ia-splash-v3',
    letterDelay: 0.026,
    holdTime: 0.48,
    revealTime: 0.72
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
    '#ia-splash{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:24px;overflow:hidden;' +
      'background:radial-gradient(ellipse 60% 55% at 15% 10%,rgba(220,230,247,.96),transparent 52%),' +
      'radial-gradient(ellipse 55% 50% at 90% 85%,rgba(255,227,207,.96),transparent 52%),' +
      'radial-gradient(ellipse 40% 35% at 50% 50%,rgba(255,255,255,.9),transparent 70%),#F8FAFF;' +
      'will-change:mask-image,-webkit-mask-image,opacity}' +
    '#ia-splash-map{position:absolute;inset:0;background:url("assets/images/world-map-dots.svg") center 48%/min(1260px,96%) auto no-repeat;' +
      'opacity:.065;transform:scale(1.03);animation:ia-map-breathe 3.6s cubic-bezier(.22,1,.36,1) forwards;pointer-events:none}' +
    '#ia-splash-canvas{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}' +
    '.ia-s-box{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;text-align:center;max-width:100%;' +
      'transition:transform ' + CONFIG.revealTime + 's cubic-bezier(.22,1,.36,1),opacity ' + (CONFIG.revealTime * 0.65) + 's ease}' +
    '#ia-splash.out .ia-s-box{transform:scale(1.08);opacity:0}' +
    '.ia-s-logo-wrap{position:relative;overflow:hidden;border-radius:16px;padding:4px 8px;' +
      'opacity:0;animation:ia-logo-in .88s cubic-bezier(.2,.9,.3,1.2) .06s forwards}' +
    '.ia-s-logo-wrap::after{content:"";position:absolute;top:-20%;left:-65%;width:42%;height:140%;' +
      'background:linear-gradient(105deg,transparent 0%,rgba(255,255,255,.78) 50%,transparent 100%);' +
      'transform:skewX(-18deg);animation:ia-sheen .85s cubic-bezier(.22,1,.36,1) .75s forwards;pointer-events:none}' +
    '.ia-s-logo{display:block;width:min(340px,72vw);height:auto;filter:drop-shadow(0 12px 28px rgba(15,42,92,.10))}' +
    '.ia-s-tag{display:flex;flex-wrap:wrap;justify-content:center;gap:.3em 1.05em;margin-top:20px;perspective:600px;' +
      'font:800 clamp(.72rem,2.5vw,1rem)/1.2 Poppins,"Segoe UI",system-ui,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#0F2A5C}' +
    '.ia-s-word{display:inline-flex}.ia-s-word.acc{color:#EA580C}' +
    '.ia-s-ch{display:inline-block;opacity:0;transform-origin:50% 80%;animation:ia-wave-ch .62s cubic-bezier(.2,.9,.3,1.25) forwards}' +
    '.ia-s-pill{display:inline-flex;align-items:center;gap:10px;margin-top:18px;padding:7px 16px;border-radius:999px;' +
      'background:rgba(255,255,255,.78);border:1px solid #E2E8F0;box-shadow:0 8px 24px rgba(15,42,92,.06);' +
      'font:700 .78rem/1 Manrope,"Segoe UI",system-ui,sans-serif;color:#0F2A5C;letter-spacing:.03em;' +
      'opacity:0;transform:translateY(12px);animation:ia-pill-in .55s cubic-bezier(.22,1,.36,1) .5s forwards}' +
    '.ia-s-dot{width:8px;height:8px;border-radius:50%;background:#F97316;box-shadow:0 0 0 0 rgba(249,115,22,.55);animation:ia-dot-pulse 1.5s ease-out infinite}' +
    '.ia-s-bar{width:min(230px,52vw);height:4px;margin-top:20px;overflow:hidden;border-radius:99px;background:#E3EAF5}' +
    '.ia-s-bar i{display:block;width:100%;height:100%;border-radius:99px;background:linear-gradient(90deg,#0F2A5C,#F97316,#C2410C);' +
      'transform:scaleX(0);transform-origin:left;animation:ia-fill var(--ia-total,2s) cubic-bezier(.22,1,.36,1) .15s forwards}' +
    '.ia-s-skip{position:absolute;right:20px;bottom:20px;z-index:3;padding:8px 14px;border:1px solid #CBD5E1;border-radius:99px;' +
      'background:rgba(255,255,255,.88);color:#475569;font:700 .8rem system-ui,sans-serif;cursor:pointer;opacity:0;animation:ia-in .4s ease .8s forwards}' +
    '.ia-s-skip:hover{color:#C2410C;border-color:#C2410C}' +
    '@keyframes ia-logo-in{0%{opacity:0;transform:translateY(42px) scale(.82);filter:blur(6px)}60%{opacity:1;transform:translateY(-6px) scale(1.03);filter:blur(0)}100%{opacity:1;transform:none;filter:blur(0)}}' +
    '@keyframes ia-sheen{0%{left:-65%}100%{left:135%}}' +
    '@keyframes ia-wave-ch{0%{opacity:0;transform:translateY(26px) rotateX(-55deg) scale(.82)}65%{opacity:1;transform:translateY(-4px) rotateX(8deg) scale(1.04)}100%{opacity:1;transform:none}}' +
    '@keyframes ia-pill-in{to{opacity:1;transform:none}}' +
    '@keyframes ia-dot-pulse{0%{box-shadow:0 0 0 0 rgba(249,115,22,.55)}70%{box-shadow:0 0 0 9px rgba(249,115,22,0)}100%{box-shadow:0 0 0 0 rgba(249,115,22,0)}}' +
    '@keyframes ia-map-breathe{0%{opacity:.03;transform:scale(1.08)}100%{opacity:.085;transform:scale(1)}}' +
    '@keyframes ia-fill{to{transform:scaleX(1)}}' +
    '@keyframes ia-in{to{opacity:1}}';
  root.appendChild(style);

  var splash = document.createElement('div');
  splash.id = 'ia-splash';
  splash.setAttribute('role', 'presentation');

  var mapEl = document.createElement('div');
  mapEl.id = 'ia-splash-map';
  splash.appendChild(mapEl);

  var canvas = document.createElement('canvas');
  canvas.id = 'ia-splash-canvas';
  splash.appendChild(canvas);

  var box = document.createElement('div');
  box.className = 'ia-s-box';

  var logoWrap = document.createElement('div');
  logoWrap.className = 'ia-s-logo-wrap';
  var img = document.createElement('img');
  img.className = 'ia-s-logo';
  img.src = CONFIG.logo;
  img.alt = CONFIG.logoAlt;
  img.decoding = 'async';
  logoWrap.appendChild(img);
  box.appendChild(logoWrap);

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
        s.style.animationDelay = (0.42 + n * CONFIG.letterDelay) + 's';
        n++;
        w.appendChild(s);
      });
      tag.appendChild(w);
    });
    box.appendChild(tag);
  }

  var pill = document.createElement('div');
  pill.className = 'ia-s-pill';
  var dot = document.createElement('span');
  dot.className = 'ia-s-dot';
  var pillText = document.createElement('span');
  pillText.textContent = '0+ Destinations · 12 Career Fields';
  pill.appendChild(dot);
  pill.appendChild(pillText);
  box.appendChild(pill);

  var bar = document.createElement('div');
  bar.className = 'ia-s-bar';
  bar.innerHTML = '<i></i>';
  box.appendChild(bar);

  var lettersDone = 0.42 + n * CONFIG.letterDelay + 0.62;
  var total = lettersDone + CONFIG.holdTime;
  splash.style.setProperty('--ia-total', total + 's');
  splash.appendChild(box);

  var skip = document.createElement('button');
  skip.type = 'button';
  skip.className = 'ia-s-skip';
  skip.textContent = 'Skip intro';
  splash.appendChild(skip);

  root.classList.add('ia-lock');
  root.appendChild(splash);

  /* ---- Canvas: Soft Floating Particles & Global Hub Ripples (same blue/orange/navy palette) ---- */
  var ctx = canvas.getContext('2d');
  var w = 0, h = 0, dpr = 1;
  var motes = [];
  var hubs = [
    { x: 0.24, y: 0.36, color: 'rgba(15,42,92,', phase: 0.2 },
    { x: 0.47, y: 0.32, color: 'rgba(234,88,12,', phase: 1.1 },
    { x: 0.59, y: 0.44, color: 'rgba(249,115,22,', phase: 2.0 },
    { x: 0.74, y: 0.52, color: 'rgba(15,42,92,', phase: 0.7 },
    { x: 0.80, y: 0.38, color: 'rgba(234,88,12,', phase: 2.6 }
  ];

  function setupCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    motes = [];
    for (var i = 0; i < 48; i++) {
      motes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -0.22 - Math.random() * 0.38,
        r: 1.6 + Math.random() * 2.6,
        color: i % 3 === 0 ? 'rgba(249,115,22,0.28)' : 'rgba(15,42,92,0.16)'
      });
    }
  }

  var closed = false;
  var revealStart = null;
  var animStart = null;
  var rafId = null;

  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
  function easeInOutCubic(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  function cleanup() {
    if (rafId) cancelAnimationFrame(rafId);
    if (splash.parentNode) splash.parentNode.removeChild(splash);
    root.classList.remove('ia-lock');
  }

  function finish() {
    if (closed) return;
    closed = true;
    splash.classList.add('out');
    revealStart = performance.now();
  }

  function tick(ts) {
    if (!animStart) animStart = ts;
    var elapsed = (ts - animStart) / 1000;

    // Live count-up 0 -> 14+ Destinations
    if (elapsed >= 0.5 && elapsed <= 1.65) {
      var count = Math.min(14, Math.floor(easeOutCubic((elapsed - 0.5) / 1.15) * 14.9));
      pillText.textContent = count + '+ Destinations · 12 Career Fields';
    } else if (elapsed > 1.65) {
      pillText.textContent = '14+ Destinations · 12 Career Fields';
    }

    ctx.clearRect(0, 0, w, h);

    // Floating depth motes
    for (var i = 0; i < motes.length; i++) {
      var m = motes[i];
      m.x += m.vx;
      m.y += m.vy;
      if (m.y < -12) m.y = h + 12;
      if (m.x < -12) m.x = w + 12;
      if (m.x > w + 12) m.x = -12;
      ctx.fillStyle = m.color;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle expanding global hub ripples
    for (var j = 0; j < hubs.length; j++) {
      var hb = hubs[j];
      var cycle = ((elapsed * 0.65 + hb.phase) % 1);
      var rx = hb.x * w;
      var ry = hb.y * h;
      var rad = 6 + cycle * 44;
      ctx.strokeStyle = hb.color + ((1 - cycle) * 0.24).toFixed(3) + ')';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(rx, ry, rad, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = hb.color + '0.32)';
      ctx.beginPath();
      ctx.arc(rx, ry, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    // Feathered radial iris reveal into homepage
    if (revealStart !== null) {
      var rt = Math.min(1, (ts - revealStart) / (CONFIG.revealTime * 1000));
      var r = easeInOutCubic(rt) * 115;
      var mask = 'radial-gradient(circle at 50% 50%, transparent ' + r.toFixed(2) + 'vmax, black ' + (r + 10).toFixed(2) + 'vmax)';
      splash.style.webkitMaskImage = mask;
      splash.style.maskImage = mask;
      if (rt >= 1) {
        cleanup();
        return;
      }
    }

    rafId = requestAnimationFrame(tick);
  }

  setupCanvas();
  rafId = requestAnimationFrame(tick);

  window.addEventListener('resize', function () { if (!closed) setupCanvas(); });
  setTimeout(finish, total * 1000);
  setTimeout(cleanup, 7000);
  skip.addEventListener('click', function (e) { e.stopPropagation(); finish(); });
  splash.addEventListener('click', finish);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') finish(); });
  window.addEventListener('pageshow', function (e) { if (e.persisted) cleanup(); });
})();
