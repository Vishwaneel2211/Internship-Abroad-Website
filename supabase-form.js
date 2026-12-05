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
    if (!/^[0-9\s-]{6,15}$/.test(val('phone'))) return fail('Enter a valid phone number (6 to 15 digits).');
    const file = f.namedItem('attachment').files[0];
    if (file && (file.type !== 'application/pdf' || file.size > MAX_CV)) return fail('Please upload a PDF file no larger than 5 MB.');
    if (f.namedItem('botcheck').checked) return success(); // spam trap filled: bots only
    if (!cfg.url || cfg.url.includes('YOUR-PROJECT')) return fail('The form is not connected yet. Please contact us on WhatsApp.');

    busy(true);
    try {
      const cvPath = file ? newId() + '.pdf' : null; // random name, no personal data in the file name
      const row = { // 1) save the application row FIRST, so duplicates never leave stray CV files behind
        full_name: val('name'), email: val('email').toLowerCase(), country_code: val('countryCode'),
        phone: val('phone').replace(/[\s-]/g, ''), // digits only, so "98765 43210" and "9876543210" count as the same number
        qualification: val('qualification'), preferred_country: val('country'), preferred_city: val('city'),
        department: val('domain'), graduation_year: +val('year'),
        has_passport: form.querySelector('input[name="passport"]:checked').value === 'Yes',
        message: val('message') || null, cv_path: cvPath, consent: true, fee_acknowledged: true,
        fee_acknowledged_amount: (window.InternAbroadConfig && window.InternAbroadConfig.registrationFee && window.InternAbroadConfig.registrationFee.amount) || null
      };
      const res = await fetch(`${cfg.url}/rest/v1/applications`, { method: 'POST', headers: headers({ 'Content-Type': 'application/json', Prefer: 'return=minimal' }), body: JSON.stringify(row) });
      if (res.status === 409) return success('We have already received an application with this email or phone number. Our team will be in touch, so there is no need to apply again.');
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