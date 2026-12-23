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
    ['button_3_text', 'text', '.hero .btns a:nth-child(3)'],
    ['button_3_link', 'link', '.hero .btns a:nth-child(3)'],
    ['Thumbnail', 'image', '.hero picture.bg img'],
    G('Video', '.hero-media-wrap'),
    ['video', 'video', '#introVideo'],
    ['video_cover_image', 'poster', '#introVideo'],
    ['video_caption', 'text', '.hero-video-caption'],
    G('Highlights strip', '.hero-bar'),
    ['strip_1_title', 'text', '.hero-bar-list li:nth-child(1) strong'],
    ['strip_1_small_text', 'text', '.hero-bar-list li:nth-child(1) small'],
    ['strip_2_title', 'text', '.hero-bar-list li:nth-child(2) strong'],
    ['strip_2_small_text', 'text', '.hero-bar-list li:nth-child(2) small'],
    ['strip_3_title', 'text', '.hero-bar-list li:nth-child(3) strong'],
    ['strip_3_small_text', 'text', '.hero-bar-list li:nth-child(3) small'],
    ['strip_4_title', 'text', '.hero-bar-list li:nth-child(4) strong'],
    ['strip_4_small_text', 'text', '.hero-bar-list li:nth-child(4) small'],
    G('About us', '#about'),
    ['about_image', 'image', '.about-image img'],
    ['about_badge_1_number', 'text', '.about-image-badge:nth-child(1) strong'],
    ['about_badge_1_text', 'text', '.about-image-badge:nth-child(1) span'],
    ['about_badge_2_number', 'text', '.about-image-badge:nth-child(2) strong'],
    ['about_badge_2_text', 'text', '.about-image-badge:nth-child(2) span'],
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
    // 6 boxes (3 columns x 2 rows). New keys so the old 4-box values (field_1..field_4) do not land on the wrong box.
    ['box_1_title', 'text', '#domains .home-work-mode-card:nth-child(1) h3'],
    ['box_1_text', 'area', '#domains .home-work-mode-card:nth-child(1) p'],
    ['box_2_title', 'text', '#domains .home-work-mode-card:nth-child(2) h3'],
    ['box_2_text', 'area', '#domains .home-work-mode-card:nth-child(2) p'],
    ['box_3_title', 'text', '#domains .home-work-mode-card:nth-child(3) h3'],
    ['box_3_text', 'area', '#domains .home-work-mode-card:nth-child(3) p'],
    ['box_4_title', 'text', '#domains .home-work-mode-card:nth-child(4) h3'],
    ['box_4_text', 'area', '#domains .home-work-mode-card:nth-child(4) p'],
    ['box_5_title', 'text', '#domains .home-work-mode-card:nth-child(5) h3'],
    ['box_5_text', 'area', '#domains .home-work-mode-card:nth-child(5) p'],
    ['box_6_title', 'text', '#domains .home-work-mode-card:nth-child(6) h3'],
    ['box_6_text', 'area', '#domains .home-work-mode-card:nth-child(6) p'],
    ['fields_link_text', 'first', '#domains .home-domain-all a'],
    ['To_redirect_link', 'link', '#domains .home-domain-all a'],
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
    ['stat_1_number', 'count', '#stats-grid > div:nth-child(1) b'],
    ['stat_1_label', 'text', '#stats-grid > div:nth-child(1) span'],
    ['stat_2_number', 'count', '#stats-grid > div:nth-child(2) b'],
    ['stat_2_label', 'text', '#stats-grid > div:nth-child(2) span'],
    ['stat_3_number', 'count', '#stats-grid > div:nth-child(3) b'],
    ['stat_3_label', 'text', '#stats-grid > div:nth-child(3) span'],
    G('INTERNABROADS CANDIDATE STORIES (Testimonials)', '#testimonials'),
    ['testimonials_eyebrow', 'text', '.testimonial-label'],
    ['testimonials_heading', 'text', '#testimonials-title span'],
    ['testimonials_note', 'area', '.testimonial-sample-note'],
    G('Contact us (Get in touch)', '#contact-strip'),
    ['contact_eyebrow', 'text', '#contact-strip .eyebrow'],
    ['contact_heading', 'text', '#contact-strip-title'],
    ['contact_email_label', 'text', '.home-contact-strip-card:nth-child(1) .home-contact-strip-label'],
    ['contact_email', 'email', '.home-contact-strip-card:nth-child(1) [data-email]'],
    ['contact_email_meta', 'text', '.home-contact-strip-card:nth-child(1) .home-contact-strip-meta'],
    ['contact_phone_label', 'text', '.home-contact-strip-card:nth-child(2) .home-contact-strip-label'],
    ['contact_phone', 'phone', '.home-contact-strip-card:nth-child(2) [data-phone]'],
    ['contact_call_button_text', 'icontext', '.home-contact-strip-actions a[data-phone-link]'],
    ['contact_call_button_link', 'link', '.home-contact-strip-actions a[data-phone-link]'],
    ['contact_whatsapp_button_text', 'icontext', '.home-contact-strip-actions a[data-wa]'],
    ['contact_whatsapp_link', 'link', '.home-contact-strip-card:nth-child(2) [data-wa]'],
    ['contact_address_label', 'text', '.home-contact-strip-card:nth-child(3) .home-contact-strip-label'],
    ['contact_address_text', 'area', '.home-contact-strip-address'],
    G('Footer', 'footer.footer'),
    ['footer_logo', 'image', 'footer.footer .logo img'],
    ['footer_text', 'area', '.footer .grid > div:first-child p'],
    ['footer_quick_links_heading', 'text', 'footer.footer .grid > div:nth-child(2) h4'],
    ['footer_destinations_heading', 'text', 'footer.footer .grid > div:nth-child(3) h4'],
    ['footer_programs_heading', 'text', 'footer.footer .grid > div:nth-child(4) h4']
  ];
  const HOW = [
    G('Top banner'),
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
    G('Ready to start your global internship journey', '.how-cta'),
    ['cta_heading', 'text', '.how-cta h2'],
    ['cta_button_text', 'text', '.how-cta .btn'],
    ['cta_button_link', 'link', '.how-cta .btn']
  ];
  const HOME_DEFAULTS = {
    contact_eyebrow: 'Get in touch',
    contact_heading: 'Have Questions? Reach Out to Our Team',
    contact_email_label: 'Email Us',
    contact_email: 'info@internabroads.com',
    contact_email_meta: 'Send us your enquiries anytime',
    contact_phone_label: 'Call & WhatsApp',
    contact_phone: '+91 85919 13634',
    contact_whatsapp_link: 'https://wa.me/918591913634',
    contact_address_label: 'Office Address',
    contact_address_text: 'Plot No. 47, Haware Fantasia Business Park, Sector 30A, Vashi, Navi Mumbai 400703',
    contact_address_link: 'https://www.google.com/maps/search/?api=1&query=Plot+No.+47%2C+Haware+Fantasia+Business+Park%2C+Sector+30A%2C+Vashi%2C+Navi+Mumbai+400703',
    footer_text: 'Guiding graduates and students towards international internship opportunities.'
  };
  const PAGES = {
    home: { title: 'Homepage', file: 'index.html', key: 'home', body: 'home-page', fields: HOME, defaults: HOME_DEFAULTS },
    'how-it-works': { title: 'How It Works', file: 'how-it-works.html', key: 'page_how_it_works', body: 'how-works-page', fields: HOW },
    'budget-guide': { title: 'Pricing / Budget Guide', file: 'budget-guide.html', key: 'page_budget_guide', body: 'budget-guide-page', fields: [
      G('Top banner', '.budget-guide-hero'),
      ['hero_eyebrow', 'text', '.budget-guide-hero .eyebrow'],
      ['hero_heading', 'text', '.budget-guide-hero h1'],
      G('Estimated costs by city & duration', '.budget-guide-content'),
      ['costs_heading', 'text', '#budget-guide-title'],
      ['costs_scroll_hint', 'text', '.budget-guide-scroll-hint'],
      G('What to know before planning', '.budget-guide-notes'),
      ['notes_heading', 'text', '.budget-guide-notes > h2'],
      ['covers_heading', 'text', '.budget-guide-note:nth-child(1) h3'],
      ['covers_items', 'bullets', '.budget-guide-note:nth-child(1) ul'],
      ['paid_separately_heading', 'text', '.budget-guide-note:nth-child(2) h3'],
      ['paid_separately_items', 'bullets', '.budget-guide-note:nth-child(2) ul'],
      ['disclaimer', 'area', '.budget-guide-disclaimer']
    ] }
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
    else if (type === 'count') {
      const m = String(v).trim().match(/^(\d+)(.*)$/);
      if (m) { el.dataset.count = m[1]; el.dataset.suffix = m[2] || ''; }
      el.textContent = v;
    }
    else if (type === 'icontext') {
      const icon = el.querySelector('i, svg');
      el.replaceChildren(...(icon ? [icon, ' ' + v] : [v]));
    }
    else if (type === 'after') { if (el.nextSibling) el.nextSibling.textContent = ' ' + v; else el.after(' ' + v); }
    else if (type === 'first') el.firstChild.textContent = v + ' ';
    else if (type === 'spans') el.replaceChildren(...[].concat(v).join('\n').split('\n').filter(Boolean).flatMap(line => [make('span', '', line.trim()), ' ']));
    else if (type === 'bullets') el.replaceChildren(...[].concat(v).join('\n').split('\n').filter(Boolean).map(line => make('li', '', line.trim())));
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
      const href = type === 'email' ? 'mailto:' + v.replace(/\s/g, '') : 'tel:' + v.replace(/[^+\d]/g, '');
      const a = el.closest('a') || el;
      if (a.tagName === 'A') a.href = href;
      if (el.tagName === 'A') {
        const span = el.querySelector('span, strong');
        if (span) span.textContent = v;
      } else {
        el.textContent = v;
      }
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
    // Button 3 is created automatically when it is filled in the CMS and the page does not have it yet
    if (page.key === 'home' && values.button_3_text) {
      const box = document.querySelector('.hero .btns');
      while (box && box.querySelectorAll(':scope > a').length < 3) { const a = make('a', box.querySelectorAll(':scope > a').length % 2 ? 'btn btn-ghost' : 'btn btn-gold', ''); a.href = '#'; box.append(a); }
    }
    page.fields.forEach(f => {
      if (f[0] === '@group') {
        const box = f[2] && document.querySelector(f[2]);
        if (box) box.style.display = hidden[f[1]] ? 'none' : '';
        return;
      }
      const [key, type, selector] = f, el = selector && document.querySelector(selector), v = values[key];
      if (!el || !v || !v.length) return;
      if (key === 'contact_intro') { el.replaceChildren(make('strong', '', String(v).trim())); return; }
      if (key === 'contact_email') {
        const email = String(v).trim();
        el.textContent = email;
        const card = el.closest('a[data-email-link]');
        if (card) card.href = 'mailto:' + email;
        return;
      }
      if (key === 'contact_phone') {
        const phone = String(v).trim();
        el.textContent = phone;
        const tel = 'tel:' + phone.replace(/[^+\d]/g, '');
        document.querySelectorAll('#contact-strip [data-phone-link]').forEach(a => { a.href = tel; });
        return;
      }
      if (key === 'contact_whatsapp_link') {
        const raw = String(v).trim();
        const href = /^https?:/i.test(raw) ? raw : 'https://wa.me/' + raw.replace(/\D/g, '');
        if (safe(href)) el.setAttribute('href', href);
        return;
      }
      apply(type, el, v);
    });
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
    if (page.key === 'home') contacts(data.contacts);
  });
})();