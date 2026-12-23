/* Internship Fields page: cards come from CMS > Home > Internship fields (all fields page).
   If nothing is saved in the CMS, the cards written in internship-fields.html are kept. Load after cms-data.js. */
(() => {
  'use strict';
  const grid = document.getElementById('fields-grid');
  const chipsBox = document.querySelector('.fields-chips');
  const input = document.getElementById('fields-search');
  const empty = document.getElementById('fields-empty');
  const count = document.getElementById('fields-count');
  if (!grid || !chipsBox || !input) return;

  const slug = s => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'other';
  const safeLink = u => (u && !/^\s*(javascript|data|vbscript):/i.test(u)) ? u : 'apply.html';
  const safeIcon = ic => /^fa-[a-z0-9-]+$/.test(ic || '') ? ic : 'fa-briefcase';
  const make = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  let filter = 'all';

  function card(it, n) {
    const a = make('article', 'field-card');
    a.dataset.category = slug(it.category);
    const top = make('div', 'field-card-top');
    const icon = make('span', 'field-icon'); icon.setAttribute('aria-hidden', 'true');
    icon.append(make('i', 'fa-solid ' + safeIcon(it.icon)));
    const num = make('span', 'field-num', String(n).padStart(2, '0')); num.setAttribute('aria-hidden', 'true');
    top.append(icon, num);
    a.append(top);
    if (it.category) a.append(make('span', 'field-tag', it.category));
    a.append(make('h3', '', it.title), make('p', '', it.description || ''));
    const link = make('a', '', 'Apply in this field ');
    link.href = safeLink(it.link);
    const arrow = make('i', 'fa-solid fa-arrow-right'); arrow.setAttribute('aria-hidden', 'true');
    link.append(arrow);
    a.append(link);
    return a;
  }

  function buildChips() {
    const seen = new Map();
    grid.querySelectorAll('.field-card').forEach(c => {
      const tag = c.querySelector('.field-tag');
      if (tag && !seen.has(c.dataset.category)) seen.set(c.dataset.category, tag.textContent.trim());
    });
    const all = make('button', 'fields-chip', 'All fields');
    all.type = 'button'; all.dataset.filter = 'all';
    const chips = [all, ...[...seen].map(([key, label]) => { const b = make('button', 'fields-chip', label); b.type = 'button'; b.dataset.filter = key; return b; })];
    if (!seen.has(filter)) filter = 'all';
    chips.forEach(b => b.setAttribute('aria-pressed', b.dataset.filter === filter ? 'true' : 'false'));
    chipsBox.replaceChildren(...chips);
    chipsBox.hidden = seen.size < 2;
  }

  function applyFilter() {
    const cards = [...grid.querySelectorAll('.field-card')];
    const q = input.value.trim().toLowerCase();
    let shown = 0;
    cards.forEach(c => {
      const ok = (filter === 'all' || c.dataset.category === filter) && (!q || c.textContent.toLowerCase().includes(q));
      c.hidden = !ok; if (ok) shown++;
    });
    if (empty) empty.hidden = shown > 0;
    if (count) count.textContent = `Showing ${shown} of ${cards.length} internship fields`;
  }

  function render(items) {
    const list = items.filter(it => it && it.published !== false && String(it.title || '').trim());
    grid.replaceChildren(...list.map((it, i) => card(it, i + 1)));
    const stat = document.querySelector('[data-fields-total]');
    if (stat) stat.textContent = list.length;
    buildChips();
    applyFilter();
  }

  chipsBox.addEventListener('click', e => {
    const b = e.target.closest('.fields-chip'); if (!b) return;
    filter = b.dataset.filter;
    chipsBox.querySelectorAll('.fields-chip').forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    applyFilter();
  });
  input.addEventListener('input', applyFilter);
  buildChips();
  applyFilter();

  if (window.CMS && window.CMS.ready) {
    window.CMS.ready.then(d => {
      const v = d && d.settings && d.settings.internship_fields;
      if (v && Array.isArray(v.items)) render(v.items);
    }).catch(() => {});
  }
})();
