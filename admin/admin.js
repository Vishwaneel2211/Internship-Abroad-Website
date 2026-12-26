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
const DEPTS = [...((window.InternAbroadConfig || {}).domains || []).map(d => d.name), 'Remote'];
const COUNTRIES = { IN: 'India', AE: 'United Arab Emirates', DE: 'Germany', GR: 'Greece', SG: 'Singapore', MY: 'Malaysia', TR: 'Turkey', CA: 'Canada', US: 'United States', GB: 'United Kingdom', QA: 'Qatar', OM: 'Oman', KW: 'Kuwait', SA: 'Saudi Arabia', BH: 'Bahrain', FR: 'France', IT: 'Italy', ES: 'Spain', NL: 'Netherlands', CH: 'Switzerland', AT: 'Austria', IE: 'Ireland', SE: 'Sweden', NO: 'Norway', DK: 'Denmark', FI: 'Finland', PL: 'Poland', PT: 'Portugal', BE: 'Belgium', CZ: 'Czech Republic', HU: 'Hungary', RO: 'Romania', RU: 'Russia', UA: 'Ukraine', AU: 'Australia', NZ: 'New Zealand', JP: 'Japan', KR: 'South Korea', CN: 'China', HK: 'Hong Kong', TW: 'Taiwan', TH: 'Thailand', ID: 'Indonesia', VN: 'Vietnam', PH: 'Philippines', LK: 'Sri Lanka', BD: 'Bangladesh', NP: 'Nepal', PK: 'Pakistan', MV: 'Maldives', EG: 'Egypt', JO: 'Jordan', LB: 'Lebanon', IL: 'Israel', MA: 'Morocco', ZA: 'South Africa', KE: 'Kenya', NG: 'Nigeria', GH: 'Ghana', BR: 'Brazil', MX: 'Mexico', AR: 'Argentina', CL: 'Chile', CO: 'Colombia', PE: 'Peru' };
const REGIONS = ['Asia', 'Europe', 'Middle East', 'North America'];
const NO_VAC = 'No live vacancies';
const STATUSES = ['new', 'contacted', 'in_review', 'enrolled', 'closed'];
const BUILTIN_TESTIMONIALS = [
  { headline: 'Temporary intro video', quote: 'The InternAbroad team helped me explore international internship opportunities and understand the steps toward gaining practical experience abroad.', video_url: 'assets/videos/intro.mp4', poster_url: 'assets/images/video-poster.jpg', name: 'Sample Candidate 1', role: 'Internship Participant', destination: 'Destination to be added', rating: 5, sort: 1, published: true },
  { headline: 'Temporary intro video', quote: 'The guidance made it easier to learn about internship programs and destinations and prepare for the next step in my career.', video_url: 'assets/videos/intro.mp4', poster_url: 'assets/images/video-poster.jpg', name: 'Sample Candidate 2', role: 'Internship Participant', destination: 'Destination to be added', rating: 5, sort: 2, published: true },
  { headline: 'Temporary intro video', quote: 'An internship abroad can help build practical skills, experience a new culture, and grow a global professional network.', video_url: 'assets/videos/intro.mp4', poster_url: 'assets/images/video-poster.jpg', name: 'Sample Candidate 3', role: 'Young Professional', destination: 'Destination to be added', rating: 5, sort: 3, published: true }
];

/* field = [key, type, required, options]; types: text num date area lines list bool select */
const S = {
  applications: { label: 'Applications' },
  internships: { label: 'Internships', table: 'internships', pk: 'id', order: 'created_at', cols: ['title', 'city', 'status', 'vacancies', 'published'], import: 'internships', f: [
    ['title', 'text', 1], ['status', 'select', 0, ['open', 'closed'], 'Status (choose "closed" to show the No live vacancies box on the website)'], ['closed_message', 'text', 0, null, 'No live vacancies box text (shown when status is closed; you can edit it)'], ['department', 'select', 0, DEPTS], ['city', 'text', 1], ['country', 'text', 1], ['company', 'text', 0, null, 'Company name in this country (shown on the card & pop-up)'], ['company_overview', 'area', 0, null, 'Company overview (what the company does — shown in View details pop-up)'], ['company_location', 'text', 0, null, 'Exact company location / address (shown in View details pop-up)'], ['company_email', 'text', 0, null, 'Company email (demo or contact — shown in View details pop-up)'], ['duration', 'text'], ['stipend', 'text', 0, null, 'Paid amount (for example: AED 1,500 / month). Leave empty if unpaid'], ['description', 'area'],
    ['responsibilities', 'lines'], ['requirements', 'area', 0, null, 'Requirements (skills, qualifications, or eligibility — shown in View details pop-up)'], ['experience_required', 'text', 0, null, 'Experience required (e.g. Fresher / 0-1 years — shown in View details pop-up)'], ['certificates', 'text', 0, null, 'Certificates (e.g. Certificate of Completion — shown in View details pop-up)'], ['keywords', 'list'], ['vacancies', 'num'], ['vacancies_updated', 'date'], ['apply_link', 'text'], ['demo', 'bool'], ['published', 'bool']] },
  regions: { label: 'Regions', table: 'regions', pk: 'id', order: 'sort', asc: 1, cols: ['name', 'description', 'sort', 'published'], f: [
    ['name', 'text', 1, null, 'Region name (for example: Asia)'], ['description', 'area', 0, null, 'Short description shown under the region name'], ['sort', 'num', 0, null, 'Sort (smaller numbers show first)'], ['published', 'bool']] },
  region_countries: { label: 'Region countries', table: 'region_countries', pk: 'id', order: 'sort', asc: 1, cols: ['region', 'name', 'sort', 'published'], import: 'regions', f: [
    ['region', 'select', 1, REGIONS, 'Region (add or edit regions under Regions)'], ['name', 'text', 1, null, 'Country name (as shown on the website)'], ['country_code', 'country', 1, null, 'Country flag (choose the country)'],
    ['flag_image', 'image', 0, null, 'Your own flag image (optional; upload one, or leave empty to use the country chosen above)'], ['link', 'text', 0, null, 'Page link (optional; empty = destination-<country>.html)'], ['sort', 'num', 0, null, 'Sort (smaller numbers show first)'], ['published', 'bool']] },
  offices: { label: 'Offices', table: 'offices', pk: 'id', order: 'sort', asc: 1, cols: ['label', 'company_name', 'phone', 'sort', 'published'], f: [
    ['label', 'text', 1, null, 'Place (for example: Mumbai, India)'], ['country_code', 'country', 0, null, 'Country flag (choose the country)'], ['company_name', 'text'],
    ['address', 'area'], ['map_link', 'text', 0, null, 'Map link (optional; made from the address if empty)'], ['phone', 'text'], ['email', 'text'], ['sort', 'num'], ['published', 'bool']] },
  faqs: { label: 'FAQs', table: 'faqs', pk: 'id', order: 'sort', asc: 1, cols: ['category', 'question', 'sort', 'published'], import: 'faqs', f: [
    ['category', 'text', 1, ['Getting Started', 'Internships', 'Fields & Departments', 'Fees', 'Visa and Stay', 'For Parents'], 'Category (choose existing or type a new one)'], ['question', 'text', 1], ['answer', 'area', 1], ['sort', 'num'], ['published', 'bool']] },
  testimonials: { label: 'Testimonials', table: 'testimonials', pk: 'id', order: 'sort', asc: 1, cols: ['name', 'destination', 'rating', 'published'], import: 'testimonials', f: [
    ['name', 'text', 1, null, 'Candidate name'],
    ['role', 'text', 0, null, 'Role / title (e.g. Internship Participant)'],
    ['destination', 'text', 0, null, 'Destination (e.g. Germany, UAE)'],
    ['rating', 'num', 0, null, 'Star rating (1 to 5)'],
    ['quote', 'area', 1, null, 'Testimonial quote'],
    ['headline', 'text', 1, null, 'Video caption (shown below video)'],
    ['video_url', 'video', 0, null, 'Testimonial video'],
    ['poster_url', 'poster', 0, null, 'Video thumbnail / cover image'],
    ['sort', 'num', 0, null, 'Sort order (smaller numbers show first)'],
    ['published', 'bool']
  ] },
  contacts: { label: 'Contacts', table: 'contacts', pk: 'id', order: 'sort', asc: 1, cols: ['type', 'value', 'sort', 'published'], f: [
    ['type', 'select', 1, ['email', 'phone', 'whatsapp', 'address', 'instagram', 'linkedin', 'facebook', 'website']], ['value', 'text', 1], ['sort', 'num'], ['published', 'bool']] },
  apply_docs: { label: 'Upload documents (Apply form)', kind: 'setting', key: 'apply_documents',
    note: 'Choose which documents the Apply form asks for. Every document accepts PDF, DOC, DOCX, JPG and PNG files up to 5 MB. Changes go live when you click Save.',
    defaults: { cv_show: true, cv_required: true, cv_label: 'Updated CV / Resume', cv_help: 'Required. PDF, DOC, DOCX, JPG or PNG, no larger than 5 MB.',
      photo_show: true, photo_required: false, photo_label: 'Passport Size Photo', photo_help: 'A recent photo with a plain background. PDF, DOC, DOCX, JPG or PNG, up to 5 MB.',
      copy_show: true, copy_required: false, copy_label: 'Passport Copy', copy_help: 'PDF, DOC, DOCX, JPG or PNG, up to 5 MB. You can also share this later when our team asks.' },
    f: [['1. CV / Resume', 'head'], ['cv_show', 'bool', 0, null, 'Show on the form'], ['cv_required', 'bool', 0, null, 'Required'], ['cv_label', 'text', 0, null, 'Document name'], ['cv_help', 'area', 0, null, 'Help text under the upload box'],
      ['2. Passport size photo', 'head'], ['photo_show', 'bool', 0, null, 'Show on the form'], ['photo_required', 'bool', 0, null, 'Required'], ['photo_label', 'text', 0, null, 'Document name'], ['photo_help', 'area', 0, null, 'Help text under the upload box'],
      ['3. Passport copy', 'head'], ['copy_show', 'bool', 0, null, 'Show on the form'], ['copy_required', 'bool', 0, null, 'Required'], ['copy_label', 'text', 0, null, 'Document name'], ['copy_help', 'area', 0, null, 'Help text under the upload box']] },
  pricing_page: { label: 'Show / hide Pricing page', kind: 'setting', key: 'pricing_page', defaults: { visible: true },
    note: 'Untick to hide the Pricing page: the "Pricing" menu and footer links disappear from every page, and anyone opening the Pricing page is sent to the homepage. Tick it again and Save to bring it back. Changes go live when you click Save.',
    f: [['visible', 'bool', 0, null, 'Show the Pricing page on the website']] },
  announcement: { label: 'Announcement bar', kind: 'setting', key: 'announcement', f: [['enabled', 'bool'], ['text', 'text', 1], ['link', 'text']] },
  fee: { label: 'Registration fee', kind: 'setting', key: 'registration_fee', f: [
    ['label', 'text'], ['amount', 'num'], ['currencySymbol', 'text'], ['unpaidText', 'text'], ['placementText', 'area'],
    ['covers', 'lines'], ['notIncluded', 'lines'], ['otherCosts', 'area'], ['paymentDetails', 'area']] },
  destinations: { label: 'Destinations', table: 'destination_content', pk: 'destination_id', pkText: 1, order: 'name', asc: 1, cols: ['name', 'destination_id', 'published'], import: 1, f: [
    ['destination_id', 'text', 1], ['name', 'text', 1], ['description', 'area'], ['why', 'area'], ['languages', 'area'], ['visa', 'area'], ['duration', 'area'],
    ['fields', 'lines'], ['image', 'text'], ['published', 'bool']] },
  cities: { label: 'Cities', table: 'cities', pk: 'slug', pkText: 1, order: 'name', asc: 1, cols: ['name', 'destination_id', 'published'], f: [
    ['slug', 'text', 0, null, 'Page name (optional; made from the city name)'], ['name', 'text', 1], ['destination_id', 'text', 1], ['country', 'text', 0, null, 'Country (must match the country name above)'], ['description', 'area'], ['image', 'text'], ['sort', 'num'], ['published', 'bool']] }
};

