(function () {
  'use strict';

  var elements = {
    view: document.getElementById('city-view'),
    notFound: document.getElementById('city-not-found'),
    title: document.getElementById('city-title'),
    breadcrumb: document.getElementById('city-breadcrumb'),
    country: document.getElementById('city-country'),
    description: document.getElementById('city-description'),
    heroCta: document.getElementById('city-hero-cta'),
    image: document.getElementById('city-image'),
    budget: document.getElementById('city-budget'),
    budgetCity: document.getElementById('city-budget-city'),
    budgetCountry: document.getElementById('city-budget-country'),
    budgetCards: document.getElementById('city-budget-cards'),
    search: document.getElementById('city-search'),
    department: document.getElementById('city-department'),
    clear: document.getElementById('city-clear'),
    demoNotice: document.getElementById('city-demo-notice'),
    count: document.getElementById('city-result-count'),
    listings: document.getElementById('city-listings'),
    emptyState: document.getElementById('city-no-listings'),
    noResults: document.getElementById('city-no-results')
  };

  if (Object.keys(elements).some(function (key) { return !elements[key]; })) {
    throw new Error('The city page is missing required content elements.');
  }

  var config = window.InternAbroadConfig;
  var utilities = window.InternAbroadCityUtils;
  var citySlug = new URLSearchParams(window.location.search).get('city');
  var city = utilities.getCityBySlug(citySlug);

  if (!city) {
    elements.view.hidden = true;
    elements.notFound.hidden = false;
    document.title = 'City not found | InternAbroad';
    return;
  }

  var destination = config.destinations.find(function (item) {
    return item.id === city.destinationId;
  });
  var cityListings = utilities.getListingsForCity(city.name);
  var description = city.description || '';

  elements.view.hidden = false;
  elements.view.classList.add('city-' + utilities.slugify(city.name));
  elements.breadcrumb.textContent = city.name;
  elements.country.textContent = city.country;
  var titleHighlight = document.createElement('span');
  titleHighlight.className = 'hero-highlight';
  titleHighlight.textContent = city.name;
  elements.title.replaceChildren(document.createTextNode('Internships in '), titleHighlight);
  elements.description.textContent = description;
  elements.heroCta.href = 'apply.html?' + new URLSearchParams({
    country: city.country,
    city: city.name
  }).toString();
  elements.heroCta.textContent = 'Ask about ' + city.name;
  elements.image.src = city.image || '';
  elements.image.alt = city.imageAlt || city.name;
  elements.image.style.removeProperty('display');
  var cityBudgets = window.InternAbroadCityBudgets;
  if (!cityBudgets || typeof cityBudgets !== 'object') {
    throw new Error('InternAbroadCityBudgets must be loaded before city pages are rendered.');
  }
  var cityBudget = cityBudgets[city.slug];
  if (cityBudget) {
    elements.budget.hidden = false;
    elements.budgetCity.textContent = city.name;
    elements.budgetCountry.textContent = city.country;
    renderBudget(cityBudget);
  } else {
    elements.budget.hidden = true;
  }
  elements.demoNotice.hidden = !cityListings.some(function (listing) {
    return listing.isDemo === true;
  });

  var metaDescription = document.querySelector('meta[name="description"]');
  var socialTitle = document.querySelector('meta[property="og:title"]');
  var socialDescription = document.querySelector('meta[property="og:description"]');
  document.title = 'Internships in ' + city.name + ', ' + city.country + ' | InternAbroad';
  if (metaDescription) {
    metaDescription.content = 'Explore internship listings in ' + city.name + ', ' + city.country + '. ' + description;
  }
  if (socialTitle) {
    socialTitle.content = document.title;
  }
  if (socialDescription) {
    socialDescription.content = 'Explore internship listings in ' + city.name + ', ' + city.country + '. ' + description;
  }

  config.domains.forEach(function (domain) {
    elements.department.add(new Option(domain.name, domain.name));
  });

  elements.search.value = new URLSearchParams(window.location.search).get('q') || '';

  function makeApplyHref(department) {
    var params = new URLSearchParams();
    params.set('country', city.country);
    params.set('city', city.name);
    if (department) {
      params.set('department', department);
    }
    return 'apply.html?' + params.toString();
  }

  function createMetaItem(label, value) {
    var item = document.createElement('div');
    item.className = 'program-card-meta-item';
    var labelElement = document.createElement('span');
    labelElement.textContent = label;
    var valueElement = document.createElement('strong');
    valueElement.textContent = value;
    item.append(labelElement, valueElement);
    return item;
  }

  function formatRupees(amount) {
    return '₹' + new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(amount);
  }

  function formatRange(range) {
    return formatRupees(range[0]) + '\u00a0– ' + formatRupees(range[1]);
  }

  function createBudgetRow(label, value, isTotal) {
    var row = document.createElement('div');
    row.className = isTotal ? 'city-budget-row city-budget-total' : 'city-budget-row';
    var rowLabel = document.createElement('span');
    rowLabel.textContent = label;
    var rowValue = document.createElement('strong');
    rowValue.textContent = value;
    row.append(rowLabel, rowValue);
    return row;
  }

  function createBudgetCard(budget) {
    var card = document.createElement('article');
    card.className = 'city-budget-card';
    var title = document.createElement('h3');
    title.textContent = budget.duration;
    var rows = document.createElement('div');
    rows.className = 'city-budget-rows';
    rows.append(
      createBudgetRow('Registration Fee', formatRupees(budget.registrationFee)),
      createBudgetRow('Shared Accommodation & Food', formatRange(budget.accommodationAndFood)),
      createBudgetRow('Visa, Flights & Insurance', formatRange(budget.visaFlightsInsurance)),
      createBudgetRow('Total Estimated Budget', formatRange(budget.total), true)
    );
    card.append(title, rows);
    return card;
  }

  function renderBudget(budgets) {
    elements.budgetCards.replaceChildren();
    budgets.forEach(function (budget) {
      elements.budgetCards.append(createBudgetCard(budget));
    });
  }

  function createListingCard(listing) {
    var card = document.createElement('article');
    card.className = 'program-card city-listing-card';
    var copy = document.createElement('div');
    copy.className = 'program-card-copy';

    var title = document.createElement('h3');
    title.textContent = listing.isDemo === true
      ? listing.title.replace(/^Demo:\s*/i, '')
      : listing.title;
    if (listing.isDemo === true) {
      var demoBadge = document.createElement('span');
      demoBadge.className = 'internship-listing-demo-badge';
      demoBadge.textContent = 'Demo';
      title.append(' ', demoBadge);
    }

    var meta = document.createElement('div');
    meta.className = 'program-card-meta city-listing-meta';
    meta.append(
      createMetaItem('Department', listing.department),
      createMetaItem('Duration', listing.duration)
    );

    var summary = document.createElement('p');
    var listingDescription = String(listing.description || '').trim();
    summary.textContent = listingDescription.length > 180
      ? listingDescription.slice(0, 177).trimEnd() + '...'
      : listingDescription;

    var footer = document.createElement('div');
    footer.className = 'program-card-footer';
    var apply = document.createElement('a');
    apply.className = 'program-card-apply';
    apply.href = makeApplyHref(listing.department);
    apply.textContent = listing.isDemo === true ? 'Preview application' : 'Apply';
    footer.append(apply);

    copy.append(title, meta, summary, footer);
    card.append(copy);
    return card;
  }

  function render() {
    var query = elements.search.value.trim().toLocaleLowerCase();
    var selectedDepartment = elements.department.value.toLocaleLowerCase();
    var matches = cityListings.filter(function (listing) {
      var departmentMatches = !selectedDepartment
        || String(listing.department || '').toLocaleLowerCase() === selectedDepartment;
      var searchableText = [
        listing.title,
        listing.department,
        listing.description
      ].concat(Array.isArray(listing.keywords) ? listing.keywords : [])
        .join(' ')
        .toLocaleLowerCase();

      return departmentMatches && (!query || searchableText.includes(query));
    });

    var realCount = matches.filter(function (listing) {
      return listing.isDemo !== true;
    }).length;
    var demoCount = matches.length - realCount;
    var countParts = [];
    if (realCount > 0) {
      countParts.push(realCount + (realCount === 1 ? ' internship' : ' internships'));
    }
    if (demoCount > 0) {
      countParts.push(demoCount + (demoCount === 1 ? ' demo listing' : ' demo listings'));
    }
    elements.count.textContent = (countParts.join(' + ') || '0 internships') + ' in ' + city.name;
    elements.listings.replaceChildren();
    elements.emptyState.replaceChildren();
    elements.emptyState.hidden = cityListings.length > 0;
    elements.noResults.hidden = cityListings.length === 0 || matches.length > 0;

    if (cityListings.length === 0) {
      var message = document.createElement('p');
      message.textContent = 'No listings published for ' + city.name + ' yet. Tell us your interest and our team will contact you';
      var apply = document.createElement('a');
      apply.className = 'btn btn-gold';
      apply.href = makeApplyHref('');
      apply.textContent = 'Apply';
      elements.emptyState.append(message, apply);
      return;
    }

    matches.forEach(function (listing) {
      elements.listings.append(createListingCard(listing));
    });
  }

  function updateSearchUrl() {
    var url = new URL(window.location.href);
    var query = elements.search.value.trim();
    if (query) {
      url.searchParams.set('q', query);
    } else {
      url.searchParams.delete('q');
    }
    window.history.replaceState({}, '', url);
    render();
  }

  elements.search.addEventListener('input', updateSearchUrl);
  elements.department.addEventListener('change', render);
  elements.clear.addEventListener('click', function () {
    elements.search.value = '';
    elements.department.value = '';
    updateSearchUrl();
    elements.search.focus();
  });
  window.addEventListener('popstate', function () {
    elements.search.value = new URLSearchParams(window.location.search).get('q') || '';
    render();
  });

  if (!destination) {
    throw new Error('The city destination could not be found in InternAbroadConfig.');
  }

  render();
})();
