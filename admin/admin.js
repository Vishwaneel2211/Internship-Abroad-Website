/* InternAbroad CMS admin. Staff sign in with Supabase Auth; Row Level Security (cms-setup.sql) enforces who can edit. */
'use strict';
const CFG = window.SupabaseConfig || {};
const sb = window.supabase.createClient(CFG.url, CFG.key);
const $ = (s, c = document) => c.querySelector(s);
const app = $('#app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const lab = k => k.replace(/_/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2');
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const toast = (m, bad) => { const t = $('#toast'); t.textContent = m; t.className = 'show' + (bad ? ' bad' : ''); clearTimeout(toast.t); toast.t = setTimeout(() => t.className = '', 3800); };
const DEPTS = ((window.InternAbroadConfig || {}).domains || []).map(d => d.name);
const STATUSES = ['new', 'contacted', 'in_review', 'enrolled', 'closed'];

/* field = [key, type, required, options]; types: text num date area lines list bool select */
const S = {
  applications: { label: 'Applications' },
  internships: { label: 'Internships', table: 'internships', pk: 'id', order: 'created_at', cols: ['title', 'city', 'status', 'vacancies', 'published'], import: 'internships', f: [
    ['title', 'text', 1], ['status', 'select', 0, ['open', 'closed']], ['department', 'select', 0, DEPTS], ['city', 'text', 1], ['country', 'text', 1], ['duration', 'text'], ['description', 'area'],
    ['responsibilities', 'lines'], ['keywords', 'list'], ['vacancies', 'num'], ['vacancies_updated', 'date'], ['apply_link', 'text'], ['demo', 'bool'], ['published', 'bool']] },
  closed_fields: { label: 'Closed fields', table: 'closed_fields', pk: 'id', order: 'department', asc: 1, cols: ['department', 'message', 'closed'], f: [
    ['department', 'select', 1, DEPTS], ['message', 'area'], ['closed', 'bool']] },
  faqs: { label: 'FAQs', table: 'faqs', pk: 'id', order: 'sort', asc: 1, cols: ['category', 'question', 'sort', 'published'], f: [
    ['category', 'text', 1], ['question', 'text', 1], ['answer', 'area', 1], ['sort', 'num'], ['published', 'bool']] },
  testimonials: { label: 'Testimonials', table: 'testimonials', pk: 'id', order: 'sort', asc: 1, cols: ['name', 'destination', 'published'], f: [
    ['headline', 'text', 1], ['quote', 'area', 1], ['video_url', 'video'], ['name', 'text', 1], ['role', 'text'], ['destination', 'text'], ['rating', 'num'], ['sort', 'num'], ['published', 'bool']] },
  contacts: { label: 'Contacts', table: 'contacts', pk: 'id', order: 'sort', asc: 1, cols: ['type', 'value', 'sort', 'published'], f: [
    ['type', 'select', 1, ['email', 'phone', 'whatsapp', 'address', 'instagram', 'linkedin', 'facebook', 'website']], ['value', 'text', 1], ['sort', 'num'], ['published', 'bool']] },
  home: { label: 'Home page', kind: 'setting', key: 'home', f: [] },
  announcement: { label: 'Announcement bar', kind: 'setting', key: 'announcement', f: [['enabled', 'bool'], ['text', 'text', 1], ['link', 'text']] },
  fee: { label: 'Registration fee', kind: 'setting', key: 'registration_fee', f: [
    ['label', 'text'], ['amount', 'num'], ['currencySymbol', 'text'], ['unpaidText', 'text'], ['placementText', 'area'],
    ['covers', 'lines'], ['notIncluded', 'lines'], ['otherCosts', 'area'], ['paymentDetails', 'area']] },
  destinations: { label: 'Destinations', table: 'destination_content', pk: 'destination_id', pkText: 1, order: 'name', asc: 1, cols: ['name', 'destination_id', 'published'], import: 1, f: [
    ['destination_id', 'text', 1], ['name', 'text', 1], ['description', 'area'], ['why', 'area'], ['languages', 'area'], ['visa', 'area'], ['duration', 'area'],
    ['fields', 'lines'], ['image', 'text'], ['published', 'bool']] },
  cities: { label: 'Cities', table: 'cities', pk: 'slug', pkText: 1, order: 'name', asc: 1, cols: ['name', 'destination_id', 'published'], f: [
    ['slug', 'text', 1], ['name', 'text', 1], ['destination_id', 'text', 1], ['country', 'text'], ['description', 'area'], ['image', 'text'], ['sort', 'num'], ['published', 'bool']] }
};