function field([k, t, req, opts, label], v, dis) {
  const L = label || lab(k);
  if (t === 'head') return `<h2 style="margin-top:14px">${esc(k)}</h2>`;
  if (t === 'image' || t === 'poster' || t === 'video') {
    const src = v ? (/^(https?:|data:|\/|\.\.\/)/i.test(v) ? v : '../' + v) : '';
    const prev = src ? (t === 'video' ? `<video src="${esc(src)}" controls preload="metadata"></video>` : `<img src="${esc(src)}" alt="">`) : '';
    return `<div><label>${esc(L)} <small>(upload a file, or paste its address)</small><input type="text" id="f_${k}" value="${esc(v ?? '')}" data-media="${t}"></label><input type="file" data-for="f_${k}" accept="${t === 'video' ? 'video/mp4,video/webm' : 'image/png,image/jpeg,image/webp'}"><div class="media-prev" id="prev_f_${k}">${prev}</div></div>`;
  }
  const id = 'f_' + k, r = req ? ' required' : '', d = dis ? ' disabled' : '', val = Array.isArray(v) ? v.join(t === 'lines' ? '\n' : ', ') : (v ?? '');
  if (t === 'country') return `<label>${esc(L)}<select id="${id}"><option value="">- no flag -</option>${Object.entries(COUNTRIES).sort((x, y) => x[1].localeCompare(y[1])).map(([code, name]) => `<option value="${code}"${String(v || '').toUpperCase() === code ? ' selected' : ''}>${esc(name)} (${code})</option>`).join('')}${v && !COUNTRIES[String(v).toUpperCase()] ? `<option value="${esc(v)}" selected>${esc(v)}</option>` : ''}</select></label>`;
  if (t === 'bool') return `<label class="chk"><input type="checkbox" id="${id}"${v ? ' checked' : ''}> ${esc(label || lab(k))}</label>`;
  const hint = t === 'lines' ? ' <small>(one per line)</small>' : t === 'list' ? ' <small>(comma separated)</small>' : '';
  let ctl;
  if (t === 'area' || t === 'lines') ctl = `<textarea id="${id}" rows="${t === 'lines' ? 5 : 4}"${r}>${esc(val)}</textarea>`;
  else if (t === 'select') ctl = `<select id="${id}"${r}><option value="">-</option>${[...new Set([...(opts || []), ...(v ? [v] : [])])].map(x => `<option${x === v ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select>`;
  else if (t === 'text' && Array.isArray(opts) && opts.length) {
    const dl = id + '_dl';
    ctl = `<input id="${id}" type="text" list="${dl}" value="${esc(val)}"${r}${d}><datalist id="${dl}">${[...new Set([...opts, ...(v ? [v] : [])])].map(x => `<option value="${esc(x)}">`).join('')}</datalist>`;
  }
  else ctl = `<input id="${id}" type="${t === 'num' ? 'number' : t === 'date' ? 'date' : 'text'}" value="${esc(val)}"${r}${d}>`;
  return `<label>${esc(L)}${req ? ' *' : ''}${hint}${ctl}</label>`;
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
const ALL_PAGES = ['index.html', 'programs.html', 'budget-guide.html', 'how-it-works.html', 'faqs.html', 'apply.html', 'fresher.html', 'experienced.html', 'remote-internship.html', 'city.html',
  'privacy-policy.html', 'refund-policy.html', 'destination-germany.html', 'destination-greece.html', 'destination-uae.html', 'destination-oman.html', 'destination-qatar.html',
  'destination-kuwait.html', 'destination-saudi-arabia.html', 'destination-malaysia.html', 'destination-singapore.html', 'destination-turkey.html', 'destination-canada.html', 'destination-usa.html'];
const NAV = [
  ['Website Pages', [
    ['page:home', 'Home'],
    ['auto:programs.html', 'View All Programs'],
    ['page:budget-guide', 'Pricing / Budget Guide'],
    ['page:how-it-works', 'How It Works (Sections)'],
    ['auto:how-it-works.html', 'How It Works (Full Page)'],
    ['faqs', 'FAQs'],
    ['auto:apply.html', 'Apply Now'],
    ['auto:fresher.html', 'For Freshers'],
    ['auto:experienced.html', 'For Experienced'],
    ['auto:remote-internship.html', 'Remote Internship']
  ]],
  ['Opportunities', [
    ['opportunities', 'Regions, Countries & Cities'],
    ['internships', 'Internships']
  ]],
  ['Company & Content', [
    ['announcement', 'Announcement Bar'],
    ['contacts', 'Contact Details'],
    ['offices', 'Offices'],
    ['fee', 'Registration Fee'],
    ['testimonials', 'Testimonials']
  ]],
  ['Legal & Tools', [
    ['auto:privacy-policy.html', 'Privacy Policy'],
    ['auto:refund-policy.html', 'Refund Policy'],
    ['sitecheck', 'Site Check (Health & Links)']
  ]]
];
let unsaved = false;
async function start() {
  const { data: { session } } = await sb.auth.getSession();
  if (!session) return loginView();
  const { data: st } = await sb.from('staff').select('user_id').eq('user_id', session.user.id).maybeSingle();
  if (!st) { await sb.auth.signOut(); return loginView('This account is not on the staff list.'); }
  app.innerHTML = `<header class="top"><div><b>InternAbroad CMS</b><small>Content management portal</small></div><span>${esc(session.user.email)}</span><button id="out">Sign out</button></header>
    <div id="stats"></div><nav id="nav"></nav><div id="body"></div>`;
  $('#out').onclick = async () => { await sb.auth.signOut(); loginView(); };
  $('#nav').innerHTML = [['dashboard', 'Dashboard'], ['applications', 'Applications'], ['enquiries', 'Enquiries'], ['website', 'Website']].map(([k, l]) => `<button data-t="${k}">${l}</button>`).join('');
  $('#nav').onclick = e => { if (e.target.dataset.t && leave()) showTab(e.target.dataset.t); };
  window.onbeforeunload = () => unsaved || null;
  renderStats();
  showTab('dashboard');
}
const leave = () => !unsaved || confirm('You have unsaved changes in the editor. Leave without saving?') && !(unsaved = false);
async function renderStats() {
  const n = async (t, q) => { let r = sb.from(t).select('*', { count: 'exact', head: true }); if (q) r = q(r); const { count } = await r; return count ?? '-'; };
  const v = await Promise.all([n('applications'), n('applications', r => r.eq('status', 'new')), n('enquiries', r => r.eq('status', 'new')), n('internships', r => r.eq('published', true)), n('internships', r => r.eq('status', 'closed')), n('testimonials', r => r.eq('published', true))]);
  const box = $('#stats'); if (!box) return;
  const statTargets = [['Total applications', v[0], 0, 'applications'], ['New applications', v[1], 1, 'applications'], ['New enquiries', v[2], 1, 'enquiries'], ['Live internships', v[3], 0, 'website:internships'], ['No live vacancies', v[4], 0, 'website:internships'], ['Live testimonials', v[5], 0, 'website:testimonials']];
  box.innerHTML = statTargets.map(([l, x, hot, dest]) => `<div class="stat" data-dest="${dest}" title="Click to open ${l}"><small>${l}</small><b${hot ? ' class="hot"' : ''}>${x}</b></div>`).join('');
  box.onclick = e => {
    const card = e.target.closest('.stat[data-dest]');
    if (!card || !leave()) return;
    const d = card.dataset.dest;
    d.startsWith('website:') ? showTab('website', d.slice(8)) : showTab(d);
  };
}
function sidebarQuickIndex() {
  const countries = [
    ['Canada', 'destination-canada.html'], ['Germany', 'destination-germany.html'], ['Greece', 'destination-greece.html'],
    ['Kuwait', 'destination-kuwait.html'], ['Malaysia', 'destination-malaysia.html'], ['Oman', 'destination-oman.html'],
    ['Qatar', 'destination-qatar.html'], ['Saudi Arabia', 'destination-saudi-arabia.html'], ['Singapore', 'destination-singapore.html'],
    ['Turkey', 'destination-turkey.html'], ['UAE', 'destination-uae.html'], ['USA', 'destination-usa.html']
  ].sort((a, b) => a[0].localeCompare(b[0]));
  const cities = [];
  const seen = new Set();
  ((window.InternAbroadConfig || {}).destinations || []).forEach(d => {
    [...(d.cities || []).map(x => ({ ...x, country: d.name })), ...(d.countries || []).flatMap(co => (co.cities || []).map(x => ({ ...x, country: co.name })))]
      .forEach((x, j) => {
        const s = slug(x.name);
        if (!seen.has(s)) {
          seen.add(s);
          cities.push({ slug: s, name: x.name, destination_id: d.id, country: x.country, description: x.description || '', image: x.image || '', sort: j, published: true });
        }
      });
  });
  cities.sort((a, b) => a.name.localeCompare(b.name));
  return { countries, cities };
}
const SIDEBAR_TREE = [
  {
    label: 'Home',
    i: 'page:home',
    children: [
      { label: 'Announcement bar', i: 'announcement' },
      { label: 'Top banner', i: 'page:home#sec=Top banner' },
      { label: 'Video', i: 'page:home#sec=Video' },
      { label: 'Highlight strip', i: 'page:home#sec=Highlights strip' },
      { label: 'Internship field', i: 'page:home#sec=Internship fields' },
      { label: 'Internship fields (all fields page)', i: 'fieldslist' },
      { label: 'Regions', i: 'page:home#sec=Regions' },
      { label: 'Why choose us', i: 'page:home#sec=Why choose us' },
      { label: 'Testimonial (Internabroads candidate stories)', i: 'testimonials' }
    ]
  },
  { label: 'About us', i: 'page:about', children: [] },
  { label: 'Opportunities', i: 'opportunities', children: [] },
  {
    label: 'View all programs',
    i: 'auto:programs.html',
    children: [
      {
        label: 'All program page',
        i: 'auto:programs.html',
        sub: [
          ['auto:programs.html#sec=Find Your', 'Top banner'],
          ['auto:programs.html#sec=Find an internship', 'Find an internship that fits'],
          ['auto:programs.html#sec=How It Works', 'How it works'],
          ['auto:programs.html#sec=Eligibility', 'Eligibility & duration'],
          ['auto:programs.html#sec=Ready to take', 'Ready to take the next step']
        ]
      },
      { label: 'Internships', i: 'internships' }
    ]
  },
  {
    label: 'Pricing',
    i: 'page:budget-guide',
    eye: 'pricing_page', // eye button: show / hide this page on the website
    children: [
      { label: 'Show / hide Pricing page', i: 'pricing_page' },
      { label: 'Top banner', i: 'page:budget-guide#sec=Top banner' },
      { label: 'Estimated costs by city & duration', i: 'page:budget-guide#sec=Estimated costs' },
      { label: 'What to know before planning', i: 'page:budget-guide#sec=What to know' }
    ]
  },
  {
    label: 'How it works',
    i: 'page:how-it-works',
    children: [
      { label: 'Top banner', i: 'page:how-it-works#sec=Top banner' },
      { label: 'Journey heading', i: 'page:how-it-works#sec=Journey heading' },
      { label: 'Seven steps to your international internship', i: 'page:how-it-works#sec=Step ' },
      { label: 'Ready to start your global internship journey', i: 'page:how-it-works#sec=Ready to start' }
    ]
  },
  { label: "FAQ's", i: 'faqs', children: [] },
  { label: 'Contact us (Get in touch)', i: 'page:contact', children: [] },
  {
    label: 'Apply Now',
    i: 'auto:apply.html',
    flip: true,
    children: [
      { label: 'Top banner', i: 'auto:apply.html#sec=Take the First Step' },
      { label: 'Application form', i: 'auto:apply.html#sec=Application Form' },
      { label: 'Upload documents (CV, photo, passport)', i: 'apply_docs' },
      { label: 'Privacy policy', i: 'auto:privacy-policy.html' },
      { label: 'Refund policy', i: 'auto:refund-policy.html' }
    ]
  },
  {
    label: 'Footer',
    i: 'page:footer',
    flip: true,
    children: [
      { label: 'Footer details', i: 'page:footer' },
      { label: 'Quick links', i: 'auto:index.html#sec=Footer' },
      { label: 'Destinations', i: 'auto:index.html#sec=Footer' },
      { label: 'Internships programs', i: 'auto:index.html#sec=Footer' },
      { label: 'Our offices', i: 'offices' }
    ]
  },
  { label: 'Site check (Health & links)', i: 'sitecheck', children: [] }
];

function showTab(t, item) {
  document.querySelectorAll('#nav button').forEach(b => b.classList.toggle('on', b.dataset.t === t));
  const body = $('#body');
  if (t === 'website') {
    const renderChild = c => `
      <div class="sdd-item${c.sub ? ' has-sub' : ''}">
        <button type="button" data-i="${c.i}"><span>${esc(c.label)}</span>${c.sub ? '<span class="sdd-sub-arr" aria-hidden="true">&#9662;</span>' : ''}</button>
        ${c.sub ? `<div class="sdd-sub"><div class="sdd-clip">${c.sub.map(([sk, sl]) => `<button type="button" data-i="${sk}">${esc(sl)}</button>`).join('')}</div></div>` : ''}
      </div>`;
    body.innerHTML = `<div class="split"><aside id="side"><input id="side-search" type="search" placeholder="Search anything in CMS..." style="margin-bottom:12px;font-size:14px"><div id="side-nav">${SIDEBAR_TREE.map((g, gi) => `<div class="sgrp${g.children.length ? ' has-dd' : ''}" data-gi="${gi}" style="--gi:${gi}"><button type="button" class="smain" data-i="${g.i}"><span class="smain-label">${esc(g.label)}</span>${g.eye ? `<span class="seye" role="button" tabindex="0" data-eye-key="${g.eye}" title="Hide this page on the website" aria-label="Hide ${esc(g.label)} page on the website" aria-pressed="false">${EYE_ON}</span>` : ''}${g.children.length ? `<span class="sarrow" aria-hidden="true"><small class="scount">${g.children.length}</small><span class="schev">&#9662;</span></span>` : ''}</button>${g.children.length ? `<div class="sdd" role="menu" aria-label="${esc(g.label)} menu"><div class="sdd-clip">${g.children.map(renderChild).join('')}</div></div>` : ''}</div>`).join('')}</div><div id="side-jump" hidden></div></aside><main id="main"></main></div>`;
    const idx = sidebarQuickIndex();
    loadPageEyes();
    $('#side').onkeydown = e => { const eye = e.target.closest('.seye'); if (eye && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); togglePageEye(eye); } };
    $('#side').onclick = e => {
      const eye = e.target.closest('.seye');
      if (eye) { e.preventDefault(); e.stopPropagation(); return togglePageEye(eye); }
      const btn = e.target.closest('button');
      if (!btn) return;
      if (btn.classList.contains('smain')) {
        const grp = btn.closest('.sgrp');
        const hasDd = grp && grp.classList.contains('has-dd');
        if (hasDd) {
          const wasOpen = grp.classList.contains('open');
          const wasActive = grp.classList.contains('active-grp');
          document.querySelectorAll('#side .sgrp.open').forEach(g => { if (g !== grp) g.classList.remove('open'); });
          if (e.target.closest('.sarrow')) {
            grp.classList.toggle('open', !wasOpen);
            return;
          }
          if (wasOpen && wasActive) {
            grp.classList.remove('open');
            return;
          }
          grp.classList.add('open');
        } else {
          document.querySelectorAll('#side .sgrp.open').forEach(g => g.classList.remove('open'));
        }
      }
      const subWrap = btn.closest('.sdd-item.has-sub');
      if (subWrap && btn.parentElement === subWrap) {
        const subWasOpen = subWrap.classList.contains('open');
        subWrap.classList.toggle('open', !(subWasOpen && btn.classList.contains('on')));
      }
      if (btn.dataset.i && leave()) return openItem(btn.dataset.i);
      if (btn.dataset.jpg && leave()) { backTo = 'opportunities'; return pageEditor('auto:' + btn.dataset.jpg); }
      if (btn.dataset.jcity && leave()) {
        const c = idx.cities.find(x => x.slug === btn.dataset.jcity);
        if (!c) return;
        backTo = 'opportunities';
        return sb.from('cities').select('*').eq('slug', c.slug).maybeSingle().then(({ data }) => data ? edit('cities', data) : edit('cities', null, c));
      }
    };
    $('#side-search').oninput = e => {
      const q = e.target.value.trim().toLowerCase();
      document.querySelectorAll('#side-nav .sgrp').forEach(grp => {
        const mainBtn = grp.querySelector('.smain');
        const mainOk = !q || (mainBtn && mainBtn.textContent.toLowerCase().includes(q));
        const dd = grp.querySelector('.sdd');
        let childVis = 0;
        if (dd) {
          dd.querySelectorAll('button[data-i]').forEach(b => {
            const ok = !q || b.textContent.toLowerCase().includes(q) || mainOk;
            b.hidden = !ok;
            if (ok) childVis++;
          });
          grp.classList.toggle('search-open', !!q && childVis > 0);
        }
        grp.hidden = !mainOk && childVis === 0;
      });
      const jump = $('#side-jump');
      if (!q) { jump.hidden = true; jump.innerHTML = ''; return; }
      const mc = idx.countries.filter(([n]) => n.toLowerCase().includes(q));
      const mci = idx.cities.filter(c => c.name.toLowerCase().includes(q) || c.country.toLowerCase().includes(q));
      let html = '';
      if (mc.length) html += `<h4>Countries</h4>${mc.map(([n, pg]) => `<button type="button" data-jpg="${esc(pg)}">${esc(n)} <small class="muted">(Page)</small></button>`).join('')}`;
      if (mci.length) html += `<h4>Cities</h4>${mci.map(c => `<button type="button" data-jcity="${esc(c.slug)}">${esc(c.name)} <small class="muted">(${esc(c.country)})</small></button>`).join('')}`;
      const anyNav = [...document.querySelectorAll('#side-nav .sgrp')].some(g => !g.hidden);
      if (!html && !anyNav) html = '<p class="muted" style="padding:8px 4px">No matches found.</p>';
      jump.innerHTML = html;
      jump.hidden = !html;
    };
    openItem(item || 'page:home');
  } else {
    body.innerHTML = '<main id="main"></main>';
    t === 'enquiries' ? enquiriesList() : t === 'applications' ? apps() : dashboard();
  }
}
/* Eye buttons in the sidebar: hide / show a whole page on the website in one click (setting { visible: true|false }) */
const EYE_ON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
const EYE_OFF = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';
function paintPageEye(eye, visible) {
  const name = eye.closest('.smain').querySelector('.smain-label').textContent;
  eye.innerHTML = visible ? EYE_ON : EYE_OFF;
  eye.classList.toggle('off', !visible);
  eye.closest('.sgrp').classList.toggle('page-hidden', !visible);
  eye.setAttribute('aria-pressed', String(!visible));
  eye.title = visible ? `${name} page is visible. Click to hide it on the website` : `${name} page is hidden. Click to show it on the website`;
  eye.setAttribute('aria-label', eye.title);
}
async function loadPageEyes() {
  const eyes = [...document.querySelectorAll('#side .seye')];
  if (!eyes.length) return;
  const { data } = await sb.from('site_settings').select('key,value').in('key', eyes.map(e => e.dataset.eyeKey));
  const map = Object.fromEntries((data || []).map(r => [r.key, r.value]));
  eyes.forEach(e => paintPageEye(e, !(map[e.dataset.eyeKey] && map[e.dataset.eyeKey].visible === false)));
}
async function togglePageEye(eye) {
  if (eye.dataset.busy) return;
  const key = eye.dataset.eyeKey, name = eye.closest('.smain').querySelector('.smain-label').textContent;
  const next = eye.classList.contains('off'); // currently hidden -> show
  if (!next && !confirm(`Hide the ${name} page on the website?\n\nIts menu and footer links will disappear and visitors will be sent to the homepage. Click the eye again to bring it back.`)) return;
  eye.dataset.busy = '1';
  const { error } = await sb.from('site_settings').upsert({ key, value: { visible: next }, updated_at: new Date().toISOString() }, { onConflict: 'key' });
  delete eye.dataset.busy;
  if (error) return toast(error.message, 1);
  paintPageEye(eye, next);
  const box = $('#f_visible'); if (box && S[key] && $('#sf')) box.checked = next; // keep the open settings form in step
  toast(`${name} page is now ${next ? 'visible' : 'hidden'} on the website`);
}
async function loadRegionNames() {
  const { data } = await sb.from('regions').select('name').order('sort', { ascending: true });
  const names = (data || []).map(r => r.name);
  REGIONS.splice(0, REGIONS.length, ...(names.length ? names : ['Asia', 'Europe', 'Middle East', 'North America']));
}
let backTo = null; // set when an item is opened from inside another screen (for example the Homepage editor)
const done = k => { const b = backTo; backTo = null; return b ? openItem(b) : list(k); };
async function openItem(k) {
  backTo = null;
  document.querySelectorAll('#side button[data-i]').forEach(b => b.classList.toggle('on', b.dataset.i === k));
  document.querySelectorAll('#side .sgrp').forEach(grp => {
    const hasActiveChild = !!(grp.querySelector('.sdd button.on') || grp.querySelector('.smain.on'));
    grp.classList.toggle('active-grp', hasActiveChild);
  });
  const mainEl = $('#main');
  if (mainEl) { mainEl.classList.remove('ia-anim'); void mainEl.offsetWidth; mainEl.classList.add('ia-anim'); }

  if (k === 'page:about') return pageEditor('home', { onlySec: 'About us', title: 'About Us' });
  if (k === 'page:contact') return pageEditor('home', { onlySec: 'Contact us (Get in touch)', title: 'Contact Us (Get in touch)' });
  if (k === 'page:footer') return pageEditor('home', { onlySec: 'Footer', title: 'Footer' });
  if (k === 'auto:index.html#sec=Footer') return pageEditor('auto:index.html', { onlySec: 'Footer', title: 'Footer Links & Columns' });

  const secSplit = k.split('#sec=');
  const baseKey = secSplit[0];
  const secQuery = secSplit[1] ? decodeURIComponent(secSplit[1]).toLowerCase() : '';
  if (secQuery) {
    if (baseKey.startsWith('page:')) await pageEditor(baseKey.slice(5));
    else if (baseKey.startsWith('auto:')) await pageEditor(baseKey);
    const allGroups = [...document.querySelectorAll('#gf .grp')];
    const matches = allGroups.filter(g => ((g.querySelector('.gh b') || {}).textContent || '').toLowerCase().includes(secQuery));
    if (matches.length) {
      allGroups.forEach(g => {
        const isMatch = matches.includes(g);
        const b = g.querySelector('.gb'), tg = g.querySelector('[data-tg]');
        if (b) b.hidden = !isMatch;
        if (tg) tg.textContent = isMatch ? 'Close' : 'Open';
      });
      requestAnimationFrame(() => {
        matches[0].scrollIntoView({ behavior: 'smooth', block: 'start' });
        matches[0].style.boxShadow = '0 0 0 2px var(--orange)';
        setTimeout(() => { matches[0].style.boxShadow = ''; }, 1400);
      });
    }
    return;
  }
  if (k === 'region_countries' || k === 'regions') await loadRegionNames();
  if (k === 'opportunities') { await loadRegionNames(); return opportunities(); }
  if (k === 'sitecheck') return siteCheck();
  if (k === 'fieldslist') return fieldsEditor();
  if (k.startsWith('page:')) return pageEditor(k.slice(5));
  if (k.startsWith('auto:')) return pageEditor(k);
  (S[k].kind === 'setting' ? setting : list)(k);
}
async function dashboard() {
  renderStats();
  const { data } = await sb.from('applications').select('*').order('created_at', { ascending: false }).limit(5);
  $('#main').innerHTML = `<div class="card"><div class="bar"><h2>Quick actions</h2></div><div class="bar">
      <button class="p" id="q1">Edit homepage</button><button id="q2">Add internship</button><button id="q3">Manage internships</button><button id="q4">View all applications</button><button id="q5">Site check</button></div></div>
    <div class="card"><div class="bar"><h2>Latest applications</h2></div><table><thead><tr><th>Date</th><th>Name</th><th class="hide-s">Country / city</th><th>Status</th></tr></thead><tbody>${(data || []).map(r => `<tr><td>${esc((r.created_at || '').slice(0, 10))}</td><td>${esc(r.full_name)}</td><td class="hide-s">${esc(r.preferred_country)} / ${esc(r.preferred_city)}</td><td><span class="tag">${esc(r.status)}</span></td></tr>`).join('') || '<tr><td colspan="4" class="muted">No applications yet.</td></tr>'}</tbody></table></div>`;
  const go = (item, then) => () => { showTab('website', item); if (then) setTimeout(then, 400); };
  $('#q1').onclick = go('page:home');
  $('#q2').onclick = go('internships', () => $('#new') && $('#new').click());
  $('#q3').onclick = go('internships');
  $('#q4').onclick = () => showTab('applications');
  $('#q5').onclick = go('sitecheck');
}

/* ---------- site check: tells you in plain words what is wrong and how to fix it ---------- */
const FILE_MARKERS = [
  ['script.js', 'toListing', 'the Programs page will not show closed internships'],
  ['city-page.js', 'closed_message', 'city pages will not show closed internships'],
  ['destination-listings.js', 'toListing', 'country pages will not show closed internships'],
  ['internship-card.js', 'No live vacancies', 'the closed card design is missing'],
  ['cms-data.js', 'ia-cms-live', 'the website may show old content for up to 30 seconds'],
  ['home-cms.js', 'PAGE_CMS', 'homepage edits will not appear'],
  ['page-cms.js', 'pagex_', 'edits made in "All pages" will not appear']
];
const DB_CHECKS = [
  ['internships', 'id,status,closed_message,stipend,company,published', 'Run paid-company.sql in Supabase'],
  ['offices', 'id,label,country_code,company_name,address,map_link,phone,email,sort,published', 'Run the offices column fix SQL in Supabase'],
  ['testimonials', 'id,headline,quote,video_url,published', 'Run testimonials-contacts.sql in Supabase'],
  ['contacts', 'id,type,value,sort,published', 'Run testimonials-contacts.sql in Supabase'],
  ['regions', 'id,name,description,sort,published', 'Run region-countries.sql in Supabase'],
  ['region_countries', 'id,region,name,country_code,flag_image,link,sort,published', 'Run region-countries.sql in Supabase'],
  ['faqs', 'id,published', 'Run cms-setup.sql in Supabase'],
  ['site_settings', 'key,value', 'Run cms-setup.sql in Supabase'],
  ['site_drafts', 'key', 'Run page-editor.sql in Supabase', 1],
  ['content_versions', 'id', 'Run page-editor.sql in Supabase', 1],
  ['enquiries', 'id', 'Run 20261219000000_enquiries.sql in Supabase', 1]
];
async function siteCheck() {
  $('#main').innerHTML = '<div class="card"><div class="bar"><h2>Site check</h2><button id="rc">Run again</button><button id="lv">Open live site</button></div><div id="sc" class="muted" style="padding:16px">Checking...</div></div>';
  $('#rc').onclick = siteCheck;
  $('#lv').onclick = () => window.open('../index.html?nocache=' + Date.now(), '_blank');
  const rows = [], add = (ok, title, fix) => rows.push({ ok, title, fix });
  const hdr = { apikey: CFG.key }; if ((CFG.key || '').startsWith('eyJ')) hdr.Authorization = 'Bearer ' + CFG.key;
  const get = async path => { try { const r = await fetch(path, { cache: 'no-store', headers: path.startsWith('http') ? hdr : undefined }); return { ok: r.ok, status: r.status, text: r.ok ? await r.text() : '' }; } catch (e) { return { ok: false, status: 0, text: '' }; } };
  await Promise.all([
    ...DB_CHECKS.map(async ([t, cols, fix, staff]) => { const r = staff ? await sb.from(t).select(cols).limit(1).then(x => ({ ok: !x.error, status: x.error ? x.error.code || 'error' : 200 })) : await get(`${CFG.url}/rest/v1/${t}?select=${cols}&limit=1`); add(r.ok, `Database: "${t}" is ready for the public website`, r.ok ? '' : `${fix} (error ${r.status}), then try again.`); }),
    ...FILE_MARKERS.map(async ([f, m, why]) => { const r = await get('../' + f + '?nocache=' + Date.now()); add(r.ok && r.text.includes(m), `File ${f} is the latest version`, !r.ok ? `${f} was not found in your website folder.` : r.text.includes(m) ? '' : `This is an OLD copy, so ${why}. Copy the newest ${f} into your website folder, replacing the old one.`); }),
    ...ALL_PAGES.map(async f => { const r = await get('../' + f + '?nocache=' + Date.now()); const ok = r.ok && r.text.includes('cms-data.js') && r.text.includes('page-cms.js'); add(ok, `Page ${f} is connected to the CMS`, !r.ok ? `${f} was not found.` : ok ? '' : `Run "py add_page_cms.py" in your website folder (it adds the missing lines to every page).`); })
  ]);
  { const r = await get(`${CFG.url}/rest/v1/site_settings?key=eq.internships_mode&select=value`); let on = false; try { on = JSON.parse(r.text)[0].value.cms === true; } catch (e) {} add(on, 'Website shows the internships from the CMS', on ? '' : 'Open CMS > Internships and click "Import built-in listings" once (or run internships-from-cms.sql). After that, edits, new internships and deletions in the CMS show on every page.'); }
  rows.sort((x, y) => x.ok - y.ok || x.title.localeCompare(y.title));
  const bad = rows.filter(r => !r.ok).length;
  $('#sc').className = ''; $('#sc').style.padding = '0';
  $('#sc').innerHTML = `<div class="bar"><b>${bad ? bad + ' thing(s) need fixing' : 'Everything is working. Edits you save here will appear on the website straight away.'}</b></div>
    <table><tbody>${rows.map(r => `<tr><td style="width:28px">${r.ok ? '&#10004;' : '&#10008;'}</td><td>${esc(r.title)}${r.fix ? `<br><small style="color:#b91c1c">${esc(r.fix)}</small>` : ''}</td></tr>`).join('')}</tbody></table>
    <p class="muted" style="padding:12px 16px">Remember: internships, testimonials, contacts, offices and FAQs go live as soon as you tick <b>Published</b> and Save. Page editors (Homepage, All pages) need <b>Publish Live</b>.</p>`;
}

const CODE_PAGES = { AE: 'destination-uae.html', US: 'destination-usa.html', SA: 'destination-saudi-arabia.html', DE: 'destination-germany.html', GR: 'destination-greece.html', OM: 'destination-oman.html', QA: 'destination-qatar.html', KW: 'destination-kuwait.html', MY: 'destination-malaysia.html', SG: 'destination-singapore.html', TR: 'destination-turkey.html', CA: 'destination-canada.html' };
function countryPageFile(c) {
  if (!c) return null;
  const link = String(c.link || '').replace(/^.*\//, '').split(/[?#]/)[0];
  if (ALL_PAGES.includes(link)) return link;
  const byName = 'destination-' + slug(c.name || c.destination_id || '') + '.html';
  if (ALL_PAGES.includes(byName)) return byName;
  const byCode = CODE_PAGES[String(c.country_code || '').toUpperCase()];
  return byCode && ALL_PAGES.includes(byCode) ? byCode : null;
}

function builtInCitiesFor(countryName) {
  const cfg = window.InternAbroadConfig;
  if (!cfg || !Array.isArray(cfg.destinations) || !countryName) return [];
  const target = slug(countryName);
  const alias = { 'united-arab-emirates': 'uae', 'united-states': 'usa' }[target] || target;
  const out = [];
  cfg.destinations.forEach(d => {
    [...(d.cities || []).map(x => ({ ...x, country: d.name })), ...(d.countries || []).flatMap(co => (co.cities || []).map(x => ({ ...x, country: co.name })))]
      .forEach((x, j) => {
        const cn = slug(x.country);
        if (cn === target || cn === alias || slug(d.id) === target || slug(d.id) === alias) {
          out.push({ slug: slug(x.name), name: x.name, destination_id: d.id, country: x.country, description: x.description || '', image: x.image || '', sort: j, published: true, _builtIn: true });
        }
      });
  });
  return out;
}
function mergedCitiesFor(countryName, dbCities) {
  const target = slug(countryName);
  const alias = { 'united-arab-emirates': 'uae', 'united-states': 'usa' }[target] || target;
  const fromDb = (dbCities || []).filter(x => {
    const c1 = slug(x.country), c2 = slug(x.destination_id);
    return c1 === target || c1 === alias || c2 === target || c2 === alias;
  });
  const seen = new Set(fromDb.map(x => slug(x.slug || x.name)));
  const extra = builtInCitiesFor(countryName).filter(x => !seen.has(slug(x.slug || x.name)));
  return [...fromDb, ...extra];
}

/* ---------- Opportunities: regions, countries and cities (home page cards, Opportunities menu, city links) ---------- */
const BUILT_IN_REGION_COUNTRIES = [
  ['Asia', 'Explore internship destinations across Asia.', [['Malaysia', 'MY'], ['Singapore', 'SG'], ['Turkey', 'TR']]],
  ['Europe', 'Explore opportunities in European industries and workplaces.', [['Germany', 'DE'], ['Greece', 'GR']]],
  ['Middle East', 'Explore internship destinations across the Gulf and wider Middle East.', [['Kuwait', 'KW'], ['Oman', 'OM'], ['Qatar', 'QA'], ['Saudi Arabia', 'SA'], ['UAE', 'AE']]],
  ['North America', 'Explore internship destinations in Canada and the United States.', [['Canada', 'CA'], ['USA', 'US']]]
];
function countryEyeIcon(visible) {
  return visible
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';
}
function visibilityEyeBtnHtml({ id, region, name, visible, attr, kind }) {
  const isVis = visible !== false;
  const label = kind === 'region' ? 'region' : 'country';
  return `<button type="button" class="eye-btn${isVis ? '' : ' off'}" ${attr}="${esc(id != null ? String(id) : '')}" data-cr="${esc(region || '')}" data-cn="${esc(name || '')}" data-cv="${isVis ? '1' : '0'}" aria-pressed="${isVis ? 'true' : 'false'}" title="${isVis ? `Hide ${label} on website` : `Show ${label} on website`}">${countryEyeIcon(isVis)}<span>${isVis ? 'Visible' : 'Hidden'}</span></button>`;
}
function countryEyeBtnHtml(opts) { return visibilityEyeBtnHtml({ ...opts, kind: 'country' }); }
function regionEyeBtnHtml(opts) { return visibilityEyeBtnHtml({ ...opts, kind: 'region' }); }
async function ensureBuiltInRegionsImported() {
  const { data: haveRegions } = await sb.from('regions').select('name');
  const haveNames = new Set((haveRegions || []).map(r => r.name));
  const newRegions = BUILT_IN_REGION_COUNTRIES.map(([name, desc], i) => ({ name, description: desc, sort: i, published: true })).filter(r => !haveNames.has(r.name));
  if (newRegions.length) {
    const { error: er } = await sb.from('regions').insert(newRegions);
    if (er) throw new Error(er.message + ' (run region-countries.sql in Supabase first)');
  }
  const { data: have, error: e1 } = await sb.from('region_countries').select('region,name');
  if (e1) throw e1;
  const known = new Set((have || []).map(r => (r.region + '|' + r.name).toLowerCase()));
  const rows = [];
  BUILT_IN_REGION_COUNTRIES.forEach(([region, , list], ri) => list.forEach(([name, code], i) => {
    if (!known.has((region + '|' + name).toLowerCase())) rows.push({ region, name, country_code: code, sort: ri * 100 + i, published: true });
  }));
  if (rows.length) {
    const { error } = await sb.from('region_countries').insert(rows);
    if (error) throw error;
  }
  const { error: e2 } = await sb.from('site_settings').upsert({ key: 'regions_mode', value: { cms: true } }, { onConflict: 'key' });
  if (e2) throw e2;
  return rows.length;
}
async function toggleRegionVisibility(btn) {
  const id = btn.getAttribute('data-reye') || btn.getAttribute('data-hreye') || '';
  const name = btn.dataset.cn || '';
  const nextVisible = btn.dataset.cv !== '1';
  btn.disabled = true;
  try {
    if (id) {
      const { error } = await sb.from('regions').update({ published: nextVisible }).eq('id', id);
      if (error) throw error;
      const { error: e2 } = await sb.from('site_settings').upsert({ key: 'regions_mode', value: { cms: true } }, { onConflict: 'key' });
      if (e2) throw e2;
    } else {
      const { data: existingRegs } = await sb.from('regions').select('id,name');
      if (!existingRegs || !existingRegs.length) await ensureBuiltInRegionsImported();
      const { data: allRegs, error: eFind } = await sb.from('regions').select('id,name');
      if (eFind) throw eFind;
      const match = (allRegs || []).find(r => String(r.name).toLowerCase() === name.toLowerCase());
      if (match) {
        const { error } = await sb.from('regions').update({ published: nextVisible }).eq('id', match.id);
        if (error) throw error;
      } else {
        const built = BUILT_IN_REGION_COUNTRIES.find(([rName]) => rName.toLowerCase() === name.toLowerCase());
        const { error } = await sb.from('regions').insert({ name, description: built ? built[1] : `Explore internship destinations across ${name}.`, sort: (allRegs || []).length, published: nextVisible });
        if (error) throw error;
      }
      const { error: e2 } = await sb.from('site_settings').upsert({ key: 'regions_mode', value: { cms: true } }, { onConflict: 'key' });
      if (e2) throw e2;
    }
    toast(`${name} region is now ${nextVisible ? 'visible' : 'hidden'} on the website.`);
    return true;
  } catch (err) {
    btn.disabled = false;
    toast(err.message || 'Could not update region visibility.', 1);
    return false;
  }
}
async function toggleCountryVisibility(btn) {
  const id = btn.getAttribute('data-ceye') || btn.getAttribute('data-hceye') || '';
  const region = btn.dataset.cr || '';
  const name = btn.dataset.cn || '';
  const nextVisible = btn.dataset.cv !== '1';
  btn.disabled = true;
  try {
    if (id) {
      const { error } = await sb.from('region_countries').update({ published: nextVisible }).eq('id', id);
      if (error) throw error;
      const { error: e2 } = await sb.from('site_settings').upsert({ key: 'regions_mode', value: { cms: true } }, { onConflict: 'key' });
      if (e2) throw e2;
    } else {
      await ensureBuiltInRegionsImported();
      const { data: allRows, error: eFind } = await sb.from('region_countries').select('id,region,name');
      if (eFind) throw eFind;
      const match = (allRows || []).find(r => String(r.name).toLowerCase() === name.toLowerCase() && (!region || String(r.region).toLowerCase() === region.toLowerCase()));
      if (!match) throw new Error(`Could not find "${name}" in region_countries.`);
      const { error } = await sb.from('region_countries').update({ published: nextVisible }).eq('id', match.id);
      if (error) throw error;
    }
    toast(`${name} is now ${nextVisible ? 'visible' : 'hidden'} on the website.`);
    return true;
  } catch (err) {
    btn.disabled = false;
    toast(err.message || 'Could not update country visibility.', 1);
    return false;
  }
}
async function opportunities() {
  const main = $('#main');
  main.innerHTML = '<div class="card"><div class="bar"><h2>Opportunities</h2></div><p class="muted" style="padding:0 16px 12px">Loading...</p></div>';
  const [r1, r2, r3] = await Promise.all([sb.from('regions').select('*').order('sort', { ascending: true }), sb.from('region_countries').select('*').order('sort', { ascending: true }), sb.from('cities').select('*').order('sort', { ascending: true })]);
  if (r1.error || r2.error) { main.innerHTML = '<div class="card"><div class="bar"><h2>Opportunities</h2></div><p class="muted" style="padding:0 16px 16px">Run region-countries.sql and region-countries-v2.sql in Supabase to turn this on, then reload.</p></div>'; return; }
  const regs = r1.data || [], cs = r2.data || [], cities = r3.data || [];
  const sl = slug;
  const names = [...new Set([...regs.map(r => r.name), ...cs.map(c => c.region)])];
  const hid = ok => ok !== false ? '' : ' <small class="muted">(hidden)</small>';
  const cityListHtml = countryName => {
    const list = mergedCitiesFor(countryName, cities);
    return list.map(x => `<div style="display:flex;gap:10px;align-items:center;padding:3px 0 3px 40px"><span style="flex:1">&bull; ${esc(x.name)}${hid(x.published)}</span><button type="button" data-pg="city.html">Edit city page</button><button type="button" ${x._builtIn ? `data-cib="${esc(x.slug)}" data-cibc="${esc(countryName)}"` : `data-cie="${esc(x.slug)}"`}>Edit city content</button></div>`).join('');
  };
  const countryRows = n => cs.filter(c => c.region === n).map(c => {
    const pg = countryPageFile(c);
    const vis = c.published !== false;
    return `<div style="padding:4px 0 4px 18px"><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><b style="flex:1;font-weight:600;opacity:${vis ? '1' : '.62'}">${esc(c.name)}${hid(vis)}</b>${countryEyeBtnHtml({ id: c.id, region: c.region, name: c.name, visible: vis, attr: 'data-ceye' })}${pg ? `<button type="button" data-pg="${esc(pg)}">Edit country page</button>` : ''}<button type="button" data-ce="${c.id}">Edit country</button><button type="button" data-cia="${c.id}">+ Add city</button></div>${cityListHtml(c.name)}</div>`;
  }).join('') || '<p class="muted" style="padding-left:18px">No countries yet.</p>';
  const builtInFallback = () => BUILT_IN_REGION_COUNTRIES
    .map(([r, , list]) => `<div style="margin:14px 0;padding-top:12px;border-top:1px solid #e2e8f0"><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:6px"><h3 style="flex:1;margin:0">${esc(r)}</h3>${regionEyeBtnHtml({ name: r, visible: true, attr: 'data-reye' })}<button type="button" data-cbadd="${esc(r)}">+ Add country</button></div>${list.map(([name]) => { const pg = countryPageFile({ name }); return `<div style="padding:4px 0 4px 18px"><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><b style="flex:1;font-weight:600">${esc(name)}</b>${countryEyeBtnHtml({ region: r, name, visible: true, attr: 'data-ceye' })}${pg ? `<button type="button" data-pg="${esc(pg)}">Edit country page</button>` : ''}</div>${cityListHtml(name)}</div>`; }).join('')}</div>`).join('');
  main.innerHTML = `<div class="card"><div class="bar"><h2>Opportunities</h2><span class="sp"></span><button type="button" data-pg="city.html">Edit city page (all cities)</button><button class="p" type="button" data-radd="1">+ Add region</button><button type="button" data-imp="1">Import current countries</button></div>
    <p class="muted" style="padding:0 16px 8px">Everything here builds the <b>Explore Internship Regions</b> cards and the <b>Opportunities</b> menu on the website. Use the eye button on any region or country to show or hide it immediately. Changes show as soon as you save.</p>
    <div style="padding:0 16px 10px"><input id="opp-search" type="search" placeholder="Search region, country or city..."></div>
    <div id="opp-list" style="padding:0 16px 16px">${names.length ? names.map(n => { const reg = regs.find(r => r.name === n); const rVis = reg ? reg.published !== false : true; return `<div class="opp-reg" style="margin:14px 0;padding-top:12px;border-top:1px solid #e2e8f0"><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><h3 style="flex:1;margin:0;opacity:${rVis ? '1' : '.62'}">${esc(n)}${reg ? hid(rVis) : ''}</h3>${regionEyeBtnHtml({ id: reg ? reg.id : '', name: n, visible: rVis, attr: 'data-reye' })}${reg ? `<button type="button" data-re="${reg.id}">Edit region</button>` : ''}<button type="button" data-cadd="${esc(n)}">+ Add country</button></div>${countryRows(n)}</div>`; }).join('') : `<p class="muted">Use the eye buttons to show or hide regions or countries right away, or click "Import current countries" to edit regions:</p>${builtInFallback()}`}</div></div>`;
  const applyOppSearch = q => {
    const query = (q || '').trim().toLowerCase();
    document.querySelectorAll('#opp-list > div').forEach(regEl => {
      regEl.hidden = !!query && !regEl.textContent.toLowerCase().includes(query);
    });
  };
  $('#opp-search').oninput = e => applyOppSearch(e.target.value);
  main.onclick = async e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.reye !== undefined) {
      const q = $('#opp-search') ? $('#opp-search').value : '';
      if (await toggleRegionVisibility(t)) {
        await opportunities();
        if ($('#opp-search') && q) { $('#opp-search').value = q; applyOppSearch(q); }
      }
      return;
    }
    if (t.dataset.ceye !== undefined) {
      const q = $('#opp-search') ? $('#opp-search').value : '';
      if (await toggleCountryVisibility(t)) {
        await opportunities();
        if ($('#opp-search') && q) { $('#opp-search').value = q; applyOppSearch(q); }
      }
      return;
    }
    if (t.dataset.cbadd !== undefined) {
      try { await ensureBuiltInRegionsImported(); } catch (err) { return toast(err.message || 'Could not prepare regions.', 1); }
      await loadRegionNames();
      backTo = 'opportunities';
      return edit('region_countries', null, { region: t.dataset.cbadd, published: true });
    }
    await loadRegionNames();
    const go = (k, row, preset) => { backTo = 'opportunities'; edit(k, row, preset); };
    if (t.dataset.pg) { if (!leave()) return; backTo = 'opportunities'; return pageEditor('auto:' + t.dataset.pg); }
    if (t.dataset.radd) {
      if (!names.length) {
        try { await ensureBuiltInRegionsImported(); await loadRegionNames(); } catch (err) { return toast(err.message || 'Could not prepare regions.', 1); }
      }
      go('regions', null);
    }
    else if (t.dataset.re) go('regions', regs.find(r => String(r.id) === t.dataset.re));
    else if (t.dataset.ce) go('region_countries', cs.find(c => String(c.id) === t.dataset.ce));
    else if (t.dataset.cadd) go('region_countries', null, { region: t.dataset.cadd });
    else if (t.dataset.cia) { const c = cs.find(x => String(x.id) === t.dataset.cia); go('cities', null, { name: '', country: c.name, destination_id: sl(c.name) }); }
    else if (t.dataset.cie) go('cities', cities.find(x => x.slug === t.dataset.cie));
    else if (t.dataset.cib) { const b = builtInCitiesFor(t.dataset.cibc).find(x => x.slug === t.dataset.cib); if (b) go('cities', null, { slug: b.slug, name: b.name, destination_id: b.destination_id, country: b.country, description: b.description, image: b.image, sort: b.sort, published: true }); }
    else if (t.dataset.imp) { backTo = 'opportunities'; importRegions(); }
  };
}

