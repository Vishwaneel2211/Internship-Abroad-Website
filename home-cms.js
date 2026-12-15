/* Home page content from the CMS. Load LAST in index.html. A blank CMS box keeps what is written in the page.
   The same list builds the "Home page" form in the admin, so to add a new item add one line here.
   Entry: [key, type, selector]. A single item in brackets is a group heading. */
(() => {
  'use strict';
  const F = [
    ['Top banner'],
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
    ['Video'],
    ['video', 'video', '#introVideo'],
    ['video_cover_image', 'poster', '#introVideo'],
    ['video_caption', 'text', '.hero-video-caption'],
    ['Highlights strip'],
    ['strip_1_small_text', 'text', '.hero-bar-list li:nth-child(1) small'],
    ['strip_2_small_text', 'text', '.hero-bar-list li:nth-child(2) small'],
    ['strip_3_title', 'text', '.hero-bar-list li:nth-child(3) strong'],
    ['strip_3_small_text', 'text', '.hero-bar-list li:nth-child(3) small'],
    ['strip_4_title', 'text', '.hero-bar-list li:nth-child(4) strong'],
    ['strip_4_small_text', 'text', '.hero-bar-list li:nth-child(4) small'],
    ['About us'],
    ['about_image', 'image', '.about-image img'],
    ['about_eyebrow', 'text', '#about .eyebrow'],
    ['about_heading', 'text', '#about h2'],
    ['about_intro', 'area', '#about .about-intro'],
    ['about_paragraph_1', 'area', '#about .about-intro + p'],
    ['about_paragraph_2', 'area', '#about .about-intro + p + p'],
    ['about_link_text', 'first', '.about-learn-more'],
    ['Internship fields section'],
    ['fields_eyebrow', 'text', '#domains .eyebrow'],
    ['fields_heading', 'text', '#domains h2'],
    ['fields_intro', 'area', '#domains .lead'],
    ['Regions section'],
    ['regions_eyebrow', 'text', '#destination-explorer .eyebrow'],
    ['regions_heading', 'text', '#destination-explorer h2'],
    ['regions_intro', 'area', '#destination-explorer .lead'],
    ['Why choose us'],
    ['why_eyebrow', 'text', '#why .eyebrow'],
    ['why_heading', 'text', '#why h2'],
    ['card_1_title', 'text', '#why .card:nth-child(1) h3'],
    ['card_1_text', 'area', '#why .card:nth-child(1) p'],
    ['card_2_title', 'text', '#why .card:nth-child(2) h3'],
    ['card_2_text', 'area', '#why .card:nth-child(2) p'],
    ['card_3_title', 'text', '#why .card:nth-child(3) h3'],
    ['card_3_text', 'area', '#why .card:nth-child(3) p'],
    ['Testimonials heading (add the testimonials themselves under Testimonials)'],
    ['testimonials_eyebrow', 'text', '.testimonial-label'],
    ['testimonials_heading', 'text', '#testimonials-title span'],
    ['Contact and footer (add emails and numbers under Contacts)'],
    ['contact_eyebrow', 'text', '#contact .eyebrow'],
    ['contact_heading', 'text', '#contact h2'],
    ['contact_intro', 'area', '#contact .lead'],
    ['footer_text', 'area', '.footer .grid > div:first-child p']
  ];
  window.HOME_FIELDS = F;
  if (!document.body.classList.contains('home-page') || !window.CMS) return;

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
    if (!list || !rows || !rows.length) return; // nothing published: keep what is in the page
    list.style.flexWrap = 'wrap';
    const contactTypes = ['email', 'phone', 'whatsapp'];
    list.replaceChildren(...rows
      .filter(r => r && contactTypes.includes(String(r.type || '').trim().toLowerCase()) && r.value)
      .sort((a, b) => contactTypes.indexOf(String(a.type || '').trim().toLowerCase()) - contactTypes.indexOf(String(b.type || '').trim().toLowerCase()))
      .map(r => {
      const type = String(r.type || '').trim().toLowerCase();
      const [icon, link] = CONTACT[type], a = make('a'), i = make('i', icon), href = link(r.value.trim());
      if (safe(href)) a.href = href;
      if (/^https?:/i.test(href)) { a.target = '_blank'; a.rel = 'noopener'; }
      i.setAttribute('aria-hidden', 'true');
      a.append(i, make('span', '', r.value));
      return a;
    }));
  }

  const pageReady = new Promise(resolve => {
    const later = () => setTimeout(resolve, 0);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', later);
    else later();
  });

  Promise.all([window.CMS.ready, pageReady]).then(([data]) => {
    const home = (data.settings && data.settings.home) || {};
    F.forEach(([key, type, selector]) => {
      const el = selector && document.querySelector(selector);
      if (el && home[key] && home[key].length) {
        if (key === 'contact_intro') {
          const text = String(home[key]).trim();
          el.replaceChildren();
          el.appendChild(make('strong', '', text));
        } else {
          apply(type, el, home[key]);
        }
      }
    });
    contacts(data.contacts);
  });
})();