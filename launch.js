/* ==========================================================================
   InternAbroads — Architectural Launch Controller (launch.js)
   GPU-only transforms (transform, opacity, clip-path) + View Transitions API
   ========================================================================== */

(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const CITY_META = {
    berlin: {
      title: 'Germany — Berlin & Hamburg',
      coord: 'BERLIN · 52.52°N · 13.40°E',
      countryParam: 'Germany',
      fields: 'Engineering · Information Technology · Business & Finance'
    },
    singapore: {
      title: 'Singapore',
      coord: 'SINGAPORE · 1.35°N · 103.81°E',
      countryParam: 'Singapore',
      fields: 'Software · Finance · Digital Operations'
    },
    dubai: {
      title: 'UAE — Dubai & Abu Dhabi',
      coord: 'DUBAI · 25.20°N · 55.27°E',
      countryParam: 'UAE',
      fields: 'Architecture · Logistics · Hospitality'
    },
    toronto: {
      title: 'Canada — Toronto',
      coord: 'TORONTO · 43.65°N · 79.38°W',
      countryParam: 'Canada',
      fields: 'Marketing · Media · HR & Strategy'
    },
    athens: {
      title: 'Greece — Athens',
      coord: 'ATHENS · 37.98°N · 23.72°E',
      countryParam: 'Greece',
      fields: 'Hospitality · Maritime · Business Development'
    },
    'kuala-lumpur': {
      title: 'Malaysia — Kuala Lumpur',
      coord: 'KUALA LUMPUR · 3.13°N · 101.68°E',
      countryParam: 'Malaysia',
      fields: 'Information Technology · Operations · Finance & Sales'
    }
  };

  const PRELOADER_COORDS = [
    'London · 51.50°N',
    'Singapore · 1.35°N',
    'Dubai · 25.20°N',
    'Tokyo · 35.67°N',
    'Berlin · 52.52°N'
  ];

  const els = {
    preloader: document.getElementById('preloader'),
    preloaderFill: document.getElementById('preloaderFill'),
    preloaderCoords: document.getElementById('preloaderCoords'),
    preloaderPct: document.getElementById('preloaderPct'),
    preloaderSkip: document.getElementById('preloaderSkip'),
    scrollHairline: document.getElementById('scrollHairline'),
    skylineStage: document.getElementById('skylineStage'),
    layerDawn: document.getElementById('layerDawn'),
    layerDusk: document.getElementById('layerDusk'),
    layerNight: document.getElementById('layerNight'),
    editorialMap: document.getElementById('editorialMap'),
    hudBeat1: document.getElementById('hudBeat1'),
    hudBeat2: document.getElementById('hudBeat2'),
    hudBeat3: document.getElementById('hudBeat3'),
    telemetryPhase: document.getElementById('telemetryPhase'),
    briefOverlay: document.getElementById('briefOverlay'),
    briefCoord: document.getElementById('briefCoord'),
    briefTitle: document.getElementById('briefTitle'),
    briefFields: document.getElementById('briefFields'),
    briefRows: document.getElementById('briefRows'),
    briefApplyLink: document.getElementById('briefApplyLink'),
    briefClose: document.getElementById('briefClose')
  };

  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const range01 = (v, a, b) => clamp01((v - a) / (b - a));
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  /* ========================================================================
     1. PRECISION KINETIC PRELOADER SEQUENCE
     ======================================================================== */
  function runPreloader() {
    if (!els.preloader || reducedMotion) {
      document.body.classList.remove('is-preloading');
      if (els.preloader) els.preloader.remove();
      return;
    }

    let dismissed = false;
    let coordIdx = 0;
    const DURATION = 1850;
    const start = performance.now();

    requestAnimationFrame(() => els.preloader.classList.add('is-ready'));

    const coordTimer = setInterval(() => {
      if (dismissed) return;
      coordIdx = (coordIdx + 1) % PRELOADER_COORDS.length;
      els.preloaderCoords.classList.add('is-switching');
      setTimeout(() => {
        if (dismissed) return;
        els.preloaderCoords.textContent = PRELOADER_COORDS[coordIdx];
        els.preloaderCoords.classList.remove('is-switching');
      }, 150);
    }, 340);

    function partCurtain() {
      if (dismissed) return;
      dismissed = true;
      clearInterval(coordTimer);
      document.body.classList.remove('is-preloading');
      els.preloader.classList.add('is-parting');
      setTimeout(() => els.preloader.remove(), 880);
    }

    function tick(now) {
      if (dismissed) return;
      const t = clamp01((now - start) / DURATION);
      const eased = easeOutCubic(t);
      els.preloaderFill.style.transform = `scaleX(${eased.toFixed(4)})`;
      els.preloaderPct.textContent = `${String(Math.round(eased * 100)).padStart(2, '0')}%`;

      if (t >= 1) {
        partCurtain();
        return;
      }
      requestAnimationFrame(tick);
    }

    els.preloaderSkip.addEventListener('click', partCurtain);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !dismissed) partCurtain();
    });
    requestAnimationFrame(tick);
  }

  /* ========================================================================
     2. SCROLL-LINKED HORIZON & ROUTE VECTORS (GPU-ONLY)
     ======================================================================== */
  const routePaths = Array.from(document.querySelectorAll('[data-route]')).map((path) => {
    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;
    path.style.strokeDashoffset = `${length}`;
    return { path, length };
  });

  const parallaxCards = Array.from(document.querySelectorAll('.glass-card[data-parallax]'));
  let scrollRafPending = false;

  function updateScroll() {
    scrollRafPending = false;

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const globalP = maxScroll > 0 ? clamp01(window.scrollY / maxScroll) : 0;
    els.scrollHairline.style.transform = `scaleX(${globalP.toFixed(4)})`;

    // Skyline dawn -> dusk -> night progression
    const rect = els.skylineStage.getBoundingClientRect();
    const travel = els.skylineStage.offsetHeight - window.innerHeight;
    const p = travel > 0 ? clamp01(-rect.top / travel) : 0;

    const duskOp = range01(p, 0.22, 0.50);
    const nightOp = range01(p, 0.52, 0.84);

    els.layerDawn.style.opacity = (1 - duskOp * 0.92).toFixed(3);
    els.layerDusk.style.opacity = (duskOp * (1 - nightOp * 0.85)).toFixed(3);
    els.layerNight.style.opacity = nightOp.toFixed(3);

    if (!reducedMotion) {
      els.layerDawn.style.transform = `translate3d(0, ${(p * -18).toFixed(1)}px, 0) scale(${(1 + p * 0.05).toFixed(3)})`;
      els.layerDusk.style.transform = `translate3d(0, ${((p - 0.35) * -14).toFixed(1)}px, 0) scale(${(1.03 - duskOp * 0.03 + nightOp * 0.04).toFixed(3)})`;
      els.layerNight.style.transform = `scale(${(1.05 - nightOp * 0.05).toFixed(3)})`;
    }

    // Editorial route map intensity & vector draw
    const mapDraw = reducedMotion ? 1 : Math.max(0.18, range01(p, 0.04, 0.78));
    els.editorialMap.style.opacity = (0.28 + mapDraw * 0.44).toFixed(3);
    routePaths.forEach((item, idx) => {
      const segStart = idx * 0.14;
      const segP = reducedMotion ? 1 : range01(mapDraw, segStart, Math.min(1, segStart + 0.42));
      item.path.style.strokeDashoffset = (item.length * (1 - easeOutCubic(segP))).toFixed(1);
    });

    // HUD beats & telemetry
    els.hudBeat1.classList.toggle('is-active', p < 0.30);
    els.hudBeat2.classList.toggle('is-active', p >= 0.30 && p < 0.64);
    els.hudBeat3.classList.toggle('is-active', p >= 0.64);

    const phaseLabel =
      p >= 0.64 ? '03 / NIGHTFALL & CITY LIGHTS' : p >= 0.30 ? '02 / GOLDEN DUSK CORRIDORS' : '01 / DAWN HORIZON';
    if (els.telemetryPhase.textContent !== phaseLabel) {
      els.telemetryPhase.textContent = phaseLabel;
    }

    if (reducedMotion) return;

    // Camera parallax push through glassmorphic program cards
    const vhCenter = window.innerHeight * 0.5;
    for (const card of parallaxCards) {
      if (card.hidden) continue;
      const cRect = card.getBoundingClientRect();
      const offset = cRect.top + cRect.height * 0.5 - vhCenter;
      const speed = parseFloat(card.dataset.parallax || '0');
      card.style.transform = `translate3d(0, ${(offset * speed).toFixed(1)}px, 0)`;
    }
  }

  function onScroll() {
    if (!scrollRafPending) {
      scrollRafPending = true;
      requestAnimationFrame(updateScroll);
    }
  }

  /* ========================================================================
     3. VIEW TRANSITIONS API (FILTERING & SHARED-ELEMENT BRIEF MORPH)
     ======================================================================== */
  function withViewTransition(fn) {
    if (document.startViewTransition && !reducedMotion) {
      document.startViewTransition(fn);
    } else {
      fn();
    }
  }

  document.querySelectorAll('[data-view-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.viewFilter;
      withViewTransition(() => {
        document.querySelectorAll('[data-view-filter]').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        parallaxCards.forEach((card) => {
          const match = filter === 'all' || card.dataset.region === filter;
          card.hidden = !match;
        });
      });
    });
  });

  function formatINR(num) {
    return `₹${Number(num).toLocaleString('en-IN')}`;
  }

  function openBrief(cityKey) {
    const meta = CITY_META[cityKey];
    const budgets = window.InternAbroadCityBudgets ? window.InternAbroadCityBudgets[cityKey] : null;
    if (!meta) return;

    withViewTransition(() => {
      els.briefCoord.textContent = meta.coord;
      els.briefTitle.textContent = meta.title;
      els.briefFields.textContent = meta.fields;
      els.briefApplyLink.href = `apply.html?country=${encodeURIComponent(meta.countryParam)}`;

      els.briefRows.innerHTML = '';
      if (Array.isArray(budgets)) {
        budgets.forEach((row) => {
          const tr = document.createElement('tr');
          tr.innerHTML = `
            <td><strong>${row.duration}</strong></td>
            <td>${formatINR(row.registrationFee)}</td>
            <td>${formatINR(row.accommodationAndFood[0])} – ${formatINR(row.accommodationAndFood[1])}</td>
            <td>${formatINR(row.visaFlightsInsurance[0])} – ${formatINR(row.visaFlightsInsurance[1])}</td>
            <td><strong>${formatINR(row.total[0])} – ${formatINR(row.total[1])}</strong></td>
          `;
          els.briefRows.appendChild(tr);
        });
      }
      els.briefOverlay.hidden = false;
    });
  }

  function closeBrief() {
    if (els.briefOverlay.hidden) return;
    withViewTransition(() => {
      els.briefOverlay.hidden = true;
    });
  }

  document.querySelectorAll('[data-inspect]').forEach((btn) => {
    btn.addEventListener('click', () => openBrief(btn.dataset.inspect));
  });
  els.briefClose.addEventListener('click', closeBrief);
  els.briefOverlay.addEventListener('click', (e) => {
    if (e.target === els.briefOverlay) closeBrief();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !els.briefOverlay.hidden) closeBrief();
  });

  /* ========================================================================
     4. MAGNETIC CURSOR CUES ON PRIMARY ACTIONS
     ======================================================================== */
  if (!reducedMotion && window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.magnetic').forEach((el) => {
      const strength = parseFloat(el.dataset.magnetic || '0.25');
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * strength;
        const dy = (e.clientY - (r.top + r.height / 2)) * strength;
        el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = 'translate3d(0, 0, 0)';
      });
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  runPreloader();
  updateScroll();
})();
