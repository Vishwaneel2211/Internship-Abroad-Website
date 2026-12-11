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

  questions.forEach(button => {
    button.addEventListener('click', () => {
      const isExpanded = button.getAttribute('aria-expanded') === 'true';
      const section = button.closest('[data-faq-section]');
      section.querySelectorAll('.faq-question').forEach(question => {
        question.setAttribute('aria-expanded', 'false');
        document.getElementById(question.getAttribute('aria-controls')).hidden = true;
        question.closest('.faq-item').classList.remove('open');
      });
      if (!isExpanded) {
        button.setAttribute('aria-expanded', 'true');
        document.getElementById(button.getAttribute('aria-controls')).hidden = false;
        button.closest('.faq-item').classList.add('open');
      }
    });
  });
})();
