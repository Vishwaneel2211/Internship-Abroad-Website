/* Home page content from the CMS. Load LAST in index.html. A blank CMS box keeps what is written in the page.
   The same lists build the page editors in the admin. Entry: [key, type, selector]; G(title, container) starts a section that can be hidden. */
(() => {
  'use strict';
  const G = (title, box) => ['@group', title, box || null];
  const HOME = [
    G('Top banner'),
    ['hero_eyebrow', 'text', '.hero .eyebrow'],
    ['hero_line_1', 'text', '.hero .pyramid > span:nth-child(1)'],
    ['hero_highlight', 'text', '.hero .hero-highlight'],
    ['hero_after_highlight', 'after', '.hero .hero-highlight'],
    ['hero_line_3', 'text', '.hero .pyramid > span:nth-child(3)'],
    ['hero_paragraph', 'spans', '.hero .pyramid-p'],
    ['button_1_text', 'text', '.hero .btns a:nth-child(1)'],
    ['button_1_link', 'link', '.hero .btns a:nth-child(1)'],
    ['button_2_text', 'text', '.hero .btns a:nth-child(2)'],
    ['button_2_link', 'link', '.hero .btns a:nth-child(2)'],
    ['banner_image', 'image', '.hero picture.bg img'],
    G('Video', '.hero-media-wrap'),
    ['video', 'video', '#introVideo'],
    ['video_cover_image', 'poster', '#introVideo'],
    ['video_caption', 'text', '.hero-video-caption'],
    G('Highlights strip', '.hero-bar'),
    ['strip_1_small_text', 'text', '.hero-bar-list li:nth-child(1) small'],
    ['strip_2_small_text', 'text', '.hero-bar-list li:nth-child(2) small'],
    ['strip_3_title', 'text', '.hero-bar-list li:nth-child(3) strong'],
    ['strip_3_small_text', 'text', '.hero-bar-list li:nth-child(3) small'],
    ['strip_4_title', 'text', '.hero-bar-list li:nth-child(4) strong'],
    ['strip_4_small_text', 'text', '.hero-bar-list li:nth-child(4) small'],
    G('About us', '#about'),
    ['about_image', 'image', '.about-image img'],
    ['about_eyebrow', 'text', '#about .eyebrow'],
    ['about_heading', 'text', '#about h2'],
    ['about_intro', 'area', '#about .about-intro'],
    ['about_paragraph_1', 'area', '#about .about-intro + p'],
    ['about_paragraph_2', 'area', '#about .about-intro + p + p'],
    ['about_link_text', 'first', '.about-learn-more'],
    G('Internship fields', '#domains'),
    ['fields_eyebrow', 'text', '#domains .eyebrow'],
    ['fields_heading', 'text', '#domains h2'],
    ['fields_intro', 'area', '#domains .lead'],
    G('Regions', '#destination-explorer'),
    ['regions_eyebrow', 'text', '#destination-explorer .eyebrow'],
    ['regions_heading', 'text', '#destination-explorer h2'],
    ['regions_intro', 'area', '#destination-explorer .lead'],
    G('Why choose us', '#why'),
    ['why_eyebrow', 'text', '#why .eyebrow'],
    ['why_heading', 'text', '#why h2'],
    ['card_1_title', 'text', '#why .card:nth-child(1) h3'],
    ['card_1_text', 'area', '#why .card:nth-child(1) p'],
    ['card_2_title', 'text', '#why .card:nth-child(2) h3'],
    ['card_2_text', 'area', '#why .card:nth-child(2) p'],
    ['card_3_title', 'text', '#why .card:nth-child(3) h3'],
    ['card_3_text', 'area', '#why .card:nth-child(3) p'],
    G('Testimonials heading (testimonials themselves are under Testimonials)', '#testimonials'),
    ['testimonials_eyebrow', 'text', '.testimonial-label'],
    ['testimonials_heading', 'text', '#testimonials-title span'],
    G('Contact and footer (emails and numbers are under Contacts)', '#contact'),
    ['contact_eyebrow', 'text', '#contact .eyebrow'],
    ['contact_heading', 'text', '#contact h2'],
    ['contact_intro', 'area', '#contact .lead'],
    ['footer_text', 'area', '.footer .grid > div:first-child p']
  ];
  const HOW = [
    G('Page header'),
    ['hero_eyebrow', 'text', '.how-page-hero .eyebrow'],
    ['hero_heading', 'text', '.how-page-hero h1'],
    ['hero_intro', 'area', '.how-page-hero h1 + p'],
    G('Journey heading', '.timeline-heading'),
    ['journey_eyebrow', 'text', '.timeline-heading .eyebrow'],
    ['journey_heading', 'text', '.timeline-heading h2'],
    ['journey_intro', 'area', '.timeline-heading p:not(.eyebrow)'],
    G('Step 1', '.process-list .timeline-step:nth-of-type(1)'),
    ['step_1_title', 'text', '.process-list .timeline-step:nth-of-type(1) h3'],
    ['step_1_text', 'area', '.process-list .timeline-step:nth-of-type(1) .step-description'],
    G('Step 2', '.process-list .timeline-step:nth-of-type(2)'),
    ['step_2_title', 'text', '.process-list .timeline-step:nth-of-type(2) h3'],
    ['step_2_text', 'area', '.process-list .timeline-step:nth-of-type(2) .step-description'],
    G('Step 3', '.process-list .timeline-step:nth-of-type(3)'),
    ['step_3_title', 'text', '.process-list .timeline-step:nth-of-type(3) h3'],
    ['step_3_text', 'area', '.process-list .timeline-step:nth-of-type(3) .step-description'],
    G('Step 4', '.process-list .timeline-step:nth-of-type(4)'),
    ['step_4_title', 'text', '.process-list .timeline-step:nth-of-type(4) h3'],
    ['step_4_text', 'area', '.process-list .timeline-step:nth-of-type(4) .step-description'],
    G('Step 5', '.process-list .timeline-step:nth-of-type(5)'),
    ['step_5_title', 'text', '.process-list .timeline-step:nth-of-type(5) h3'],
    ['step_5_text', 'area', '.process-list .timeline-step:nth-of-type(5) .step-description'],
    G('Step 6', '.process-list .timeline-step:nth-of-type(6)'),
    ['step_6_title', 'text', '.process-list .timeline-step:nth-of-type(6) h3'],
    ['step_6_text', 'area', '.process-list .timeline-step:nth-of-type(6) .step-description'],
    G('Step 7', '.process-list .timeline-step:nth-of-type(7)'),
    ['step_7_title', 'text', '.process-list .timeline-step:nth-of-type(7) h3'],
    ['step_7_text', 'area', '.process-list .timeline-step:nth-of-type(7) .step-description'],
    G('Closing message', '.how-closing-message'),
    ['closing_message', 'text', '.how-closing-message strong'],
    G('Call to action', '.how-cta'),
    ['cta_heading', 'text', '.how-cta h2'],
    ['cta_button_text', 'text', '.how-cta .btn'],
    ['cta_button_link', 'link', '.how-cta .btn']
  ];
  const PAGES = {
    home: { title: 'Homepage', file: 'index.html', key: 'home', body: 'home-page', fields: HOME },
    'how-it-works': { title: 'How It Works', file: 'how-it-works.html', key: 'page_how_it_works', body: 'how-works-page', fields: HOW }
  };
  window.PAGE_CMS = PAGES;
  window.HOME_FIELDS = HOME;
  const safe = url => !/^\s*(javascript|data|vbscript):/i.test(url);
  const make = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  };

  function apply(type, el, v) {
    if (type === 'text' || type === 'area') el.textContent = v;
    else if (type === 'after') { if (el.nextSibling) el.nextSibling.textContent = ' ' + v; else el.after(' ' + v); }
    else if (type === 'first') el.firstChild.textContent = v + ' ';
    else if (type === 'spans') el.replaceChildren(...[].concat(v).join('\n').split('\n').filter(Boolean).flatMap(line => [make('span', '', line.trim()), ' ']));
    else if (type === 'link') { if (safe(v)) el.setAttribute('href', v); }
    else if (type === 'image') {
      if (!safe(v)) return;
      el.parentElement.querySelectorAll('source').forEach(s => s.remove());
      el.src = v;
    }
    else if (type === 'video') {
      if (!safe(v)) return;
      const source = el.querySelector('source') || el.appendChild(make('source'));
      source.src = v;
      source.type = /\.webm($|\?)/i.test(v) ? 'video/webm' : 'video/mp4';
      el.load();
    }
    else if (type === 'poster') { if (safe(v)) el.setAttribute('poster', v); }
    else if (type === 'email' || type === 'phone') {
      el.href = (type === 'email' ? 'mailto:' : 'tel:') + v.replace(/\s/g, '');
      const span = el.querySelector('span');
      if (span) span.textContent = v;
    }
  }

  const CONTACT = {
    email: ['fa-solid fa-envelope', v => 'mailto:' + v],
    phone: ['fa-solid fa-phone', v => 'tel:' + v.replace(/[^+\d]/g, '')],
    whatsapp: ['fa-brands fa-whatsapp', v => 'https://wa.me/' + v.replace(/\D/g, '')],
    address: ['fa-solid fa-location-dot', v => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(v)],
    instagram: ['fa-brands fa-instagram', v => v],
    linkedin: ['fa-brands fa-linkedin-in', v => v],
    facebook: ['fa-brands fa-facebook-f', v => v],
    website: ['fa-solid fa-globe', v => v]
  };
  function contacts(rows) {
    const list = document.querySelector('.home-contact-items');
    if (!list || !rows) return;
    list.style.flexWrap = 'wrap';
    const shown = rows
      .filter(r => r && CONTACT[String(r.type || '').trim().toLowerCase()] && r.value); // keeps the order set by Sort in the CMS
    if (!shown.length) return;
    list.replaceChildren(...shown.map(r => {
      const type = String(r.type).trim().toLowerCase();
      const [icon, link] = CONTACT[type], a = make('a'), i = make('i', icon), href = link(r.value.trim());
      if (safe(href)) a.href = href;
      if (/^https?:/i.test(href)) { a.target = '_blank'; a.rel = 'noopener'; }
      i.setAttribute('aria-hidden', 'true');
      const isProfile = /^(instagram|linkedin|facebook|website)$/.test(type);
      a.append(i, make('span', '', isProfile ? type[0].toUpperCase() + type.slice(1) : r.value));
      return a;
    }));
  }


  const page = Object.values(PAGES).find(p => document.body.classList.contains(p.body));
  if (!page || !window.CMS) return;

  function applyAll(values) {
    const hidden = values.__hidden || {};
    page.fields.forEach(f => {
      if (f[0] === '@group') {
        const box = f[2] && document.querySelector(f[2]);
        if (box) box.style.display = hidden[f[1]] ? 'none' : '';
        return;
      }
      const [key, type, selector] = f, el = selector && document.querySelector(selector), v = values[key];
      if (!el || !v || !v.length) return;
      if (key === 'contact_intro') { el.replaceChildren(make('strong', '', String(v).trim())); return; }
      apply(type, el, v);
    });
  }

  function offices(rows) {
    const box = document.querySelector('#contact .container');
    if (!box) return;
    const old = box.querySelector('.home-offices'); if (old) old.remove();
    if (!rows || !rows.length) return;
    const flag = code => /^[A-Za-z]{2}$/.test(code || '') ? [...code.toUpperCase()].map(ch => String.fromCodePoint(0x1F1E6 + ch.charCodeAt(0) - 65)).join('') : '';
    const wrap = make('div', 'home-offices'), grid = make('div');
    wrap.style.cssText = 'margin-top:40px;text-align:left';
    const title = make('h3', '', 'Our Offices');
    title.style.cssText = 'text-align:center;margin:0 0 20px;color:#fff';
    grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px';
    rows.forEach(r => {
      const card = make('article');
      card.style.cssText = 'background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.2);border-radius:16px;padding:22px;color:#fff;line-height:1.6';
      const place = make('p', '', (flag(r.country_code) + ' ' + (r.label || '')).trim());
      place.style.cssText = 'margin:0 0 6px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;opacity:.85';
      card.append(place);
      if (r.company_name) { const n = make('p', '', r.company_name); n.style.cssText = 'margin:0 0 8px;font-weight:700;font-size:18px'; card.append(n); }
      const line = (name, value, href) => {
        const p = make('p'); p.style.margin = '4px 0';
        p.append(make('strong', '', name + ': '));
        if (href && safe(href)) { const a = make('a', '', value); a.href = href; a.style.color = 'inherit'; p.append(a); } else p.append(document.createTextNode(value));
        card.append(p);
      };
      if (r.address) {
        line('Address', r.address);
        const map = make('a', '', 'View on map');
        map.href = r.map_link && safe(r.map_link) ? r.map_link : 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(r.address);
        map.target = '_blank'; map.rel = 'noopener'; map.style.cssText = 'color:#FDBA74;font-weight:700;text-decoration:underline';
        card.append(map);
      }
      if (r.phone) line('Phone', r.phone, 'tel:' + r.phone.replace(/[^+\d]/g, ''));
      if (r.email) line('Email', r.email, 'mailto:' + r.email.trim());
      grid.append(card);
    });
    wrap.append(title, grid);
    box.append(wrap);
  }

  const pageReady = new Promise(resolve => {
    const later = () => setTimeout(resolve, 0);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', later);
    else later();
  });

  // Preview inside the admin: shows the unpublished draft sent by the editor, never the live settings
  const preview = /[?&]ia-preview=1/.test(location.search);
  if (preview) {
    window.addEventListener('message', e => {
      if (e.origin === location.origin && e.data && e.data.type === 'ia-preview') applyAll(e.data.value || {});
    });
  }
  Promise.all([window.CMS.ready, pageReady]).then(([data]) => {
    if (!preview) applyAll((data.settings && data.settings[page.key]) || {});
    if (page.key === 'home') { contacts(data.contacts); offices(data.offices); }
  });
})();