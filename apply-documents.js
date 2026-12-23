/* Upload documents on apply.html, controlled from CMS > Apply Now > Upload documents (site_settings key "apply_documents").
   For each row (cv, photo, copy): show / hide, required / optional, name and help text. Empty CMS values keep the page text. */
(() => {
  'use strict';
  if (!window.CMS || !window.CMS.ready) return;
  const apply = s => {
    ['cv', 'photo', 'copy'].forEach(key => {
      const row = document.querySelector(`.ia-doc[data-doc="${key}"]`);
      if (!row) return;
      const input = row.querySelector('input[type="file"]');
      const name = row.querySelector('.ia-doc-name');
      const help = row.querySelector('.field-help');
      const pill = row.querySelector('.ia-pill');
      if (s[key + '_show'] === false) {
        row.hidden = true; row.style.display = 'none';
        if (input) { input.disabled = true; input.required = false; }
        return;
      }
      if (s[key + '_label'] && name && name.firstChild) name.firstChild.textContent = s[key + '_label'] + ' ';
      if (s[key + '_help'] && help) help.textContent = s[key + '_help'];
      if (typeof s[key + '_required'] === 'boolean' && input) {
        const req = s[key + '_required'];
        input.required = req;
        let star = name && name.querySelector('.req');
        if (req && name && !star) { star = document.createElement('i'); star.className = 'req'; star.textContent = '*'; name.append(star); }
        if (!req && star) star.remove();
        if (pill) { pill.textContent = req ? 'Required' : 'Optional'; pill.className = 'ia-pill ' + (req ? 'req-pill' : 'opt-pill'); }
      }
    });
  };
  window.CMS.ready.then(d => {
    const s = d && d.settings && d.settings.apply_documents;
    if (s && typeof s === 'object') apply(s);
  }).catch(() => {});
})();