function field([k, t, req, opts], v, dis) {
  if (t === 'head') return `<h2 style="margin-top:14px">${esc(k)}</h2>`;
  if (t === 'image' || t === 'poster' || t === 'video') return `<div><label>${lab(k)} <small>(upload a file, or paste its address)</small><input type="text" id="f_${k}" value="${esc(v ?? '')}"></label><input type="file" data-for="f_${k}" accept="${t === 'video' ? 'video/mp4,video/webm' : 'image/png,image/jpeg,image/webp'}"></div>`;
  const id = 'f_' + k, r = req ? ' required' : '', d = dis ? ' disabled' : '', val = Array.isArray(v) ? v.join(t === 'lines' ? '\n' : ', ') : (v ?? '');
  if (t === 'bool') return `<label class="chk"><input type="checkbox" id="${id}"${v ? ' checked' : ''}> ${lab(k)}</label>`;
  const hint = t === 'lines' ? ' <small>(one per line)</small>' : t === 'list' ? ' <small>(comma separated)</small>' : '';
  let ctl;
  if (t === 'area' || t === 'lines') ctl = `<textarea id="${id}" rows="${t === 'lines' ? 5 : 4}"${r}>${esc(val)}</textarea>`;
  else if (t === 'select') ctl = `<select id="${id}"${r}><option value="">-</option>${[...new Set([...(opts || []), ...(v ? [v] : [])])].map(x => `<option${x === v ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select>`;
  else ctl = `<input id="${id}" type="${t === 'num' ? 'number' : t === 'date' ? 'date' : 'text'}" value="${esc(val)}"${r}${d}>`;
  return `<label>${lab(k)}${req ? ' *' : ''}${hint}${ctl}</label>`;
}
function collect(F) {
  const o = {};
  for (const [k, t] of F) {
    if (t === 'head') continue;
    const e = $('#f_' + k); let v;
    if (t === 'bool') v = e.checked;
    else {
      v = e.value.trim();
      if (t === 'num') v = v === '' ? null : Number(v);
      else if (t === 'lines') v = v ? v.split('\n').map(s => s.trim()).filter(Boolean) : [];
      else if (t === 'list') v = v ? v.split(',').map(s => s.trim()).filter(Boolean) : [];
      else if (v === '') v = null;
    }
    o[k] = v;
  }
  return o;
}
const cell = v => v === true ? '<span class="tag">yes</span>' : v === false ? '' : esc(Array.isArray(v) ? v.join(', ') : v);

/* ---------- sign in ---------- */
function loginView(msg) {
  app.innerHTML = `<form class="card login" id="lg"><h2>InternAbroad CMS</h2><label>Email<input type="email" id="em" required autocomplete="username"></label>
    <label>Password<input type="password" id="pw" required autocomplete="current-password"></label><button class="p">Sign in</button><p class="muted">${esc(msg || 'Staff only.')}</p></form>`;
  $('#lg').onsubmit = async e => {
    e.preventDefault();
    const { error } = await sb.auth.signInWithPassword({ email: $('#em').value.trim(), password: $('#pw').value });
    if (error) return toast(error.message, 1);
    start();
  };
}
async function start() {
  const { data: { session } } = await sb.auth.getSession();
  if (!session) return loginView();
  const { data: st } = await sb.from('staff').select('user_id').eq('user_id', session.user.id).maybeSingle();
  if (!st) { await sb.auth.signOut(); return loginView('This account is not on the staff list.'); }
  app.innerHTML = `<header><b>InternAbroad CMS</b><span>${esc(session.user.email)}</span><button id="out">Sign out</button></header><nav id="nav"></nav><main id="main"></main>`;
  $('#out').onclick = async () => { await sb.auth.signOut(); loginView(); };
  $('#nav').innerHTML = Object.entries(S).map(([k, s]) => `<button data-k="${k}">${s.label}</button>`).join('');
  $('#nav').onclick = e => { if (e.target.dataset.k) openSection(e.target.dataset.k); };
  openSection('applications');
}
function openSection(k) {
  document.querySelectorAll('#nav button').forEach(b => b.classList.toggle('on', b.dataset.k === k));
  (k === 'applications' ? apps : S[k].kind === 'setting' ? setting : list)(k);
}

/* ---------- content tables ---------- */
async function list(k) {
  const s = S[k], main = $('#main');
  const { data, error } = await sb.from(s.table).select('*').order(s.order, { ascending: !!s.asc });
  if (error) return toast(error.message, 1);
  main.innerHTML = `<div class="card"><div class="bar"><h2>${s.label}</h2><span class="sp"></span>${s.import ? `<button id="imp">${s.import === 'internships' ? 'Import existing internships' : 'Import from site-config.js'}</button>` : ''}<button class="p" id="new">+ New</button></div>
    <table><thead><tr>${s.cols.map(c => `<th>${lab(c)}</th>`).join('')}</tr></thead><tbody>${data.map((r, i) => `<tr data-i="${i}">${s.cols.map(c => `<td>${cell(r[c])}</td>`).join('')}</tr>`).join('') || `<tr><td colspan="${s.cols.length}" class="muted">Nothing here yet.</td></tr>`}</tbody></table></div>`;
  $('#new').onclick = () => edit(k, null);
  main.querySelector('tbody').onclick = e => { const tr = e.target.closest('tr[data-i]'); if (tr) edit(k, data[tr.dataset.i]); };
  if (s.import) $('#imp').onclick = s.import === 'internships' ? importInternships : importConfig;
}
function edit(k, row) {
  const s = S[k];
  $('#main').innerHTML = `<form class="card" id="ef"><div class="bar"><h2>${row ? 'Edit' : 'New'} - ${s.label}</h2></div>${s.f.map(f => field(f, row ? row[f[0]] : (f[0] === 'published' ? false : f[0] === 'demo' || f[0] === 'closed' ? true : ''), row && s.pkText && f[0] === s.pk)).join('')}
    <div class="bar"><button class="p">Save</button><button type="button" id="bk">Cancel</button><span class="sp"></span>${row ? '<button type="button" class="d" id="del">Delete</button>' : ''}</div>
    ${k === 'closed_fields' ? '<p class="muted">While "closed" is ticked, every internship in this field shows the closed label and cannot be applied for. Leave the message empty to use the standard wording. Untick or delete the entry to reopen the field.</p>' : ''}
    ${k === 'internships' ? '<p class="muted">Tick "published" to show it on the website. Set Status to closed to show this one as closed. Vacancy numbers must be confirmed with the employer; leave blank if unknown.</p>' : ''}</form>`;
  $('#bk').onclick = () => list(k);
  wireUploads();
  $('#ef').onsubmit = async e => {
    e.preventDefault();
    const o = collect(s.f);
    if ('sort' in o && o.sort == null) o.sort = 0;
    if (k === 'internships' && o.vacancies != null && !o.vacancies_updated) o.vacancies_updated = new Date().toISOString().slice(0, 10);
    if (s.pkText) o[s.pk] = slug(o[s.pk]);
    const { error } = row && !s.pkText
      ? await sb.from(s.table).update(o).eq(s.pk, row[s.pk])   // existing entry: the database owns the id
      : await sb.from(s.table).upsert(o);
    if (error) return toast(error.message, 1);
    toast('Saved'); list(k);
  };
  if (row) $('#del').onclick = async () => {
    if (!confirm('Delete this entry permanently?')) return;
    const { error } = await sb.from(s.table).delete().eq(s.pk, row[s.pk]);
    if (error) return toast(error.message, 1);
    toast('Deleted'); list(k);
  };
}
/* The Home page form is built from the list in ../home-cms.js; grey text shows what the page says now */
async function loadHome(s) {
  if (!window.HOME_FIELDS) {
    await new Promise((ok, fail) => document.head.append(Object.assign(document.createElement('script'), { src: '../home-cms.js', onload: ok, onerror: fail })));
  }
  s.f = window.HOME_FIELDS.map(([key, type]) => type ? [key, type === 'spans' ? 'lines' : type] : [key, 'head']);
}
async function showCurrent() {
  try {
    const page = new DOMParser().parseFromString(await (await fetch('../index.html')).text(), 'text/html');
    window.HOME_FIELDS.forEach(([key, type, selector]) => {
      const el = selector && page.querySelector(selector), box = $('#f_' + key);
      if (!el || !box) return;
      const now = type === 'link' ? el.getAttribute('href') : type === 'poster' ? el.getAttribute('poster')
        : type === 'image' ? el.getAttribute('src') : type === 'video' ? el.querySelector('source')?.getAttribute('src')
        : type === 'after' ? el.nextSibling?.textContent : type === 'email' || type === 'phone' ? el.getAttribute('href').replace(/^\w+:/, '')
        : type === 'spans' ? [...el.children].map(c => c.textContent).join('\n') : el.textContent;
      box.placeholder = (now || '').trim();
    });
  } catch (e) { /* the hints are optional */ }
}
function wireUploads() {
  document.querySelectorAll('input[type=file][data-for]').forEach(input => input.onchange = async () => {
    const file = input.files[0];
    if (!file) return;
    toast('Uploading...');
    const name = Date.now() + '-' + file.name.replace(/[^a-zA-Z0-9.]+/g, '-');
    const { error } = await sb.storage.from('site-media').upload(name, file);
    if (error) return toast(error.message, 1);
    $('#' + input.dataset.for).value = sb.storage.from('site-media').getPublicUrl(name).data.publicUrl;
    toast('Uploaded. Now click Save.');
  });
}
async function setting(k) {
  const s = S[k];
  if (k === 'home') {
    try { await loadHome(s); } catch (e) { return toast('home-cms.js was not found in the website folder.', 1); }
  }
  const { data } = await sb.from('site_settings').select('value').eq('key', s.key).maybeSingle();
  const v = (data && data.value) || {};
  $('#main').innerHTML = `<form class="card" id="sf"><div class="bar"><h2>${s.label}</h2></div>${s.f.map(f => field(f, v[f[0]])).join('')}<div class="bar"><button class="p">Save</button></div></form>`;
  wireUploads();
  if (k === 'home') showCurrent();
  $('#sf').onsubmit = async e => {
    e.preventDefault();
    const { error } = await sb.from('site_settings').upsert({ key: s.key, value: collect(s.f), updated_at: new Date().toISOString() });
    toast(error ? error.message : 'Saved', !!error);
  };
}
/* Loads the website's own data scripts (listed in programs.html) so the built-in internships can be copied */
async function loadSiteData() {
  if (Array.isArray(window.InternAbroadInternships)) return;
  const html = new DOMParser().parseFromString(await (await fetch('../programs.html')).text(), 'text/html');
  const skip = /(^|\/)(script|city-page|cms-data|home-cms|supabase-config|admin)\.js|supabase|hero|^https?:/i;
  const already = [...document.scripts].map(x => x.getAttribute('src'));
  for (const tag of html.querySelectorAll('script[src]')) {
    const src = tag.getAttribute('src');
    if (skip.test(src) || already.includes('../' + src)) continue;
    await new Promise(done => document.head.append(Object.assign(document.createElement('script'), { src: '../' + src, onload: done, onerror: done })));
    if (Array.isArray(window.InternAbroadInternships)) return;
  }
}
async function importInternships() {
  try { await loadSiteData(); } catch (e) { /* reported below */ }
  const all = window.InternAbroadInternships;
  if (!Array.isArray(all)) return toast('Could not find the website internship list. Please send me the file that contains "Digital Marketing Intern".', 1);
  if (!confirm(`Copy ${all.length} internships from the website files into the CMS? Ones already in the CMS are skipped.`)) return;
  const { data: have, error: e1 } = await sb.from('internships').select('title,city,department');
  if (e1) return toast(e1.message, 1);
  const key = x => [x.title, x.city, x.department].map(v => String(v || '').trim().toLowerCase()).join('|');
  const known = new Set(have.map(key));
  const rows = all.filter(x => !known.has(key(x))).map(x => ({
    title: x.title, department: x.department || null, city: x.city, country: x.country, duration: x.duration || null,
    description: x.description || null, responsibilities: x.responsibilities || [], keywords: x.keywords || [],
    vacancies: Number.isInteger(x.vacancies) ? x.vacancies : null, vacancies_updated: x.vacanciesUpdated || null,
    apply_link: x.applyLink || null, demo: x.isDemo === true, published: true, status: 'open'
  }));
  if (!rows.length) return toast('Everything is already in the CMS.');
  const { error } = await sb.from('internships').insert(rows);
  toast(error ? error.message : `Imported ${rows.length} internships`, !!error);
  if (!error) list('internships');
}
async function importConfig() {
  const c = window.InternAbroadConfig;
  if (!c || !c.destinations) return toast('site-config.js was not found next to the CMS.', 1);
  if (!confirm('Copy destinations and cities from site-config.js into the CMS? Existing entries with the same id are overwritten.')) return;
  const dr = [], cr = [];
  c.destinations.forEach(d => {
    dr.push({ destination_id: d.id, name: d.name, description: d.description, why: d.why, languages: d.languages, visa: d.visa, duration: d.duration, fields: d.fields || [], image: d.image, published: true });
    [...(d.cities || []).map(x => ({ ...x, country: d.name })), ...(d.countries || []).flatMap(co => co.cities.map(x => ({ ...x, country: co.name })))]
      .forEach((x, j) => cr.push({ slug: slug(x.name), name: x.name, destination_id: d.id, country: x.country, description: x.description, image: x.image, sort: j, published: true }));
  });
  const a = await sb.from('destination_content').upsert(dr), b = await sb.from('cities').upsert(cr);
  const err = a.error || b.error;
  toast(err ? err.message : `Imported ${dr.length} destinations and ${cr.length} cities`, !!err);
  if (!err) list('destinations');
}

/* ---------- applications ---------- */
async function apps() {
  const { data, error } = await sb.from('applications').select('*').order('created_at', { ascending: false }).limit(500);
  if (error) return toast(error.message, 1);
  const main = $('#main');
  main.innerHTML = `<div class="card"><div class="bar"><h2>Applications <span class="muted" id="cnt"></span></h2><span class="sp"></span>
    <input id="q" placeholder="Search name, email, phone" style="width:220px"><select id="st" style="width:150px"><option value="">All statuses</option>${STATUSES.map(s => `<option>${s}</option>`).join('')}</select><button id="csv">Export CSV</button></div>
    <table><thead><tr><th>Date</th><th>Name</th><th class="hide-s">Country / city</th><th class="hide-s">Department</th><th>Status</th></tr></thead><tbody id="tb"></tbody></table></div>`;
  let shown = [];
  const draw = () => {
    const q = $('#q').value.toLowerCase(), st = $('#st').value;
    shown = data.filter(r => (!st || r.status === st) && (!q || [r.full_name, r.email, r.phone].join(' ').toLowerCase().includes(q)));
    $('#cnt').textContent = `(${shown.length})`;
    $('#tb').innerHTML = shown.map((r, i) => `<tr data-i="${i}"><td>${esc((r.created_at || '').slice(0, 10))}</td><td>${esc(r.full_name)}<br><span class="muted">${esc(r.email)}</span></td><td class="hide-s">${esc(r.preferred_country)} / ${esc(r.preferred_city)}</td><td class="hide-s">${esc(r.department)}</td><td><span class="tag">${esc(r.status)}</span></td></tr>`).join('') || '<tr><td colspan="5" class="muted">No applications.</td></tr>';
  };
  $('#q').oninput = draw; $('#st').onchange = draw; draw();
  $('#tb').onclick = e => { const tr = e.target.closest('tr[data-i]'); if (tr) appDetail(shown[tr.dataset.i]); };
  $('#csv').onclick = () => {
    if (!shown.length) return toast('Nothing to export', 1);
    const keys = Object.keys(shown[0]);
    const safe = v => { let s = Array.isArray(v) ? v.join('; ') : String(v ?? ''); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };   // stops spreadsheet formula injection
    const csv = [keys.join(','), ...shown.map(r => keys.map(k => safe(r[k])).join(','))].join('\n');
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([csv], { type: 'text/csv' })), download: `applications-${new Date().toISOString().slice(0, 10)}.csv` });
    a.click(); URL.revokeObjectURL(a.href);
  };
}
function appDetail(r) {
  const skip = ['id', 'cv_path', 'status', 'notes'];
  $('#main').innerHTML = `<div class="card"><div class="bar"><h2>${esc(r.full_name)}</h2><span class="sp"></span><button id="bk">Back</button></div>
    <dl>${Object.entries(r).filter(([k]) => !skip.includes(k)).map(([k, v]) => `<dt>${lab(k)}</dt><dd>${esc(typeof v === 'boolean' ? (v ? 'Yes' : 'No') : v)}</dd>`).join('')}</dl>
    ${r.cv_path ? '<button id="cv">Open CV (PDF)</button>' : '<p class="muted">No CV uploaded.</p>'}
    <form id="uf" style="margin-top:14px"><label>Status<select id="s2">${STATUSES.map(s => `<option${s === r.status ? ' selected' : ''}>${s}</option>`).join('')}</select></label>
    <label>Internal notes<textarea id="n2" rows="4">${esc(r.notes)}</textarea></label>
    <div class="bar"><button class="p">Save</button><span class="sp"></span><button type="button" class="d" id="del">Delete application</button></div></form></div>`;
  $('#bk').onclick = apps;
  if (r.cv_path) $('#cv').onclick = async () => {
    const { data, error } = await sb.storage.from('cvs').createSignedUrl(r.cv_path, 300);   // link works for 5 minutes
    error ? toast(error.message, 1) : window.open(data.signedUrl, '_blank', 'noopener');
  };
  $('#uf').onsubmit = async e => {
    e.preventDefault();
    const { error } = await sb.from('applications').update({ status: $('#s2').value, notes: $('#n2').value.trim() || null }).eq('id', r.id);
    toast(error ? error.message : 'Saved', !!error); if (!error) apps();
  };
  $('#del').onclick = async () => {
    if (!confirm('Permanently delete this application and its CV?')) return;
    if (r.cv_path) await sb.storage.from('cvs').remove([r.cv_path]);
    const { error } = await sb.from('applications').delete().eq('id', r.id);
    toast(error ? error.message : 'Deleted', !!error); if (!error) apps();
  };
}
start();