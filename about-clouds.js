/* InternAbroads: drop through the clouds between the hero and About Us.
   Everything follows the scroll position, so it also runs backwards.
   Add before </body>:  <script src="about-clouds.js" defer></script> */
(() => {
  'use strict';
  const DENSITY = 1;      // 0.6 = light cloud, 1 = full
  const FOLLOW = .13;     // how softly the clouds trail the scroll (lower = floatier)

  const about = document.getElementById('about');
  if (!about || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const lerp = (a, b, t) => a + (b - a) * t, clamp = t => Math.max(0, Math.min(1, t));
  const ease = t => { t = clamp(t); return t * t * (3 - 2 * t); };

  /* ---- paint soft clouds once, so there are no image files to load ---- */
  function paint(seed) {
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const c = document.createElement('canvas'), w = c.width = 1000, h = c.height = 526, g = c.getContext('2d');
    const heaps = [];
    for (let i = 0; i < 7; i++) { const t = (i + .5) / 7; heaps.push({ x: w * lerp(.2, .8, t) + (rnd() - .5) * 52, r: lerp(66, 155, Math.sin(Math.PI * t)) * lerp(.75, 1.12, rnd()) }); }
    const floor = h * .7;
    const dab = (x, y, r, colour, a) => {
      const q = g.createRadialGradient(x, y, 0, x, y, r);
      q.addColorStop(0, `rgba(${colour},${a})`); q.addColorStop(.55, `rgba(${colour},${a * .55})`); q.addColorStop(1, `rgba(${colour},0)`);
      g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    };
    const scatter = (n, colour, a, lift, size) => {
      for (let i = 0; i < n; i++) {
        const p = heaps[(rnd() * heaps.length) | 0], t = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * p.r;
        dab(p.x + Math.cos(t) * d * 1.15, floor - p.r * .55 + Math.sin(t) * d * .78 - lift, p.r * lerp(size * .5, size, rnd()), colour, a);
      }
    };
    scatter(60, '188,210,238', .16, -22, .9);     // cool shaded underside
    scatter(90, '226,237,252', .2, 2, .8);
    scatter(120, '250,252,255', .26, 20, .7);     // body
    scatter(170, '255,255,255', .2, 30, .4);      // sunlit, billowing tops
    return new Promise(done => c.toBlob(b => done(URL.createObjectURL(b))));
  }

  /* x: centre across the page, y: distance from the join (screen heights), w: width, d: nearness, s: side it leaves by */
  const FRONT = [
    /* far bank: fills the join from edge to edge */
    [.04, .0, .6, .45, -1, 0], [.3, .04, .62, .4, -1, 1], [.55, .0, .66, .45, 1, 2], [.8, .05, .62, .4, 1, 0], [1.02, .0, .58, .45, 1, 1],
    /* middle bank */
    [-.04, .2, .76, .8, -1, 1], [.22, .24, .7, .75, -1, 2], [.48, .19, .74, .85, 1, 0], [.74, .25, .74, .8, 1, 1], [1.04, .2, .7, .8, 1, 2],
    /* near bank: big, close and quick */
    [.02, .46, .9, 1.2, -1, 2], [.34, .5, .94, 1.3, -1, 0], [.66, .47, .96, 1.25, 1, 1], [.98, .5, .9, 1.2, 1, 2],
    /* wisps that sweep right past the visitor */
    [.18, .78, 1.15, 1.9, -1, 1], [.82, .82, 1.2, 2, 1, 0]];
  /* these never leave: they drift behind the About Us text and card */
  const BACK = [[.02, .16, .36, .3, 0, 1], [.5, .06, .3, .15, 0, 2], [.99, .2, .38, .3, 0, 0], [.42, .4, .3, .4, 0, 0],
    [-.01, .58, .4, .5, 0, 2], [1.01, .62, .42, .45, 0, 1], [.46, .82, .44, .35, 0, 1], [.12, .98, .5, .3, 0, 0], [.88, 1, .52, .3, 0, 2]];

  Promise.all([paint(11), paint(4242), paint(90210)]).then(art => {
    const build = (list, cls) => {
      const box = document.createElement('div'); box.className = 'sky-clouds ' + cls; box.setAttribute('aria-hidden', 'true');
      const puffs = list.map(([x, y, w, d, s, a]) => { const e = new Image(); e.alt = ''; e.src = art[a]; e.style.animationDuration = 14 + (x * 37 + y * 53) % 13 + 's'; e.style.animationDelay = -((x * 91 + 20) % 14) + 's'; box.append(e); return { e, x, y, w, d, s }; });
      about.prepend(box); return { box, puffs };
    };
    const back = build(BACK, 'back'), front = build(FRONT.filter((_, i) => DENSITY >= 1 || i / FRONT.length < DENSITY), 'front');
    const mist = document.createElement('div'); mist.className = 'mist'; front.box.prepend(mist);

    let W, H, head, shown = -1, raf = 0, last = 0;
    const measure = () => {
      W = about.clientWidth; H = innerHeight; head = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const base = Math.max(W, 760);
      for (const p of [...front.puffs, ...back.puffs]) { p.px = p.w * base; p.e.style.width = p.px + 'px'; }
    };
    /* 0 = About Us is just below the screen, 1 = it has settled under the menu */
    const progress = () => (H - about.getBoundingClientRect().top) / (H - head);
    function draw(p) {
      const on = p > -.05 && p < 1.05;
      front.box.style.display = on ? '' : 'none';
      if (on) {
        const part = ease((p - .5) / .48), fade = 1 - ease((p - .74) / .25);
        mist.style.opacity = Math.min(1, .95 * DENSITY) * Math.sin(Math.PI * clamp((p - .06) / .86)) ** 1.6;
        for (const c of front.puffs) {
          const size = 1 + p * .55 * c.d;
          const x = c.x * W - c.px / 2 + c.s * part * W * (.35 + .35 * c.d), y = (c.y - p * .38 * c.d + .2 * (1 - ease(p / .4))) * H - c.px * .26;
          c.e.style.transform = `translate3d(${x}px,${y}px,0) scale(${size})`; c.e.style.opacity = fade;
        }
      }
      for (const c of back.puffs) c.e.style.transform = `translate3d(${c.x * W - c.px / 2 + (p - 1) * 60 * (c.x > .5 ? -1 : 1)}px,${(c.y + (1 - p) * c.d) * H - c.px * .2}px,0)`;
    }
    function tick(t) {
      const goal = Math.max(-.1, Math.min(2, progress())), k = 1 - Math.pow(1 - FOLLOW, Math.min(60, t - last || 16) / 16.7); last = t;
      shown = Math.abs(goal - shown) > 1.2 ? goal : lerp(shown, goal, k);
      if (Math.abs(goal - shown) < .0008) { shown = goal; raf = 0; } else raf = requestAnimationFrame(tick);
      draw(shown);
    }
    const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
    addEventListener('scroll', wake, { passive: true });
    addEventListener('resize', () => { measure(); wake(); });
    measure(); shown = progress(); draw(shown);
  });
})();
