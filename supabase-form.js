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
  const MAX_DOCUMENT = 5 * 1024 * 1024;
  const dob = f.namedItem('dob');
  const ageValue = f.namedItem('age');
  const ageDisplay = $('age-display');
  const submittedAt = f.namedItem('submittedAt');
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
  const updateSubmittedAt = () => {
    if (submittedAt) submittedAt.value = new Date().toISOString();
  };
  updateSubmittedAt();
  form.addEventListener('reset', () => setTimeout(updateSubmittedAt, 0));

  const durationInput = $('preferred-duration');
  const durationCombobox = $('preferred-duration-combobox');
  const durationMenu = $('preferred-duration-options');
  const durationOptions = [...durationMenu.querySelectorAll('[role="option"]')];
  let activeDurationOption = null;
  const setDurationMenuOpen = open => {
    durationMenu.hidden = !open;
    durationInput.setAttribute('aria-expanded', String(open));
    durationCombobox.classList.toggle('open', open);
    if (!open) {
      activeDurationOption = null;
      durationInput.removeAttribute('aria-activedescendant');
      durationOptions.forEach(option => option.setAttribute('aria-selected', 'false'));
    }
  };
  const filterDurationOptions = query => {
    const normalizedQuery = query.trim().toLowerCase();
    durationOptions.forEach(option => {
      option.hidden = normalizedQuery && !option.textContent.toLowerCase().includes(normalizedQuery);
    });
    activeDurationOption = null;
    durationOptions.forEach(option => option.setAttribute('aria-selected', 'false'));
    durationInput.removeAttribute('aria-activedescendant');
  };
  const visibleDurationOptions = () => durationOptions.filter(option => !option.hidden);
  const setActiveDurationOption = option => {
    activeDurationOption = option;
    durationOptions.forEach(item => {
      item.classList.toggle('on', item === option);
      item.setAttribute('aria-selected', String(item === option));
    });
    if (option) {
      durationInput.setAttribute('aria-activedescendant', option.id);
      option.scrollIntoView({ block: 'nearest' });
    } else {
      durationInput.removeAttribute('aria-activedescendant');
    }
  };
  const chooseDurationOption = option => {
    durationInput.value = option.dataset.value;
    setDurationMenuOpen(false);
  };
  durationInput.addEventListener('focus', () => {
    filterDurationOptions('');
    setDurationMenuOpen(true);
  });
  durationInput.addEventListener('input', () => {
    filterDurationOptions(durationInput.value);
    setDurationMenuOpen(visibleDurationOptions().length > 0);
  });
  durationInput.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (durationMenu.hidden) {
        filterDurationOptions('');
        setDurationMenuOpen(true);
      }
      const options = visibleDurationOptions();
      const currentIndex = options.indexOf(activeDurationOption);
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      const nextIndex = currentIndex < 0
        ? direction > 0 ? 0 : options.length - 1
        : Math.max(0, Math.min(options.length - 1, currentIndex + direction));
      setActiveDurationOption(options[nextIndex] || null);
    } else if (event.key === 'Enter' && !durationMenu.hidden && activeDurationOption) {
      event.preventDefault();
      chooseDurationOption(activeDurationOption);
    } else if (event.key === 'Escape' && !durationMenu.hidden) {
      event.preventDefault();
      setDurationMenuOpen(false);
    } else if (event.key === 'Tab') {
      setDurationMenuOpen(false);
    }
  });
  durationInput.addEventListener('click', () => {
    if (durationMenu.hidden) {
      filterDurationOptions('');
      setDurationMenuOpen(true);
    }
  });
  durationOptions.forEach(option => {
    option.addEventListener('mousedown', event => event.preventDefault());
    option.addEventListener('mouseenter', () => setActiveDurationOption(option));
    option.addEventListener('click', () => chooseDurationOption(option));
  });
  document.addEventListener('click', event => {
    if (!durationCombobox.contains(event.target)) setDurationMenuOpen(false);
  });
  form.addEventListener('reset', () => setTimeout(() => {
    filterDurationOptions('');
    setDurationMenuOpen(false);
  }, 0));

  const headers = (extra = {}) => {
    const h = { apikey: cfg.key, ...extra };
    if ((cfg.key || '').startsWith('eyJ')) h.Authorization = 'Bearer ' + cfg.key; // legacy anon keys are JWTs
    return h;
  };
  const busy = on => {
    $('submit-application').disabled = on;
    $('submit-spinner').hidden = !on;
    $('submit-label').textContent = on ? 'Submitting...' : 'Submit My Application';
  };
  const fail = msg => { const e = $('form-error'); e.textContent = msg; e.hidden = false; e.scrollIntoView({ block: 'center' }); };
  const newId = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now() + '-' + Math.random().toString(36).slice(2));
  const success = msg => {
    form.reset();
    const ok = $('ok'); ok.textContent = msg || 'Thank you! Your application has been received. Our team will contact you soon.';
    ok.hidden = false; ok.scrollIntoView({ block: 'center' });
  };
  const setInlineError = (field, message) => {
    const errorId = `${field.name}-error`;
    const describedBy = (field.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean);
    let error = $(errorId);
    field.classList.toggle('bad', !!message);
    field.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (message) {
      if (!error) {
        error = document.createElement('span');
        error.id = errorId;
        error.className = 'err';
        error.setAttribute('role', 'alert');
        const anchor = field.closest('.consent-field') || field.closest('fieldset') || field;
        anchor.after(error);
      }
      error.textContent = message;
      if (!describedBy.includes(errorId)) describedBy.push(errorId);
      field.setAttribute('aria-describedby', describedBy.join(' '));
    } else {
      if (error) error.remove();
      const remaining = describedBy.filter(id => id !== errorId);
      if (remaining.length) field.setAttribute('aria-describedby', remaining.join(' '));
      else field.removeAttribute('aria-describedby');
    }
  };
  const validateFields = () => {
    let firstInvalid = null;
    const checkedRadioGroups = new Set();
    [...form.querySelectorAll('input, select, textarea')].forEach(field => {
      if (field.name === 'botcheck' || field.type === 'hidden') return;
      let message = '';
      if (field.type === 'radio') {
        if (checkedRadioGroups.has(field.name)) return;
        checkedRadioGroups.add(field.name);
        const group = [...form.querySelectorAll(`input[type="radio"][name="${field.name}"]`)];
        if (group.some(option => option.required) && !group.some(option => option.checked)) message = 'Please select an option.';
      } else if (field.required && (field.type === 'checkbox' ? !field.checked : !field.value.trim())) {
        message = field.type === 'checkbox'
          ? field.name === 'feeAcknowledged'
            ? 'Please acknowledge the internship and registration-fee information.'
            : 'Please provide consent to submit your application.'
          : field.type === 'file' ? 'Please attach your updated CV / Resume.' : 'This field is required.';
      }
      if (!message && field.name === 'email' && field.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(field.value.trim())) {
        message = 'Enter a valid email address.';
      }
      if (!message && field.name === 'phone' && field.value.trim()) {
        const digits = field.value.replace(/\D/g, '');
        if (!/^\+\d{1,4}[\d\s().-]*$/.test(field.value.trim()) || digits.length < 10 || digits.length > 15) {
          message = 'Enter a mobile number with 10 to 15 digits, including the country code.';
        }
      }
      if (!message && field.type === 'file' && field.files.length) {
        const file = field.files[0];
        const isCv = field.name === 'attachment';
        const extension = file.name.split('.').pop().toLowerCase();
        const allowedExtensions = isCv ? ['pdf'] : ['pdf', 'jpg', 'jpeg', 'png'];
        const allowedTypes = isCv ? ['application/pdf'] : ['application/pdf', 'image/jpeg', 'image/png'];
        if (!allowedExtensions.includes(extension) || (file.type && !allowedTypes.includes(file.type))) {
          message = isCv ? 'Your CV / Resume must be a PDF file.' : 'Upload this document as a PDF, JPG, or PNG file.';
        } else if (file.size > MAX_DOCUMENT) {
          const label = isCv ? 'Your CV / Resume' : field.name === 'passportCopy' ? 'Your passport copy' : 'Your academic documents';
          message = `${label} must be 5 MB or smaller.`;
        }
      }
      setInlineError(field, message);
      if (message && !firstInvalid) firstInvalid = field;
    });
    if (firstInvalid) {
      firstInvalid.focus();
      return false;
    }
    return true;
  };
  let isSubmitting = false;

  document.addEventListener('submit', async ev => {
    if (ev.target !== form) return;
    ev.preventDefault(); ev.stopImmediatePropagation();
    if (isSubmitting) return;
    $('ok').hidden = true; $('form-error').hidden = true;

    if (!validateFields()) return;
    const age = calculateAge(val('dob'));
    if (age === null) return fail('Enter a valid date of birth that is not in the future.');
    const acceptedDocuments = {
      attachment: { label: 'CV / Resume', extensions: ['pdf'], types: ['application/pdf'] },
      passportCopy: { label: 'Passport Copy', extensions: ['pdf', 'jpg', 'jpeg', 'png'], types: ['application/pdf', 'image/jpeg', 'image/png'] },
      academicDocuments: { label: 'Academic Documents', extensions: ['pdf', 'jpg', 'jpeg', 'png'], types: ['application/pdf', 'image/jpeg', 'image/png'] }
    };
    const uploads = [];
    for (const [fieldName, rules] of Object.entries(acceptedDocuments)) {
      const file = f.namedItem(fieldName).files[0];
      if (!file) {
        if (fieldName === 'attachment') return fail('Please attach your updated CV / Resume.');
        continue;
      }
      const extension = file.name.split('.').pop().toLowerCase();
      if (!rules.extensions.includes(extension) || (file.type && !rules.types.includes(file.type))) {
        return fail(fieldName === 'attachment'
          ? 'Your CV / Resume must be a PDF file.'
          : `${rules.label} must be a PDF, JPG, or PNG file.`);
      }
      if (file.size > MAX_DOCUMENT) return fail(`${rules.label} must be 5 MB or smaller.`);
      uploads.push({ fieldName, label: rules.label, file, path: `${newId()}.${extension}` });
    }
    if (f.namedItem('botcheck').checked) return success(); // spam trap filled: bots only
    if (!cfg.url || cfg.url.includes('YOUR-PROJECT')) return fail('The form is not connected yet. Please contact us on WhatsApp.');

    isSubmitting = true;
    busy(true);
    try {
      const selectedValues = name => [...form.querySelectorAll(`input[name="${name}"]:checked`)].map(input => input.value);
      const supportNeeds = selectedValues('support');
      const details = [
        ['Date of birth', `${val('dob')} (Age: ${age})`],
        ['Gender', val('gender')],
        ['City & State', val('cityState')],
        ['Passport status', val('passport')],
        ['Passport expiry date', val('passportExpiry')],
        ['College / University', val('college')],
        ['Current year of study', val('currentStudyYear')],
        ['Expected / actual graduation year', val('studyYear')],
        ['Work or internship experience', val('workExperience')],
        ['Experience details', val('experienceDetails')],
        ['Preferred start month', val('preferredStartMonth')],
        ['Specific internship role', val('specificRole')],
        ['Preferred duration', val('duration')],
        ['Open to other countries or related fields', val('openToOther')],
        ['Other preferences', val('otherPreferences')],
        ['Support requested', supportNeeds.join(', ')],
        ['Estimated budget', val('budget')],
        ['Funding method', val('funding')],
        ['Career goal / message', val('message')],
        ['Application submitted at', val('submittedAt')],
        ...uploads.filter(upload => upload.fieldName !== 'attachment').map(upload => [`${upload.label} file`, upload.path])
      ].filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`);
      const normalizedPhone = val('phone').replace(/\D/g, '');
      const countryCodeMatch = val('phone').match(/^\+(\d{1,4})/);
      const callingCodeDigits = countryCodeMatch ? countryCodeMatch[1] : '';
      const row = { // 1) save the application row FIRST, so duplicates never leave stray CV files behind
        full_name: val('name'), email: val('email').toLowerCase(), country_code: countryCodeMatch ? `+${callingCodeDigits}` : null,
        phone: callingCodeDigits ? normalizedPhone.slice(callingCodeDigits.length) : normalizedPhone,
        qualification: val('qualification'), preferred_country: val('country') || null, preferred_city: val('city') || null,
        department: val('domain'),
        graduation_year: Number(val('studyYear')),
        has_passport: val('passport') === 'Valid passport',
        message: details.join('\n\n') || null,
        cv_path: uploads.find(upload => upload.fieldName === 'attachment').path,
        consent: f.namedItem('consent').checked
      };
      // Sent only if apply.html has this checkbox; reading a missing one would stop every submission
      const fee = f.namedItem('feeAcknowledged');
      if (fee) row.fee_acknowledged = fee.checked;
      const res = await fetch(`${cfg.url}/rest/v1/applications`, { method: 'POST', headers: headers({ 'Content-Type': 'application/json', Prefer: 'return=minimal' }), body: JSON.stringify(row) });
      if (res.status === 409) return success('Application already received. We will contact you soon.');
      if (!res.ok) {
        const responseText = await res.text();
        let backendCode = '';
        try {
          const responseBody = JSON.parse(responseText);
          if (typeof responseBody.code === 'string' && /^[A-Z0-9]{4,12}$/i.test(responseBody.code)) backendCode = responseBody.code;
        } catch (parseError) {
          console.warn('Could not parse the application API error response.', parseError);
        }
        console.error('Supabase replied:', responseText);
        const error = new Error('Application save failed');
        error.httpStatus = res.status;
        error.backendCode = backendCode;
        throw error;
      }

      const failedUploads = []; // 2) upload documents to the private "cvs" bucket
      for (const upload of uploads) {
        try {
          const up = await fetch(`${cfg.url}/storage/v1/object/cvs/${upload.path}`, { method: 'POST', headers: headers({ 'Content-Type': upload.file.type || 'application/octet-stream' }), body: upload.file });
          if (!up.ok) throw new Error(`${upload.label} upload failed: ${up.status}`);
        } catch (err) { console.error(err); failedUploads.push(upload.path); }
      }
      const cvFailed = failedUploads.length > 0 && uploads.some(upload => upload.fieldName === 'attachment' && failedUploads.includes(upload.path));
      const optionalDocsFailed = failedUploads.length > 0 && !cvFailed;
      if (window.sendApplicationMail) await window.sendApplicationMail(form);
      success(cvFailed
        ? 'Your application was received, but one or more documents could not be uploaded. Please send them to us on WhatsApp or email.'
        : optionalDocsFailed
          ? 'Your application was received, but one or more optional documents could not be uploaded. Please send them to us on WhatsApp or email.'
          : undefined);
    } catch (err) {
      console.error('Submission failed:', err);
      const errorStatus = err && typeof err === 'object' && Number.isInteger(err.httpStatus) ? err.httpStatus : null;
      const backendCode = err && typeof err === 'object' && typeof err.backendCode === 'string' ? err.backendCode : '';
      const errorDetail = errorStatus !== null
        ? ` (HTTP ${errorStatus}${backendCode ? `, ${backendCode}` : ''})`
        : '';
      fail(`Sorry, we could not submit your application right now${errorDetail}. Please try again or contact us on WhatsApp.`);
    } finally {
      isSubmitting = false;
      busy(false);
    }
  }, true); // capture phase: runs before script.js's handler
})();