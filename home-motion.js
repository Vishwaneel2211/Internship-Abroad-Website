/* InternAbroad home-page motion layer (CMS-safe, GPU-only) */
(function () {
  'use strict';
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var css = document.createElement('style');
  css.textContent = [
    '[data-hm-reveal]{opacity:0;transform:translate3d(0,22px,0);transition:opacity .7s cubic-bezier(.16,1,.3,1),transform .8s cubic-bezier(.16,1,.3,1);will-change:transform,opacity}',
    '[data-hm-reveal].is-in{opacity:1;transform:translate3d(0,0,0)}',

    /* Pulsing play ring without touching .hero-media-wrap transforms */
    '.hero-video-play-icon{position:relative}',
    '.hero-video-play-icon::after{content:"";position:absolute;inset:-8px;border-radius:999px;border:1.5px solid rgba(255,255,255,.55);animation:hmPulse 2.2s ease-out infinite;pointer-events:none}',
    '@keyframes hmPulse{0%{transform:scale(.9);opacity:.8}100%{transform:scale(1.45);opacity:0}}',

    /* Floating About badges */
    '.about-image-badge{animation:hmFloat 4.2s ease-in-out infinite;will-change:transform}',
    '.about-image-badge:nth-child(2){animation-delay:1.2s}',
    '@keyframes hmFloat{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(0,-6px,0)}}',

    /* Card lift + spotlight */
    '.card.dark,.home-contact-strip-card,.destination-region-grid > *{position:relative;overflow:hidden;transition:transform .35s cubic-bezier(.22,1,.36,1),box-shadow .35s ease,border-color .35s ease;will-change:transform}',
    '.card.dark:hover,.home-contact-strip-card:hover,.destination-region-grid > *:hover{transform:translate3d(0,-6px,0);box-shadow:0 18px 40px rgba(11,30,63,.18)}',
    '.card.dark::before,.home-contact-strip-card::before{content:"";position:absolute;inset:0;background:radial-gradient(280px circle at var(--mx,50%) var(--my,50%),rgba(255,100,20,.14),transparent 60%);opacity:0;transition:opacity .3s ease;pointer-events:none}',
    '.card.dark:hover::before,.home-contact-strip-card:hover::before{opacity:1}',

    /* Primary button sheen */
    '.btn-gold{position:relative;overflow:hidden}',
    '.btn-gold::after{content:"";position:absolute;inset:0;transform:translateX(-125%) skewX(-18deg);background:linear-gradient(90deg,transparent,rgba(255,255,255,.35),transparent);transition:transform .7s cubic-bezier(.22,1,.36,1);pointer-events:none}',
    '.btn-gold:hover::after{transform:translateX(145%) skewX(-18deg)}',

    /* Sticky nav blur polish on scroll (preserves horizontal centering) */
    '.home-page .nav.is-scrolled{backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 14px 36px rgba(10,30,69,.28)}'
  ].join('');
  document.head.appendChild(css);

  var fold = window.innerHeight * 0.92;
  var io = 'IntersectionObserver' in window
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' })
    : null;

  var SELECTOR = [
    '.about-image',
    '.about-content',
    '#domains .eyebrow',
    '#domains h2',
    '#domains .lead',
    '.home-domain-chips > *',
    '#destination-explorer .eyebrow',
    '#destination-explorer h2',
    '#destination-explorer .lead',
    '.destination-region-grid > *',
    '#why .card.dark',
    '#stats-grid > *',
    '#testimonials .testimonial-heading',
    '#testimonials .testimonial-carousel',
    '.home-contact-strip-card'
  ].join(',');

  function tagElements(scope) {
    (scope || document).querySelectorAll(SELECTOR).forEach(function (el, idx) {
      if (el.hasAttribute('data-hm-reveal')) return;
      el.setAttribute('data-hm-reveal', '');
      el.style.transitionDelay = Math.min((idx % 4) * 65, 195) + 'ms';
      if (el.getBoundingClientRect().top < fold || !io) {
        el.classList.add('is-in');
      } else {
        io.observe(el);
      }
    });
  }

  function animateStatNumbers(scope) {
    (scope || document).querySelectorAll('[data-site-stat], #stats-grid strong, #stats-grid .stat-num').forEach(function (el) {
      if (el.dataset.hmCounted) return;
      var raw = (el.textContent || '').trim();
      var match = raw.match(/^([^\d]*?)([\d,]+(?:\.\d+)?)([^\d]*)$/);
      if (!match) return;
      var target = parseFloat(match[2].replace(/,/g, ''));
      if (!target || isNaN(target)) return;
      el.dataset.hmCounted = '1';
      var prefix = match[1], suffix = match[3], decimals = (match[2].split('.')[1] || '').length;
      var t0 = performance.now(), dur = 950;
      function step(now) {
        if (el.dataset.hmCancelled === '1') return;
        var u = Math.min(1, (now - t0) / dur);
        var eased = 1 - Math.pow(1 - u, 3);
        var val = target * eased;
        el.textContent = prefix + val.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;
        if (u < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  function run() {
    tagElements(document);
    animateStatNumbers(document);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }

  if ('MutationObserver' in window) {
    ['home-domain-chips', 'destination-region-grid', 'stats-grid', 'hero-bar'].forEach(function (id) {
      var container = document.getElementById(id) || document.querySelector('.' + id);
      if (!container) return;
      new MutationObserver(function () {
        tagElements(container);
        animateStatNumbers(container);
      }).observe(container, { childList: true, subtree: true });
    });
  }

  var heroBg = document.querySelector('#home .bg img');
  var nav = document.getElementById('nav');
  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY || 0;
      if (heroBg) {
        heroBg.style.transform = 'translate3d(0,' + Math.min(y * 0.14, 90).toFixed(1) + 'px,0) scale(1.04)';
      }
      if (nav) {
        nav.classList.toggle('is-scrolled', y > 24);
      }
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  document.addEventListener('pointermove', function (e) {
    var card = e.target.closest && e.target.closest('.card.dark, .home-contact-strip-card');
    if (!card) return;
    var r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left).toFixed(0) + 'px');
    card.style.setProperty('--my', (e.clientY - r.top).toFixed(0) + 'px');
  }, { passive: true });
})();