/* Public CMS reader. Load after supabase-config.js and BEFORE the scripts that build listings, FAQs and cities.
   window.CMS.ready resolves to { internships, faqs, testimonials, destinations, cities, homepage_regions, homepage_region_countries, settings }.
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
    homepage_regions: 'homepage_regions?published=eq.true&order=sort.asc,id.asc',
    homepage_region_countries: 'homepage_region_countries?published=eq.true&order=sort.asc,id.asc',
    destinations: 'destination_content?published=eq.true',
    cities: 'cities?published=eq.true&order=sort.asc',
    settings: 'site_settings'
  };
  const KEY = 'ia-cms-v2', TTL = 60 * 1000;                  // reuse data for 60 seconds so page changes feel instant
  const load = async () => {
    try { const s = JSON.parse(sessionStorage.getItem(KEY)); if (s && Date.now() - s.t < TTL) return s.d; } catch (e) {}
    const out = {};
    await Promise.all(Object.entries(SOURCES).map(async ([name, path]) => {
      try {
        const r = await fetch(`${c.url}/rest/v1/${path}`, { headers });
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
})();