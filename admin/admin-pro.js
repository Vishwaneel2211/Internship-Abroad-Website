/* ==========================================================================
   InternAbroad CMS Studio Enhancements (admin/admin-pro.js)
   - Studio Dark/Light theme + refined Login & Command Header
   - Global Command Palette (Ctrl+K / Cmd+K)
   - Media Library (Supabase 'site-media' browser, uploader, picker & delete)
   - Full CMS JSON Backup & Table Health Audit Console
   - Application Recruiting Pipeline Strip + Semantic Status Tags
   - Local Unsaved-Draft Recovery Guard
   ========================================================================== */

(() => {
  'use strict';

  const THEME_KEY = 'ia-cms-theme';
  const DRAFT_KEY = 'ia-cms-local-draft-v1';

  const savedTheme = (() => {
    try { return localStorage.getItem(THEME_KEY) || 'light'; } catch { return 'light'; }
  })();
  document.documentElement.dataset.theme = savedTheme;

  function toggleTheme() {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem(THEME_KEY, next); } catch {}
    const btn = document.getElementById('cmsThemeBtn');
    if (btn) btn.textContent = next === 'dark' ? 'Light Mode' : 'Dark Mode';
  }

  /* ========================================================================
     1. COMMAND PALETTE (Ctrl+K / Cmd+K)
     ======================================================================== */
  const backdrop = document.createElement('div');
  backdrop.className = 'cms-cmdk-backdrop';
  backdrop.hidden = true;
  backdrop.innerHTML = `
    <div class="cms-cmdk" role="dialog" aria-modal="true" aria-label="CMS Command Palette">
      <input type="search" id="cmsCmdkInput" placeholder="Jump to any page, city, internship, or CMS action...">
      <div class="cms-cmdk-list" id="cmsCmdkList"></div>
    </div>`;
  document.body.appendChild(backdrop);

  const cmdInput = document.getElementById('cmsCmdkInput');
  const cmdList = document.getElementById('cmsCmdkList');
  let cmdActiveIdx = 0;
  let cmdFiltered = [];

  function buildCommandItems() {
    const items = [
      { label: 'Dashboard Overview', meta: 'Tab', run: () => showTab('dashboard') },
      { label: 'Applications Pipeline', meta: 'Tab', run: () => showTab('applications') },
      { label: 'Media Library (site-media)', meta: 'CMS Tool', run: () => openStudioTab('media') },
      { label: 'Backup & Database Audit', meta: 'CMS Tool', run: () => openStudioTab('backup') },
      { label: 'Download Full CMS Backup (.json)', meta: 'Action', run: () => downloadFullBackup() },
      { label: 'Toggle Dark / Light Studio Mode', meta: 'Theme', run: () => toggleTheme() },
      { label: 'Open Live Website', meta: 'External', run: () => window.open('../index.html', '_blank', 'noopener') }
    ];

    if (Array.isArray(window.NAV || NAV)) {
      NAV.forEach(([group, entries]) => {
        entries.forEach(([key, label]) => {
          items.push({
            label,
            meta: group,
            run: () => { if (leave()) showTab('website', key); }
          });
        });
      });
    }

    if (typeof sidebarQuickIndex === 'function') {
      const idx = sidebarQuickIndex();
      idx.countries.forEach(([name, file]) => {
        items.push({
          label: `${name} Country Page`,
          meta: 'Destination',
          run: () => { if (leave()) { showTab('website', 'auto:' + file); } }
        });
      });
    }
    return items;
  }

  function renderCmdList(query) {
    const q = (query || '').trim().toLowerCase();
    const all = buildCommandItems();
    cmdFiltered = all.filter(it => !q || it.label.toLowerCase().includes(q) || it.meta.toLowerCase().includes(q)).slice(0, 14);
    cmdActiveIdx = 0;
    cmdList.innerHTML = cmdFiltered.length
      ? cmdFiltered.map((it, i) => `<button type="button" class="cms-cmdk-item${i === 0 ? ' is-active' : ''}" data-cmd="${i}"><span>${esc(it.label)}</span><small>${esc(it.meta)}</small></button>`).join('')
      : '<p class="muted" style="padding:14px 12px;margin:0">No matching commands or pages.</p>';
  }

  function openCmdk() {
    backdrop.hidden = false;
    cmdInput.value = '';
    renderCmdList('');
    setTimeout(() => cmdInput.focus(), 20);
  }

  function closeCmdk() {
    backdrop.hidden = true;
  }

  function runCmd(idx) {
    const item = cmdFiltered[idx];
    if (!item) return;
    closeCmdk();
    item.run();
  }

  cmdInput.addEventListener('input', () => renderCmdList(cmdInput.value));
  cmdList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cmd]');
    if (btn) runCmd(Number(btn.dataset.cmd));
  });
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeCmdk();
  });
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      backdrop.hidden ? openCmdk() : closeCmdk();
      return;
    }
    if (backdrop.hidden) return;
    if (e.key === 'Escape') { closeCmdk(); return; }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!cmdFiltered.length) return;
      cmdActiveIdx = (cmdActiveIdx + (e.key === 'ArrowDown' ? 1 : -1) + cmdFiltered.length) % cmdFiltered.length;
      cmdList.querySelectorAll('.cms-cmdk-item').forEach((el, i) => el.classList.toggle('is-active', i === cmdActiveIdx));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      runCmd(cmdActiveIdx);
    }
  });

  /* ========================================================================
     2. STUDIO TABS: MEDIA LIBRARY & BACKUP / AUDIT CONSOLE
     ======================================================================== */
  function openStudioTab(tabKey) {
    if (!leave()) return;
    document.querySelectorAll('#nav button').forEach(b => b.classList.toggle('on', b.dataset.studio === tabKey));
    const body = document.getElementById('body');
    if (!body) return;
    body.innerHTML = '<main id="main"></main>';
    if (tabKey === 'media') renderMediaLibrary();
    if (tabKey === 'backup') renderBackupAudit();
  }

  async function renderMediaLibrary(pickCallback) {
    const host = pickCallback
      ? (() => {
          const modal = document.createElement('div');
          modal.className = 'modal';
          modal.innerHTML = `<div class="mb"><b>Select from Media Library (site-media)</b><button type="button" id="mlClose">Close</button></div><div style="padding:24px;overflow:auto;flex:1" id="mlHost"></div>`;
          document.body.appendChild(modal);
          modal.querySelector('#mlClose').onclick = () => modal.remove();
          return { el: modal.querySelector('#mlHost'), closeModal: () => modal.remove() };
        })()
      : { el: document.getElementById('main'), closeModal: null };

    if (!host.el) return;
    host.el.innerHTML = `
      <div class="card">
        <div class="bar">
          <h2>Media Library <span class="muted">(Supabase site-media)</span></h2>
          <span class="sp"></span>
          <input type="search" id="mlSearch" placeholder="Filter filenames..." style="width:220px">
          <label class="btn p" style="display:inline-flex;align-items:center;gap:6px;text-transform:none">
            + Upload Media
            <input type="file" id="mlUpload" multiple accept="image/png,image/jpeg,image/webp,video/mp4,video/webm" hidden>
          </label>
        </div>
        <div id="mlGrid" class="cms-media-grid"><p class="muted">Loading site-media bucket...</p></div>
      </div>`;

    const grid = host.el.querySelector('#mlGrid');
    const search = host.el.querySelector('#mlSearch');
    const upload = host.el.querySelector('#mlUpload');

    let files = [];
    async function loadFiles() {
      const { data, error } = await sb.storage.from('site-media').list('', {
        limit: 200,
        sortBy: { column: 'created_at', order: 'desc' }
      });
      if (error) {
        grid.innerHTML = `<p class="muted">Could not load media bucket: ${esc(error.message)}</p>`;
        return;
      }
      files = (data || []).filter(f => f.name && !f.name.startsWith('.'));
      drawGrid();
    }

    function drawGrid() {
      const q = (search.value || '').trim().toLowerCase();
      const shown = files.filter(f => !q || f.name.toLowerCase().includes(q));
      if (!shown.length) {
        grid.innerHTML = '<p class="muted">No files match in site-media.</p>';
        return;
      }
      grid.innerHTML = shown.map(f => {
        const url = sb.storage.from('site-media').getPublicUrl(f.name).data.publicUrl;
        const isVideo = /\.(mp4|webm)$/i.test(f.name);
        const kb = f.metadata && f.metadata.size ? `${Math.round(f.metadata.size / 1024)} KB` : '';
        return `
          <div class="cms-media-card">
            <div class="cms-media-thumb">
              ${isVideo ? `<video src="${esc(url)}" muted preload="metadata"></video>` : `<img src="${esc(url)}" alt="${esc(f.name)}" loading="lazy">`}
            </div>
            <div class="cms-media-meta">
              <div class="cms-media-name" title="${esc(f.name)}">${esc(f.name)}</div>
              ${kb ? `<small class="muted">${kb}</small>` : ''}
              <div class="cms-media-acts">
                ${pickCallback
                  ? `<button type="button" class="g" data-pick="${esc(url)}">Use Asset</button>`
                  : `<button type="button" data-copy="${esc(url)}">Copy URL</button><button type="button" class="d" data-del="${esc(f.name)}">Delete</button>`}
              </div>
            </div>
          </div>`;
      }).join('');
    }

    search.oninput = drawGrid;
    upload.onchange = async () => {
      const list = [...(upload.files || [])];
      if (!list.length) return;
      toast(`Uploading ${list.length} file(s)...`);
      for (const file of list) {
        const name = Date.now() + '-' + file.name.replace(/[^a-zA-Z0-9.]+/g, '-');
        const { error } = await sb.storage.from('site-media').upload(name, file);
        if (error) { toast(error.message, 1); return; }
      }
      toast('Upload complete.');
      upload.value = '';
      loadFiles();
    };

    grid.onclick = async (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      if (btn.dataset.copy) {
        try { await navigator.clipboard.writeText(btn.dataset.copy); toast('Public URL copied.'); }
        catch { toast(btn.dataset.copy); }
      } else if (btn.dataset.pick && pickCallback) {
        pickCallback(btn.dataset.pick);
        if (host.closeModal) host.closeModal();
      } else if (btn.dataset.del) {
        if (!confirm(`Permanently delete "${btn.dataset.del}" from site-media?`)) return;
        const { error } = await sb.storage.from('site-media').remove([btn.dataset.del]);
        if (error) return toast(error.message, 1);
        toast('Deleted from Media Library.');
        loadFiles();
      }
    };

    loadFiles();
  }

  const BACKUP_TABLES = [
    'internships', 'faqs', 'testimonials', 'regions', 'region_countries',
    'offices', 'contacts', 'destination_content', 'cities', 'site_settings', 'site_drafts'
  ];

  async function downloadFullBackup() {
    toast('Preparing full CMS backup...');
    const snapshot = { exported_at: new Date().toISOString(), source: 'InternAbroad CMS Studio', tables: {} };
    for (const table of BACKUP_TABLES) {
      const { data, error } = await sb.from(table).select('*');
      snapshot.tables[table] = error ? { error: error.message } : (data || []);
    }
    const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: 'application/json' });
    const a = Object.assign(document.createElement('a'), {
      href: URL.createObjectURL(blob),
      download: `internabroad-cms-backup-${new Date().toISOString().slice(0, 10)}.json`
    });
    a.click();
    URL.revokeObjectURL(a.href);
    toast('CMS backup JSON downloaded.');
  }

  async function renderBackupAudit() {
    const main = document.getElementById('main');
    if (!main) return;
    main.innerHTML = `
      <div class="card">
        <div class="bar">
          <h2>Backup &amp; Database Audit</h2>
          <span class="sp"></span>
          <button type="button" class="p" id="cmsBackupBtn">Download Full CMS Backup (.json)</button>
        </div>
        <p class="muted" style="margin:0 0 14px">Export a complete snapshot of all published content, drafts, settings, and destinations before making major site updates.</p>
        <table>
          <thead><tr><th>Table</th><th>Total Rows</th><th>Published</th><th>Draft / Hidden</th></tr></thead>
          <tbody id="auditBody"><tr><td colspan="4" class="muted">Scanning Supabase tables...</td></tr></tbody>
        </table>
      </div>`;

    document.getElementById('cmsBackupBtn').onclick = downloadFullBackup;

    const tbody = document.getElementById('auditBody');
    const rowsHtml = await Promise.all(BACKUP_TABLES.map(async (table) => {
      const { data, error } = await sb.from(table).select('*');
      if (error) return `<tr><td><code>${esc(table)}</code></td><td colspan="3" class="muted">${esc(error.message)}</td></tr>`;
      const all = data || [];
      const hasPub = all.some(r => typeof r.published === 'boolean');
      const pub = hasPub ? all.filter(r => r.published === true).length : all.length;
      const hid = hasPub ? all.filter(r => r.published !== true).length : 0;
      return `<tr><td><b>${esc(table)}</b></td><td>${all.length}</td><td><span class="tag" data-status="enrolled">${pub}</span></td><td>${hid ? `<span class="tag" data-status="new">${hid}</span>` : '<span class="muted">0</span>'}</td></tr>`;
    }));
    tbody.innerHTML = rowsHtml.join('');
  }

  /* ========================================================================
     3. STUDIO DOM ENHANCERS (HEADER, LOGIN, PIPELINE, MEDIA PICKERS, DRAFTS)
     ======================================================================== */
  function decorateHeaderAndNav() {
    const top = document.querySelector('header.top');
    if (top && !top.dataset.studioDone) {
      top.dataset.studioDone = '1';
      const mark = document.createElement('div');
      mark.className = 'cms-brand-mark';
      mark.innerHTML = '<img src="../images/logo.png" alt="InternAbroad">';
      top.prepend(mark);

      const title = top.querySelector('b');
      if (title && !title.querySelector('.cms-env-pill')) {
        title.insertAdjacentHTML('beforeend', ' <span class="cms-env-pill">LIVE · SUPABASE</span>');
      }

      const emailSpan = top.querySelector('span:not(.cms-env-pill)');
      if (emailSpan) emailSpan.classList.add('cms-user-chip');

      const tools = document.createElement('div');
      tools.className = 'cms-header-tools';
      const isDark = document.documentElement.dataset.theme === 'dark';
      tools.innerHTML = `
        <button type="button" class="cms-cmd-btn" id="cmsCmdOpen">Search / Jump <kbd>Ctrl+K</kbd></button>
        <button type="button" id="cmsThemeBtn">${isDark ? 'Light Mode' : 'Dark Mode'}</button>
        <a class="btn" href="../index.html" target="_blank" rel="noopener">View Site</a>`;

      const outBtn = document.getElementById('out');
      if (outBtn) top.insertBefore(tools, outBtn);
      else top.appendChild(tools);

      document.getElementById('cmsCmdOpen').onclick = openCmdk;
      document.getElementById('cmsThemeBtn').onclick = toggleTheme;
    }

    const nav = document.getElementById('nav');
    if (nav && !nav.dataset.studioTabs) {
      nav.dataset.studioTabs = '1';
      nav.insertAdjacentHTML('beforeend', `
        <button type="button" data-studio="media">Media Library</button>
        <button type="button" data-studio="backup">Backup &amp; Audit</button>`);
      nav.addEventListener('click', (e) => {
        const s = e.target.dataset && e.target.dataset.studio;
        if (s) openStudioTab(s);
      });
    }
  }

  function decorateLogin() {
    const login = document.querySelector('#app > form.login');
    if (!login || login.dataset.studioDone) return;
    login.dataset.studioDone = '1';

    const wrap = document.createElement('div');
    wrap.className = 'cms-login-wrap';
    login.parentNode.insertBefore(wrap, login);
    wrap.appendChild(login);

    const h2 = login.querySelector('h2');
    if (h2) {
      const head = document.createElement('div');
      head.className = 'cms-login-head';
      head.innerHTML = `
        <img src="../images/logo.png" alt="InternAbroad">
        <div>
          <h2>InternAbroad Studio</h2>
          <small>Authorized Staff CMS</small>
        </div>`;
      h2.replaceWith(head);
    }
  }

  function decorateTagsAndMediaPickers() {
    document.querySelectorAll('.tag:not([data-status])').forEach((tag) => {
      tag.dataset.status = tag.textContent.trim().toLowerCase().replace(/\s+/g, '_');
    });

    document.querySelectorAll('input[data-media]').forEach((input) => {
      const wrap = input.closest('div');
      if (!wrap || wrap.querySelector('.cms-pick-media')) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cms-pick-media';
      btn.style.cssText = 'margin-top:6px;font-size:12px;padding:6px 11px';
      btn.textContent = 'Choose from Media Library';
      btn.onclick = () => {
        renderMediaLibrary((url) => {
          input.value = url;
          input.dispatchEvent(new Event('input', { bubbles: true }));
          if (typeof updateMediaPreview === 'function') updateMediaPreview(input);
          toast('Asset selected. Remember to Save.');
        });
      };
      const prev = wrap.querySelector('.media-prev');
      if (prev) wrap.insertBefore(btn, prev);
      else wrap.appendChild(btn);
    });

    // Inject Recruiting Pipeline Strip above Applications table
    const statusSel = document.getElementById('st');
    const tbody = document.getElementById('tb');
    if (statusSel && tbody && !document.getElementById('cmsPipelineBar')) {
      const card = tbody.closest('.card');
      if (card) {
        const pipe = document.createElement('div');
        pipe.id = 'cmsPipelineBar';
        pipe.className = 'cms-pipeline';
        const stages = ['new', 'contacted', 'in_review', 'enrolled', 'closed'];
        const counts = Object.fromEntries(stages.map(s => [s, 0]));
        tbody.querySelectorAll('.tag').forEach(t => {
          const k = t.textContent.trim().toLowerCase();
          if (k in counts) counts[k]++;
        });
        pipe.innerHTML = stages.map(s => `
          <button type="button" class="cms-pipe-stage${statusSel.value === s ? ' on' : ''}" data-pipe="${s}">
            <small>${esc(s.replace('_', ' '))}</small>
            <b>${counts[s]}</b>
          </button>`).join('');
        card.parentNode.insertBefore(pipe, card);
        pipe.onclick = (e) => {
          const btn = e.target.closest('[data-pipe]');
          if (!btn) return;
          const next = statusSel.value === btn.dataset.pipe ? '' : btn.dataset.pipe;
          statusSel.value = next;
          statusSel.dispatchEvent(new Event('change'));
          pipe.querySelectorAll('.cms-pipe-stage').forEach(b => b.classList.toggle('on', b.dataset.pipe === next));
        };
      }
    }
  }

  /* ========================================================================
     4. LOCAL AUTO-DRAFT RECOVERY GUARD
     ======================================================================== */
  function getFormScope(form) {
    const h = document.querySelector('#main h1, #main h2');
    return `${form.id}:${h ? h.textContent.trim().slice(0, 40) : 'form'}`;
  }

  function checkLocalDraftBanner() {
    const form = document.querySelector('#ef, #sf, #gf');
    if (!form || document.getElementById('cmsDraftBanner')) return;
    try {
      const saved = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null');
      const scope = getFormScope(form);
      if (!saved || saved.__scope !== scope || !saved.__savedAt) return;
      const ageMin = (Date.now() - new Date(saved.__savedAt).getTime()) / 60000;
      if (ageMin > 180) return;

      const banner = document.createElement('div');
      banner.id = 'cmsDraftBanner';
      banner.className = 'cms-draft-banner';
      banner.innerHTML = `
        <span>Unsaved local edits found (${new Date(saved.__savedAt).toLocaleTimeString()}).</span>
        <span style="display:flex;gap:8px">
          <button type="button" class="p" id="cmsDraftRestore" style="padding:5px 12px;font-size:12px">Restore Edits</button>
          <button type="button" id="cmsDraftDismiss" style="padding:5px 12px;font-size:12px">Dismiss</button>
        </span>`;
      form.parentNode.insertBefore(banner, form);

      banner.querySelector('#cmsDraftRestore').onclick = () => {
        Object.entries(saved).forEach(([id, val]) => {
          if (id.startsWith('__')) return;
          const el = document.getElementById(id);
          if (!el) return;
          if (el.type === 'checkbox') el.checked = !!val;
          else el.value = val;
          el.dispatchEvent(new Event('input', { bubbles: true }));
        });
        banner.remove();
        toast('Local edits restored. Review and Save.');
      };
      banner.querySelector('#cmsDraftDismiss').onclick = () => {
        localStorage.removeItem(DRAFT_KEY);
        banner.remove();
      };
    } catch {}
  }

  document.addEventListener('input', (e) => {
    const form = e.target.closest('#gf, #ef, #sf');
    if (!form || !e.target.id) return;
    try {
      const scope = getFormScope(form);
      const cur = JSON.parse(localStorage.getItem(DRAFT_KEY) || '{}');
      const next = cur.__scope === scope ? cur : { __scope: scope };
      next[e.target.id] = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
      next.__savedAt = new Date().toISOString();
      localStorage.setItem(DRAFT_KEY, JSON.stringify(next));
    } catch {}
  });

  document.addEventListener('submit', (e) => {
    if (e.target.matches('#ef, #sf')) {
      try { localStorage.removeItem(DRAFT_KEY); } catch {}
    }
  });

  const observer = new MutationObserver(() => {
    decorateLogin();
    decorateHeaderAndNav();
    decorateTagsAndMediaPickers();
    checkLocalDraftBanner();
  });

  const appEl = document.getElementById('app');
  if (appEl) {
    observer.observe(appEl, { childList: true, subtree: true });
    decorateLogin();
    decorateHeaderAndNav();
    decorateTagsAndMediaPickers();
    checkLocalDraftBanner();
  }
})();
