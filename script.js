/* InternAbroad website scripts: vanilla JS, no dependencies */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const config = window.InternAbroadConfig || {};

  // TODO: Replace these placeholder figures with verified real figures before publishing.
  const STATS = [
    { label: 'Students Supported', value: 120, suffix: '+' },
    { label: 'Destination Countries', value: 4, suffix: '' },
    { label: 'Internship Domains', value: 8, suffix: '' },
    { label: 'Partner Employers', value: 50, suffix: '+' }
  ];

  
  /* ---- Internship program placeholders: EDIT THIS ARRAY ---- */
  const INTERNSHIP_PROGRAMS = [
    {
      name: 'Short Internship',
      duration: '4-8 weeks',
      intakes: 'Jan / May / Sept',
      eligibility: 'Final-year students',
      included: ['Placement matching', 'Application guidance', 'Host organization orientation']
    },
    {
      name: 'Standard Internship',
      duration: '3-6 months',
      intakes: 'Jan / May / Sept',
      eligibility: 'Graduates and young professionals',
      included: ['Placement matching', 'Pre-departure support', 'Regular program check-ins']
    },
    {
      name: 'Extended Internship',
      duration: '6-12 months',
      intakes: 'Jan / May / Sept',
      eligibility: 'Graduates and young professionals',
      included: ['Placement matching', 'Long-term career guidance', 'Completion certificate support']
    }
  ];

  /* ---- General destination information: confirm details for each placement ---- */
  const DESTINATION_DETAILS = {
    germany: {
      name: 'Germany',
      fields: ['Engineering and manufacturing', 'Information technology', 'Business and finance'],
      languages: 'English is used in some international teams. German may be needed or helpful depending on the role and workplace.',
      visa: 'The appropriate permission and application process depend on your circumstances and current rules. Confirm requirements with the relevant authorities before making plans.',
      duration: 'Internships commonly run for a few months; the role, employer and applicable requirements determine the available length.',
      why: 'Explore a wide range of established industries and structured professional environments. Build experience working with international teams in a major European economy.',
      href: 'destination-germany.html'
    },
    uae: {
      name: 'UAE',
      fields: ['Business and finance', 'Hospitality and tourism', 'Information technology and marketing'],
      languages: 'English is commonly used in many international workplaces. Language expectations can vary by employer, role and client base.',
      visa: 'The appropriate permission and application process depend on your circumstances and current rules. Confirm requirements with the relevant authorities before making plans.',
      duration: 'Internships commonly run for a few months; the role, employer and applicable requirements determine the available length.',
      why: 'Gain exposure to a diverse, internationally connected business hub. Explore opportunities across a broad mix of sectors and professional teams.',
      href: 'destination-uae.html'
    },
    singapore: {
      name: 'Singapore',
      fields: ['Finance and professional services', 'Technology and data', 'Business and trade'],
      languages: 'English is widely used in professional settings. Additional language skills may be useful for some roles and teams.',
      visa: 'The appropriate permission and application process depend on your circumstances and current rules. Confirm requirements with the relevant authorities before making plans.',
      duration: 'Internships commonly run for a few months; the role, employer and applicable requirements determine the available length.',
      why: 'Experience a globally connected centre for business, technology and trade. Work alongside teams shaped by a mix of regional and international perspectives.',
      href: 'destination-singapore.html'
    },
    gcc: {
      name: 'GCC Countries',
      fields: ['Business and finance', 'Engineering and energy', 'Hospitality and tourism'],
      languages: 'English is used in many international workplaces; Arabic or other language skills may be helpful depending on the country, employer and role.',
      visa: 'Processes vary across GCC countries and depend on your circumstances and current rules. Confirm requirements with the relevant authorities for the specific destination.',
      duration: 'Internships commonly run for a few months; the country, role, employer and applicable requirements determine the available length.',
      why: 'Explore fast-developing markets and a range of regional industries. Build cross-cultural experience in workplaces connected to international business.',
      href: 'destination-gcc.html'
    }
  };

  const internshipGrid = $('#internship-program-grid');
  if (internshipGrid) {
    internshipGrid.innerHTML = INTERNSHIP_PROGRAMS.map(program => `
      <article class="card internship-card">
        <h3>${program.name}</h3>
        <dl class="internship-details">
          <div><dt>Duration</dt><dd>${program.duration}</dd></div>
          <div><dt>Intake months</dt><dd>${program.intakes}</dd></div>
          <div><dt>Eligibility</dt><dd>${program.eligibility}</dd></div>
        </dl>
        <h4>What's included</h4>
        <ul class="internship-includes">
          ${program.included.map(item => `<li><i class="fa-solid fa-check"></i>${item}</li>`).join('')}
        </ul>
        <a class="btn btn-gold internship-apply" href="apply.html">Apply Now</a>
      </article>
    `).join('');
  }

  const statsGrid = $('#stats-grid');
  if (statsGrid) {
    statsGrid.innerHTML = STATS.map(stat => `
      <div><b class="count" data-count="${stat.value}" data-suffix="${stat.suffix}">0</b><span>${stat.label}</span></div>
    `).join('');
  }

  const destinationDialog = $('#destination-dialog');
  if (destinationDialog && typeof destinationDialog.showModal === 'function') {
    const destinationTitle = $('#destination-dialog-title');
    const destinationFields = $('#destination-fields');
    const destinationLanguages = $('#destination-languages');
    const destinationVisa = $('#destination-visa');
    const destinationDuration = $('#destination-duration');
    const destinationWhy = $('#destination-why-copy');
    const destinationPageLink = $('#destination-page-link');
    const closeDestinationDialog = $('.destination-dialog-close', destinationDialog);

    $$('.destination-open').forEach(button => button.addEventListener('click', () => {
      const destination = DESTINATION_DETAILS[button.dataset.destination];
      if (!destination) return;
      destinationTitle.textContent = destination.name;
      destinationFields.replaceChildren(...destination.fields.map(field => {
        const item = document.createElement('li');
        item.textContent = field;
        return item;
      }));
      destinationLanguages.textContent = destination.languages;
      destinationVisa.textContent = destination.visa;
      destinationDuration.textContent = destination.duration;
      destinationWhy.textContent = destination.why;
      destinationPageLink.href = destination.href;
      destinationDialog.showModal();
    }));

    closeDestinationDialog.addEventListener('click', () => destinationDialog.close());
    destinationDialog.addEventListener('click', event => {
      if (event.target === destinationDialog) destinationDialog.close();
    });
  }

  
  /* ---- Shared branding and contact details ---- */
  $$('[data-brand-name]').forEach(el => el.textContent = config.brandName || 'InternAbroad');
  $$('[data-email]').forEach(el => el.textContent = config.email || '');
  $$('[data-phone]').forEach(el => el.textContent = config.phone || '');
  $$('[data-address]').forEach(el => el.textContent = config.address || '');
  $$('[data-email-link]').forEach(el => el.href = 'mailto:' + (config.email || ''));
  $$('[data-phone-link]').forEach(el => el.href = 'tel:' + (config.phone || '').replace(/[^+\d]/g, ''));
  $$('[data-whatsapp]').forEach(el => el.href = el.href.replace('0000000000', config.whatsappNumber || ''));
  $$('[data-wa]').forEach(a => {
    a.href = a.href.includes('wa.me/')
      ? a.href.replace(/wa\.me\/[^?]+/, 'wa.me/' + (config.whatsappNumber || ''))
      : a.href;
  });

  /* ---- Reference-style announcement bar and header ---- */
  if (!$('.announcement')) {
    const applyLink = document.querySelector('.menu a[href="apply.html"]');
    const announcement = document.createElement('div');
    announcement.className = 'announcement';
    announcement.innerHTML = '<a href="' + (applyLink ? applyLink.getAttribute('href') : 'apply.html') + '">Plan your 2027 internship - Apply today! <i class="fa-solid fa-chevron-right" aria-hidden="true"></i></a>';
    document.body.prepend(announcement);
  }

  const navIn = $('.nav-in');
  if (navIn && !$('.nav-tools')) {
    const tools = document.createElement('div');
    tools.className = 'nav-tools';
    tools.innerHTML = '<a href="destinations.html" aria-label="Search destinations"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i></a><a href="programs.html" aria-label="Saved internship programs"><i class="fa-regular fa-heart" aria-hidden="true"></i></a>';
    navIn.appendChild(tools);
  }

  const yr = $('#yr');
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---- Missing photos: hide broken <img> so the gradient fallback shows ---- */
  $$('img').forEach(img => {
    const hide = () => img.style.display = 'none';
    img.addEventListener('error', hide);
    if (img.complete && !img.naturalWidth) hide();
  });

  /* ---- Sticky nav, back-to-top ---- */
  const nav = $('#nav'), top = $('#top');
  const onScroll = () => {
    nav.classList.toggle('scrolled', scrollY > 40);
    top.classList.toggle('show', scrollY > 600);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  top.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
  const about = $('#about');
  if (about) {
    const aboutVisibility = new IntersectionObserver(([entry]) => {
      document.body.classList.toggle('about-in-view', entry.isIntersecting);
    });
    aboutVisibility.observe(about);
  }

  /* ---- Mobile menu ---- */
  const burger = $('#burger'), menu = $('#menu');
  const setMenu = open => {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (open) nav.classList.add('scrolled'); else onScroll();
  };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  $$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* ---- Scroll reveal ---- */
  const revealEls = $$('.card, .dest, .steps li, .faq details, .form, .slider, .timeline-step, #about .about-image');
  revealEls.forEach((el, i) => { el.classList.add('rv'); el.style.setProperty('--i', i % 4); });
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); setTimeout(() => e.target.classList.remove('rv', 'in'), 1300); }
  }), { threshold: .12 });
  revealEls.forEach(el => io.observe(el));

  /* ---- Counters: animate placeholder figures when they enter the viewport ---- */
  const co = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.count;
    co.unobserve(el);
    if (!(end > 0)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = end + (el.dataset.suffix || '');
      return;
    }
    let n = 0; const step = Math.max(1, Math.ceil(end / 60));
    const t = setInterval(() => { n = Math.min(end, n + step); el.textContent = n + (el.dataset.suffix || ''); if (n >= end) clearInterval(t); }, 25);
  }), { threshold: .5 });
  $$('.count').forEach(el => co.observe(el));

  /* ---- FAQ: one open at a time ---- */
  const faqs = $$('.faq details');
  faqs.forEach(d => d.addEventListener('toggle', () => {
    if (d.open) faqs.forEach(o => o !== d && (o.open = false));
  }));

  /* ---- Testimonial slider (home page only) ---- */
  const slides = $$('.slide'), dots = $('#dots'), prevBtn = $('#prev'), nextBtn = $('#next');
  if (slides.length && dots && prevBtn && nextBtn) {
    let cur = 0, timer;
    slides.forEach(() => dots.appendChild(document.createElement('i')));
    const show = i => {
      cur = (i + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle('on', k === cur));
      $$('i', dots).forEach((d, k) => d.classList.toggle('on', k === cur));
    };
    const auto = () => { clearInterval(timer); timer = setInterval(() => show(cur + 1), 6000); };
    prevBtn.onclick = () => { show(cur - 1); auto(); };
    nextBtn.onclick = () => { show(cur + 1); auto(); };
    show(0); auto();
  }

  /* ---- Destination buttons pre-select the country in the form ---- */
  $$('[data-country]').forEach(b => b.addEventListener('click', () => {
    const sel = $('#country');
    if (!sel) return;
    const opt = [...sel.options].find(o => o.text.startsWith(b.dataset.country));
    if (opt) sel.value = opt.value;
  }));

  /* ---- Application form validation and Web3Forms submission ---- */
  const form = $('#form'), ok = $('#ok'), formError = $('#form-error');
  if (form && ok && formError) {
    const rules = {
      email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || 'Enter a valid email address.',
      countryCode: v => /^\+[1-9]\d{0,3}$/.test(v) || 'Enter a country calling code, such as +91.',
      phone: v => {
        const digits = v.replace(/\D/g, '');
        return (/^[\d\s().-]+$/.test(v) && digits.length >= 6 && digits.length <= 14)
          || 'Enter a phone number with 6 to 14 digits, excluding the country code.';
      },
      year: v => (+v >= 2015 && +v <= 2035) || 'Enter a graduation year between 2015 and 2035.'
    };

    function check(field) {
      const value = field.type === 'checkbox' ? field.checked : field.value.trim();
      let message = '';
      if (field.required && !value) {
        message = field.type === 'checkbox' ? 'Please provide consent to submit your application.' : 'This field is required.';
      } else if (field.type === 'file' && field.files.length) {
        const file = field.files[0];
        if (!/\.pdf$/i.test(file.name) || (file.type && file.type !== 'application/pdf')) {
          message = 'Upload your CV as a PDF file.';
        } else if (file.size > 5 * 1024 * 1024) {
          message = 'Your CV must be 5 MB or smaller.';
        }
      } else if (value && rules[field.name]) {
        const result = rules[field.name](value);
        if (result !== true) message = result;
      }

      field.classList.toggle('bad', !!message);
      field.setAttribute('aria-invalid', message ? 'true' : 'false');
      const errorId = `${field.name}-error`;
      let error = field.parentElement.querySelector(`#${errorId}`);
      const describedBy = (field.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean);
      if (message) {
        if (!error) {
          error = document.createElement('span');
          error.id = errorId;
          error.className = 'err';
          error.setAttribute('role', 'alert');
          field.after(error);
        }
        error.textContent = message;
        if (!describedBy.includes(errorId)) describedBy.push(errorId);
      } else {
        if (error) error.remove();
        const remaining = describedBy.filter(id => id !== errorId);
        if (remaining.length) field.setAttribute('aria-describedby', remaining.join(' '));
        else field.removeAttribute('aria-describedby');
      }
      if (message) field.setAttribute('aria-describedby', describedBy.join(' '));
      return !message;
    }

    const formFields = $$('input, select, textarea', form).filter(field => field.name !== 'botcheck');
    formFields.forEach(field => {
      field.addEventListener('blur', () => check(field));
      field.addEventListener(field.type === 'checkbox' || field.type === 'file' || field.tagName === 'SELECT' ? 'change' : 'input', () => check(field));
    });

    const submitButton = $('#submit-application');
    const submitLabel = $('#submit-label');
    const submitSpinner = $('#submit-spinner');
    form.addEventListener('submit', async event => {
      event.preventDefault();
      ok.hidden = true;
      formError.hidden = true;

      const valid = formFields.map(check).every(Boolean);
      if (!valid) {
        formFields.find(field => field.classList.contains('bad')).focus();
        return;
      }
      if ($('[name=botcheck]', form).checked) {
        formError.textContent = 'We could not verify this submission. Please reload the page and try again.';
        formError.hidden = false;
        return;
      }

      const accessKey = window.InternAbroadFormConfig && window.InternAbroadFormConfig.web3formsAccessKey;
      if (!accessKey) {
        formError.textContent = 'The application form is not configured yet. Please contact our team directly.';
        formError.hidden = false;
        return;
      }

      const formData = new FormData(form);
      formData.set('access_key', accessKey);
      formData.set('subject', 'New InternAbroad Internship Application');
      formData.set('phone', `${formData.get('countryCode')} ${formData.get('phone')}`);
      formData.delete('countryCode');
      submitButton.disabled = true;
      submitButton.setAttribute('aria-busy', 'true');
      submitLabel.textContent = 'Sending application...';
      submitSpinner.hidden = false;

      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: formData
        });
        const result = await response.json();
        if (!response.ok || !result.success) {
          throw new Error(result.message || 'The form service could not accept your application.');
        }
        form.reset();
        ok.textContent = 'Your application was submitted successfully. Our team will be in touch soon.';
        ok.hidden = false;
        ok.scrollIntoView({ block: 'center' });
      } catch (error) {
        console.error('Application submission failed:', error);
        formError.textContent = 'We could not send your application. Please check your connection and try again; your entries have been kept.';
        formError.hidden = false;
        formError.scrollIntoView({ block: 'center' });
      } finally {
        submitButton.disabled = false;
        submitButton.removeAttribute('aria-busy');
        submitLabel.textContent = 'Submit My Application';
        submitSpinner.hidden = true;
      }
    });

    const params = new URLSearchParams(location.search);
    const pick = (select, wanted) => {
      if (!select || !wanted) return;
      const option = [...select.options].find(item => item.value === wanted || item.text === wanted || item.text.startsWith(wanted));
      if (option) select.value = option.value;
    };
    pick($('#country'), params.get('country'));
    pick($('[name=domain]'), params.get('domain'));
  }

  /* ---- Scroll progress bar + hero rings parallax ---- */
  const bar = $('#progress'), rings = $('.rings');
  addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    if (bar && max > 0) bar.style.width = (scrollY / max * 100) + '%';
    if (rings && scrollY < 900) rings.style.transform = `translateY(calc(-50% + ${scrollY * .15}px))`;
  }, { passive: true });

  /* ---- Card spotlight follows the pointer ---- */
  $$('.card').forEach(c => c.addEventListener('pointermove', e => {
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    c.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }));

  /* ---- Process line draws when visible ---- */
  const steps = $('.steps');
  if (steps) new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { steps.classList.add('go'); o.disconnect(); } }), { threshold: .3 }).observe(steps);

  /* ---- Highlight current section in the menu ---- */
  const links = $$('.menu a[href^="#"]:not(.btn)');
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  links.forEach(l => { const s = $(l.getAttribute('href')); if (s) spy.observe(s); });
})();
