/* Public CMS reader. Load after supabase-config.js and BEFORE the scripts that build listings, FAQs and cities.
   window.CMS.ready resolves to { internships, faqs, testimonials, destinations, cities, contacts, closedFields, settings }.
   Each value is an array of PUBLISHED rows, or null if it could not be loaded (use your built-in data as a fallback). */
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
    closedFields: 'closed_fields?closed=eq.true',
    settings: 'site_settings'
  };
  const KEY = 'ia-cms-v6', TTL = 30 * 1000;
  const load = async () => {
    try {
      Object.keys(sessionStorage).forEach(key => {
        if (key.startsWith('ia-cms-')) sessionStorage.removeItem(key);
      });
    } catch (e) {}
    try { const s = JSON.parse(sessionStorage.getItem(KEY)); if (s && Date.now() - s.t < TTL) return s.d; } catch (e) {}
    const out = {};
    await Promise.all(Object.entries(SOURCES).map(async ([name, path]) => {
      try {
        const r = await fetch(`${c.url}/rest/v1/${path}`, {
          headers,
          cache: 'no-store'
        });
        if (!r.ok) throw new Error(r.status);
        const rows = await r.json();
        out[name] = name === 'settings' ? Object.fromEntries(rows.map(x => [x.key, x.value])) : rows;
      } catch (e) { out[name] = null; }
    }));
    try { sessionStorage.setItem(KEY, JSON.stringify({ t: Date.now(), d: out })); } catch (e) {}
    return out;
  };
  const ready = (!c.url || c.url.includes('YOUR-PROJECT')) ? Promise.resolve({}) : load();
  window.CMS = { ready };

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

  // Offices: shown in the footer of every page
  const mk = (t, cls, txt) => { const e = document.createElement(t); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const flag = code => /^[A-Za-z]{2}$/.test(code || '') ? [...code.toUpperCase()].map(ch => String.fromCodePoint(0x1F1E6 + ch.charCodeAt(0) - 65)).join('') : '';
  const ok = u => /^(https?:|mailto:|tel:)/i.test(u || '');
  Promise.all([ready, pageReady]).then(([d]) => {
    const rows = d.offices, foot = document.querySelector('footer .container.grid, footer .container');
    if (!foot) return;
    const old = document.querySelector('.footer-offices'); if (old) old.remove();
    if (!rows || !rows.length) return;
    const wrap = mk('div', 'footer-offices');
    wrap.style.cssText = 'grid-column:1/-1;width:100%;margin-top:28px;padding-top:24px;border-top:1px solid rgba(255,255,255,.15)';
    const h4 = mk('h4', '', 'Our Offices'); h4.style.margin = '0 0 14px';
    const grid = mk('div'); grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:20px';
    rows.forEach(r => {
      const card = mk('div'); card.style.cssText = 'line-height:1.6;font-size:14px;overflow-wrap:anywhere';
      const place = mk('strong', '', ((flag(r.country_code) + ' ' + (r.label || '')).trim()).toUpperCase());
      place.style.cssText = 'display:block;letter-spacing:.06em';
      card.append(place);
      if (r.company_name) { const n = mk('div', '', r.company_name); n.style.fontWeight = '600'; card.append(n); }
      const line = (name, value, href) => {
        const p = mk('div'); p.append(mk('strong', '', name + ': '));
        if (href && ok(href)) { const a = mk('a', '', value); a.href = href; p.append(a); } else p.append(document.createTextNode(value));
        card.append(p);
      };
      if (r.address) {
        line('Address', r.address);
        const m = mk('a', '', 'View on map');
        m.href = ok(r.map_link) ? r.map_link : 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(r.address);
        m.target = '_blank'; m.rel = 'noopener'; card.append(m);
      }
      if (r.phone) line('Phone', r.phone, 'tel:' + r.phone.replace(/[^+\d]/g, ''));
      if (r.email) line('Email', r.email, 'mailto:' + r.email.trim());
      grid.append(card);
    });
    wrap.append(h4, grid); foot.append(wrap);
  });
})();