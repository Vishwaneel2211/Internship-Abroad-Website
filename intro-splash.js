/* InternAbroad editorial intro (~5.0s):
   Unified paper canvas, passenger airliner climbing in an upper-sky lane,
   center-aligned editorial lockup with "Internship Portal" subtitle,
   stick-figure interview scene (new joinee walking to the chair and sitting
   down across from two interviewers at a desk), and a clean fade-out onto
   the home page.
   Add inside <head> after stylesheet links: <script src="intro-splash.js"></script>
   Test anytime: index.html?splash */
(function () {
  'use strict';

  var CFG = {
    brand: 'InternAbroads',
    subtitle: 'Internship Portal',
    splitAt: 6,
    tagline: 'GLOBAL INTERNSHIP OPPORTUNITIES',
    cities: ['TOKYO', 'BERLIN', 'LONDON', 'SINGAPORE', 'NEW YORK', 'MUMBAI'],
    homeOnly: true,
    oncePerSession: true,
    holdMs: 4350,
    fadeMs: 3600,
    colors: {
      paper: '#f5f1e8',
      ink: '#0b1e3f',
      muted: '#5d6d88',
      orange: '#ff6414',
      rule: 'rgba(11, 30, 63, 0.14)'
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
    'background:transparent;color:' + CFG.colors.ink + ';font-family:"Plus Jakarta Sans",system-ui,-apple-system,sans-serif;',
    'overflow:hidden;perspective:1400px}',
    '.ia-sheet{position:fixed;inset:0;display:grid;place-items:center;',
    'background:radial-gradient(circle at 50% 48%,#faf7f1 0%,' + CFG.colors.paper + ' 70%,#e9e2d4 100%);',
    '-webkit-mask-image:linear-gradient(108deg,transparent 0%,transparent 32%,rgba(0,0,0,.35) 44%,#000 56%,#000 100%);',
    'mask-image:linear-gradient(108deg,transparent 0%,transparent 32%,rgba(0,0,0,.35) 44%,#000 56%,#000 100%);',
    '-webkit-mask-size:280% 100%;mask-size:280% 100%;',
    '-webkit-mask-position:100% 0;mask-position:100% 0;',
    'will-change:mask-position,opacity}',
    '.ia-dust{position:fixed;inset:0;width:100%;height:100%;z-index:6;pointer-events:none;opacity:0;transition:opacity .15s ease}',
    '#ia-splash.is-exiting{pointer-events:none}',
    '#ia-splash.is-exiting .ia-dust{opacity:1}',
    '#ia-splash.is-exiting .ia-sheet{',
    '-webkit-mask-position:0% 0;mask-position:0% 0;opacity:0;',
    'transition:-webkit-mask-position 3.2s cubic-bezier(.32,0,.22,1),mask-position 3.2s cubic-bezier(.32,0,.22,1),opacity 1.5s ease 1.95s}',
    '#ia-splash.is-exiting .ia-stage,#ia-splash.is-exiting .ia-sky-lane,#ia-splash.is-exiting .ia-crop,#ia-splash.is-exiting .ia-skip{',
    'filter:blur(1.5px);transition:filter 2.9s ease}',

    '.ia-grid{position:fixed;inset:-20%;z-index:1;pointer-events:none;opacity:.35;',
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

    /* Upper-sky passenger airliner lane */
    '.ia-sky-lane{position:fixed;top:64px;right:44px;',
    'width:min(300px,44vw);height:86px;z-index:2;pointer-events:none;opacity:.92}',
    '.ia-sky-svg{width:100%;height:100%;overflow:visible}',
    '.ia-sky-trail{fill:none;stroke:url(#iaSkyGrad);stroke-width:2;stroke-linecap:round;stroke-dasharray:5 7;',
    'stroke-dashoffset:360;transition:stroke-dashoffset 2.4s cubic-bezier(.16,1,.3,1) .15s}',
    '.ia-sky-plane{offset-path:path("M 10 72 Q 124 54 282 14");offset-rotate:auto;offset-distance:0%;opacity:0;',
    'filter:drop-shadow(0 6px 12px rgba(11,30,63,.14));',
    'transition:offset-distance 2.65s cubic-bezier(.22,1,.36,1) .15s,opacity .35s ease .15s}',
    '#ia-splash.is-ready .ia-sky-trail{stroke-dashoffset:0}',
    '#ia-splash.is-ready .ia-sky-plane{opacity:1;offset-distance:100%}',

    /* Center-aligned 3D Stage */
    '.ia-stage{position:relative;z-index:3;width:min(92vw,960px);padding:24px 20px;',
    'display:flex;flex-direction:column;align-items:center;text-align:center;',
    'transform-style:preserve-3d;will-change:transform,opacity}',

    '.ia-welcome{display:flex;align-items:center;justify-content:center;gap:14px;',
    'width:min(420px,82vw);margin:0 auto clamp(14px,2.4vh,24px);',
    'opacity:0;transform:translateY(14px);',
    'transition:opacity .6s ease .06s,transform .78s cubic-bezier(.16,1,.3,1) .06s}',
    '.ia-welcome-line{flex:1;height:1px;background:linear-gradient(90deg,transparent,rgba(255,100,20,.45));',
    'transform:scaleX(0);transform-origin:right;transition:transform .8s cubic-bezier(.16,1,.3,1) .14s}',
    '.ia-welcome-line--r{background:linear-gradient(90deg,rgba(255,100,20,.45),transparent);transform-origin:left}',
    '.ia-welcome-text{font-family:"Fraunces",Georgia,serif;font-weight:600;font-style:italic;',
    'font-size:clamp(1.65rem,3.6vw,2.7rem);line-height:1;letter-spacing:.03em;padding:0 .08em;',
    'background:linear-gradient(115deg,#0F2A5C 0%,#143C78 26%,#F97316 68%,#C2410C 100%);',
    '-webkit-background-clip:text;background-clip:text;color:transparent}',
    '#ia-splash.is-ready .ia-welcome{opacity:1;transform:none}',
    '#ia-splash.is-ready .ia-welcome-line{transform:scaleX(1)}',

    '.ia-top{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:10px;',
    'font-size:11px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;',
    'color:' + CFG.colors.muted + ';opacity:0;transform:translateY(12px);',
    'transition:opacity .55s ease,transform .75s cubic-bezier(.16,1,.3,1)}',
    '.ia-city-box{position:relative;display:inline-flex;justify-content:center;align-items:center;',
    'height:1.25em;min-width:10ch;overflow:hidden;text-align:center;color:' + CFG.colors.ink + '}',
    '.ia-city{display:block;width:100%;text-align:center;will-change:transform,opacity;',
    'transition:transform .42s cubic-bezier(.22,1,.36,1),opacity .28s ease}',
    '.ia-stamp{padding:3px 9px;border:1.5px solid ' + CFG.colors.orange + ';border-radius:999px;',
    'color:' + CFG.colors.orange + ';font-size:9px;letter-spacing:.2em;background:rgba(255,100,20,.06);',
    'transform:rotate(-4deg) scale(1.16);opacity:0;transition:transform .45s cubic-bezier(.22,1,.36,1) .2s,opacity .3s ease .2s}',

    '.ia-word{position:relative;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;',
    'width:100%;margin:10px auto 2px;font-family:"Fraunces",Georgia,serif;font-weight:800;',
    'font-size:clamp(2.6rem,8.4vw,6.2rem);line-height:.96;letter-spacing:-.045em;text-align:center}',
    '.ia-ch{display:inline-block;overflow:hidden;padding:.06em .01em .12em}',
    '.ia-ch > span{display:inline-block;transform:translateY(118%) rotate(5deg);',
    'transition:transform .78s cubic-bezier(.16,1,.3,1);will-change:transform}',
    '.ia-ch.is-acc > span{background:linear-gradient(115deg,#ff5500 0%,#ff8b3d 38%,#ffd09b 50%,#ff6414 64%,#d9480f 100%);',
    'background-size:240% 100%;-webkit-background-clip:text;background-clip:text;color:transparent}',
    '.ia-ch.is-ink > span{color:' + CFG.colors.ink + '}',

    '.ia-sub{width:100%;margin:0 auto 8px;text-align:center;',
    'font-family:"Fraunces",Georgia,serif;font-weight:600;font-style:italic;',
    'font-size:clamp(1.05rem,2.4vw,1.65rem);letter-spacing:.02em;color:' + CFG.colors.muted + ';',
    'opacity:0;transform:translateY(10px);',
    'transition:opacity .6s ease .34s,transform .75s cubic-bezier(.16,1,.3,1) .34s}',
    '#ia-splash.is-ready .ia-sub{opacity:1;transform:none}',

    '#ia-splash.is-ready .ia-top{opacity:1;transform:none}',
    '#ia-splash.is-ready .ia-stamp{opacity:1;transform:rotate(-4deg) scale(1)}',
    '#ia-splash.is-ready .ia-ch > span{transform:translateY(0) rotate(0deg);',
    'animation:iaFloat var(--fd,3.2s) ease-in-out var(--dl,0s) infinite}',
    '#ia-splash.is-ready .ia-ch.is-acc > span{animation:iaFloat var(--fd,3.2s) ease-in-out var(--dl,0s) infinite,iaShimmer 3.6s ease-in-out .7s infinite}',

    /* Stick-figure interview scene */
    '.ia-scene-wrap{width:min(600px,92vw);height:138px;margin:4px auto 6px}',
    '.ia-scene-svg{width:100%;height:100%;overflow:visible}',
    '.ia-fig-stroke{fill:none;stroke:' + CFG.colors.ink + ';stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round}',
    '.ia-fig-accent{fill:none;stroke:' + CFG.colors.orange + ';stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round}',
    '.ia-desk-top{fill:' + CFG.colors.ink + '}',
    '.ia-desk-panel{fill:rgba(11,30,63,.12);stroke:' + CFG.colors.ink + ';stroke-width:2}',
    '.ia-desk-leg{stroke:' + CFG.colors.ink + ';stroke-width:2.8;stroke-linecap:round}',
    '.ia-floor{stroke:rgba(11,30,63,.24);stroke-width:2;stroke-linecap:round}',

    /* Walk right to the chair (x=88 -> x=292), then sit down smoothly inside 5s */
    '.ia-pivot{transform-box:fill-box;transform-origin:top center}',
    '.ia-joinee{transform:translate3d(0,0,0);transition:transform 2.2s cubic-bezier(.25,.9,.3,1) .35s}',
    '#ia-splash.is-ready .ia-joinee{transform:translate3d(204px,0,0)}',

    '.ia-walk-legs{opacity:1;transition:opacity .15s ease 2.52s}',
    '.ia-sit-legs{opacity:0;transition:opacity .18s ease 2.55s}',
    '#ia-splash.is-ready .ia-walk-legs{opacity:0}',
    '#ia-splash.is-ready .ia-sit-legs{opacity:1}',

    '.ia-upper-sit{transform:translate3d(0,0,0);transition:transform .36s cubic-bezier(.22,1,.36,1) 2.52s}',
    '#ia-splash.is-ready .ia-upper-sit{transform:translate3d(0,8px,0)}',

    '#ia-splash.is-ready .ia-joinee .ia-leg-a{animation:iaLegSwingA .32s ease-in-out .35s 8 alternate}',
    '#ia-splash.is-ready .ia-joinee .ia-leg-b{animation:iaLegSwingB .32s ease-in-out .35s 8 alternate}',
    '#ia-splash.is-ready .ia-joinee .ia-arm-a{animation:iaArmSwingA .32s ease-in-out .35s 8 alternate}',
    '#ia-splash.is-ready .ia-joinee .ia-arm-b{animation:iaArmSwingB .32s ease-in-out .35s 8 alternate}',
    '#ia-splash.is-ready .ia-joinee .ia-body-bob{animation:iaBob .32s ease-in-out .35s 8 alternate}',

    '.ia-interviewer{transform-box:fill-box;transform-origin:bottom center}',
    '#ia-splash.is-ready .ia-interviewer{animation:iaNod 1.1s ease-in-out 2.85s 2}',

    '.ia-cue{opacity:0;transform:translateY(6px);transition:opacity .4s ease 2.9s,transform .4s ease 2.9s}',
    '#ia-splash.is-ready .ia-cue{opacity:1;transform:none}',

    '.ia-tag{width:100%;text-align:center;font-size:clamp(.72rem,1.35vw,.9rem);font-weight:600;letter-spacing:.32em;',
    'opacity:0;transform:translateY(10px);transition:opacity .6s ease .5s,transform .75s cubic-bezier(.16,1,.3,1) .5s}',
    '#ia-splash.is-ready .ia-tag{opacity:.86;transform:none}',

    '.ia-rule{width:min(260px,56vw);height:2px;margin:12px auto 0;background:' + CFG.colors.rule + ';border-radius:99px;overflow:hidden}',
    '.ia-rule > i{display:block;height:100%;width:100%;background:linear-gradient(90deg,' + CFG.colors.ink + ',' + CFG.colors.orange + ');',
    'transform:scaleX(0);transform-origin:left;transition:transform 4.25s cubic-bezier(.22,1,.36,1) .1s}',
    '#ia-splash.is-ready .ia-rule > i{transform:scaleX(1)}',

    '@keyframes iaFloat{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-3px) rotate(-.4deg)}}',
    '@keyframes iaShimmer{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}',
    '@keyframes iaLegSwingA{from{transform:rotate(-26deg)}to{transform:rotate(26deg)}}',
    '@keyframes iaLegSwingB{from{transform:rotate(26deg)}to{transform:rotate(-26deg)}}',
    '@keyframes iaArmSwingA{from{transform:rotate(-20deg)}to{transform:rotate(20deg)}}',
    '@keyframes iaArmSwingB{from{transform:rotate(20deg)}to{transform:rotate(-20deg)}}',
    '@keyframes iaBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}',
    '@keyframes iaNod{0%,100%{transform:rotate(0deg)}50%{transform:rotate(-4deg)}}',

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
    var delay = (0.1 + idx * 0.03).toFixed(3);
    var fd = (3.0 + (idx % 4) * 0.3).toFixed(2) + 's';
    var floatDelay = (0.8 + idx * 0.1).toFixed(2) + 's';
    return '<span class="ia-ch ' + (isAcc ? 'is-acc' : 'is-ink') + '">' +
      '<span style="transition-delay:' + delay + 's;--fd:' + fd + ';--dl:' + floatDelay + '">' + ch + '</span>' +
      '</span>';
  }).join('');

  var box = document.createElement('div');
  box.id = 'ia-splash';
  box.setAttribute('role', 'presentation');
  box.innerHTML = [
    '<div class="ia-sheet">',
    '<div class="ia-grid"></div>',
    '<div class="ia-crop ia-crop--tl"></div>',
    '<div class="ia-crop ia-crop--tr"></div>',
    '<div class="ia-crop ia-crop--bl"></div>',
    '<div class="ia-crop ia-crop--br"></div>',

    '<div class="ia-sky-lane" aria-hidden="true">',
      '<svg class="ia-sky-svg" viewBox="0 0 320 92">',
        '<defs>',
          '<linearGradient id="iaSkyGrad" x1="0%" y1="100%" x2="100%" y2="0%">',
            '<stop offset="0%" stop-color="' + CFG.colors.ink + '" stop-opacity=".2"/>',
            '<stop offset="65%" stop-color="' + CFG.colors.orange + '"/>',
            '<stop offset="100%" stop-color="#ff9a52"/>',
          '</linearGradient>',
          '<linearGradient id="iaPlaneBody" x1="0%" y1="0%" x2="100%" y2="0%">',
            '<stop offset="0%" stop-color="#173463"/>',
            '<stop offset="60%" stop-color="' + CFG.colors.ink + '"/>',
            '<stop offset="100%" stop-color="#224680"/>',
          '</linearGradient>',
        '</defs>',
        '<path class="ia-sky-trail" d="M 10 76 Q 130 58 296 14"/>',
        '<g class="ia-sky-plane" transform="translate(-4,-8) scale(0.88)">',
          '<path d="M 4 2 L -28 -14 L -39 -14 L -16 2 Z" fill="#2b4d85" opacity=".75"/>',
          '<path d="M -52 -2 L -73 -29 L -53 -29 L -33 -2 Z" fill="' + CFG.colors.ink + '"/>',
          '<path d="M -64 -16 L -53 -16 L -44 -3 L -56 -3 Z" fill="' + CFG.colors.orange + '"/>',
          '<path d="M -55 4 L 38 4 L 46 6.5 L -58 6.5 Z" fill="' + CFG.colors.orange + '" opacity=".92"/>',
          '<path d="M -55 0 L -70 -9 L -49 -7 L -41 1 Z" fill="#1d3c6e"/>',
          '<path d="M -62 1.5 Q -62 -6.5 -48 -6.5 L 36 -6.5 Q 54 -6.5 64 0.5 Q 54 8 34 8 L -50 8 Q -62 8 -62 1.5 Z" fill="url(#iaPlaneBody)"/>',
          '<path d="M 46 -4.5 L 55 -2.2 L 47 -1.2 Z" fill="#f5f1e8"/>',
          '<g fill="#f5f1e8" opacity=".95">',
            '<rect x="28" y="-3.2" width="2.4" height="1.8" rx=".7"/><rect x="20" y="-3.2" width="2.4" height="1.8" rx=".7"/>',
            '<rect x="12" y="-3.2" width="2.4" height="1.8" rx=".7"/><rect x="4" y="-3.2" width="2.4" height="1.8" rx=".7"/>',
            '<rect x="-4" y="-3.2" width="2.4" height="1.8" rx=".7"/><rect x="-12" y="-3.2" width="2.4" height="1.8" rx=".7"/>',
            '<rect x="-20" y="-3.2" width="2.4" height="1.8" rx=".7"/><rect x="-28" y="-3.2" width="2.4" height="1.8" rx=".7"/>',
          '</g>',
          '<path d="M 14 4 L -24 26 L -40 26 L -12 4 Z" fill="' + CFG.colors.ink + '"/>',
          '<path d="M -40 26 L -46 18 L -39 18 L -35 26 Z" fill="' + CFG.colors.orange + '"/>',
          '<path d="M -2 6.5 L 18 6.5 Q 23 10.5 18 14.5 L -2 14.5 Q -6 10.5 -2 6.5 Z" fill="#0d2244"/>',
          '<ellipse cx="18.5" cy="10.5" rx="1.6" ry="3.8" fill="' + CFG.colors.orange + '"/>',
        '</g>',
      '</svg>',
    '</div>',

    '<div class="ia-stage">',
      '<div class="ia-welcome">',
        '<span class="ia-welcome-line" aria-hidden="true"></span>',
        '<span class="ia-welcome-text">Welcome</span>',
        '<span class="ia-welcome-line ia-welcome-line--r" aria-hidden="true"></span>',
      '</div>',
      '<div class="ia-top">',
        '<span>NEXT DEPARTURE</span>',
        '<span class="ia-city-box"><span class="ia-city" id="iaCity">' + CFG.cities[0] + '</span></span>',
        '<span class="ia-stamp">COHORT \'26</span>',
      '</div>',
      '<div class="ia-word">' + charsHtml + '</div>',
      '<div class="ia-sub">' + CFG.subtitle + '</div>',

      '<div class="ia-scene-wrap">',
        '<svg class="ia-scene-svg" viewBox="0 0 600 138" aria-hidden="true">',
          '<line class="ia-floor" x1="24" y1="122" x2="576" y2="122"/>',
          '<path d="M 284 96 L 316 96 L 316 122 M 284 74 L 284 122" class="ia-fig-stroke"/>',

          '<g class="ia-joinee">',
            '<g class="ia-upper-sit">',
              '<g class="ia-body-bob">',
                '<circle cx="88" cy="44" r="9" class="ia-fig-accent"/>',
                '<line x1="88" y1="53" x2="88" y2="88" class="ia-fig-accent"/>',
                '<g class="ia-pivot ia-arm-b">',
                  '<line x1="88" y1="61" x2="74" y2="82" class="ia-fig-accent"/>',
                '</g>',
                '<g class="ia-pivot ia-arm-a">',
                  '<line x1="88" y1="61" x2="104" y2="81" class="ia-fig-accent"/>',
                  '<rect x="102" y="78" width="12" height="15" rx="2" fill="' + CFG.colors.ink + '"/>',
                '</g>',
              '</g>',
            '</g>',

            '<g class="ia-walk-legs">',
              '<g class="ia-pivot ia-leg-b">',
                '<line x1="88" y1="88" x2="82" y2="122" class="ia-fig-accent"/>',
              '</g>',
              '<g class="ia-pivot ia-leg-a">',
                '<line x1="88" y1="88" x2="95" y2="122" class="ia-fig-accent"/>',
              '</g>',
            '</g>',

            '<g class="ia-sit-legs">',
              '<path d="M 88 96 L 112 96 L 112 122" class="ia-fig-accent"/>',
              '<path d="M 88 96 L 118 96 L 118 122" class="ia-fig-accent" opacity=".7"/>',
            '</g>',
          '</g>',

          '<rect x="348" y="84" width="196" height="8" rx="3" class="ia-desk-top"/>',
          '<rect x="364" y="92" width="164" height="12" rx="1" class="ia-desk-panel"/>',
          '<line x1="362" y1="92" x2="362" y2="122" class="ia-desk-leg"/>',
          '<line x1="530" y1="92" x2="530" y2="122" class="ia-desk-leg"/>',
          '<rect x="378" y="76" width="24" height="8" rx="1.5" fill="' + CFG.colors.orange + '"/>',
          '<rect x="478" y="79" width="18" height="5" rx="1" fill="' + CFG.colors.ink + '"/>',

          '<g class="ia-interviewer">',
            '<circle cx="406" cy="46" r="8.5" class="ia-fig-stroke"/>',
            '<line x1="406" y1="55" x2="406" y2="84" class="ia-fig-stroke"/>',
            '<line x1="406" y1="66" x2="390" y2="82" class="ia-fig-stroke"/>',
            '<path d="M 406 84 L 388 98 L 388 122" class="ia-fig-stroke"/>',
            '<line x1="380" y1="74" x2="380" y2="122" class="ia-floor"/>',
          '</g>',

          '<g class="ia-interviewer">',
            '<circle cx="488" cy="46" r="8.5" class="ia-fig-stroke"/>',
            '<line x1="488" y1="55" x2="488" y2="84" class="ia-fig-stroke"/>',
            '<line x1="488" y1="66" x2="472" y2="82" class="ia-fig-stroke"/>',
            '<path d="M 488 84 L 506 98 L 506 122" class="ia-fig-stroke"/>',
            '<line x1="514" y1="74" x2="514" y2="122" class="ia-floor"/>',
          '</g>',

          '<g class="ia-cue">',
            '<rect x="404" y="6" width="88" height="22" rx="11" fill="' + CFG.colors.orange + '"/>',
            '<text x="448" y="21" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700" letter-spacing="1.2">WELCOME</text>',
          '</g>',
        '</svg>',
      '</div>',

      '<div class="ia-tag">' + CFG.tagline + '</div>',
      '<div class="ia-rule"><i></i></div>',
    '</div>',
    '<button type="button" class="ia-skip">Enter site</button>',
    '</div>',
    '<canvas class="ia-dust" aria-hidden="true"></canvas>'
  ].join('');

  root.classList.add('ia-lock');
  root.appendChild(box);

  var stage = box.querySelector('.ia-stage');
  var grid = box.querySelector('.ia-grid');
  var skipBtn = box.querySelector('.ia-skip');
  var cityEl = box.querySelector('#iaCity');
  var dustCanvas = box.querySelector('.ia-dust');

  var targetX = 0, targetY = 0, curX = 0, curY = 0, rafId = 0, dustRafId = 0, exiting = false, done = false;
  var fadeTimer = 0;

  function onMove(e) {
    targetX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetY = (e.clientY / window.innerHeight - 0.5) * 2;
  }

  function tickTilt() {
    if (done || exiting) return;
    curX += (targetX - curX) * 0.08;
    curY += (targetY - curY) * 0.08;
    stage.style.transform =
      'translate3d(' + (curX * 10).toFixed(2) + 'px,' + (curY * 7).toFixed(2) + 'px,0)' +
      ' rotateX(' + (-curY * 4.5).toFixed(2) + 'deg)' +
      ' rotateY(' + (curX * 5.5).toFixed(2) + 'deg)';
    grid.style.transform =
      'translate3d(' + (-curX * 24).toFixed(1) + 'px,' + (-curY * 16).toFixed(1) + 'px,0)';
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
        cityEl.style.transition = 'transform .42s cubic-bezier(.22,1,.36,1),opacity .28s ease';
        cityEl.style.opacity = '1';
        cityEl.style.transform = 'translateY(0)';
      });
    }, 160);
  }, 650);

  function cleanup() {
    if (done) return;
    done = true;
    cancelAnimationFrame(rafId);
    cancelAnimationFrame(dustRafId);
    clearInterval(cityTimer);
    clearTimeout(exitTimer);
    clearTimeout(fadeTimer);
    clearTimeout(killTimer);
    window.removeEventListener('pointermove', onMove);
    document.removeEventListener('keydown', onKey);
    if (box.parentNode) box.parentNode.removeChild(box);
    root.classList.remove('ia-lock');
  }

  function runDustSnap() {
    var w = window.innerWidth, h = window.innerHeight;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    dustCanvas.width = Math.round(w * dpr);
    dustCanvas.height = Math.round(h * dpr);
    var ctx = dustCanvas.getContext('2d');
    if (!ctx) return;
    ctx.scale(dpr, dpr);

    var stageRect = stage.getBoundingClientRect();
    var ashColors = ['#d8ceba', '#e9e2d4', '#5d6d88', CFG.colors.ink, '#243b61', CFG.colors.orange];
    var flakes = [];
    var total = 480;

    for (var i = 0; i < total; i++) {
      var onStage = i < 240 && stageRect.width > 0;
      var x = onStage
        ? stageRect.left + Math.random() * stageRect.width
        : Math.random() * w;
      var y = onStage
        ? stageRect.top + Math.random() * stageRect.height
        : Math.random() * h;
      var nx = Math.max(0, Math.min(1, x / w));
      // Trigger each flake as the diagonal dissolve wave reaches its X position
      var delayMs = nx * 2700 + (y / h) * 280 + Math.random() * 240;
      flakes.push({
        x: x,
        y: y,
        vx: 1.1 + Math.random() * 2.4,
        vy: -0.6 - Math.random() * 1.9,
        size: 1.2 + Math.random() * (onStage ? 2.8 : 2.3),
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.12,
        seed: Math.random() * 10,
        alpha: 0.78 + Math.random() * 0.22,
        decay: 0.007 + Math.random() * 0.006,
        delay: delayMs,
        color: onStage
          ? ashColors[2 + (i % 4)]
          : ashColors[i % 3]
      });
    }

    var start = performance.now();
    var last = start;
    function tickDust(now) {
      if (done) return;
      var elapsed = now - start;
      var dt = Math.min((now - last) / 16.667, 2.5);
      last = now;
      ctx.clearRect(0, 0, w, h);

      var active = false;
      for (var j = 0; j < flakes.length; j++) {
        var f = flakes[j];
        if (f.alpha <= 0.01) continue;
        active = true;
        if (elapsed < f.delay) continue;

        f.x += (f.vx + Math.sin(elapsed * 0.004 + f.seed) * 0.45) * dt;
        f.y += (f.vy + Math.cos(elapsed * 0.003 + f.seed) * 0.35) * dt;
        f.vx += 0.025 * dt;
        f.vy -= 0.018 * dt;
        f.rot += f.vrot * dt;
        f.size *= Math.pow(0.992, dt);
        f.alpha -= f.decay * dt;

        if (f.alpha <= 0.01) continue;
        ctx.save();
        ctx.globalAlpha = Math.max(0, f.alpha);
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rot);
        ctx.fillStyle = f.color;
        ctx.fillRect(-f.size * 0.5, -f.size * 0.35, f.size, f.size * 0.7);
        ctx.restore();
      }

      if (active) {
        dustRafId = requestAnimationFrame(tickDust);
      } else {
        cleanup();
      }
    }
    dustRafId = requestAnimationFrame(tickDust);
  }

  function exitIntro() {
    if (exiting || done) return;
    exiting = true;
    cancelAnimationFrame(rafId);
    clearInterval(cityTimer);
    clearTimeout(exitTimer);

    stage.style.transition = 'transform .5s cubic-bezier(.22,1,.36,1)';
    stage.style.transform = 'translate3d(0,0,0) rotateX(0deg) rotateY(0deg)';
    runDustSnap();
    box.classList.add('is-exiting');
    fadeTimer = setTimeout(cleanup, CFG.fadeMs + 250);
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
  var killTimer = setTimeout(cleanup, CFG.holdMs + CFG.fadeMs + 600);
})();