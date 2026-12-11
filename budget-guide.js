(function () {
  'use strict';

  var tables = document.getElementById('budget-guide-tables');
  var cityBudgets = window.InternAbroadCityBudgets;

  if (!tables || !cityBudgets) {
    throw new Error('The budget guide is missing required content or data.');
  }

  var cities = [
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
  var durations = [
    { months: 1, label: '1-Month Internship Budget' },
    { months: 3, label: '3-Month Internship Budget' },
    { months: 6, label: '6-Month Internship Budget' }
  ];
  var numberFormat = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });

  function formatRupees(amount) {
    return '₹' + numberFormat.format(amount);
  }

  function createCell(tagName, text, scope) {
    var cell = document.createElement(tagName);
    cell.textContent = text;
    if (scope) {
      cell.scope = scope;
    }
    return cell;
  }

  function createAmountCell(amountOrRange, label) {
    var cell = document.createElement('td');
    cell.setAttribute('data-label', label);
    var amounts = Array.isArray(amountOrRange) ? amountOrRange : [amountOrRange];
    amounts.forEach(function (amount, index) {
      if (index > 0) {
        cell.append(document.createTextNode(' – '));
      }
      var value = document.createElement('span');
      value.className = 'budget-guide-amount';
      value.textContent = formatRupees(amount);
      cell.append(value);
    });
    return cell;
  }

  function createTable(duration) {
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
    [
      'Country & city',
      'Registration fee',
      'Shared accommodation & food',
      'Visa, flights & insurance*',
      'Estimated total'
    ].forEach(function (label) {
      headerRow.append(createCell('th', label, 'col'));
    });
    header.append(headerRow);
    table.append(header);

    var body = document.createElement('tbody');
    cities.forEach(function (city) {
      var cityBudget = cityBudgets[city.slug].find(function (budget) {
        return budget.duration === duration.months + ' Month' + (duration.months === 1 ? '' : 's');
      });
      if (!cityBudget) {
        return;
      }

      var row = document.createElement('tr');
      row.append(
        createCell('th', city.country + ', ' + city.name, 'row'),
        createAmountCell(cityBudget.registrationFee, 'Registration fee'),
        createAmountCell(cityBudget.accommodationAndFood, 'Shared accommodation & food'),
        createAmountCell(cityBudget.visaFlightsInsurance, 'Visa, flights & insurance*'),
        createAmountCell(cityBudget.total, 'Estimated total')
      );
      body.append(row);
    });
    table.append(body);
    scroll.append(table);
    section.append(scroll);
    return section;
  }

  if (!cities.length) {
    throw new Error('No city budget data is available for the budget guide.');
  }

  cities.forEach(function (city) {
    if (!Array.isArray(cityBudgets[city.slug])) {
      throw new Error('Missing budget data for ' + city.country + ', ' + city.name + '.');
    }
  });

  durations.forEach(function (duration) {
    tables.append(createTable(duration));
  });
})();
