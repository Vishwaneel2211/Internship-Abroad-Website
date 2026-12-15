/* Applies the "All pages" editor changes from the CMS to any page. Load LAST on every page (after cms-data.js).
   Each change remembers the original text, so if a script changes that text later, the CMS never overwrites it. */
(() => {
  'use strict';
  if (!window.CMS) return;
  const file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const key = 'pagex_' + file;
  const preview = /[?&]ia-preview=1/.test(location.search);
  const touched = new WeakMap();
  const safe = u => !/^\s*(javascript|data|vbscript):/i.test(u);

  function applyAll(v) {
    const map = v.__map || {}, removed = v.__removed || {}, hidden = v.__hidden || {}, boxes = v.__boxes || {};
    Object.keys(boxes).forEach(title => {
      let box = null; try { box = document.querySelector(boxes[title]); } catch (e) {}
      if (box) box.style.display = hidden[title] ? 'none' : '';
    });
    Object.keys(map).forEach(h => {
      const [sel, attr, n, orig] = map[h];
      let el = null; try { el = document.querySelector(sel); } catch (e) {}
      if (!el) return;
      if (removed[h]) { el.style.display = 'none'; return; }
      if (preview) el.style.display = '';
      const val = v[h];
      if (val == null || val === '') return;
      const seen = touched.get(el) || {};
      if (attr) {
        if ((el.getAttribute(attr) === orig || seen[attr]) && (!/^(href|src|poster)$/.test(attr) || safe(val))) {
          el.setAttribute(attr, val); seen[attr] = true; touched.set(el, seen);
          if (attr === 'src' && el.tagName === 'SOURCE' && el.parentElement && el.parentElement.load) el.parentElement.load();
        }
      } else {
        const node = el.childNodes[n];
        if (!node || node.nodeType !== 3) return;
        const text = node.textContent;
        if (text.trim() === orig || seen['t' + n]) {
          node.textContent = text.match(/^\s*/)[0] + val + text.match(/\s*$/)[0];
          seen['t' + n] = true; touched.set(el, seen);
          if (el.tagName === 'TITLE') document.title = val;
        }
      }
    });
  }

  if (preview) {
    window.addEventListener('message', e => {
      if (e.origin === location.origin && e.data && e.data.type === 'ia-preview' && e.data.key === key) applyAll(e.data.value || {});
    });
  }
  window.CMS.ready.then(data => {
    if (preview) return;
    const v = data.settings && data.settings[key];
    if (!v) return;
    const run = () => applyAll(v);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(run, 0)); else setTimeout(run, 0);
    window.addEventListener('load', () => setTimeout(run, 300)); // again after other scripts finish
  });
})();
