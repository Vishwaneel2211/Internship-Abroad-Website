/* motion-plus.js — additive premium motion layer for the InternAbroad homepage.
   No dependencies. Does nothing under prefers-reduced-motion. */
(function () {
  'use strict';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var doc = document, root = doc.documentElement;
  var desk = window.matchMedia('(min-width:900px) and (hover:hover) and (pointer:fine)').matches;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };

  function init() {
    if (doc.body.classList.contains('how-works-page')) { steps(); return; }
    root.classList.add('mx');
    var hero = $('#home.hero') || $('.hero');
    reveals();
    visibility(hero);
    if (hero) heroFx(hero);
    if (desk) interactions(hero);
  }


  /* ---------- How It Works: milestone seals on the timeline ---------- */
  function steps() {
    var list = $$('.timeline-step');
    if (!list.length || !('IntersectionObserver' in window)) return;
    var NS = 'http://www.w3.org/2000/svg';
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (x.isIntersecting || x.boundingClientRect.top < 0) { x.target.classList.add('mx-in'); io.unobserve(x.target); }
      });
    }, { threshold: .35, rootMargin: '0px 0px -8% 0px' });

    list.forEach(function (s) {
      var ic = $('.timeline-icon', s);
      if (ic) {
        var svg = doc.createElementNS(NS, 'svg');
        svg.setAttribute('viewBox', '0 0 100 100'); svg.setAttribute('class', 'mx-ring'); svg.setAttribute('aria-hidden', 'true');
        var c = doc.createElementNS(NS, 'circle');
        c.setAttribute('cx', '50'); c.setAttribute('cy', '50'); c.setAttribute('r', '47'); c.setAttribute('pathLength', '1');
        svg.appendChild(c); ic.appendChild(svg);
        var seal = doc.createElement('span');
        seal.className = 'mx-seal'; seal.setAttribute('aria-hidden', 'true');
        seal.innerHTML = '<i class="fa-solid fa-check"></i>';
        ic.appendChild(seal);
      }
      s.classList.add('mx-step');
      io.observe(s);
    });
  }

  /* ---------- Scroll-triggered staggered reveals ---------- */
  function reveals() {
    if (!('IntersectionObserver' in window)) return;
    var GRID = '.grid,.split,.destination-region-grid,.home-domain-chips,.home-contact-strip-grid';
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (x.isIntersecting || x.boundingClientRect.top < 0) { io.unobserve(x.target); show(x.target); }
      });
    }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });

    function show(el) {
      el.classList.add('mx-in');
      setTimeout(function () { el.classList.remove('mx-r', 'mx-in'); el.style.removeProperty('--d'); }, 1900);
    }
    function tag(el, i) {
      if (!el || el.nodeType !== 1 || el.hidden || el.classList.contains('mx-r')) return;
      if (el.matches('.rv,[class*="reveal"],noscript,script,style') || el.closest('.rv')) return;
      el.style.setProperty('--d', Math.min(i, 8) * 90);
      el.classList.add('mx-r');
      io.observe(el);
    }
    function kids(g) { var i = 0; Array.prototype.forEach.call(g.children, function (c) { tag(c, i++); }); }

    $$('main > section:not(.hero)').forEach(function (s) {
      var c = $(':scope > .container', s);
      if (!c) return;
      if (c.matches(GRID)) { kids(c); return; }
      var i = 0;
      Array.prototype.forEach.call(c.children, function (ch) { if (ch.matches(GRID)) kids(ch); else tag(ch, i++); });
    });

    // Content injected later by the CMS scripts
    ['home-domain-chips', 'destination-region-grid', 'stats-grid'].forEach(function (id) {
      var g = doc.getElementById(id);
      if (!g || !('MutationObserver' in window)) return;
      new MutationObserver(function (ms) {
        var i = 0;
        ms.forEach(function (m) { Array.prototype.forEach.call(m.addedNodes, function (n) { tag(n, i++); }); });
      }).observe(g, { childList: true });
    });
  }

  /* ---------- Pause looping animations when off-screen ---------- */
  function visibility(hero) {
    if (!('IntersectionObserver' in window)) return;
    var targets = [hero, $('#about')].filter(Boolean);
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { x.target.classList.toggle('mx-off', !x.isIntersecting); });
    });
    targets.forEach(function (t) { io.observe(t); });
    $$('.hero-video, .about-image-badge').forEach(function (el) { el.classList.add('mx-ani'); });
  }

  /* ---------- Hero: aurora light, spotlight, particles, scroll parallax ---------- */
  function heroFx(hero) {
    var aur = doc.createElement('div');
    aur.className = 'mx-aurora mx-ani';
    aur.setAttribute('aria-hidden', 'true');
    var gb = $('.grid-bg', hero);
    if (gb) gb.after(aur); else hero.prepend(aur);
    if (!desk) return;

    var spot = doc.createElement('div');
    spot.className = 'mx-spot';
    spot.setAttribute('aria-hidden', 'true');
    aur.after(spot);

    particles(hero, aur);

    var sp = false;
    window.addEventListener('scroll', function () {
      if (sp) return; sp = true;
      requestAnimationFrame(function () {
        sp = false;
        if (!hero.classList.contains('mx-off')) hero.style.setProperty('--sy', Math.min(window.scrollY, 1000));
      });
    }, { passive: true });
  }

  function particles(hero, after) {
    var c = doc.createElement('canvas');
    c.className = 'mx-particles';
    c.setAttribute('aria-hidden', 'true');
    after.after(c);
    var ctx = c.getContext('2d');
    if (!ctx) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5), w = 0, h = 0, P = [], running = false, vis = true;

    function size() {
      w = hero.clientWidth; h = hero.clientHeight;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.min(48, Math.round(w / 30)); P = [];
      for (var i = 0; i < n; i++) P.push({
        x: Math.random() * w, y: Math.random() * h, r: .6 + Math.random() * 1.6,
        vy: -(.08 + Math.random() * .22), vx: (Math.random() - .5) * .1,
        a: .15 + Math.random() * .35, o: Math.random() < .25
      });
    }
    function frame() {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < P.length; i++) {
        var p = P[i];
        p.x += p.vx; p.y += p.vy;
        if (p.y < -4) { p.y = h + 4; p.x = Math.random() * w; }
        if (p.x < -4) p.x = w + 4; else if (p.x > w + 4) p.x = -4;
        ctx.globalAlpha = p.a;
        ctx.fillStyle = p.o ? '#F97316' : '#ffffff';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.2832); ctx.fill();
      }
      requestAnimationFrame(frame);
    }
    function sync() {
      var on = vis && !doc.hidden;
      if (on && !running) { running = true; requestAnimationFrame(frame); }
      else if (!on) running = false;
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { vis = en[0].isIntersecting; sync(); }).observe(hero);
    }
    doc.addEventListener('visibilitychange', sync);
    var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(size, 200); });
    size(); sync();
  }

  /* ---------- Desktop pointer effects: hero depth, 3D tilt, magnetic buttons ---------- */
  function interactions(hero) {
    var TILT = 'main .card, main .home-contact-strip-card, .hero-video, #about .about-image';
    var ev = null, ticking = false, cur = null, curB = null;
    var spot = $('.mx-spot');

    function release(el) {
      if (!el) return;
      el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg');
      el.classList.add('mx-rest');
      clearTimeout(el._mxT);
      el._mxT = setTimeout(function () { el.classList.remove('mx-tilt', 'mx-rest'); }, 650);
    }
    function resetBtn(b) { if (b) { b.style.removeProperty('--bx'); b.style.removeProperty('--by'); } }

    function run() {
      ticking = false;
      var e = ev; if (!e || !e.target || !e.target.closest) return;

      if (hero && !hero.classList.contains('mx-off')) {
        hero.style.setProperty('--px', ((e.clientX / window.innerWidth - .5) * 2).toFixed(3));
        hero.style.setProperty('--py', ((e.clientY / window.innerHeight - .5) * 2).toFixed(3));
        if (spot) {
          var hr = hero.getBoundingClientRect();
          hero.style.setProperty('--lx', (e.clientX - hr.left).toFixed(0) + 'px');
          hero.style.setProperty('--ly', (e.clientY - hr.top).toFixed(0) + 'px');
          spot.classList.add('on');
        }
      }

      var t = e.target.closest(TILT);
      if (t !== cur) {
        release(cur); cur = t;
        if (t) { clearTimeout(t._mxT); t.classList.remove('mx-rest'); t.classList.add('mx-tilt'); }
      }
      if (t) {
        var r = t.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        var m = t.matches('.hero-video') ? 5 : t.matches('.about-image') ? 3 : 7;
        t.style.setProperty('--ry', (x * m * 2).toFixed(2) + 'deg');
        t.style.setProperty('--rx', (-y * m * 2).toFixed(2) + 'deg');
      }

      var b = e.target.closest('main .btn');
      if (b !== curB) { resetBtn(curB); curB = b; }
      if (b) {
        var br = b.getBoundingClientRect();
        var dx = (e.clientX - (br.left + br.width / 2)) * .22, dy = (e.clientY - (br.top + br.height / 2)) * .3;
        b.style.setProperty('--bx', Math.max(-10, Math.min(10, dx)).toFixed(1) + 'px');
        b.style.setProperty('--by', Math.max(-6, Math.min(6, dy)).toFixed(1) + 'px');
      }
    }

    doc.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      ev = e;
      if (!ticking) { ticking = true; requestAnimationFrame(run); }
    }, { passive: true });

    root.addEventListener('mouseleave', function () {
      release(cur); cur = null; resetBtn(curB); curB = null;
      if (hero) { hero.style.setProperty('--px', 0); hero.style.setProperty('--py', 0); }
    });
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init); else init();
})();