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
  const KEY = 'ia-cms-v7', TTL = 30 * 1000;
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
      const offices = d.offices.map(office => {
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
          const label = document.createElement('span');
          label.className = 'footer-office-label';
          label.textContent = 'Address:';
          const addressText = String(office.address);
          const mapLink = document.createElement('a');
          mapLink.className = 'footer-office-map-link';
          mapLink.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(addressText);
          mapLink.target = '_blank';
          mapLink.rel = 'noopener noreferrer';
          mapLink.textContent = 'View on map';
          address.append(label, ' ', addressText, ' ', mapLink);
          article.append(address);
        }
        if (office.phone) {
          const phone = document.createElement('p');
          phone.className = 'footer-office-detail';
          const label = document.createElement('span');
          label.className = 'footer-office-label';
          label.textContent = 'Phone:';
          const link = document.createElement('a');
          link.href = 'tel:' + String(office.phone).replace(/[^\d+]/g, '');
          link.textContent = office.phone;
          phone.append(label, link);
          article.append(phone);
        }
        if (office.email) {
          const email = document.createElement('p');
          email.className = 'footer-office-detail';
          const label = document.createElement('span');
          label.className = 'footer-office-label';
          label.textContent = 'Email:';
          const link = document.createElement('a');
          link.href = 'mailto:' + office.email;
          link.textContent = office.email;
          email.append(label, link);
          article.append(email);
        }
        return article;
      });
      const wrapper = list.parentElement;
      if (!wrapper) return;
      let pagination = wrapper.querySelector('.footer-office-pagination');
      if (!pagination) {
        pagination = document.createElement('nav');
        pagination.className = 'footer-office-pagination';
        pagination.setAttribute('aria-label', 'Office pages');
        const previous = document.createElement('button');
        previous.type = 'button';
        previous.className = 'footer-office-page-button';
        previous.setAttribute('aria-label', 'Previous offices');
        previous.textContent = '\u2039';
        const next = document.createElement('button');
        next.type = 'button';
        next.className = 'footer-office-page-button';
        next.setAttribute('aria-label', 'Next offices');
        next.textContent = '\u203a';
        pagination.append(previous, next);
        const title = wrapper.querySelector('h4');
        if (title) title.append(pagination);
        else list.before(pagination);
      }

      const [previous, next] = pagination.querySelectorAll('button');
      let page = 0;
      const pageCount = Math.ceil(offices.length / 2);
      const pages = [];
      for (let index = 0; index < offices.length; index += 2) {
        const officePage = document.createElement('div');
        officePage.className = 'footer-office-page';
        officePage.append(...offices.slice(index, index + 2));
        pages.push(officePage);
      }
      const track = document.createElement('div');
      track.className = 'footer-office-track';
      track.append(...pages);
      list.replaceChildren(track);
      const renderPage = () => {
        track.style.transform = `translate3d(-${page * 100}%, 0, 0)`;
        pages.forEach((officePage, index) => {
          const inactive = index !== page;
          officePage.setAttribute('aria-hidden', String(inactive));
          officePage.inert = inactive;
        });
        pagination.hidden = pageCount <= 1;
        previous.disabled = page === 0;
        next.disabled = page >= pageCount - 1;
        pagination.setAttribute('aria-label', `Office page ${page + 1} of ${pageCount}`);
      };
      previous.onclick = () => {
        if (page > 0) {
          page -= 1;
          renderPage();
        }
      };
      next.onclick = () => {
        if (page < pageCount - 1) {
          page += 1;
          renderPage();
        }
      };
      renderPage();
    });
  });
})();