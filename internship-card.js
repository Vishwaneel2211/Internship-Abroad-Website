(() => {
  'use strict';

  const savedListings = new Set();
  const countryNames = {
    UAE: 'United Arab Emirates',
    USA: 'United States'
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
    const details = document.createElement('a');
    const domain = window.InternAbroadConfig.domains.find(item => item.name === listing.department);
    details.className = 'internship-listing-details-link';
    details.href = domain
      ? `program-details.html?domain=${encodeURIComponent(domain.id)}`
      : 'programs.html';
    details.append(document.createTextNode('View details '), createIcon('fa-arrow-right'));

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