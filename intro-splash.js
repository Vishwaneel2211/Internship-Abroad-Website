/* InternAbroad runway-takeoff intro (~3.8s):
   Proportions-tuned passenger airliner (737/A320 side profile) rolls down the
   runway, rotates, climbs along a contrail, then fades cleanly onto the page.
   Add inside <head> after stylesheet links: <script src="intro-splash.js"></script>
   Test anytime: index.html?splash */
(function () {
  'use strict';

  var CFG = {
    brand: 'InternAbroad',
    splitAt: 6,
    tagline: 'GLOBAL INTERNSHIP OPPORTUNITIES',
    cities: ['TOKYO', 'BERLIN', 'LONDON', 'SINGAPORE', 'NEW YORK', 'MUMBAI'],
    homeOnly: true,
    oncePerSession: true,
    holdMs: 3100,
    fadeMs: 750,
    colors: {
      paper: '#f5f1e8',
      ink: '#0b1e3f',
      muted: '#5d6d88',
      orange: '#ff6414',
      rule: 'rgba(11, 30, 63, 0.13)'
    }
  };

  var force = /[?&]splash\b/.test(location.search);
  var file = location.pathname.split('/').pop();
  if (!force && CFG.homeOnly && file !== '' && file !== 'index.html') return;
  if (!force && window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  try {
    if (!force && CFG.oncePerSession && sessionStorage.getItem('ia-splash')) return;
    sessionStorage.setItem('ia-splash', '1');
  } catch (e) {}

  var root = document.documentElement;

  if (!document.querySelector('link[data-ia-fonts]')) {
    var fontLink = document.createElement('link');
    fontLink.rel = 'stylesheet';
    fontLink.dataset.iaFonts = '1';
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,800&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap';
    root.appendChild(fontLink);
  }

  var style = document.createElement('style');
  style.textContent = [
    'html.ia-lock{overflow:hidden}',
    '#ia-splash{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;',
    'background:radial-gradient(circle at 50% 48%,#faf7f1 0%,' + CFG.colors.paper + ' 70%,#e9e2d4 100%);',
    'color:' + CFG.colors.ink + ';font-family:"Plus Jakarta Sans",system-ui,-apple-system,sans-serif;',
    'overflow:hidden;perspective:1400px;opacity:1;will-change:opacity,transform}',

    '.ia-grid{position:fixed;inset:-20%;z-index:1;pointer-events:none;opacity:.38;',
    'background-image:linear-gradient(to right,' + CFG.colors.rule + ' 1px,transparent 1px),',
    'linear-gradient(to bottom,' + CFG.colors.rule + ' 1px,transparent 1px);',
    'background-size:88px 88px;mask-image:radial-gradient(circle at 50% 50%,#000 18%,transparent 76%);',
    'will-change:transform}',
    '.ia-crop{position:fixed;width:28px;height:28px;z-index:2;pointer-events:none;opacity:.42;',
    'border-color:' + CFG.colors.ink + ';border-style:solid}',
    '.ia-crop--tl{top:26px;left:26px;border-width:1.5px 0 0 1.5px}',
    '.ia-crop--tr{top:26px;right:26px;border-width:1.5px 1.5px 0 0}',
    '.ia-crop--bl{bottom:26px;left:26px;border-width:0 0 1.5px 1.5px}',
    '.ia-crop--br{bottom:26px;right:26px;border-width:0 1.5px 1.5px 0}',

    '.ia-stage{position:relative;z-index:3;width:min(92vw,960px);padding:34px 22px;text-align:center;',
    'transform-style:preserve-3d;will-change:transform,opacity}',

    '.ia-top{display:inline-flex;align-items:center;gap:12px;font-size:11px;font-weight:700;',
    'letter-spacing:.24em;text-transform:uppercase;color:' + CFG.colors.muted + ';',
    'opacity:0;transform:translateY(14px);transition:opacity .65s ease,transform .85s cubic-bezier(.16,1,.3,1)}',
    '.ia-city-box{position:relative;height:1.25em;min-width:10ch;overflow:hidden;text-align:left;color:' + CFG.colors.ink + '}',
    '.ia-city{display:block;will-change:transform,opacity;transition:transform .48s cubic-bezier(.22,1,.36,1),opacity .32s ease}',
    '.ia-stamp{padding:3px 9px;border:1.5px solid ' + CFG.colors.orange + ';border-radius:999px;',
    'color:' + CFG.colors.orange + ';font-size:9px;letter-spacing:.2em;background:rgba(255,100,20,.06);',
    'transform:rotate(-6deg) scale(1.22);opacity:0;transition:transform .55s cubic-bezier(.22,1,.36,1) .28s,opacity .35s ease .28s}',

    '.ia-word{position:relative;display:inline-flex;flex-wrap:wrap;justify-content:center;',
    'margin:14px 0 6px;font-family:"Fraunces",Georgia,serif;font-weight:800;',
    'font-size:clamp(2.8rem,9.2vw,6.9rem);line-height:.96;letter-spacing:-.045em}',
    '.ia-ch{display:inline-block;overflow:hidden;padding:.06em .01em .12em}',
    '.ia-ch > span{display:inline-block;transform:translateY(118%) rotate(5deg);',
    'transition:transform .9s cubic-bezier(.16,1,.3,1);will-change:transform}',
    '.ia-ch.is-acc > span{background:linear-gradient(115deg,#ff5500 0%,#ff8b3d 38%,#ffd09b 50%,#ff6414 64%,#d9480f 100%);',
    'background-size:240% 100%;-webkit-background-clip:text;background-clip:text;color:transparent}',
    '.ia-ch.is-ink > span{color:' + CFG.colors.ink + '}',

    '#ia-splash.is-ready .ia-top{opacity:1;transform:none}',
    '#ia-splash.is-ready .ia-stamp{opacity:1;transform:rotate(-6deg) scale(1)}',
    '#ia-splash.is-ready .ia-ch > span{transform:translateY(0) rotate(0deg);',
    'animation:iaFloat var(--fd,3.6s) ease-in-out var(--dl,0s) infinite}',
    '#ia-splash.is-ready .ia-ch.is-acc > span{animation:iaFloat var(--fd,3.6s) ease-in-out var(--dl,0s) infinite,iaShimmer 4.2s ease-in-out .9s infinite}',

    /* Runway + climbing contrail */
    '.ia-runway-wrap{position:relative;width:min(700px,94vw);height:142px;margin:2px auto 8px}',
    '.ia-runway-svg{width:100%;height:100%;overflow:visible}',
    '.ia-ground{stroke:' + CFG.colors.rule + ';stroke-width:1.6;stroke-linecap:round}',
    '.ia-dashes{stroke:' + CFG.colors.muted + ';stroke-width:1.5;stroke-dasharray:10 12;opacity:.45;',
    'animation:iaRunwayScroll .55s linear infinite}',
    '.ia-takeoff-track{fill:none;stroke:url(#iaGrad);stroke-width:2.2;stroke-linecap:round;',
    'stroke-dasharray:880;stroke-dashoffset:880;',
    'transition:stroke-dashoffset 2.45s cubic-bezier(.55,.04,.22,1) .3s}',
    '.ia-trail-glow{fill:none;stroke:rgba(255,100,20,.16);stroke-width:8;stroke-linecap:round;',
    'stroke-dasharray:880;stroke-dashoffset:880;',
    'transition:stroke-dashoffset 2.45s cubic-bezier(.55,.04,.22,1) .3s}',
    '.ia-liftoff-ring{fill:none;stroke:' + CFG.colors.orange + ';stroke-width:1.5;opacity:0}',

    /* Passenger jet lifts slightly above runway line on roll, then rotates & climbs */
    '.ia-takeoff-plane{offset-path:path("M 26 108 L 245 108 C 355 108 465 62 666 12");',
    'offset-rotate:auto;offset-distance:0%;opacity:0;',
    'filter:drop-shadow(0 8px 14px rgba(11,30,63,.16));',
    'transition:offset-distance 2.45s cubic-bezier(.55,.04,.22,1) .3s,opacity .25s ease .3s}',

    '#ia-splash.is-ready .ia-takeoff-track,#ia-splash.is-ready .ia-trail-glow{stroke-dashoffset:0}',
    '#ia-splash.is-ready .ia-takeoff-plane{opacity:1;offset-distance:100%}',
    '#ia-splash.is-ready .ia-liftoff-ring{animation:iaLiftoff 1.2s ease-out 1.3s forwards}',

    '.ia-tag{font-size:clamp(.72rem,1.35vw,.9rem);font-weight:600;letter-spacing:.32em;',
    'opacity:0;transform:translateY(10px);transition:opacity .7s ease .65s,transform .85s cubic-bezier(.16,1,.3,1) .65s}',
    '#ia-splash.is-ready .ia-tag{opacity:.86;transform:none}',

    '.ia-rule{width:min(260px,56vw);height:2px;margin:16px auto 0;background:' + CFG.colors.rule + ';border-radius:99px;overflow:hidden}',
    '.ia-rule > i{display:block;height:100%;width:100%;background:linear-gradient(90deg,' + CFG.colors.ink + ',' + CFG.colors.orange + ');',
    'transform:scaleX(0);transform-origin:left;transition:transform 2.85s cubic-bezier(.22,1,.36,1) .15s}',
    '#ia-splash.is-ready .ia-rule > i{transform:scaleX(1)}',

    '@keyframes iaFloat{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-3px) rotate(-.4deg)}}',
    '@keyframes iaShimmer{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}',
    '@keyframes iaRunwayScroll{from{stroke-dashoffset:0}to{stroke-dashoffset:22}}',
    '@keyframes iaLiftoff{0%{r:3;opacity:.75}100%{r:30;opacity:0}}',

    '.ia-skip{position:fixed;right:26px;bottom:26px;z-index:5;padding:10px 18px;',
    'border:1px solid ' + CFG.colors.rule + ';border-radius:999px;background:rgba(255,255,255,.92);',
    'backdrop-filter:blur(8px);color:' + CFG.colors.ink + ';font:700 10.5px/1 "Plus Jakarta Sans",sans-serif;',
    'letter-spacing:.16em;text-transform:uppercase;cursor:pointer;',
    'box-shadow:0 10px 28px rgba(11,30,63,.08);transition:transform .25s ease,border-color .25s ease}',
    '.ia-skip:hover{transform:translateY(-2px);border-color:' + CFG.colors.orange + '}'
  ].join('');
  root.appendChild(style);

  var charsHtml = CFG.brand.split('').map(function (ch, idx) {
    var isAcc = idx >= CFG.splitAt;
    var delay = (0.12 + idx * 0.034).toFixed(3);
    var fd = (3.2 + (idx % 4) * 0.35).toFixed(2) + 's';
    var floatDelay = (1.0 + idx * 0.12).toFixed(2) + 's';
    return '<span class="ia-ch ' + (isAcc ? 'is-acc' : 'is-ink') + '">' +
      '<span style="transition-delay:' + delay + 's;--fd:' + fd + ';--dl:' + floatDelay + '">' + ch + '</span>' +
      '</span>';
  }).join('');

  var box = document.createElement('div');
  box.id = 'ia-splash';
  box.setAttribute('role', 'presentation');
  box.innerHTML = [
    '<div class="ia-grid"></div>',
    '<div class="ia-crop ia-crop--tl"></div>',
    '<div class="ia-crop ia-crop--tr"></div>',
    '<div class="ia-crop ia-crop--bl"></div>',
    '<div class="ia-crop ia-crop--br"></div>',
    '<div class="ia-stage">',
      '<div class="ia-top">',
        '<span>NEXT DEPARTURE</span>',
        '<span class="ia-city-box"><span class="ia-city" id="iaCity">' + CFG.cities[0] + '</span></span>',
        '<span class="ia-stamp">COHORT \'26</span>',
      '</div>',
      '<div class="ia-word">' + charsHtml + '</div>',
      '<div class="ia-runway-wrap">',
        '<svg class="ia-runway-svg" viewBox="0 0 700 142" aria-hidden="true">',
          '<defs>',
            '<linearGradient id="iaGrad" x1="0%" y1="100%" x2="100%" y2="0%">',
              '<stop offset="0%" stop-color="' + CFG.colors.ink + '"/>',
              '<stop offset="45%" stop-color="' + CFG.colors.orange + '"/>',
              '<stop offset="100%" stop-color="#ff9a52"/>',
            '</linearGradient>',
            '<linearGradient id="iaBody" x1="0%" y1="0%" x2="100%" y2="0%">',
              '<stop offset="0%" stop-color="#173463"/>',
              '<stop offset="55%" stop-color="' + CFG.colors.ink + '"/>',
              '<stop offset="100%" stop-color="#224680"/>',
            '</linearGradient>',
          '</defs>',
          '<line class="ia-ground" x1="16" y1="118" x2="684" y2="118"/>',
          '<line class="ia-dashes" x1="28" y1="118" x2="365" y2="118"/>',
          '<path class="ia-trail-glow" d="M 26 108 L 245 108 C 355 108 465 62 666 12"/>',
          '<path class="ia-takeoff-track" d="M 26 108 L 245 108 C 355 108 465 62 666 12"/>',
          '<circle class="ia-liftoff-ring" cx="275" cy="108" r="3"/>',

          /* Realistic passenger airliner (737/A320 side profile, scaled ~1.35x) */
          '<g class="ia-takeoff-plane" transform="translate(-6,-10) scale(1.25)">',
            /* Far-side wing (subtle depth) */
            '<path d="M 4 2 L -28 -14 L -39 -14 L -16 2 Z" fill="#2b4d85" opacity=".75"/>',
            /* Tall swept vertical tail fin */
            '<path d="M -52 -2 L -73 -29 L -53 -29 L -33 -2 Z" fill="' + CFG.colors.ink + '"/>',
            /* Orange livery stripe on tail & cheatline */
            '<path d="M -64 -16 L -53 -16 L -44 -3 L -56 -3 Z" fill="' + CFG.colors.orange + '"/>',
            '<path d="M -55 4 L 38 4 L 46 6.5 L -58 6.5 Z" fill="' + CFG.colors.orange + '" opacity=".92"/>',
            /* Rear horizontal stabilizer */
            '<path d="M -55 0 L -70 -9 L -49 -7 L -41 1 Z" fill="#1d3c6e"/>',
            /* Long passenger fuselage + rounded nose radome */
            '<path d="M -62 1.5 Q -62 -6.5 -48 -6.5 L 36 -6.5 Q 54 -6.5 64 0.5 Q 54 8 34 8 L -50 8 Q -62 8 -62 1.5 Z" fill="url(#iaBody)"/>',
            /* Cockpit windshield */
            '<path d="M 46 -4.5 L 55 -2.2 L 47 -1.2 Z" fill="#f5f1e8"/>',
            /* Passenger cabin windows */
            '<g fill="#f5f1e8" opacity=".95">',
              '<rect x="34" y="-3.2" width="2.4" height="1.8" rx=".7"/>',
              '<rect x="28.5" y="-3.2" width="2.4" height="1.8" rx=".7"/>',
              '<rect x="23" y="-3.2" width="2.4" height="1.8" rx=".7"/>',
              '<rect x="17.5" y="-3.2" width="2.4" height="1.8" rx=".7"/>',
              '<rect x="12" y="-3.2" width="2.4" height="1.8" rx=".7"/>',
              '<rect x="6.5" y="-3.2" width="2.4" height="1.8" rx=".7"/>',
              '<rect x="1" y="-3.2" width="2.4" height="1.8" rx=".7"/>',
              '<rect x="-4.5" y="-3.2" width="2.4" height="1.8" rx=".7"/>',
              '<rect x="-10" y="-3.2" width="2.4" height="1.8" rx=".7"/>',
              '<rect x="-15.5" y="-3.2" width="2.4" height="1.8" rx=".7"/>',
              '<rect x="-21" y="-3.2" width="2.4" height="1.8" rx=".7"/>',
              '<rect x="-26.5" y="-3.2" width="2.4" height="1.8" rx=".7"/>',
              '<rect x="-32" y="-3.2" width="2.4" height="1.8" rx=".7"/>',
              '<rect x="-37.5" y="-3.2" width="2.4" height="1.8" rx=".7"/>',
            '</g>',
            /* Near-side swept main wing + sharklet winglet */
            '<path d="M 14 4 L -24 26 L -40 26 L -12 4 Z" fill="' + CFG.colors.ink + '"/>',
            '<path d="M -40 26 L -46 18 L -39 18 L -35 26 Z" fill="' + CFG.colors.orange + '"/>',
            /* Under-wing turbofan engine pod */
            '<path d="M -2 6.5 L 18 6.5 Q 23 10.5 18 14.5 L -2 14.5 Q -6 10.5 -2 6.5 Z" fill="#0d2244"/>',
            '<ellipse cx="18.5" cy="10.5" rx="1.6" ry="3.8" fill="' + CFG.colors.orange + '"/>',
          '</g>',
        '</svg>',
      '</div>',
      '<div class="ia-tag">' + CFG.tagline + '</div>',
      '<div class="ia-rule"><i></i></div>',
    '</div>',
    '<button type="button" class="ia-skip">Enter site</button>'
  ].join('');

  root.classList.add('ia-lock');
  root.appendChild(box);

  var stage = box.querySelector('.ia-stage');
  var grid = box.querySelector('.ia-grid');
  var skipBtn = box.querySelector('.ia-skip');
  var cityEl = box.querySelector('#iaCity');

  var targetX = 0, targetY = 0, curX = 0, curY = 0, rafId = 0, exiting = false, done = false;

  function onMove(e) {
    targetX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetY = (e.clientY / window.innerHeight - 0.5) * 2;
  }

  function tickTilt() {
    if (done || exiting) return;
    curX += (targetX - curX) * 0.08;
    curY += (targetY - curY) * 0.08;
    stage.style.transform =
      'translate3d(' + (curX * 12).toFixed(2) + 'px,' + (curY * 8).toFixed(2) + 'px,0)' +
      ' rotateX(' + (-curY * 5.2).toFixed(2) + 'deg)' +
      ' rotateY(' + (curX * 6.2).toFixed(2) + 'deg)';
    grid.style.transform =
      'translate3d(' + (-curX * 26).toFixed(1) + 'px,' + (-curY * 18).toFixed(1) + 'px,0)';
    rafId = requestAnimationFrame(tickTilt);
  }

  var cityIdx = 0;
  var cityTimer = setInterval(function () {
    if (exiting || done) return;
    cityIdx = (cityIdx + 1) % CFG.cities.length;
    cityEl.style.opacity = '0';
    cityEl.style.transform = 'translateY(-110%)';
    setTimeout(function () {
      if (exiting || done) return;
      cityEl.textContent = CFG.cities[cityIdx];
      cityEl.style.transition = 'none';
      cityEl.style.transform = 'translateY(110%)';
      requestAnimationFrame(function () {
        cityEl.style.transition = 'transform .48s cubic-bezier(.22,1,.36,1),opacity .32s ease';
        cityEl.style.opacity = '1';
        cityEl.style.transform = 'translateY(0)';
      });
    }, 180);
  }, 540);

  function cleanup() {
    if (done) return;
    done = true;
    cancelAnimationFrame(rafId);
    clearInterval(cityTimer);
    clearTimeout(exitTimer);
    clearTimeout(killTimer);
    window.removeEventListener('pointermove', onMove);
    document.removeEventListener('keydown', onKey);
    if (box.parentNode) box.parentNode.removeChild(box);
    root.classList.remove('ia-lock');
  }

  function exitIntro() {
    if (exiting || done) return;
    exiting = true;
    cancelAnimationFrame(rafId);
    clearInterval(cityTimer);

    var fadeAnim = box.animate([
      { opacity: 1, transform: 'scale(1)' },
      { opacity: 0, transform: 'scale(1.03)' }
    ], { duration: CFG.fadeMs, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' });

    fadeAnim.onfinish = cleanup;
    setTimeout(cleanup, CFG.fadeMs + 300);
  }

  function onKey(e) {
    if (e.key === 'Escape') exitIntro();
  }

  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      box.classList.add('is-ready');
      rafId = requestAnimationFrame(tickTilt);
    });
  });

  window.addEventListener('pointermove', onMove, { passive: true });
  skipBtn.addEventListener('click', exitIntro);
  document.addEventListener('keydown', onKey);
  window.addEventListener('pageshow', function (e) {
    if (e.persisted) cleanup();
  });

  var exitTimer = setTimeout(exitIntro, CFG.holdMs);
  var killTimer = setTimeout(cleanup, CFG.holdMs + 2200);
})();