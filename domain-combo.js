/* Department of Interest: type your own OR pick from a styled list that opens BELOW the box.
   - Suggestions come from the existing #domain dropdown (filled by script.js).
   - A typed match (any capitalisation) becomes the listed name; anything else is kept as typed.
   - Keyboard: Arrow keys + Enter to pick, Esc to close. Styles are injected here, so only this file is needed.
   Load AFTER script.js (before or after supabase-form.js). */
(() => {
  'use strict';
  const CSS = `
.combo{position:relative}
.combo input{width:100%;padding-right:2.6rem}
.combo::after{content:"";position:absolute;right:18px;top:50%;width:8px;height:8px;border-right:2px solid var(--muted);border-bottom:2px solid var(--muted);transform:translateY(-70%) rotate(45deg);transition:transform .2s;pointer-events:none}
.combo.open::after{transform:translateY(-30%) rotate(-135deg)}
.combo-list{position:absolute;left:0;right:0;top:calc(100% + 6px);z-index:60;margin:0;padding:6px;list-style:none;max-height:260px;overflow-y:auto;background:var(--white);border:1.5px solid var(--border-strong);border-radius:12px;box-shadow:0 14px 34px rgba(16,42,67,.18)}
.combo-list[hidden]{display:none}
.combo-list li{padding:.65rem .9rem;border-radius:8px;cursor:pointer;font-size:.98rem;font-weight:500;line-height:1.3;color:var(--navy)}
.combo-list li.on{background:var(--pale-blue);color:var(--navy)}
.combo-list li.custom{font-style:italic;color:var(--muted)}`;

  const build = () => {
    const sel = document.getElementById('domain');
    if (!sel || sel.tagName !== 'SELECT' || document.getElementById('domainInput')) return;
    const label = sel.closest('label');
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

    const wrap = document.createElement('div'); wrap.className = 'combo';
    const input = document.createElement('input');
    Object.assign(input, { type: 'text', id: 'domainInput', name: 'domain', className: sel.className, required: true, maxLength: 100, autocomplete: 'off', placeholder: 'Type or choose a department' });
    input.value = sel.value || '';
    const params = new URLSearchParams(location.search);
    const requestedDepartment = params.get('department') || params.get('domain');
    if (requestedDepartment && requestedDepartment.trim()) {
      const requestedName = requestedDepartment.trim().toLowerCase();
      const matchingDepartment = [...sel.options].find(option =>
        option.value.trim().toLowerCase() === requestedName
        || option.textContent.trim().toLowerCase() === requestedName
      );
      input.value = matchingDepartment ? matchingDepartment.textContent.trim() : requestedDepartment.trim();
    }
    input.setAttribute('role', 'combobox');
    input.setAttribute('aria-autocomplete', 'list');
    input.setAttribute('aria-expanded', 'false');
    input.setAttribute('aria-controls', 'domain-menu');
    const menu = document.createElement('ul');
    menu.id = 'domain-menu'; menu.className = 'combo-list'; menu.hidden = true; menu.setAttribute('role', 'listbox');
    wrap.append(input, menu);

    const hint = document.createElement('small');
    hint.className = 'field-help';
    hint.textContent = 'Choose from the list or type your own department.';

    sel.hidden = true; sel.removeAttribute('name'); sel.required = false; sel.disabled = true;   // old dropdown no longer submitted
    if (label) label.setAttribute('for', 'domainInput');
    sel.after(wrap, hint);

    const names = () => [...sel.options].filter(o => o.value).map(o => o.textContent.trim());
    const typed = () => input.value.replace(/\s+/g, ' ').trim();
    let rows = [], active = -1;

    const setOpen = open => {
      menu.hidden = !open; wrap.classList.toggle('open', open);
      input.setAttribute('aria-expanded', String(open));
      if (!open) active = -1;
    };
    const mark = i => {
      active = i;
      [...menu.children].forEach((li, k) => { li.classList.toggle('on', k === i); li.setAttribute('aria-selected', String(k === i)); });
      if (i >= 0) menu.children[i].scrollIntoView({ block: 'nearest' });
    };
    const pick = value => {
      input.value = value;
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
      setOpen(false);
    };
    const render = () => {
      const q = typed().toLowerCase(), all = names();
      rows = all.filter(n => n.toLowerCase().includes(q)).map(text => ({ text }));
      if (q && !all.some(n => n.toLowerCase() === q)) rows.push({ text: typed(), custom: true });  // "use what I typed"
      menu.replaceChildren(...rows.map((r, i) => {
        const li = document.createElement('li');
        li.setAttribute('role', 'option');
        li.textContent = r.custom ? 'Use “' + r.text + '”' : r.text;
        if (r.custom) li.className = 'custom';
        li.addEventListener('mousedown', e => { e.preventDefault(); pick(r.text); });   // mousedown keeps focus in the box
        li.addEventListener('mouseenter', () => mark(i));
        return li;
      }));
      mark(rows.findIndex(r => !r.custom && r.text.toLowerCase() === q));
    };
    const show = () => { render(); setOpen(true); };

    input.addEventListener('focus', show);
    input.addEventListener('click', () => { if (menu.hidden) show(); });
    input.addEventListener('input', show);
    input.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault(); if (menu.hidden) show();
        const n = rows.length; if (n) mark((active + (e.key === 'ArrowDown' ? 1 : -1) + n) % n);
      } else if (e.key === 'Enter' && !menu.hidden && active >= 0) { e.preventDefault(); pick(rows[active].text); }
      else if (e.key === 'Escape' && !menu.hidden) { e.preventDefault(); setOpen(false); }
      else if (e.key === 'Tab') setOpen(false);
    });
    input.addEventListener('blur', () => {               // a typed match becomes the exact listed name
      const t = typed(), hit = names().find(n => n.toLowerCase() === t.toLowerCase());
      input.value = hit || t; setOpen(false);
    });
    document.addEventListener('mousedown', e => { if (!wrap.contains(e.target)) setOpen(false); });
    if (input.form) input.form.addEventListener('reset', () => setTimeout(() => { input.value = ''; setOpen(false); }, 0));
  };
  if (document.readyState === 'complete') build(); else addEventListener('load', build);
})();