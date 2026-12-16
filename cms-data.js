/* Public CMS reader. Load after supabase-config.js and BEFORE the scripts that build listings, FAQs and cities.
   window.CMS.ready resolves to { internships, faqs, testimonials, destinations, cities, contacts, offices, settings }.
   Each value is an array of PUBLISHED rows, or null if it could not be loaded (use your built-in data as a fallback). */
/* cms-data version: ia-cms-live-2026-12-16b (always loads fresh data; no browser caching) */
(() => {
  'use strict';
  const c = window.SupabaseConfig || {};
  const headers = { apikey: c.key };
  if ((c.key || '').startsWith('eyJ')) headers.Authorization = 'Bearer ' + c.key;
  const SOURCES = {
    internships: 'internships?published=eq.true&order=created_at.desc',
    faqs: 'faqs?published=eq.true&order=sort.asc,id.asc',
    testimonials: 'testimonials?published=eq.true&order=sort.asc,id.asc',
    destinations: 'destination_content?published=eq.true',
    cities: 'cities?published=eq.true&order=sort.asc',
    contacts: 'contacts?published=eq.true&order=sort.asc,id.asc',
    offices: 'offices?published=eq.true&order=sort.asc,id.asc',
    settings: 'site_settings'
  };
  const fetchAll = async () => {
    const out = {}, stamp = Date.now();
    await Promise.all(Object.entries(SOURCES).map(async ([name, path]) => {
      try {
        const r = await fetch(`${c.url}/rest/v1/${path}${path.includes('?') ? '&' : '?'}_t=${stamp}`, { headers, cache: 'no-store' });
        if (!r.ok) throw new Error(r.status);
        const rows = await r.json();
        out[name] = name === 'settings' ? Object.fromEntries(rows.map(x => [x.key, x.value])) : rows;
      } catch (e) { out[name] = null; }
    }));
    return out;
  };
  const load = async () => {
    try { Object.keys(sessionStorage).forEach(key => { if (key.startsWith('ia-cms-')) sessionStorage.removeItem(key); }); } catch (e) {}
    return fetchAll();
  };
  const ready = (!c.url || c.url.includes('YOUR-PROJECT')) ? Promise.resolve({}) : load();
  // Turns a CMS internship row into the shape the website's listing cards expect
  const toListing = row => {
    const l = {};
    Object.keys(row).forEach(k => { if (row[k] !== null) l[k] = row[k]; });
    l.title = row.title || ''; l.city = row.city || ''; l.country = row.country || ''; l.department = row.department || '';
    l.duration = row.duration || ''; l.description = row.description || '';
    l.isDemo = row.demo === true;
    l.applyLink = row.apply_link || '';
    l.vacanciesUpdated = row.vacancies_updated || '';
    l.keywords = row.keywords || [];
    l.responsibilities = row.responsibilities || [];
    l.closed = String(row.status || '').toLowerCase() === 'closed';
    l.closedMessage = row.closed_message || 'No live vacancies';
    return l;
  };
  // When true, the website shows ONLY the internships in the CMS (edit, add and delete there)
  const cmsOnly = d => !!(d && d.settings && d.settings.internships_mode && d.settings.internships_mode.cms === true && Array.isArray(d.internships));
  window.CMS = { ready, toListing, cmsOnly };

  // Announcement bar: apply only after the page's other scripts have run
  const pageReady = new Promise(resolve => {
    const later = () => setTimeout(resolve, 0);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', later);
    else later();
  });

  Promise.all([ready, pageReady]).then(([d]) => {
    const a = d.settings && d.settings.announcement, bar = document.querySelector('.announcement');
    if (!a || !bar) return;
    if (a.enabled === false) { bar.style.display = 'none'; return; }
    const link = bar.querySelector('a'); if (!link) return;
    if (a.text && link.firstChild) link.firstChild.textContent = a.text + ' ';
    if (a.link) link.setAttribute('href', a.link);
  });

  // Offices: each office becomes a column in the footer grid (same look as Quick Links / Destinations)
  const mk = (t, cls, txt) => { const e = document.createElement(t); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const flag = code => /^[A-Za-z]{2}$/.test(code || '') ? [...code.toUpperCase()].map(ch => String.fromCodePoint(0x1F1E6 + ch.charCodeAt(0) - 65)).join('') : '';
  const ok = u => /^(https?:|mailto:|tel:)/i.test(u || '');
  Promise.all([ready, pageReady]).then(([d]) => {
    const rows = d.offices, grid = document.querySelector('footer .container.grid, footer .container');
    if (!grid) return;
    document.querySelectorAll('.footer-office').forEach(x => x.remove());
    if (!rows || !rows.length) return;
    rows.forEach(r => {
      const col = mk('div', 'footer-office');
      col.style.overflowWrap = 'anywhere';
      col.append(mk('h4', '', (flag(r.country_code) + ' ' + (r.label || 'Office')).trim()));
      if (r.company_name) { const n = mk('p', '', r.company_name); n.style.fontWeight = '600'; col.append(n); }
      if (r.address) col.append(mk('p', '', r.address));
      const link = (text, href, blank) => { const a = mk('a', '', text); if (ok(href)) a.href = href; if (blank) { a.target = '_blank'; a.rel = 'noopener'; } col.append(a); };
      if (r.address) link('View on map', ok(r.map_link) ? r.map_link : 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(r.address), true);
      if (r.phone) link(r.phone, 'tel:' + r.phone.replace(/[^+\d]/g, ''));
      if (r.email) link(r.email.trim(), 'mailto:' + r.email.trim());
      grid.append(col);
    });
  });

  // "Content updated" notice: checks every 20 seconds and offers a refresh when you publish something new
  if (c.url && !c.url.includes('YOUR-PROJECT') && !/ia-preview/.test(location.search)) {
    const sign = d => JSON.stringify(d);
    ready.then(first => {
      const base = sign(first);
      const show = () => {
        if (document.getElementById('ia-updated')) return;
        const b = document.createElement('button');
        b.id = 'ia-updated'; b.type = 'button';
        b.textContent = 'Website content was updated. Click to refresh';
        b.style.cssText = 'position:fixed;left:16px;bottom:16px;z-index:99999;background:#0F2A5C;color:#fff;border:0;border-radius:999px;padding:12px 18px;font:600 14px sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.3);cursor:pointer';
        b.onclick = () => location.reload();
        document.body.append(b);
      };
      setInterval(async () => {
        if (document.hidden) return;
        try { if (sign(await fetchAll()) !== base) show(); } catch (e) {}
      }, 20000);
    });
  }
})();