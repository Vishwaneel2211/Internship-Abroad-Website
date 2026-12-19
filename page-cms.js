/* Applies the "All pages" editor changes from the CMS to any page. Load LAST on every page (after cms-data.js).
   Each change remembers the original text, so if a script changes that text later, the CMS never overwrites it. */
(() => {
  'use strict';
  if (!window.CMS) return;
  const file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const key = 'pagex_' + file;
  const preview = /[?&]ia-preview=1/.test(location.search);
  const touched = new WeakMap();
  const safe = u => !/^\s*(javascript|data|vbscript):/i.test(u);

  const DEFAULT_ELIG_LABELS = { duration: 'Duration', intakes: 'Intake months', eligibility: 'Eligibility', included: "What's included" };
  const DEFAULT_ELIG_CARDS = [
    { name: 'Short Internship', duration: '4-8 weeks', intakes: 'Jan / May / Sept', eligibility: 'Final-year students', included: ['Placement matching', 'Application guidance', 'Host organization orientation'] },
    { name: 'Standard Internship', duration: '3-6 months', intakes: 'Jan / May / Sept', eligibility: 'Graduates and young professionals', included: ['Placement matching', 'Pre-departure support', 'Regular program check-ins'] },
    { name: 'Extended Internship', duration: '6-12 months', intakes: 'Jan / May / Sept', eligibility: 'Graduates and young professionals', included: ['Placement matching', 'Long-term career guidance', 'Completion certificate support'] }
  ];

  function renderEligibilityGrid(cards, labels) {
    const grid = document.getElementById('internship-program-grid');
    if (!grid) return;
    const lbl = Object.assign({}, DEFAULT_ELIG_LABELS, labels || {});
    const list = Array.isArray(cards) ? cards : DEFAULT_ELIG_CARDS;
    const nodes = list.map(program => {
      const card = document.createElement('article');
      card.className = 'card internship-card';
      const h3 = document.createElement('h3');
      h3.textContent = (program && program.name) || '';
      card.appendChild(h3);

      const dl = document.createElement('dl');
      dl.className = 'internship-details';
      [
        [lbl.duration, program && program.duration],
        [lbl.intakes, program && program.intakes],
        [lbl.eligibility, program && program.eligibility]
      ].forEach(([term, detail]) => {
        if (!detail) return;
        const row = document.createElement('div');
        const dt = document.createElement('dt');
        dt.textContent = term;
        const dd = document.createElement('dd');
        dd.textContent = detail;
        row.append(dt, dd);
        dl.appendChild(row);
      });
      card.appendChild(dl);

      const items = Array.isArray(program && program.included) ? program.included.filter(Boolean) : [];
      if (items.length) {
        const h4 = document.createElement('h4');
        h4.textContent = lbl.included;
        card.appendChild(h4);
        const ul = document.createElement('ul');
        ul.className = 'internship-includes';
        items.forEach(item => {
          const li = document.createElement('li');
          const icon = document.createElement('i');
          icon.className = 'fa-solid fa-check';
          icon.setAttribute('aria-hidden', 'true');
          li.append(icon, document.createTextNode(String(item)));
          ul.appendChild(li);
        });
        card.appendChild(ul);
      }
      return card;
    });
    grid.replaceChildren(...nodes);
  }

  function applyAll(v) {
    const map = v.__map || {}, removed = v.__removed || {}, hidden = v.__hidden || {}, boxes = v.__boxes || {};
    Object.keys(boxes).forEach(title => {
      let box = null; try { box = document.querySelector(boxes[title]); } catch (e) {}
      if (box) box.style.display = hidden[title] ? 'none' : '';
    });
    Object.keys(map).forEach(h => {
      const [sel, attr, n, orig] = map[h];
      let el = null; try { el = document.querySelector(sel); } catch (e) {}
      if (!el) return;
      if (removed[h]) { el.style.display = 'none'; return; }
      if (preview) el.style.display = '';
      const val = v[h];
      if (val == null || val === '') return;
      const seen = touched.get(el) || {};
      if (attr) {
        if ((el.getAttribute(attr) === orig || seen[attr]) && (!/^(href|src|poster)$/.test(attr) || safe(val))) {
          el.setAttribute(attr, val); seen[attr] = true; touched.set(el, seen);
          if (attr === 'src' && el.tagName === 'SOURCE' && el.parentElement && el.parentElement.load) el.parentElement.load();
        }
      } else {
        const node = el.childNodes[n];
        if (!node || node.nodeType !== 3) return;
        const text = node.textContent;
        if (text.trim() === orig || seen['t' + n]) {
          node.textContent = text.match(/^\s*/)[0] + val + text.match(/\s*$/)[0];
          seen['t' + n] = true; touched.set(el, seen);
          if (el.tagName === 'TITLE') document.title = val;
        }
      }
    });
    if (Array.isArray(v.__eligibilityCards) || v.__eligibilityLabels || preview) {
      renderEligibilityGrid(v.__eligibilityCards, v.__eligibilityLabels);
    }
  }

  if (preview) {
    window.addEventListener('message', e => {
      if (e.origin === location.origin && e.data && e.data.type === 'ia-preview' && e.data.key === key) applyAll(e.data.value || {});
    });
  }
  window.CMS.ready.then(data => {
    if (preview) return;
    const v = data.settings && data.settings[key];
    if (!v) return;
    const run = () => applyAll(v);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(run, 0)); else setTimeout(run, 0);
    window.addEventListener('load', () => setTimeout(run, 300)); // again after other scripts finish
  });
})();
