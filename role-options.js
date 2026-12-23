/* "Specific Internship Role" dropdown on apply.html.
   Options = Any, then the fields from CMS > Home > Internship fields (all fields page), then the 4 homepage field cards,
   then Others. If the CMS has nothing saved, the options written in apply.html are kept. Load after cms-data.js. */
(() => {
  'use strict';
  const sel = document.querySelector('select[data-role-fields]');
  if (!sel || !window.CMS || !window.CMS.ready) return;
  window.CMS.ready.then(d => {
    const s = (d && d.settings) || {};
    const list = s.internship_fields && Array.isArray(s.internship_fields.items) ? s.internship_fields.items : null;
    const home = s.home || {};
    const homeTitles = [1, 2, 3, 4].map(n => home['field_' + n + '_title']).filter(Boolean);
    if (!list && !homeTitles.length) return; // keep the built-in options
    const names = list
      ? list.filter(x => x && x.published !== false).map(x => String(x.title || '').trim())
      : [...sel.options].map(o => o.textContent.trim()).filter(t => t !== 'Any' && t !== 'Others');
    if (!homeTitles.length) homeTitles.push('Remote Work');
    const seen = new Set(), out = [];
    [...names, ...homeTitles.map(t => String(t).trim())].forEach(n => {
      const k = n.toLowerCase();
      if (n && k !== 'any' && k !== 'others' && !seen.has(k)) { seen.add(k); out.push(n); }
    });
    const current = sel.value;
    sel.replaceChildren(new Option('Any', 'Any'), ...out.map(n => new Option(n, n)), new Option('Others', 'Others'));
    sel.value = [...sel.options].some(o => o.value === current) ? current : 'Any';
    sel.dispatchEvent(new Event('change', { bubbles: true }));
  }).catch(() => {});
})();
