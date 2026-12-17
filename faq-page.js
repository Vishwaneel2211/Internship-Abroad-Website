(() => {
  'use strict';

  const categoryButtons = [...document.querySelectorAll('[data-faq-category]')];
  const sections = [...document.querySelectorAll('[data-faq-section]')];
  const questions = [...document.querySelectorAll('.faq-question')];
  if (!categoryButtons.length || !sections.length) return;

  const setCategory = category => {
    categoryButtons.forEach(button => {
      const active = button.dataset.faqCategory === category;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    sections.forEach(section => {
      section.hidden = section.dataset.faqSection !== category;
    });
  };

  categoryButtons.forEach(button => {
    button.addEventListener('click', () => setCategory(button.dataset.faqCategory));
  });

  const hashCategory = window.location.hash.slice(1);
  if (sections.some(section => section.dataset.faqSection === hashCategory)) {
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
      if (cmsMode) {
        document.querySelectorAll('.faq-section .faq').forEach(el => { el.innerHTML = ''; });
        d.faqs.forEach((r, i) => {
          const sel = map[String(r.category || '').trim().toLowerCase()] || '#about-internships';
          const box = document.querySelector(sel + ' .faq');
          if (box) box.appendChild(mkItem(r.question, r.answer, i, box.children.length === 0 && sel === '#about-internships'));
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
            const sel = map[String(r.category || '').trim().toLowerCase()] || '#about-internships';
            const box = document.querySelector(sel + ' .faq');
            if (box) box.appendChild(mkItem(r.question, r.answer, i, false));
          }
        });
      }
    });
  }
})();
