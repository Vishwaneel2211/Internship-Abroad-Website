(() => {
  'use strict';

  const faqNav = document.querySelector('.faq-nav');
  if (!faqNav || !document.querySelector('[data-faq-section]')) return;

  const setCategory = category => {
    document.querySelectorAll('[data-faq-category]').forEach(button => {
      const active = button.dataset.faqCategory === category;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    document.querySelectorAll('[data-faq-section]').forEach(section => {
      section.hidden = section.dataset.faqSection !== category;
    });
  };

  faqNav.addEventListener('click', e => {
    const button = e.target.closest('[data-faq-category]');
    if (button) setCategory(button.dataset.faqCategory);
  });

  const categoryGrid = document.querySelector('.faq-category-grid');
  if (categoryGrid) {
    categoryGrid.addEventListener('click', e => {
      const button = e.target.closest('[data-faq-category]');
      if (!button) return;
      setCategory(button.dataset.faqCategory);
      const target = document.querySelector('.faq-content') || document.querySelector('.faq-sections');
      if (!target) return;
      const header = document.querySelector('header, .site-header, .navbar');
      const offset = header && getComputedStyle(header).position === 'fixed' ? header.offsetHeight : 0;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  }

  const hashCategory = window.location.hash.slice(1);
  if ([...document.querySelectorAll('[data-faq-section]')].some(section => section.dataset.faqSection === hashCategory)) {
    setCategory(hashCategory);
  }

  const faqSectionsWrap = document.querySelector('.faq-sections');
  if (faqSectionsWrap) {
    faqSectionsWrap.addEventListener('click', e => {
      const button = e.target.closest('.faq-question');
      if (!button) return;
      const isExpanded = button.getAttribute('aria-expanded') === 'true';
      const section = button.closest('[data-faq-section]');
      section.querySelectorAll('.faq-question').forEach(question => {
        question.setAttribute('aria-expanded', 'false');
        const ans = document.getElementById(question.getAttribute('aria-controls'));
        if (ans) ans.hidden = true;
        question.closest('.faq-item').classList.remove('open');
      });
      if (!isExpanded) {
        button.setAttribute('aria-expanded', 'true');
        const ans = document.getElementById(button.getAttribute('aria-controls'));
        if (ans) ans.hidden = false;
        button.closest('.faq-item').classList.add('open');
      }
    });
  }

  if (window.CMS && window.CMS.ready) {
    window.CMS.ready.then(d => {
      if (!d || !Array.isArray(d.faqs) || !d.faqs.length) return;
      const cmsMode = !!(d.settings && d.settings.faqs_mode && d.settings.faqs_mode.cms === true);
      const map = {
        'getting started': '#about-internships',
        'internships': '#application',
        'fields & departments': '#internship-fields',
        'fees': '#fees',
        'visa and stay': '#preparation',
        'for parents': '#experience'
      };
      const mkItem = (q, a, idx, open) => {
        const item = document.createElement('div');
        item.className = 'faq-item' + (open ? ' open' : '');
        const id = 'faq-cms-' + idx;
        const btn = document.createElement('button');
        btn.className = 'faq-question';
        btn.type = 'button';
        btn.setAttribute('aria-expanded', String(!!open));
        btn.setAttribute('aria-controls', id);
        btn.textContent = q;
        const icon = document.createElement('i');
        icon.setAttribute('aria-hidden', 'true');
        btn.appendChild(icon);
        const ans = document.createElement('div');
        ans.className = 'faq-answer';
        ans.id = id;
        if (!open) ans.hidden = true;
        const p = document.createElement('p');
        p.textContent = a;
        ans.appendChild(p);
        item.append(btn, ans);
        return item;
      };
      const ensureBox = catName => {
        const key = String(catName || '').trim().toLowerCase();
        if (map[key]) return document.querySelector(map[key] + ' .faq');
        const slugId = 'cat-' + (key.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'other');
        let sec = document.querySelector(`.faq-section[data-faq-section="${slugId}"]`);
        if (!sec) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.dataset.faqCategory = slugId;
          btn.setAttribute('aria-pressed', 'false');
          btn.textContent = catName;
          const contactLink = faqNav.querySelector('.faq-nav-contact');
          faqNav.insertBefore(btn, contactLink || null);
          sec = document.createElement('section');
          sec.className = 'faq-section';
          sec.id = slugId;
          sec.dataset.faqSection = slugId;
          sec.hidden = true;
          const label = document.createElement('p');
          label.className = 'step-label';
          label.textContent = 'Frequently asked';
          const h2 = document.createElement('h2');
          h2.textContent = String(catName).toUpperCase();
          const list = document.createElement('div');
          list.className = 'faq';
          sec.append(label, h2, list);
          if (faqSectionsWrap) faqSectionsWrap.appendChild(sec);
        }
        return sec.querySelector('.faq');
      };
      if (cmsMode) {
        document.querySelectorAll('.faq-section .faq').forEach(el => { el.innerHTML = ''; });
        d.faqs.forEach((r, i) => {
          const box = ensureBox(r.category || 'Getting Started');
          if (box) box.appendChild(mkItem(r.question, r.answer, i, box.children.length === 0 && box.closest('.faq-section').id === 'about-internships'));
        });
        document.querySelectorAll('.faq-section').forEach(sec => {
          const hasItems = sec.querySelectorAll('.faq-item').length > 0;
          if (!hasItems) sec.hidden = true;
        });
      } else {
        const existing = [...document.querySelectorAll('.faq-item')];
        d.faqs.forEach((r, i) => {
          const qNorm = String(r.question || '').trim().toLowerCase();
          const match = existing.find(it => (it.querySelector('.faq-question') || {}).textContent.trim().toLowerCase() === qNorm);
          if (match) {
            const p = match.querySelector('.faq-answer p');
            if (p) p.textContent = r.answer;
          } else {
            const box = ensureBox(r.category || 'Getting Started');
            if (box) box.appendChild(mkItem(r.question, r.answer, i, false));
          }
        });
      }
    });
  }
})();
