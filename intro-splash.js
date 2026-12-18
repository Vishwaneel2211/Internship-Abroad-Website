/* InternAbroad intro animation: the logo jumps in, the tagline letters spring up one by one, then the screen fades into the page.
   Add ONE line inside <head> of index.html, after your stylesheet links (do not use defer or put it at the bottom):
   <script src="intro-splash.js"></script>
   Test any time by opening the page with ?splash at the end of the address, for example index.html?splash */
(function () {
  'use strict';
  /* ---- settings you can change ---- */
  var CONFIG = {
    logo: 'images/logo.png',                      // your logo file
    logoAlt: 'InternAbroad',
    tagline: 'Global Internship Opportunities',   // letters that jump up under the logo; '' to hide
    accent: 'Internship',                         // this word of the tagline is shown in orange
    homeOnly: true,                               // true: only on the home page; false: on whichever page opens first
    oncePerSession: true,                         // true: once per visit; false: every time the page loads
    letterDelay: 0.032,                           // seconds between letters
    holdTime: 0.5,                                // seconds to hold the finished logo before fading
    fadeTime: 0.65                                // seconds for the fade away
  };

  var force = /[?&]splash\b/.test(location.search);
  var file = location.pathname.split('/').pop();
  if (!force && CONFIG.homeOnly && file !== '' && file !== 'index.html') return;
  if (!force && window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;   // respect "reduce motion"
  try {
    if (!force && CONFIG.oncePerSession && sessionStorage.getItem('ia-splash')) return;
    sessionStorage.setItem('ia-splash', '1');
  } catch (e) {}

  var root = document.documentElement;
  var style = document.createElement('style');
  style.textContent =
    'html.ia-lock{overflow:hidden}' +
    '#ia-splash{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:24px;' +
      'background:radial-gradient(ellipse at 15% 10%,rgba(220,230,247,.95),transparent 45%),radial-gradient(ellipse at 90% 85%,rgba(255,227,207,.95),transparent 45%),#F8FAFF;' +
      'transition:opacity ' + CONFIG.fadeTime + 's ease,visibility ' + CONFIG.fadeTime + 's}' +
    '#ia-splash.out{opacity:0;visibility:hidden}' +
    '#ia-splash.out .ia-s-box{transform:scale(1.06);transition:transform ' + CONFIG.fadeTime + 's ease}' +
    '.ia-s-box{display:flex;flex-direction:column;align-items:center;text-align:center;max-width:100%}' +
    '.ia-s-logo{display:block;width:min(340px,72vw);height:auto;opacity:0;animation:ia-jump .95s cubic-bezier(.2,.9,.3,1.25) .1s forwards}' +
    '.ia-s-tag{display:flex;flex-wrap:wrap;justify-content:center;gap:.3em 1.1em;margin-top:22px;font:800 clamp(.7rem,2.6vw,1rem)/1.2 Poppins,"Segoe UI",system-ui,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#0F2A5C}' +
    '.ia-s-word{display:inline-flex}.ia-s-word.acc{color:#EA580C}' +
    '.ia-s-ch{display:inline-block;opacity:0;animation:ia-jump .7s cubic-bezier(.2,.9,.3,1.3) forwards}' +
    '.ia-s-bar{width:min(220px,50vw);height:4px;margin-top:26px;overflow:hidden;border-radius:99px;background:#E3EAF5}' +
    '.ia-s-bar i{display:block;width:100%;height:100%;border-radius:99px;background:linear-gradient(90deg,#F97316,#C2410C);transform:scaleX(0);transform-origin:left;animation:ia-fill var(--ia-total,2s) ease-out .2s forwards}' +
    '.ia-s-skip{position:absolute;right:20px;bottom:20px;padding:8px 14px;border:1px solid #CBD5E1;border-radius:99px;background:rgba(255,255,255,.85);color:#475569;font:700 .8rem system-ui,sans-serif;cursor:pointer;opacity:0;animation:ia-in .4s ease 1s forwards}' +
    '.ia-s-skip:hover{color:#C2410C;border-color:#C2410C}' +
    '@keyframes ia-jump{0%{opacity:0;transform:translateY(90px) scale(.55)}55%{opacity:1;transform:translateY(-16px) scale(1.07)}78%{transform:translateY(5px) scale(.98)}100%{opacity:1;transform:none}}' +
    '@keyframes ia-fill{to{transform:scaleX(1)}}@keyframes ia-in{to{opacity:1}}';
  root.appendChild(style);

  var box = document.createElement('div');
  box.className = 'ia-s-box';
  var img = document.createElement('img');
  img.className = 'ia-s-logo'; img.src = CONFIG.logo; img.alt = CONFIG.logoAlt; img.decoding = 'async';
  box.appendChild(img);

  var n = 0;
  if (CONFIG.tagline) {
    var tag = document.createElement('div');
    tag.className = 'ia-s-tag'; tag.setAttribute('aria-hidden', 'true');
    CONFIG.tagline.split(' ').forEach(function (word) {
      var w = document.createElement('span');
      w.className = 'ia-s-word' + (word === CONFIG.accent ? ' acc' : '');
      word.split('').forEach(function (c) {
        var s = document.createElement('span');
        s.className = 'ia-s-ch'; s.textContent = c;
        s.style.animationDelay = (0.55 + n * CONFIG.letterDelay) + 's'; n++;      // each letter starts a moment after the one before
        w.appendChild(s);
      });
      tag.appendChild(w);
    });
    box.appendChild(tag);
  }
  var bar = document.createElement('div');
  bar.className = 'ia-s-bar'; bar.innerHTML = '<i></i>'; box.appendChild(bar);

  var lettersDone = 0.55 + n * CONFIG.letterDelay + 0.7;      // when the last letter has landed
  var total = lettersDone + CONFIG.holdTime;                  // when the fade starts
  var splash = document.createElement('div');
  splash.id = 'ia-splash'; splash.setAttribute('role', 'presentation');
  splash.style.setProperty('--ia-total', total + 's');
  splash.appendChild(box);
  var skip = document.createElement('button');
  skip.type = 'button'; skip.className = 'ia-s-skip'; skip.textContent = 'Skip intro';
  splash.appendChild(skip);

  root.classList.add('ia-lock');
  root.appendChild(splash);

  var closed = false;
  function finish() {
    if (closed) return; closed = true;
    splash.classList.add('out');
    setTimeout(function () { if (splash.parentNode) splash.parentNode.removeChild(splash); root.classList.remove('ia-lock'); }, CONFIG.fadeTime * 1000 + 80);
  }
  setTimeout(finish, total * 1000);                            // normal ending
  setTimeout(finish, 7000);                                    // safety net: never trap the visitor
  splash.addEventListener('click', finish);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') finish(); });
  window.addEventListener('pageshow', function (e) { if (e.persisted) finish(); });   // coming back with the Back button
})();
