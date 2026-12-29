/* InternAbroad website scripts: vanilla JS, no dependencies */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const config = window.InternAbroadConfig || {};
  const DOMAIN_DATA = Array.isArray(config.domains) ? config.domains : [];
  const registrationFee = config.registrationFee;
  if (registrationFee) {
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
    renderFeeList('[data-fee-covers]', registrationFee.covers || []);
    renderFeeList('[data-fee-not-included]', registrationFee.notIncluded || []);
  }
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
      image: 'assets/images/opportunities/germany-header.png',
      alt: 'Colleagues collaborating in a German office overlooking the city',
      accent: 'rgba(127, 29, 29, 0.20)',
      flags: [{ image: 'assets/images/flags/germany.svg', alt: 'Flag of Germany' }],
      facts: ['Popular fields: IT, Engineering', 'Typical duration: 3-6 months', 'Language: English / German']
    },
    uae: {
      name: 'UAE',
      content: createDestinationPlaceholderContent('UAE'),
      image: 'assets/images/opportunities/uae-header.png',
      alt: 'Professionals collaborating in a Dubai office with the UAE flag and skyline',
      accent: 'rgba(245, 158, 11, 0.20)',
      flags: [{ image: 'assets/images/flags/uae.svg', alt: 'Flag of the United Arab Emirates' }],
      facts: ['Popular fields: Business, IT', 'Typical duration: 3-6 months', 'Language: English / Arabic']
    },
    singapore: {
      name: 'Singapore',
      content: createDestinationPlaceholderContent('Singapore'),
      image: 'assets/images/opportunities/singapore-header.png',
      alt: 'Professional working on a laptop overlooking Singapore’s skyline and flag',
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
    if (contentMount) {
      renderDestinationContent(contentMount, destination, applyButton.href, advisorButton.href);
    }
  });

  const fallbackDestinationHeroImages = {
    'Saudi Arabia': {
      src: 'assets/images/opportunities/dammam-header.png',
      alt: 'Professionals working in a Dammam office with the Saudi flag and waterfront'
    },
    Kuwait: {
      src: 'assets/images/opportunities/kuwait-header.png',
      alt: 'Professionals working in a Kuwait City office overlooking the waterfront'
    },
    Oman: {
      src: 'assets/images/opportunities/muscat-header.png',
      alt: 'Professionals working in an Oman office overlooking Muscat'
    },
    Qatar: {
      src: 'assets/images/destinations/gcc-doha.webp',
      alt: 'Doha skyline along the waterfront at dusk'
    },
    Greece: {
      src: 'assets/images/opportunities/greece-header.png',
      alt: 'Professional working in an office overlooking the Acropolis in Athens'
    },
    Canada: {
      src: 'assets/images/opportunities/canada-header.png',
      alt: 'Professional working in a Toronto office overlooking the CN Tower'
    },
    Malaysia: {
      src: 'assets/images/opportunities/malaysia-header.png',
      alt: 'Malaysian intern working on a laptop with Kuala Lumpur and the Malaysian flag in the background'
    },
    Turkey: {
      src: 'assets/images/opportunities/turkey-header.png',
      alt: 'Professionals working in an Istanbul office overlooking the Bosphorus'
    },
    USA: {
      src: 'assets/images/opportunities/miami-header.png',
      alt: 'Professionals collaborating in a Miami office overlooking the waterfront'
    }
  };
  $$('[data-demo-countries]').forEach(page => {
    const hero = $('.destination-hero', page);
    if (!hero || $('.destination-hero-image', hero)) return;

    const country = page.dataset.demoCountries.split(',')[0].trim();
    const imageConfig = fallbackDestinationHeroImages[country];
    if (!imageConfig) throw new Error(`Missing destination hero image: ${country}`);

    const image = document.createElement('img');
    image.className = 'destination-hero-image';
    image.src = imageConfig.src;
    image.alt = imageConfig.alt;
    image.fetchPriority = 'high';
    image.decoding = 'async';
    hero.prepend(image);

  });
  $$('.destination-hero').forEach(hero => {
    if ($('.destination-hero-decoration', hero)) return;
    const decoration = document.createElement('span');
    decoration.className = 'destination-hero-decoration';
    decoration.setAttribute('aria-hidden', 'true');
    const shape = document.createElement('span');
    shape.className = 'destination-hero-shape';
    decoration.append(shape);
    hero.append(decoration);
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

  const DESTINATION_CARD_DATA = Array.isArray(config.destinations) ? config.destinations : [];
  const CITY_PROFILE_COUNT = DESTINATION_CARD_DATA.reduce((count, destination) => {
    const cities = destination.countries
      ? destination.countries.reduce((cityCount, country) => cityCount + (country.cities || []).length, 0)
      : (destination.cities || []).length;
    return count + cities;
  }, 0);
  const BUILTIN_INTERNSHIP_FIELDS_COUNT = 19;
  const STATS = [
    { key: 'destinations', label: 'Destinations', value: DESTINATION_CARD_DATA.length, suffix: '' },
    { key: 'departments', label: 'Departments', value: BUILTIN_INTERNSHIP_FIELDS_COUNT, suffix: '' },
    { key: 'cities', label: 'City profiles', value: CITY_PROFILE_COUNT, suffix: '' }
  ];
  const DESTINATION_DETAILS = Object.fromEntries(DESTINATION_CARD_DATA.map(destination => [destination.id, destination]));
  const GCC_COUNTRY_ROUTES = {
    oman: { name: 'Oman', href: 'destination-oman.html' },
    qatar: { name: 'Qatar', href: 'destination-qatar.html' },
    kuwait: { name: 'Kuwait', href: 'destination-kuwait.html' }
  };
  const HOME_REGION_CONFIG = [
    { id: 'asia', name: 'Asia', description: 'Explore internship destinations across Asia.', countryIds: ['malaysia', 'singapore', 'turkey'] },
    { id: 'europe', name: 'Europe', description: 'Explore opportunities in European industries and workplaces.', countryIds: ['germany', 'greece'] },
    { id: 'middle-east', name: 'Middle East', description: 'Explore internship destinations across the Gulf and wider Middle East.', countryIds: ['kuwait', 'oman', 'qatar', 'saudi-arabia', 'uae'] },
    { id: 'north-america', name: 'North America', description: 'Explore internship destinations in Canada and the United States.', countryIds: ['canada', 'usa'] }
  ];
  const gccDestination = DESTINATION_DETAILS.gcc;
  const getHomepageCountry = id => {
    const destination = DESTINATION_DETAILS[id];
    if (destination) return destination;
    const route = GCC_COUNTRY_ROUTES[id];
    const country = gccDestination && route && (gccDestination.countries || []).find(item => item.name === route.name);
    if (!country) return null;
    return {
      id,
      name: country.name,
      href: route.href,
      flags: [{ image: country.flag, alt: `Flag of ${country.name}` }]
    };
  };
  const HOMEPAGE_REGIONS = HOME_REGION_CONFIG.map(region => ({
    ...region,
    countries: region.countryIds.map(getHomepageCountry).filter(Boolean)
  }));
  const HOMEPAGE_COUNTRIES = HOMEPAGE_REGIONS.flatMap(region => region.countries);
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
    const domainFallback = $('#home-domain-fallback');
    if (domainFallback) domainFallback.hidden = DOMAIN_DATA.length > 0;
    homeDomainChips.hidden = DOMAIN_DATA.length === 0;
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

  const destinationRegionGrid = $('#destination-region-grid');
  if (destinationRegionGrid) {
    const renderRegionGrid = regions => destinationRegionGrid.replaceChildren(...regions.filter(region => region.countries.length).map(region => {
      const details = document.createElement('details');
      details.className = 'destination-region';
      details.dataset.region = region.id;

      const summary = document.createElement('summary');
      const title = document.createElement('span');
      title.className = 'destination-region-title';
      title.textContent = region.name;
      const count = document.createElement('span');
      count.className = 'destination-region-count';
      count.textContent = `${region.countries.length} ${region.countries.length === 1 ? 'country' : 'countries'}`;
      const description = document.createElement('span');
      description.className = 'destination-region-description';
      description.textContent = region.description;
      summary.append(title, count, description);

      const countries = document.createElement('ul');
      countries.className = 'destination-region-countries';
      region.countries.forEach(country => {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.className = 'destination-region-country';
        link.href = country.href;
        const flagData = country.flags && country.flags[0];
        if (flagData) {
          const flag = document.createElement('img');
          flag.src = flagData.image;
          if (flagData.fallback) flag.onerror = () => { flag.onerror = null; flag.src = flagData.fallback; };
          flag.alt = '';
          flag.loading = 'lazy';
          flag.decoding = 'async';
          link.append(flag);
        }
        const name = document.createElement('span');
        name.textContent = country.name;
        link.append(name);
        item.append(link);
        countries.append(item);
      });

      details.append(summary, countries);
      return details;
    }));
    renderRegionGrid(HOMEPAGE_REGIONS);
    // CMS: countries and regions chosen in the CMS replace the built-in list
    if (window.CMS && window.CMS.ready) {
      window.CMS.ready.then(data => {
        if (!window.CMS.regionsOnCms(data)) return;
        const slug = text => String(text || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        const DESC = Object.fromEntries(HOME_REGION_CONFIG.map(region => [region.name, region.description]));
        const allCmsRegions = Array.isArray(data.regions) ? data.regions : [];
        const cmsRegions = allCmsRegions.filter(region => region.published !== false);
        const groups = new Map(cmsRegions.map(region => [region.name, { description: region.description, rows: [] }]));
        data.regionCountries.forEach(row => {
          if (!groups.has(row.region)) {
            if (allCmsRegions.length) return; // this region is hidden or removed under Regions
            groups.set(row.region, { description: '', rows: [] });
          }
          groups.get(row.region).rows.push(row);
        });
        const flagSources = row => {
          const code = /^[A-Za-z]{2}$/.test(row.country_code || '') ? row.country_code.toLowerCase() : '';
          const remote = code ? `https://flagcdn.com/w40/${code}.png` : '';
          if (row.flag_image && safe(row.flag_image)) return { image: row.flag_image, fallback: remote };
          return { image: `assets/images/flags/${slug(row.name)}.svg`, fallback: remote };
        };
        const safe = url => !/^\s*(javascript|data|vbscript):/i.test(url);
        const regions = [...groups].map(([name, group]) => ({
          id: slug(name),
          name,
          description: group.description || DESC[name] || `Explore internship destinations across ${name}.`,
          countries: group.rows.map(row => ({
            name: row.name,
            href: row.link && safe(row.link) ? row.link : `destination-${slug(row.name)}.html`,
            flags: [flagSources(row)]
          }))
        }));
        const visibleRegions = regions.filter(region => region.countries.length);
        destinationRegionGrid.dataset.cols = String(visibleRegions.length);
        renderRegionGrid(visibleRegions);
        destinationRegionGrid.hidden = !visibleRegions.length;
      });
    }
    const destinationFallback = $('#destination-fallback');
    const destinationFallbackLink = $('#destination-fallback-link');
    const fallbackHref = HOMEPAGE_COUNTRIES.length ? HOMEPAGE_COUNTRIES[0].href : 'destination-germany.html';
    if (destinationFallbackLink) destinationFallbackLink.href = fallbackHref;
    if (destinationFallback) destinationFallback.hidden = HOMEPAGE_COUNTRIES.length > 0;
    destinationRegionGrid.hidden = HOMEPAGE_COUNTRIES.length === 0;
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
  const heroStats = $('#hero-stats');
  const siteStatEls = $$('[data-site-stat]');
  const animateStatCounter = (el, fromVal) => {
    const end = Number(el.dataset.count) || 0;
    const suffix = el.dataset.suffix || '';
    if (el._statTimer) { cancelAnimationFrame(el._statTimer); el._statTimer = null; }
    if (end <= 0) { el.textContent = '0' + suffix; return; }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = end + suffix;
      return;
    }
    const start = Number.isFinite(fromVal) ? fromVal : 0;
    if (start === end) { el.textContent = end + suffix; return; }
    const t0 = performance.now(), dur = 750;
    const step = now => {
      const u = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - u, 3);
      const val = Math.round(start + (end - start) * eased);
      el.textContent = val + suffix;
      if (u < 1) el._statTimer = requestAnimationFrame(step);
      else { el._statTimer = null; el.textContent = end + suffix; }
    };
    el._statTimer = requestAnimationFrame(step);
  };
  const computeDynamicStats = data => {
    const slugOf = text => String(text || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const hasRegionsCms = !!(data && window.CMS && window.CMS.regionsOnCms(data));
    let destinationCount = DESTINATION_CARD_DATA.length;
    const visibleCountryNames = new Set();

    if (hasRegionsCms) {
      const allCmsRegions = Array.isArray(data.regions) ? data.regions : [];
      const visibleRegions = new Set(allCmsRegions.filter(r => r.published !== false).map(r => r.name));
      const visibleRows = (data.regionCountries || []).filter(row => !allCmsRegions.length || visibleRegions.has(row.region));
      visibleRows.forEach(row => {
        const key = slugOf(row.name);
        if (key) visibleCountryNames.add(key);
      });
      destinationCount = visibleCountryNames.size;
    } else {
      HOMEPAGE_COUNTRIES.forEach(c => { const k = slugOf(c.name); if (k) visibleCountryNames.add(k); });
    }

    const fieldsSetting = data && data.settings && data.settings.internship_fields;
    const departmentCount = (fieldsSetting && Array.isArray(fieldsSetting.items))
      ? fieldsSetting.items.filter(it => it && it.published !== false && String(it.title || '').trim()).length
      : BUILTIN_INTERNSHIP_FIELDS_COUNT;

    const citySet = new Set();
    const matchVisibleCountry = name => !hasRegionsCms || visibleCountryNames.has(slugOf(name));
    DESTINATION_CARD_DATA.forEach(dest => {
      if (Array.isArray(dest.countries)) {
        dest.countries.forEach(c => {
          if (!matchVisibleCountry(c.name)) return;
          (c.cities || []).forEach(city => { const s = slugOf(city.name); if (s) citySet.add(s); });
        });
      } else {
        if (!matchVisibleCountry(dest.formCountry || dest.name)) return;
        (dest.cities || []).forEach(city => { const s = slugOf(city.name); if (s) citySet.add(s); });
      }
    });
    if (data && Array.isArray(data.cities)) {
      data.cities.forEach(city => {
        if (hasRegionsCms) {
          const matchesCountry = visibleCountryNames.has(slugOf(city.country)) || visibleCountryNames.has(slugOf(city.destination_id));
          if (!matchesCountry) return;
        }
        const s = slugOf(city.name);
        if (s) citySet.add(s);
      });
    }

    return [
      { key: 'destinations', label: 'Destinations', value: destinationCount, suffix: '' },
      { key: 'departments', label: 'Departments', value: departmentCount, suffix: '' },
      { key: 'cities', label: 'City profiles', value: citySet.size, suffix: '' }
    ];
  };
  if (statsGrid) {
    statsGrid.innerHTML = STATS.map(stat => `
      <div><b class="count" data-stat-key="${stat.key}" data-count="${stat.value}" data-suffix="${stat.suffix}">0</b><span>${stat.label}</span></div>
    `).join('');
  }
  if (heroStats) {
    heroStats.innerHTML = STATS.map(stat => `
      <div class="hero-stat" data-stat-key="${stat.key}"><strong>${stat.value.toLocaleString()}</strong><span>${stat.label}</span></div>
    `).join('');
  }
  siteStatEls.forEach(element => {
    const stat = STATS.find(item => item.key === element.dataset.siteStat);
    if (!stat) throw new Error(`Unknown site statistic: ${element.dataset.siteStat}`);
    element.textContent = stat.value.toLocaleString();
  });
  if (window.CMS && window.CMS.ready && (statsGrid || heroStats || siteStatEls.length)) {
    window.CMS.ready.then(data => {
      const liveStats = computeDynamicStats(data);
      if (statsGrid) {
        liveStats.forEach(stat => {
          const el = statsGrid.querySelector(`b.count[data-stat-key="${stat.key}"]`);
          if (!el) return;
          const prevTarget = Number(el.dataset.count) || 0;
          el.dataset.count = String(stat.value);
          el.dataset.suffix = stat.suffix || '';
          if (el.dataset.counted === '1' && stat.value !== prevTarget) {
            animateStatCounter(el, parseInt(el.textContent, 10) || 0);
          }
        });
      }
      if (heroStats) {
        liveStats.forEach(stat => {
          const el = heroStats.querySelector(`.hero-stat[data-stat-key="${stat.key}"] strong`);
          if (el) el.textContent = stat.value.toLocaleString();
        });
      }
      siteStatEls.forEach(element => {
        const stat = liveStats.find(item => item.key === element.dataset.siteStat);
        if (!stat) return;
        element.dataset.hmCancelled = '1';
        element.textContent = stat.value.toLocaleString();
      });
    });
  }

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

    const departmentOptions = $('#internship-department-options', internshipSearchSection);
    if (departmentOptions) {
      departmentOptions.replaceChildren(
        ...[...DOMAIN_DATA.map(domain => domain.name), 'Remote'].map(name => {
          const opt = document.createElement('option');
          opt.value = name;
          return opt;
        })
      );
    } else if (departmentFilter && departmentFilter.tagName === 'SELECT') {
      departmentFilter.replaceChildren(
        new Option('All departments', 'all'),
        ...DOMAIN_DATA.map(domain => new Option(domain.name, domain.name)),
        new Option('Remote', 'Remote')
      );
    }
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
    internshipListings.forEach(listing => {
      if (!citiesByCountry.has(listing.country)) {
        citiesByCountry.set(listing.country, []);
      }
      const cities = citiesByCountry.get(listing.country);
      const citySlug = cityUtils.slugify(listing.city);
      if (!cities.some(city => city.slug === citySlug)) {
        cities.push({ name: listing.city, slug: citySlug });
      }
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
    departmentFilter.value = requestedDepartment ? requestedDepartment.name : (departmentFilter.tagName === 'SELECT' ? 'all' : '');

    const createInternshipCard = listing => {
      return window.InternAbroadListingCards.create(listing);
    };

    const updateInternshipResults = () => {
      const profileQuery = profileFilter.value.trim().toLowerCase();
      const selectedLocation = locationLookup.get(locationFilter.value);
      const departmentQuery = departmentFilter.value.trim().toLowerCase();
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
          && (!departmentQuery || departmentQuery === 'all' || String(listing.department || '').toLowerCase().includes(departmentQuery) || (departmentQuery === 'remote' && [listing.city, listing.country, listing.title].some(v => String(v || '').toLowerCase().includes('remote'))))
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

    [profileFilter, departmentFilter, durationFilter].forEach(input => {
      input.addEventListener('input', updateInternshipResults);
    });
    locationFilter.addEventListener('change', updateInternshipResults);
    clearFiltersButton.addEventListener('click', () => {
      profileFilter.value = '';
      locationFilter.value = '';
      departmentFilter.value = departmentFilter.tagName === 'SELECT' ? 'all' : '';
      durationFilter.value = '';
      updateInternshipResults();
    });
    updateInternshipResults();
    if (window.CMS && window.CMS.ready) {
      window.CMS.ready.then(data => {
        if (!Array.isArray(data.internships)) return;
        const mapped = data.internships.map(window.CMS.toListing);
        if (window.CMS.cmsOnly(data)) {
          // The website shows exactly what is in the CMS
          internshipListings.splice(0, internshipListings.length, ...mapped);
        } else {
          const keyOf = l => [l.title, l.city, l.department].map(x => String(x || '').trim().toLowerCase()).join('|');
          const byKey = new Map(mapped.map(l => [keyOf(l), l]));
          internshipListings.forEach((listing, i) => { const m = byKey.get(keyOf(listing)); if (m) { internshipListings[i] = m; byKey.delete(keyOf(listing)); } });
          internshipListings.push(...byKey.values());
        }
        updateInternshipResults();
      });
    }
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
        const action = document.createElement('span');
        action.className = 'program-related-action';
        action.textContent = 'View department →';
        link.append(relatedImage, category, title, action);
        card.append(link);
        return card;
      }));
      programDetailView.hidden = false;
    }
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
    tools.innerHTML = '<a href="#opportunities-menu" aria-label="Search opportunities"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i></a><a href="programs.html" aria-label="Saved internship programs"><i class="fa-regular fa-heart" aria-hidden="true"></i></a>';
    navIn.appendChild(tools);
  }

  const yr = $('#year');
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
  let scrollFrame = 0;
  addEventListener('scroll', () => {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => {
      scrollFrame = 0;
      onScroll();
    });
  }, { passive: true }); onScroll();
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
    const setupNavDropdown = (trigger, dropdown, panel, clickThrough) => {
      let toggle = trigger;
      if (clickThrough) {
        dropdown.classList.add('nav-dropdown-link');
        trigger.classList.add('nav-dropdown-page-link');
        toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.className = 'nav-dropdown-trigger nav-dropdown-toggle';
        toggle.setAttribute('aria-label', 'Open How It Works links');
      } else {
        trigger.classList.add('nav-dropdown-trigger');
      }
      toggle.setAttribute('aria-haspopup', 'true');
      toggle.setAttribute('aria-expanded', 'false');
      const arrow = document.createElement('i');
      arrow.className = 'fa-solid fa-chevron-down';
      arrow.setAttribute('aria-hidden', 'true');
      toggle.append(arrow);
      trigger.parentNode.insertBefore(dropdown, trigger);
      dropdown.append(trigger);
      if (clickThrough) dropdown.append(toggle);
      dropdown.append(panel);

      const isMobileDropdown = () => matchMedia('(max-width: 1200px)').matches;
      const setExpanded = expanded => {
        toggle.setAttribute('aria-expanded', String(expanded));
        dropdown.classList.toggle('open', expanded);
        if (clickThrough) {
          toggle.setAttribute('aria-label', (expanded ? 'Close' : 'Open') + ' How It Works links');
        }
      };
      const closeDropdown = () => {
        setExpanded(false);
      };
      dropdown.addEventListener('keydown', event => {
        if (event.key !== 'Escape') return;
        event.preventDefault();
        closeDropdown();
        toggle.focus({ preventScroll: true });
      });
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
      toggle.addEventListener('click', event => {
        event.preventDefault();
        const shouldToggle = isMobileDropdown() || event.detail === 0;
        setExpanded(shouldToggle ? !dropdown.classList.contains('open') : true);
      });
    };

    const opportunityAnchor = $('a[href="#opportunities-menu"]', menu);
    if (opportunityAnchor) {
      const opportunityLink = document.createElement('button');
      opportunityLink.type = 'button';
      opportunityLink.id = 'opportunities-menu';
      opportunityLink.textContent = 'Opportunities';
      opportunityLink.setAttribute('aria-controls', 'opportunities-panel');
      opportunityLink.setAttribute('aria-expanded', 'false');
      opportunityAnchor.replaceWith(opportunityLink);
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
            createDestinationMenuCountry('malaysia', 'Malaysia', 'destination-malaysia.html')
          ]
        },
        {
          name: 'Europe',
          countries: [
            createDestinationMenuCountry('germany', 'Germany', 'destination-germany.html'),
            createDestinationMenuCountry('greece', 'Greece', 'destination-greece.html'),
            createDestinationMenuCountry('turkey', 'Turkey', 'destination-turkey.html')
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
            createDestinationMenuCountry('usa', 'USA', 'destination-usa.html'),
            createDestinationMenuCountry('canada', 'Canada', 'destination-canada.html')
          ]
        }
      ];
      const dropdown = document.createElement('div');
      dropdown.className = 'nav-dropdown';

      const panel = document.createElement('div');
      panel.className = 'nav-dropdown-panel';
      panel.id = 'opportunities-panel';
      panel.setAttribute('aria-label', 'Internship destinations');

      const renderMenuRegions = menuRegions => {
        const list = menuRegions.filter(region => region.countries && region.countries.length);
        panel.hidden = !list.length;
        panel.style.setProperty('--nav-cols', String(Math.min(Math.max(list.length, 1), 5)));
        list.forEach((region, regionIndex) => {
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
              if (country.flag.fallback) flag.onerror = () => { flag.onerror = null; flag.src = country.flag.fallback; };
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
      };
      renderMenuRegions(regions);
      setupNavDropdown(opportunityLink, dropdown, panel);
      // CMS: the regions and countries chosen in the CMS also build this menu (cities come from the site data and the CMS Cities list)
      if (window.CMS && window.CMS.ready) {
        window.CMS.ready.then(data => {
          if (!window.CMS.regionsOnCms(data)) return;
          const slugOf = text => String(text || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
          const okUrl = url => !/^\s*(javascript|data|vbscript):/i.test(url);
          const builtIn = new Map(regions.flatMap(region => region.countries).map(country => [country.name.toLowerCase(), country]));
          const allCmsRegions = Array.isArray(data.regions) ? data.regions : [];
          const cmsRegions = allCmsRegions.filter(region => region.published !== false);
          const groups = new Map(cmsRegions.map(region => [region.name, []]));
          data.regionCountries.forEach(row => {
            if (!groups.has(row.region)) { if (allCmsRegions.length) return; groups.set(row.region, []); }
            groups.get(row.region).push(row);
          });
          const menuRegions = [...groups].map(([name, rows]) => ({
            name,
            countries: rows.map(row => {
              const own = builtIn.get(String(row.name).toLowerCase());
              const cities = own ? [...own.cities] : [];
              (data.cities || []).forEach(city => {
                const match = slugOf(city.country) === slugOf(row.name) || slugOf(city.destination_id) === slugOf(row.name);
                if (match && !cities.some(existing => slugOf(existing.name) === slugOf(city.name))) cities.push({ name: city.name });
              });
              const code = /^[A-Za-z]{2}$/.test(row.country_code || '') ? row.country_code.toLowerCase() : '';
              const remote = code ? `https://flagcdn.com/w40/${code}.png` : '';
              const image = row.flag_image && okUrl(row.flag_image) ? row.flag_image : `assets/images/flags/${slugOf(row.name)}.svg`;
              return {
                name: row.name,
                href: row.link && okUrl(row.link) ? row.link : `destination-${slugOf(row.name)}.html`,
                flag: { image, fallback: remote },
                cities
              };
            })
          }));
          panel.replaceChildren();
          renderMenuRegions(menuRegions.filter(region => region.countries.length));
        });
      }
    }

    const programsLink = $('a[href="programs.html"]', menu);
    if (programsLink) programsLink.textContent = 'View all programs';

  }
  const setMenu = open => {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (!open) {
      $$('.nav-dropdown', menu).forEach(dropdown => {
        dropdown.classList.remove('open');
        $('.nav-dropdown-trigger', dropdown).setAttribute('aria-expanded', 'false');
      });
    }
    if (open) nav.classList.add('scrolled'); else onScroll();
  };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  const opportunityLink = $('#opportunities-menu', menu);
  $$('a[href="#opportunities-menu"]').forEach(link => {
    if (link === opportunityLink) return;
    link.addEventListener('click', event => {
      event.preventDefault();
      if (matchMedia('(max-width: 1200px)').matches) setMenu(true);
      const dropdown = $('.nav-dropdown', menu);
      if (!dropdown || !opportunityLink) return;
      dropdown.classList.add('open');
      opportunityLink.setAttribute('aria-expanded', 'true');
      opportunityLink.focus({ preventScroll: true });
    });
  });
  $$('a', menu).forEach(a => a.addEventListener('click', () => {
    if (a.classList.contains('nav-dropdown-trigger')) return;
    setMenu(false);
  }));
  if (menu) {
    const currentPath = location.pathname.split('/').pop() || 'index.html';
    const isDestinationPage = currentPath.startsWith('destination-') || currentPath === 'city.html';
    const currentPage = currentPath.startsWith('program-') ? 'programs.html' : currentPath;
    $$('a, button', menu).forEach(link => {
      const href = link.getAttribute('href');
      const linkPage = href && href.split('#')[0].split('/').pop();
      const isHome = currentPage === 'index.html' && (href === '#home' || href === 'index.html#home');
      const isOpportunity = isDestinationPage && link.id === 'opportunities-menu';
      const isCurrentPageLink = linkPage === currentPage
        && currentPage !== 'index.html'
        && !link.closest('.nav-dropdown-panel');
      if (isHome || isOpportunity || isCurrentPageLink) {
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
  // Forms (e.g. the application form) are excluded so they're visible immediately on page load.
  const revealEls = $$('.card, .dest, .steps li, .faq details, .timeline-step, #about .about-image')
    .filter(el => !el.closest('form, .form'));
  revealEls.forEach((el, i) => { el.classList.add('rv'); el.style.setProperty('--i', i % 4); });
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); setTimeout(() => e.target.classList.remove('rv', 'in'), 1300); }
  }), { threshold: .12 });
  revealEls.forEach(el => io.observe(el));

  /* ---- Counters: animate config & CMS-derived facts when they enter the viewport ---- */
  const co = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    co.unobserve(el);
    el.dataset.counted = '1';
    animateStatCounter(el, 0);
  }), { threshold: .5 });
  $$('.count').forEach(el => co.observe(el));

  /* ---- FAQ: one open at a time ---- */
  const faqs = $$('.faq details');
  faqs.forEach(d => d.addEventListener('toggle', () => {
    if (d.open) faqs.forEach(o => o !== d && (o.open = false));
  }));

  /* ---- Client testimonials carousel (home page only) ---- */
  const testimonialTrack = document.getElementById('testimonial-track');
  const testimonialCarousel = document.getElementById('testimonial-carousel');
  const testimonialViewport = document.getElementById('testimonial-viewport');
  const testimonialPrevious = document.getElementById('testimonial-previous');
  const testimonialNext = document.getElementById('testimonial-next');
  const startTestimonials = (published, posters) => {
    const samples = [
      {
        name: 'Sample Candidate 1',
        title: 'Internship Participant',
        company: 'Destination to be added',
        rating: 5,
        text: 'The InternAbroad team helped me explore international internship opportunities and understand the steps toward gaining practical experience abroad.',
        avatar: 'C1',
        video: 'assets/videos/intro.mp4',
        poster: 'assets/images/video-poster.jpg',
        caption: 'Temporary intro video'
      },
      {
        name: 'Sample Candidate 2',
        title: 'Internship Participant',
        company: 'Destination to be added',
        rating: 5,
        text: 'The guidance made it easier to learn about internship programs and destinations and prepare for the next step in my career.',
        avatar: 'C2',
        video: 'assets/videos/intro.mp4',
        poster: 'assets/images/video-poster.jpg',
        caption: 'Temporary intro video'
      },
      {
        name: 'Sample Candidate 3',
        title: 'Young Professional',
        company: 'Destination to be added',
        rating: 5,
        text: 'An internship abroad can help build practical skills, experience a new culture, and grow a global professional network.',
        avatar: 'C3',
        video: 'assets/videos/intro.mp4',
        poster: 'assets/images/video-poster.jpg',
        caption: 'Temporary intro video'
      }
    ];
    // Published CMS testimonials replace the samples; the card design stays the same
    const posterMap = posters || {};
    const fromCms = (published || []).map(row => ({
      name: row.name || '',
      title: row.role,
      company: row.destination,
      rating: Math.min(5, Math.max(0, Math.round(row.rating ?? 5))),
      text: row.quote || '',
      avatar: (row.name || '').split(/\s+/).map(word => (word.match(/[\p{L}\p{N}]/u) || [''])[0]).join('').slice(0, 2).toUpperCase(),
      video: row.video_url || 'assets/videos/intro.mp4',
      poster: row.poster_url || posterMap[String(row.id)] || posterMap[row.name] || 'assets/images/video-poster.jpg',
      caption: row.headline || ''
    }));
    const reviews = fromCms.length ? fromCms : samples;
    const sampleNote = document.querySelector('.testimonial-sample-note');
    if (sampleNote) sampleNote.hidden = fromCms.length > 0;
    const svgNamespace = 'http://www.w3.org/2000/svg';
    const starPath = 'M12 2.2l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17l-5.8 3.1 1.1-6.5L2.6 9l6.5-.9L12 2.2z';
    const quotePath = 'M10 11H5.5C5.5 8.5 7 7 9 6L8 3C4.8 4 2.5 6.8 2.5 11v9h9v-9zm11 0h-4.5c0-2.5 1.5-4 3.5-5l-1-3c-3.2 1-5.5 3.8-5.5 8v9h9v-9z';
    const createSvg = (viewBox, path, className) => {
      const svg = document.createElementNS(svgNamespace, 'svg');
      const pathElement = document.createElementNS(svgNamespace, 'path');
      svg.setAttribute('viewBox', viewBox);
      svg.setAttribute('aria-hidden', 'true');
      if (className) svg.classList.add(className);
      pathElement.setAttribute('d', path);
      svg.appendChild(pathElement);
      return svg;
    };
    const avatarSource = initial => {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60"><circle cx="30" cy="30" r="29" fill="#F8FAFF"/><circle cx="30" cy="30" r="28.5" fill="none" stroke="#F97316"/><text x="30" y="39" text-anchor="middle" font-family="Manrope, sans-serif" font-size="26" font-weight="700" fill="#0F2A5C">${initial}</text></svg>`;
      return `data:image/svg+xml,${encodeURIComponent(svg)}`;
    };
    const createCard = (review, reviewIndex) => {
      const card = document.createElement('article');
      card.className = 'testimonial-card';
      card.setAttribute('role', 'group');
      card.setAttribute('aria-roledescription', 'slide');
      card.setAttribute('aria-label', `${reviewIndex + 1} of ${reviews.length}: ${review.name}`);

      const videoFrame = document.createElement('div');
      videoFrame.className = 'testimonial-video-frame';
      const video = document.createElement('video');
      video.className = 'testimonial-video';
      video.controls = true;
      video.preload = 'none';
      video.playsInline = true;
      video.poster = review.poster || 'assets/images/video-poster.jpg';
      video.setAttribute('aria-label', `Video for the testimonial from ${review.name}`);
      const videoSource = document.createElement('source');
      videoSource.src = review.video;
      videoSource.type = /\.webm($|\?)/i.test(review.video) ? 'video/webm' : 'video/mp4';
      video.appendChild(videoSource);
      videoFrame.appendChild(video);
      const videoNote = document.createElement('p');
      videoNote.className = 'testimonial-video-note';
      videoNote.textContent = review.caption ?? 'Temporary intro video';
      videoNote.dataset.caption = videoNote.textContent;

      const top = document.createElement('div');
      top.className = 'testimonial-card-top';
      const stars = document.createElement('div');
      stars.className = 'testimonial-stars';
      stars.setAttribute('role', 'img');
      stars.setAttribute('aria-label', `${review.rating} out of 5 stars`);
      for (let star = 0; star < review.rating; star += 1) {
        stars.appendChild(createSvg('0 0 24 24', starPath));
      }
      top.append(stars, createSvg('0 0 24 24', quotePath, 'testimonial-quote-icon'));

      const copy = document.createElement('blockquote');
      copy.className = 'testimonial-copy';
      copy.textContent = `“${review.text}”`;

      const divider = document.createElement('hr');
      divider.className = 'testimonial-divider';

      const author = document.createElement('div');
      author.className = 'testimonial-author';
      const avatar = document.createElement('img');
      avatar.className = 'testimonial-avatar';
      avatar.src = avatarSource(review.avatar);
      avatar.alt = `${review.name} avatar`;
      avatar.width = 60;
      avatar.height = 60;

      const details = document.createElement('div');
      const name = document.createElement('span');
      name.className = 'testimonial-author-name';
      name.textContent = review.name;
      const meta = document.createElement('span');
      meta.className = 'testimonial-author-meta';
      meta.textContent = [review.title, review.company].filter(Boolean).join(' · ');
      details.append(name, meta);
      author.append(avatar, details);
      card.append(videoFrame, videoNote, top, copy, divider, author);
      return card;
    };

    for (let copy = 0; copy < 3; copy += 1) {
      reviews.forEach((review, index) => testimonialTrack.appendChild(createCard(review, index)));
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const visibleCardCount = () => Math.round(Number.parseFloat(getComputedStyle(testimonialTrack).getPropertyValue('--visible-cards')) || 1);
    let currentIndex = reviews.length + Math.floor(visibleCardCount() / 2);
    let timer = null;
    let playbackPending = false;
    let hovering = false;
    let focused = false;
    let touchStartX = null;

    const updateCarousel = () => {
      const visibleCount = visibleCardCount();
      const visibleRadius = Math.floor(visibleCount / 2);
      const firstCard = testimonialTrack.firstElementChild;
      const gap = Number.parseFloat(getComputedStyle(testimonialTrack).columnGap) || 0;
      const cardWidth = firstCard.getBoundingClientRect().width;
      const step = cardWidth + gap;
      const centeredOffset = currentIndex * step + cardWidth / 2 - testimonialViewport.clientWidth / 2;
      testimonialTrack.style.transform = `translate3d(-${centeredOffset}px, 0, 0)`;
      Array.from(testimonialTrack.children).forEach((card, index) => {
        card.classList.toggle('is-active', index === currentIndex);
        const isVisible = Math.abs(index - currentIndex) <= visibleRadius;
        card.setAttribute('aria-hidden', String(!isVisible));
        if (isVisible) card.removeAttribute('inert');
        else card.setAttribute('inert', '');
        if (!isVisible) {
          const video = card.querySelector('video');
          if (video && !video.paused) video.pause();
        }
      });
    };
    const updateTimer = () => {
      window.clearInterval(timer);
      timer = null;
      const videoIsPlaying = Array.from(testimonialTrack.querySelectorAll('video')).some(video => !video.paused);
      if (!reducedMotion.matches && !hovering && !focused && !document.hidden && !videoIsPlaying && !playbackPending) {
        timer = window.setInterval(() => moveCarousel(1), 5000);
      }
    };
    const normalizeLoopPosition = () => {
      const reviewCount = reviews.length;
      let normalizedIndex = currentIndex;
      while (normalizedIndex < reviewCount) normalizedIndex += reviewCount;
      while (normalizedIndex >= reviewCount * 2) normalizedIndex -= reviewCount;
      if (normalizedIndex !== currentIndex) {
        currentIndex = normalizedIndex;
        testimonialTrack.style.transition = 'none';
        updateCarousel();
        testimonialTrack.offsetWidth;
        testimonialTrack.style.transition = '';
      }
    };
    const moveCarousel = direction => {
      currentIndex += direction;
      updateCarousel();
      if (reducedMotion.matches) normalizeLoopPosition();
      updateTimer();
    };

    testimonialPrevious.addEventListener('click', () => moveCarousel(-1));
    testimonialNext.addEventListener('click', () => moveCarousel(1));
    testimonialTrack.addEventListener('click', event => {
      const card = event.target.closest('.testimonial-card');
      if (!card || card.hasAttribute('inert')) return;
      const selectedIndex = Array.prototype.indexOf.call(testimonialTrack.children, card);
      if (selectedIndex === -1) return;
      if (selectedIndex !== currentIndex) {
        currentIndex = selectedIndex;
        updateCarousel();
      }

      const video = event.target.closest('.testimonial-video');
      if (video && card.contains(video)) {
        playbackPending = true;
        const videoNote = card.querySelector('.testimonial-video-note');
        const reportPlaybackFailure = error => {
          playbackPending = false;
          if (!error || error.name !== 'AbortError') {
            videoNote.textContent = 'Video playback could not start. Please try again.';
            console.warn('Testimonial video playback failed.', error);
          }
          updateTimer();
        };
        videoNote.textContent = videoNote.dataset.caption;
        try {
          const playback = video.play();
          if (playback && typeof playback.then === 'function') {
            playback.then(() => {
              playbackPending = false;
              updateTimer();
            }, reportPlaybackFailure);
          } else {
            playbackPending = false;
          }
        } catch (error) {
          reportPlaybackFailure(error);
        }
      }
      updateTimer();
    }, true);
    testimonialTrack.addEventListener('transitionend', event => {
      if (event.target === testimonialTrack && event.propertyName === 'transform') normalizeLoopPosition();
    });
    testimonialTrack.addEventListener('play', event => {
      const video = event.target.closest('.testimonial-video');
      const card = video && video.closest('.testimonial-card');
      if (card) {
        const selectedIndex = Array.prototype.indexOf.call(testimonialTrack.children, card);
        if (selectedIndex !== -1 && selectedIndex !== currentIndex) {
          currentIndex = selectedIndex;
          updateCarousel();
        }
      }
      playbackPending = false;
      updateTimer();
    }, true);
    ['pause', 'ended'].forEach(eventName => {
      testimonialTrack.addEventListener(eventName, updateTimer, true);
    });
    testimonialCarousel.addEventListener('mouseenter', () => {
      hovering = true;
      updateTimer();
    });
    testimonialCarousel.addEventListener('mouseleave', () => {
      hovering = false;
      updateTimer();
    });
    testimonialCarousel.addEventListener('focusin', () => {
      focused = true;
      updateTimer();
    });
    testimonialCarousel.addEventListener('focusout', event => {
      if (!testimonialCarousel.contains(event.relatedTarget)) {
        focused = false;
        updateTimer();
      }
    });
    testimonialCarousel.addEventListener('pointerdown', event => {
      if (event.pointerType === 'touch' && !event.target.closest('video')) touchStartX = event.clientX;
      else touchStartX = null;
    });
    testimonialCarousel.addEventListener('pointerup', event => {
      if (touchStartX === null) return;
      const swipeDistance = event.clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(swipeDistance) >= 45) moveCarousel(swipeDistance < 0 ? 1 : -1);
    });
    testimonialCarousel.addEventListener('pointercancel', () => {
      touchStartX = null;
    });
    document.addEventListener('visibilitychange', updateTimer);
    if ('ResizeObserver' in window) {
      const testimonialResizeObserver = new ResizeObserver(updateCarousel);
      testimonialResizeObserver.observe(testimonialViewport);
    } else {
      window.addEventListener('resize', () => window.requestAnimationFrame(updateCarousel));
    }
    [
      window.matchMedia('(min-width: 601px)'),
      window.matchMedia('(min-width: 961px)')
    ].forEach(query => {
      if (query.addEventListener) query.addEventListener('change', updateCarousel);
      else query.addListener(updateCarousel);
    });
    if (reducedMotion.addEventListener) reducedMotion.addEventListener('change', updateTimer);
    else reducedMotion.addListener(updateTimer);

    updateCarousel();
    updateTimer();
  };
  if (testimonialTrack && testimonialCarousel && testimonialViewport && testimonialPrevious && testimonialNext) {
    (window.CMS ? window.CMS.ready : Promise.resolve({})).then(data => startTestimonials(data.testimonials, data.settings && data.settings.testimonial_posters));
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
      phone: v => {
        const digits = v.replace(/\D/g, '');
        return (/^\+\d{1,4}[\d\s().-]*$/.test(v) && digits.length >= 10 && digits.length <= 15)
          || 'Enter a mobile number with 10 to 15 digits, including the country code.';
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
        const isCv = field.name === 'attachment';
        const acceptedTypes = isCv
          ? ['application/pdf']
          : ['application/pdf', 'image/jpeg', 'image/png'];
        const acceptedExtensions = isCv ? /\.(pdf)$/i : /\.(pdf|jpe?g|png)$/i;
        if (!acceptedExtensions.test(file.name) || (file.type && !acceptedTypes.includes(file.type))) {
          message = isCv ? 'Upload your CV as a PDF file.' : 'Upload this document as a PDF, JPG, or PNG file.';
        } else if (file.size > 5 * 1024 * 1024) {
          message = 'Each document must be 5 MB or smaller.';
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
    const destinationCountryOptions = DESTINATION_CARD_DATA.flatMap(destination => destination.countries
      ? destination.countries.map(country => ({ name: country.name, cities: country.cities || [] }))
      : [{ name: destination.formCountry || destination.name, cities: destination.cities || [] }]);
    const destinationByCountry = new Map(destinationCountryOptions.map(country => [country.name, country]));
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
      destination.cities.forEach(city => {
        const option = document.createElement('option');
        option.value = city.name;
        option.textContent = city.name;
        citySelect.append(option);
      });
      citySelect.disabled = false;
    };
    if (countrySelect && citySelect) {
      countrySelect.replaceChildren(new Option('Select country', ''));
      destinationCountryOptions.forEach(country => {
        const option = document.createElement('option');
        option.value = country.name;
        option.textContent = country.name;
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
      formData.set('submittedAt', new Date().toISOString());
      submitButton.disabled = true;
      submitButton.setAttribute('aria-busy', 'true');
      submitLabel.textContent = 'Submitting...';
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
    const countryOption = countrySelect && [...countrySelect.options].find(option =>
      normalizeOptionText(option.value) === normalizeOptionText(requestedCountry)
      || normalizeOptionText(option.textContent) === normalizeOptionText(requestedCountry)
    );

    if (countryOption) {
      countrySelect.value = countryOption.value;
      countrySelect.dispatchEvent(new Event('change', { bubbles: true }));

      const requestedCity = params.get('city');
      if (requestedCity && citySelect) {
        const requestedCityName = normalizeOptionText(requestedCity).replace(/\s+\([^)]*\)$/, '');
        const cityOption = [...citySelect.options].find(option => {
          const optionValue = normalizeOptionText(option.value);
          const optionCityName = optionValue.replace(/\s+\([^)]*\)$/, '');
          return optionValue === normalizeOptionText(requestedCity)
            || optionCityName === requestedCityName;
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
  /* ---- Progressive triangle-shaped destination overview headings ---- */
  window.InternAbroadTriangleHeaders = window.InternAbroadTriangleHeaders || {};
  window.InternAbroadTriangleHeaders.apply = function (root) {
    var scope = root || document;
    var headings = scope.querySelectorAll('[class$="-overview-hero"] h2');
    headings.forEach(function (heading) {
      if (heading.querySelector('.overview-triangle-line')) return;
      var words = heading.textContent.trim().split(/\s+/).filter(Boolean);
      if (words.length < 6) return;
      var firstCount = Math.max(3, Math.ceil(words.length * 0.28));
      var secondCount = Math.max(4, Math.ceil(words.length * 0.36));
      if (firstCount + secondCount >= words.length) {
        firstCount = Math.max(2, Math.floor(words.length * 0.22));
        secondCount = Math.max(3, Math.floor(words.length * 0.32));
      }
      var parts = [
        words.slice(0, firstCount),
        words.slice(firstCount, firstCount + secondCount),
        words.slice(firstCount + secondCount)
      ];
      heading.replaceChildren();
      parts.forEach(function (part, index) {
        if (!part.length) return;
        var line = document.createElement('span');
        line.className = 'overview-triangle-line';
        line.textContent = part.join(' ');
        heading.append(line);
      });
    });
  };
  window.InternAbroadTriangleHeaders.apply(document);

  /* ---- lead capture pop-up (opens 3 min after the visit starts) connected to Supabase & mail ---- */
  (() => {
    if (document.getElementById('form') || /[?&]ia-preview=1/.test(location.search)) return;
    const DELAY_MS = 180000; // 3 minutes
    const MAIL_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzlVhZg2GBpNEgC8AGGMkIGwKCIlcGVqn56h1z5F15HHN24KcGeYc58Qqs7XA2SuxTO/exec';
    const OPENED_KEY = 'ia_site_opened_at';
    const DONE_KEY = 'ia_lead_popup_done';
    const readSession = key => {
      try { return sessionStorage.getItem(key); } catch (e) { return null; }
    };
    const writeSession = (key, value) => {
      try { sessionStorage.setItem(key, value); } catch (e) {}
    };
    if (readSession(DONE_KEY) === '1') return;

    let openedAt = Number(readSession(OPENED_KEY));
    if (!Number.isFinite(openedAt) || openedAt <= 0) {
      openedAt = Date.now();
      writeSession(OPENED_KEY, String(openedAt));
    }

    const sbHeaders = extra => {
      const cfg = window.SupabaseConfig || {};
      const h = { apikey: cfg.key || '', ...extra };
      if ((cfg.key || '').startsWith('eyJ')) h.Authorization = 'Bearer ' + cfg.key;
      return h;
    };

    const sendLeadPopupMail = async ({ fullName, phone, email, state, city, sourcePage }) => {
      try {
        const fields = [
          { label: 'Source', value: `Website Callback Pop-up (${sourcePage})` },
          { label: 'Full name', value: fullName },
          { label: 'Mobile (WhatsApp)', value: phone },
          { label: 'Email', value: email },
          { label: 'State', value: state },
          { label: 'City', value: city },
          { label: 'Submitted at', value: new Date().toISOString() }
        ];
        const res = await fetch(MAIL_SCRIPT_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ name: fullName, email, fields, files: [] }),
          signal: AbortSignal.timeout(15000)
        });
        const mailResult = await res.json();
        if (!mailResult.ok) throw new Error(mailResult.error || 'Mail script error');
      } catch (mailErr) {
        console.error('Lead pop-up email failed:', mailErr);
      }
    };

    // Country calling codes for the pop-up phone field: ISO|Name|Dial code
    const DIAL_CODES = ('AF|Afghanistan|93,AL|Albania|355,DZ|Algeria|213,AS|American Samoa|1684,AD|Andorra|376,AO|Angola|244,AI|Anguilla|1264,AG|Antigua and Barbuda|1268,AR|Argentina|54,AM|Armenia|374,AW|Aruba|297,AU|Australia|61,AT|Austria|43,AZ|Azerbaijan|994,'
      + 'BS|Bahamas|1242,BH|Bahrain|973,BD|Bangladesh|880,BB|Barbados|1246,BY|Belarus|375,BE|Belgium|32,BZ|Belize|501,BJ|Benin|229,BM|Bermuda|1441,BT|Bhutan|975,BO|Bolivia|591,BA|Bosnia and Herzegovina|387,BW|Botswana|267,BR|Brazil|55,BN|Brunei|673,BG|Bulgaria|359,BF|Burkina Faso|226,BI|Burundi|257,'
      + 'KH|Cambodia|855,CM|Cameroon|237,CA|Canada|1,CV|Cape Verde|238,KY|Cayman Islands|1345,CF|Central African Republic|236,TD|Chad|235,CL|Chile|56,CN|China|86,CO|Colombia|57,KM|Comoros|269,CG|Congo|242,CD|Congo (DRC)|243,CK|Cook Islands|682,CR|Costa Rica|506,CI|Côte d\u2019Ivoire|225,HR|Croatia|385,CU|Cuba|53,CW|Curaçao|599,CY|Cyprus|357,CZ|Czech Republic|420,'
      + 'DK|Denmark|45,DJ|Djibouti|253,DM|Dominica|1767,DO|Dominican Republic|1809,EC|Ecuador|593,EG|Egypt|20,SV|El Salvador|503,GQ|Equatorial Guinea|240,ER|Eritrea|291,EE|Estonia|372,SZ|Eswatini|268,ET|Ethiopia|251,FJ|Fiji|679,FI|Finland|358,FR|France|33,GF|French Guiana|594,PF|French Polynesia|689,'
      + 'GA|Gabon|241,GM|Gambia|220,GE|Georgia|995,DE|Germany|49,GH|Ghana|233,GI|Gibraltar|350,GR|Greece|30,GL|Greenland|299,GD|Grenada|1473,GP|Guadeloupe|590,GU|Guam|1671,GT|Guatemala|502,GN|Guinea|224,GW|Guinea-Bissau|245,GY|Guyana|592,HT|Haiti|509,HN|Honduras|504,HK|Hong Kong|852,HU|Hungary|36,'
      + 'IS|Iceland|354,IN|India|91,ID|Indonesia|62,IR|Iran|98,IQ|Iraq|964,IE|Ireland|353,IL|Israel|972,IT|Italy|39,JM|Jamaica|1876,JP|Japan|81,JO|Jordan|962,KZ|Kazakhstan|7,KE|Kenya|254,KI|Kiribati|686,XK|Kosovo|383,KW|Kuwait|965,KG|Kyrgyzstan|996,'
      + 'LA|Laos|856,LV|Latvia|371,LB|Lebanon|961,LS|Lesotho|266,LR|Liberia|231,LY|Libya|218,LI|Liechtenstein|423,LT|Lithuania|370,LU|Luxembourg|352,MO|Macau|853,MG|Madagascar|261,MW|Malawi|265,MY|Malaysia|60,MV|Maldives|960,ML|Mali|223,MT|Malta|356,MH|Marshall Islands|692,MQ|Martinique|596,MR|Mauritania|222,MU|Mauritius|230,YT|Mayotte|262,MX|Mexico|52,FM|Micronesia|691,MD|Moldova|373,MC|Monaco|377,MN|Mongolia|976,ME|Montenegro|382,MS|Montserrat|1664,MA|Morocco|212,MZ|Mozambique|258,MM|Myanmar|95,'
      + 'NA|Namibia|264,NR|Nauru|674,NP|Nepal|977,NL|Netherlands|31,NC|New Caledonia|687,NZ|New Zealand|64,NI|Nicaragua|505,NE|Niger|227,NG|Nigeria|234,KP|North Korea|850,MK|North Macedonia|389,MP|Northern Mariana Islands|1670,NO|Norway|47,OM|Oman|968,'
      + 'PK|Pakistan|92,PW|Palau|680,PS|Palestine|970,PA|Panama|507,PG|Papua New Guinea|675,PY|Paraguay|595,PE|Peru|51,PH|Philippines|63,PL|Poland|48,PT|Portugal|351,PR|Puerto Rico|1787,QA|Qatar|974,RE|Réunion|262,RO|Romania|40,RU|Russia|7,RW|Rwanda|250,'
      + 'KN|Saint Kitts and Nevis|1869,LC|Saint Lucia|1758,VC|Saint Vincent and the Grenadines|1784,WS|Samoa|685,SM|San Marino|378,ST|São Tomé and Príncipe|239,SA|Saudi Arabia|966,SN|Senegal|221,RS|Serbia|381,SC|Seychelles|248,SL|Sierra Leone|232,SG|Singapore|65,SX|Sint Maarten|1721,SK|Slovakia|421,SI|Slovenia|386,SB|Solomon Islands|677,SO|Somalia|252,ZA|South Africa|27,KR|South Korea|82,SS|South Sudan|211,ES|Spain|34,LK|Sri Lanka|94,SD|Sudan|249,SR|Suriname|597,SE|Sweden|46,CH|Switzerland|41,SY|Syria|963,'
      + 'TW|Taiwan|886,TJ|Tajikistan|992,TZ|Tanzania|255,TH|Thailand|66,TL|Timor-Leste|670,TG|Togo|228,TO|Tonga|676,TT|Trinidad and Tobago|1868,TN|Tunisia|216,TR|Turkey|90,TM|Turkmenistan|993,TC|Turks and Caicos Islands|1649,TV|Tuvalu|688,'
      + 'UG|Uganda|256,UA|Ukraine|380,AE|United Arab Emirates|971,GB|United Kingdom|44,US|United States|1,UY|Uruguay|598,UZ|Uzbekistan|998,VU|Vanuatu|678,VA|Vatican City|379,VE|Venezuela|58,VN|Vietnam|84,VG|British Virgin Islands|1284,VI|U.S. Virgin Islands|1340,YE|Yemen|967,ZM|Zambia|260,ZW|Zimbabwe|263')
      .split(',').map(s => { const [iso, name, dial] = s.split('|'); return { iso, name, dial }; });
    const flagOf = iso => iso.replace(/./g, c => String.fromCodePoint(127397 + c.charCodeAt(0)));
    const DEFAULT_ISO = 'IN';
    const dialOptionsHtml = DIAL_CODES.map(c =>
      `<option value="${c.iso}" data-dial="${c.dial}"${c.iso === DEFAULT_ISO ? ' selected' : ''}>${flagOf(c.iso)} ${c.name} (+${c.dial})</option>`
    ).join('');

    let dialog = null;
    const buildDialog = () => {
      if (dialog) return dialog;
      dialog = document.createElement('dialog');
      dialog.className = 'ia-lead-dialog';
      dialog.setAttribute('aria-labelledby', 'iaLeadDialogTitle');
      dialog.innerHTML = `
        <div class="ia-lead-modal">
          <div class="ia-lead-modal__head">
            <div>
              <span class="ia-lead-modal__eyebrow">Free Consultation</span>
              <h3 class="ia-lead-modal__title" id="iaLeadDialogTitle">Get Personalized Internship Guidance</h3>
              <p class="ia-lead-modal__subtitle">Leave your details and our team will help you explore global internship opportunities.</p>
            </div>
            <button type="button" class="ia-lead-modal__close" aria-label="Close pop-up">&times;</button>
          </div>
          <div class="ia-lead-modal__body">
            <form class="ia-lead-modal__form" id="ia-lead-form" novalidate>
              <input type="checkbox" name="botcheck" tabindex="-1" aria-hidden="true" style="position:absolute;left:-9999px;opacity:0">
              <div class="ia-lead-modal__field">
                <label for="ia-lead-name">Full Name <span aria-hidden="true">*</span></label>
                <div class="ia-lead-modal__input-wrap">
                  <i class="fa-solid fa-user" aria-hidden="true"></i>
                  <input id="ia-lead-name" name="full_name" type="text" required autocomplete="name" placeholder="Enter your full name">
                </div>
              </div>
              <div class="ia-lead-modal__field">
                <label for="ia-lead-phone">Phone Number <span aria-hidden="true">*</span></label>
                <div class="ia-lead-modal__phone-row">
                  <div class="ia-lead-modal__cc">
                    <span class="ia-lead-modal__cc-label" aria-hidden="true">${flagOf(DEFAULT_ISO)} +91</span>
                    <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
                    <select id="ia-lead-cc" name="country_code" aria-label="Country code" autocomplete="tel-country-code">${dialOptionsHtml}</select>
                  </div>
                  <div class="ia-lead-modal__input-wrap">
                    <i class="fa-solid fa-phone" aria-hidden="true"></i>
                    <input id="ia-lead-phone" name="phone" type="tel" required autocomplete="tel-national" inputmode="tel" placeholder="98765 43210">
                  </div>
                </div>
              </div>
              <div class="ia-lead-modal__field">
                <label for="ia-lead-email">Email Address <span aria-hidden="true">*</span></label>
                <div class="ia-lead-modal__input-wrap">
                  <i class="fa-solid fa-envelope" aria-hidden="true"></i>
                  <input id="ia-lead-email" name="email" type="email" required autocomplete="email" placeholder="you@example.com">
                </div>
              </div>
              <div class="ia-lead-modal__row">
                <div class="ia-lead-modal__field">
                  <label for="ia-lead-state">State <span aria-hidden="true">*</span></label>
                  <div class="ia-lead-modal__input-wrap">
                    <i class="fa-solid fa-map-location-dot" aria-hidden="true"></i>
                    <input id="ia-lead-state" name="state" type="text" required autocomplete="address-level1" maxlength="80" placeholder="e.g. Maharashtra">
                  </div>
                </div>
                <div class="ia-lead-modal__field">
                  <label for="ia-lead-city">City <span aria-hidden="true">*</span></label>
                  <div class="ia-lead-modal__input-wrap">
                    <i class="fa-solid fa-city" aria-hidden="true"></i>
                    <input id="ia-lead-city" name="city" type="text" required autocomplete="address-level2" maxlength="80" placeholder="e.g. Mumbai">
                  </div>
                </div>
              </div>
              <p class="ia-lead-modal__error" id="ia-lead-error" role="alert" hidden></p>
              <div class="ia-lead-modal__actions">
                <button type="submit" class="ia-lead-modal__submit" id="ia-lead-submit">Request Callback</button>
                <button type="button" class="ia-lead-modal__dismiss">Maybe later</button>
              </div>
              <p class="ia-lead-modal__note">Your information is kept private and used only to connect with you about internships.</p>
            </form>
            <div class="ia-lead-modal__success" id="ia-lead-success" hidden>
              <span class="ia-lead-modal__success-icon" aria-hidden="true"><i class="fa-solid fa-check"></i></span>
              <h4>Thank You!</h4>
              <p>Your details have been saved. One of our internship advisors will reach out to you soon.</p>
              <button type="button" class="ia-lead-modal__submit" id="ia-lead-done">Done</button>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(dialog);

      const dismiss = () => {
        writeSession(DONE_KEY, '1');
        if (dialog.open) dialog.close();
      };
      dialog.querySelector('.ia-lead-modal__close').addEventListener('click', dismiss);
      dialog.querySelector('.ia-lead-modal__dismiss').addEventListener('click', dismiss);
      dialog.querySelector('#ia-lead-done').addEventListener('click', dismiss);
      dialog.addEventListener('cancel', () => writeSession(DONE_KEY, '1'));
      dialog.addEventListener('click', e => {
        if (e.target === dialog) dismiss();
      });

      const leadForm = dialog.querySelector('#ia-lead-form');
      const errorBox = dialog.querySelector('#ia-lead-error');
      const submitBtn = dialog.querySelector('#ia-lead-submit');
      const successBox = dialog.querySelector('#ia-lead-success');
      const ccSelect = dialog.querySelector('#ia-lead-cc');
      const ccLabel = dialog.querySelector('.ia-lead-modal__cc-label');
      const syncCcLabel = () => {
        const opt = ccSelect.selectedOptions[0];
        if (opt) ccLabel.textContent = `${flagOf(opt.value)} +${opt.dataset.dial}`;
      };
      ccSelect.addEventListener('change', syncCcLabel);
      leadForm.addEventListener('reset', () => setTimeout(syncCcLabel));
      const showError = msg => {
        errorBox.textContent = msg;
        errorBox.hidden = !msg;
      };
      let submitting = false;
      leadForm.addEventListener('submit', async e => {
        e.preventDefault();
        if (submitting) return;
        showError('');
        if (leadForm.elements.botcheck && leadForm.elements.botcheck.checked) {
          leadForm.hidden = true;
          successBox.hidden = false;
          writeSession(DONE_KEY, '1');
          return;
        }
        const fullName = (leadForm.elements.full_name.value || '').trim();
        const ccOpt = ccSelect.selectedOptions[0];
        const dial = ccOpt ? ccOpt.dataset.dial : '91';
        // Strip a leading 0 / repeated country code the user may have typed, then prefix the chosen code.
        let national = (leadForm.elements.phone.value || '').replace(/\D/g, '').replace(/^0+/, '');
        if (national.startsWith(dial) && national.length - dial.length >= 6) national = national.slice(dial.length);
        const phone = national ? `+${dial} ${national}` : '';
        const email = (leadForm.elements.email.value || '').trim().toLowerCase();
        const phoneDigits = phone.replace(/\D/g, '');

        if (fullName.length < 2) {
          showError('Please enter your full name.');
          leadForm.elements.full_name.focus();
          return;
        }
        if (national.length < 6 || national.length > 13 || phoneDigits.length > 15) {
          showError('Please enter a valid phone number.');
          leadForm.elements.phone.focus();
          return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          showError('Please enter a valid email address.');
          leadForm.elements.email.focus();
          return;
        }
        const state = (leadForm.elements.state.value || '').replace(/\s+/g, ' ').trim();
        const city = (leadForm.elements.city.value || '').replace(/\s+/g, ' ').trim();
        if (state.length < 2) {
          showError('Please enter your state.');
          leadForm.elements.state.focus();
          return;
        }
        if (city.length < 2) {
          showError('Please enter your city.');
          leadForm.elements.city.focus();
          return;
        }

        const cfg = window.SupabaseConfig || {};
        if (!cfg.url || !cfg.key || cfg.url.includes('YOUR-PROJECT')) {
          showError('Unable to connect right now. Please contact us on WhatsApp.');
          return;
        }

        submitting = true;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting...';
        const sourcePage = location.pathname.split('/').pop() || 'index.html';
        const postRow = async (table, payload) => {
          const res = await fetch(`${cfg.url}/rest/v1/${table}`, {
            method: 'POST',
            headers: sbHeaders({ 'Content-Type': 'application/json', Prefer: 'return=minimal' }),
            body: JSON.stringify(payload)
          });
          if (res.ok || res.status === 409) return { ok: true, status: res.status };
          const text = await res.text().catch(() => '');
          return { ok: false, status: res.status, text };
        };
        try {
          let result = await postRow('enquiries', {
            full_name: fullName,
            phone,
            email,
            state,
            city,
            source_page: sourcePage
          });
          // Database not updated yet (no city / state columns): keep them in source_page so submission never fails
          if (!result.ok && result.status === 400 && /city|state|PGRST204/i.test(result.text || '')) {
            if (/city/i.test(result.text || '')) {
              result = await postRow('enquiries', { full_name: fullName, phone, email, state, source_page: `${sourcePage} | City: ${city}` });
            }
            if (!result.ok && result.status === 400 && /state|PGRST204/i.test(result.text || '')) {
              result = await postRow('enquiries', { full_name: fullName, phone, email, source_page: `${sourcePage} | City: ${city} | State: ${state}` });
            }
          }
          if (!result.ok && result.status === 404) {
            const countryCodeMatch = phone.match(/^\+(\d{1,4})/);
            const callingCodeDigits = countryCodeMatch ? countryCodeMatch[1] : '';
            const appRow = {
              full_name: fullName,
              email,
              country_code: countryCodeMatch ? `+${callingCodeDigits}` : null,
              phone: callingCodeDigits ? phoneDigits.slice(callingCodeDigits.length) : phoneDigits,
              qualification: 'Quick Enquiry Pop-up',
              department: 'General Enquiry',
              graduation_year: new Date().getFullYear(),
              has_passport: false,
              message: `Submitted via website pop-up on ${sourcePage}\nCity: ${city}\nState: ${state}`,
              cv_path: null,
              consent: true,
              fee_acknowledged: true
            };
            result = await postRow('applications', appRow);
            if (!result.ok && result.status === 400 && /cv_path/i.test(result.text)) {
              result = await postRow('applications', { ...appRow, cv_path: '' });
            }
          }
          if (!result.ok) {
            console.error('Supabase enquiry error:', result.status, result.text);
            throw new Error(`HTTP ${result.status}`);
          }
          await sendLeadPopupMail({ fullName, phone, email, state, city, sourcePage });
          writeSession(DONE_KEY, '1');
          leadForm.reset();
          leadForm.hidden = true;
          successBox.hidden = false;
        } catch (err) {
          showError('Could not save your details right now. Please try again or reach out on WhatsApp.');
        } finally {
          submitting = false;
          submitBtn.disabled = false;
          submitBtn.textContent = 'Request Callback';
        }
      });
      return dialog;
    };

    const showLeadPopup = () => {
      if (readSession(DONE_KEY) === '1') return;
      if (document.querySelector('dialog[open]')) {
        setTimeout(showLeadPopup, 2000);
        return;
      }
      const dlg = buildDialog();
      if (typeof dlg.showModal === 'function') dlg.showModal();
      else dlg.setAttribute('open', '');
    };

    const remaining = Math.max(0, DELAY_MS - (Date.now() - openedAt));
    setTimeout(showLeadPopup, remaining);
  })();

})();