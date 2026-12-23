/* About us: "Flying interns worldwide" flight-deck radar card.
   Dotted world map with city lights, golden arcs from Mumbai to
   every destination, a plane on the active route with a live LAT/LON readout, and a HUD with route details, a progress
   gauge and < > controls. Auto-advances; pauses on hover/focus, for a while after a manual click, off screen and in
   background tabs. The two stat badges (editable in the CMS) are moved into the card footer. */
(() => {
  'use strict';
  const frame = document.querySelector('#about .about-image');
  if (!frame || frame.querySelector('.afm')) return;

  const HUB = { city: 'Mumbai', code: 'BOM', lat: 19.09, lon: 72.87 };
  // lx / ly: label offset, la: label anchor (design units)
  const DESTS = [
    { country: 'Germany', city: 'Berlin', code: 'BER', flag: 'germany', lat: 52.52, lon: 13.40, lx: 9, ly: 4 },
    { country: 'UAE', city: 'Dubai', code: 'DXB', flag: 'uae', lat: 25.20, lon: 55.27, lx: 8, ly: -9 },
    { country: 'Singapore', city: 'Singapore', code: 'SIN', flag: 'singapore', lat: 1.35, lon: 103.82, lx: 9, ly: 8 },
    { country: 'Canada', city: 'Toronto', code: 'YYZ', flag: 'canada', lat: 43.65, lon: -79.38, lx: -10, ly: -6, la: 'end' },
    { country: 'Greece', city: 'Athens', code: 'ATH', flag: 'greece', lat: 37.98, lon: 23.73, lx: -9, ly: 5, la: 'end' },
    { country: 'Saudi Arabia', city: 'Riyadh', code: 'RUH', flag: 'saudi-arabia', lat: 24.71, lon: 46.68, lx: -8, ly: 17, la: 'end' },
    { country: 'Malaysia', city: 'Kuala Lumpur', code: 'KUL', flag: 'malaysia', lat: 3.14, lon: 101.69, lx: 10, ly: -5 },
    { country: 'USA', city: 'New York', code: 'JFK', flag: 'usa', lat: 40.71, lon: -74.0, lx: -10, ly: 16, la: 'end' },
    { country: 'Turkey', city: 'Istanbul', code: 'IST', flag: 'turkey', lat: 41.01, lon: 28.98, lx: 8, ly: -8 },
    { country: 'GCC', city: 'Doha', code: 'DOH', flag: 'qatar', lat: 25.29, lon: 51.53, lx: -6, ly: -10, la: 'end', full: 'the GCC' }
  ];
  const N = DESTS.length;
  const LIGHTS = [[40.7, -74], [34, -118.2], [41.9, -87.6], [29.8, -95.4], [43.7, -79.4], [45.5, -73.6], [49.3, -123.1], [19.4, -99.1], [-23.5, -46.6], [-34.6, -58.4], [4.7, -74.1],
    [51.5, -0.1], [48.9, 2.35], [40.4, -3.7], [41.9, 12.5], [52.5, 13.4], [55.8, 37.6], [59.3, 18.1], [30, 31.2], [6.5, 3.4], [-1.3, 36.8], [-26.2, 28], [24.7, 46.7], [25.2, 55.3],
    [28.6, 77.2], [13, 77.6], [22.6, 88.4], [23.8, 90.4], [13.8, 100.5], [1.35, 103.8], [-6.2, 106.8], [14.6, 121], [22.3, 114.2], [31.2, 121.5], [39.9, 116.4], [37.6, 127], [35.7, 139.7], [-33.9, 151.2], [-37.8, 145]];

  /* ---- projection: equirectangular, same as assets/images/world-map-dots.svg (1400 x 564) ---- */
  const W = 1000, H = 560, K = 1400 / 360, X0 = 194, YT = 30, OY = 50, S = 1000 / 1128;
  const geo = (lat, lon) => [((lon + 180) * K - X0) * S, ((86.9 - lat) * K - YT) * S + OY];
  const ungeo = (x, y) => [86.9 - ((y - OY) / S + YT) / K, (x / S + X0) / K - 180];
  const kmBetween = (a, b) => {
    const r = Math.PI / 180, dLat = (b.lat - a.lat) * r, dLon = (b.lon - a.lon) * r;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLon / 2) ** 2;
    return 2 * 6371 * Math.asin(Math.sqrt(h));
  };
  DESTS.forEach(d => {
    d.km = Math.round(kmBetween(HUB, d) / 10) * 10;
    const mins = Math.round((d.km / 820 + .5) * 60 / 5) * 5; // cruise ~820 km/h + taxi / climb
    d.time = `${Math.floor(mins / 60)}H ${String(mins % 60).padStart(2, '0')}M`;
  });

  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.append(e); return e; };
  const ICON = {
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>',
    radio: '<svg class="ic-radio" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="2.2" fill="currentColor"/><path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4M4.9 4.9a10 10 0 0 0 0 14.2M19.1 4.9a10 10 0 0 1 0 14.2"/></svg>',
    pulse: '<svg class="ic-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12h4l2.5-6 4 12 3-9 2 3H22"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="M7.5 12.5l3 3 6-6.5" fill="none" stroke="#0E1A2E" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    plane: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/></svg>',
    cross: '<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><circle cx="13" cy="13" r="6"/><path d="M13 1v8M13 17v8M1 13h8M17 13h8"/></svg>'
  };

  /* ---- markup ---- */
  const card = document.createElement('div');
  card.className = 'afm';
  card.setAttribute('role', 'group');
  card.setAttribute('aria-label', 'Flight routes from Mumbai to ' + DESTS.map(d => d.country).join(', '));
  card.innerHTML = `
    <div class="afm-head">
      <div><div class="afm-title">Flying interns worldwide</div><span class="afm-tag">Flight deck // Live tracking</span><span class="afm-sub">Routes from Mumbai to our destinations</span></div>
      <div class="afm-side"><span class="afm-live">${ICON.radio}<span class="afm-live-txt">Live radar</span>${ICON.pulse}</span><span class="afm-hubinfo">HUB: ${HUB.code} / ACTIVE: ${N}</span></div>
    </div>
    <div class="afm-map">
      <span class="afm-cross tl">${ICON.cross}</span><span class="afm-cross tr">${ICON.cross}</span><span class="afm-cross bl">${ICON.cross}</span><span class="afm-cross br">${ICON.cross}</span>
    </div>
    <div class="afm-hud">
      <span class="c tl"></span><span class="c tr"></span><span class="c bl"></span><span class="c br"></span>
      <span class="afm-flag"><span><img alt="" width="38" height="27"></span></span>
      <div class="afm-info">
        <b class="afm-route-name"></b>
        <span class="afm-status"><span class="afm-status-ic"></span><span class="afm-status-txt"></span></span>
        <div class="afm-meta"></div>
      </div>
      <div class="afm-gauge" aria-hidden="true">
        <svg viewBox="0 0 104 104"><circle class="g-ticks" cx="52" cy="52" r="48"/><circle class="g-track" cx="52" cy="52" r="40"/><circle class="g-fill" cx="52" cy="52" r="40" stroke-dasharray="0 251.3"/><circle class="g-core" cx="52" cy="52" r="31"/></svg>
        <span class="afm-count"></span>
      </div>
      <span class="afm-bar" aria-hidden="true"><b></b><i></i></span>
      <div class="afm-ctrl">
        <button type="button" class="afm-nav" data-dir="-1" aria-label="Previous route">${ICON.prev}</button>
        <button type="button" class="afm-nav" data-dir="1" aria-label="Next route">${ICON.next}</button>
      </div>
      <span class="afm-deco" aria-hidden="true"></span>
    </div>
    <div class="afm-foot"></div>
    <span class="skip afm-sr" aria-live="polite"></span>`;

  /* ---- svg map ---- */
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: 'xMidYMid meet', 'aria-hidden': 'true', focusable: 'false' });
  const defs = el('defs', {}, svg);
  const mkGlow = (id, sd) => { const f = el('filter', { id, x: '-50%', y: '-50%', width: '200%', height: '200%' }, defs); el('feGaussianBlur', { stdDeviation: sd, result: 'b' }, f); const m = el('feMerge', {}, f); el('feMergeNode', { in: 'b' }, m); el('feMergeNode', { in: 'SourceGraphic' }, m); };
  mkGlow('afmGlow', 2.6); mkGlow('afmGlowSm', 1.6);
  const big = el('filter', { id: 'afmBlur', x: '-100%', y: '-100%', width: '300%', height: '300%' }, defs); el('feGaussianBlur', { stdDeviation: 6 }, big);
  const trailGrad = el('linearGradient', { id: 'afmTrailGrad', gradientUnits: 'userSpaceOnUse' }, defs);
  el('stop', { offset: '0', 'stop-color': '#22D3EE', 'stop-opacity': '.1' }, trailGrad);
  el('stop', { offset: '.75', 'stop-color': '#22D3EE', 'stop-opacity': '1' }, trailGrad);
  el('stop', { offset: '1', 'stop-color': '#E0FBFF', 'stop-opacity': '1' }, trailGrad);

  const gLand = el('g', {}, svg);
  const gLights = el('g', {}, svg);
  LIGHTS.forEach(([la, lo]) => { const [x, y] = geo(la, lo); el('circle', { cx: x, cy: y, r: 1.6, fill: '#67E8F9', opacity: .85, filter: 'url(#afmGlowSm)' }, gLights); });


  const [hx, hy] = geo(HUB.lat, HUB.lon);
  const gArcs = el('g', {}, svg), gTrail = el('g', {}, svg), gPins = el('g', {}, svg);
  DESTS.forEach(d => {
    const [x, y] = geo(d.lat, d.lon);
    const dist = Math.hypot(x - hx, y - hy), lift = Math.min(25 + dist * .28, 190);
    const cx = (hx + x) / 2, cy = Math.min(hy, y) - lift;
    d.x = x; d.y = y;
    d.path = `M${hx.toFixed(1)} ${hy.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
    d.arc = el('path', { d: d.path, class: 'afm-arc' }, gArcs);
    const g = el('g', { class: 'afm-dest' }, gPins);
    d.ping = el('circle', { cx: x, cy: y, r: 6, class: 'afm-ping' }, g);
    el('circle', { cx: x, cy: y, r: 4.2, class: 'afm-pin' }, g);
    el('text', { x: x + d.lx, y: y + d.ly, 'text-anchor': d.la || 'start' }, g).textContent = d.country;
    d.g = g;
  });
  const trail = el('path', { class: 'afm-trail', opacity: 0 }, gTrail);
  const hub = el('g', { class: 'afm-hub' }, svg);
  el('circle', { cx: hx, cy: hy, r: 16, fill: '#F5B942', opacity: .55, filter: 'url(#afmBlur)' }, hub);
  el('circle', { cx: hx, cy: hy, r: 8, fill: '#F5B942' }, hub);
  el('circle', { cx: hx, cy: hy, r: 4, fill: '#FFF6DE' }, hub);
  el('text', { x: hx - 6, y: hy + 30, 'text-anchor': 'middle' }, hub).textContent = 'Mumbai';

  // live LAT / LON readout that follows the plane
  const readout = el('g', { opacity: 0 }, svg);
  const roLine = el('line', { class: 'afm-readout-line' }, readout);
  const roLat = el('text', { class: 'afm-readout' }, readout), roLon = el('text', { class: 'afm-readout' }, readout);
  const plane = el('g', { opacity: 0 }, svg);
  el('path', { d: 'M15 0L6-2.4-1.5-12h-3.3L-.9-2.4-9-2.1-12-6h-2.4l1.8 6-1.8 6H-12l3-3.9 8.1.3L-4.8 12h3.3L6 2.4z', fill: '#F2FEFF', stroke: '#67E8F9', 'stroke-width': .8, filter: 'url(#afmGlow)', transform: 'scale(1.25)' }, plane);

  // land: the site's dotted map, drawn dense so continents read as solid shapes
  fetch('assets/images/world-map-dots.svg').then(r => r.ok ? r.text() : Promise.reject()).then(txt => {
    let d = '';
    const re = /M([\d.]+) ([\d.]+)h0/g; let m;
    while ((m = re.exec(txt))) {
      const X = +m[1], Y = +m[2];
      if (X < X0 - 10 || X > X0 + 1140) continue;
      d += `M${((X - X0) * S).toFixed(1)} ${((Y - YT) * S + OY).toFixed(1)}h0`;
    }
    el('path', { d, stroke: '#1E3150', 'stroke-width': 5.4, 'stroke-linecap': 'round', fill: 'none' }, gLand);
    el('path', { d, stroke: '#2B4268', 'stroke-width': 2, 'stroke-linecap': 'round', fill: 'none', opacity: .75 }, gLand);
  }).catch(() => {
    el('image', { href: 'assets/images/world-map-dots.svg', x: -X0 * S, y: -YT * S + OY, width: 1400 * S, height: 564 * S, opacity: .3 }, gLand);
  });

  /* ---- mount (CMS badges move into the footer; the old photo is removed) ---- */
  card.querySelector('.afm-map').append(svg);
  const badges = frame.querySelector('.about-image-badges');
  if (badges) {
    card.querySelector('.afm-foot').append(badges);
    const dep = badges.querySelector('.about-image-badge:nth-child(2) i');
    if (dep) dep.className = 'fa-solid fa-briefcase';
  } else card.querySelector('.afm-foot').remove();
  const oldImg = frame.querySelector(':scope > img, :scope > picture');
  if (oldImg) oldImg.remove();
  frame.classList.add('has-flight-map');
  frame.prepend(card);

  /* ---- text in the map keeps a readable on-screen size ---- */
  const sizeText = () => {
    const w = svg.getBoundingClientRect().width || 600, s = W / w;
    gPins.style.fontSize = (11.5 * s).toFixed(1) + 'px';
    hub.style.fontSize = (12.5 * s).toFixed(1) + 'px';
    readout.style.fontSize = (8.5 * s).toFixed(1) + 'px';
    card.classList.toggle('is-compact', w < 430);
  };
  sizeText();
  if ('ResizeObserver' in window) new ResizeObserver(sizeText).observe(svg);

  /* ---- HUD ---- */
  const $ = s => card.querySelector(s);
  const flagImg = $('.afm-flag img'), info = $('.afm-info'), routeName = $('.afm-route-name'), status = $('.afm-status');
  const statusIc = $('.afm-status-ic'), statusTxt = $('.afm-status-txt'), meta = $('.afm-meta'), barFill = $('.afm-bar b'), barKnob = $('.afm-bar i');
  const gFill = $('.g-fill'), count = $('.afm-count'), sr = $('.afm-sr'), liveTxt = $('.afm-live-txt');
  const pad = n => String(n).padStart(2, '0');
  const CIRC = 2 * Math.PI * 40;
  const setText = (d, n, landed) => {
    flagImg.src = `assets/images/flags/${d.flag}.svg`;
    routeName.textContent = `${HUB.city} (${HUB.code}) \u2192 ${d.city} (${d.code})`;
    status.classList.toggle('flying', !landed);
    statusIc.innerHTML = landed ? ICON.check : ICON.plane;
    statusTxt.textContent = landed ? 'Landed \u2022 Flight completed' : `In flight \u2022 En route to ${d.full || d.country}`;
    meta.innerHTML = `<span>Distance: <b>${d.km.toLocaleString('en-US')} km</b></span> <i>|</i> <span>Flight time: <b>${d.time}</b></span> <i>|</i> <span>Status: <b>${landed ? 'Landed' : 'In flight'}</b></span>`;
    count.innerHTML = `${pad(n + 1)}<span>&nbsp;/&nbsp;${pad(N)}</span>`;
  };
  let swapTimer = 0, shown = '';
  const showRoute = (n, landed) => {
    const key = n + (landed ? 'L' : 'F');
    if (key === shown) return; shown = key;
    clearTimeout(swapTimer);
    info.classList.add('swap');
    swapTimer = setTimeout(() => { setText(DESTS[n], n, landed); info.classList.remove('swap'); }, 160);
  };
  const setProgress = (n, p) => {
    const all = (n + p) / N * 100;
    barFill.style.width = all.toFixed(2) + '%';
    barKnob.style.left = all.toFixed(2) + '%';
    gFill.setAttribute('stroke-dasharray', `${(p * CIRC).toFixed(1)} ${CIRC.toFixed(1)}`);
  };
  const setReadout = (x, y) => {
    const [la, lo] = ungeo(x, y), right = x < 820;
    const tx = right ? x + 26 : x - 26, anchor = right ? 'start' : 'end';
    roLine.setAttribute('x1', x); roLine.setAttribute('y1', y); roLine.setAttribute('x2', tx); roLine.setAttribute('y2', y - 14);
    [[roLat, `LAT ${la.toFixed(2)}`, y - 24], [roLon, `LON ${lo.toFixed(2)}`, y - 13]].forEach(([t, s, ty]) => { t.textContent = s; t.setAttribute('x', tx); t.setAttribute('y', ty); t.setAttribute('text-anchor', anchor); });
  };

  /* ---- animation ---- */
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FLY = 3000, HOLD = 1700, MANUAL_PAUSE = 9000;
  let i = 0, phase = 'fly', t0 = 0, raf = 0, visible = true, hovering = false, manualUntil = 0, len = 0, stoppedAt = 0;
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const paintPaused = () => {
    const paused = hovering || performance.now() < manualUntil;
    card.classList.toggle('is-paused', paused);
    liveTxt.textContent = paused ? 'Paused' : 'Live radar';
  };
  const placePlane = (L, show) => {
    const a = trail.getPointAtLength(L);
    const [p0, p1] = L + 1 <= len ? [a, trail.getPointAtLength(L + 1)] : [trail.getPointAtLength(Math.max(L - 1, 0)), a];
    plane.setAttribute('transform', `translate(${a.x.toFixed(2)} ${a.y.toFixed(2)}) rotate(${(Math.atan2(p1.y - p0.y, p1.x - p0.x) * 180 / Math.PI).toFixed(1)})`);
    plane.setAttribute('opacity', show ? 1 : 0);
    readout.setAttribute('opacity', show ? 1 : 0);
    if (show) setReadout(a.x, a.y);
  };
  function select(n, now) {
    DESTS.forEach((d, k) => { d.arc.classList.toggle('active', k === n); d.g.classList.toggle('active', k === n); });
    const d = DESTS[n];
    trail.setAttribute('d', d.path);
    len = trail.getTotalLength();
    const a = trail.getPointAtLength(0), b = trail.getPointAtLength(len);
    trailGrad.setAttribute('x1', a.x); trailGrad.setAttribute('y1', a.y); trailGrad.setAttribute('x2', b.x); trailGrad.setAttribute('y2', b.y);
    trail.setAttribute('stroke-dasharray', `${len} ${len}`);
    trail.setAttribute('opacity', 1);
    i = n; t0 = now;
    if (reduce) { land(); return; }
    phase = 'fly';
    showRoute(n, false);
    draw(0);
  }
  function draw(p) {
    const L = ease(p) * len;
    trail.setAttribute('stroke-dashoffset', (len - L).toFixed(2));
    placePlane(L, true);
    setProgress(i, p);
  }
  function land() {
    phase = 'hold';
    trail.setAttribute('stroke-dashoffset', 0);
    placePlane(len, reduce);
    if (!reduce) { const d = DESTS[i]; d.ping.classList.remove('go'); void d.ping.getBBox(); d.ping.classList.add('go'); }
    showRoute(i, true);
    setProgress(i, 1);
  }
  function tick(now) {
    raf = requestAnimationFrame(tick);
    paintPaused();
    const t = now - t0;
    if (phase === 'fly') { if (t >= FLY) { draw(1); land(); t0 = now; } else draw(t / FLY); }
    else if (t >= HOLD && !hovering && now >= manualUntil) select((i + 1) % N, now);
  }
  const play = () => {
    if (raf || reduce) return;
    if (stoppedAt) { const gap = performance.now() - stoppedAt; t0 += gap; if (manualUntil) manualUntil += gap; stoppedAt = 0; }
    raf = requestAnimationFrame(tick);
  };
  const stop = () => { if (raf) { cancelAnimationFrame(raf); raf = 0; stoppedAt = performance.now(); } };

  /* ---- controls ---- */
  card.addEventListener('click', e => {
    const b = e.target.closest('.afm-nav'); if (!b) return;
    const now = performance.now();
    manualUntil = now + MANUAL_PAUSE;
    select((i + Number(b.dataset.dir) + N) % N, now);
    const d = DESTS[i];
    sr.textContent = `Route ${i + 1} of ${N}: Mumbai to ${d.city}, ${d.full || d.country}, ${d.km.toLocaleString('en-US')} kilometres`;
    paintPaused();
  });
  card.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { hovering = true; paintPaused(); } });
  card.addEventListener('pointerleave', () => { hovering = false; paintPaused(); });
  card.addEventListener('focusin', () => { hovering = true; paintPaused(); });
  card.addEventListener('focusout', e => { if (!card.contains(e.relatedTarget)) { hovering = false; paintPaused(); } });

  setText(DESTS[0], 0, reduce);
  select(0, performance.now());
  if (reduce) return;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(es => { visible = es[0].isIntersecting; visible && !document.hidden ? play() : stop(); }, { threshold: .12 }).observe(frame);
  } else play();
  document.addEventListener('visibilitychange', () => { document.hidden ? stop() : visible && play(); });
})();
