(() => {
  'use strict';

  const destination = document.querySelector('[data-demo-countries]');
  if (!destination) return;

  const countries = destination.dataset.demoCountries
    .split(',')
    .map(country => country.trim())
    .filter(Boolean);
  const listings = window.InternAbroadInternships;
  if (!Array.isArray(listings)) {
    throw new Error('InternAbroadInternships must be loaded before destination listings are rendered.');
  }
  if (!window.InternAbroadListingCards || typeof window.InternAbroadListingCards.create !== 'function') {
    throw new Error('InternAbroadListingCards must be loaded before destination listings are rendered.');
  }

  const destinationListings = listings.filter(listing => countries.includes(listing.country));
  if (destinationListings.length === 0) {
    throw new Error(`No internship listings are configured for ${countries.join(', ')}.`);
  }

  const hero = destination.querySelector('.destination-hero');
  if (!hero) throw new Error('Destination listing pages must contain a .destination-hero section.');

  const section = document.createElement('section');
  section.className = 'section city-results-section destination-listings-section';
  section.setAttribute('aria-labelledby', 'destination-listings-title');

  const container = document.createElement('div');
  container.className = 'container';

  const heading = document.createElement('div');
  heading.className = 'city-results-heading';
  const title = document.createElement('h2');
  title.id = 'destination-listings-title';
  title.textContent = 'Internship listings';
  const description = document.createElement('p');
  description.textContent = 'Explore the sample listings and filter by department or search term.';
  heading.append(title, description);

  const controls = document.createElement('div');
  controls.className = 'city-filter-controls';
  const searchLabel = document.createElement('label');
  searchLabel.className = 'program-filter-field city-search-field';
  searchLabel.htmlFor = 'destination-listing-search';
  searchLabel.append(document.createTextNode('Search internships'));
  const search = document.createElement('input');
  search.id = 'destination-listing-search';
  search.type = 'search';
  search.placeholder = 'Search title, department, or keywords';
  search.autocomplete = 'off';
  searchLabel.append(search);

  const departmentLabel = document.createElement('label');
  departmentLabel.className = 'program-filter-field';
  departmentLabel.htmlFor = 'destination-listing-department';
  departmentLabel.append(document.createTextNode('Department'));
  const department = document.createElement('select');
  department.id = 'destination-listing-department';
  const allDepartments = document.createElement('option');
  allDepartments.value = 'all';
  allDepartments.textContent = 'All departments';
  department.append(allDepartments);
  const config = window.InternAbroadConfig;
  if (!config || !Array.isArray(config.domains)) {
    throw new Error('InternAbroadConfig.domains must be available to render destination filters.');
  }
  config.domains.forEach(domain => {
    const option = document.createElement('option');
    option.value = domain.name;
    option.textContent = domain.name;
    department.append(option);
  });
  departmentLabel.append(department);

  const clear = document.createElement('button');
  clear.className = 'btn btn-gold sm city-clear-button';
  clear.type = 'button';
  clear.textContent = 'Clear';
  controls.append(searchLabel, departmentLabel, clear);

  const notice = document.createElement('p');
  notice.className = 'internship-demo-notice';
  notice.setAttribute('role', 'status');
  notice.setAttribute('aria-live', 'polite');
  notice.textContent = 'Demo vacancies are fictional examples for layout preview only; they are not real job openings.';
  notice.hidden = !destinationListings.some(listing => listing.isDemo === true);

  const count = document.createElement('p');
  count.className = 'program-results-count city-results-count';
  count.setAttribute('role', 'status');
  count.setAttribute('aria-live', 'polite');
  count.setAttribute('aria-atomic', 'true');

  const grid = document.createElement('div');
  grid.className = 'program-card-grid city-listings-grid';
  grid.setAttribute('aria-live', 'polite');

  const emptyState = document.createElement('p');
  emptyState.className = 'city-no-results';
  emptyState.textContent = 'No sample listings match these filters. Try changing your search or clearing the filters.';
  emptyState.hidden = true;

  const render = () => {
    const query = search.value.trim().toLowerCase();
    const selectedDepartment = department.value;
    const matches = destinationListings.filter(listing => {
      const searchableText = [
        listing.title,
        listing.department,
        listing.city,
        listing.country,
        listing.duration,
        listing.description,
        ...(listing.keywords || [])
      ].join(' ').toLowerCase();
      return (selectedDepartment === 'all' || listing.department === selectedDepartment)
        && (!query || searchableText.includes(query));
    });

    const realCount = matches.filter(listing => listing.isDemo !== true).length;
    const demoCount = matches.length - realCount;
    const countParts = [];
    if (realCount > 0) {
      countParts.push(`${realCount} ${realCount === 1 ? 'internship' : 'internships'}`);
    }
    if (demoCount > 0) {
      countParts.push(`${demoCount} ${demoCount === 1 ? 'demo listing' : 'demo listings'}`);
    }
    const countLocation = countries.length === 1
      ? `in ${countries[0]}`
      : `across ${countries.join(', ')}`;
    count.textContent = `${countParts.join(' + ') || '0 internships'} ${countLocation}`;
    grid.replaceChildren(...matches.map(window.InternAbroadListingCards.create));
    emptyState.hidden = matches.length > 0;
  };

  search.addEventListener('input', render);
  department.addEventListener('change', render);
  clear.addEventListener('click', () => {
    search.value = '';
    department.value = 'all';
    render();
  });

  container.append(heading, controls, notice, count, grid, emptyState);
  section.append(container);
  const overview = destination.querySelector('[data-destination-overview]');
  if (overview) overview.after(section);
  else hero.after(section);
  render();

  /* CMS: apply each internship's open/closed status, and show CMS-added internships for these countries */
  if (window.CMS && window.CMS.ready) {
    window.CMS.ready.then(data => {
      const norm = value => String(value || '').trim().toLowerCase();
      const keyOf = l => [l.title, l.city, l.department].map(norm).join('|');
      const rows = (data.internships || []).filter(row => countries.some(c => norm(c) === norm(row.country)));
      if (!rows.length) return;
      const byKey = new Map(destinationListings.map(listing => [keyOf(listing), listing]));
      rows.forEach(row => {
        const closed = String(row.status || '').toLowerCase() === 'closed';
        const closedMessage = row.closed_message || 'No live vacancies';
        const existing = byKey.get(keyOf(row));
        if (existing) {
          existing.closed = closed;
          existing.closedMessage = closedMessage;
          return;
        }
        const listing = {};
        Object.keys(row).forEach(key => { if (row[key] !== null) listing[key] = row[key]; });
        listing.isDemo = row.demo === true;
        listing.applyLink = row.apply_link || '';
        listing.vacanciesUpdated = row.vacancies_updated || '';
        listing.keywords = row.keywords || [];
        listing.responsibilities = row.responsibilities || [];
        listing.closed = closed;
        listing.closedMessage = closedMessage;
        destinationListings.unshift(listing);
      });
      notice.hidden = !destinationListings.some(listing => listing.isDemo === true);
      render();
    });
  }
})();