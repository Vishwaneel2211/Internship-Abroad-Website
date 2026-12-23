/* InternAbroads: the plane follows the scrollbar from the menu logo to the About Us card.
   Scroll down and it glides along one swoosh and lands at "BOM Mumbai" in
   <flying-interns-card>. Stop and it stops. Scroll up and it turns round and
   flies home behind the logo's globe. Works every time, in both directions.

   Install: put this file and flight-plane.webp next to index.html, then add
   before </body>:  <script src="flight-to-about.js" defer></script>          */
(() => {
  'use strict';
  const PLANE_SIZE = 1.25; // 1 = original size, 1.5 = half as big again
  const CLICK_MS = 2600;   // how long the page takes to glide down after clicking "About Us"
  const FOLLOW_MS = 130;   // how softly the plane trails the scrollbar (higher = floatier)
  const TRAIL_MS = 260;    // how long the orange trail lingers behind the plane
  const FROM = .04, TO = .92; // part of the Home-to-About scroll during which the plane flies

  const base = document.currentScript ? document.currentScript.src : location.href;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const about = document.getElementById('about');
  const logo = document.querySelector('#nav .logo img, header .logo img');
  if (!about || !logo) return;

  const lerp = (a, b, t) => a + (b - a) * t, clamp = t => Math.max(0, Math.min(1, t));
  const smooth = t => { t = clamp(t); return t * t * (3 - 2 * t); };

  /* ---- overlay: trail, then a copy of the logo, then the plane once it is clear of the logo ---- */
  const layer = document.createElement('div');
  layer.setAttribute('aria-hidden', 'true');
  layer.style.cssText = 'position:fixed;inset:0;z-index:60;pointer-events:none;overflow:hidden;display:none';
  const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;z-index:1';
  const cover = new Image(); cover.alt = ''; cover.style.cssText = 'position:absolute;max-width:none;z-index:3';
  const plane = new Image(); plane.alt = ''; plane.src = new URL('flight-plane.webp', base).href;
  plane.style.cssText = 'position:absolute;left:0;top:0;width:420px;height:420px;max-width:none;z-index:2;will-change:transform';
  layer.append(canvas, cover, plane); document.body.append(layer);

  /* ---- the card ---- */
  const inCard = id => { const c = about.querySelector('flying-interns-card'); return c && c.shadowRoot && c.shadowRoot.getElementById(id); };
  /* the card starts its tour as soon as it is seen: a touch on its window row keeps it waiting in Mumbai */
  const says = (id, word) => { const b = inCard(id); return !!b && word.test(b.textContent); };
  const touring = () => says('tour', /stop/i);              // the visitor started the card's tour: leave it alone
  const holdCard = () => { const r = inCard('row'); if (r && !says('fly', /skip/i) && !touring()) r.dispatchEvent(new Event('pointerdown')); };
  const departCard = () => { const b = inCard('fly'); if (!b || touring()) return; if (says('fly', /skip/i)) b.click(); b.click(); };
  const cardSeen = () => { const c = inCard('card'); if (!c) return false; const r = c.getBoundingClientRect(); return r.bottom > innerHeight * .25 && r.top < innerHeight * .75; };

  /* where to land, and which way the card's own plane points when it is parked there */
  function runway() {
    const p = inCard('all'), m = p && p.getScreenCTM && p.getScreenCTM();
    if (m) {
      const a = p.getPointAtLength(0).matrixTransform(m), b = p.getPointAtLength(12).matrixTransform(m);
      return { x: a.x, y: a.y, angle: Math.atan2(b.y - a.y, b.x - a.x), k: 44 * m.a };
    }
    const r = (about.querySelector('h2') || about).getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top - 20, angle: -.3, k: 40 };
  }
  const stopAt = () => {
    const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    return Math.min(about.getBoundingClientRect().top + scrollY - pad - (parseFloat(getComputedStyle(about).scrollMarginTop) || 0),
      document.documentElement.scrollHeight - innerHeight);
  };

  /* on short screens Mumbai sits below the fold at that point, so the flight ends a little further down */
  const endAt = () => { const y = stopAt(); return y + Math.max(0, runway().y + scrollY - y - innerHeight + 90); };

  /* ---- the swoosh: a single curve, sampled evenly along its length ---- */
  function swoosh(f) {
    const T = runway(), A = f.from, W = innerWidth;
    /* aim at where the card will be once the page settles, closing in on where it really is */
    T.y -= Math.max(0, endAt() - scrollY) * (1 - smooth((f.u - .8) / .2));
    const reach = Math.min(W * .24, Math.max(60, (T.x - A.x) * .75));
    const B = { x: A.x + Math.max(0, Math.min(W * .15, (T.x - A.x) * .4)), y: lerp(A.y, T.y, .68) };
    const C = { x: T.x - Math.cos(T.angle) * reach, y: T.y - Math.sin(T.angle) * reach };
    const pts = [], N = 90; let len = 0;
    for (let i = 0; i <= N; i++) {
      const t = i / N, s = 1 - t, a = s * s * s, b = 3 * s * s * t, c = 3 * s * t * t, d = t * t * t;
      const p = { x: a * A.x + b * B.x + c * C.x + d * T.x, y: a * A.y + b * B.y + c * C.y + d * T.y };
      const o = pts[i - 1]; if (o) len += Math.hypot(p.x - o.x, p.y - o.y);
      p.l = len; pts.push(p);
    }
    const size = u => u < .4 ? lerp(f.small, f.big, smooth(u / .4)) : lerp(f.big, T.k, smooth((u - .76) / .24));
    const at = u => {
      const l = clamp(u) * len; let i = 1; while (i < N && pts[i].l < l) i++;
      const p = pts[i - 1], q = pts[i], w = clamp((l - p.l) / (q.l - p.l || 1));
      return { x: lerp(p.x, q.x, w), y: lerp(p.y, q.y, w), k: size(u) };
    };
    return { at, T };
  }

  /* ---- state: u = where the plane is (0 behind the globe, 1 landed), tail = end of the trail ---- */
  let u = 0, tail = 0, face = 1, landed = false, landedAt = -1e9, owed = false, raf = 0, last = 0, wide = 0, tall = 0;

  const goal = () => { const t = clamp((scrollY / Math.max(1, endAt()) - FROM) / (TO - FROM)); return lerp(t, smooth(t), .5); };

  function fit() {
    wide = innerWidth; tall = innerHeight;
    const d = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = wide * d; canvas.height = tall * d; ctx.setTransform(d, 0, 0, d, 0, 0);
  }
  function place() {
    const r = logo.getBoundingClientRect(); if (!r.width || !logo.naturalWidth) return null;
    /* the globe sits at 51% / 46% of the logo artwork, which is centred in its box */
    const s = Math.min(r.width / logo.naturalWidth, r.height / logo.naturalHeight), w = logo.naturalWidth * s, h = logo.naturalHeight * s;
    const src = logo.currentSrc || logo.src; if (cover.src !== src) cover.src = src;
    Object.assign(cover.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', objectFit: getComputedStyle(logo).objectFit });
    return { u, tall: r.height, from: { x: r.left + (r.width - w) / 2 + w * .51, y: r.top + (r.height - h) / 2 + h * .46 }, small: w * .2, big: PLANE_SIZE * Math.max(105, Math.min(190, innerWidth * .125)) };
  }
  function ribbon(path) {
    const n = 40, L = [], R = [], core = [];
    if (Math.abs(u - tail) < .003) return;
    for (let i = 0; i <= n; i++) {
      const v = lerp(tail, u, i / n), p = path.at(v), a = path.at(v - .004), b = path.at(v + .004);
      const g = Math.hypot(b.x - a.x, b.y - a.y) || 1, nx = -(b.y - a.y) / g, ny = (b.x - a.x) / g, w = p.k * .042 * Math.pow(i / n, 1.3) + .2;
      L.push([p.x + nx * w, p.y + ny * w]); R.push([p.x - nx * w, p.y - ny * w]); core.push([p.x, p.y, w * .32]);
    }
    const fill = (colour, pts) => { ctx.fillStyle = colour; ctx.beginPath(); pts.forEach(p => ctx.lineTo(p[0], p[1])); ctx.fill(); };
    fill('#ff7a14', L.concat(R.reverse()));
    fill('#fff', core.map(c => [c[0], c[1] - c[2]]).concat(core.slice().reverse().map(c => [c[0], c[1] + c[2]])));
  }
  function draw(now) {
    const jet = inCard('jet'), f = place(), ring = (now - landedAt) / 700;
    const flying = u > .002 && !landed;
    layer.style.display = f && (flying || ring < 1 || (landed && u - tail > .003)) ? 'block' : 'none';
    const swap = landed ? 1 : smooth((u - .95) / .05);
    if (jet) jet.style.opacity = landed ? '' : swap;
    if (!f || layer.style.display === 'none') return;
    if (wide !== innerWidth || tall !== innerHeight) fit();
    const path = swoosh(f), s = path.at(u), a = path.at(Math.max(0, u - .012)), b = path.at(Math.min(1, u + .012));
    ctx.clearRect(0, 0, wide, tall);
    ribbon(path);
    if (ring >= 0 && ring < 1) {                             // touchdown: one soft ring at Mumbai
      ctx.globalAlpha = 1 - ring; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5 * (1 - ring) + .5;
      ctx.beginPath(); ctx.arc(path.T.x, path.T.y, path.T.k * lerp(.35, 1.15, 1 - (1 - ring) ** 3), 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
    }
    plane.style.opacity = flying ? 1 - swap : 0;
    plane.style.zIndex = Math.hypot(s.x - f.from.x, s.y - f.from.y) < f.tall * 1.1 ? 2 : 4;
    /* face = 1 heading for the card, -1 heading home */
    plane.style.transform = `translate3d(${s.x - 210}px,${s.y - 210}px,0) rotate(${Math.atan2(b.y - a.y, b.x - a.x)}rad) scale(${face * s.k / 420},${s.k / 420})`;
  }
  function tick(now) {
    const dt = Math.min(50, now - last || 16), g = goal(); last = now;
    if (landed && g < .86) landed = false;                   // a small nudge does not lift it off again
    const want = landed ? 1 : g, gap = want - u;
    /* follow the scrollbar, but never faster than a real glide would look */
    u += Math.sign(gap) * Math.min(Math.abs(gap) * (1 - Math.exp(-dt / FOLLOW_MS)), dt / 900);
    if (Math.abs(want - u) < .0015) u = want;
    tail = lerp(tail, u, 1 - Math.exp(-dt / TRAIL_MS)); if (Math.abs(u - tail) < .002) tail = u;
    const turn = gap < -.004 ? -1 : gap > .004 ? 1 : face < 0 ? -1 : 1;
    face += Math.max(-dt / 130, Math.min(dt / 130, turn - face));
    if (!landed) {
      if (g > .02) holdCard();
      if (u >= 1) { landed = true; landedAt = now; face = 1; owed = true; }
    }
    if (landed && owed && cardSeen()) { owed = false; departCard(); }
    draw(now);
    const busy = u !== want || tail !== u || Math.abs(turn - face) > .01 || now - landedAt < 720;
    raf = busy ? requestAnimationFrame(tick) : 0;
  }
  const wake = () => { if (!raf && !calm.matches) { last = performance.now(); raf = requestAnimationFrame(tick); } };

  /* ---- "About Us" in the menu: glide the page down, the plane follows as usual ---- */
  let glide = 0;
  const release = () => { cancelAnimationFrame(glide); glide = 0; };
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    release();
    if (a.hash !== '#about' || a.pathname.replace(/index\.html$/, '') !== location.pathname.replace(/index\.html$/, '')) return;
    if (e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || calm.matches || scrollY > stopAt() * .6) return;
    e.preventDefault(); history.pushState(null, '', '#about');
    about.tabIndex = -1; about.style.outline = 'none'; about.focus({ preventScroll: true });
    const y0 = scrollY; let t0 = 0; const to = () => Math.min(endAt(), stopAt() + 110);
    const step = n => { t0 = t0 || n; const q = clamp((n - t0) / CLICK_MS); scrollTo({ top: lerp(y0, to(), .5 - Math.cos(Math.PI * q) / 2), behavior: 'instant' }); glide = q < 1 ? requestAnimationFrame(step) : 0; };
    glide = requestAnimationFrame(step);
  });
  addEventListener('wheel', release, { passive: true }); addEventListener('touchstart', release, { passive: true });
  addEventListener('keydown', e => { if (/^(Arrow|Page|Home|End| |Escape)/.test(e.key)) release(); });

  addEventListener('scroll', wake, { passive: true });
  addEventListener('resize', wake);
  /* opened or refreshed part-way down: start from there without replaying the flight */
  const settle = () => { if (calm.matches) return; u = tail = goal(); landed = u >= 1; draw(performance.now()); };
  if (document.readyState === 'complete') settle(); else addEventListener('load', settle);
})();