/* ---------- page editors: sections, draft, preview, publish, version history ---------- */
async function ensurePageCms() {
  if (window.PAGE_CMS) return;
  await new Promise((ok, fail) => document.head.append(Object.assign(document.createElement('script'), { src: '../home-cms.js?v=' + Date.now(), onload: ok, onerror: fail })));
}
async function ensureCityBudgets() {
  if (window.InternAbroadCityBudgets) return;
  await new Promise((ok, fail) => document.head.append(Object.assign(document.createElement('script'), { src: '../city-budget-data.js?v=' + Date.now(), onload: ok, onerror: fail })));
}
/* Reads a page and lists every text, link and image in it, so the whole page can be edited */
async function scanPage(file) {
  const res = await fetch('../' + file);
  if (!res.ok) throw new Error(file + ' was not found (' + res.status + ')');
  const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
  const P = { title: file.replace('.html', ''), file, key: 'pagex_' + file, auto: true, fields: [], map: {}, orig: {}, boxes: {}, removed: {} };
  const selOf = el => {
    const parts = [];
    for (let n = el; n && n.nodeType === 1 && n !== doc.documentElement; n = n.parentNode) {
      if (n.id && /^[A-Za-z][\w-]*$/.test(n.id)) { parts.unshift('#' + n.id); break; }
      const tag = n.tagName.toLowerCase();
      if (tag === 'body' || tag === 'head') { parts.unshift(tag); break; }
      const same = [...n.parentNode.children].filter(c => c.tagName === n.tagName);
      parts.unshift(same.length > 1 ? `${tag}:nth-of-type(${same.indexOf(n) + 1})` : tag);
    }
    return parts.join(' > ');
  };
  const hash = s => { let h = 5381; for (const c of s) h = ((h << 5) + h + c.charCodeAt(0)) >>> 0; return 'x' + h.toString(36); };
  const NAMES = { h1: 'Heading 1', h2: 'Heading 2', h3: 'Heading 3', h4: 'Heading 4', h5: 'Heading 5', h6: 'Heading 6', p: 'Paragraph', a: 'Link text', li: 'List item', button: 'Button',
    summary: 'Question', th: 'Table heading', td: 'Table cell', dt: 'Term', dd: 'Details', label: 'Label', blockquote: 'Quote', figcaption: 'Caption' };
  const SKIP = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'SVG', 'TEMPLATE', 'CODE', 'PRE']);
  const used = new Set();
  const add = (el, attr, n, orig, label, type) => {
    const sel = selOf(el), h = hash([sel, attr, n].join('|'));
    if (used.has(h)) return; used.add(h);
    const short = (attr ? '' : ': ' + orig.slice(0, 40) + (orig.length > 40 ? '...' : ''));
    P.map[h] = [sel, attr, n, orig]; P.orig[h] = orig;
    cur.items.push([h, type || (orig.length > 100 ? 'area' : 'text'), 0, null, label + short]);
  };
  let cur;
  const group = (title, root) => {
    let t = title, i = 2; while (P.fields.some(f => f[0] === '@group' && f[1] === t)) t = title + ' ' + i++;
    cur = { items: [] };
    P.fields.push(['@group', t, root ? selOf(root) : null]);
    return t;
  };
  const flush = () => cur && cur.items.forEach(it => P.fields.push(it));
  const body = doc.body, mainEl = doc.querySelector('main') || body;
  const roots = [...mainEl.children].filter(c => !SKIP.has(c.tagName.toUpperCase()) && !c.matches('header.nav, nav, .announcement, .progress, .skip' + (file === 'index.html' ? '' : ', footer')));
  const foot = doc.querySelector('footer');
  if (foot && file === 'index.html' && !mainEl.contains(foot)) roots.push(foot);
  const walk = el => {
    if (SKIP.has(el.tagName.toUpperCase()) || el.matches('.announcement, [hidden], [data-role-fields], .ia-doc[data-doc]')) return; // role options come from Internship fields; upload rows from Upload documents
    const tag = el.tagName.toLowerCase();
    [...el.childNodes].forEach((node, n) => {
      if (node.nodeType === 3 && node.textContent.trim()) add(el, null, n, node.textContent.trim(), NAMES[tag] || 'Text');
    });
    if (tag === 'img') { if (el.getAttribute('src')) add(el, 'src', 0, el.getAttribute('src'), 'Image address', 'image'); if (el.getAttribute('alt')) add(el, 'alt', 0, el.getAttribute('alt'), 'Image description'); }
    if (tag === 'a' && el.getAttribute('href')) add(el, 'href', 0, el.getAttribute('href'), 'Link address' + (el.textContent.trim() ? ' (' + el.textContent.trim().slice(0, 25) + ')' : ''));
    if ((tag === 'input' || tag === 'textarea') && el.getAttribute('placeholder')) add(el, 'placeholder', 0, el.getAttribute('placeholder'), 'Text box hint (placeholder)');
    if (tag === 'source' && el.getAttribute('src')) add(el, 'src', 0, el.getAttribute('src'), 'Video address', 'video');
    if (tag === 'video' && el.getAttribute('poster')) add(el, 'poster', 0, el.getAttribute('poster'), 'Video cover image', 'image');
    [...el.children].forEach(walk);
  };
  roots.forEach(root => {
    const head = root.querySelector('h1, h2, h3');
    const title = root.tagName === 'FOOTER' ? 'Footer' : (head ? head.innerHTML.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim().slice(0, 50) : '') || (root.id ? '#' + root.id : root.tagName.toLowerCase() + (root.className ? '.' + String(root.className).split(' ')[0] : ''));
    const t = group(title, root);
    P.boxes[t] = P.fields.find(f => f[0] === '@group' && f[1] === t)[2];
    walk(root);
    flush();
  });
  P.fields = P.fields.filter((f, i, all) => f[0] !== '@group' || (all[i + 1] && all[i + 1][0] !== '@group'));
  Object.keys(P.boxes).forEach(t => { if (!P.fields.some(f => f[0] === '@group' && f[1] === t)) delete P.boxes[t]; });
  P.finish = v => {
    Object.keys(P.orig).forEach(h => { if (v[h] === P.orig[h] || v[h] == null) delete v[h]; });
    v.__removed = Object.fromEntries(Object.entries(P.removed).filter(e => e[1]));
    v.__map = Object.fromEntries(Object.keys(P.map).filter(h => v[h] != null || v.__removed[h]).map(h => [h, P.map[h]]));
    v.__boxes = P.boxes;
    return v;
  };
  return P;
}
async function pageEditor(id, opts) {
  opts = opts || {};
  const main = $('#main');
  let P;
  if (id.startsWith('auto:')) {
    try { P = await scanPage(id.slice(5)); } catch (e) { return main.innerHTML = `<div class="card"><h2>Page not found</h2><p class="muted">${esc(e.message)}. This page may not exist on your site, so there is nothing to edit.</p></div>`; }
  } else {
    try { await ensurePageCms(); } catch (e) { return toast('home-cms.js was not found in the website folder.', 1); }
    P = window.PAGE_CMS[id];
  }
  const [live, draft, vers] = await Promise.all([
    sb.from('site_settings').select('value').eq('key', P.key).maybeSingle(),
    sb.from('site_drafts').select('value,updated_at').eq('key', P.key).maybeSingle(),
    sb.from('content_versions').select('*').eq('key', P.key).order('created_at', { ascending: false }).limit(30)]);
  if (draft.error || vers.error) return main.innerHTML = '<div class="card"><h2>One-time setup needed</h2><p>Run <b>page-editor.sql</b> in Supabase, then reload this page.</p></div>';
  const liveV = (live.data && live.data.value) || {};
  let hidden = {}, origHints = {}, versions = vers.data || [], eligibilityState = null;
  const DEFAULT_ELIG_LABELS = { duration: 'Duration', intakes: 'Intake months', eligibility: 'Eligibility', included: "What's included" };
  const DEFAULT_ELIG_CARDS = [
    { name: 'Short Internship', duration: '4-8 weeks', intakes: 'Jan / May / Sept', eligibility: 'Final-year students', included: ['Placement matching', 'Application guidance', 'Host organization orientation'] },
    { name: 'Standard Internship', duration: '3-6 months', intakes: 'Jan / May / Sept', eligibility: 'Graduates and young professionals', included: ['Placement matching', 'Pre-departure support', 'Regular program check-ins'] },
    { name: 'Extended Internship', duration: '6-12 months', intakes: 'Jan / May / Sept', eligibility: 'Graduates and young professionals', included: ['Placement matching', 'Long-term career guidance', 'Completion certificate support'] }
  ];
  if (P.file === 'programs.html') {
    const baseFinish = P.finish;
    P.finish = v => {
      if (baseFinish) v = baseFinish(v);
      if (eligibilityState) {
        const cleanLabels = {
          duration: (eligibilityState.labels.duration || '').trim() || DEFAULT_ELIG_LABELS.duration,
          intakes: (eligibilityState.labels.intakes || '').trim() || DEFAULT_ELIG_LABELS.intakes,
          eligibility: (eligibilityState.labels.eligibility || '').trim() || DEFAULT_ELIG_LABELS.eligibility,
          included: (eligibilityState.labels.included || '').trim() || DEFAULT_ELIG_LABELS.included
        };
        const cleanCards = eligibilityState.cards.map(c => ({
          name: (c.name || '').trim(),
          duration: (c.duration || '').trim(),
          intakes: (c.intakes || '').trim(),
          eligibility: (c.eligibility || '').trim(),
          included: (Array.isArray(c.included) ? c.included : []).map(s => String(s).trim()).filter(Boolean)
        })).filter(c => c.name || c.duration || c.intakes || c.eligibility || c.included.length);
        const sameCards = JSON.stringify(cleanCards) === JSON.stringify(DEFAULT_ELIG_CARDS);
        const sameLabels = JSON.stringify(cleanLabels) === JSON.stringify(DEFAULT_ELIG_LABELS);
        if (!sameCards || Array.isArray(liveV.__eligibilityCards)) v.__eligibilityCards = cleanCards;
        else delete v.__eligibilityCards;
        if (!sameLabels || liveV.__eligibilityLabels) v.__eligibilityLabels = cleanLabels;
        else delete v.__eligibilityLabels;
      }
      return v;
    };
  }
  const groups = [];
  P.fields.forEach(f => { if (f[0] === '@group') groups.push({ title: f[1], box: f[2], items: [] }); else (groups[groups.length - 1] || groups[groups.push({ title: 'Content', items: [] }) - 1]).items.push([f[0], (f[1] === 'spans' || f[1] === 'bullets') ? 'lines' : f[1], 0, null, P.auto ? f[4] : undefined]); });
  const flat = groups.flatMap(g => g.items);
  const current = () => { const v = { ...collect(flat), __hidden: hidden }; return P.finish ? P.finish(v) : v; };
  const norm = v => {
    const o = {};
    Object.entries(v || {}).forEach(([k, x]) => {
      if (k === '__map' || k === '__boxes') return;
      if (k === '__hidden' || k === '__removed') { const h = Object.keys(x || {}).filter(t => x[t]).sort(); if (h.length) o[k] = h; }
      else if (!(x == null || x === '' || x === false || (Array.isArray(x) && !x.length) || (!(k in liveV) && origHints[k] === x))) o[k] = x;
    });
    return JSON.stringify(Object.keys(o).sort().map(k => [k, o[k]]));
  };
  const same = (x, y) => norm(x) === norm(y);

  const navPages = [...NAV[0][1], ...NAV[3][1].filter(([k]) => k.startsWith('auto:'))];
  const curNavKey = id.startsWith('auto:') ? id : 'page:' + id;
  const curNavIdx = navPages.findIndex(([k]) => k === curNavKey);
  const prevPage = curNavIdx > 0 ? navPages[curNavIdx - 1] : null;
  const nextPage = curNavIdx >= 0 && curNavIdx < navPages.length - 1 ? navPages[curNavIdx + 1] : null;

  main.innerHTML = `<div class="edhead"><div><h1>${esc(opts.title || P.title)} Editor</h1><span class="badge" id="bd"></span><small id="sv"></small></div>
      <div class="acts"><button type="button" id="spv">Split Preview</button><button id="pv">Preview</button><button id="sd">Save Draft</button><button class="g" id="pb">Publish Live</button></div></div>
    <div class="edtabs" style="flex-wrap:wrap"><button data-v="s" class="on">Sections</button><button data-v="h" id="htab">Version History</button><span class="sp"></span>
      <button type="button" id="pg-prev"${prevPage ? '' : ' disabled'} title="${prevPage ? esc(prevPage[1]) : ''}">&larr; Prev Page</button>
      <select id="pg-jump" aria-label="Navigate CMS pages" style="width:auto;padding:5px 10px;font-size:13px">${navPages.map(([k, l]) => `<option value="${esc(k)}"${k === curNavKey ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select>
      <button type="button" id="pg-next"${nextPage ? '' : ' disabled'} title="${nextPage ? esc(nextPage[1]) : ''}">Next Page &rarr;</button>
      <button id="ex">Expand all</button><button id="co">Collapse all</button></div>
    <div id="edwrap"><div id="vs"><input id="gs" placeholder="Search sections..." class="gsearch"><div id="sec-pills" class="sec-pills"></div><form id="gf"></form></div><div id="vh" hidden></div><div id="spv-pane" class="split-pv-pane" hidden><div class="mb"><b>Live Split Preview</b><button type="button" id="spv-x" style="padding:3px 10px;font-size:12px">Close</button></div><iframe id="spv-if"></iframe></div></div>`;
  if ($('#pg-prev') && prevPage) $('#pg-prev').onclick = () => { if (leave()) openItem(prevPage[0]); };
  if ($('#pg-next') && nextPage) $('#pg-next').onclick = () => { if (leave()) openItem(nextPage[0]); };
  if ($('#pg-jump')) $('#pg-jump').onchange = e => { if (leave()) openItem(e.target.value); else e.target.value = curNavKey; };
  if (backTo) {
    const back = document.createElement('button');
    back.id = 'bko'; back.type = 'button';
    back.textContent = '\u2190 Back to ' + (backTo === 'opportunities' ? 'Opportunities' : backTo.startsWith('auto:') ? backTo.slice(5).replace('.html', '') : (S[backTo] ? S[backTo].label : backTo));
    back.onclick = () => { if (leave()) { const dest = backTo; backTo = null; openItem(dest); } };
    document.querySelector('.edhead .acts').prepend(back);
  }

  function renderSections(val) {
    hidden = { ...(val.__hidden || {}) };
    if (P.auto) P.removed = { ...(val.__removed || {}) };
    $('#gf').innerHTML = groups.map((g, i) => `<section class="grp" data-g="${i}"><div class="gh"><b>${esc(g.title)}</b><span class="pill-cnt">${g.items.length} ${g.items.length === 1 ? 'field' : 'fields'}</span><span class="sp"></span>${g.box ? `<button type="button" class="eye${hidden[g.title] ? ' off' : ''}" data-eye="${i}">${hidden[g.title] ? 'Hidden on website' : 'Visible on website'}</button>` : ''}<button type="button" data-tg="${i}">Open</button></div>
      <div class="gb" hidden>${g.items.map(f => P.auto ? `<div class="fi${P.removed[f[0]] ? ' rm' : ''}">${field(f, val[f[0]] ?? P.orig[f[0]])}<button type="button" class="rmv" data-del="${f[0]}">${P.removed[f[0]] ? 'Restore' : 'Remove'}</button></div>` : field(f, val[f[0]])).join('')}</div></section>`).join('');
    $('#sec-pills').innerHTML = groups.map((g, i) => `<button type="button" data-jump="${i}">${esc(g.title)}</button>`).join('');
    $('#sec-pills').onclick = e => {
      const btn = e.target.closest('button[data-jump]'); if (!btn) return;
      const sec = $('#gf .grp[data-g="' + btn.dataset.jump + '"]'); if (!sec) return;
      const b = sec.querySelector('.gb'), tg = sec.querySelector('[data-tg]');
      if (b) b.hidden = false;
      if (tg) tg.textContent = 'Close';
      sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      sec.style.boxShadow = '0 0 0 2px var(--orange)';
      setTimeout(() => { sec.style.boxShadow = ''; }, 900);
    };
    wireUploads();
    hints();
    status();
    renderDestinationCities();
    renderHomeTestimonials();
    renderHomeRegions();
    renderBudgetTables();
    renderEligibilityCards(val);
    if (opts.onlySec) {
      const target = opts.onlySec.toLowerCase();
      groups.forEach((g, i) => {
        const match = g.title.toLowerCase() === target;
        const sec = $('#gf .grp[data-g="' + i + '"]');
        const pill = $('#sec-pills button[data-jump="' + i + '"]');
        if (sec) {
          sec.hidden = !match;
          if (match) {
            const b = sec.querySelector('.gb'), tg = sec.querySelector('[data-tg]');
            if (b) b.hidden = false;
            if (tg) tg.textContent = 'Close';
          }
        }
        if (pill) pill.hidden = !match;
      });
    } else if (id === 'home') {
      groups.forEach((g, i) => {
        if (/^(about us|contact us \(get in touch\)|footer)$/i.test(g.title)) {
          const sec = $('#gf .grp[data-g="' + i + '"]');
          const pill = $('#sec-pills button[data-jump="' + i + '"]');
          if (sec) sec.hidden = true;
          if (pill) pill.hidden = true;
        }
      });
    }
  }
  function renderDestinationCities() {
    if (!P.auto || !/^destination-.*\.html$/.test(P.file)) return;
    const countrySlug = P.file.replace(/^destination-|\.html$/g, '');
    const cfgDest = ((window.InternAbroadConfig || {}).destinations || []).find(d => slug(d.id) === countrySlug || slug(d.name) === countrySlug);
    const countryName = (cfgDest && cfgDest.name) || countrySlug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
    const idx = groups.findIndex(g => g.title.toLowerCase() === 'cities');
    let host = idx >= 0 ? $('#gf .grp[data-g="' + idx + '"] .gb') : null;
    if (!host) {
      const sec = document.createElement('section');
      sec.className = 'grp';
      sec.innerHTML = '<div class="gh"><b>Cities</b><span class="sp"></span><button type="button" data-dctg="1">Open</button></div><div class="gb" hidden></div>';
      $('#gf').appendChild(sec);
      host = sec.querySelector('.gb');
      sec.querySelector('[data-dctg]').onclick = e => { host.hidden = !host.hidden; e.target.textContent = host.hidden ? 'Open' : 'Close'; };
    }
    let box = host.querySelector('#dest-cities-box');
    if (!box) { box = document.createElement('div'); box.id = 'dest-cities-box'; box.style.cssText = 'border-top:1px solid #e2e8f0;padding-top:12px;margin-top:4px'; host.appendChild(box); }
    box.innerHTML = '<p class="muted">Loading cities...</p>';
    sb.from('cities').select('*').order('sort', { ascending: true }).then(({ data: dbCities }) => {
      const list = mergedCitiesFor(countryName, dbCities || []);
      box.innerHTML = `<div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><b style="flex:1">Cities in ${esc(countryName)}</b><button type="button" data-dcpg="1">Edit city page (all cities)</button><button type="button" class="p" data-dcadd="1">+ Add city</button></div>
        ${list.length ? list.map(x => `<div style="display:flex;gap:10px;align-items:center;padding:8px 0;border-top:1px solid #f1f5f9"><span style="flex:1"><b>${esc(x.name)}</b>${x.published === false ? ' <small class="muted">(hidden)</small>' : ''}${x.description ? `<br><small class="muted">${esc(String(x.description).slice(0, 90))}${String(x.description).length > 90 ? '...' : ''}</small>` : ''}</span><button type="button" data-dcpg="1">Edit city page</button><button type="button" data-dce="${esc(x.slug)}">Edit city content</button></div>`).join('') : '<p class="muted">No cities yet.</p>'}`;
      box.onclick = e => {
        const b = e.target; if (b.tagName !== 'BUTTON') return;
        if (!leave()) return;
        if (b.dataset.dcpg) { backTo = 'auto:' + P.file; return pageEditor('auto:city.html'); }
        if (b.dataset.dcadd) { backTo = 'auto:' + P.file; return edit('cities', null, { name: '', country: countryName, destination_id: countrySlug, published: true }); }
        if (b.dataset.dce) {
          const item = list.find(x => x.slug === b.dataset.dce);
          if (!item) return;
          backTo = 'auto:' + P.file;
          item._builtIn ? edit('cities', null, { slug: item.slug, name: item.name, destination_id: item.destination_id, country: item.country, description: item.description, image: item.image, sort: item.sort, published: true }) : edit('cities', item);
        }
      };
    });
  }
  function renderHomeTestimonials() {
    if (P.key !== 'home') return;
    const idx = groups.findIndex(g => /testimonials/i.test(g.title));
    if (idx < 0) return;
    const host = $('#gf .grp[data-g="' + idx + '"] .gb');
    if (!host) return;
    let box = host.querySelector('#home-testimonials-box');
    if (!box) { box = document.createElement('div'); box.id = 'home-testimonials-box'; box.style.cssText = 'border-top:1px solid #e2e8f0;padding-top:14px;margin-top:4px;min-width:0;max-width:100%'; host.appendChild(box); }
    box.innerHTML = '<p class="muted">Loading testimonial cards...</p>';
    const resolveAsset = u => !u ? '../assets/images/video-poster.jpg' : /^(https?:|data:|\/|\.\.\/)/i.test(u) ? u : '../' + u;
    Promise.all([
      sb.from('testimonials').select('*').order('sort', { ascending: true }).order('id', { ascending: true }),
      loadTestimonialPosters()
    ]).then(([{ data, error }, posters]) => {
      if (error) { box.innerHTML = `<p class="muted">Could not load testimonials: ${esc(error.message)}</p>`; return; }
      const dbRows = (data || []).map(r => ({ ...r, poster_url: r.poster_url || posters[String(r.id)] || posters[r.name] || '' }));
      const list = dbRows.length ? dbRows : BUILTIN_TESTIMONIALS.map(x => ({ ...x, _builtIn: true }));
      box.innerHTML = `<div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-bottom:8px">
          <b style="flex:1">Candidate Testimonial Cards (${list.length})</b>
          ${!dbRows.length ? '<button type="button" data-htimp="1">Import 3 sample cards</button>' : ''}
          <button type="button" class="p" data-htadd="1">+ Add testimonial</button>
        </div>
        ${!dbRows.length ? '<p class="muted" style="margin:0 0 10px">Currently showing the 3 built-in sample cards on the website. Click <b>Import 3 sample cards</b> or <b>Edit</b> any card to customize its thumbnail, video, caption, rating, quote, name, role and destination.</p>' : ''}
        ${list.map((x, i) => {
          const stars = '★'.repeat(Math.min(5, Math.max(0, Math.round(x.rating ?? 5))));
          const thumb = resolveAsset(x.poster_url);
          const meta = [x.role, x.destination].filter(Boolean).join(' · ');
          return `<div style="display:flex;gap:12px;align-items:center;padding:10px 0;border-top:1px solid #f1f5f9;min-width:0;max-width:100%">
            <img src="${esc(thumb)}" alt="" style="width:72px;height:46px;object-fit:cover;border-radius:8px;border:1px solid #cbd5e1;flex-shrink:0;background:#f8fafc">
            <div style="flex:1;min-width:0">
              <div><b>${esc(x.name || 'Unnamed candidate')}</b>${meta ? ` <small class="muted">(${esc(meta)})</small>` : ''}${x.published === false ? ' <small class="muted">(hidden)</small>' : ''}${x._builtIn ? ' <small class="muted">(built-in sample)</small>' : ''}</div>
              <div style="font-size:12px;color:#ea580c">${stars} <span style="color:#64748b">${esc(x.headline || '')}</span></div>
              ${x.quote ? `<small class="muted" style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(x.quote)}</small>` : ''}
            </div>
            <button type="button" data-htedit="${i}" style="flex-shrink:0">Edit</button>
          </div>`;
        }).join('')}`;
      box.onclick = async e => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.htimp) {
          const ie = await insertTestimonialsWithPosterFallback(BUILTIN_TESTIMONIALS);
          if (ie) return toast(ie.message, 1);
          toast('Imported 3 sample testimonial cards.');
          return renderHomeTestimonials();
        }
        if (!leave()) return;
        if (b.dataset.htadd) {
          backTo = 'page:home';
          return edit('testimonials', null, { headline: 'Temporary intro video', video_url: 'assets/videos/intro.mp4', poster_url: 'assets/images/video-poster.jpg', rating: 5, sort: list.length + 1, published: true });
        }
        if (b.dataset.htedit !== undefined) {
          const item = list[Number(b.dataset.htedit)];
          if (!item) return;
          backTo = 'page:home';
          if (item._builtIn) { const { _builtIn, ...preset } = item; return edit('testimonials', null, preset); }
          return edit('testimonials', item);
        }
      };
    });
  }
  function renderHomeRegions() {
    if (P.key !== 'home') return;
    const idx = groups.findIndex(g => g.title === 'Regions');
    if (idx < 0) return;
    const host = $('#gf .grp[data-g="' + idx + '"] .gb');
    if (!host) return;
    let box = host.querySelector('#home-regions-box');
    if (!box) { box = document.createElement('div'); box.id = 'home-regions-box'; box.style.cssText = 'border-top:1px solid #e2e8f0;padding-top:14px;margin-top:4px;min-width:0;max-width:100%'; host.appendChild(box); }
    box.innerHTML = '<p class="muted">Loading regions and countries...</p>';
    Promise.all([
      sb.from('regions').select('*').order('sort', { ascending: true }),
      sb.from('region_countries').select('*').order('sort', { ascending: true })
    ]).then(([r1, r2]) => {
      if (r1.error || r2.error) { box.innerHTML = `<p class="muted">${esc((r1.error || r2.error).message)}</p>`; return; }
      const regs = r1.data || [], cs = r2.data || [];
      const names = [...new Set([...regs.map(r => r.name), ...cs.map(c => c.region)])];
      const hid = ok => ok !== false ? '' : ' <small class="muted">(hidden)</small>';
      box.innerHTML = `<div class="bar" style="margin-bottom:8px">
          <b style="flex:1">Regions &amp; Countries</b>
          ${!names.length ? '<button type="button" data-hrimp="1">Import current countries</button>' : ''}
          <button type="button" data-hradd="1">+ Add region</button>
          <button type="button" class="p" data-hcadd="">+ Add country</button>
        </div>
        ${!names.length ? `<p class="muted" style="margin:0 0 10px">Use the eye button on any region or country to show or hide it on the website, or click <b>Import current countries</b> to customize region titles and add new ones.</p>
          ${BUILT_IN_REGION_COUNTRIES.map(([r, desc, list]) => `<div style="padding:10px 0;border-top:1px solid #f1f5f9">
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><b style="flex:1">${esc(r)} <small class="muted">(${list.length} countries)</small></b>${regionEyeBtnHtml({ name: r, visible: true, attr: 'data-hreye' })}</div><small class="muted" style="display:block;margin:2px 0 6px">${esc(desc)}</small>
            ${list.map(([c]) => `<div style="display:flex;gap:8px;align-items:center;padding:6px 0 6px 16px;border-top:1px solid #f8fafc">
              <span style="flex:1">${esc(c)}</span>
              ${countryEyeBtnHtml({ region: r, name: c, visible: true, attr: 'data-hceye' })}
            </div>`).join('')}
          </div>`).join('')}`
        : names.map(n => {
            const reg = regs.find(r => r.name === n);
            const rVis = reg ? reg.published !== false : true;
            const list = cs.filter(c => c.region === n);
            return `<div style="padding:10px 0;border-top:1px solid #f1f5f9">
              <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
                <b style="flex:1;opacity:${rVis ? '1' : '.62'}">${esc(n)} <small class="muted">(${list.length} ${list.length === 1 ? 'country' : 'countries'})</small>${reg ? hid(rVis) : ''}</b>
                ${regionEyeBtnHtml({ id: reg ? reg.id : '', name: n, visible: rVis, attr: 'data-hreye' })}
                ${reg ? `<button type="button" data-hre="${reg.id}">Edit region</button>` : ''}
                <button type="button" data-hcadd="${esc(n)}">+ Add country</button>
              </div>
              ${reg && reg.description ? `<small class="muted" style="display:block;margin:2px 0 6px">${esc(reg.description)}</small>` : ''}
              ${list.length ? list.map(c => { const vis = c.published !== false; return `<div style="display:flex;gap:8px;align-items:center;padding:6px 0 6px 16px;border-top:1px solid #f8fafc">
                <span style="flex:1;opacity:${vis ? '1' : '.62'}">${esc(c.name)}${hid(vis)}</span>
                ${countryEyeBtnHtml({ id: c.id, region: c.region, name: c.name, visible: vis, attr: 'data-hceye' })}
                <button type="button" data-hce="${c.id}">Edit</button>
                <button type="button" class="d" data-hcd="${c.id}">Delete</button>
              </div>`; }).join('') : '<p class="muted" style="margin:6px 0 0 16px">No countries in this region yet.</p>'}
            </div>`;
          }).join('')}`;
      box.onclick = async e => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.hreye !== undefined) {
          if (await toggleRegionVisibility(b)) return renderHomeRegions();
          return;
        }
        if (b.dataset.hceye !== undefined) {
          if (await toggleCountryVisibility(b)) return renderHomeRegions();
          return;
        }
        if (b.dataset.hrimp) { backTo = 'page:home'; return importRegions(); }
        if (b.dataset.hcd) {
          const item = cs.find(c => String(c.id) === b.dataset.hcd);
          if (!item || !confirm(`Delete "${item.name}" from ${item.region}?`)) return;
          const { error } = await sb.from('region_countries').delete().eq('id', item.id);
          if (error) return toast(error.message, 1);
          toast(`Deleted "${item.name}".`);
          return renderHomeRegions();
        }
        if (!leave()) return;
        if ((b.dataset.hradd || b.dataset.hcadd !== undefined) && !names.length) {
          try { await ensureBuiltInRegionsImported(); } catch (err) { return toast(err.message || 'Could not prepare regions.', 1); }
        }
        await loadRegionNames();
        backTo = 'page:home';
        if (b.dataset.hradd) return edit('regions', null, { published: true });
        if (b.dataset.hre) return edit('regions', regs.find(r => String(r.id) === b.dataset.hre));
        if (b.dataset.hce) return edit('region_countries', cs.find(c => String(c.id) === b.dataset.hce));
        if (b.dataset.hcadd !== undefined) return edit('region_countries', null, { region: b.dataset.hcadd || (names[0] || 'Asia'), published: true });
      };
    });
  }
  function renderBudgetTables() {
    if (P.file !== 'budget-guide.html') return;
    let sec = $('#budget-tables-grp');
    if (!sec) {
      sec = document.createElement('section');
      sec.id = 'budget-tables-grp';
      sec.className = 'grp';
      sec.innerHTML = '<div class="gh"><b>Estimated Costs by City &amp; Duration (All 3 Tables — Synced to City Pages)</b><span class="sp"></span><button type="button" data-btg="1">Close</button></div><div class="gb" id="budget-tables-body"></div>';
      const firstGrp = $('#gf .grp');
      if (firstGrp && firstGrp.nextSibling) $('#gf').insertBefore(sec, firstGrp.nextSibling);
      else $('#gf').appendChild(sec);
      sec.querySelector('[data-btg]').onclick = e => { const b = $('#budget-tables-body'); b.hidden = !b.hidden; e.target.textContent = b.hidden ? 'Open' : 'Close'; };
    }
    const host = $('#budget-tables-body');
    host.innerHTML = '<p class="muted">Loading budget tables...</p>';
    const DEFAULT_CITIES = [
      ['kuala-lumpur', 'Malaysia', 'Kuala Lumpur'], ['istanbul', 'Turkey', 'Istanbul'], ['dammam', 'Saudi Arabia', 'Dammam'],
      ['dubai', 'UAE', 'Dubai'], ['abu-dhabi', 'UAE', 'Abu Dhabi'], ['sharjah', 'UAE', 'Sharjah'], ['ajman', 'UAE', 'Ajman'],
      ['muscat', 'Oman', 'Muscat'], ['doha', 'Qatar', 'Doha'], ['kuwait-city', 'Kuwait', 'Kuwait City'],
      ['athens', 'Greece', 'Athens'], ['singapore', 'Singapore', 'Singapore'], ['berlin', 'Germany', 'Berlin'],
      ['hamburg', 'Germany', 'Hamburg'], ['toronto', 'Canada', 'Toronto'], ['miami', 'USA', 'Miami']
    ];
    const DURS = ['1 Month', '3 Months', '6 Months'];
    Promise.all([ensureCityBudgets().catch(() => {}), sb.from('site_settings').select('value').eq('key', 'city_budgets').maybeSingle()]).then(([, { data }]) => {
      const saved = (data && data.value) || {};
      const builtIn = window.InternAbroadCityBudgets || {};
      const state = {
        currencySymbol: saved.currencySymbol || '₹',
        columns: ['Country & city', 'Registration fee', 'Shared accommodation & food', 'Visa, flights & insurance*', 'Estimated total'].map((c, i) => (saved.columns && saved.columns[i]) || c),
        durations: {
          '1 Month': (saved.durations && saved.durations['1 Month']) || '1-Month Internship Budget',
          '3 Months': (saved.durations && saved.durations['3 Months']) || '3-Month Internship Budget',
          '6 Months': (saved.durations && saved.durations['6 Months']) || '6-Month Internship Budget'
        },
        cities: {}
      };
      const addCity = (sl, country, name, budgets) => {
        state.cities[sl] = {
          country: country || '',
          name: name || sl,
          budgets: DURS.map(d => {
            const found = (budgets || []).find(b => b.duration === d) || {};
            const ac = Array.isArray(found.accommodationAndFood) ? found.accommodationAndFood : [0, 0];
            const vf = Array.isArray(found.visaFlightsInsurance) ? found.visaFlightsInsurance : [0, 0];
            const tot = Array.isArray(found.total) ? found.total : [0, 0];
            return { duration: d, registrationFee: Number(found.registrationFee) || 0, accommodationAndFood: [Number(ac[0]) || 0, Number(ac[1]) || 0], visaFlightsInsurance: [Number(vf[0]) || 0, Number(vf[1]) || 0], total: [Number(tot[0]) || 0, Number(tot[1]) || 0] };
          })
        };
      };
      if (saved.cities && typeof saved.cities === 'object') {
        Object.entries(saved.cities).forEach(([sl, entry]) => { if (entry && Array.isArray(entry.budgets)) addCity(sl, entry.country, entry.name, entry.budgets); });
      }
      DEFAULT_CITIES.forEach(([sl, country, name]) => {
        if (!state.cities[sl] && !(saved.removed && saved.removed[sl])) addCity(sl, country, name, builtIn[sl]);
      });
      const normCountry = c => {
        const s = String(c || '').trim().toLowerCase();
        if (s === 'united arab emirates') return 'uae';
        if (s === 'united states' || s === 'united states of america') return 'usa';
        return s;
      };
      const groupCitiesByCountry = () => {
        const entries = Object.entries(state.cities);
        const order = [];
        const byCountry = new Map();
        entries.forEach(([sl, entry]) => {
          const ck = normCountry(entry.country);
          if (!byCountry.has(ck)) {
            byCountry.set(ck, []);
            order.push(ck);
          }
          byCountry.get(ck).push([sl, entry]);
        });
        const sorted = {};
        order.forEach(ck => byCountry.get(ck).forEach(([sl, entry]) => { sorted[sl] = entry; }));
        state.cities = sorted;
      };
      groupCitiesByCountry();
      let activeDur = '1 Month';
      const draw = (highlightSlug) => {
        const slugs = Object.keys(state.cities);
        host.innerHTML = `<div class="bar" style="margin-bottom:4px">
            <span class="muted" style="flex:1">Edits here update <b>all 3 tables on the Pricing page</b> and automatically sync to each <b>City page</b>.</span>
            <button type="button" class="p" id="bt-save">Save Budget Tables</button>
          </div>
          <details style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 14px;background:#f8fafc">
            <summary style="cursor:pointer;font-weight:700;font-size:13px">Table titles, currency &amp; column headers</summary>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;margin-top:10px">
              <label>Currency symbol<input type="text" data-bt-cur value="${esc(state.currencySymbol)}"></label>
              ${DURS.map(d => `<label>${esc(d)} table title<input type="text" data-bt-dt="${esc(d)}" value="${esc(state.durations[d])}"></label>`).join('')}
              ${state.columns.map((c, i) => `<label>Column ${i + 1} header<input type="text" data-bt-col="${i}" value="${esc(c)}"></label>`).join('')}
            </div>
          </details>
          <div class="bar" style="margin-bottom:0">
            ${DURS.map(d => `<button type="button" class="${d === activeDur ? 'p' : ''}" data-bt-tab="${esc(d)}">${esc(state.durations[d])}</button>`).join('')}
            <span class="sp"></span>
            <button type="button" id="bt-add">+ Add city row</button>
          </div>
          <div style="overflow-x:auto;border:1px solid #e2e8f0;border-radius:10px">
            <table style="min-width:920px;font-size:13px">
              <thead><tr>
                <th>Country</th><th>City</th><th>Reg. fee</th>
                <th>Accomm &amp; food (Min)</th><th>Accomm &amp; food (Max)</th>
                <th>Visa/flights (Min)</th><th>Visa/flights (Max)</th>
                <th>Total (Min)</th><th>Total (Max)</th><th></th>
              </tr></thead>
              <tbody>${slugs.map(sl => {
                const c = state.cities[sl];
                const b = c.budgets.find(x => x.duration === activeDur);
                return `<tr data-bt-row="${esc(sl)}">
                  <td><input type="text" data-bt-f="country" value="${esc(c.country)}" style="min-width:100px"></td>
                  <td><input type="text" data-bt-f="name" value="${esc(c.name)}" style="min-width:110px"></td>
                  <td><input type="number" data-bt-f="fee" value="${b.registrationFee}" style="width:90px"></td>
                  <td><input type="number" data-bt-f="ac0" value="${b.accommodationAndFood[0]}" style="width:90px"></td>
                  <td><input type="number" data-bt-f="ac1" value="${b.accommodationAndFood[1]}" style="width:90px"></td>
                  <td><input type="number" data-bt-f="vf0" value="${b.visaFlightsInsurance[0]}" style="width:90px"></td>
                  <td><input type="number" data-bt-f="vf1" value="${b.visaFlightsInsurance[1]}" style="width:90px"></td>
                  <td><input type="number" data-bt-f="tot0" value="${b.total[0]}" style="width:95px"></td>
                  <td><input type="number" data-bt-f="tot1" value="${b.total[1]}" style="width:95px"></td>
                  <td><button type="button" class="d" data-bt-del="${esc(sl)}" style="padding:6px 10px;font-size:12px">Remove</button></td>
                </tr>`;
              }).join('')}</tbody>
            </table>
          </div>`;
        host.querySelectorAll('[data-bt-tab]').forEach(btn => btn.onclick = () => { activeDur = btn.dataset.btTab; draw(); });
        host.querySelector('[data-bt-cur]').oninput = e => { state.currencySymbol = e.target.value || '₹'; };
        host.querySelectorAll('[data-bt-dt]').forEach(inp => inp.oninput = e => { state.durations[inp.dataset.btDt] = e.target.value; });
        host.querySelectorAll('[data-bt-col]').forEach(inp => inp.oninput = e => { state.columns[Number(inp.dataset.btCol)] = e.target.value; });
        host.querySelectorAll('tr[data-bt-row]').forEach(tr => {
          const sl = tr.dataset.btRow, c = state.cities[sl], b = c.budgets.find(x => x.duration === activeDur);
          tr.oninput = e => {
            const f = e.target.dataset.btF; if (!f) return;
            const v = e.target.value;
            if (f === 'country') c.country = v;
            else if (f === 'name') c.name = v;
            else {
              const n = Number(v) || 0;
              if (f === 'fee') b.registrationFee = n;
              else if (f === 'ac0') b.accommodationAndFood[0] = n;
              else if (f === 'ac1') b.accommodationAndFood[1] = n;
              else if (f === 'vf0') b.visaFlightsInsurance[0] = n;
              else if (f === 'vf1') b.visaFlightsInsurance[1] = n;
              else if (f === 'tot0') { b.total[0] = n; return; }
              else if (f === 'tot1') { b.total[1] = n; return; }
              b.total[0] = b.registrationFee + b.accommodationAndFood[0] + b.visaFlightsInsurance[0];
              b.total[1] = b.registrationFee + b.accommodationAndFood[1] + b.visaFlightsInsurance[1];
              tr.querySelector('[data-bt-f="tot0"]').value = b.total[0];
              tr.querySelector('[data-bt-f="tot1"]').value = b.total[1];
            }
          };
          const countryInp = tr.querySelector('[data-bt-f="country"]');
          if (countryInp) countryInp.onchange = () => { groupCitiesByCountry(); draw(sl); };
        });
        host.querySelectorAll('[data-bt-del]').forEach(btn => btn.onclick = () => {
          if (!confirm('Remove this city from all 3 budget tables?')) return;
          delete state.cities[btn.dataset.btDel];
          draw();
        });
        $('#bt-add').onclick = () => {
          const country = (prompt('Country name (e.g. Germany):') || '').trim();
          if (!country) return;
          const name = (prompt('City name (e.g. Munich):') || '').trim();
          if (!name) return;
          const sl = slug(name);
          if (state.cities[sl]) return toast('That city is already in the table.', 1);
          addCity(sl, country, name, []);
          groupCitiesByCountry();
          draw(sl);
        };
        if (highlightSlug) {
          const addedTr = host.querySelector(`tr[data-bt-row="${highlightSlug}"]`);
          if (addedTr) {
            addedTr.scrollIntoView({ behavior: 'smooth', block: 'center' });
            addedTr.style.background = '#FFF7ED';
            addedTr.style.boxShadow = 'inset 4px 0 0 #F97316';
            setTimeout(() => { addedTr.style.background = ''; addedTr.style.boxShadow = ''; }, 2200);
          }
        }
        $('#bt-save').onclick = async () => {
          groupCitiesByCountry();
          const removed = {};
          DEFAULT_CITIES.forEach(([sl]) => { if (!state.cities[sl]) removed[sl] = true; });
          const payload = { ...state, removed };
          const { error } = await sb.from('site_settings').upsert({ key: 'city_budgets', value: payload, updated_at: new Date().toISOString() }, { onConflict: 'key' });
          if (error) return toast(error.message, 1);
          toast('Budget tables saved. Updated Pricing page and all City pages.');
        };
      };
      draw();
    });
  }
  function renderEligibilityCards(val) {
    if (P.file !== 'programs.html') return;
    const idx = groups.findIndex(g => /eligibility/i.test(g.title));
    if (idx < 0) return;
    const grpEl = $('#gf .grp[data-g="' + idx + '"]');
    const host = grpEl && grpEl.querySelector('.gb');
    if (!host) return;
    const cloneCards = arr => arr.map(c => ({
      name: String(c.name || ''),
      duration: String(c.duration || ''),
      intakes: String(c.intakes || ''),
      eligibility: String(c.eligibility || ''),
      included: Array.isArray(c.included) ? c.included.map(x => String(x)) : String(c.included || '').split('\n').map(s => s.trim()).filter(Boolean)
    }));
    eligibilityState = {
      labels: { ...DEFAULT_ELIG_LABELS, ...((val && val.__eligibilityLabels) || {}) },
      cards: cloneCards(Array.isArray(val && val.__eligibilityCards) ? val.__eligibilityCards : DEFAULT_ELIG_CARDS)
    };
    let box = host.querySelector('#eligibility-cards-box');
    if (!box) {
      box = document.createElement('div');
      box.id = 'eligibility-cards-box';
      box.style.cssText = 'border-top:1px solid #e2e8f0;padding-top:14px;margin-top:6px;min-width:0;max-width:100%';
      host.appendChild(box);
    }
    const markDirty = () => {
      unsaved = true;
      $('#sv').textContent = 'Unsaved changes';
      status();
      pushSplitPreview();
    };
    const draw = () => {
      const cntEl = grpEl.querySelector('.pill-cnt');
      if (cntEl) cntEl.textContent = `${groups[idx].items.length} fields · ${eligibilityState.cards.length} ${eligibilityState.cards.length === 1 ? 'card' : 'cards'}`;
      box.innerHTML = `
        <div class="bar" style="margin-bottom:8px">
          <b style="flex:1">Duration &amp; Eligibility Cards (${eligibilityState.cards.length})</b>
          <button type="button" data-ec-reset="1">Reset defaults</button>
          <button type="button" class="p" data-ec-add="1">+ Add card</button>
        </div>
        <details style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 14px;background:#f8fafc;margin-bottom:12px">
          <summary style="cursor:pointer;font-weight:700;font-size:13px">Row labels &amp; included heading</summary>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin-top:10px">
            <label>Duration label<input type="text" id="elig_lbl_duration" data-ec-lbl="duration" value="${esc(eligibilityState.labels.duration)}"></label>
            <label>Intake months label<input type="text" id="elig_lbl_intakes" data-ec-lbl="intakes" value="${esc(eligibilityState.labels.intakes)}"></label>
            <label>Eligibility label<input type="text" id="elig_lbl_eligibility" data-ec-lbl="eligibility" value="${esc(eligibilityState.labels.eligibility)}"></label>
            <label>Included heading<input type="text" id="elig_lbl_included" data-ec-lbl="included" value="${esc(eligibilityState.labels.included)}"></label>
          </div>
        </details>
        <div style="display:grid;gap:12px">
          ${eligibilityState.cards.map((c, ci) => `
            <div data-ec-card="${ci}" style="border:1px solid #e2e8f0;border-radius:10px;padding:12px 14px;background:#fff">
              <div class="bar" style="margin-bottom:8px">
                <b style="flex:1">Card ${ci + 1}${c.name ? ': ' + esc(c.name) : ''}</b>
                ${ci > 0 ? `<button type="button" data-ec-up="${ci}" style="padding:4px 9px;font-size:12px">Move up</button>` : ''}
                ${ci < eligibilityState.cards.length - 1 ? `<button type="button" data-ec-dn="${ci}" style="padding:4px 9px;font-size:12px">Move down</button>` : ''}
                <button type="button" class="d" data-ec-del="${ci}" style="padding:4px 9px;font-size:12px">Remove</button>
              </div>
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px">
                <label>Card title<input type="text" id="elig_card_${ci}_name" data-ec-i="${ci}" data-ec-f="name" value="${esc(c.name)}"></label>
                <label>Duration<input type="text" id="elig_card_${ci}_duration" data-ec-i="${ci}" data-ec-f="duration" value="${esc(c.duration)}"></label>
                <label>Intake months<input type="text" id="elig_card_${ci}_intakes" data-ec-i="${ci}" data-ec-f="intakes" value="${esc(c.intakes)}"></label>
                <label>Eligibility<input type="text" id="elig_card_${ci}_eligibility" data-ec-i="${ci}" data-ec-f="eligibility" value="${esc(c.eligibility)}"></label>
              </div>
              <label style="display:block;margin-top:10px">What's included <small>(one per line)</small>
                <textarea id="elig_card_${ci}_included" rows="3" data-ec-i="${ci}" data-ec-f="included">${esc(c.included.join('\n'))}</textarea>
              </label>
            </div>
          `).join('') || '<p class="muted">No cards yet. Click <b>+ Add card</b> to create one.</p>'}
        </div>`;
    };
    box.oninput = e => {
      const t = e.target;
      if (t.dataset.ecLbl) {
        eligibilityState.labels[t.dataset.ecLbl] = t.value;
        return;
      }
      if (t.dataset.ecI !== undefined && t.dataset.ecF) {
        const c = eligibilityState.cards[Number(t.dataset.ecI)];
        if (!c) return;
        const f = t.dataset.ecF;
        if (f === 'included') {
          c.included = t.value.split('\n').map(s => s.trim()).filter(Boolean);
        } else {
          c[f] = t.value;
          if (f === 'name') {
            const titleEl = t.closest('[data-ec-card]') && t.closest('[data-ec-card]').querySelector('.bar b');
            if (titleEl) titleEl.textContent = `Card ${Number(t.dataset.ecI) + 1}${t.value.trim() ? ': ' + t.value.trim() : ''}`;
          }
        }
      }
    };
    box.onclick = e => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.ecAdd) {
        eligibilityState.cards.push({ name: 'New Internship Track', duration: '', intakes: '', eligibility: '', included: [] });
        draw(); markDirty(); return;
      }
      if (b.dataset.ecReset) {
        if (!confirm('Reset all Eligibility and Duration cards back to the built-in defaults?')) return;
        eligibilityState = { labels: { ...DEFAULT_ELIG_LABELS }, cards: cloneCards(DEFAULT_ELIG_CARDS) };
        draw(); markDirty(); return;
      }
      if (b.dataset.ecDel !== undefined) {
        const i = Number(b.dataset.ecDel);
        if (!confirm(`Remove "${eligibilityState.cards[i].name || 'this card'}"?`)) return;
        eligibilityState.cards.splice(i, 1);
        draw(); markDirty(); return;
      }
      if (b.dataset.ecUp !== undefined) {
        const i = Number(b.dataset.ecUp);
        if (i > 0) {
          [eligibilityState.cards[i - 1], eligibilityState.cards[i]] = [eligibilityState.cards[i], eligibilityState.cards[i - 1]];
          draw(); markDirty();
        }
        return;
      }
      if (b.dataset.ecDn !== undefined) {
        const i = Number(b.dataset.ecDn);
        if (i < eligibilityState.cards.length - 1) {
          [eligibilityState.cards[i], eligibilityState.cards[i + 1]] = [eligibilityState.cards[i + 1], eligibilityState.cards[i]];
          draw(); markDirty();
        }
      }
    };
    draw();
  }
  async function hints() {
    if (P.auto) return;
    origHints = {};
    let doc = null;
    try {

      const res = await fetch('../' + P.file, { cache: 'no-store' });
      if (res.ok) doc = new DOMParser().parseFromString(await res.text(), 'text/html');
      if (!doc) throw new Error('page not found');
      P.fields.forEach(([key, type, selector]) => {
        const el = key !== '@group' && selector && doc.querySelector(selector), box = $('#f_' + key);
        if (!el || !box) return;
        const now = type === 'link' ? el.getAttribute('href') : type === 'poster' ? el.getAttribute('poster') : type === 'image' ? el.getAttribute('src')
          : type === 'video' ? (el.querySelector('source') || {}).getAttribute && el.querySelector('source').getAttribute('src')
          : type === 'after' ? (el.nextSibling || {}).textContent : (type === 'spans' || type === 'bullets') ? [...el.children].map(c => c.textContent).join('\n') : el.textContent;
        const text = (now || '').trim();
        box.placeholder = text;
        if (!box.value && text) {
          box.value = text;
          origHints[key] = text;
        }
      });
      status();

    } catch (e) { /* hints are optional */ }
    const defs = P.defaults || {};
    P.fields.forEach(([key, type, selector]) => {
      if (key === '@group') return;
      const box = $('#f_' + key);
      if (!box) return;
      let text = '';
      try {
        const el = doc && selector && doc.querySelector(selector);
        if (el) {
          const now = type === 'link' ? el.getAttribute('href') : type === 'poster' ? el.getAttribute('poster') : type === 'image' ? el.getAttribute('src')
            : type === 'video' ? (el.querySelector('source') || {}).getAttribute && el.querySelector('source').getAttribute('src')
            : type === 'after' ? (el.nextSibling || {}).textContent : type === 'spans' ? [...el.children].map(c => c.textContent).join('\n') : el.textContent;
          text = (now || '').trim();
        }
      } catch (e) { /* ignore selector errors */ }
      if (!text && defs[key]) text = String(defs[key]).trim();
      if (!text) return;
      box.placeholder = text;
      if (!box.value) {
        box.value = text;
        origHints[key] = text;
      }
    });
    status();
  }
  function status() {
    const dirty = !same(current(), liveV);
    $('#bd').textContent = dirty ? 'UNPUBLISHED CHANGES' : 'PUBLISHED';
    $('#bd').className = 'badge' + (dirty ? ' warn' : '');
  }
  function history() {
    $('#htab').textContent = `Version History (${versions.length})`;
    $('#vh').innerHTML = `<div class="card"><h2>Version history</h2>${versions.length ? `<table><thead><tr><th>Published</th><th>Note</th><th></th></tr></thead><tbody>${versions.map((v, i) => `<tr><td>${esc(new Date(v.created_at).toLocaleString())}</td><td>${esc(v.note || '')}</td><td><button data-r="${i}">Restore into editor</button></td></tr>`).join('')}</tbody></table>` : '<p class="muted">Nothing published yet. Each time you click Publish Live, a version is saved here so you can go back.</p>'}</div>`;
  }
  const saveDraft = async () => {
    const { error } = await sb.from('site_drafts').upsert({ key: P.key, value: current(), updated_at: new Date().toISOString() });
    if (error) { toast(error.message, 1); return false; }
    unsaved = false; $('#sv').textContent = 'Draft saved just now'; return true;
  };
  renderSections((draft.data && draft.data.value) || liveV);
  history();

  const gf = $('#gf');
  const pushSplitPreview = () => {
    const pane = $('#spv-pane'), ifr = $('#spv-if');
    if (pane && !pane.hidden && ifr && ifr.contentWindow) {
      ifr.contentWindow.postMessage({ type: 'ia-preview', key: P.key, value: current() }, location.origin);
    }
  };
  gf.oninput = gf.onchange = e => {
    if (e.target && e.target.matches('input,textarea,select')) e.target.classList.add('dirty');
    unsaved = true; $('#sv').textContent = 'Unsaved changes'; status(); pushSplitPreview();
  };
  $('#spv').onclick = () => {
    const pane = $('#spv-pane'), ifr = $('#spv-if'), wrap = $('#edwrap');
    const open = pane.hidden;
    pane.hidden = !open;
    wrap.classList.toggle('split-ed', open);
    $('#spv').classList.toggle('p', open);
    if (open) {
      if (!ifr.src) { ifr.src = `../${P.file}?ia-preview=1`; ifr.onload = pushSplitPreview; }
      else pushSplitPreview();
    }
  };
  $('#spv-x').onclick = () => $('#spv').click();
  gf.onsubmit = e => e.preventDefault();
  gf.onclick = e => {
    const t = e.target, sec = t.closest('.grp');
    if (t.dataset.tg !== undefined) { const b = sec.querySelector('.gb'); b.hidden = !b.hidden; t.textContent = b.hidden ? 'Open' : 'Close'; return; }
    if (t.dataset.del !== undefined) { P.removed[t.dataset.del] = !P.removed[t.dataset.del]; t.closest('.fi').classList.toggle('rm', !!P.removed[t.dataset.del]); t.textContent = P.removed[t.dataset.del] ? 'Restore' : 'Remove'; unsaved = true; status(); return; }
    if (t.dataset.eye !== undefined) { const g = groups[t.dataset.eye]; hidden[g.title] = !hidden[g.title]; t.classList.toggle('off', !!hidden[g.title]); t.textContent = hidden[g.title] ? 'Hidden on website' : 'Visible on website'; unsaved = true; status(); return; }
    const gh = t.closest('.gh');
    if (gh && !t.closest('button') && sec) { const btn = gh.querySelector('[data-tg], [data-dctg], [data-btg]'); if (btn) btn.click(); }
  };
  $('#gs').oninput = e => { const q = e.target.value.trim().toLowerCase(); gf.querySelectorAll('.grp').forEach(sec => { sec.hidden = !!q && !sec.textContent.toLowerCase().includes(q); }); };
  $('#ex').onclick = () => gf.querySelectorAll('.gb').forEach(b => { b.hidden = false; });
  $('#co').onclick = () => gf.querySelectorAll('.gb').forEach(b => { b.hidden = true; });
  main.querySelector('.edtabs').onclick = e => { const v = e.target.dataset.v; if (!v) return; main.querySelectorAll('[data-v]').forEach(b => b.classList.toggle('on', b.dataset.v === v)); $('#vs').hidden = v !== 's'; $('#vh').hidden = v !== 'h'; };
  $('#sd').onclick = async () => { if (await saveDraft()) toast('Draft saved'); };
  $('#pb').onclick = async () => {
    if (!confirm('Publish these changes to the live website?')) return;
    const value = current();
    if (!(await saveDraft())) return;
    const e1 = (await sb.from('site_settings').upsert({ key: P.key, value, updated_at: new Date().toISOString() })).error;
    if (e1) return toast(e1.message, 1);
    const ins = await sb.from('content_versions').insert({ key: P.key, value, note: 'Published' }).select().single();
    if (ins.data) { versions.unshift(ins.data); history(); }
    Object.keys(liveV).forEach(k => delete liveV[k]); Object.assign(liveV, JSON.parse(JSON.stringify(value)));
    status(); toast('Published. Visitors will see it within about a minute.');
  };
  $('#vh').onclick = e => {
    if (e.target.dataset.r === undefined) return;
    renderSections(versions[e.target.dataset.r].value || {}); unsaved = true; $('#sv').textContent = 'Version restored. Save Draft or Publish Live to keep it.';
    main.querySelector('[data-v="s"]').click();
  };
  $('#pv').onclick = () => {
    const m = document.createElement('div');
    m.className = 'modal';
    m.innerHTML = `<div class="mb"><b>Preview of unpublished changes (nothing here is live)</b><button id="px">Close</button></div><iframe src="../${P.file}?ia-preview=1"></iframe>`;
    document.body.append(m);
    const f = m.querySelector('iframe');
    f.onload = () => f.contentWindow.postMessage({ type: 'ia-preview', key: P.key, value: current() }, location.origin);
    $('#px').onclick = () => m.remove();
  };
}

/* ---------- content tables ---------- */
async function loadBuiltInFaqs() {
  try {
    const res = await fetch('../faqs.html');
    if (!res.ok) return [];
    const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
    const titleMap = { 'GETTING STARTED': 'Getting Started', 'INTERNSHIPS': 'Internships', 'FIELDS & DEPARTMENTS': 'Fields & Departments', 'FEES': 'Fees', 'VISA AND STAY': 'Visa and Stay', 'FOR PARENTS': 'For Parents' };
    const out = [];
    let sort = 1;
    doc.querySelectorAll('.faq-section').forEach(sec => {
      const rawCat = (sec.querySelector('h2') || {}).textContent || 'General';
      const cat = titleMap[rawCat.trim().toUpperCase()] || rawCat.trim();
      sec.querySelectorAll('.faq-item').forEach(item => {
        const q = (item.querySelector('.faq-question') || {}).textContent || '';
        const a = (item.querySelector('.faq-answer') || {}).textContent || '';
        if (q.trim()) out.push({ category: cat, question: q.trim(), answer: a.trim(), sort: sort++, published: true, _builtIn: true });
      });
    });
    return out;
  } catch (e) { return []; }
}
async function loadTestimonialPosters() {
  const { data } = await sb.from('site_settings').select('value').eq('key', 'testimonial_posters').maybeSingle();
  return (data && data.value) || {};
}
async function saveTestimonialPosters(rows, posters) {
  const map = await loadTestimonialPosters();
  rows.forEach((r, i) => {
    if (!r) return;
    const p = posters[i];
    const key = r.id != null ? String(r.id) : r.name;
    if (p) map[key] = p;
    else delete map[key];
  });
  await sb.from('site_settings').upsert({ key: 'testimonial_posters', value: map, updated_at: new Date().toISOString() }, { onConflict: 'key' });
}
async function insertTestimonialsWithPosterFallback(rows) {
  const { error } = await sb.from('testimonials').insert(rows).select();
  if (!error) return null;
  if (!error.message.includes('poster_url')) return error;
  const stripped = rows.map(({ poster_url, ...r }) => r);
  const res = await sb.from('testimonials').insert(stripped).select();
  if (res.error) return res.error;
  await saveTestimonialPosters(res.data || stripped, rows.map(r => r.poster_url));
  return null;
}
async function importTestimonials() {
  const { data: have, error: e1 } = await sb.from('testimonials').select('name');
  if (e1) return toast(e1.message, 1);
  if (have && have.length) return toast('Testimonials already exist in the CMS.');
  const error = await insertTestimonialsWithPosterFallback(BUILTIN_TESTIMONIALS);
  if (error) return toast(error.message, 1);
  toast('Imported 3 sample testimonials.');
  list('testimonials');
}
async function importFaqs() {
  const builtIn = await loadBuiltInFaqs();
  if (!builtIn.length) return toast('Could not read existing FAQs from faqs.html.', 1);
  const { data: have, error: e1 } = await sb.from('faqs').select('question');
  if (e1) return toast(e1.message, 1);
  const known = new Set((have || []).map(r => String(r.question || '').trim().toLowerCase()));
  const rows = builtIn.filter(x => !known.has(x.question.toLowerCase())).map(({ _builtIn, ...r }) => r);
  if (rows.length) {
    const { error } = await sb.from('faqs').insert(rows);
    if (error) return toast(error.message, 1);
  }
  await sb.from('site_settings').upsert({ key: 'faqs_mode', value: { cms: true } }, { onConflict: 'key' });
  toast(`Imported ${rows.length} FAQs. You can now edit, reorder or delete any FAQ.`);
  list('faqs');
}
async function list(k) {
  const s = S[k], main = $('#main');
  const { data, error } = await sb.from(s.table).select('*').order(s.order, { ascending: !!s.asc });
  if (error) return toast(error.message, 1);
  let rows = data || [];
  if (k === 'testimonials') {
    const posters = await loadTestimonialPosters();
    rows = rows.length
      ? rows.map(r => ({ ...r, poster_url: r.poster_url || posters[String(r.id)] || posters[r.name] || '' }))
      : BUILTIN_TESTIMONIALS.map(x => ({ ...x, _builtIn: true }));
  }
  if (k === 'faqs') {
    const builtIn = await loadBuiltInFaqs();
    const known = new Set(rows.map(r => String(r.question || '').trim().toLowerCase()));
    rows = [...rows, ...builtIn.filter(x => !known.has(x.question.toLowerCase()))];
  }
  const hasPg = k === 'region_countries' || k === 'destinations' || k === 'cities';
  const rowPg = r => k === 'cities' ? 'city.html' : countryPageFile(r);
  const impLabel = s.import === 'internships' ? 'Import existing internships' : s.import === 'regions' ? 'Import current countries' : s.import === 'faqs' ? 'Import existing FAQs' : s.import === 'testimonials' ? 'Import sample cards' : 'Import from site-config.js';
  main.innerHTML = `<div class="card"><div class="bar"><h2>${s.label}</h2><span class="sp"></span>${k === 'cities' ? '<button type="button" id="cpg">Edit city page (all cities)</button>' : ''}${k === 'faqs' ? '<button type="button" id="fpg">Edit FAQs page</button><button type="button" id="fcatadd">+ Add category</button><button type="button" id="fcatren">Edit category</button>' : ''}${s.import ? `<button id="imp">${impLabel}</button>` : ''}<button class="p" id="new">+ New</button></div>
    ${rows.length ? `<input id="list-search" type="search" placeholder="Search ${esc(s.label.toLowerCase())}..." style="margin-bottom:12px">` : ''}
    <table><thead><tr>${s.cols.map(c => `<th>${lab(c)}</th>`).join('')}${hasPg ? '<th>Page</th>' : ''}</tr></thead><tbody>${rows.map((r, i) => { const pg = hasPg ? rowPg(r) : null; return `<tr data-i="${i}">${s.cols.map(c => `<td>${cell(r[c])}${c === 'category' && r._builtIn ? ' <small class="muted">(built-in)</small>' : ''}</td>`).join('')}${hasPg ? `<td>${pg ? `<button type="button" data-pg="${esc(pg)}">Edit page</button>` : ''}</td>` : ''}</tr>`; }).join('') || `<tr><td colspan="${s.cols.length + (hasPg ? 1 : 0)}" class="muted">Nothing here yet.</td></tr>`}</tbody></table></div>`;
  if ($('#list-search')) $('#list-search').oninput = e => {
    const q = e.target.value.trim().toLowerCase();
    main.querySelectorAll('tbody tr[data-i]').forEach(tr => { tr.hidden = !!q && !tr.textContent.toLowerCase().includes(q); });
  };
  $('#new').onclick = () => edit(k, null);
  if ($('#fcatadd')) $('#fcatadd').onclick = () => {
    const name = (prompt('New FAQ category name:') || '').trim();
    if (!name) return;
    edit('faqs', null, { category: name, published: true });
  };
  if ($('#fcatren')) $('#fcatren').onclick = async () => {
    const cats = [...new Set(rows.map(r => r.category).filter(Boolean))];
    if (!cats.length) return toast('No categories yet.', 1);
    const oldName = (prompt('Which category do you want to rename?\n\nAvailable: ' + cats.join(', '), cats[0]) || '').trim();
    if (!oldName || !cats.includes(oldName)) return oldName ? toast('Category not found.', 1) : null;
    const newName = (prompt('New name for "' + oldName + '":', oldName) || '').trim();
    if (!newName || newName === oldName) return;
    const builtInToMove = rows.filter(r => r._builtIn && r.category === oldName).map(({ _builtIn, ...r }) => ({ ...r, category: newName }));
    if (builtInToMove.length) {
      const { error: ei } = await sb.from('faqs').insert(builtInToMove);
      if (ei) return toast(ei.message, 1);
    }
    const { error } = await sb.from('faqs').update({ category: newName }).eq('category', oldName);
    if (error) return toast(error.message, 1);
    toast(`Renamed "${oldName}" to "${newName}".`);
    list('faqs');
  };
  if ($('#cpg')) $('#cpg').onclick = () => { backTo = k; pageEditor('auto:city.html'); };
  if ($('#fpg')) $('#fpg').onclick = () => { backTo = k; pageEditor('auto:faqs.html'); };
  main.querySelector('tbody').onclick = e => {
    const pgBtn = e.target.closest('button[data-pg]');
    if (pgBtn) { e.stopPropagation(); backTo = k; return pageEditor('auto:' + pgBtn.dataset.pg); }
    const tr = e.target.closest('tr[data-i]');
    if (!tr) return;
    const item = rows[tr.dataset.i];
    if (item && item._builtIn) { const { _builtIn, ...preset } = item; return edit(k, null, preset); }
    edit(k, item);
  };
  if (s.import) $('#imp').onclick = s.import === 'internships' ? importInternships : s.import === 'regions' ? importRegions : s.import === 'faqs' ? importFaqs : s.import === 'testimonials' ? importTestimonials : importConfig;
  if (k === 'internships') renderInternshipCompaniesSection(rows);
}

async function renderInternshipCompaniesSection(internshipRows) {
  const main = $('#main');
  if (!main) return;
  let host = $('#company-profiles-section');
  if (!host) {
    host = document.createElement('div');
    host.id = 'company-profiles-section';
    host.className = 'card';
    main.appendChild(host);
  }
  host.innerHTML = '<div class="bar"><h2>Company Details <small class="muted" style="font-weight:500">(View Details Pop-up)</small></h2></div><p class="muted">Loading company profiles...</p>';

  const [{ data: cpRow }, { data: extraRow }] = await Promise.all([
    sb.from('site_settings').select('value').eq('key', 'company_profiles').maybeSingle(),
    sb.from('site_settings').select('value').eq('key', 'internship_company_details').maybeSingle()
  ]);

  let profiles = Array.isArray(cpRow && cpRow.value) ? [...cpRow.value] : [];
  const extraMap = (extraRow && extraRow.value && typeof extraRow.value === 'object') ? extraRow.value : {};

  // Seed initial list from any internships that already have a company name if no saved profiles exist yet
  if (!profiles.length && Array.isArray(internshipRows)) {
    const seen = new Set();
    internshipRows.forEach(r => {
      const name = String(r.company || '').trim();
      if (!name || seen.has(name.toLowerCase())) return;
      seen.add(name.toLowerCase());
      const key = String(r.title || '').trim().toLowerCase() + '|' + String(r.city || '').trim().toLowerCase();
      const ex = extraMap[String(r.id)] || extraMap[key] || {};
      profiles.push({
        id: 'cp-' + Date.now() + '-' + profiles.length,
        company: name,
        company_overview: r.company_overview || ex.company_overview || '',
        company_location: r.company_location || ex.company_location || '',
        company_email: r.company_email || ex.company_email || ''
      });
    });
  }

  const saveProfiles = async () => {
    const { error } = await sb.from('site_settings').upsert({
      key: 'company_profiles',
      value: profiles,
      updated_at: new Date().toISOString()
    }, { onConflict: 'key' });
    return error;
  };

  const applyToInternship = async (internshipId, cp) => {
    const row = (internshipRows || []).find(r => String(r.id) === String(internshipId));
    if (!row) return null;
    const payload = {
      company: cp.company,
      company_overview: cp.company_overview || null,
      company_location: cp.company_location || null,
      company_email: cp.company_email || null
    };
    let { error } = await sb.from('internships').update(payload).eq('id', row.id);
    if (error && /company_(overview|location|email)/i.test(error.message)) {
      const r2 = await sb.from('internships').update({ company: cp.company }).eq('id', row.id);
      error = r2.error;
      if (!error) {
        const nextMap = { ...extraMap };
        const meta = { company_overview: cp.company_overview, company_location: cp.company_location, company_email: cp.company_email };
        nextMap[String(row.id)] = meta;
        nextMap[String(row.title || '').trim().toLowerCase() + '|' + String(row.city || '').trim().toLowerCase()] = meta;
        await sb.from('site_settings').upsert({ key: 'internship_company_details', value: nextMap, updated_at: new Date().toISOString() }, { onConflict: 'key' });
      }
    }
    return error;
  };

  let editingIdx = null;
  const draw = () => {
    if (editingIdx !== null) {
      const cur = profiles[editingIdx] || { company: '', company_overview: '', company_location: '', company_email: '' };
      const isNew = editingIdx === -1;
      host.innerHTML = `
        <div class="bar">
          <h2>${isNew ? 'Add' : 'Edit'} Company Details</h2>
          <span class="sp"></span>
          <button type="button" id="cp-cancel">Back to list</button>
        </div>
        <form id="cp-form">
          <label>Company Name *<input type="text" id="cp-name" required value="${esc(cur.company)}"></label>
          <label>Company Overview (what is the business of this company)<textarea id="cp-overview" rows="3">${esc(cur.company_overview)}</textarea></label>
          <label>Exact Company Location<input type="text" id="cp-location" value="${esc(cur.company_location)}"></label>
          <label>Company Email (Demo)<input type="email" id="cp-email" value="${esc(cur.company_email)}"></label>
          <label>Assign to Internship <small>(optional — updates that card's View details pop-up)</small>
            <select id="cp-link">
              <option value="">-- Save as company profile only --</option>
              ${(internshipRows || []).map(r => `<option value="${esc(r.id)}"${String(r.company || '').trim().toLowerCase() === String(cur.company || '').trim().toLowerCase() && cur.company ? ' selected' : ''}>${esc(r.title)} (${esc(r.city)})</option>`).join('')}
            </select>
          </label>
          <div class="bar">
            <button type="submit" class="p">Save Company Details</button>
            <button type="button" id="cp-cancel2">Cancel</button>
          </div>
        </form>`;
      const cancel = () => { editingIdx = null; draw(); };
      host.querySelector('#cp-cancel').onclick = cancel;
      host.querySelector('#cp-cancel2').onclick = cancel;
      host.querySelector('#cp-form').onsubmit = async e => {
        e.preventDefault();
        const entry = {
          id: cur.id || ('cp-' + Date.now()),
          company: host.querySelector('#cp-name').value.trim(),
          company_overview: host.querySelector('#cp-overview').value.trim(),
          company_location: host.querySelector('#cp-location').value.trim(),
          company_email: host.querySelector('#cp-email').value.trim()
        };
        if (isNew) profiles.push(entry);
        else profiles[editingIdx] = entry;
        const err = await saveProfiles();
        if (err) return toast(err.message, 1);
        const linkId = host.querySelector('#cp-link').value;
        if (linkId) {
          const e2 = await applyToInternship(linkId, entry);
          if (e2) return toast(e2.message, 1);
        }
        toast('Company details saved.');
        editingIdx = null;
        if (linkId) return list('internships');
        draw();
      };
      return;
    }

    host.innerHTML = `
      <div class="bar">
        <h2>Company Details <small class="muted" style="font-weight:500">(View Details Pop-up)</small></h2>
        <span class="sp"></span>
        <button type="button" class="p" id="cp-add">+ Add Company</button>
      </div>
      <p class="muted" style="margin:0 0 12px">Add, edit, or delete company information shown in the <b>View details</b> pop-up. Profiles automatically match internships with the same Company Name or can be assigned directly.</p>
      <table>
        <thead><tr><th>Company Name</th><th class="hide-s">Overview</th><th class="hide-s">Location</th><th>Email (Demo)</th><th>Actions</th></tr></thead>
        <tbody>
          ${profiles.length ? profiles.map((p, idx) => `
            <tr>
              <td><b>${esc(p.company)}</b></td>
              <td class="hide-s">${esc(String(p.company_overview || '').slice(0, 65))}${String(p.company_overview || '').length > 65 ? '...' : ''}</td>
              <td class="hide-s">${esc(p.company_location || '-')}</td>
              <td>${esc(p.company_email || '-')}</td>
              <td style="white-space:nowrap">
                <button type="button" data-cp-edit="${idx}" style="padding:5px 10px;font-size:12px">Edit</button>
                <button type="button" class="d" data-cp-del="${idx}" style="padding:5px 10px;font-size:12px">Delete</button>
              </td>
            </tr>`).join('') : '<tr><td colspan="5" class="muted">No company details added yet. Click "+ Add Company" to create one.</td></tr>'}
        </tbody>
      </table>`;

    host.querySelector('#cp-add').onclick = () => { editingIdx = -1; draw(); };
    host.onclick = async e => {
      const ed = e.target.closest('[data-cp-edit]');
      if (ed) { editingIdx = Number(ed.dataset.cpEdit); draw(); return; }
      const del = e.target.closest('[data-cp-del]');
      if (del) {
        const i = Number(del.dataset.cpDel);
        const item = profiles[i];
        if (!item || !confirm(`Delete company details for "${item.company}"?`)) return;
        profiles.splice(i, 1);
        const err = await saveProfiles();
        if (err) return toast(err.message, 1);
        toast('Company details deleted.');
        draw();
      }
    };
  };

  draw();
}
function edit(k, row, preset) {
  const s = S[k];
  const pgFile = k === 'cities' ? 'city.html' : (k === 'region_countries' || k === 'destinations') ? countryPageFile(row || preset) : null;
  $('#main').innerHTML = `<form class="card" id="ef"><div class="bar"><h2>${row ? 'Edit' : 'New'} - ${s.label}</h2><span class="sp"></span>${pgFile ? `<button type="button" id="epg">${k === 'cities' ? 'Edit city page' : 'Edit country page'}</button>` : ''}</div>${s.f.map(f => field(f, row ? (f[0] === 'closed_message' ? (row[f[0]] || NO_VAC) : row[f[0]]) : (f[0] === 'closed_message' ? NO_VAC : f[0] === 'published' ? (k === 'regions' || k === 'region_countries' || k === 'cities') : f[0] === 'demo' || f[0] === 'closed' ? true : ''), row && s.pkText && f[0] === s.pk)).join('')}
    <div class="bar"><button class="p">Save</button><button type="button" id="bk">Cancel</button><span class="sp"></span>${row ? '<button type="button" class="d" id="del">Delete</button>' : ''}</div>
    ${k === 'internships' ? '<p class="muted">Tick "published" to show it on the website. Set Status to closed to show the No live vacancies box on this internship (edit its text above if you want different wording); set it back to open to reopen it. Vacancy numbers must be confirmed with the employer; leave blank if unknown.</p>' : k === 'testimonials' ? '<p class="muted">Tick "published" and click Save to show this testimonial card on the website immediately. Upload or paste a Video thumbnail / cover image and Video file, or leave defaults.</p>' : ''}</form><div id="subcities"></div>`;
  $('#bk').onclick = () => done(k);
  if ($('#epg')) $('#epg').onclick = () => { if (!backTo) backTo = k; pageEditor('auto:' + pgFile); };
  wireUploads();
  if (!row && preset) Object.entries(preset).forEach(([key, v]) => { const e = $('#f_' + key); if (e) { if (e.type === 'checkbox') e.checked = !!v; else e.value = v; } });
  if ((k === 'region_countries' || k === 'destinations') && row && row.name) {
    sb.from('cities').select('*').order('sort', { ascending: true }).then(({ data: dbCities }) => {
      const box = $('#subcities'); if (!box) return;
      const list = mergedCitiesFor(row.name, dbCities || []);
      box.innerHTML = `<div class="card" style="margin-top:16px"><div class="bar"><h2>Cities in ${esc(row.name)}</h2><span class="sp"></span><button type="button" id="scpg">Edit city page (all cities)</button><button type="button" class="p" id="scadd">+ Add city</button></div>
        ${list.length ? list.map(x => `<div style="display:flex;gap:10px;align-items:center;padding:8px 0;border-top:1px solid #e2e8f0"><span style="flex:1"><b>${esc(x.name)}</b>${x.published === false ? ' <small class="muted">(hidden)</small>' : ''}</span><button type="button" data-scpg="1">Edit city page</button><button type="button" data-sce="${esc(x.slug)}">Edit city content</button></div>`).join('') : '<p class="muted">No cities yet.</p>'}</div>`;
      $('#scpg').onclick = () => { if (!backTo) backTo = k; pageEditor('auto:city.html'); };
      $('#scadd').onclick = () => { if (!backTo) backTo = k; edit('cities', null, { name: '', country: row.name, destination_id: slug(row.destination_id || row.name), published: true }); };
      box.onclick = e => {
        const b = e.target; if (b.tagName !== 'BUTTON') return;
        if (b.dataset.scpg) { if (!backTo) backTo = k; return pageEditor('auto:city.html'); }
        if (b.dataset.sce) {
          const item = list.find(x => x.slug === b.dataset.sce);
          if (!item) return;
          if (!backTo) backTo = k;
          item._builtIn ? edit('cities', null, { slug: item.slug, name: item.name, destination_id: item.destination_id, country: item.country, description: item.description, image: item.image, sort: item.sort, published: true }) : edit('cities', item);
        }
      };
    });
  }
  function renderHomeTestimonials() {
    if (P.key !== 'home') return;
    const idx = groups.findIndex(g => /testimonials/i.test(g.title));
    if (idx < 0) return;
    const host = $('#gf .grp[data-g="' + idx + '"] .gb');
    if (!host) return;
    let box = host.querySelector('#home-testimonials-box');
    if (!box) { box = document.createElement('div'); box.id = 'home-testimonials-box'; box.style.cssText = 'border-top:1px solid #e2e8f0;padding-top:14px;margin-top:4px;min-width:0;max-width:100%'; host.appendChild(box); }
    box.innerHTML = '<p class="muted">Loading testimonial cards...</p>';
    const resolveAsset = u => !u ? '../assets/images/video-poster.jpg' : /^(https?:|data:|\/|\.\.\/)/i.test(u) ? u : '../' + u;
    Promise.all([
      sb.from('testimonials').select('*').order('sort', { ascending: true }).order('id', { ascending: true }),
      loadTestimonialPosters()
    ]).then(([{ data, error }, posters]) => {
      if (error) { box.innerHTML = `<p class="muted">Could not load testimonials: ${esc(error.message)}</p>`; return; }
      const dbRows = (data || []).map(r => ({ ...r, poster_url: r.poster_url || posters[String(r.id)] || posters[r.name] || '' }));
      const list = dbRows.length ? dbRows : BUILTIN_TESTIMONIALS.map(x => ({ ...x, _builtIn: true }));
      box.innerHTML = `<div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-bottom:8px">
          <b style="flex:1">Candidate Testimonial Cards (${list.length})</b>
          ${!dbRows.length ? '<button type="button" data-htimp="1">Import 3 sample cards</button>' : ''}
          <button type="button" class="p" data-htadd="1">+ Add testimonial</button>
        </div>
        ${!dbRows.length ? '<p class="muted" style="margin:0 0 10px">Currently showing the 3 built-in sample cards on the website. Click <b>Import 3 sample cards</b> or <b>Edit</b> any card to customize its thumbnail, video, caption, rating, quote, name, role and destination.</p>' : ''}
        ${list.map((x, i) => {
          const stars = '★'.repeat(Math.min(5, Math.max(0, Math.round(x.rating ?? 5))));
          const thumb = resolveAsset(x.poster_url);
          const meta = [x.role, x.destination].filter(Boolean).join(' · ');
          return `<div style="display:flex;gap:12px;align-items:center;padding:10px 0;border-top:1px solid #f1f5f9;min-width:0;max-width:100%">
            <img src="${esc(thumb)}" alt="" style="width:72px;height:46px;object-fit:cover;border-radius:8px;border:1px solid #cbd5e1;flex-shrink:0;background:#f8fafc">
            <div style="flex:1;min-width:0">
              <div><b>${esc(x.name || 'Unnamed candidate')}</b>${meta ? ` <small class="muted">(${esc(meta)})</small>` : ''}${x.published === false ? ' <small class="muted">(hidden)</small>' : ''}${x._builtIn ? ' <small class="muted">(built-in sample)</small>' : ''}</div>
              <div style="font-size:12px;color:#ea580c">${stars} <span style="color:#64748b">${esc(x.headline || '')}</span></div>
              ${x.quote ? `<small class="muted" style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(x.quote)}</small>` : ''}
            </div>
            <button type="button" data-htedit="${i}" style="flex-shrink:0">Edit</button>
          </div>`;
        }).join('')}`;
      box.onclick = async e => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.htimp) {
          const ie = await insertTestimonialsWithPosterFallback(BUILTIN_TESTIMONIALS);
          if (ie) return toast(ie.message, 1);
          toast('Imported 3 sample testimonial cards.');
          return renderHomeTestimonials();
        }
        if (!leave()) return;
        if (b.dataset.htadd) {
          backTo = 'page:home';
          return edit('testimonials', null, { headline: 'Temporary intro video', video_url: 'assets/videos/intro.mp4', poster_url: 'assets/images/video-poster.jpg', rating: 5, sort: list.length + 1, published: true });
        }
        if (b.dataset.htedit !== undefined) {
          const item = list[Number(b.dataset.htedit)];
          if (!item) return;
          backTo = 'page:home';
          if (item._builtIn) { const { _builtIn, ...preset } = item; return edit('testimonials', null, preset); }
          return edit('testimonials', item);
        }
      };
    });
  }
  function renderHomeRegions() {
    if (P.key !== 'home') return;
    const idx = groups.findIndex(g => g.title === 'Regions');
    if (idx < 0) return;
    const host = $('#gf .grp[data-g="' + idx + '"] .gb');
    if (!host) return;
    let box = host.querySelector('#home-regions-box');
    if (!box) { box = document.createElement('div'); box.id = 'home-regions-box'; box.style.cssText = 'border-top:1px solid #e2e8f0;padding-top:14px;margin-top:4px;min-width:0;max-width:100%'; host.appendChild(box); }
    box.innerHTML = '<p class="muted">Loading regions and countries...</p>';
    Promise.all([
      sb.from('regions').select('*').order('sort', { ascending: true }),
      sb.from('region_countries').select('*').order('sort', { ascending: true })
    ]).then(([r1, r2]) => {
      if (r1.error || r2.error) { box.innerHTML = `<p class="muted">${esc((r1.error || r2.error).message)}</p>`; return; }
      const regs = r1.data || [], cs = r2.data || [];
      const names = [...new Set([...regs.map(r => r.name), ...cs.map(c => c.region)])];
      const hid = ok => ok !== false ? '' : ' <small class="muted">(hidden)</small>';
      box.innerHTML = `<div class="bar" style="margin-bottom:8px">
          <b style="flex:1">Regions &amp; Countries</b>
          ${!names.length ? '<button type="button" data-hrimp="1">Import current countries</button>' : ''}
          <button type="button" data-hradd="1">+ Add region</button>
          <button type="button" class="p" data-hcadd="">+ Add country</button>
        </div>
        ${!names.length ? `<p class="muted" style="margin:0 0 10px">Use the eye button on any region or country to show or hide it on the website, or click <b>Import current countries</b> to customize region titles and add new ones.</p>
          ${BUILT_IN_REGION_COUNTRIES.map(([r, desc, list]) => `<div style="padding:10px 0;border-top:1px solid #f1f5f9">
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><b style="flex:1">${esc(r)} <small class="muted">(${list.length} countries)</small></b>${regionEyeBtnHtml({ name: r, visible: true, attr: 'data-hreye' })}</div><small class="muted" style="display:block;margin:2px 0 6px">${esc(desc)}</small>
            ${list.map(([c]) => `<div style="display:flex;gap:8px;align-items:center;padding:6px 0 6px 16px;border-top:1px solid #f8fafc">
              <span style="flex:1">${esc(c)}</span>
              ${countryEyeBtnHtml({ region: r, name: c, visible: true, attr: 'data-hceye' })}
            </div>`).join('')}
          </div>`).join('')}`
        : names.map(n => {
            const reg = regs.find(r => r.name === n);
            const rVis = reg ? reg.published !== false : true;
            const list = cs.filter(c => c.region === n);
            return `<div style="padding:10px 0;border-top:1px solid #f1f5f9">
              <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
                <b style="flex:1;opacity:${rVis ? '1' : '.62'}">${esc(n)} <small class="muted">(${list.length} ${list.length === 1 ? 'country' : 'countries'})</small>${reg ? hid(rVis) : ''}</b>
                ${regionEyeBtnHtml({ id: reg ? reg.id : '', name: n, visible: rVis, attr: 'data-hreye' })}
                ${reg ? `<button type="button" data-hre="${reg.id}">Edit region</button>` : ''}
                <button type="button" data-hcadd="${esc(n)}">+ Add country</button>
              </div>
              ${reg && reg.description ? `<small class="muted" style="display:block;margin:2px 0 6px">${esc(reg.description)}</small>` : ''}
              ${list.length ? list.map(c => { const vis = c.published !== false; return `<div style="display:flex;gap:8px;align-items:center;padding:6px 0 6px 16px;border-top:1px solid #f8fafc">
                <span style="flex:1;opacity:${vis ? '1' : '.62'}">${esc(c.name)}${hid(vis)}</span>
                ${countryEyeBtnHtml({ id: c.id, region: c.region, name: c.name, visible: vis, attr: 'data-hceye' })}
                <button type="button" data-hce="${c.id}">Edit</button>
                <button type="button" class="d" data-hcd="${c.id}">Delete</button>
              </div>`; }).join('') : '<p class="muted" style="margin:6px 0 0 16px">No countries in this region yet.</p>'}
            </div>`;
          }).join('')}`;
      box.onclick = async e => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.hreye !== undefined) {
          if (await toggleRegionVisibility(b)) return renderHomeRegions();
          return;
        }
        if (b.dataset.hceye !== undefined) {
          if (await toggleCountryVisibility(b)) return renderHomeRegions();
          return;
        }
        if (b.dataset.hrimp) { backTo = 'page:home'; return importRegions(); }
        if (b.dataset.hcd) {
          const item = cs.find(c => String(c.id) === b.dataset.hcd);
          if (!item || !confirm(`Delete "${item.name}" from ${item.region}?`)) return;
          const { error } = await sb.from('region_countries').delete().eq('id', item.id);
          if (error) return toast(error.message, 1);
          toast(`Deleted "${item.name}".`);
          return renderHomeRegions();
        }
        if (!leave()) return;
        if ((b.dataset.hradd || b.dataset.hcadd !== undefined) && !names.length) {
          try { await ensureBuiltInRegionsImported(); } catch (err) { return toast(err.message || 'Could not prepare regions.', 1); }
        }
        await loadRegionNames();
        backTo = 'page:home';
        if (b.dataset.hradd) return edit('regions', null, { published: true });
        if (b.dataset.hre) return edit('regions', regs.find(r => String(r.id) === b.dataset.hre));
        if (b.dataset.hce) return edit('region_countries', cs.find(c => String(c.id) === b.dataset.hce));
        if (b.dataset.hcadd !== undefined) return edit('region_countries', null, { region: b.dataset.hcadd || (names[0] || 'Asia'), published: true });
      };
    });
  }
  function renderBudgetTables() {
    if (P.file !== 'budget-guide.html') return;
    let sec = $('#budget-tables-grp');
    if (!sec) {
      sec = document.createElement('section');
      sec.id = 'budget-tables-grp';
      sec.className = 'grp';
      sec.innerHTML = '<div class="gh"><b>Estimated Costs by City &amp; Duration (All 3 Tables — Synced to City Pages)</b><span class="sp"></span><button type="button" data-btg="1">Close</button></div><div class="gb" id="budget-tables-body"></div>';
      const firstGrp = $('#gf .grp');
      if (firstGrp && firstGrp.nextSibling) $('#gf').insertBefore(sec, firstGrp.nextSibling);
      else $('#gf').appendChild(sec);
      sec.querySelector('[data-btg]').onclick = e => { const b = $('#budget-tables-body'); b.hidden = !b.hidden; e.target.textContent = b.hidden ? 'Open' : 'Close'; };
    }
    const host = $('#budget-tables-body');
    host.innerHTML = '<p class="muted">Loading budget tables...</p>';
    const DEFAULT_CITIES = [
      ['kuala-lumpur', 'Malaysia', 'Kuala Lumpur'], ['istanbul', 'Turkey', 'Istanbul'], ['dammam', 'Saudi Arabia', 'Dammam'],
      ['dubai', 'UAE', 'Dubai'], ['abu-dhabi', 'UAE', 'Abu Dhabi'], ['sharjah', 'UAE', 'Sharjah'], ['ajman', 'UAE', 'Ajman'],
      ['muscat', 'Oman', 'Muscat'], ['doha', 'Qatar', 'Doha'], ['kuwait-city', 'Kuwait', 'Kuwait City'],
      ['athens', 'Greece', 'Athens'], ['singapore', 'Singapore', 'Singapore'], ['berlin', 'Germany', 'Berlin'],
      ['hamburg', 'Germany', 'Hamburg'], ['toronto', 'Canada', 'Toronto'], ['miami', 'USA', 'Miami']
    ];
    const DURS = ['1 Month', '3 Months', '6 Months'];
    Promise.all([ensureCityBudgets().catch(() => {}), sb.from('site_settings').select('value').eq('key', 'city_budgets').maybeSingle()]).then(([, { data }]) => {
      const saved = (data && data.value) || {};
      const builtIn = window.InternAbroadCityBudgets || {};
      const state = {
        currencySymbol: saved.currencySymbol || '₹',
        columns: ['Country & city', 'Registration fee', 'Shared accommodation & food', 'Visa, flights & insurance*', 'Estimated total'].map((c, i) => (saved.columns && saved.columns[i]) || c),
        durations: {
          '1 Month': (saved.durations && saved.durations['1 Month']) || '1-Month Internship Budget',
          '3 Months': (saved.durations && saved.durations['3 Months']) || '3-Month Internship Budget',
          '6 Months': (saved.durations && saved.durations['6 Months']) || '6-Month Internship Budget'
        },
        cities: {}
      };
      const addCity = (sl, country, name, budgets) => {
        state.cities[sl] = {
          country: country || '',
          name: name || sl,
          budgets: DURS.map(d => {
            const found = (budgets || []).find(b => b.duration === d) || {};
            const ac = Array.isArray(found.accommodationAndFood) ? found.accommodationAndFood : [0, 0];
            const vf = Array.isArray(found.visaFlightsInsurance) ? found.visaFlightsInsurance : [0, 0];
            const tot = Array.isArray(found.total) ? found.total : [0, 0];
            return { duration: d, registrationFee: Number(found.registrationFee) || 0, accommodationAndFood: [Number(ac[0]) || 0, Number(ac[1]) || 0], visaFlightsInsurance: [Number(vf[0]) || 0, Number(vf[1]) || 0], total: [Number(tot[0]) || 0, Number(tot[1]) || 0] };
          })
        };
      };
      if (saved.cities && typeof saved.cities === 'object') {
        Object.entries(saved.cities).forEach(([sl, entry]) => { if (entry && Array.isArray(entry.budgets)) addCity(sl, entry.country, entry.name, entry.budgets); });
      }
      DEFAULT_CITIES.forEach(([sl, country, name]) => {
        if (!state.cities[sl] && !(saved.removed && saved.removed[sl])) addCity(sl, country, name, builtIn[sl]);
      });
      const normCountry = c => {
        const s = String(c || '').trim().toLowerCase();
        if (s === 'united arab emirates') return 'uae';
        if (s === 'united states' || s === 'united states of america') return 'usa';
        return s;
      };
      const groupCitiesByCountry = () => {
        const entries = Object.entries(state.cities);
        const order = [];
        const byCountry = new Map();
        entries.forEach(([sl, entry]) => {
          const ck = normCountry(entry.country);
          if (!byCountry.has(ck)) {
            byCountry.set(ck, []);
            order.push(ck);
          }
          byCountry.get(ck).push([sl, entry]);
        });
        const sorted = {};
        order.forEach(ck => byCountry.get(ck).forEach(([sl, entry]) => { sorted[sl] = entry; }));
        state.cities = sorted;
      };
      groupCitiesByCountry();
      let activeDur = '1 Month';
      const draw = (highlightSlug) => {
        const slugs = Object.keys(state.cities);
        host.innerHTML = `<div class="bar" style="margin-bottom:4px">
            <span class="muted" style="flex:1">Edits here update <b>all 3 tables on the Pricing page</b> and automatically sync to each <b>City page</b>.</span>
            <button type="button" class="p" id="bt-save">Save Budget Tables</button>
          </div>
          <details style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 14px;background:#f8fafc">
            <summary style="cursor:pointer;font-weight:700;font-size:13px">Table titles, currency &amp; column headers</summary>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;margin-top:10px">
              <label>Currency symbol<input type="text" data-bt-cur value="${esc(state.currencySymbol)}"></label>
              ${DURS.map(d => `<label>${esc(d)} table title<input type="text" data-bt-dt="${esc(d)}" value="${esc(state.durations[d])}"></label>`).join('')}
              ${state.columns.map((c, i) => `<label>Column ${i + 1} header<input type="text" data-bt-col="${i}" value="${esc(c)}"></label>`).join('')}
            </div>
          </details>
          <div class="bar" style="margin-bottom:0">
            ${DURS.map(d => `<button type="button" class="${d === activeDur ? 'p' : ''}" data-bt-tab="${esc(d)}">${esc(state.durations[d])}</button>`).join('')}
            <span class="sp"></span>
            <button type="button" id="bt-add">+ Add city row</button>
          </div>
          <div style="overflow-x:auto;border:1px solid #e2e8f0;border-radius:10px">
            <table style="min-width:920px;font-size:13px">
              <thead><tr>
                <th>Country</th><th>City</th><th>Reg. fee</th>
                <th>Accomm &amp; food (Min)</th><th>Accomm &amp; food (Max)</th>
                <th>Visa/flights (Min)</th><th>Visa/flights (Max)</th>
                <th>Total (Min)</th><th>Total (Max)</th><th></th>
              </tr></thead>
              <tbody>${slugs.map(sl => {
                const c = state.cities[sl];
                const b = c.budgets.find(x => x.duration === activeDur);
                return `<tr data-bt-row="${esc(sl)}">
                  <td><input type="text" data-bt-f="country" value="${esc(c.country)}" style="min-width:100px"></td>
                  <td><input type="text" data-bt-f="name" value="${esc(c.name)}" style="min-width:110px"></td>
                  <td><input type="number" data-bt-f="fee" value="${b.registrationFee}" style="width:90px"></td>
                  <td><input type="number" data-bt-f="ac0" value="${b.accommodationAndFood[0]}" style="width:90px"></td>
                  <td><input type="number" data-bt-f="ac1" value="${b.accommodationAndFood[1]}" style="width:90px"></td>
                  <td><input type="number" data-bt-f="vf0" value="${b.visaFlightsInsurance[0]}" style="width:90px"></td>
                  <td><input type="number" data-bt-f="vf1" value="${b.visaFlightsInsurance[1]}" style="width:90px"></td>
                  <td><input type="number" data-bt-f="tot0" value="${b.total[0]}" style="width:95px"></td>
                  <td><input type="number" data-bt-f="tot1" value="${b.total[1]}" style="width:95px"></td>
                  <td><button type="button" class="d" data-bt-del="${esc(sl)}" style="padding:6px 10px;font-size:12px">Remove</button></td>
                </tr>`;
              }).join('')}</tbody>
            </table>
          </div>`;
        host.querySelectorAll('[data-bt-tab]').forEach(btn => btn.onclick = () => { activeDur = btn.dataset.btTab; draw(); });
        host.querySelector('[data-bt-cur]').oninput = e => { state.currencySymbol = e.target.value || '₹'; };
        host.querySelectorAll('[data-bt-dt]').forEach(inp => inp.oninput = e => { state.durations[inp.dataset.btDt] = e.target.value; });
        host.querySelectorAll('[data-bt-col]').forEach(inp => inp.oninput = e => { state.columns[Number(inp.dataset.btCol)] = e.target.value; });
        host.querySelectorAll('tr[data-bt-row]').forEach(tr => {
          const sl = tr.dataset.btRow, c = state.cities[sl], b = c.budgets.find(x => x.duration === activeDur);
          tr.oninput = e => {
            const f = e.target.dataset.btF; if (!f) return;
            const v = e.target.value;
            if (f === 'country') c.country = v;
            else if (f === 'name') c.name = v;
            else {
              const n = Number(v) || 0;
              if (f === 'fee') b.registrationFee = n;
              else if (f === 'ac0') b.accommodationAndFood[0] = n;
              else if (f === 'ac1') b.accommodationAndFood[1] = n;
              else if (f === 'vf0') b.visaFlightsInsurance[0] = n;
              else if (f === 'vf1') b.visaFlightsInsurance[1] = n;
              else if (f === 'tot0') { b.total[0] = n; return; }
              else if (f === 'tot1') { b.total[1] = n; return; }
              b.total[0] = b.registrationFee + b.accommodationAndFood[0] + b.visaFlightsInsurance[0];
              b.total[1] = b.registrationFee + b.accommodationAndFood[1] + b.visaFlightsInsurance[1];
              tr.querySelector('[data-bt-f="tot0"]').value = b.total[0];
              tr.querySelector('[data-bt-f="tot1"]').value = b.total[1];
            }
          };
          const countryInp = tr.querySelector('[data-bt-f="country"]');
          if (countryInp) countryInp.onchange = () => { groupCitiesByCountry(); draw(sl); };
        });
        host.querySelectorAll('[data-bt-del]').forEach(btn => btn.onclick = () => {
          if (!confirm('Remove this city from all 3 budget tables?')) return;
          delete state.cities[btn.dataset.btDel];
          draw();
        });
        $('#bt-add').onclick = () => {
          const country = (prompt('Country name (e.g. Germany):') || '').trim();
          if (!country) return;
          const name = (prompt('City name (e.g. Munich):') || '').trim();
          if (!name) return;
          const sl = slug(name);
          if (state.cities[sl]) return toast('That city is already in the table.', 1);
          addCity(sl, country, name, []);
          groupCitiesByCountry();
          draw(sl);
        };
        if (highlightSlug) {
          const addedTr = host.querySelector(`tr[data-bt-row="${highlightSlug}"]`);
          if (addedTr) {
            addedTr.scrollIntoView({ behavior: 'smooth', block: 'center' });
            addedTr.style.background = '#FFF7ED';
            addedTr.style.boxShadow = 'inset 4px 0 0 #F97316';
            setTimeout(() => { addedTr.style.background = ''; addedTr.style.boxShadow = ''; }, 2200);
          }
        }
        $('#bt-save').onclick = async () => {
          groupCitiesByCountry();
          const removed = {};
          DEFAULT_CITIES.forEach(([sl]) => { if (!state.cities[sl]) removed[sl] = true; });
          const payload = { ...state, removed };
          const { error } = await sb.from('site_settings').upsert({ key: 'city_budgets', value: payload, updated_at: new Date().toISOString() }, { onConflict: 'key' });
          if (error) return toast(error.message, 1);
          toast('Budget tables saved. Updated Pricing page and all City pages.');
        };
      };
      draw();
    });
  }
  if (k === 'internships') {
    Promise.all([
      row ? sb.from('site_settings').select('value').eq('key', 'internship_company_details').maybeSingle() : Promise.resolve({ data: null }),
      sb.from('site_settings').select('value').eq('key', 'company_profiles').maybeSingle()
    ]).then(([extraRes, cpRes]) => {
      if (row && extraRes.data && extraRes.data.value) {
        const map = extraRes.data.value;
        const key = String(row.title || '').trim().toLowerCase() + '|' + String(row.city || '').trim().toLowerCase();
        const extra = map[String(row.id)] || map[key];
        if (extra) {
          ['company_overview', 'company_location', 'company_email', 'requirements', 'experience_required', 'certificates'].forEach(f => {
            const el = $('#f_' + f);
            if (el && !el.value && extra[f]) el.value = extra[f];
          });
        }
      }
      const profiles = Array.isArray(cpRes.data && cpRes.data.value) ? cpRes.data.value : [];
      const companyInput = $('#f_company');
      if (profiles.length && companyInput && !$('#cp-quickfill')) {
        const picker = document.createElement('label');
        picker.innerHTML = `Quick-fill from saved Company Details <select id="cp-quickfill"><option value="">-- Choose saved company --</option>${profiles.map((p, idx) => `<option value="${idx}">${esc(p.company)}</option>`).join('')}</select>`;
        companyInput.closest('label').before(picker);
        $('#cp-quickfill').onchange = e => {
          const p = profiles[Number(e.target.value)];
          if (!p) return;
          if ($('#f_company')) $('#f_company').value = p.company || '';
          if ($('#f_company_overview')) $('#f_company_overview').value = p.company_overview || '';
          if ($('#f_company_location')) $('#f_company_location').value = p.company_location || '';
          if ($('#f_company_email')) $('#f_company_email').value = p.company_email || '';
        };
      }
    });
  }
  $('#ef').onsubmit = async e => {
    e.preventDefault();
    const o = collect(s.f);
    if ('sort' in o && o.sort == null) o.sort = 0;
    if (k === 'testimonials') o.rating = o.rating == null ? 5 : Math.min(5, Math.max(1, Math.round(o.rating)));
    if (k === 'internships' && o.vacancies != null && !o.vacancies_updated) o.vacancies_updated = new Date().toISOString().slice(0, 10);
    if (k === 'cities' && !o.slug) o.slug = o.name;
    if (s.pkText) o[s.pk] = slug(o[s.pk]);
    const q = row && !s.pkText
      ? sb.from(s.table).update(o).eq(s.pk, row[s.pk])   // existing entry: the database owns the id
      : sb.from(s.table).upsert(o);
    let { data: savedRows, error } = (k === 'testimonials' || k === 'internships') ? await q.select() : await q;
    if (k === 'internships' && error && /(company_(overview|location|email)|requirements|experience_required|certificates)/i.test(error.message)) {
      const { company_overview, company_location, company_email, requirements, experience_required, certificates, ...withoutMeta } = o;
      const retry = row && !s.pkText
        ? sb.from(s.table).update(withoutMeta).eq(s.pk, row[s.pk]).select()
        : sb.from(s.table).upsert(withoutMeta).select();
      const res = await retry;
      savedRows = res.data;
      error = res.error;
      if (!error) {
        const { data: curSet } = await sb.from('site_settings').select('value').eq('key', 'internship_company_details').maybeSingle();
        const map = { ...((curSet && curSet.value) || {}) };
        const saved = (savedRows && savedRows[0]) || row || withoutMeta;
        const payload = { company_overview, company_location, company_email, requirements, experience_required, certificates };
        if (saved.id != null) map[String(saved.id)] = payload;
        map[String(saved.title || '').trim().toLowerCase() + '|' + String(saved.city || '').trim().toLowerCase()] = payload;
        await sb.from('site_settings').upsert({ key: 'internship_company_details', value: map, updated_at: new Date().toISOString() }, { onConflict: 'key' });
      }
    }
    if (k === 'testimonials' && error && error.message.includes('poster_url')) {
      const poster = o.poster_url;
      const { poster_url, ...withoutPoster } = o;
      const retry = row && !s.pkText
        ? sb.from(s.table).update(withoutPoster).eq(s.pk, row[s.pk]).select()
        : sb.from(s.table).upsert(withoutPoster).select();
      const res = await retry;
      savedRows = res.data;
      error = res.error;
      if (!error) await saveTestimonialPosters(savedRows || [row || withoutPoster], [poster]);
    }
    if (error) return toast(error.message, 1);
    if (k === 'regions' && row && row.name !== o.name) await sb.from('region_countries').update({ region: o.name }).eq('region', row.name);
    if (k === 'regions' || k === 'region_countries') await sb.from('site_settings').upsert({ key: 'regions_mode', value: { cms: true } }, { onConflict: 'key' });
    toast('Saved'); done(k);
  };
  if (row) $('#del').onclick = async () => {
    if (!confirm('Delete this entry permanently?')) return;
    const { error } = await sb.from(s.table).delete().eq(s.pk, row[s.pk]);
    if (error) return toast(error.message, 1);
    toast('Deleted'); done(k);
  };
}
function updateMediaPreview(input) {
  const box = $('#prev_' + input.id);
  if (!box) return;
  const v = input.value.trim(), t = input.dataset.media;
  if (!v) { box.innerHTML = ''; return; }
  const src = /^(https?:|data:|\/|\.\.\/)/i.test(v) ? v : '../' + v;
  box.innerHTML = t === 'video' ? `<video src="${esc(src)}" controls preload="metadata"></video>` : `<img src="${esc(src)}" alt="">`;
}
function wireUploads() {
  document.querySelectorAll('input[data-media]').forEach(inp => { inp.addEventListener('input', () => updateMediaPreview(inp)); });
  document.querySelectorAll('input[type=file][data-for]').forEach(input => input.onchange = async () => {
    const file = input.files[0];
    if (!file) return;
    toast('Uploading...');
    const name = Date.now() + '-' + file.name.replace(/[^a-zA-Z0-9.]+/g, '-');
    const { error } = await sb.storage.from('site-media').upload(name, file);
    if (error) return toast(error.message, 1);
    const target = $('#' + input.dataset.for);
    target.value = sb.storage.from('site-media').getPublicUrl(name).data.publicUrl;
    updateMediaPreview(target);
    toast('Uploaded. Now click Save.');
  });
}
(() => {
  const topBtn = document.createElement('button');
  topBtn.type = 'button'; topBtn.className = 'top-btn'; topBtn.textContent = '\u2191 Top';
  topBtn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  document.body.appendChild(topBtn);
  window.addEventListener('scroll', () => topBtn.classList.toggle('show', window.scrollY > 300), { passive: true });
  window.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
      const btn = $('#sd') || $('#ef button.p') || $('#sf button.p');
      if (btn) { e.preventDefault(); btn.click(); }
    }
  });
})();
/* ---------- Internship Fields page (internship-fields.html): add, edit, delete and reorder fields ---------- */
const FIELD_ICONS = ['fa-briefcase', 'fa-ship', 'fa-truck-fast', 'fa-earth-europe', 'fa-calculator', 'fa-chart-line', 'fa-bullhorn', 'fa-users', 'fa-headset', 'fa-laptop-code', 'fa-chart-pie', 'fa-palette', 'fa-gears', 'fa-industry', 'fa-helmet-safety', 'fa-cart-shopping', 'fa-building', 'fa-hotel', 'fa-scale-balanced', 'fa-graduation-cap', 'fa-stethoscope', 'fa-plane', 'fa-utensils', 'fa-leaf', 'fa-flask', 'fa-camera', 'fa-pen-nib', 'fa-code', 'fa-database', 'fa-handshake', 'fa-globe', 'fa-car', 'fa-bolt', 'fa-landmark', 'fa-microchip', 'fa-shield-halved'];
const FIELD_CATS = ['Business', 'Trade & Logistics', 'Marketing & Creative', 'Tech & Engineering', 'Services'];
const BUILTIN_FIELDS = [
  ['Business Administration & Management', 'Learn business operations, office administration, planning and project coordination.', 'fa-briefcase', 'Business'],
  ['Maritime & Shipping', 'Explore shipping operations, vessel management, crew coordination and maritime business.', 'fa-ship', 'Trade & Logistics'],
  ['Logistics & Supply Chain', 'Gain exposure to transportation, warehousing, inventory and supply chain operations.', 'fa-truck-fast', 'Trade & Logistics'],
  ['International Trade & Import-Export', 'Learn global trade, import-export documentation and international business operations.', 'fa-earth-europe', 'Trade & Logistics'],
  ['Finance & Accounting', 'Develop skills in bookkeeping, financial reporting, budgeting and accounting.', 'fa-calculator', 'Business'],
  ['Sales & Marketing', 'Learn sales strategies, client communication, market research and business promotion.', 'fa-chart-line', 'Marketing & Creative'],
  ['Digital Marketing', 'Explore SEO, social media marketing, online advertising and digital branding.', 'fa-bullhorn', 'Marketing & Creative'],
  ['Human Resources & Recruitment', 'Gain experience in recruitment, talent acquisition and employee management.', 'fa-users', 'Business'],
  ['Customer Service & Support', 'Develop communication, problem-solving and customer relationship skills.', 'fa-headset', 'Services'],
  ['Information Technology (IT)', 'Explore software development, website management, IT support and technology solutions.', 'fa-laptop-code', 'Tech & Engineering'],
  ['Data Analytics & Business Research', 'Learn data analysis, market research, reporting and business insights.', 'fa-chart-pie', 'Tech & Engineering'],
  ['Graphic Design & Creative Media', 'Develop creative skills in graphic design, branding and video editing.', 'fa-palette', 'Marketing & Creative'],
  ['Engineering & Technical', 'Gain exposure to engineering projects, technical operations and industrial maintenance.', 'fa-gears', 'Tech & Engineering'],
  ['Factory & Manufacturing Operations', 'Understand production processes, quality control, factory management and industrial safety.', 'fa-industry', 'Tech & Engineering'],
  ['Building Construction & Civil Engineering', 'Explore construction projects, site operations, building development and project planning.', 'fa-helmet-safety', 'Tech & Engineering'],
  ['Procurement & Purchasing', 'Learn supplier coordination, vendor management and purchasing operations.', 'fa-cart-shopping', 'Trade & Logistics'],
  ['Real Estate & Property Management', 'Gain exposure to property operations, real estate marketing and client relations.', 'fa-building', 'Services'],
  ['Hospitality & Hotel Management', 'Develop skills in hotel operations, guest relations, tourism and hospitality services.', 'fa-hotel', 'Services'],
  ['Legal & Corporate Compliance', 'Understand legal documentation, corporate administration and regulatory compliance.', 'fa-scale-balanced', 'Business']
].map(([title, description, icon, category]) => ({ title, description, icon, category, link: '', published: true }));
async function fieldsEditor() {
  const main = $('#main');
  main.innerHTML = '<div class="card"><p class="muted">Loading internship fields...</p></div>';
  if (!document.querySelector('link[href*="font-awesome"]')) {
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css'; document.head.append(l);
  }
  const { data, error } = await sb.from('site_settings').select('value').eq('key', 'internship_fields').maybeSingle();
  if (error) { main.innerHTML = `<div class="card"><p class="muted">${esc(error.message)}</p></div>`; return; }
  const saved = data && data.value && Array.isArray(data.value.items);
  let items = saved ? data.value.items.map(x => ({ ...x })) : BUILTIN_FIELDS.map(x => ({ ...x }));
  const cats = () => [...new Set([...FIELD_CATS, ...items.map(i => i.category).filter(Boolean)])];
  const iconOpts = cur => [...new Set([...FIELD_ICONS, ...(cur ? [cur] : [])])].map(ic => `<option value="${esc(ic)}"${ic === cur ? ' selected' : ''}>${esc(ic.replace('fa-', ''))}</option>`).join('');
  const mark = () => { unsaved = true; const s = $('#fl-status'); if (s) s.textContent = 'Unsaved changes'; };
  const row = (it, i) => `<div class="card fl-item" data-i="${i}" style="margin:0 0 12px;padding:14px 16px;border:1px solid #e5e7eb${it.published === false ? ';opacity:.6' : ''}">
      <div class="bar" style="margin:0 0 8px;gap:8px;flex-wrap:wrap">
        <span style="display:inline-grid;place-items:center;width:38px;height:38px;border-radius:10px;background:linear-gradient(135deg,#C2410C,#9A3412);color:#fff"><i class="fa-solid ${esc(it.icon || 'fa-briefcase')}"></i></span>
        <b style="flex:1;min-width:160px">${String(i + 1).padStart(2, '0')}. ${esc(it.title || 'New field')}</b>
        <button type="button" data-act="up" ${i === 0 ? 'disabled' : ''} title="Move up">&uarr;</button>
        <button type="button" data-act="down" ${i === items.length - 1 ? 'disabled' : ''} title="Move down">&darr;</button>
        <button type="button" data-act="del" style="color:#b91c1c">Delete</button>
      </div>
      <label>Field name *<input type="text" data-k="title" value="${esc(it.title)}" required></label>
      <label>Short description<textarea data-k="description" rows="2">${esc(it.description)}</textarea></label>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px">
        <label>Category <small>(choose or type a new one)</small><input type="text" data-k="category" list="fl-cats" value="${esc(it.category)}"></label>
        <label>Icon<select data-k="icon">${iconOpts(it.icon)}</select></label>
        <label>Button link <small>(empty = Apply page)</small><input type="text" data-k="link" value="${esc(it.link)}" placeholder="apply.html"></label>
      </div>
      <label class="chk"><input type="checkbox" data-k="published"${it.published !== false ? ' checked' : ''}> Show on website</label>
    </div>`;
  const render = () => {
    main.innerHTML = `<div class="card">
        <div class="bar"><h2>Internship Fields page</h2><span class="sp"></span><button type="button" onclick="window.open('../internship-fields.html','_blank','noopener')">View page</button><button type="button" id="fl-add">+ Add field</button><button type="button" class="p" id="fl-save">Save &amp; publish</button></div>
        <p class="muted">These fields show on the <b>Internship Fields</b> page (opened from "View all domains" on the homepage). Add, edit, delete or reorder them, then click <b>Save &amp; publish</b>. The category filter buttons on the website are made from the categories you use here. These fields also fill the <b>Specific Internship Role</b> dropdown on the Apply form (with Any first and Others last).</p>
        <p class="muted" id="fl-status">${saved ? `${items.length} fields` : 'Showing the built-in fields. Click Save & publish once to start managing them here.'}</p>
      </div>
      <datalist id="fl-cats">${cats().map(c => `<option value="${esc(c)}">`).join('')}</datalist>
      <div id="fl-list">${items.map(row).join('') || '<div class="card"><p class="muted">No fields yet. Click "+ Add field".</p></div>'}</div>
      <div class="card"><div class="bar"><button type="button" id="fl-add2">+ Add field</button><span class="sp"></span><button type="button" class="p" id="fl-save2">Save &amp; publish</button></div></div>`;
    const add = () => { items.push({ title: '', description: '', icon: 'fa-briefcase', category: '', link: '', published: true }); mark(); render(); const last = [...document.querySelectorAll('.fl-item')].pop(); if (last) { last.scrollIntoView({ behavior: 'smooth', block: 'center' }); last.querySelector('input').focus(); } };
    $('#fl-add').onclick = add; $('#fl-add2').onclick = add;
    $('#fl-save').onclick = save; $('#fl-save2').onclick = save;
    $('#fl-list').oninput = $('#fl-list').onchange = e => {
      const k = e.target.dataset.k, box = e.target.closest('.fl-item');
      if (!k || !box) return;
      const it = items[+box.dataset.i];
      it[k] = k === 'published' ? e.target.checked : e.target.value;
      if (k === 'icon') box.querySelector('.bar i').className = 'fa-solid ' + e.target.value;
      if (k === 'title') box.querySelector('.bar b').textContent = String(+box.dataset.i + 1).padStart(2, '0') + '. ' + (e.target.value || 'New field');
      if (k === 'published') box.style.opacity = e.target.checked ? '' : '.6';
      mark();
    };
    $('#fl-list').onclick = e => {
      const b = e.target.closest('button[data-act]'); if (!b) return;
      const i = +b.closest('.fl-item').dataset.i, act = b.dataset.act;
      if (act === 'del') { if (!confirm(`Delete "${items[i].title || 'this field'}"? It is removed from the website when you Save & publish.`)) return; items.splice(i, 1); }
      else { const j = act === 'up' ? i - 1 : i + 1; [items[i], items[j]] = [items[j], items[i]]; }
      mark(); render();
    };
  };
  async function save() {
    const bad = items.findIndex(it => !String(it.title || '').trim());
    if (bad > -1) { toast(`Field ${bad + 1} needs a name`, 1); return; }
    const clean = items.map(it => ({ title: it.title.trim(), description: String(it.description || '').trim(), icon: it.icon || 'fa-briefcase', category: String(it.category || '').trim(), link: String(it.link || '').trim(), published: it.published !== false }));
    const { error: e2 } = await sb.from('site_settings').upsert({ key: 'internship_fields', value: { items: clean }, updated_at: new Date().toISOString() }, { onConflict: 'key' });
    if (e2) return toast(e2.message, 1);
    unsaved = false;
    toast('Internship fields published');
    const s = $('#fl-status'); if (s) s.textContent = `${clean.length} fields saved and live`;
  }
  render();
}
async function setting(k) {
  const s = S[k];
  const { data } = await sb.from('site_settings').select('value').eq('key', s.key).maybeSingle();
  const v = { ...(s.defaults || {}), ...((data && data.value) || {}) };
  $('#main').innerHTML = `<form class="card" id="sf"><div class="bar"><h2>${s.label}</h2></div>${s.note ? `<p class="muted">${esc(s.note)}</p>` : ''}${s.f.map(f => field(f, v[f[0]])).join('')}<div class="bar"><button class="p">Save</button></div></form>`;
  wireUploads();
  $('#sf').onsubmit = async e => {
    e.preventDefault();
    const value = collect(s.f);
    const { error } = await sb.from('site_settings').upsert({ key: s.key, value, updated_at: new Date().toISOString() });
    toast(error ? error.message : 'Saved', !!error);
    const eye = document.querySelector(`#side .seye[data-eye-key="${s.key}"]`);
    if (!error && eye && 'visible' in value) paintPageEye(eye, value.visible !== false);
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
    title: x.title, department: x.department || null, city: x.city, country: x.country,
    company: x.company || null, company_overview: x.companyOverview || null,
    company_location: x.companyLocation || null, company_email: x.companyEmail || null,
    duration: x.duration || null,
    description: x.description || null, responsibilities: x.responsibilities || [], keywords: x.keywords || [],
    vacancies: Number.isInteger(x.vacancies) ? x.vacancies : null, vacancies_updated: x.vacanciesUpdated || null,
    apply_link: x.applyLink || null, demo: x.isDemo === true, published: true, status: 'open'
  }));
  const useCms = () => sb.from('site_settings').upsert({ key: 'internships_mode', value: { cms: true } }, { onConflict: 'key' });
  if (!rows.length) { await useCms(); return toast('Everything is already in the CMS. The website now shows only what is in the CMS.'); }
  let { error } = await sb.from('internships').insert(rows);
  if (error && /company_(overview|location|email)/i.test(error.message)) {
    const fallbackRows = rows.map(({ company_overview, company_location, company_email, ...rest }) => rest);
    const r2 = await sb.from('internships').insert(fallbackRows);
    error = r2.error;
    if (!error) {
      const map = {};
      rows.forEach(r => {
        if (r.company_overview || r.company_location || r.company_email) {
          map[String(r.title || '').trim().toLowerCase() + '|' + String(r.city || '').trim().toLowerCase()] = {
            company_overview: r.company_overview,
            company_location: r.company_location,
            company_email: r.company_email
          };
        }
      });
      await sb.from('site_settings').upsert({ key: 'internship_company_details', value: map, updated_at: new Date().toISOString() }, { onConflict: 'key' });
    }
  }
  if (!error) await useCms();
  toast(error ? error.message : `Imported ${rows.length} internships. The website now shows only what is in the CMS.`, !!error);
  if (!error) list('internships');
}
async function importRegions() {
  try {
    const count = await ensureBuiltInRegionsImported();
    toast(`Imported ${count} countries. The website now shows the regions from the CMS.`);
    done('region_countries');
  } catch (err) {
    toast(err.message || 'Could not import regions.', 1);
  }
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
    <table><thead><tr><th>Date</th><th>Name</th><th class="hide-s">Country / city</th><th class="hide-s">Role applied for</th><th>Status</th></tr></thead><tbody id="tb"></tbody></table></div>`;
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
  // Other uploaded documents (passport size photo, passport copy, older academic documents) are listed in the message as "<Label> file: <path>"
  const extraDocs = [...String(r.message || '').matchAll(/^(.+?) file: ([\w-]+\.[a-z0-9]+)$/gim)].map(m => ({ label: m[1].trim(), path: m[2] }));
  $('#main').innerHTML = `<div class="card"><div class="bar"><h2>${esc(r.full_name)}</h2><span class="sp"></span><button id="bk">Back</button></div>
    <dl>${Object.entries(r).filter(([k]) => !skip.includes(k)).map(([k, v]) => `<dt>${lab(k)}</dt><dd>${esc(typeof v === 'boolean' ? (v ? 'Yes' : 'No') : v)}</dd>`).join('')}</dl>
    <div class="bar" style="gap:8px;flex-wrap:wrap">${r.cv_path ? '<button id="cv">Open CV / Resume</button>' : '<span class="muted">No CV uploaded.</span>'}${extraDocs.map((d, i) => `<button type="button" data-doc="${i}">Open ${esc(d.label)}</button>`).join('')}</div>
    <form id="uf" style="margin-top:14px"><label>Status<select id="s2">${STATUSES.map(s => `<option${s === r.status ? ' selected' : ''}>${s}</option>`).join('')}</select></label>
    <label>Internal notes<textarea id="n2" rows="4">${esc(r.notes)}</textarea></label>
    <div class="bar"><button class="p">Save</button><span class="sp"></span><button type="button" class="d" id="del">Delete application</button></div></form></div>`;
  $('#bk').onclick = apps;
  if (r.cv_path) $('#cv').onclick = async () => {
    const { data, error } = await sb.storage.from('cvs').createSignedUrl(r.cv_path, 300);   // link works for 5 minutes
    error ? toast(error.message, 1) : window.open(data.signedUrl, '_blank', 'noopener');
  };
  document.querySelectorAll('[data-doc]').forEach(b => b.onclick = async () => {
    const { data, error } = await sb.storage.from('cvs').createSignedUrl(extraDocs[+b.dataset.doc].path, 300);
    error ? toast(error.message, 1) : window.open(data.signedUrl, '_blank', 'noopener');
  });
  $('#uf').onsubmit = async e => {
    e.preventDefault();
    const { error } = await sb.from('applications').update({ status: $('#s2').value, notes: $('#n2').value.trim() || null }).eq('id', r.id);
    toast(error ? error.message : 'Saved', !!error); if (!error) apps();
  };
  $('#del').onclick = async () => {
    if (!confirm('Permanently delete this application and its uploaded documents?')) return;
    const files = [r.cv_path, ...extraDocs.map(d => d.path)].filter(Boolean);
    if (files.length) await sb.storage.from('cvs').remove(files);
    const { error } = await sb.from('applications').delete().eq('id', r.id);
    toast(error ? error.message : 'Deleted', !!error); if (!error) apps();
  };
}

/* ---------- popup enquiries ---------- */
async function enquiriesList() {
  const { data, error } = await sb.from('enquiries').select('*').order('created_at', { ascending: false }).limit(500);
  if (error) return toast(error.message, 1);
  const main = $('#main');
  main.innerHTML = `<div class="card"><div class="bar"><h2>Pop-up Enquiries <span class="muted" id="cnt"></span></h2><span class="sp"></span>
    <input id="q" placeholder="Search name, email, phone" style="width:220px"><select id="st" style="width:150px"><option value="">All statuses</option>${STATUSES.map(s => `<option>${s}</option>`).join('')}</select><button id="csv">Export CSV</button></div>
    <table><thead><tr><th>Date</th><th>Name</th><th class="hide-s">Phone</th><th class="hide-s">City / State</th><th class="hide-s">Page</th><th>Status</th></tr></thead><tbody id="tb"></tbody></table></div>`;
  let shown = [];
  const draw = () => {
    const q = $('#q').value.toLowerCase(), st = $('#st').value;
    shown = data.filter(r => (!st || r.status === st) && (!q || [r.full_name, r.email, r.phone, r.city, r.state, r.country, r.source_page].join(' ').toLowerCase().includes(q)));
    $('#cnt').textContent = `(${shown.length})`;
    $('#tb').innerHTML = shown.map((r, i) => `<tr data-i="${i}"><td>${esc((r.created_at || '').slice(0, 10))}</td><td>${esc(r.full_name)}<br><span class="muted">${esc(r.email)}</span></td><td class="hide-s">${esc(r.phone)}</td><td class="hide-s">${esc([r.city, r.state, r.country].filter(Boolean).join(', ') || '-')}</td><td class="hide-s">${esc(r.source_page || '-')}</td><td><span class="tag">${esc(r.status)}</span></td></tr>`).join('') || '<tr><td colspan="6" class="muted">No enquiries yet.</td></tr>';
  };
  $('#q').oninput = draw; $('#st').onchange = draw; draw();
  $('#tb').onclick = e => { const tr = e.target.closest('tr[data-i]'); if (tr) enquiryDetail(shown[tr.dataset.i]); };
  $('#csv').onclick = () => {
    if (!shown.length) return toast('Nothing to export', 1);
    const keys = Object.keys(shown[0]);
    const safe = v => { let s = Array.isArray(v) ? v.join('; ') : String(v ?? ''); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
    const csv = [keys.join(','), ...shown.map(r => keys.map(k => safe(r[k])).join(','))].join('\n');
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([csv], { type: 'text/csv' })), download: `enquiries-${new Date().toISOString().slice(0, 10)}.csv` });
    a.click(); URL.revokeObjectURL(a.href);
  };
}
function enquiryDetail(r) {
  const skip = ['id', 'status', 'notes'];
  $('#main').innerHTML = `<div class="card"><div class="bar"><h2>${esc(r.full_name)}</h2><span class="sp"></span><button id="bk">Back</button></div>
    <dl>${Object.entries(r).filter(([k]) => !skip.includes(k)).map(([k, v]) => `<dt>${lab(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
    <form id="uf" style="margin-top:14px"><label>Status<select id="s2">${STATUSES.map(s => `<option${s === r.status ? ' selected' : ''}>${s}</option>`).join('')}</select></label>
    <label>Internal notes<textarea id="n2" rows="4">${esc(r.notes)}</textarea></label>
    <div class="bar"><button class="p">Save</button><span class="sp"></span><button type="button" class="d" id="del">Delete enquiry</button></div></form></div>`;
  $('#bk').onclick = enquiriesList;
  $('#uf').onsubmit = async e => {
    e.preventDefault();
    const { error } = await sb.from('enquiries').update({ status: $('#s2').value, notes: $('#n2').value.trim() || null }).eq('id', r.id);
    toast(error ? error.message : 'Saved', !!error); if (!error) enquiriesList();
  };
  $('#del').onclick = async () => {
    if (!confirm('Permanently delete this enquiry?')) return;
    const { error } = await sb.from('enquiries').delete().eq('id', r.id);
    toast(error ? error.message : 'Deleted', !!error); if (!error) enquiriesList();
  };
}
start();