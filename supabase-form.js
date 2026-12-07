/* InternAbroad: sends the apply.html form to Supabase (replaces Web3Forms).
   Load AFTER script.js. It intercepts the form submit, so script.js's own submit code is not used. */
(() => {
  'use strict';
  const cfg = window.SupabaseConfig || {};
  const form = document.getElementById('form');
  if (!form) return;
  const $ = id => document.getElementById(id);
  const f = form.elements;
  const val = n => (f.namedItem(n).value || '').trim();
  const MAX_CV = 5 * 1024 * 1024;
  const dob = f.namedItem('dob');
  const ageValue = f.namedItem('age');
  const ageDisplay = $('age-display');
  const countryCode = f.namedItem('countryCode');
  const countryCodeDisplay = $('country-code-display');
  const localDateValue = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  const calculateAge = (birthDate, today = new Date()) => {
    if (!birthDate) return null;
    const [year, month, day] = birthDate.split('-').map(Number);
    const birth = new Date(year, month - 1, day);
    if (birth.getFullYear() !== year || birth.getMonth() !== month - 1 || birth.getDate() !== day || birth > today) return null;
    return today.getFullYear() - year - (today.getMonth() < month - 1 || (today.getMonth() === month - 1 && today.getDate() < day) ? 1 : 0);
  };
  const updateAge = () => {
    const age = calculateAge(dob ? dob.value : '');
    if (ageValue) ageValue.value = age === null ? '' : String(age);
    if (ageDisplay) ageDisplay.textContent = age === null ? '' : `Age: ${age}`;
  };
  if (dob) {
    dob.max = localDateValue(new Date());
    dob.addEventListener('input', updateAge);
    dob.addEventListener('change', updateAge);
    form.addEventListener('reset', () => setTimeout(updateAge, 0));
    updateAge();
  }
  const updateCountryCodeDisplay = () => {
    if (countryCodeDisplay && countryCode) countryCodeDisplay.textContent = countryCode.value;
  };
  if (countryCode) countryCode.addEventListener('change', updateCountryCodeDisplay);
  if (countryCodeDisplay) form.addEventListener('reset', () => setTimeout(updateCountryCodeDisplay, 0));
  updateCountryCodeDisplay();

  const headers = (extra = {}) => {
    const h = { apikey: cfg.key, ...extra };
    if ((cfg.key || '').startsWith('eyJ')) h.Authorization = 'Bearer ' + cfg.key; // legacy anon keys are JWTs
    return h;
  };
  const busy = on => {
    $('submit-application').disabled = on;
    $('submit-spinner').hidden = !on;
    $('submit-label').textContent = on ? 'Submitting…' : 'Submit My Application';
  };
  const fail = msg => { const e = $('form-error'); e.textContent = msg; e.hidden = false; e.scrollIntoView({ block: 'center' }); };
  const newId = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now() + '-' + Math.random().toString(36).slice(2));
  const success = msg => {
    form.reset();
    f.namedItem('country').dispatchEvent(new Event('change', { bubbles: true })); // lets script.js reset the city list
    const ok = $('ok'); ok.textContent = msg || 'Thank you! Your application has been received. Our team will contact you soon.';
    ok.hidden = false; ok.scrollIntoView({ block: 'center' });
  };

  document.addEventListener('submit', async ev => {
    if (ev.target !== form) return;
    ev.preventDefault(); ev.stopImmediatePropagation();
    $('ok').hidden = true; $('form-error').hidden = true;

    if (!form.checkValidity()) return form.reportValidity();
    if (!/^\+\d{1,4}$/.test(val('countryCode'))) return fail('Enter a valid country code, for example +91.');
    const phoneDigits = val('phone').replace(/\D/g, '');
    if (!/^[0-9\s().-]+$/.test(val('phone')) || phoneDigits.length < 6 || phoneDigits.length > 14) return fail('Enter a valid phone number (6 to 14 digits).');
    const age = calculateAge(val('dob'));
    if (age === null) return fail('Enter a valid date of birth that is not in the future.');
    const file = f.namedItem('attachment').files[0];
    if (file && (file.type !== 'application/pdf' || file.size > MAX_CV)) return fail('Please upload a PDF file no larger than 5 MB.');
    if (f.namedItem('botcheck').checked) return success(); // spam trap filled: bots only
    if (!cfg.url || cfg.url.includes('YOUR-PROJECT')) return fail('The form is not connected yet. Please contact us on WhatsApp.');

    busy(true);
    try {
      const cvPath = file ? newId() + '.pdf' : null; // random name, no personal data in the file name
      const row = { // 1) save the application row FIRST, so duplicates never leave stray CV files behind
        full_name: val('name'), email: val('email').toLowerCase(), country_code: val('countryCode'),
        phone: val('phone').replace(/\D/g, ''), // digits only, so differently formatted versions count as the same number
        qualification: val('qualification'), preferred_country: val('country'), preferred_city: val('city'),
        department: val('domain'),
        has_passport: form.querySelector('input[name="passport"]:checked').value === 'Yes',
        message: [`Date of birth: ${val('dob')} (Age: ${age})`, val('message') ? `Message: ${val('message')}` : ''].filter(Boolean).join('\n\n') || null,
        cv_path: cvPath, consent: true
      };
      const res = await fetch(`${cfg.url}/rest/v1/applications`, { method: 'POST', headers: headers({ 'Content-Type': 'application/json', Prefer: 'return=minimal' }), body: JSON.stringify(row) });
      if (res.status === 409) return success('Application already received. We will contact you soon.');
      if (!res.ok) throw new Error('Save failed: ' + res.status + ' ' + await res.text());

      let cvFailed = false; // 2) upload the CV to the private "cvs" bucket
      if (file) {
        try {
          const up = await fetch(`${cfg.url}/storage/v1/object/cvs/${cvPath}`, { method: 'POST', headers: headers({ 'Content-Type': 'application/pdf' }), body: file });
          if (!up.ok) throw new Error('CV upload failed: ' + up.status);
        } catch (err) { console.error(err); cvFailed = true; }
      }
      success(cvFailed ? 'Your application was received, but your CV could not be uploaded. Please send your CV to us on WhatsApp or email.' : undefined);
    } catch (err) {
      console.error('Submission failed:', err); // see Console (F12) for the reason
      fail('Sorry, we could not submit your application right now. Please try again or contact us on WhatsApp.');
    } finally { busy(false); }
  }, true); // capture phase: runs before script.js's handler
})();