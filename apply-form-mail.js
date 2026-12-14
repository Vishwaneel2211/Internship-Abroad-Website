/* Emails a saved application. Called by supabase-form.js after the Supabase save succeeds. */
(function () {
  var SCRIPT_URL = 'https://script.google.com/a/macros/internabroads.com/s/AKfycby0EhrMZiSeFKNWL8QCmngeB_QxgHcrBgbDhS4IcPitXF5f34AANMGyfDwh1b03zk7s/exec';

  // [field name in apply.html, label shown in the PDF]
  var FIELDS = [
    ['domain', 'Internship domain'], ['specificRole', 'Specific role'], ['name', 'Full name'],
    ['dob', 'Date of birth'], ['gender', 'Gender'], ['cityState', 'City & State'],
    ['phone', 'Mobile (WhatsApp)'], ['email', 'Email'], ['passport', 'Passport status'],
    ['passportExpiry', 'Passport expiry date'], ['qualification', 'Highest qualification'],
    ['college', 'College / University'], ['currentStudyYear', 'Current year of study'],
    ['studyYear', 'Graduation year'], ['workExperience', 'Work or internship experience'],
    ['experienceDetails', 'Experience details'], ['preferredStartMonth', 'Preferred start month'],
    ['duration', 'Preferred duration'], ['country', 'Preferred country'], ['city', 'Preferred city'],
    ['openToOther', 'Open to other countries / fields'], ['otherPreferences', 'Other preferences'],
    ['support', 'Support needed'], ['budget', 'Estimated budget (INR)'], ['funding', 'Funding method'],
    ['message', 'Career goal / message'], ['consent', 'Consent given'],
    ['feeAcknowledged', 'Fee and unpaid internship information acknowledged']
  ];
  var FILES = [['attachment', 'CV'], ['passportCopy', 'Passport copy'], ['academicDocuments', 'Academic documents']];

  function readFile(file, field) {
    return new Promise(function (resolve, reject) {
      var r = new FileReader();
      r.onload = function () {
        resolve({ field: field, name: file.name, type: file.type, data: r.result.split(',')[1] });
      };
      r.onerror = reject;
      r.readAsDataURL(file);
    });
  }

  window.sendApplicationMail = async function (form) {
    try {
      var data = new FormData(form);   // read everything before the form is reset
      var fields = FIELDS.map(function (f) {
        var value = data.getAll(f[0]).join(', ');
        if ((f[0] === 'consent' || f[0] === 'feeAcknowledged') && value) value = 'Yes';
        var el = form.elements.namedItem(f[0]);
        if (value && el && el.tagName === 'SELECT') value = el.options[el.selectedIndex].text;
        return { label: f[1], value: value };
      });
      var files = await Promise.all(FILES.filter(function (f) {
        var file = data.get(f[0]);
        return file && file.size;
      }).map(function (f) { return readFile(data.get(f[0]), f[1]); }));

      var response = await fetch(SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ name: data.get('name'), email: data.get('email'), fields: fields, files: files }),
        signal: AbortSignal.timeout(30000)
      });
      var result = await response.json();
      if (!result.ok) throw new Error(result.error);
    } catch (err) {
      console.error('Application email failed:', err);   // the application is already saved
    }
  };
})();