/* Apply page: progress bar, step highlighting and "done" ticks. Safe to remove; the form works without it. */
(() => {
  'use strict';
  const form = document.getElementById('form'), bar = document.getElementById('ia-meter-bar'), txt = document.getElementById('ia-meter-text');
  if (!form || !bar) return;
  const links = [...document.querySelectorAll('.ia-steps a')];
  const cards = links.map(a => document.getElementById(a.dataset.sec));
  const filled = el => el.type === 'radio' ? !!form.querySelector(`input[name="${CSS.escape(el.name)}"]:checked`)
    : el.type === 'checkbox' ? el.checked : el.type === 'file' ? el.files.length > 0 : el.value.trim() !== '';
  const required = root => {
    const seen = new Set(), out = [];
    root.querySelectorAll('[required]:not(:disabled)').forEach(el => {
      const key = el.type === 'radio' ? 'r:' + el.name : el;
      if (!seen.has(key)) { seen.add(key); out.push(el); }
    });
    return out;
  };
  const update = () => {
    const all = required(form), done = all.filter(filled).length, pct = all.length ? Math.round(done / all.length * 100) : 0;
    bar.style.width = pct + '%'; bar.parentElement.setAttribute('aria-valuenow', pct);
    txt.textContent = pct + '% of required fields';
    links.forEach((a, i) => { const r = cards[i] ? required(cards[i]) : []; a.parentElement.classList.toggle('done', r.length > 0 && r.every(filled)); });
  };
  form.addEventListener('input', update); form.addEventListener('change', update);
  form.addEventListener('reset', () => setTimeout(update, 0));
  update(); setTimeout(update, 800);                       // again after the department box finishes loading
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) links.forEach(l => l.parentElement.classList.toggle('on', l.dataset.sec === e.target.id));
    }), { rootMargin: '-30% 0px -60% 0px' });
    cards.forEach(c => c && io.observe(c));
  }
})();
