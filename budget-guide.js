(function () {
  'use strict';

  var tables = document.getElementById('budget-guide-tables');
  var cityBudgets = window.InternAbroadCityBudgets;

  if (!tables || !cityBudgets) {
    throw new Error('The budget guide is missing required content or data.');
  }

  var defaultCities = [
    { slug: 'kuala-lumpur', country: 'Malaysia', name: 'Kuala Lumpur' },
    { slug: 'istanbul', country: 'Turkey', name: 'Istanbul' },
    { slug: 'dammam', country: 'Saudi Arabia', name: 'Dammam' },
    { slug: 'dubai', country: 'UAE', name: 'Dubai' },
    { slug: 'abu-dhabi', country: 'UAE', name: 'Abu Dhabi' },
    { slug: 'sharjah', country: 'UAE', name: 'Sharjah' },
    { slug: 'ajman', country: 'UAE', name: 'Ajman' },
    { slug: 'muscat', country: 'Oman', name: 'Muscat' },
    { slug: 'doha', country: 'Qatar', name: 'Doha' },
    { slug: 'kuwait-city', country: 'Kuwait', name: 'Kuwait City' },
    { slug: 'athens', country: 'Greece', name: 'Athens' },
    { slug: 'singapore', country: 'Singapore', name: 'Singapore' },
    { slug: 'berlin', country: 'Germany', name: 'Berlin' },
    { slug: 'hamburg', country: 'Germany', name: 'Hamburg' },
    { slug: 'toronto', country: 'Canada', name: 'Toronto' },
    { slug: 'miami', country: 'USA', name: 'Miami' }
  ];
  var defaultDurations = [
    { key: '1 Month', label: '1-Month Internship Budget' },
    { key: '3 Months', label: '3-Month Internship Budget' },
    { key: '6 Months', label: '6-Month Internship Budget' }
  ];
  var defaultColumns = [
    'Country & city',
    'Registration fee',
    'Shared accommodation & food',
    'Visa, flights & insurance*',
    'Estimated total'
  ];
  var numberFormat = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });

  function formatMoney(amount, symbol) {
    return (symbol || '₹') + numberFormat.format(Number(amount) || 0);
  }

  function createCell(tagName, text, scope) {
    var cell = document.createElement(tagName);
    cell.textContent = text;
    if (scope) {
      cell.scope = scope;
    }
    return cell;
  }

  function createAmountCell(amountOrRange, label, symbol) {
    var cell = document.createElement('td');
    cell.setAttribute('data-label', label);
    var amounts = Array.isArray(amountOrRange) ? amountOrRange : [amountOrRange];
    amounts.forEach(function (amount, index) {
      if (index > 0) {
        cell.append(document.createTextNode(' – '));
      }
      var value = document.createElement('span');
      value.className = 'budget-guide-amount';
      value.textContent = formatMoney(amount, symbol);
      cell.append(value);
    });
    return cell;
  }

  function createTable(duration, activeCities, columns, symbol) {
    var section = document.createElement('section');
    section.className = 'budget-guide-table-section';
    var heading = document.createElement('h3');
    heading.textContent = duration.label;
    section.append(heading);

    var scroll = document.createElement('div');
    scroll.className = 'destination-compare-scroll';
    var table = document.createElement('table');
    table.className = 'destination-comparison-table';
    table.setAttribute('aria-label', duration.label + ' by city');

    var header = document.createElement('thead');
    var headerRow = document.createElement('tr');
    columns.forEach(function (label) {
      headerRow.append(createCell('th', label, 'col'));
    });
    header.append(headerRow);
    table.append(header);

    var body = document.createElement('tbody');
    activeCities.forEach(function (city) {
      var list = city.budgets || [];
      var cityBudget = list.find(function (budget) {
        return budget.duration === duration.key;
      });
      if (!cityBudget) {
        return;
      }

      var row = document.createElement('tr');
      row.append(
        createCell('th', city.country + ', ' + city.name, 'row'),
        createAmountCell(cityBudget.registrationFee, columns[1], symbol),
        createAmountCell(cityBudget.accommodationAndFood, columns[2], symbol),
        createAmountCell(cityBudget.visaFlightsInsurance, columns[3], symbol),
        createAmountCell(cityBudget.total, columns[4], symbol)
      );
      body.append(row);
    });
    table.append(body);
    scroll.append(table);
    section.append(scroll);
    return section;
  }

  function renderGuide(cms) {
    var symbol = (cms && cms.currencySymbol) || '₹';
    var columns = defaultColumns.map(function (col, i) {
      return (cms && Array.isArray(cms.columns) && cms.columns[i]) || col;
    });
    var durations = defaultDurations.map(function (d) {
      return {
        key: d.key,
        label: (cms && cms.durations && cms.durations[d.key]) || d.label
      };
    });
    var activeCities = [];
    if (cms && cms.cities && typeof cms.cities === 'object') {
      var seen = {};
      Object.keys(cms.cities).forEach(function (slug) {
        var entry = cms.cities[slug];
        if (!entry || !Array.isArray(entry.budgets)) return;
        seen[slug] = true;
        activeCities.push({ slug: slug, country: entry.country || '', name: entry.name || slug, budgets: entry.budgets });
      });
      defaultCities.forEach(function (c) {
        if (!seen[c.slug] && Array.isArray(cityBudgets[c.slug]) && !(cms.removed && cms.removed[c.slug])) {
          activeCities.push({ slug: c.slug, country: c.country, name: c.name, budgets: cityBudgets[c.slug] });
        }
      });
    } else {
      activeCities = defaultCities.map(function (c) {
        return { slug: c.slug, country: c.country, name: c.name, budgets: cityBudgets[c.slug] || [] };
      });
    }
    var countryOrder = [];
    var byCountry = {};
    activeCities.forEach(function (c) {
      var ck = String(c.country || '').trim().toLowerCase();
      if (ck === 'united arab emirates') ck = 'uae';
      if (ck === 'united states' || ck === 'united states of america') ck = 'usa';
      if (!byCountry[ck]) {
        byCountry[ck] = [];
        countryOrder.push(ck);
      }
      byCountry[ck].push(c);
    });
    activeCities = countryOrder.reduce(function (acc, ck) {
      return acc.concat(byCountry[ck]);
    }, []);
    tables.replaceChildren();
    durations.forEach(function (duration) {
      tables.append(createTable(duration, activeCities, columns, symbol));
    });
  }

  renderGuide(null);
  if (window.CMS && window.CMS.ready) {
    window.CMS.ready.then(function (data) {
      if (data && data.settings && data.settings.city_budgets) {
        renderGuide(data.settings.city_budgets);
      }
    });
  }
})();
