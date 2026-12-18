/* InternAbroad text motion: drop-in, vanilla JS, no dependencies.
   Effects: masked word-rise headings, rotating word, scroll "ink" paragraph.
   Add <script src="text-motion.js" defer></script> AFTER your main script. */
(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  const style = document.createElement('style');
  style.textContent = `
  .tm-w{display:inline-block;overflow:hidden;vertical-align:top;padding:0 .05em .16em;margin:0 -.05em -.16em}
  .tm-w>span{display:inline-block;transform:translateY(108%);opacity:0;filter:blur(6px);
    transition:transform .9s cubic-bezier(.2,.8,.2,1),opacity .7s ease,filter .9s ease;
    transition-delay:calc(var(--tm-i,0)*65ms)}
  .tm-in .tm-w>span{transform:none;opacity:1;filter:none}
  .tm-split{animation:none!important}
  .tm-rotate{display:inline-block;position:relative;overflow:hidden;vertical-align:top;
    padding-bottom:.16em;margin-bottom:-.16em;transition:width .7s cubic-bezier(.7,0,.2,1)}
  .tm-rotate>span{display:block;white-space:nowrap;transition:transform .8s cubic-bezier(.7,0,.2,1),opacity .6s}
  .tm-rotate>.tm-out{position:absolute;left:0;top:0}
  .tm-rotate>.tm-pre{transform:translateY(105%);opacity:0}
  .tm-rotate>.tm-go{transform:translateY(-105%);opacity:0}
  [data-ink] .tm-ink{opacity:.22;transition:opacity .4s}
  [data-ink] .tm-ink.on{opacity:1}
  @media(prefers-reduced-motion:reduce){
    .tm-w>span{transform:none;opacity:1;filter:none;transition:none}
    [data-ink] .tm-ink{opacity:1}
  }`;
  document.head.appendChild(style);

  /* 1. Headings: split into masked words, reveal when scrolled into view */
  const targets = $$('.hero-text h2, .section .container > h2, [data-split]')
    .filter(h => !h.closest('.nav-dropdown-panel, .nav-dropdown-region') &&
                 !h.matches('.hero-text h2') &&
                 !h.matches('[class$="-overview-hero"] h2') &&
                 !h.dataset.tmDone);

  const split = el => {
    el.dataset.tmDone = '1';
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    let i = 0;
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(t => {
          if (!t) return;
          if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span');
          w.className = 'tm-w';
          w.setAttribute('aria-hidden', 'true');
          const s = document.createElement('span');
          s.textContent = t;
          s.style.setProperty('--tm-i', i++);
          w.appendChild(s);
          frag.appendChild(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) walk(n);
    });
    walk(el);
    el.classList.add('tm-split');
  };

  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('tm-in'); io.unobserve(e.target); }
  }), { threshold: 0.25, rootMargin: '0px 0px -6% 0px' });

  targets.forEach(h => { split(h); if (reduce) h.classList.add('tm-in'); else io.observe(h); });

  /* 2. Rotating word: <span data-rotate="Germany|Singapore|UAE">Germany</span> */
  $$('[data-rotate]').forEach(el => {
    const words = el.dataset.rotate.split('|').map(s => s.trim()).filter(Boolean);
    if (words.length < 2) return;
    el.setAttribute('aria-label', words.join(', '));
    el.classList.add('tm-rotate');
    let cur = document.createElement('span');
    cur.textContent = words[0];
    cur.setAttribute('aria-hidden', 'true');
    el.replaceChildren(cur);
    const measure = t => {
      const m = cur.cloneNode();
      m.textContent = t;
      m.style.cssText = 'position:absolute;visibility:hidden';
      el.appendChild(m);
      const w = m.getBoundingClientRect().width;
      m.remove();
      return w;
    };
    const fit = () => { el.style.width = measure(cur.textContent) + 'px'; };
    fit();
    addEventListener('resize', fit, { passive: true });
    if (reduce) return;
    let k = 0;
    setInterval(() => {
      if (document.hidden) return;
      k = (k + 1) % words.length;
      const next = cur.cloneNode();
      next.textContent = words[k];
      next.className = 'tm-pre';
      el.appendChild(next);
      const old = cur;
      old.classList.add('tm-out');
      el.style.width = measure(words[k]) + 'px';
      requestAnimationFrame(() => requestAnimationFrame(() => {
        old.classList.add('tm-go');
        next.classList.remove('tm-pre');
      }));
      setTimeout(() => old.remove(), 900);
      cur = next;
    }, 2800);
  });

  /* 3. Scroll "ink" paragraph: <p data-ink>…</p> darkens word by word */
  $$('[data-ink]').forEach(p => {
    const text = p.textContent.replace(/\s+/g, ' ').trim();
    p.setAttribute('aria-label', text);
    p.innerHTML = text.split(' ')
      .map(w => `<span class="tm-ink" aria-hidden="true">${w.replace(/[<&>]/g, c => ({ '<': '&lt;', '&': '&amp;', '>': '&gt;' }[c]))}</span>`)
      .join(' ');
    const ws = $$('.tm-ink', p);
    let ticking = false;
    const update = () => {
      ticking = false;
      const r = p.getBoundingClientRect(), vh = innerHeight;
      const prog = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.3)));
      const n = Math.round(prog * ws.length);
      ws.forEach((w, i) => w.classList.toggle('on', i < n));
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  });
})();
