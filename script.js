/* InternAbroad website scripts: vanilla JS, no dependencies */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const config = window.InternAbroadConfig || {};
  const DOMAIN_DATA = config.domains || [];
  const registrationFee = config.registrationFee;
  const formattedFeeAmount = registrationFee.amount.toLocaleString('en-IN');
  const feeAmountText = `${registrationFee.currencySymbol}${formattedFeeAmount}`;

  $$('[data-registration-fee]').forEach(element => {
    element.textContent = `${registrationFee.label}: ${feeAmountText}/-`;
  });
  $$('[data-fee-amount]').forEach(element => {
    element.textContent = feeAmountText;
  });
  $$('[data-fee-label]').forEach(element => {
    element.textContent = registrationFee.label;
  });
  $$('[data-fee-notice-summary]').forEach(element => {
    element.textContent = `${registrationFee.label} ${feeAmountText} · ${registrationFee.summaryUnpaidText} · ${registrationFee.summaryPlacementText}`;
  });
  $$('[data-unpaid-faq-answer]').forEach(element => {
    element.textContent = `No, ${registrationFee.unpaidText.toLowerCase()}`;
  });
  $$('[data-unpaid-notice]').forEach(element => {
    const text = $('.unpaid-notice-text', element);
    if (text) text.textContent = registrationFee.unpaidText;
  });
  $$('[data-placement-disclaimer]').forEach(element => {
    element.textContent = registrationFee.placementText;
  });
  $$('[data-other-costs]').forEach(element => {
    element.textContent = registrationFee.otherCosts;
  });
  $$('[data-fee-payment]').forEach(element => {
    element.textContent = registrationFee.paymentDetails;
  });
  $$('[data-fee-acknowledgement]').forEach(element => {
    element.textContent = registrationFee.acknowledgementTemplate
      .replace('{feeLabel}', registrationFee.label.toLowerCase())
      .replace('{amount}', feeAmountText);
  });
  const renderFeeList = (selector, items) => {
    $$(selector).forEach(list => {
      list.replaceChildren(...items.map(text => {
        const item = document.createElement('li');
        item.textContent = text;
        return item;
      }));
    });
  };
  renderFeeList('[data-fee-covers]', registrationFee.covers);
  renderFeeList('[data-fee-not-included]', registrationFee.notIncluded);
  const createUnpaidNotice = () => {
    const notice = document.createElement('p');
    notice.className = 'unpaid-notice';
    const icon = document.createElement('i');
    icon.className = 'fa-solid fa-circle-info';
    icon.setAttribute('aria-hidden', 'true');
    const text = document.createElement('span');
    text.className = 'unpaid-notice-text';
    text.textContent = registrationFee.unpaidText;
    notice.append(icon, text);
    return notice;
  };

  // TODO: Replace these destination-page placeholders with verified content before publishing.
  const createDestinationPlaceholderContent = name => ({
    overview: `Placeholder: Add a verified overview of internship opportunities in ${name}.`,
    popularFields: [
      `Placeholder: Confirm popular field 1 for ${name}.`,
      `Placeholder: Confirm popular field 2 for ${name}.`,
      `Placeholder: Confirm popular field 3 for ${name}.`
    ],
    reasons: [
      `Placeholder: Add a verified reason 1 to consider ${name}.`,
      `Placeholder: Add a verified reason 2 to consider ${name}.`,
      `Placeholder: Add a verified reason 3 to consider ${name}.`
    ],
    included: [
      `Placeholder: Confirm included item 1 for ${name}.`,
      `Placeholder: Confirm included item 2 for ${name}.`,
      `Placeholder: Confirm included item 3 for ${name}.`
    ],
    faqs: [
      {
        question: 'Which internship fields are available?',
        answer: `Placeholder: Confirm current fields and availability for ${name}.`
      },
      {
        question: 'What is the typical duration?',
        answer: `Placeholder: Confirm typical placement durations for ${name}.`
      },
      {
        question: 'What does the program include?',
        answer: `Placeholder: Confirm the services or resources available for ${name}.`
      }
    ],
    cta: `Placeholder: Add verified next-step guidance for prospective interns in ${name}.`
  });

  // TODO: Confirm these placeholder quick facts with destination program owners.
  const DESTINATION_HERO_CONFIG = {
    germany: {
      name: 'Germany',
      content: createDestinationPlaceholderContent('Germany'),
      image: 'assets/images/destinations/germany-berlin-tv-tower.webp',
      alt: 'Berlin TV Tower rising above the city beneath a bright blue sky',
      accent: 'rgba(127, 29, 29, 0.20)',
      flags: [{ image: 'assets/images/flags/germany.svg', alt: 'Flag of Germany' }],
      facts: ['Popular fields: IT, Engineering', 'Typical duration: 3-6 months', 'Language: English / German']
    },
    uae: {
      name: 'UAE',
      content: createDestinationPlaceholderContent('UAE'),
      image: 'assets/images/destinations/uae-dubai-burj-khalifa.webp',
      alt: "Burj Khalifa towering above downtown Dubai's modern skyline",
      accent: 'rgba(245, 158, 11, 0.20)',
      flags: [{ image: 'assets/images/flags/uae.svg', alt: 'Flag of the United Arab Emirates' }],
      facts: ['Popular fields: Business, IT', 'Typical duration: 3-6 months', 'Language: English / Arabic']
    },
    singapore: {
      name: 'Singapore',
      content: createDestinationPlaceholderContent('Singapore'),
      image: 'assets/images/destinations/singapore-skyline.webp',
      alt: 'Singapore skyline and Singapore Flyer beside the waterfront',
      accent: 'rgba(190, 18, 60, 0.20)',
      flags: [{ image: 'assets/images/flags/singapore.svg', alt: 'Flag of Singapore' }],
      facts: ['Popular fields: IT, Finance', 'Typical duration: 3-6 months', 'Language: English / Mandarin']
    },
    gcc: {
      name: 'GCC Countries',
      content: createDestinationPlaceholderContent('GCC Countries'),
      image: 'assets/images/destinations/gcc-riyadh-kingdom-centre.webp',
      alt: "Riyadh's illuminated Kingdom Centre tower rises above the surrounding city at night",
      accent: 'rgba(15, 118, 110, 0.20)',
      flags: [
        { image: 'assets/images/flags/saudi-arabia.svg', alt: 'Flag of Saudi Arabia' },
        { image: 'assets/images/flags/uae.svg', alt: 'Flag of the United Arab Emirates' },
        { image: 'assets/images/flags/qatar.svg', alt: 'Flag of Qatar' },
        { image: 'assets/images/flags/kuwait.svg', alt: 'Flag of Kuwait' }
      ],
      facts: ['Popular fields: Business, Engineering', 'Typical duration: 3-6 months', 'Language: English / Arabic']
    }
  };

  const renderDestinationContent = (mount, destination, applyHref, advisorHref) => {
    const makeSection = (id, title, isAlt = false) => {
      const section = document.createElement('section');
      section.className = `section destination-content-section${isAlt ? ' alt' : ''}`;
      section.setAttribute('aria-labelledby', `destination-${id}-title`);

      const container = document.createElement('div');
      container.className = 'container';
      const heading = document.createElement('h2');
      heading.id = `destination-${id}-title`;
      heading.textContent = title;
      container.append(heading);
      section.append(container);

      return { section, container };
    };

    const makePlaceholderList = items => {
      const list = document.createElement('ul');
      list.className = 'destination-content-grid';
      items.forEach(text => {
        const item = document.createElement('li');
        item.className = 'destination-content-item';
        item.textContent = text;
        list.append(item);
      });
      return list;
    };

    const overview = makeSection('overview', 'Overview');
    const overviewText = document.createElement('p');
    overviewText.className = 'destination-placeholder';
    overviewText.textContent = destination.content.overview;
    overview.container.append(overviewText);

    const fields = makeSection('popular-fields', 'Popular fields', true);
    fields.container.append(makePlaceholderList(destination.content.popularFields));

    const reasons = makeSection('why-choose', `Why choose ${destination.name}`);
    reasons.container.append(makePlaceholderList(destination.content.reasons));

    const included = makeSection('whats-included', "What's included", true);
    included.container.append(makePlaceholderList(destination.content.included));

    const faq = makeSection('faq', 'FAQ');
    const faqList = document.createElement('div');
    faqList.className = 'destination-faq-list';
    destination.content.faqs.forEach(item => {
      const details = document.createElement('details');
      const question = document.createElement('summary');
      question.textContent = item.question;
      const answer = document.createElement('p');
      answer.textContent = item.answer;
      details.append(question, answer);
      faqList.append(details);
    });
    faq.container.append(faqList);

    const cta = document.createElement('section');
    cta.className = 'destination-country-cta';
    cta.setAttribute('aria-labelledby', 'destination-country-cta-title');
    const ctaImage = document.createElement('img');
    ctaImage.className = 'destination-country-cta-image';
    ctaImage.src = destination.image;
    ctaImage.alt = '';
    ctaImage.loading = 'lazy';
    ctaImage.decoding = 'async';

    const ctaInner = document.createElement('div');
    ctaInner.className = 'destination-country-cta-inner';
    const ctaCopy = document.createElement('div');
    ctaCopy.className = 'destination-country-cta-copy';
    const ctaHeading = document.createElement('h2');
    ctaHeading.id = 'destination-country-cta-title';
    ctaHeading.textContent = `Explore internships in ${destination.name}`;
    const ctaText = document.createElement('p');
    ctaText.className = 'destination-placeholder';
    ctaText.textContent = destination.content.cta;
    ctaCopy.append(ctaHeading, ctaText);

    const ctaActions = document.createElement('div');
    ctaActions.className = 'destination-country-cta-actions';
    const applyButton = document.createElement('a');
    applyButton.className = 'btn btn-gold';
    applyButton.href = applyHref;
    applyButton.textContent = `Apply for ${destination.name}`;
    const advisorButton = document.createElement('a');
    advisorButton.className = 'btn btn-ghost';
    advisorButton.href = advisorHref;
    advisorButton.textContent = 'Talk to an advisor';
    ctaActions.append(applyButton, advisorButton);
    ctaInner.append(ctaCopy, ctaActions);
    cta.append(ctaImage, ctaInner);

    mount.replaceChildren(overview.section, fields.section, reasons.section, included.section, faq.section, cta);
  };

  $$('[data-destination-hero]').forEach(hero => {
    const destination = DESTINATION_HERO_CONFIG[hero.dataset.destinationHero];
    if (!destination) throw new Error(`Missing destination hero config: ${hero.dataset.destinationHero}`);

    const image = document.createElement('img');
    image.className = 'destination-hero-image';
    image.src = destination.image;
    image.alt = destination.alt;
    image.fetchPriority = 'high';
    image.decoding = 'async';
    hero.style.setProperty('--destination-accent', destination.accent);
    hero.prepend(image);

    const crumb = $('.crumb', hero);
    const flags = document.createElement('span');
    flags.className = 'destination-hero-flags';
    destination.flags.forEach(flag => {
      const flagImage = document.createElement('img');
      flagImage.src = flag.image;
      flagImage.alt = flag.alt;
      flags.append(flagImage);
    });
    crumb.prepend(flags);

    const intro = $('p:not(.crumb)', hero);
    const facts = document.createElement('ul');
    facts.className = 'destination-hero-facts';
    facts.setAttribute('aria-label', 'Destination quick facts');
    destination.facts.forEach(fact => {
      const item = document.createElement('li');
      item.className = 'destination-hero-fact';
      item.textContent = fact;
      facts.append(item);
    });
    intro.after(facts);

    const applyButton = $('.btn-gold', hero);
    const actions = document.createElement('div');
    actions.className = 'destination-hero-actions';
    const advisorButton = document.createElement('a');
    advisorButton.className = 'btn btn-ghost';
    advisorButton.href = 'apply.html#apply';
    advisorButton.textContent = 'Talk to an advisor';
    applyButton.before(actions);
    actions.append(applyButton, advisorButton);

    const contentMount = $('[data-destination-content]', hero.parentElement);
    if (!contentMount) throw new Error(`Missing destination content mount: ${hero.dataset.destinationHero}`);
    renderDestinationContent(contentMount, destination, applyButton.href, advisorButton.href);
  });

  /* ---- Timeline duration cards: edit these plans separately ---- */
  const INTERNSHIP_TIMELINES = [
    {
      name: 'Short Internship',
      duration: '4-8 weeks',
      intakes: 'Jan / May / Sept',
      eligibility: 'Final-year students',
      included: ['Placement matching', 'Application guidance', 'Host organization orientation']
    },
    {
      name: 'Standard Internship',
      duration: '3-6 months',
      intakes: 'Jan / May / Sept',
      eligibility: 'Graduates and young professionals',
      included: ['Placement matching', 'Pre-departure support', 'Regular program check-ins']
    },
    {
      name: 'Extended Internship',
      duration: '6-12 months',
      intakes: 'Jan / May / Sept',
      eligibility: 'Graduates and young professionals',
      included: ['Placement matching', 'Long-term career guidance', 'Completion certificate support']
    }
  ];

  const DESTINATION_CARD_DATA = config.destinations || [];
  const CITY_PROFILE_COUNT = DESTINATION_CARD_DATA.reduce((count, destination) => {
    const cities = destination.countries
      ? destination.countries.reduce((cityCount, country) => cityCount + (country.cities || []).length, 0)
      : (destination.cities || []).length;
    return count + cities;
  }, 0);
  const STATS = [
    { key: 'destinations', label: 'Destinations', value: DESTINATION_CARD_DATA.length, suffix: '' },
    { key: 'departments', label: 'Departments', value: DOMAIN_DATA.length, suffix: '' },
    { key: 'cities', label: 'City profiles', value: CITY_PROFILE_COUNT, suffix: '' }
  ];
  const DESTINATION_DETAILS = Object.fromEntries(DESTINATION_CARD_DATA.map(destination => [destination.id, destination]));
  const getDestinationCities = destination => destination.countries
    ? destination.countries.flatMap(country => country.cities.map(city => ({ ...city, country: country.name })))
    : (destination.cities || []).map(city => ({ ...city, country: destination.formCountry || destination.name }));
  const getCityPageHref = city => {
    const slug = window.InternAbroadCityUtils
      ? window.InternAbroadCityUtils.slugify(city.name)
      : String(city.name).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    return `city.html?city=${encodeURIComponent(slug)}`;
  };
  const createCityCard = (city, linkToCity = false) => {
    const card = document.createElement(linkToCity ? 'a' : 'article');
    card.className = 'city-card';
    if (linkToCity) {
      card.href = getCityPageHref(city);
      card.setAttribute('aria-label', `View internships in ${city.name}`);
    }
    const image = document.createElement('img');
    image.src = city.image;
    image.alt = city.imageAlt || city.name;
    image.loading = 'lazy';
    image.decoding = 'async';
    const content = document.createElement('div');
    content.className = 'city-card-content';
    const title = document.createElement('h3');
    title.textContent = city.name;
    const description = document.createElement('p');
    description.textContent = city.description;
    content.append(title, description);
    if (linkToCity) {
      const action = document.createElement('span');
      action.className = 'city-card-link';
      action.textContent = 'View internships';
      const arrow = document.createElement('i');
      arrow.className = 'fa-solid fa-arrow-right';
      arrow.setAttribute('aria-hidden', 'true');
      action.append(arrow);
      content.append(action);
    }
    card.append(image, content);
    return card;
  };

  const homeDomainChips = $('#home-domain-chips');
  if (homeDomainChips) {
    homeDomainChips.replaceChildren(...DOMAIN_DATA.slice(0, 6).map(domain => {
      const link = document.createElement('a');
      link.className = 'home-domain-chip';
      link.href = `programs.html?domain=${encodeURIComponent(domain.id)}#internship-search`;
      const icon = document.createElement('i');
      icon.className = domain.icon;
      icon.setAttribute('aria-hidden', 'true');
      const label = document.createElement('span');
      label.textContent = domain.name;
      link.append(icon, label);
      return link;
    }));
  }

  $$('[data-domain-links]').forEach(container => {
    container.replaceChildren(...DOMAIN_DATA.map(domain => {
      const link = document.createElement('a');
      link.href = `programs.html?domain=${encodeURIComponent(domain.id)}`;
      link.textContent = domain.name;
      return link;
    }));
  });

  $$('[data-domain-chips]').forEach(container => {
    container.replaceChildren(...DOMAIN_DATA.map(domain => {
      const link = document.createElement('a');
      link.className = 'chip';
      link.href = `programs.html?domain=${encodeURIComponent(domain.id)}`;
      link.textContent = domain.name;
      return link;
    }));
  });
  $$('[data-domain-count]').forEach(element => {
    element.textContent = DOMAIN_DATA.length;
  });

  const destinationCardGrid = $('#destination-card-grid');
  if (destinationCardGrid) {
    destinationCardGrid.replaceChildren(...DESTINATION_CARD_DATA.map(destination => {
      const card = document.createElement('article');
      card.className = `dest ph ${destination.theme} destination-card`;

      const image = document.createElement('img');
      image.src = destination.image;
      image.alt = destination.imageAlt;
      image.loading = 'lazy';
      image.decoding = 'async';
      image.dataset.photoSource = destination.photoSource;

      const content = document.createElement('div');
      content.className = 'dest-t';
      const copy = document.createElement('div');
      copy.className = 'dest-copy';
      const heading = document.createElement('div');
      heading.className = 'destination-card-heading';
      const flags = document.createElement('div');
      flags.className = 'destination-card-flags';
      const flagImages = destination.flags.map(flagData => {
        const flag = document.createElement('img');
        flag.className = 'destination-card-flag';
        flag.src = flagData.image;
        flag.alt = flagData.alt;
        flag.loading = 'lazy';
        flag.decoding = 'async';
        return flag;
      });
      flags.append(...flagImages);
      if (destination.flags.length > 1) {
        flags.classList.add('destination-card-flags-region');
      }
      const title = document.createElement('h3');
      if (destination.flags.length > 1) {
        heading.classList.add('destination-card-heading-region');
        title.classList.add('destination-card-region-title');
        title.textContent = destination.name;
        heading.append(flags, title);
      } else {
        const name = document.createElement('span');
        name.textContent = destination.name;
        title.append(flags, name);
        heading.append(title);
      }
      const description = document.createElement('p');
      description.textContent = destination.description;
      const button = document.createElement('button');
      button.className = 'btn btn-gold sm destination-open';
      button.type = 'button';
      button.dataset.destination = destination.id;
      button.textContent = 'Explore Opportunities';
      copy.append(heading, description);
      content.append(copy, button);
      card.append(image, content);
      return card;
    }));
  }

  const overviewGrid = $('#destinations-overview-grid');
  if (overviewGrid) {
    overviewGrid.replaceChildren(...DESTINATION_CARD_DATA.map(destination => {
      const tile = document.createElement('article');
      tile.className = 'destination-tile';
      tile.dataset.destinationId = destination.id;
      const destinationLink = document.createElement('a');
      destinationLink.className = 'destination-tile-overlay-link';
      destinationLink.href = destination.href;
      destinationLink.setAttribute('aria-label', `Explore ${destination.name}`);
      const image = document.createElement('img');
      image.className = 'destination-tile-image';
      const opportunityImage = destination.opportunityImage;
      image.src = opportunityImage || destination.image;
      image.alt = opportunityImage ? destination.opportunityImageAlt : destination.imageAlt;
      image.loading = 'lazy';
      image.decoding = 'async';
      if (!opportunityImage) image.dataset.photoSource = destination.photoSource;
      const badge = document.createElement('span');
      badge.className = 'destination-tile-badge';
      badge.textContent = destination.popular === true ? 'Popular Destination' : 'Internship Destination';
      const content = document.createElement('div');
      content.className = 'destination-tile-content';
      const heading = document.createElement('div');
      heading.className = 'destination-tile-heading';
      const title = document.createElement('h2');
      title.className = 'destination-tile-title';
      if (destination.flags.length === 1) {
        const flag = document.createElement('span');
        flag.className = 'destination-flag';
        const flagImage = document.createElement('img');
        flagImage.className = 'destination-flag-image';
        flagImage.src = destination.flags[0].image;
        flagImage.alt = '';
        flag.append(flagImage);
        title.append(flag);
      } else {
        const flagGroup = document.createElement('span');
        flagGroup.className = 'destination-flag-group';
        flagGroup.setAttribute('aria-hidden', 'true');
        destination.flags.forEach(flagData => {
          const flag = document.createElement('img');
          flag.className = 'destination-flag-image';
          flag.src = flagData.image;
          flag.alt = '';
          flagGroup.append(flag);
        });
        title.append(flagGroup);
      }
      title.append(document.createTextNode(destination.name));
      const description = document.createElement('p');
      description.className = 'destination-tile-description';
      description.textContent = destination.description;
      const tags = document.createElement('ul');
      tags.className = 'destination-tile-tags';
      tags.setAttribute('aria-label', `Cities in ${destination.name}`);
      getDestinationCities(destination).forEach(city => {
        const item = document.createElement('li');
        const cityLink = document.createElement('a');
        cityLink.className = 'destination-tile-city-link';
        cityLink.href = getCityPageHref(city);
        const icon = document.createElement('i');
        icon.className = 'fa-solid fa-location-dot';
        icon.setAttribute('aria-hidden', 'true');
        const name = document.createElement('span');
        name.textContent = city.name;
        const action = document.createElement('span');
        action.className = 'destination-tile-city-action';
        action.textContent = 'View internships';
        cityLink.append(icon, name, action);
        item.append(cityLink);
        tags.append(item);
      });
      const action = document.createElement('a');
      action.className = 'destination-tile-action btn btn-gold sm';
      action.href = destination.href;
      action.setAttribute('aria-label', `Explore ${destination.name}`);
      action.append(document.createTextNode('Explore '));
      const arrow = document.createElement('i');
      arrow.className = 'fa-solid fa-arrow-right';
      arrow.setAttribute('aria-hidden', 'true');
      action.append(arrow);
      heading.append(title, action);
      content.append(heading, description, tags);
      tile.append(image, destinationLink, badge, content);
      return tile;
    }));
  }

  const destinationPage = $('[data-destination-page]');
  if (destinationPage) {
    const destination = DESTINATION_DETAILS[destinationPage.dataset.destinationPage];
    const cityGroupsContainer = $('[data-city-groups]', destinationPage);
    if (destination && cityGroupsContainer) {
      const appendCityCard = (container, city) => container.append(createCityCard(city, true));
      const appendCountryGroup = (name, flagImage, cities) => {
        const group = document.createElement('section');
        group.className = 'city-country-group';
        group.id = window.InternAbroadCityUtils.slugify(name);
        const heading = document.createElement('h3');
        heading.className = 'city-country-heading';
        if (flagImage) {
          const flag = document.createElement('img');
          flag.src = flagImage;
          flag.alt = '';
          flag.loading = 'lazy';
          flag.decoding = 'async';
          heading.append(flag);
        }
        heading.append(document.createTextNode(name));
        const grid = document.createElement('div');
        grid.className = 'city-card-grid';
        cities.forEach(city => appendCityCard(grid, city));
        group.append(heading, grid);
        cityGroupsContainer.append(group);
      };
      if (destination.countries) {
        cityGroupsContainer.classList.add('city-country-grid');
        destination.countries.forEach(country => {
          appendCountryGroup(country.name, country.flag, country.cities);
        });
      } else {
        const flag = destination.flags && destination.flags[0] ? destination.flags[0].image : '';
        appendCountryGroup(destination.formCountry || destination.name, flag, destination.cities || []);
      }
    }
  }

  const programCityGroups = $('#program-city-groups');
  if (programCityGroups) {
    programCityGroups.classList.add('program-city-country-grid');
    const appendCountryGroup = (name, flagImage, cities, destinationId) => {
      if (!cities.length) return;
      const group = document.createElement('section');
      group.className = 'city-country-group';
      group.dataset.destinationId = destinationId;
      const heading = document.createElement('h3');
      heading.className = 'city-country-heading';
      const flag = document.createElement('img');
      flag.src = flagImage;
      flag.alt = '';
      flag.loading = 'lazy';
      flag.decoding = 'async';
      heading.append(flag, document.createTextNode(name));
      const grid = document.createElement('div');
      grid.className = 'city-card-grid';
      cities.forEach(city => grid.append(createCityCard(city)));
      group.append(heading, grid);
      programCityGroups.append(group);
    };

    DESTINATION_CARD_DATA.forEach(destination => {
      if (destination.countries) {
        destination.countries.forEach(country => appendCountryGroup(country.name, country.flag, country.cities, destination.id));
      } else {
        appendCountryGroup(destination.name, destination.flags[0].image, destination.cities || [], destination.id);
      }
    });
  }

  const internshipGrid = $('#internship-program-grid');
  if (internshipGrid) {
    internshipGrid.innerHTML = INTERNSHIP_TIMELINES.map(program => `
      <article class="card internship-card">
        <h3>${program.name}</h3>
        <p class="unpaid-notice"><i class="fa-solid fa-circle-info" aria-hidden="true"></i><span class="unpaid-notice-text">${registrationFee.unpaidText}</span></p>
        <dl class="internship-details">
          <div><dt>Duration</dt><dd>${program.duration}</dd></div>
          <div><dt>Intake months</dt><dd>${program.intakes}</dd></div>
          <div><dt>Eligibility</dt><dd>${program.eligibility}</dd></div>
        </dl>
        <h4>What's included</h4>
        <ul class="internship-includes">
          ${program.included.map(item => `<li><i class="fa-solid fa-check"></i>${item}</li>`).join('')}
        </ul>
      </article>
    `).join('');
  }

  const statsGrid = $('#stats-grid');
  if (statsGrid) {
    statsGrid.innerHTML = STATS.map(stat => `
      <div><b class="count" data-count="${stat.value}" data-suffix="${stat.suffix}">0</b><span>${stat.label}</span></div>
    `).join('');
  }
  const heroStats = $('#hero-stats');
  if (heroStats) {
    heroStats.innerHTML = STATS.map(stat => `
      <div class="hero-stat"><strong>${stat.value.toLocaleString()}</strong><span>${stat.label}</span></div>
    `).join('');
  }
  $$('[data-site-stat]').forEach(element => {
    const stat = STATS.find(item => item.key === element.dataset.siteStat);
    if (!stat) throw new Error(`Unknown site statistic: ${element.dataset.siteStat}`);
    element.textContent = stat.value.toLocaleString();
  });

  const internshipSearchSection = $('#internship-search');
  if (internshipSearchSection) {
    const internshipListings = window.InternAbroadInternships;
    if (!Array.isArray(internshipListings)) {
      throw new Error('InternAbroadInternships must be loaded before initializing internship filters.');
    }

    const profileFilter = $('#internship-profile-filter', internshipSearchSection);
    const locationFilter = $('#internship-location-filter', internshipSearchSection);
    const departmentFilter = $('#internship-department-filter', internshipSearchSection);
    const durationFilter = $('#internship-duration-filter', internshipSearchSection);
    const clearFiltersButton = $('#clear-internship-filters', internshipSearchSection);
    const resultCount = $('#internship-result-count', internshipSearchSection);
    const demoNotice = $('#internship-demo-notice', internshipSearchSection);
    const listingsGrid = $('#internship-listings', internshipSearchSection);
    const emptyState = $('#internship-empty-state', internshipSearchSection);
    const noResults = $('#internship-no-results', internshipSearchSection);

    departmentFilter.replaceChildren(
      new Option('All departments', 'all'),
      ...DOMAIN_DATA.map(domain => new Option(domain.name, domain.name))
    );
    const cityUtils = window.InternAbroadCityUtils;
    if (!cityUtils || typeof cityUtils.getAllCities !== 'function') {
      throw new Error('InternAbroadCityUtils must be loaded before initializing internship filters.');
    }

    const locationLookup = new Map();
    const citiesByCountry = new Map();
    cityUtils.getAllCities().forEach(city => {
      if (!citiesByCountry.has(city.country)) {
        citiesByCountry.set(city.country, []);
      }
      citiesByCountry.get(city.country).push(city);
    });

    locationFilter.replaceChildren(new Option('All locations', ''));
    citiesByCountry.forEach((cities, country) => {
      const countrySlug = cityUtils.slugify(country);
      const group = document.createElement('optgroup');
      group.label = country;
      const countryValue = `country:${countrySlug}`;
      locationLookup.set(countryValue, { country: country });
      group.append(new Option(`All ${country} locations`, countryValue));
      cities.forEach(city => {
        const cityValue = `city:${countrySlug}:${city.slug}`;
        locationLookup.set(cityValue, { country: country, city: city.name });
        group.append(new Option(city.name, cityValue));
      });
      locationFilter.append(group);
    });

    const requestedDomain = new URLSearchParams(location.search).get('domain');
    const requestedDepartment = DOMAIN_DATA.find(domain => domain.id === requestedDomain);
    departmentFilter.value = requestedDepartment ? requestedDepartment.name : 'all';

    const createInternshipCard = listing => {
      const card = document.createElement('article');
      card.className = 'internship-listing-card';

      const header = document.createElement('div');
      header.className = 'internship-listing-header';
      const title = document.createElement('h4');
      title.textContent = listing.title;
      const department = document.createElement('span');
      department.className = 'internship-listing-department';
      department.textContent = listing.department;
      const badges = document.createElement('div');
      badges.className = 'internship-listing-badges';
      badges.append(department);
      if (listing.isDemo === true) {
        const demoBadge = document.createElement('span');
        demoBadge.className = 'internship-listing-demo-badge';
        demoBadge.textContent = 'Demo';
        badges.append(demoBadge);
      }
      header.append(title, badges);

      const details = document.createElement('dl');
      details.className = 'internship-listing-details';
      [
        ['Location', `${listing.city}, ${listing.country}`, 'fa-location-dot'],
        ['Duration', listing.duration, 'fa-calendar-days']
      ].forEach(([label, value, iconClass]) => {
        const detail = document.createElement('div');
        const term = document.createElement('dt');
        term.textContent = label;
        const description = document.createElement('dd');
        const icon = document.createElement('i');
        icon.className = `fa-solid ${iconClass}`;
        icon.setAttribute('aria-hidden', 'true');
        description.append(icon, document.createTextNode(` ${value}`));
        detail.append(term, description);
        details.append(detail);
      });

      const description = document.createElement('p');
      description.className = 'internship-listing-description';
      description.textContent = listing.description;

      const keywords = document.createElement('ul');
      keywords.className = 'internship-listing-keywords';
      keywords.setAttribute('aria-label', 'Listing keywords');
      listing.keywords.forEach(keyword => {
        const item = document.createElement('li');
        item.textContent = keyword;
        keywords.append(item);
      });

      const footer = document.createElement('div');
      footer.className = 'internship-listing-footer';
      const applyLink = document.createElement('a');
      applyLink.className = 'btn btn-gold';
      applyLink.href = listing.applyLink || `apply.html?${new URLSearchParams({
        country: listing.country,
        city: listing.city,
        department: listing.department
      }).toString()}`;
      applyLink.textContent = listing.isDemo === true ? 'Preview application' : 'Apply';
      footer.append(applyLink);

      card.append(header, details, description, keywords, footer);
      return card;
    };

    const updateInternshipResults = () => {
      const profileQuery = profileFilter.value.trim().toLowerCase();
      const selectedLocation = locationLookup.get(locationFilter.value);
      const selectedDepartment = departmentFilter.value;
      const durationQuery = durationFilter.value.trim().toLowerCase();
      const matchingListings = internshipListings.filter(listing => {
        const profileText = [listing.title, listing.department, listing.description, ...listing.keywords]
          .join(' ')
          .toLowerCase();
        return (!profileQuery || profileText.includes(profileQuery))
          && (!selectedLocation || (
            listing.country.toLowerCase() === selectedLocation.country.toLowerCase()
            && (!selectedLocation.city || listing.city.toLowerCase() === selectedLocation.city.toLowerCase())
          ))
          && (selectedDepartment === 'all' || listing.department === selectedDepartment)
          && (!durationQuery || listing.duration.toLowerCase().includes(durationQuery));
      });

      listingsGrid.replaceChildren(...matchingListings.map(createInternshipCard));
      const realCount = matchingListings.filter(listing => listing.isDemo !== true).length;
      const demoCount = matchingListings.length - realCount;
      const countParts = [];
      if (realCount > 0) {
        countParts.push(`${realCount} ${realCount === 1 ? 'internship' : 'internships'}`);
      }
      if (demoCount > 0) {
        countParts.push(`${demoCount} ${demoCount === 1 ? 'demo listing' : 'demo listings'}`);
      }
      resultCount.textContent = `${countParts.join(' + ') || '0 internships'} found`;
      demoNotice.hidden = !internshipListings.some(listing => listing.isDemo === true);
      emptyState.hidden = internshipListings.length > 0;
      noResults.hidden = internshipListings.length === 0 || matchingListings.length > 0;
    };

    [profileFilter, durationFilter].forEach(input => {
      input.addEventListener('input', updateInternshipResults);
    });
    [locationFilter, departmentFilter].forEach(select => {
      select.addEventListener('change', updateInternshipResults);
    });
    clearFiltersButton.addEventListener('click', () => {
      profileFilter.value = '';
      locationFilter.value = '';
      departmentFilter.value = 'all';
      durationFilter.value = '';
      updateInternshipResults();
    });
    updateInternshipResults();
  }

  const programDetailView = $('#program-detail-view');
  if (programDetailView) {
    const programDetailNotFound = $('#program-detail-not-found');
    const requestedDomain = new URLSearchParams(location.search).get('domain');
    const domain = DOMAIN_DATA.find(item => item.id === requestedDomain);

    if (!domain) {
      programDetailNotFound.hidden = false;
    } else {
      const setText = (selector, value) => {
        $(selector).textContent = value;
      };
      const fillList = (selector, items) => {
        const list = $(selector);
        list.replaceChildren(...items.map(text => {
          const item = document.createElement('li');
          item.textContent = text;
          return item;
        }));
      };

      document.title = `${domain.name} | InternAbroad`;
      const metaDescription = $('meta[name="description"]');
      if (metaDescription) metaDescription.content = domain.description;
      const ogTitle = $('meta[property="og:title"]');
      if (ogTitle) ogTitle.content = document.title;
      const ogDescription = $('meta[property="og:description"]');
      if (ogDescription) ogDescription.content = domain.description;

      setText('#program-detail-category', 'INTERNSHIP DEPARTMENT');
      setText('#program-detail-breadcrumb', domain.name);
      setText('#program-detail-title', domain.name);
      setText('#program-detail-summary', domain.description);
      setText('#program-detail-overview', domain.description);
      const image = $('#program-detail-image');
      image.src = domain.image;
      image.alt = domain.imageAlt;
      const applicationHref = `apply.html?domain=${encodeURIComponent(domain.id)}`;
      $('#program-detail-apply').href = applicationHref;
      $('#program-detail-consult').href = applicationHref;
      const enquiryHref = `https://wa.me/${config.whatsappNumber || ''}?text=${encodeURIComponent(`Hi, I'm interested in the ${domain.name} internship department. Could you share more details?`)}`;
      $('#program-detail-whatsapp').href = enquiryHref;
      $('#program-detail-whatsapp-cta').href = enquiryHref;
      fillList('#program-detail-activities', domain.responsibilities);

      const relatedGrid = $('#program-detail-related');
      const relatedDomains = DOMAIN_DATA.filter(item => item.id !== domain.id).slice(0, 3);
      relatedGrid.replaceChildren(...relatedDomains.map(relatedDomain => {
        const card = document.createElement('article');
        card.className = 'program-related-card';
        const link = document.createElement('a');
        link.href = `program-details.html?domain=${encodeURIComponent(relatedDomain.id)}`;
        const relatedImage = document.createElement('img');
        relatedImage.src = relatedDomain.image;
        relatedImage.alt = relatedDomain.imageAlt;
        relatedImage.loading = 'lazy';
        const category = document.createElement('span');
        category.textContent = 'INTERNSHIP DEPARTMENT';
        const title = document.createElement('h3');
        title.textContent = relatedDomain.name;
        const unpaidNotice = createUnpaidNotice();
        const action = document.createElement('span');
        action.className = 'program-related-action';
        action.textContent = 'View department →';
        link.append(relatedImage, category, title, unpaidNotice, action);
        card.append(link);
        return card;
      }));
      programDetailView.hidden = false;
    }
  }

  const destinationDialog = $('#destination-dialog');
  if (destinationDialog && typeof destinationDialog.showModal === 'function') {
    const destinationTitle = $('#destination-dialog-title');
    const destinationFields = $('#destination-fields');
    const destinationLanguages = $('#destination-languages');
    const destinationVisa = $('#destination-visa');
    const destinationDuration = $('#destination-duration');
    const destinationWhy = $('#destination-why-copy');
    const destinationPageLink = $('#destination-page-link');
    const closeDestinationDialog = $('.destination-dialog-close', destinationDialog);

    $$('.destination-open').forEach(button => button.addEventListener('click', () => {
      const destination = DESTINATION_DETAILS[button.dataset.destination];
      if (!destination) return;
      destinationTitle.textContent = destination.name;
      destinationFields.replaceChildren(...destination.fields.map(field => {
        const item = document.createElement('li');
        item.textContent = field;
        return item;
      }));
      destinationLanguages.textContent = destination.languages;
      destinationVisa.textContent = destination.visa;
      destinationDuration.textContent = destination.duration;
      destinationWhy.textContent = destination.why;
      destinationPageLink.href = destination.href;
      destinationDialog.showModal();
    }));

    closeDestinationDialog.addEventListener('click', () => destinationDialog.close());
    destinationDialog.addEventListener('click', event => {
      if (event.target === destinationDialog) destinationDialog.close();
    });
  }

  
  /* ---- Shared branding and contact details ---- */
  $$('[data-brand-name]').forEach(el => el.textContent = config.brandName || 'InternAbroad');
  $$('[data-email]').forEach(el => el.textContent = config.email || '');
  $$('[data-phone]').forEach(el => el.textContent = config.phone || '');
  $$('[data-address]').forEach(el => el.textContent = config.address || '');
  $$('[data-email-link]').forEach(el => el.href = 'mailto:' + (config.email || ''));
  $$('[data-phone-link]').forEach(el => el.href = 'tel:' + (config.phone || '').replace(/[^+\d]/g, ''));
  $$('[data-whatsapp]').forEach(el => {
    el.href = el.href.replace(/wa\.me\/[^?]+/, 'wa.me/' + (config.whatsappNumber || ''));
  });
  $$('[data-wa]').forEach(a => {
    a.href = a.href.includes('wa.me/')
      ? a.href.replace(/wa\.me\/[^?]+/, 'wa.me/' + (config.whatsappNumber || ''))
      : a.href;
  });

  /* ---- Shared announcement bar and header ---- */
  if (!$('.announcement')) {
    const announcement = document.createElement('div');
    announcement.className = 'announcement';
    announcement.innerHTML = '<a href="apply.html"></a>';
    document.body.prepend(announcement);
  }
  const announcementLink = $('.announcement a');
  if (announcementLink) {
    announcementLink.textContent = config.announcementText || 'Plan your 2027 International Internship - Apply today!';
    const chevron = document.createElement('i');
    chevron.className = 'fa-solid fa-chevron-right';
    chevron.setAttribute('aria-hidden', 'true');
    announcementLink.append(chevron);
    announcementLink.href = 'apply.html';
  }

  const navIn = $('.nav-in');
  if (navIn && !$('.nav-tools')) {
    const tools = document.createElement('div');
    tools.className = 'nav-tools';
    tools.innerHTML = '<a href="destinations.html" aria-label="Search opportunities"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i></a><a href="programs.html" aria-label="Saved internship programs"><i class="fa-regular fa-heart" aria-hidden="true"></i></a>';
    navIn.appendChild(tools);
  }

  const yr = $('#yr');
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---- Missing photos: hide broken <img> so the gradient fallback shows ---- */
  $$('img').forEach(img => {
    const hide = () => img.style.display = 'none';
    img.addEventListener('error', hide);
    if (img.complete && !img.naturalWidth) hide();
  });

  /* ---- Sticky nav, back-to-top ---- */
  const nav = $('#nav'), top = $('#top');
  const floatingActions = $('#program-detail-floating-actions');
  const floatingContent = $$('.program-detail-panel, .program-detail-apply-card, .program-related-card, .program-detail-cta');
  const updateFloatingActions = () => {
    if (!floatingActions) return;
    const controls = floatingActions.getBoundingClientRect();
    const overlapsContent = floatingContent.some(content => {
      const rect = content.getBoundingClientRect();
      return rect.top < controls.bottom && rect.bottom > controls.top
        && rect.left < controls.right && rect.right > controls.left;
    });
    floatingActions.classList.toggle('is-obstructing-content', overlapsContent);
  };
  const onScroll = () => {
    nav.classList.toggle('scrolled', scrollY > 40);
    top.classList.toggle('show', scrollY > 600);
    updateFloatingActions();
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  addEventListener('resize', updateFloatingActions, { passive: true });
  top.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
  const about = $('#about');
  if (about) {
    const aboutVisibility = new IntersectionObserver(([entry]) => {
      document.body.classList.toggle('about-in-view', entry.isIntersecting);
    });
    aboutVisibility.observe(about);
  }

  /* ---- Mobile menu ---- */
  const burger = $('#burger'), menu = $('#menu');
  if (menu) {
    const opportunityLink = $('a[href="destinations.html"]', menu);
    if (opportunityLink) {
      const findDestination = id => DESTINATION_CARD_DATA.find(destination => destination.id === id);
      const createDestinationMenuCountry = (id, name, href) => {
        const destination = findDestination(id);
        return {
          name,
          href,
          flag: destination && destination.flags ? destination.flags[0] : null,
          cities: destination ? (destination.cities || []) : []
        };
      };
      const gccDestination = findDestination('gcc');
      const createGccMenuCountry = (name, href) => {
        const country = gccDestination && Array.isArray(gccDestination.countries)
          ? gccDestination.countries.find(item => item.name === name)
          : null;
        return {
          name,
          href,
          flag: country ? { image: country.flag, alt: `Flag of ${name}` } : null,
          cities: country ? (country.cities || []) : []
        };
      };
      const uaeMenuCountry = createDestinationMenuCountry('uae', 'UAE', 'destination-uae.html');
      const uaeCityOrder = ['Dubai', 'Abu Dhabi', 'Ajman', 'Sharjah'];
      uaeMenuCountry.cities = uaeCityOrder
        .map(name => uaeMenuCountry.cities.find(city => city.name === name))
        .filter(Boolean);
      const regions = [
        {
          name: 'Asia',
          countries: [
            createDestinationMenuCountry('singapore', 'Singapore', 'destination-singapore.html'),
            {
              name: 'Malaysia',
              href: 'destination-malaysia.html',
              flag: { image: 'assets/images/flags/malaysia.svg', alt: 'Flag of Malaysia' },
              cities: []
            }
          ]
        },
        {
          name: 'Europe',
          countries: [
            createDestinationMenuCountry('germany', 'Germany', 'destination-germany.html'),
            {
              name: 'Turkey',
              href: 'destination-turkey.html',
              flag: { image: 'assets/images/flags/turkey.svg', alt: 'Flag of Turkey' },
              cities: []
            }
          ]
        },
        {
          name: 'Middle East',
          countries: [
            uaeMenuCountry,
            createGccMenuCountry('Qatar', 'destination-qatar.html'),
            createGccMenuCountry('Oman', 'destination-oman.html'),
            createGccMenuCountry('Kuwait', 'destination-kuwait.html'),
            createDestinationMenuCountry('saudi-arabia', 'Saudi Arabia', 'destination-saudi-arabia.html')
          ]
        },
        {
          name: 'North America',
          countries: [
            {
              name: 'USA',
              href: 'destination-usa.html',
              flag: { image: 'assets/images/flags/usa.svg', alt: 'Flag of the United States' },
              cities: []
            },
            {
              name: 'Canada',
              href: 'destination-canada.html',
              flag: { image: 'assets/images/flags/canada.svg', alt: 'Flag of Canada' },
              cities: []
            }
          ]
        }
      ];
      const dropdown = document.createElement('div');
      dropdown.className = 'nav-dropdown';
      opportunityLink.classList.add('nav-dropdown-trigger');
      opportunityLink.setAttribute('aria-haspopup', 'true');
      opportunityLink.setAttribute('aria-expanded', 'false');
      const arrow = document.createElement('i');
      arrow.className = 'fa-solid fa-chevron-down';
      arrow.setAttribute('aria-hidden', 'true');
      opportunityLink.append(arrow);
      opportunityLink.parentNode.insertBefore(dropdown, opportunityLink);
      dropdown.append(opportunityLink);

      const panel = document.createElement('div');
      panel.className = 'nav-dropdown-panel';
      panel.setAttribute('aria-label', 'Internship destinations');
      const allLink = document.createElement('a');
      allLink.className = 'nav-dropdown-all';
      allLink.href = 'destinations.html';
      allLink.textContent = 'Browse all opportunities';
      panel.append(allLink);

      regions.forEach((region, regionIndex) => {
        const section = document.createElement('section');
        section.className = 'nav-dropdown-region';
        const heading = document.createElement('h2');
        heading.id = `nav-dropdown-region-${regionIndex}`;
        heading.textContent = region.name;
        section.setAttribute('aria-labelledby', heading.id);
        section.append(heading);

        const countryList = document.createElement('ul');
        countryList.className = 'nav-dropdown-countries';
        region.countries.forEach(country => {
          const countryItem = document.createElement('li');
          countryItem.className = 'nav-dropdown-country';
          const countryLink = document.createElement('a');
          countryLink.className = 'nav-dropdown-country-link';
          countryLink.href = country.href;
          if (country.flag && country.flag.image) {
            const flag = document.createElement('img');
            flag.className = 'nav-dropdown-flag';
            flag.src = country.flag.image;
            flag.alt = '';
            flag.setAttribute('aria-hidden', 'true');
            countryLink.append(flag);
          }
          const countryName = document.createElement('span');
          countryName.textContent = country.name;
          countryLink.append(countryName);
          countryItem.append(countryLink);

          if (country.cities.length) {
            const cityList = document.createElement('ul');
            cityList.className = 'nav-dropdown-city-list';
            cityList.setAttribute('aria-label', `${country.name} city profiles`);
            country.cities.forEach(city => {
              const cityItem = document.createElement('li');
              const cityLink = document.createElement('a');
              cityLink.href = getCityPageHref(city);
              cityLink.textContent = city.name;
              cityItem.append(cityLink);
              cityList.append(cityItem);
            });
            countryItem.append(cityList);
          }
          countryList.append(countryItem);
        });
        section.append(countryList);
        panel.append(section);
      });
      dropdown.append(panel);

      const isMobileDropdown = () => matchMedia('(max-width: 960px)').matches;
      const setExpanded = expanded => opportunityLink.setAttribute('aria-expanded', String(expanded));
      const closeDropdown = () => {
        if (isMobileDropdown()) dropdown.classList.remove('open');
        setExpanded(false);
      };
      dropdown.addEventListener('mouseenter', () => {
        if (!isMobileDropdown()) setExpanded(true);
      });
      dropdown.addEventListener('mouseleave', () => {
        if (!dropdown.contains(document.activeElement)) closeDropdown();
      });
      dropdown.addEventListener('focusin', () => {
        if (!isMobileDropdown()) setExpanded(true);
      });
      dropdown.addEventListener('focusout', event => {
        if (!dropdown.contains(event.relatedTarget)) closeDropdown();
      });
      opportunityLink.addEventListener('click', event => {
        if (isMobileDropdown()) {
          event.preventDefault();
          const open = dropdown.classList.toggle('open');
          setExpanded(open);
        }
      });
    }
  }
  const setMenu = open => {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (!open) {
      const dropdown = $('.nav-dropdown', menu);
      if (dropdown) {
        dropdown.classList.remove('open');
        $('.nav-dropdown-trigger', dropdown).setAttribute('aria-expanded', 'false');
      }
    }
    if (open) nav.classList.add('scrolled'); else onScroll();
  };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  $$('a', menu).forEach(a => a.addEventListener('click', () => {
    if (a.classList.contains('nav-dropdown-trigger') && matchMedia('(max-width: 960px)').matches) return;
    setMenu(false);
  }));
  if (menu) {
    const currentPath = location.pathname.split('/').pop() || 'index.html';
    const currentPage = currentPath.startsWith('destination-') || currentPath === 'city.html'
      ? 'destinations.html'
      : currentPath.startsWith('program-')
        ? 'programs.html'
        : currentPath;
    $$('a', menu).forEach(link => {
      const href = link.getAttribute('href');
      const linkPage = href && href.split('#')[0].split('/').pop();
      const isHome = currentPage === 'index.html' && (href === '#home' || href === 'index.html#home');
      if (isHome || (linkPage === currentPage && currentPage !== 'index.html')) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      }
    });
  }

  $$('.footer').forEach(footer => {
    if ($('.socials', footer)) return;
    const firstColumn = $('.container > div', footer);
    if (!firstColumn) return;
    const socials = document.createElement('div');
    socials.className = 'socials';
    socials.setAttribute('aria-hidden', 'true');
    socials.innerHTML = '<span><i class="fa-brands fa-linkedin-in"></i></span><span><i class="fa-brands fa-instagram"></i></span><span><i class="fa-brands fa-facebook-f"></i></span>';
    firstColumn.append(socials);
  });

  /* ---- Scroll reveal ---- */
  const revealEls = $$('.card, .dest, .steps li, .faq details, .form, .slider, .timeline-step, #about .about-image');
  revealEls.forEach((el, i) => { el.classList.add('rv'); el.style.setProperty('--i', i % 4); });
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); setTimeout(() => e.target.classList.remove('rv', 'in'), 1300); }
  }), { threshold: .12 });
  revealEls.forEach(el => io.observe(el));

  /* ---- Counters: animate config-derived facts when they enter the viewport ---- */
  const co = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.count;
    co.unobserve(el);
    if (!(end > 0)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = end + (el.dataset.suffix || '');
      return;
    }
    let n = 0; const step = Math.max(1, Math.ceil(end / 60));
    const t = setInterval(() => { n = Math.min(end, n + step); el.textContent = n + (el.dataset.suffix || ''); if (n >= end) clearInterval(t); }, 25);
  }), { threshold: .5 });
  $$('.count').forEach(el => co.observe(el));

  /* ---- FAQ: one open at a time ---- */
  const faqs = $$('.faq details');
  faqs.forEach(d => d.addEventListener('toggle', () => {
    if (d.open) faqs.forEach(o => o !== d && (o.open = false));
  }));

  /* ---- Testimonial slider (home page only) ---- */
  const slides = $$('.slide'), dots = $('#dots'), prevBtn = $('#prev'), nextBtn = $('#next');
  if (slides.length && dots && prevBtn && nextBtn) {
    let cur = 0, timer;
    slides.forEach(() => dots.appendChild(document.createElement('i')));
    const show = i => {
      cur = (i + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle('on', k === cur));
      $$('i', dots).forEach((d, k) => d.classList.toggle('on', k === cur));
    };
    const auto = () => { clearInterval(timer); timer = setInterval(() => show(cur + 1), 6000); };
    prevBtn.onclick = () => { show(cur - 1); auto(); };
    nextBtn.onclick = () => { show(cur + 1); auto(); };
    show(0); auto();
  }

  /* ---- Destination buttons pre-select the country in the form ---- */
  $$('[data-country]').forEach(b => b.addEventListener('click', () => {
    const sel = $('#country');
    if (!sel) return;
    const opt = [...sel.options].find(o => o.text.startsWith(b.dataset.country));
    if (opt) {
      sel.value = opt.value;
      sel.dispatchEvent(new Event('change'));
    }
  }));

  /* ---- Application form validation and Web3Forms submission ---- */
  const form = $('#form'), ok = $('#ok'), formError = $('#form-error');
  if (form && ok && formError) {
    const rules = {
      email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || 'Enter a valid email address.',
      countryCode: v => /^\+[1-9]\d{0,3}$/.test(v) || 'Enter a country calling code, such as +91.',
      phone: v => {
        const digits = v.replace(/\D/g, '');
        return (/^[\d\s().-]+$/.test(v) && digits.length >= 6 && digits.length <= 14)
          || 'Enter a phone number with 6 to 14 digits, excluding the country code.';
      }
    };

    function check(field) {
      const isRadio = field.type === 'radio';
      const radioGroup = isRadio
        ? $$('input[type="radio"]', form).filter(option => option.name === field.name)
        : [];
      const value = field.type === 'checkbox'
        ? field.checked
        : isRadio ? radioGroup.some(option => option.checked) : field.value.trim();
      const validationTarget = isRadio ? field.closest('fieldset') : field;
      const groupedField = field.closest('.phone-group, .phone-input-group');
      const consentField = field.closest('.consent-field');
      let message = '';
      if (field.required && !value) {
        message = field.type === 'checkbox'
          ? 'Please provide consent to submit your application.'
          : isRadio ? 'Please select an option.' : 'This field is required.';
      } else if (field.type === 'file' && field.files.length) {
        const file = field.files[0];
        if (!/\.pdf$/i.test(file.name) || (file.type && file.type !== 'application/pdf')) {
          message = 'Upload your CV as a PDF file.';
        } else if (file.size > 5 * 1024 * 1024) {
          message = 'Your CV must be 5 MB or smaller.';
        }
      } else if (value && rules[field.name]) {
        const result = rules[field.name](value);
        if (result !== true) message = result;
      }

      field.classList.toggle('bad', !!message);
      validationTarget.classList.toggle('bad', !!message);
      if (field.name === 'phone' && groupedField) groupedField.classList.toggle('bad', !!message);
      validationTarget.setAttribute('aria-invalid', message ? 'true' : 'false');
      const errorId = `${field.name}-error`;
      const errorContainer = isRadio ? validationTarget.parentElement : consentField ? consentField.parentElement : groupedField ? groupedField.parentElement : field.parentElement;
      const errorAnchor = consentField || groupedField || validationTarget;
      let error = errorContainer.querySelector(`#${errorId}`);
      const describedBy = (validationTarget.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean);
      if (message) {
        if (!error) {
          error = document.createElement('span');
          error.id = errorId;
          error.className = isRadio || consentField ? 'err full' : 'err';
          error.setAttribute('role', 'alert');
          errorAnchor.after(error);
        }
        error.textContent = message;
        if (!describedBy.includes(errorId)) describedBy.push(errorId);
      } else {
        if (error) error.remove();
        const remaining = describedBy.filter(id => id !== errorId);
        if (remaining.length) validationTarget.setAttribute('aria-describedby', remaining.join(' '));
        else validationTarget.removeAttribute('aria-describedby');
      }
      if (message) validationTarget.setAttribute('aria-describedby', describedBy.join(' '));
      return !message;
    }

    const formFields = $$('input, select, textarea', form).filter(field => field.name !== 'botcheck');
    formFields.forEach(field => {
      field.addEventListener('blur', () => check(field));
      field.addEventListener(field.type === 'checkbox' || field.type === 'file' || field.tagName === 'SELECT' ? 'change' : 'input', () => check(field));
    });

    const countrySelect = $('#country');
    const citySelect = $('#city');
    const domainSelect = $('#domain');
    const destinationByCountry = new Map(DESTINATION_CARD_DATA.map(destination => [destination.formCountry, destination]));
    const updateCityOptions = () => {
      if (!countrySelect || !citySelect) return;
      const destination = destinationByCountry.get(countrySelect.value);
      const placeholder = document.createElement('option');
      placeholder.value = '';
      placeholder.textContent = destination ? 'Select city' : 'Select a country first';
      citySelect.replaceChildren(placeholder);
      if (!destination) {
        citySelect.disabled = true;
        return;
      }
      const cities = destination.countries
        ? destination.countries.flatMap(country => country.cities.map(city => ({ ...city, group: country.name })))
        : destination.cities.map(city => ({ ...city, group: '' }));
      cities.forEach(city => {
        const option = document.createElement('option');
        option.value = city.group ? `${city.name} (${city.group})` : city.name;
        option.textContent = option.value;
        citySelect.append(option);
      });
      citySelect.disabled = false;
    };
    if (countrySelect && citySelect) {
      countrySelect.replaceChildren(new Option('Select country', ''));
      DESTINATION_CARD_DATA.forEach(destination => {
        const option = document.createElement('option');
        option.value = destination.formCountry;
        option.textContent = destination.formCountry;
        countrySelect.append(option);
      });
      countrySelect.addEventListener('change', updateCityOptions);
      form.addEventListener('reset', () => setTimeout(updateCityOptions, 0));
    }
    if (domainSelect) {
      domainSelect.replaceChildren(new Option('Select department', ''));
      DOMAIN_DATA.forEach(domain => {
        const option = document.createElement('option');
        option.value = domain.id;
        option.textContent = domain.name;
        domainSelect.append(option);
      });
    }

    const submitButton = $('#submit-application');
    const submitLabel = $('#submit-label');
    const submitSpinner = $('#submit-spinner');
    form.addEventListener('submit', async event => {
      event.preventDefault();
      ok.hidden = true;
      formError.hidden = true;

      const valid = formFields.map(check).every(Boolean);
      if (!valid) {
        formFields.find(field => field.classList.contains('bad')).focus();
        return;
      }
      if ($('[name=botcheck]', form).checked) {
        formError.textContent = 'We could not verify this submission. Please reload the page and try again.';
        formError.hidden = false;
        return;
      }

      const accessKey = window.InternAbroadFormConfig && window.InternAbroadFormConfig.web3formsAccessKey;
      if (!accessKey) {
        formError.textContent = 'The application form is not configured yet. Please contact our team directly.';
        formError.hidden = false;
        return;
      }

      const formData = new FormData(form);
      formData.set('access_key', accessKey);
      formData.set('subject', 'New InternAbroad Internship Application');
      formData.set('phone', `${formData.get('countryCode')} ${formData.get('phone')}`);
      formData.delete('countryCode');
      submitButton.disabled = true;
      submitButton.setAttribute('aria-busy', 'true');
      submitLabel.textContent = 'Sending application...';
      submitSpinner.hidden = false;

      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: formData
        });
        const result = await response.json();
        if (!response.ok || !result.success) {
          throw new Error(result.message || 'The form service could not accept your application.');
        }
        form.reset();
        ok.textContent = 'Your application was submitted successfully. Our team will be in touch soon.';
        ok.hidden = false;
        ok.scrollIntoView({ block: 'center' });
      } catch (error) {
        console.error('Application submission failed:', error);
        formError.textContent = 'We could not send your application. Please check your connection and try again; your entries have been kept.';
        formError.hidden = false;
        formError.scrollIntoView({ block: 'center' });
      } finally {
        submitButton.disabled = false;
        submitButton.removeAttribute('aria-busy');
        submitLabel.textContent = 'Submit My Application';
        submitSpinner.hidden = true;
      }
    });

    const params = new URLSearchParams(location.search);
    const normalizeOptionText = value => String(value || '').trim().toLowerCase();
    const requestedCountry = params.get('country');
    const countryDestination = DESTINATION_CARD_DATA.find(destination =>
      normalizeOptionText(destination.formCountry) === normalizeOptionText(requestedCountry)
      || (destination.countries || []).some(country =>
        normalizeOptionText(country.name) === normalizeOptionText(requestedCountry)
      )
    );
    const countryValue = countryDestination ? countryDestination.formCountry : requestedCountry;
    const countryOption = countrySelect && [...countrySelect.options].find(option =>
      normalizeOptionText(option.value) === normalizeOptionText(countryValue)
      || normalizeOptionText(option.textContent) === normalizeOptionText(countryValue)
    );

    if (countryOption) {
      countrySelect.value = countryOption.value;
      countrySelect.dispatchEvent(new Event('change', { bubbles: true }));

      const requestedCity = params.get('city');
      if (requestedCity && citySelect) {
        const requestedCityName = normalizeOptionText(requestedCity).replace(/\s+\([^)]*\)$/, '');
        const requestedGccCountry = countryDestination && countryDestination.countries
          ? countryDestination.countries.find(country =>
            normalizeOptionText(country.name) === normalizeOptionText(requestedCountry)
          )
          : null;
        const cityOption = [...citySelect.options].find(option => {
          const optionValue = normalizeOptionText(option.value);
          const optionCityName = optionValue.replace(/\s+\([^)]*\)$/, '');
          const matchesCity = optionValue === normalizeOptionText(requestedCity)
            || optionCityName === requestedCityName;
          const matchesCountry = !requestedGccCountry
            || optionValue.endsWith(' (' + normalizeOptionText(requestedGccCountry.name) + ')');
          return matchesCity && matchesCountry;
        });

        if (cityOption) {
          citySelect.value = cityOption.value;
          citySelect.dispatchEvent(new Event('change', { bubbles: true }));
        }
      }
    } else {
      updateCityOptions();
    }

    const requestedDepartment = params.get('department') || params.get('domain');
    if (domainSelect && requestedDepartment) {
      const matchingDepartment = [...domainSelect.options].find(option =>
        normalizeOptionText(option.value) === normalizeOptionText(requestedDepartment)
        || normalizeOptionText(option.textContent) === normalizeOptionText(requestedDepartment)
      );
      if (matchingDepartment) domainSelect.value = matchingDepartment.value;
    }
  }

  /* ---- Scroll progress bar + hero rings parallax ---- */
  const bar = $('#progress'), rings = $('.rings');
  addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    if (bar && max > 0) bar.style.width = (scrollY / max * 100) + '%';
    if (rings && scrollY < 900) rings.style.transform = `translateY(calc(-50% + ${scrollY * .15}px))`;
  }, { passive: true });

  /* ---- Card spotlight follows the pointer ---- */
  $$('.card').forEach(c => c.addEventListener('pointermove', e => {
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    c.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }));

  /* ---- Process line draws when visible ---- */
  const steps = $('.steps');
  if (steps) new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { steps.classList.add('go'); o.disconnect(); } }), { threshold: .3 }).observe(steps);

  /* ---- Highlight current section in the menu ---- */
  const links = $$('.menu a[href^="#"]:not(.btn)');
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  links.forEach(l => { const s = $(l.getAttribute('href')); if (s) spy.observe(s); });

  const programNav = $('.program-nav');
  if (programNav) {
    const programLinks = $$('.program-tabs a', programNav);
    const programSections = programLinks
      .map(link => $(link.getAttribute('href')))
      .filter(Boolean);
    let activeSectionId = '';
    const updateProgramNav = () => {
      const activationLine = (innerWidth <= 960 ? 108 : 128) + programNav.offsetHeight + 12;
      const currentSection = programSections
        .filter(section => section.getBoundingClientRect().top <= activationLine)
        .pop() || programSections[0];
      if (!currentSection || currentSection.id === activeSectionId) return;
      activeSectionId = currentSection.id;
      programLinks.forEach(link => {
        const isCurrent = link.hash === `#${activeSectionId}`;
        link.classList.toggle('active', isCurrent);
        if (isCurrent) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
      if (innerWidth <= 767) {
        const activeLink = programLinks.find(link => link.hash === `#${activeSectionId}`);
        if (activeLink) activeLink.scrollIntoView({ block: 'nearest', inline: 'center' });
      }
    };
    addEventListener('scroll', updateProgramNav, { passive: true });
    addEventListener('resize', updateProgramNav, { passive: true });
    updateProgramNav();
  }
})();
