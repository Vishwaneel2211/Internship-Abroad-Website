/* Application dropdowns: custom department entry and searchable styled menus for the existing select fields.
   - Department suggestions come from the existing #domain dropdown (filled by script.js).
   - Fixed selects remain synchronized for existing form and country/city behavior.
   - Keyboard: Arrow keys + Enter to pick, Esc to close. Styles are injected here.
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

  const buildSelectCombo = select => {
    if (!select.name || select.dataset.comboReady) return;
    const fieldName = select.name;
    const inputId = `${select.id || fieldName}Input`;
    const fieldLabel = select.closest('label');
    const required = select.required;
    const wrap = document.createElement('div');
    wrap.className = 'combo';
    const field = document.createElement('input');
    Object.assign(field, {
      type: 'text',
      id: inputId,
      name: fieldName,
      required,
      disabled: select.disabled,
      autocomplete: 'off',
      placeholder: select.options[0] ? select.options[0].textContent.trim() : 'Choose an option'
    });
    field.setAttribute('role', 'combobox');
    field.setAttribute('aria-autocomplete', 'list');
    field.setAttribute('aria-haspopup', 'listbox');
    field.setAttribute('aria-expanded', 'false');
    const menu = document.createElement('ul');
    menu.id = `${inputId}-menu`;
    menu.className = 'combo-list';
    menu.hidden = true;
    menu.setAttribute('role', 'listbox');
    menu.setAttribute('aria-label', fieldLabel ? fieldLabel.firstChild.textContent.trim() : fieldName);
    field.setAttribute('aria-controls', menu.id);
    wrap.append(field, menu);

    select.hidden = true;
    select.style.display = 'none';
    select.setAttribute('aria-hidden', 'true');
    select.removeAttribute('name');
    select.required = false;
    select.dataset.comboReady = 'true';
    if (fieldLabel) fieldLabel.setAttribute('for', inputId);
    select.after(wrap);

    const choices = () => [...select.options]
      .filter(option => option.value)
      .map(option => ({ value: option.value, text: option.textContent.trim() }));
    let rows = [];
    let active = -1;
    const setOpen = open => {
      menu.hidden = !open;
      wrap.classList.toggle('open', open);
      field.setAttribute('aria-expanded', String(open));
      if (!open) {
        active = -1;
        field.removeAttribute('aria-activedescendant');
      }
    };
    const mark = index => {
      active = index;
      [...menu.children].forEach((item, itemIndex) => {
        item.classList.toggle('on', itemIndex === index);
        item.setAttribute('aria-selected', String(itemIndex === index));
      });
      if (index >= 0) {
        field.setAttribute('aria-activedescendant', menu.children[index].id);
        menu.children[index].scrollIntoView({ block: 'nearest' });
      } else {
        field.removeAttribute('aria-activedescendant');
      }
    };
    const sync = () => {
      const selected = select.options[select.selectedIndex];
      field.value = selected && selected.value ? selected.textContent.trim() : '';
      field.disabled = select.disabled;
      render();
    };
    const choose = row => {
      select.value = row.value;
      field.value = row.text;
      select.dispatchEvent(new Event('change', { bubbles: true }));
      field.dispatchEvent(new Event('input', { bubbles: true }));
      field.dispatchEvent(new Event('change', { bubbles: true }));
      setOpen(false);
    };
    const render = (filterText = field.value) => {
      const query = filterText.trim().toLowerCase();
      rows = choices().filter(option => option.text.toLowerCase().includes(query));
      const items = rows.map((row, index) => {
        const item = document.createElement('li');
        item.id = `${inputId}-option-${index}`;
        item.setAttribute('role', 'option');
        item.setAttribute('aria-selected', 'false');
        item.textContent = row.text;
        item.addEventListener('mousedown', event => {
          event.preventDefault();
          choose(row);
        });
        item.addEventListener('mouseenter', () => mark(index));
        return item;
      });
      if (!items.length && query) {
        const empty = document.createElement('li');
        empty.className = 'custom';
        empty.setAttribute('aria-disabled', 'true');
        empty.textContent = 'No matching options';
        items.push(empty);
      }
      menu.replaceChildren(...items);
      const selectedIndex = rows.findIndex(row => row.value === select.value);
      mark(selectedIndex);
    };
    const show = (filterText = field.value) => {
      render(filterText);
      setOpen(true);
    };

    field.addEventListener('focus', () => show(''));
    field.addEventListener('click', () => { if (menu.hidden) show(''); });
    field.addEventListener('input', () => show(field.value));
    field.addEventListener('keydown', event => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        if (menu.hidden) show('');
        if (rows.length) mark((active + (event.key === 'ArrowDown' ? 1 : -1) + rows.length) % rows.length);
      } else if (event.key === 'Enter' && !menu.hidden && active >= 0) {
        event.preventDefault();
        choose(rows[active]);
      } else if (event.key === 'Escape' && !menu.hidden) {
        event.preventDefault();
        setOpen(false);
      } else if (event.key === 'Tab') {
        setOpen(false);
      }
    });
    field.addEventListener('blur', () => {
      const value = field.value.trim().toLowerCase();
      const hit = choices().find(option => option.text.toLowerCase() === value || option.value.toLowerCase() === value);
      if (hit) choose(hit);
      else if (!value) {
        select.value = '';
        select.dispatchEvent(new Event('change', { bubbles: true }));
        sync();
      } else {
        sync();
      }
      setOpen(false);
    });
    select.addEventListener('change', sync);
    const observer = new MutationObserver(sync);
    observer.observe(select, { childList: true, subtree: true, attributes: true, attributeFilter: ['disabled'] });
    if (select.form) select.form.addEventListener('reset', () => setTimeout(sync, 0));
    sync();
  };

  const build = () => {
    const sel = document.getElementById('domain');
    // "Role Applied For" is now a plain text box in apply.html: only prefill it from the link, then style the other dropdowns
    if (sel && sel.tagName === 'INPUT') {
      const p = new URLSearchParams(location.search), want = (p.get('department') || p.get('domain') || '').trim();
      if (want && !sel.value) sel.value = want.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
      const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
      document.querySelectorAll('#form select').forEach(buildSelectCombo);
      return;
    }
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

    document.querySelectorAll('#form select:not(#domain)').forEach(buildSelectCombo);
  };
  if (document.readyState === 'complete') build(); else addEventListener('load', build);
})();