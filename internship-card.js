(() => {
  'use strict';

  const savedListings = new Set();
  const countryNames = {
    UAE: 'United Arab Emirates',
    USA: 'United States'
  };

  const SAMPLE_BUSINESS_BY_DEPT = {
    'Human Resources': 'Talent advisory, workforce onboarding, and employee engagement services supporting regional corporate teams.',
    'Marketing and Digital Media': 'Full-service digital marketing and brand communications agency running social campaigns, content production, and analytics.',
    'Information Technology': 'Enterprise IT systems, cloud infrastructure support, and workplace technology consulting for growing businesses.',
    'Operations': 'Commercial operations, workflow optimization, and regional supply-chain coordination across corporate offices.',
    'Business Development': 'B2B market expansion, commercial partnerships, and client strategy consultancy serving international markets.',
    'Sales': 'Enterprise client acquisition, account coordination, and commercial growth services across regional hubs.',
    'Accounts and Finance': 'Corporate accounting, financial reporting, and audit advisory practice supporting international SMEs.',
    'Engineering': 'Multidisciplinary engineering and technical project delivery firm working on commercial and infrastructure projects.',
    'Hospitality': 'International hotel, guest experience, and tourism management group operating modern urban properties.',
    'Healthcare': 'Healthcare administration, clinical coordination, and wellness services provider focused on patient operations.',
    'Procurement and Logistics': 'Cross-border freight coordination, vendor management, and supply logistics operations.',
    'Compliance and Documentation': 'Corporate governance, regulatory documentation, and quality-assurance advisory practice.'
  };

  const getCompanyDetails = (listing, titleText) => {
    const city = String(listing.city || 'City').trim();
    const country = countryNames[listing.country] || String(listing.country || '').trim();
    const dept = String(listing.department || 'Corporate').trim();
    const slugify = s => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const companyName = String(listing.company || '').trim() || `${city} ${dept.split(' ')[0]} Partners (Sample)`;
    const companyOverview = String(listing.companyOverview || listing.company_overview || '').trim()
      || SAMPLE_BUSINESS_BY_DEPT[dept]
      || `International ${dept.toLowerCase()} host organization offering structured, mentored workplace exposure in ${city}.`;
    const companyLocation = String(listing.companyLocation || listing.company_location || '').trim()
      || `${city} Business District, ${city}${country ? ', ' + country : ''} (Sample)`;
    const companyEmail = String(listing.companyEmail || listing.company_email || '').trim()
      || `careers@${slugify(companyName.replace(/\(sample\)/i, '')) || 'host-company'}.demo.internabroads.com`;
    const requirements = String(listing.requirements || '').trim();
    const experienceRequired = String(listing.experienceRequired || listing.experience_required || '').trim();
    const certificates = String(listing.certificates || '').trim();

    return {
      titleText,
      companyName,
      companyOverview,
      companyLocation,
      companyEmail,
      requirements,
      experienceRequired,
      certificates
    };
  };

  let companyDialog = null;
  const openCompanyPopup = (listing, titleText, applyHref) => {
    if (!companyDialog) {
      companyDialog = document.createElement('dialog');
      companyDialog.className = 'ia-company-dialog';
      companyDialog.setAttribute('aria-labelledby', 'iaCompanyDialogTitle');
      companyDialog.innerHTML = `
        <div class="ia-company-modal">
          <div class="ia-company-modal__head">
            <div>
              <span class="ia-company-modal__eyebrow" id="iaCompanyDialogDept"></span>
              <h3 class="ia-company-modal__title" id="iaCompanyDialogTitle"></h3>
            </div>
            <button type="button" class="ia-company-modal__close" aria-label="Close company details">&times;</button>
          </div>
          <div class="ia-company-modal__body">
            <div class="ia-company-modal__card">
              <div class="ia-company-modal__row">
                <i class="fa-solid fa-building" aria-hidden="true"></i>
                <div>
                  <small>Company Name</small>
                  <strong id="iaCompanyName"></strong>
                </div>
              </div>
              <div class="ia-company-modal__row">
                <i class="fa-solid fa-briefcase" aria-hidden="true"></i>
                <div>
                  <small>Company Overview (Business)</small>
                  <p id="iaCompanyOverview"></p>
                </div>
              </div>
              <div class="ia-company-modal__row">
                <i class="fa-solid fa-location-dot" aria-hidden="true"></i>
                <div>
                  <small>Exact Location</small>
                  <span id="iaCompanyLocation"></span>
                </div>
              </div>
              <div class="ia-company-modal__row">
                <i class="fa-solid fa-envelope" aria-hidden="true"></i>
                <div>
                  <small>Company Email (Demo)</small>
                  <a id="iaCompanyEmail" href="#"></a>
                </div>
              </div>
              <div class="ia-company-modal__row" id="iaCompanyRequirementsRow" hidden>
                <i class="fa-solid fa-list-check" aria-hidden="true"></i>
                <div>
                  <small>Requirements</small>
                  <p id="iaCompanyRequirements"></p>
                </div>
              </div>
              <div class="ia-company-modal__row" id="iaCompanyExperienceRow" hidden>
                <i class="fa-solid fa-user-clock" aria-hidden="true"></i>
                <div>
                  <small>Experience Required</small>
                  <span id="iaCompanyExperience"></span>
                </div>
              </div>
              <div class="ia-company-modal__row" id="iaCompanyCertificatesRow" hidden>
                <i class="fa-solid fa-certificate" aria-hidden="true"></i>
                <div>
                  <small>Certificates</small>
                  <span id="iaCompanyCertificates"></span>
                </div>
              </div>
            </div>
          </div>
          <div class="ia-company-modal__foot">
            <a class="ia-company-modal__cta" id="iaCompanyApplyLink" href="#">Apply Now</a>
          </div>
        </div>`;
      document.body.appendChild(companyDialog);
      companyDialog.querySelector('.ia-company-modal__close').addEventListener('click', () => companyDialog.close());
      companyDialog.addEventListener('click', (e) => {
        if (e.target === companyDialog) companyDialog.close();
      });
    }

    const info = getCompanyDetails(listing, titleText);
    companyDialog.querySelector('#iaCompanyDialogDept').textContent = `${listing.department || 'Internship'} · ${listing.duration || ''}`.replace(/\s*·\s*$/, '');
    companyDialog.querySelector('#iaCompanyDialogTitle').textContent = info.titleText;
    companyDialog.querySelector('#iaCompanyName').textContent = info.companyName;
    companyDialog.querySelector('#iaCompanyOverview').textContent = info.companyOverview;
    companyDialog.querySelector('#iaCompanyLocation').textContent = info.companyLocation;

    const emailEl = companyDialog.querySelector('#iaCompanyEmail');
    emailEl.textContent = info.companyEmail;
    emailEl.href = `mailto:${info.companyEmail}`;

    const reqRow = companyDialog.querySelector('#iaCompanyRequirementsRow');
    reqRow.hidden = !info.requirements;
    companyDialog.querySelector('#iaCompanyRequirements').textContent = info.requirements;

    const expRow = companyDialog.querySelector('#iaCompanyExperienceRow');
    expRow.hidden = !info.experienceRequired;
    companyDialog.querySelector('#iaCompanyExperience').textContent = info.experienceRequired;

    const certRow = companyDialog.querySelector('#iaCompanyCertificatesRow');
    certRow.hidden = !info.certificates;
    companyDialog.querySelector('#iaCompanyCertificates').textContent = info.certificates;

    const applyBtn = companyDialog.querySelector('#iaCompanyApplyLink');
    applyBtn.href = applyHref || 'apply.html';
    applyBtn.textContent = listing.isDemo === true ? 'Preview application' : 'Apply Now';
    applyBtn.hidden = !applyHref;

    if (typeof companyDialog.showModal === 'function') companyDialog.showModal();
    else companyDialog.setAttribute('open', '');
  };

  const createIcon = (className) => {
    const icon = document.createElement('i');
    icon.className = `fa-solid ${className}`;
    icon.setAttribute('aria-hidden', 'true');
    return icon;
  };

  const createChip = (className, iconClass, text) => {
    const chip = document.createElement('span');
    chip.className = className;
    chip.append(createIcon(iconClass), document.createTextNode(text));
    return chip;
  };

  const getVacancyCount = listing => {
    if (Number.isInteger(listing.vacancies)) {
      return Math.max(0, listing.vacancies);
    }

    return listing.isDemo === true ? 3 : null;
  };

  const create = listing => {
    const titleText = listing.isDemo === true
      ? String(listing.title || '').replace(/^Demo:\s*/i, '')
      : String(listing.title || '');
    const card = document.createElement('article');
    card.className = 'internship-listing-card';

    const header = document.createElement('div');
    header.className = 'internship-listing-header';
    const title = document.createElement('h3');
    title.className = 'internship-listing-title';
    title.append(document.createTextNode(titleText));
    if (listing.isDemo === true) {
      const badge = document.createElement('span');
      badge.className = 'internship-listing-demo-badge';
      badge.textContent = 'Demo';
      title.append(badge);
    }

    const saveButton = document.createElement('button');
    const listingId = listing.id || `${listing.city}-${listing.department}-${titleText}`;
    const icon = document.createElement('i');
    icon.className = savedListings.has(listingId) ? 'fa-solid fa-heart' : 'fa-regular fa-heart';
    icon.setAttribute('aria-hidden', 'true');
    saveButton.className = 'internship-listing-save';
    saveButton.type = 'button';
    saveButton.setAttribute('aria-pressed', String(savedListings.has(listingId)));
    saveButton.setAttribute('aria-label', `Save ${titleText}`);
    saveButton.append(icon);
    saveButton.addEventListener('click', () => {
      const isSaved = savedListings.has(listingId);
      if (isSaved) {
        savedListings.delete(listingId);
      } else {
        savedListings.add(listingId);
      }
      saveButton.setAttribute('aria-pressed', String(!isSaved));
      saveButton.setAttribute('aria-label', `${isSaved ? 'Save' : 'Remove'} ${titleText}`);
      icon.className = isSaved ? 'fa-regular fa-heart' : 'fa-solid fa-heart';
    });
    header.append(title, saveButton);

    const location = document.createElement('p');
    location.className = 'internship-listing-location';
    location.append(
      createIcon('fa-location-dot'),
      document.createTextNode(` ${listing.city}, ${countryNames[listing.country] || listing.country}`)
    );

    const vacancyCount = getVacancyCount(listing);
    const companyName = String(listing.company || '').trim();
    let companyLine = null;
    if (companyName) {
      companyLine = document.createElement('p');
      companyLine.className = 'internship-listing-company';
      companyLine.style.cssText = 'margin:4px 0 10px;font-weight:600;opacity:.85';
      companyLine.append(createIcon('fa-building'), document.createTextNode(' ' + companyName));
    }
    const chips = document.createElement('div');
    chips.className = 'internship-listing-chips';
    const vacancyChip = document.createElement('span');
    vacancyChip.className = 'internship-listing-vacancies';
    const isClosed = listing.closed === true || String(listing.status || '').toLowerCase() === 'closed';
    if (isClosed) {
      card.classList.add('is-closed');
      vacancyChip.classList.add('no-vacancies');
      vacancyChip.textContent = 'No live vacancies';
    } else if (vacancyCount > 0) {
      vacancyChip.classList.add('has-vacancies');
      vacancyChip.textContent = `${vacancyCount} ${vacancyCount === 1 ? 'vacancy' : 'vacancies'}`;
    } else if (vacancyCount === 0) {
      vacancyChip.classList.add('no-vacancies');
      vacancyChip.textContent = 'No vacancies right now';
    } else {
      vacancyChip.classList.add('availability-pending');
      vacancyChip.textContent = 'Availability to be confirmed';
    }
    chips.append(
      vacancyChip,
      createChip('internship-listing-chip', 'fa-briefcase', listing.department),
      createChip('internship-listing-chip', 'fa-clock', listing.duration),
      (() => {
        const amount = String(listing.stipend || '').trim();
        if (!amount) return createChip('internship-listing-chip internship-listing-unpaid', 'fa-circle-info', 'Unpaid internship');
        const paid = createChip('internship-listing-chip internship-listing-paid', 'fa-money-bill-wave', 'Paid: ' + amount);
        paid.style.cssText = 'background:#ECFDF5;border-color:#A7F3D0;color:#065F46';
        return paid;
      })()
    );

    const description = document.createElement('p');
    description.className = 'internship-listing-description';
    description.textContent = listing.description || '';

    const keywords = Array.isArray(listing.keywords) ? listing.keywords : [];
    const responsibilities = document.createElement('ul');
    responsibilities.className = 'internship-listing-responsibilities';
    keywords.slice(0, 3).forEach(keyword => {
      const item = document.createElement('li');
      item.append(createIcon('fa-circle-check'), document.createTextNode(keyword));
      responsibilities.append(item);
    });

    const tags = document.createElement('ul');
    tags.className = 'internship-listing-keywords';
    tags.setAttribute('aria-label', 'Listing keywords');
    keywords.forEach(keyword => {
      const item = document.createElement('li');
      item.textContent = keyword;
      tags.append(item);
    });

    const footer = document.createElement('div');
    footer.className = 'internship-listing-footer';
    const details = document.createElement('button');
    const applyHref = (!isClosed && vacancyCount !== 0)
      ? (listing.applyLink || `apply.html?${new URLSearchParams({
          country: listing.country,
          city: listing.city,
          department: listing.department
        })}`)
      : '';
    details.type = 'button';
    details.className = 'internship-listing-details-link';
    details.append(document.createTextNode('View details '), createIcon('fa-arrow-right'));
    details.addEventListener('click', () => openCompanyPopup(listing, titleText, applyHref));

    let action;
    if (!isClosed && vacancyCount !== 0) {
      action = document.createElement('a');
      action.className = 'internship-listing-action';
      action.href = listing.applyLink || `apply.html?${new URLSearchParams({
        country: listing.country,
        city: listing.city,
        department: listing.department
      })}`;
      action.textContent = listing.isDemo === true ? 'Preview application' : 'Apply';
    } else {
      action = document.createElement('button');
      action.className = 'internship-listing-action is-unavailable';
      action.type = 'button';
      action.disabled = true;
      action.textContent = isClosed ? 'Applications closed' : 'Not accepting applications';
    }

    footer.append(details, action);
    card.append(header, location, ...(companyLine ? [companyLine] : []), chips, description, responsibilities, tags);
    if (isClosed && listing.closedMessage && listing.closedMessage !== 'No live vacancies') {
      const note = document.createElement('p');
      note.className = 'internship-listing-closed-note';
      note.textContent = listing.closedMessage;
      note.style.cssText = 'margin:12px 0 0;padding:10px 12px;border-left:4px solid #C2410C;background:#FFF7ED;border-radius:8px;font-weight:600;color:#7C2D12';
      card.append(note);
    }
    card.append(footer);
    return card;
  };

  window.InternAbroadListingCards = { create: create };
})();