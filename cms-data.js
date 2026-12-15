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
    if (a && bar) {
      if (a.enabled === false) bar.style.display = 'none';
      else {
        const link = bar.querySelector('a');
        if (link) {
          if (a.text && link.firstChild) link.firstChild.textContent = a.text + ' ';
          if (a.link) link.setAttribute('href', a.link);
        }
      }
    }

    if (!Array.isArray(d.offices)) return;
    document.querySelectorAll('[data-footer-offices]').forEach(list => {
      list.replaceChildren(...d.offices.map(office => {
        const article = document.createElement('article');
        article.className = 'footer-office';
        const heading = document.createElement('p');
        heading.className = 'footer-office-country';
        const supportedFlags = ['india', 'germany', 'canada', 'qatar', 'oman', 'malaysia', 'kuwait', 'greece', 'turkey', 'singapore', 'saudi-arabia', 'uae', 'usa'];
        const flagCode = String(office.flag || '').trim().toLowerCase();
        const country = String(office.country || '').toLowerCase();
        const fallbackFlag = country.indexOf('india') !== -1 ? 'india' : country === 'germany' ? 'germany' : '';
        const flagName = supportedFlags.includes(flagCode) ? flagCode : fallbackFlag;
        if (flagName) {
          const flag = document.createElement('img');
          flag.className = 'footer-office-flag';
          flag.setAttribute('aria-hidden', 'true');
          flag.alt = '';
          flag.src = `assets/images/flags/${flagName}.svg`;
          heading.append(flag, ' ');
        }
        const countryName = document.createElement('strong');
        countryName.textContent = office.country || '';
        heading.append(countryName);
        article.append(heading);

        if (office.company) {
          const company = document.createElement('p');
          company.className = 'footer-office-company';
          company.textContent = office.company;
          article.append(company);
        }
        if (office.address) {
          const address = document.createElement('p');
          address.className = 'footer-office-address';
          address.textContent = office.address;
          article.append(address);
        }
        if (office.phone) {
          const phone = document.createElement('p');
          phone.className = 'footer-office-detail';
          const link = document.createElement('a');
          link.href = 'tel:' + String(office.phone).replace(/[^\d+]/g, '');
          link.textContent = office.phone;
          phone.append('Phone: ', link);
          article.append(phone);
        }
        if (office.email) {
          const email = document.createElement('p');
          email.className = 'footer-office-detail';
          const link = document.createElement('a');
          link.href = 'mailto:' + office.email;
          link.textContent = office.email;
          email.append('Email: ', link);
          article.append(email);
        }
        return article;
      }));
    });
  });
})();