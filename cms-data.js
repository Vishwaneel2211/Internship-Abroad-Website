/* Public CMS reader. Load after supabase-config.js and BEFORE the scripts that build listings, FAQs and cities.
   window.CMS.ready resolves to { internships, faqs, testimonials, destinations, cities, contacts, offices, settings }.
   Each value is an array of PUBLISHED rows, or null if it could not be loaded (use your built-in data as a fallback). */
/* cms-data version: ia-cms-live-2026-12-16d (always loads fresh data; no browser caching) */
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
    regions: 'regions?order=sort.asc,id.asc',
    regionCountries: 'region_countries?published=eq.true&order=sort.asc,id.asc',
    offices: 'offices?published=eq.true&order=sort.asc,id.asc',
    settings: 'site_settings'
  };
  const fetchAll = async () => {
    const out = {};
    await Promise.all(Object.entries(SOURCES).map(async ([name, path]) => {
      try {
        const r = await fetch(`${c.url}/rest/v1/${path}`, { headers, cache: 'no-store' });
        if (!r.ok) throw new Error(r.status);
        const rows = await r.json();
        out[name] = name === 'settings' ? Object.fromEntries(rows.map(x => [x.key, x.value])) : rows;
      } catch (e) { out[name] = null; }
    }));
    const companyMeta = out.settings && out.settings.internship_company_details;
    const companyProfiles = Array.isArray(out.settings && out.settings.company_profiles) ? out.settings.company_profiles : [];
    const profileByName = new Map(companyProfiles.filter(p => p && p.company).map(p => [String(p.company).trim().toLowerCase(), p]));
    if (Array.isArray(out.internships)) {
      out.internships.forEach(row => {
        const key = String(row.title || '').trim().toLowerCase() + '|' + String(row.city || '').trim().toLowerCase();
        const extra = (companyMeta && (companyMeta[String(row.id)] || companyMeta[key])) || {};
        const prof = profileByName.get(String(row.company || '').trim().toLowerCase()) || {};
        if (!row.company_overview) row.company_overview = extra.company_overview || prof.company_overview || '';
        if (!row.company_location) row.company_location = extra.company_location || prof.company_location || '';
        if (!row.company_email) row.company_email = extra.company_email || prof.company_email || '';
        if (!row.requirements) row.requirements = extra.requirements || '';
        if (!row.experience_required) row.experience_required = extra.experience_required || '';
        if (!row.certificates) row.certificates = extra.certificates || '';
      });
    }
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
    l.companyOverview = row.company_overview || '';
    l.companyLocation = row.company_location || '';
    l.companyEmail = row.company_email || '';
    l.requirements = row.requirements || '';
    l.experienceRequired = row.experience_required || '';
    l.certificates = row.certificates || '';
    l.vacanciesUpdated = row.vacancies_updated || '';
    l.keywords = row.keywords || [];
    l.responsibilities = row.responsibilities || [];
    l.closed = String(row.status || '').toLowerCase() === 'closed';
    l.closedMessage = row.closed_message || 'No live vacancies';
    return l;
  };
  // When true, the website shows ONLY the internships in the CMS (edit, add and delete there)
  const cmsOnly = d => !!(d && d.settings && d.settings.internships_mode && d.settings.internships_mode.cms === true && Array.isArray(d.internships));
  const regionsOnCms = d => !!(d && d.settings && d.settings.regions_mode && d.settings.regions_mode.cms === true && Array.isArray(d.regionCountries));
  window.CMS = { ready, toListing, cmsOnly, regionsOnCms };

  // Pricing page on/off (CMS > Pricing > Show / hide Pricing page). When hidden: menu and footer links are removed,
  // links inside sentences become plain text, and budget-guide.html sends visitors to the homepage.
  const PRICING_KEY = 'ia-pricing-hidden';
  const setPricing = hidden => {
    try { hidden ? localStorage.setItem(PRICING_KEY, '1') : localStorage.removeItem(PRICING_KEY); } catch (e) {}
    const onPricing = /(^|\/)budget-guide\.html$/i.test(location.pathname);
    if (hidden && onPricing) { location.replace('index.html'); return; }
    document.querySelectorAll('a[href*="budget-guide.html"]').forEach(a => {
      if (hidden) {
        const inSentence = [...a.parentNode.childNodes].some(n => n !== a && n.nodeType === 3 && n.textContent.trim());
        if (inSentence) { a.dataset.pricingText = '1'; a.removeAttribute('href'); a.removeAttribute('target'); a.style.color = 'inherit'; a.style.textDecoration = 'none'; a.style.cursor = 'text'; }
        else { a.dataset.pricingHidden = '1'; a.style.display = 'none'; }
      }
    });
  };
  try { if (localStorage.getItem(PRICING_KEY) === '1') setPricing(true); } catch (e) {} // last known choice, so links do not flash
  ready.then(d => {
    const p = d && d.settings && d.settings.pricing_page;
    if (!p) return;
    if (p.visible === false) setPricing(true);
    else { try { if (localStorage.getItem(PRICING_KEY) === '1') { localStorage.removeItem(PRICING_KEY); location.reload(); } } catch (e) {} }
  }).catch(() => {});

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
  const ok = u => /^(https?:|mailto:|tel:)/i.test(u || '');
  Promise.all([ready, pageReady]).then(([d]) => {
    const rows = d.offices, grid = document.querySelector('footer .container.grid, footer .container');
    if (!grid || document.querySelector('footer .footer-offices')) return; // footer-office-carousel.js draws the offices on this site
    document.querySelectorAll('.footer-office').forEach(x => x.remove());
    if (!rows || !rows.length) return;
    rows.forEach(r => {
      const col = mk('div', 'footer-office');
      col.style.overflowWrap = 'anywhere';
      const h = mk('h4');
      if (/^[A-Za-z]{2}$/.test(r.country_code || '')) {
        const img = document.createElement('img');
        img.src = 'https://flagcdn.com/w40/' + r.country_code.toLowerCase() + '.png';
        img.alt = ''; img.width = 24; img.height = 16; img.loading = 'lazy';
        img.style.cssText = 'display:inline-block;vertical-align:middle;margin:0 8px 3px 0;border-radius:2px;object-fit:cover';
        h.append(img);
      }
      h.append(document.createTextNode(r.label || 'Office'));
      col.append(h);
      if (r.company_name) { const n = mk('p', '', r.company_name); n.style.fontWeight = '600'; col.append(n); }
      if (r.address) col.append(mk('p', '', r.address));
      const link = (text, href, blank) => { const a = mk('a', '', text); if (ok(href)) a.href = href; if (blank) { a.target = '_blank'; a.rel = 'noopener'; } col.append(a); };
      if (r.address) link('View on map', ok(r.map_link) ? r.map_link : 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(r.address), true);
      if (r.phone) link(r.phone, 'tel:' + r.phone.replace(/[^+\d]/g, ''));
      if (r.email) link(r.email.trim(), 'mailto:' + r.email.trim());
      grid.append(col);
    });
  });
})();