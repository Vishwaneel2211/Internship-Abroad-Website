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

  if (city.slug === 'berlin') {
    var berlinOverview = document.createElement('section');
    berlinOverview.className = 'section berlin-city-overview';
    berlinOverview.setAttribute('aria-labelledby', 'berlin-overview-title');
    berlinOverview.innerHTML = [
      '<div class="container berlin-city-overview-grid">',
      '  <article class="berlin-city-overview-hero">',
      '    <div class="berlin-city-overview-kicker"><i class="fa-solid fa-location-dot" aria-hidden="true"></i> Berlin overview</div>',
      '    <h2 id="berlin-overview-title">',
      '      <span class="overview-triangle-line">Explore</span>',
      '      <span class="overview-triangle-line">Opportunities in Technology,</span>',
      '      <span class="overview-triangle-line">Startups and Creative Industries</span>',
      '    </h2>',
      '    <p>Berlin is Germany’s capital and one of Europe’s leading hubs for startups, technology, digital media and research. With a strong international work culture and many English-speaking companies, it is an ideal destination for students looking to gain experience in fast-growing digital, creative and corporate environments.</p>',
      '    <div class="berlin-city-overview-facts" aria-label="Berlin highlights">',
      '      <span><i class="fa-solid fa-code" aria-hidden="true"></i> Technology hub</span>',
      '      <span><i class="fa-solid fa-lightbulb" aria-hidden="true"></i> Startup culture</span>',
      '      <span><i class="fa-solid fa-palette" aria-hidden="true"></i> Creative industries</span>',
      '    </div>',
      '  </article>',
      '  <article class="berlin-city-fields-card">',
      '    <div class="berlin-city-section-heading">',
      '      <span class="berlin-city-heading-icon"><i class="fa-solid fa-briefcase" aria-hidden="true"></i></span>',
      '      <div><p>Explore your path</p><h2>Popular Internship Fields</h2></div>',
      '    </div>',
      '    <div class="berlin-city-field-grid">',
      '      <div><i class="fa-solid fa-code" aria-hidden="true"></i><span>IT &amp; Software Development</span></div>',
      '      <div><i class="fa-solid fa-brain" aria-hidden="true"></i><span>AI &amp; Data Science</span></div>',
      '      <div><i class="fa-solid fa-lightbulb" aria-hidden="true"></i><span>Startups &amp; Entrepreneurship</span></div>',
      '      <div><i class="fa-solid fa-bullhorn" aria-hidden="true"></i><span>Digital Marketing &amp; Media</span></div>',
      '      <div><i class="fa-solid fa-palette" aria-hidden="true"></i><span>Design &amp; UX/UI</span></div>',
      '      <div><i class="fa-solid fa-chart-line" aria-hidden="true"></i><span>Finance &amp; FinTech</span></div>',
      '      <div><i class="fa-solid fa-heart-pulse" aria-hidden="true"></i><span>Healthcare &amp; Biotech</span></div>',
      '      <div><i class="fa-solid fa-car" aria-hidden="true"></i><span>Automotive &amp; Mobility</span></div>',
      '      <div><i class="fa-solid fa-leaf" aria-hidden="true"></i><span>Energy &amp; Sustainability</span></div>',
      '      <div><i class="fa-solid fa-users" aria-hidden="true"></i><span>Business &amp; Management</span></div>',
      '    </div>',
      '  </article>',
      '  <div class="berlin-city-info-grid">',
      '    <article class="berlin-city-info-card">',
      '      <span class="berlin-city-card-icon"><i class="fa-solid fa-rocket" aria-hidden="true"></i></span>',
      '      <h2>Future Job Opportunities</h2>',
      '      <p>Berlin offers strong long-term prospects in software engineering, data science, FinTech, healthcare, mobility and creative media.</p>',
      '      <p class="berlin-city-highlight-line"><i class="fa-solid fa-passport" aria-hidden="true"></i> Graduates can explore full-time roles and post-study or skilled worker visa pathways in Germany.</p>',
      '    </article>',
      '    <article class="berlin-city-info-card">',
      '      <span class="berlin-city-card-icon"><i class="fa-solid fa-utensils" aria-hidden="true"></i></span>',
      '      <h2>Food &amp; Lifestyle</h2>',
      '      <p>Experience Currywurst, Berliner Pfannkuchen, Döner Kebab and international street food. Enjoy museums, parks, vibrant neighborhoods and efficient public transport.</p>',
      '      <div class="berlin-city-areas" aria-label="Popular Berlin areas">',
      '        <span>Mitte</span><span>Kreuzberg</span><span>Charlottenburg</span><span>Prenzlauer Berg</span><span>Friedrichshain</span>',
      '      </div>',
      '    </article>',
      '    <article class="berlin-city-info-card berlin-city-why-card">',
      '      <span class="berlin-city-card-icon"><i class="fa-solid fa-award" aria-hidden="true"></i></span>',
      '      <h2>Why Choose Berlin?</h2>',
      '      <p>A great destination for students interested in tech startups, AI, creative media, international networking and modern European work culture.</p>',
      '      <a href="apply.html?country=Germany&amp;city=Berlin">Start your Berlin journey <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>',
      '    </article>',
      '  </div>',
      '</div>'
    ].join('');
    var resultsSection = elements.view.querySelector('.city-results-section');
    elements.view.insertBefore(berlinOverview, resultsSection);
  }

  if (city.slug === 'hamburg') {
    var hamburgOverview = document.createElement('section');
    hamburgOverview.className = 'section hamburg-city-overview';
    hamburgOverview.setAttribute('aria-labelledby', 'hamburg-overview-title');
    hamburgOverview.innerHTML = [
      '<div class="container hamburg-city-overview-grid">',
      '  <article class="hamburg-city-overview-hero">',
      '    <div class="hamburg-city-overview-kicker"><i class="fa-solid fa-location-dot" aria-hidden="true"></i> Hamburg overview</div>',
      '    <h2 id="hamburg-overview-title">',
      '      <span class="overview-triangle-line">Explore</span>',
      '      <span class="overview-triangle-line">Opportunities in Maritime Trade,</span>',
      '      <span class="overview-triangle-line">Aviation and Global Logistics</span>',
      '    </h2>',
      '    <p>Hamburg is Germany’s largest port city and a major Northern European center for international trade, aviation, logistics and renewable energy. It offers a strong mix of global corporations and maritime enterprises, making it well suited for students interested in supply chains, engineering and international business.</p>',
      '    <div class="hamburg-city-overview-facts" aria-label="Hamburg highlights">',
      '      <span><i class="fa-solid fa-ship" aria-hidden="true"></i> Maritime trade</span>',
      '      <span><i class="fa-solid fa-plane" aria-hidden="true"></i> Aviation hub</span>',
      '      <span><i class="fa-solid fa-truck-fast" aria-hidden="true"></i> Global logistics</span>',
      '    </div>',
      '  </article>',
      '  <article class="hamburg-city-fields-card">',
      '    <div class="hamburg-city-section-heading">',
      '      <span class="hamburg-city-heading-icon"><i class="fa-solid fa-briefcase" aria-hidden="true"></i></span>',
      '      <div><p>Explore your path</p><h2>Popular Internship Fields</h2></div>',
      '    </div>',
      '    <div class="hamburg-city-field-grid">',
      '      <div><i class="fa-solid fa-anchor" aria-hidden="true"></i><span>Maritime &amp; Shipping</span></div>',
      '      <div><i class="fa-solid fa-truck-fast" aria-hidden="true"></i><span>Supply Chain &amp; Logistics</span></div>',
      '      <div><i class="fa-solid fa-plane-departure" aria-hidden="true"></i><span>Aviation &amp; Aerospace</span></div>',
      '      <div><i class="fa-solid fa-wind" aria-hidden="true"></i><span>Renewable Energy</span></div>',
      '      <div><i class="fa-solid fa-gears" aria-hidden="true"></i><span>Mechanical &amp; Electrical Engineering</span></div>',
      '      <div><i class="fa-solid fa-earth-europe" aria-hidden="true"></i><span>International Trade &amp; Commerce</span></div>',
      '      <div><i class="fa-solid fa-newspaper" aria-hidden="true"></i><span>Media &amp; Publishing</span></div>',
      '      <div><i class="fa-solid fa-heart-pulse" aria-hidden="true"></i><span>Life Sciences &amp; Healthcare</span></div>',
      '      <div><i class="fa-solid fa-laptop-code" aria-hidden="true"></i><span>IT &amp; Digitalization</span></div>',
      '      <div><i class="fa-solid fa-chart-line" aria-hidden="true"></i><span>Business &amp; Finance</span></div>',
      '    </div>',
      '  </article>',
      '  <div class="hamburg-city-info-grid">',
      '    <article class="hamburg-city-info-card">',
      '      <span class="hamburg-city-card-icon"><i class="fa-solid fa-rocket" aria-hidden="true"></i></span>',
      '      <h2>Future Job Opportunities</h2>',
      '      <p>Hamburg provides steady career opportunities in logistics, aerospace, maritime engineering, renewable energy, foreign trade and corporate management.</p>',
      '      <p class="hamburg-city-highlight-line"><i class="fa-solid fa-passport" aria-hidden="true"></i> Candidates can pursue employment subject to company requirements and German work visa regulations.</p>',
      '    </article>',
      '    <article class="hamburg-city-info-card">',
      '      <span class="hamburg-city-card-icon"><i class="fa-solid fa-utensils" aria-hidden="true"></i></span>',
      '      <h2>Food &amp; Lifestyle</h2>',
      '      <p>Try Fischbrötchen and Franzbrötchen, along with fresh seafood near the harbor. Enjoy waterfront promenades, historic warehouse districts, canals and cultural venues.</p>',
      '      <div class="hamburg-city-areas" aria-label="Popular Hamburg areas">',
      '        <span>HafenCity</span><span>Speicherstadt</span><span>Altona</span><span>St. Pauli</span><span>Eimsbüttel</span>',
      '      </div>',
      '    </article>',
      '    <article class="hamburg-city-info-card hamburg-city-why-card">',
      '      <span class="hamburg-city-card-icon"><i class="fa-solid fa-award" aria-hidden="true"></i></span>',
      '      <h2>Why Choose Hamburg?</h2>',
      '      <p>An ideal destination for students interested in global logistics, aviation, maritime operations, engineering and international trade.</p>',
      '      <a href="apply.html?country=Germany&amp;city=Hamburg">Start your Hamburg journey <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>',
      '    </article>',
      '  </div>',
      '</div>'
    ].join('');
    var resultsSection = elements.view.querySelector('.city-results-section');
    elements.view.insertBefore(hamburgOverview, resultsSection);
  }

  if (city.slug === 'dubai') {
    var dubaiOverview = document.createElement('section');
    dubaiOverview.className = 'section dubai-city-overview';
    dubaiOverview.setAttribute('aria-labelledby', 'dubai-overview-title');
    dubaiOverview.innerHTML = [
      '<div class="container dubai-city-overview-grid">',
      '  <article class="dubai-city-overview-hero">',
      '    <div class="dubai-city-overview-kicker"><i class="fa-solid fa-location-dot" aria-hidden="true"></i> Dubai overview</div>',
      '    <h2 id="dubai-overview-title">',
      '      <span class="overview-triangle-line">Explore</span>',
      '      <span class="overview-triangle-line">Global Finance, Tourism,</span>',
      '      <span class="overview-triangle-line">Tech and International Trade</span>',
      '    </h2>',
      '    <p>Dubai is the commercial and tourism center of the UAE, known for its global corporate headquarters, luxury hospitality, aviation hubs and specialized business free zones. It offers a fast-paced, multicultural workplace ideal for students seeking exposure to international business and service industries.</p>',
      '    <div class="dubai-city-overview-facts" aria-label="Dubai highlights">',
      '      <span><i class="fa-solid fa-building-columns" aria-hidden="true"></i> Global finance</span>',
      '      <span><i class="fa-solid fa-plane" aria-hidden="true"></i> Aviation hub</span>',
      '      <span><i class="fa-solid fa-globe" aria-hidden="true"></i> International trade</span>',
      '    </div>',
      '  </article>',
      '  <article class="dubai-city-fields-card">',
      '    <div class="dubai-city-section-heading">',
      '      <span class="dubai-city-heading-icon"><i class="fa-solid fa-briefcase" aria-hidden="true"></i></span>',
      '      <div><p>Explore your path</p><h2>Popular Internship Fields</h2></div>',
      '    </div>',
      '    <div class="dubai-city-field-grid">',
      '      <div><i class="fa-solid fa-bell-concierge" aria-hidden="true"></i><span>Tourism &amp; Hospitality</span></div>',
      '      <div><i class="fa-solid fa-chart-line" aria-hidden="true"></i><span>Finance &amp; FinTech</span></div>',
      '      <div><i class="fa-solid fa-plane-departure" aria-hidden="true"></i><span>Aviation &amp; Logistics</span></div>',
      '      <div><i class="fa-solid fa-building" aria-hidden="true"></i><span>Real Estate &amp; Construction</span></div>',
      '      <div><i class="fa-solid fa-laptop-code" aria-hidden="true"></i><span>IT &amp; Digital Innovation</span></div>',
      '      <div><i class="fa-solid fa-bullhorn" aria-hidden="true"></i><span>Media &amp; Marketing</span></div>',
      '      <div><i class="fa-solid fa-bag-shopping" aria-hidden="true"></i><span>Retail &amp; Luxury Goods</span></div>',
      '      <div><i class="fa-solid fa-users" aria-hidden="true"></i><span>Business &amp; Consulting</span></div>',
      '    </div>',
      '  </article>',
      '  <div class="dubai-city-info-grid">',
      '    <article class="dubai-city-info-card">',
      '      <span class="dubai-city-card-icon"><i class="fa-solid fa-rocket" aria-hidden="true"></i></span>',
      '      <h2>Future Job Opportunities</h2>',
      '      <p>Dubai provides broad career prospects across finance, hospitality, technology, logistics, real estate and media.</p>',
      '      <p class="dubai-city-highlight-line"><i class="fa-solid fa-language" aria-hidden="true"></i> English is the primary language of business in multinational companies and free zones.</p>',
      '    </article>',
      '    <article class="dubai-city-info-card">',
      '      <span class="dubai-city-card-icon"><i class="fa-solid fa-utensils" aria-hidden="true"></i></span>',
      '      <h2>Food &amp; Lifestyle</h2>',
      '      <p>Enjoy Emirati dishes such as Al Harees and Luqaimat, plus Indian, Lebanese and international dining. Experience skyscrapers, beaches, desert safaris, shopping malls and vibrant nightlife.</p>',
      '      <div class="dubai-city-areas" aria-label="Popular Dubai areas">',
      '        <span>Downtown Dubai</span><span>Dubai Marina</span><span>Business Bay</span><span>DIFC</span><span>Jumeirah</span>',
      '      </div>',
      '    </article>',
      '    <article class="dubai-city-info-card dubai-city-why-card">',
      '      <span class="dubai-city-card-icon"><i class="fa-solid fa-award" aria-hidden="true"></i></span>',
      '      <h2>Why Choose Dubai?</h2>',
      '      <p>An ideal destination for students interested in global finance, luxury hospitality, media, tech startups and international trade.</p>',
      '      <a href="apply.html?country=UAE&amp;city=Dubai">Start your Dubai journey <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>',
      '    </article>',
      '  </div>',
      '</div>'
    ].join('');
    var resultsSection = elements.view.querySelector('.city-results-section');
    elements.view.insertBefore(dubaiOverview, resultsSection);
  }

  if (city.slug === 'abu-dhabi') {
    var abuDhabiOverview = document.createElement('section');
    abuDhabiOverview.className = 'section abu-dhabi-city-overview';
    abuDhabiOverview.setAttribute('aria-labelledby', 'abu-dhabi-overview-title');
    abuDhabiOverview.innerHTML = [
      '<div class="container abu-dhabi-city-overview-grid">',
      '  <article class="abu-dhabi-city-overview-hero">',
      '    <div class="abu-dhabi-city-overview-kicker"><i class="fa-solid fa-location-dot" aria-hidden="true"></i> Abu Dhabi overview</div>',
      '    <h2 id="abu-dhabi-overview-title">',
      '      <span class="overview-triangle-line">Experience</span>',
      '      <span class="overview-triangle-line">Energy, Government,</span>',
      '      <span class="overview-triangle-line">Sustainability and Culture</span>',
      '    </h2>',
      '    <p>Abu Dhabi is the capital of the UAE and the center of the nation’s energy, sovereign investment, aerospace and clean-tech sectors. It offers structured corporate and institutional environments with major investments in sustainability, healthcare and cultural tourism.</p>',
      '    <div class="abu-dhabi-city-overview-facts" aria-label="Abu Dhabi highlights">',
      '      <span><i class="fa-solid fa-fire-flame-simple" aria-hidden="true"></i> Energy sector</span>',
      '      <span><i class="fa-solid fa-leaf" aria-hidden="true"></i> Sustainability</span>',
      '      <span><i class="fa-solid fa-landmark" aria-hidden="true"></i> Government &amp; culture</span>',
      '    </div>',
      '  </article>',
      '  <article class="abu-dhabi-city-fields-card">',
      '    <div class="abu-dhabi-city-section-heading">',
      '      <span class="abu-dhabi-city-heading-icon"><i class="fa-solid fa-briefcase" aria-hidden="true"></i></span>',
      '      <div><p>Explore your path</p><h2>Popular Internship Fields</h2></div>',
      '    </div>',
      '    <div class="abu-dhabi-city-field-grid">',
      '      <div><i class="fa-solid fa-fire-flame-simple" aria-hidden="true"></i><span>Oil, Gas &amp; Energy</span></div>',
      '      <div><i class="fa-solid fa-solar-panel" aria-hidden="true"></i><span>Renewable Energy &amp; Sustainability</span></div>',
      '      <div><i class="fa-solid fa-chart-line" aria-hidden="true"></i><span>Finance &amp; Investment</span></div>',
      '      <div><i class="fa-solid fa-plane-departure" aria-hidden="true"></i><span>Aviation &amp; Aerospace</span></div>',
      '      <div><i class="fa-solid fa-heart-pulse" aria-hidden="true"></i><span>Healthcare &amp; Biotech</span></div>',
      '      <div><i class="fa-solid fa-trowel-bricks" aria-hidden="true"></i><span>Construction &amp; Infrastructure</span></div>',
      '      <div><i class="fa-solid fa-masks-theater" aria-hidden="true"></i><span>Cultural &amp; Creative Industries</span></div>',
      '      <div><i class="fa-solid fa-brain" aria-hidden="true"></i><span>IT &amp; Artificial Intelligence</span></div>',
      '    </div>',
      '  </article>',
      '  <div class="abu-dhabi-city-info-grid">',
      '    <article class="abu-dhabi-city-info-card">',
      '      <span class="abu-dhabi-city-card-icon"><i class="fa-solid fa-rocket" aria-hidden="true"></i></span>',
      '      <h2>Future Job Opportunities</h2>',
      '      <p>Abu Dhabi offers stable, long-term career opportunities in energy, clean technology, aerospace, banking, healthcare and public-sector initiatives.</p>',
      '      <p class="abu-dhabi-city-highlight-line"><i class="fa-solid fa-user-graduate" aria-hidden="true"></i> Candidates with strong technical, engineering or analytical qualifications are especially valued.</p>',
      '    </article>',
      '    <article class="abu-dhabi-city-info-card">',
      '      <span class="abu-dhabi-city-card-icon"><i class="fa-solid fa-utensils" aria-hidden="true"></i></span>',
      '      <h2>Food &amp; Lifestyle</h2>',
      '      <p>Savor Machboos and grilled seafood alongside diverse international dining. Enjoy waterfront promenades, mangrove kayaking, cultural landmarks, theme parks and a family-friendly pace of life.</p>',
      '      <div class="abu-dhabi-city-areas" aria-label="Popular Abu Dhabi areas">',
      '        <span>Al Maryah Island</span><span>Yas Island</span><span>Saadiyat Island</span><span>Al Reem Island</span><span>Masdar City</span>',
      '      </div>',
      '    </article>',
      '    <article class="abu-dhabi-city-info-card abu-dhabi-city-why-card">',
      '      <span class="abu-dhabi-city-card-icon"><i class="fa-solid fa-award" aria-hidden="true"></i></span>',
      '      <h2>Why Choose Abu Dhabi?</h2>',
      '      <p>A strong destination for students interested in energy, sustainability, engineering, finance, healthcare and cultural institutions.</p>',
      '      <a href="apply.html?country=UAE&amp;city=Abu%20Dhabi">Start your Abu Dhabi journey <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>',
      '    </article>',
      '  </div>',
      '</div>'
    ].join('');
    var resultsSection = elements.view.querySelector('.city-results-section');
    elements.view.insertBefore(abuDhabiOverview, resultsSection);
  }

  if (city.slug === 'sharjah') {
    var sharjahOverview = document.createElement('section');
    sharjahOverview.className = 'section sharjah-city-overview';
    sharjahOverview.setAttribute('aria-labelledby', 'sharjah-overview-title');
    sharjahOverview.innerHTML = [
      '<div class="container sharjah-city-overview-grid">',
      '  <article class="sharjah-city-overview-hero">',
      '    <div class="sharjah-city-overview-kicker"><i class="fa-solid fa-location-dot" aria-hidden="true"></i> Sharjah overview</div>',
      '    <h2 id="sharjah-overview-title">',
      '      <span class="overview-triangle-line">Explore</span>',
      '      <span class="overview-triangle-line">Manufacturing, Maritime</span>',
      '      <span class="overview-triangle-line">Logistics, Education and Culture</span>',
      '    </h2>',
      '    <p>Sharjah is recognized as the cultural and industrial heart of the UAE, uniquely featuring seaports on both the Arabian Gulf and the Indian Ocean. It combines a massive manufacturing and logistics base with major academic and innovation hubs.</p>',
      '    <div class="sharjah-city-overview-facts" aria-label="Sharjah highlights">',
      '      <span><i class="fa-solid fa-industry" aria-hidden="true"></i> Manufacturing hub</span>',
      '      <span><i class="fa-solid fa-ship" aria-hidden="true"></i> Maritime logistics</span>',
      '      <span><i class="fa-solid fa-landmark" aria-hidden="true"></i> Culture &amp; education</span>',
      '    </div>',
      '  </article>',
      '  <article class="sharjah-city-fields-card">',
      '    <div class="sharjah-city-section-heading">',
      '      <span class="sharjah-city-heading-icon"><i class="fa-solid fa-briefcase" aria-hidden="true"></i></span>',
      '      <div><p>Explore your path</p><h2>Popular Internship Fields</h2></div>',
      '    </div>',
      '    <div class="sharjah-city-field-grid">',
      '      <div><i class="fa-solid fa-anchor" aria-hidden="true"></i><span>Maritime &amp; Port Logistics</span></div>',
      '      <div><i class="fa-solid fa-industry" aria-hidden="true"></i><span>Advanced Manufacturing</span></div>',
      '      <div><i class="fa-solid fa-leaf" aria-hidden="true"></i><span>GreenTech &amp; Waste Management</span></div>',
      '      <div><i class="fa-solid fa-graduation-cap" aria-hidden="true"></i><span>Education &amp; Research</span></div>',
      '      <div><i class="fa-solid fa-masks-theater" aria-hidden="true"></i><span>Culture, Arts &amp; Publishing</span></div>',
      '      <div><i class="fa-solid fa-heart-pulse" aria-hidden="true"></i><span>Healthcare &amp; Medical Services</span></div>',
      '      <div><i class="fa-solid fa-gears" aria-hidden="true"></i><span>Engineering &amp; Construction</span></div>',
      '      <div><i class="fa-solid fa-users" aria-hidden="true"></i><span>Business &amp; SME Operations</span></div>',
      '    </div>',
      '  </article>',
      '  <div class="sharjah-city-info-grid">',
      '    <article class="sharjah-city-info-card">',
      '      <span class="sharjah-city-card-icon"><i class="fa-solid fa-rocket" aria-hidden="true"></i></span>',
      '      <h2>Future Job Opportunities</h2>',
      '      <p>Sharjah offers steady employment in industrial manufacturing, supply chain management, education, healthcare and environmental services.</p>',
      '      <p class="sharjah-city-highlight-line"><i class="fa-solid fa-city" aria-hidden="true"></i> Its proximity to Dubai allows professionals to live affordably while working across both emirates.</p>',
      '    </article>',
      '    <article class="sharjah-city-info-card">',
      '      <span class="sharjah-city-card-icon"><i class="fa-solid fa-utensils" aria-hidden="true"></i></span>',
      '      <h2>Food &amp; Lifestyle</h2>',
      '      <p>Experience authentic Arabic and South Asian street food, traditional souqs and waterfront cafes. Explore museums, heritage districts, desert parks and quiet beaches.</p>',
      '      <div class="sharjah-city-areas" aria-label="Popular Sharjah areas">',
      '        <span>University City</span><span>Al Majaz</span><span>Al Qasba</span><span>Saif Zone</span><span>Hamriyah Free Zone</span>',
      '      </div>',
      '    </article>',
      '    <article class="sharjah-city-info-card sharjah-city-why-card">',
      '      <span class="sharjah-city-card-icon"><i class="fa-solid fa-award" aria-hidden="true"></i></span>',
      '      <h2>Why Choose Sharjah?</h2>',
      '      <p>A great destination for students interested in industrial manufacturing, maritime logistics, environmental technology, education and cultural heritage.</p>',
      '      <a href="apply.html?country=UAE&amp;city=Sharjah">Start your Sharjah journey <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>',
      '    </article>',
      '  </div>',
      '</div>'
    ].join('');
    var resultsSection = elements.view.querySelector('.city-results-section');
    elements.view.insertBefore(sharjahOverview, resultsSection);
  }

  if (city.slug === 'ajman') {
    var ajmanOverview = document.createElement('section');
    ajmanOverview.className = 'section ajman-city-overview';
    ajmanOverview.setAttribute('aria-labelledby', 'ajman-overview-title');
    ajmanOverview.innerHTML = [
      '<div class="container ajman-city-overview-grid">',
      '  <article class="ajman-city-overview-hero">',
      '    <div class="ajman-city-overview-kicker"><i class="fa-solid fa-location-dot" aria-hidden="true"></i> Ajman overview</div>',
      '    <h2 id="ajman-overview-title">',
      '      <span class="overview-triangle-line">Gain</span>',
      '      <span class="overview-triangle-line">Hands-On Experience in</span>',
      '      <span class="overview-triangle-line">Manufacturing, Trade and Real Estate</span>',
      '    </h2>',
      '    <p>Ajman is the smallest emirate in the UAE, offering an accessible, cost-effective hub for small-to-medium enterprises, manufacturing, maritime trade and real estate. It provides close-knit working environments where interns often gain broad, practical operational exposure.</p>',
      '    <div class="ajman-city-overview-facts" aria-label="Ajman highlights">',
      '      <span><i class="fa-solid fa-industry" aria-hidden="true"></i> SME manufacturing</span>',
      '      <span><i class="fa-solid fa-globe" aria-hidden="true"></i> Import-export trade</span>',
      '      <span><i class="fa-solid fa-water" aria-hidden="true"></i> Coastal lifestyle</span>',
      '    </div>',
      '  </article>',
      '  <article class="ajman-city-fields-card">',
      '    <div class="ajman-city-section-heading">',
      '      <span class="ajman-city-heading-icon"><i class="fa-solid fa-briefcase" aria-hidden="true"></i></span>',
      '      <div><p>Explore your path</p><h2>Popular Internship Fields</h2></div>',
      '    </div>',
      '    <div class="ajman-city-field-grid">',
      '      <div><i class="fa-solid fa-industry" aria-hidden="true"></i><span>Manufacturing &amp; Production</span></div>',
      '      <div><i class="fa-solid fa-box-open" aria-hidden="true"></i><span>Food Processing &amp; Packaging</span></div>',
      '      <div><i class="fa-solid fa-earth-asia" aria-hidden="true"></i><span>Import-Export &amp; Trading</span></div>',
      '      <div><i class="fa-solid fa-truck-fast" aria-hidden="true"></i><span>Logistics &amp; Transportation</span></div>',
      '      <div><i class="fa-solid fa-building" aria-hidden="true"></i><span>Real Estate &amp; Construction</span></div>',
      '      <div><i class="fa-solid fa-gears" aria-hidden="true"></i><span>Mechanical &amp; Electrical Engineering</span></div>',
      '      <div><i class="fa-solid fa-bell-concierge" aria-hidden="true"></i><span>Hospitality &amp; Retail</span></div>',
      '      <div><i class="fa-solid fa-file-invoice-dollar" aria-hidden="true"></i><span>Accounting &amp; Office Administration</span></div>',
      '    </div>',
      '  </article>',
      '  <div class="ajman-city-info-grid">',
      '    <article class="ajman-city-info-card">',
      '      <span class="ajman-city-card-icon"><i class="fa-solid fa-rocket" aria-hidden="true"></i></span>',
      '      <h2>Future Job Opportunities</h2>',
      '      <p>Ajman offers practical entry-level opportunities in trading companies, factories, logistics firms and real estate agencies.</p>',
      '      <p class="ajman-city-highlight-line"><i class="fa-solid fa-road" aria-hidden="true"></i> Its central location in the Northern Emirates provides easy access to Sharjah and Dubai.</p>',
      '    </article>',
      '    <article class="ajman-city-info-card">',
      '      <span class="ajman-city-card-icon"><i class="fa-solid fa-utensils" aria-hidden="true"></i></span>',
      '      <h2>Food &amp; Lifestyle</h2>',
      '      <p>Enjoy affordable Arabic, Indian and Pakistani cuisine, fresh coastal seafood and relaxed corniche cafes. Experience uncrowded beaches, mangrove reserves and a budget-friendly coastal lifestyle.</p>',
      '      <div class="ajman-city-areas" aria-label="Popular Ajman areas">',
      '        <span>Ajman Corniche</span><span>Al Jurf</span><span>Ajman Free Zone</span><span>Al Nuaimiya</span><span>Al Zorah</span>',
      '      </div>',
      '    </article>',
      '    <article class="ajman-city-info-card ajman-city-why-card">',
      '      <span class="ajman-city-card-icon"><i class="fa-solid fa-award" aria-hidden="true"></i></span>',
      '      <h2>Why Choose Ajman?</h2>',
      '      <p>A practical destination for students interested in manufacturing, import-export trading, supply chain operations and SME business management.</p>',
      '      <a href="apply.html?country=UAE&amp;city=Ajman">Start your Ajman journey <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>',
      '    </article>',
      '  </div>',
      '</div>'
    ].join('');
    var resultsSection = elements.view.querySelector('.city-results-section');
    elements.view.insertBefore(ajmanOverview, resultsSection);
  }

  if (city.slug === 'dammam') {
    var dammamOverview = document.createElement('section');
    dammamOverview.className = 'section dammam-city-overview';
    dammamOverview.setAttribute('aria-labelledby', 'dammam-overview-title');
    dammamOverview.innerHTML = [
      '<div class="container dammam-city-overview-grid">',
      '  <article class="dammam-city-overview-hero">',
      '    <div class="dammam-city-overview-kicker"><i class="fa-solid fa-location-dot" aria-hidden="true"></i> Dammam overview</div>',
      '    <h2 id="dammam-overview-title">',
      '      <span class="overview-triangle-line">Explore the Hub of</span>',
      '      <span class="overview-triangle-line">Saudi Arabia’s Oil, Maritime</span>',
      '      <span class="overview-triangle-line">Logistics and Industrial Sectors</span>',
      '    </h2>',
      '    <p>Dammam is the capital of Saudi Arabia’s Eastern Province and the Gulf-facing anchor of the Dammam–Dhahran–Al Khobar metropolitan area. It offers strong practical exposure for students interested in energy, logistics and engineering.</p>',
      '    <div class="dammam-city-overview-facts" aria-label="Dammam highlights">',
      '      <span><i class="fa-solid fa-fire-flame-simple" aria-hidden="true"></i> Oil &amp; gas</span>',
      '      <span><i class="fa-solid fa-ship" aria-hidden="true"></i> Maritime logistics</span>',
      '      <span><i class="fa-solid fa-industry" aria-hidden="true"></i> Industrial engineering</span>',
      '    </div>',
      '  </article>',
      '  <article class="dammam-city-fields-card">',
      '    <div class="dammam-city-section-heading">',
      '      <span class="dammam-city-heading-icon"><i class="fa-solid fa-briefcase" aria-hidden="true"></i></span>',
      '      <div><p>Explore your path</p><h2>Popular Internship Fields</h2></div>',
      '    </div>',
      '    <div class="dammam-city-field-grid">',
      '      <div><i class="fa-solid fa-fire-flame-simple" aria-hidden="true"></i><span>Oil &amp; Gas</span></div>',
      '      <div><i class="fa-solid fa-anchor" aria-hidden="true"></i><span>Maritime &amp; Port Logistics</span></div>',
      '      <div><i class="fa-solid fa-truck-fast" aria-hidden="true"></i><span>Supply Chain &amp; Warehousing</span></div>',
      '      <div><i class="fa-solid fa-industry" aria-hidden="true"></i><span>Manufacturing &amp; Industrial Operations</span></div>',
      '      <div><i class="fa-solid fa-gears" aria-hidden="true"></i><span>Mechanical &amp; Electrical Engineering</span></div>',
      '      <div><i class="fa-solid fa-trowel-bricks" aria-hidden="true"></i><span>Construction &amp; Infrastructure</span></div>',
      '      <div><i class="fa-solid fa-leaf" aria-hidden="true"></i><span>Energy Transition &amp; Sustainability</span></div>',
      '      <div><i class="fa-solid fa-microchip" aria-hidden="true"></i><span>IT &amp; Industrial Digitalization</span></div>',
      '      <div><i class="fa-solid fa-chart-line" aria-hidden="true"></i><span>Business, Finance &amp; Administration</span></div>',
      '    </div>',
      '  </article>',
      '  <div class="dammam-city-info-grid">',
      '    <article class="dammam-city-info-card">',
      '      <span class="dammam-city-card-icon"><i class="fa-solid fa-rocket" aria-hidden="true"></i></span>',
      '      <h2>Future Job Opportunities</h2>',
      '      <p>Dammam offers steady career prospects in oil and gas services, maritime shipping, logistics, manufacturing and infrastructure engineering.</p>',
      '      <p class="dammam-city-highlight-line"><i class="fa-solid fa-passport" aria-hidden="true"></i> Opportunities depend on employer demand, Saudization policies and work visa regulations.</p>',
      '    </article>',
      '    <article class="dammam-city-info-card">',
      '      <span class="dammam-city-card-icon"><i class="fa-solid fa-utensils" aria-hidden="true"></i></span>',
      '      <h2>Food &amp; Lifestyle</h2>',
      '      <p>Enjoy Kabsa, Mandi and Arabian Gulf seafood alongside Indian, Pakistani and Arabic restaurants. Explore the Dammam Corniche and waterfront parks, with easy access to Al Khobar and Bahrain.</p>',
      '      <div class="dammam-city-areas" aria-label="Popular Dammam areas">',
      '        <span>Al Shati</span><span>Al Faisaliah</span><span>Al Mazroueiya</span><span>Al Rawdah</span><span>Second Industrial City</span>',
      '      </div>',
      '    </article>',
      '    <article class="dammam-city-info-card dammam-city-why-card">',
      '      <span class="dammam-city-card-icon"><i class="fa-solid fa-award" aria-hidden="true"></i></span>',
      '      <h2>Why Choose Dammam?</h2>',
      '      <p>An ideal destination for students interested in oil and gas, port logistics, supply chain management, manufacturing and heavy engineering.</p>',
      '      <a href="apply.html?country=Saudi%20Arabia&amp;city=Dammam">Start your Dammam journey <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>',
      '    </article>',
      '  </div>',
      '</div>'
    ].join('');
    var resultsSection = elements.view.querySelector('.city-results-section');
    elements.view.insertBefore(dammamOverview, resultsSection);
  }

  if (city.slug === 'kuala-lumpur') {
    var kualaLumpurOverview = document.createElement('section');
    kualaLumpurOverview.className = 'section kuala-lumpur-city-overview';
    kualaLumpurOverview.setAttribute('aria-labelledby', 'kuala-lumpur-overview-title');
    kualaLumpurOverview.innerHTML = [
      '<div class="container kuala-lumpur-city-overview-grid">',
      '  <article class="kuala-lumpur-city-overview-hero">',
      '    <div class="kuala-lumpur-city-overview-kicker"><i class="fa-solid fa-location-dot" aria-hidden="true"></i> Kuala Lumpur overview</div>',
      '    <h2 id="kuala-lumpur-overview-title">',
      '      <span class="overview-triangle-line">Experience Corporate Finance, Tech</span>',
      '      <span class="overview-triangle-line">Startups and Regional Business Headquarters</span>',
      '    </h2>',
      '    <p>Kuala Lumpur is the capital of Malaysia and its primary center for corporate headquarters, banking, FinTech, digital media and international services. Home to multinational regional offices and fast-growing startups, it provides an energetic, English-friendly workplace for students seeking hands-on corporate and digital exposure.</p>',
      '    <div class="kuala-lumpur-city-overview-facts" aria-label="Kuala Lumpur highlights">',
      '      <span><i class="fa-solid fa-building-columns" aria-hidden="true"></i> Corporate finance</span>',
      '      <span><i class="fa-solid fa-lightbulb" aria-hidden="true"></i> Tech startups</span>',
      '      <span><i class="fa-solid fa-earth-asia" aria-hidden="true"></i> Regional headquarters</span>',
      '    </div>',
      '  </article>',
      '  <article class="kuala-lumpur-city-fields-card">',
      '    <div class="kuala-lumpur-city-section-heading">',
      '      <span class="kuala-lumpur-city-heading-icon"><i class="fa-solid fa-briefcase" aria-hidden="true"></i></span>',
      '      <div><p>Explore your path</p><h2>Popular Internship Fields</h2></div>',
      '    </div>',
      '    <div class="kuala-lumpur-city-field-grid">',
      '      <div><i class="fa-solid fa-building-columns" aria-hidden="true"></i><span>Finance, Banking &amp; FinTech</span></div>',
      '      <div><i class="fa-solid fa-laptop-code" aria-hidden="true"></i><span>IT &amp; Software Development</span></div>',
      '      <div><i class="fa-solid fa-chart-pie" aria-hidden="true"></i><span>Business Consulting &amp; Strategy</span></div>',
      '      <div><i class="fa-solid fa-bullhorn" aria-hidden="true"></i><span>E-Commerce &amp; Digital Marketing</span></div>',
      '      <div><i class="fa-solid fa-palette" aria-hidden="true"></i><span>Media, Design &amp; Communications</span></div>',
      '      <div><i class="fa-solid fa-bell-concierge" aria-hidden="true"></i><span>Tourism, Retail &amp; Hospitality</span></div>',
      '      <div><i class="fa-solid fa-building" aria-hidden="true"></i><span>Construction &amp; Real Estate</span></div>',
      '      <div><i class="fa-solid fa-users" aria-hidden="true"></i><span>Human Resources &amp; Operations</span></div>',
      '    </div>',
      '  </article>',
      '  <div class="kuala-lumpur-city-info-grid">',
      '    <article class="kuala-lumpur-city-info-card">',
      '      <span class="kuala-lumpur-city-card-icon"><i class="fa-solid fa-rocket" aria-hidden="true"></i></span>',
      '      <h2>Future Job Opportunities</h2>',
      '      <p>Kuala Lumpur offers strong career opportunities in financial services, IT, consulting, digital marketing, e-commerce and multinational shared service centers.</p>',
      '      <p class="kuala-lumpur-city-highlight-line"><i class="fa-solid fa-passport" aria-hidden="true"></i> Regional roles depend on company requirements and employment visa eligibility.</p>',
      '    </article>',
      '    <article class="kuala-lumpur-city-info-card">',
      '      <span class="kuala-lumpur-city-card-icon"><i class="fa-solid fa-utensils" aria-hidden="true"></i></span>',
      '      <h2>Food &amp; Lifestyle</h2>',
      '      <p>Savor street food at Jalan Alor, Indian banana leaf meals, Chinese dim sum and modern cafes. Explore the Petronas Twin Towers, cultural districts and MRT and LRT rail networks.</p>',
      '      <div class="kuala-lumpur-city-areas" aria-label="Popular Kuala Lumpur areas">',
      '        <span>KLCC</span><span>Bukit Bintang</span><span>Bangsar</span><span>Mont Kiara</span><span>KL Sentral</span>',
      '      </div>',
      '    </article>',
      '    <article class="kuala-lumpur-city-info-card kuala-lumpur-city-why-card">',
      '      <span class="kuala-lumpur-city-card-icon"><i class="fa-solid fa-award" aria-hidden="true"></i></span>',
      '      <h2>Why Choose Kuala Lumpur?</h2>',
      '      <p>An ideal destination for students interested in corporate finance, tech startups, digital marketing, consulting and international business headquarters.</p>',
      '      <a href="apply.html?country=Malaysia&amp;city=Kuala%20Lumpur">Start your Kuala Lumpur journey <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>',
      '    </article>',
      '  </div>',
      '</div>'
    ].join('');
    var resultsSection = elements.view.querySelector('.city-results-section');
    elements.view.insertBefore(kualaLumpurOverview, resultsSection);
  }

  if (city.slug === 'athens') {
    var athensOverview = document.createElement('section');
    athensOverview.className = 'section athens-city-overview';
    athensOverview.setAttribute('aria-labelledby', 'athens-overview-title');
    athensOverview.innerHTML = [
      '<div class="container athens-city-overview-grid">',
      '  <article class="athens-city-overview-hero">',
      '    <div class="athens-city-overview-kicker"><i class="fa-solid fa-location-dot" aria-hidden="true"></i> Athens overview</div>',
      '    <h2 id="athens-overview-title">',
      '      <span class="overview-triangle-line">Experience Shipping</span>',
      '      <span class="overview-triangle-line">Clusters, Startup Innovation,</span>',
      '      <span class="overview-triangle-line">Finance and Cultural Heritage</span>',
      '    </h2>',
      '    <p>Athens is the capital and economic engine of Greece, housing major corporate headquarters, startups and the neighboring Piraeus maritime cluster. It combines a fast-growing English-friendly tech and consulting scene with year-round tourism and historic landmarks.</p>',
      '    <div class="athens-city-overview-facts" aria-label="Athens highlights">',
      '      <span><i class="fa-solid fa-ship" aria-hidden="true"></i> Maritime cluster</span>',
      '      <span><i class="fa-solid fa-lightbulb" aria-hidden="true"></i> Startup innovation</span>',
      '      <span><i class="fa-solid fa-landmark" aria-hidden="true"></i> Cultural heritage</span>',
      '    </div>',
      '  </article>',
      '  <article class="athens-city-fields-card">',
      '    <div class="athens-city-section-heading">',
      '      <span class="athens-city-heading-icon"><i class="fa-solid fa-briefcase" aria-hidden="true"></i></span>',
      '      <div><p>Explore your path</p><h2>Popular Internship Fields</h2></div>',
      '    </div>',
      '    <div class="athens-city-field-grid">',
      '      <div><i class="fa-solid fa-ship" aria-hidden="true"></i><span>Shipping &amp; Maritime Logistics</span></div>',
      '      <div><i class="fa-solid fa-laptop-code" aria-hidden="true"></i><span>IT &amp; Tech Startups</span></div>',
      '      <div><i class="fa-solid fa-chart-pie" aria-hidden="true"></i><span>Business &amp; Management Consulting</span></div>',
      '      <div><i class="fa-solid fa-building-columns" aria-hidden="true"></i><span>Finance &amp; FinTech</span></div>',
      '      <div><i class="fa-solid fa-landmark" aria-hidden="true"></i><span>Tourism, Culture &amp; Events</span></div>',
      '      <div><i class="fa-solid fa-palette" aria-hidden="true"></i><span>Design &amp; Digital Media</span></div>',
      '      <div><i class="fa-solid fa-users" aria-hidden="true"></i><span>HR &amp; Shared Services</span></div>',
      '      <div><i class="fa-solid fa-heart-pulse" aria-hidden="true"></i><span>Healthcare &amp; Rehabilitation</span></div>',
      '    </div>',
      '  </article>',
      '  <div class="athens-city-info-grid">',
      '    <article class="athens-city-info-card">',
      '      <span class="athens-city-card-icon"><i class="fa-solid fa-rocket" aria-hidden="true"></i></span>',
      '      <h2>Future Job Opportunities</h2>',
      '      <p>Athens offers long-term prospects in maritime operations, software engineering, consulting, finance and tourism management.</p>',
      '      <p class="athens-city-highlight-line"><i class="fa-solid fa-user-graduate" aria-hidden="true"></i> Candidates with analytical, digital or business skills are well positioned for full-time opportunities.</p>',
      '    </article>',
      '    <article class="athens-city-info-card">',
      '      <span class="athens-city-card-icon"><i class="fa-solid fa-utensils" aria-hidden="true"></i></span>',
      '      <h2>Food &amp; Lifestyle</h2>',
      '      <p>Enjoy Gyros, Souvlaki, Koulouri, Greek coffee and rooftop dining. Explore the Acropolis, lively neighborhoods, museums, the Athens Riviera and metro and tram networks.</p>',
      '      <div class="athens-city-areas" aria-label="Popular Athens areas">',
      '        <span>Syntagma</span><span>Monastiraki</span><span>Kolonaki</span><span>Marousi</span><span>Piraeus</span>',
      '      </div>',
      '    </article>',
      '    <article class="athens-city-info-card athens-city-why-card">',
      '      <span class="athens-city-card-icon"><i class="fa-solid fa-award" aria-hidden="true"></i></span>',
      '      <h2>Why Choose Athens?</h2>',
      '      <p>An ideal destination for students interested in global maritime business, tech startups, corporate consulting, finance and historical culture.</p>',
      '      <a href="apply.html?country=Greece&amp;city=Athens">Start your Athens journey <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>',
      '    </article>',
      '  </div>',
      '</div>'
    ].join('');
    var resultsSection = elements.view.querySelector('.city-results-section');
    elements.view.insertBefore(athensOverview, resultsSection);
  }

  if (city.slug === 'istanbul') {
    var istanbulOverview = document.createElement('section');
    istanbulOverview.className = 'section istanbul-city-overview';
    istanbulOverview.setAttribute('aria-labelledby', 'istanbul-overview-title');
    istanbulOverview.innerHTML = [
      '<div class="container istanbul-city-overview-grid">',
      '  <article class="istanbul-city-overview-hero">',
      '    <div class="istanbul-city-overview-kicker"><i class="fa-solid fa-location-dot" aria-hidden="true"></i> Istanbul overview</div>',
      '    <h2 id="istanbul-overview-title">',
      '      <span class="overview-triangle-line">Experience</span>',
      '      <span class="overview-triangle-line">Corporate Finance, Tech Startups,</span>',
      '      <span class="overview-triangle-line">Trade and Media Across Two Continents</span>',
      '    </h2>',
      '    <p>Istanbul is Turkey’s largest city and commercial powerhouse, straddling Europe and Asia across the Bosphorus Strait. It offers a fast-paced international environment for students seeking corporate, creative or trade experience.</p>',
      '    <div class="istanbul-city-overview-facts" aria-label="Istanbul highlights">',
      '      <span><i class="fa-solid fa-building-columns" aria-hidden="true"></i> Corporate finance</span>',
      '      <span><i class="fa-solid fa-gamepad" aria-hidden="true"></i> Gaming &amp; startups</span>',
      '      <span><i class="fa-solid fa-earth-europe" aria-hidden="true"></i> Global trade</span>',
      '    </div>',
      '  </article>',
      '  <article class="istanbul-city-fields-card">',
      '    <div class="istanbul-city-section-heading">',
      '      <span class="istanbul-city-heading-icon"><i class="fa-solid fa-briefcase" aria-hidden="true"></i></span>',
      '      <div><p>Explore your path</p><h2>Popular Internship Fields</h2></div>',
      '    </div>',
      '    <div class="istanbul-city-field-grid">',
      '      <div><i class="fa-solid fa-building-columns" aria-hidden="true"></i><span>Finance, Banking &amp; FinTech</span></div>',
      '      <div><i class="fa-solid fa-gamepad" aria-hidden="true"></i><span>IT, Software &amp; Gaming</span></div>',
      '      <div><i class="fa-solid fa-cart-shopping" aria-hidden="true"></i><span>E-Commerce &amp; Retail Operations</span></div>',
      '      <div><i class="fa-solid fa-earth-asia" aria-hidden="true"></i><span>Import-Export &amp; Trade</span></div>',
      '      <div><i class="fa-solid fa-clapperboard" aria-hidden="true"></i><span>Media, Advertising &amp; Creative Arts</span></div>',
      '      <div><i class="fa-solid fa-ship" aria-hidden="true"></i><span>Maritime &amp; Aviation Logistics</span></div>',
      '      <div><i class="fa-solid fa-bell-concierge" aria-hidden="true"></i><span>Tourism, Hospitality &amp; Events</span></div>',
      '      <div><i class="fa-solid fa-building" aria-hidden="true"></i><span>Architecture &amp; Urban Development</span></div>',
      '    </div>',
      '  </article>',
      '  <div class="istanbul-city-info-grid">',
      '    <article class="istanbul-city-info-card">',
      '      <span class="istanbul-city-card-icon"><i class="fa-solid fa-rocket" aria-hidden="true"></i></span>',
      '      <h2>Future Job Opportunities</h2>',
      '      <p>Istanbul concentrates multinational headquarters, financial institutions and tech startups, creating demand in software, FinTech, e-commerce, trade and media.</p>',
      '      <p class="istanbul-city-highlight-line"><i class="fa-solid fa-language" aria-hidden="true"></i> Candidates with analytical, digital or English-language skills are well positioned for regional roles.</p>',
      '    </article>',
      '    <article class="istanbul-city-info-card">',
      '      <span class="istanbul-city-card-icon"><i class="fa-solid fa-utensils" aria-hidden="true"></i></span>',
      '      <h2>Food &amp; Lifestyle</h2>',
      '      <p>Enjoy Simit, Balık Ekmek, Meyhane dining and Bosphorus-side restaurants. Explore historic sites, shopping districts, galleries and metro, tram and ferry networks.</p>',
      '      <div class="istanbul-city-areas" aria-label="Popular Istanbul areas">',
      '        <span>Levent</span><span>Maslak</span><span>Ataşehir</span><span>Şişli</span><span>Kadıköy</span>',
      '      </div>',
      '    </article>',
      '    <article class="istanbul-city-info-card istanbul-city-why-card">',
      '      <span class="istanbul-city-card-icon"><i class="fa-solid fa-award" aria-hidden="true"></i></span>',
      '      <h2>Why Choose Istanbul?</h2>',
      '      <p>An ideal destination for students interested in finance, tech and gaming startups, global trade, media and dynamic cross-cultural city life.</p>',
      '      <a href="apply.html?country=Turkey&amp;city=Istanbul">Start your Istanbul journey <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>',
      '    </article>',
      '  </div>',
      '</div>'
    ].join('');
    var resultsSection = elements.view.querySelector('.city-results-section');
    elements.view.insertBefore(istanbulOverview, resultsSection);
  }

  if (city.slug === 'miami') {
    var miamiOverview = document.createElement('section');
    miamiOverview.className = 'section miami-city-overview';
    miamiOverview.setAttribute('aria-labelledby', 'miami-overview-title');
    miamiOverview.innerHTML = [
      '<div class="container miami-city-overview-grid">',
      '  <article class="miami-city-overview-hero">',
      '    <div class="miami-city-overview-kicker"><i class="fa-solid fa-location-dot" aria-hidden="true"></i> Miami overview</div>',
      '    <h2 id="miami-overview-title">',
      '      <span class="overview-triangle-line">Experience International</span>',
      '      <span class="overview-triangle-line">Finance, Hospitality, Trade and Tech Growth</span>',
      '    </h2>',
      '    <p>Miami is a major economic hub in South Florida and the commercial gateway linking North America, Latin America and the Caribbean. Known for tourism, international banking, cruise ports and a growing tech and FinTech scene, it offers a vibrant, multicultural environment.</p>',
      '    <div class="miami-city-overview-facts" aria-label="Miami highlights">',
      '      <span><i class="fa-solid fa-building-columns" aria-hidden="true"></i> International finance</span>',
      '      <span><i class="fa-solid fa-earth-americas" aria-hidden="true"></i> Americas gateway</span>',
      '      <span><i class="fa-solid fa-water" aria-hidden="true"></i> Coastal lifestyle</span>',
      '    </div>',
      '  </article>',
      '  <article class="miami-city-fields-card">',
      '    <div class="miami-city-section-heading">',
      '      <span class="miami-city-heading-icon"><i class="fa-solid fa-briefcase" aria-hidden="true"></i></span>',
      '      <div><p>Explore your path</p><h2>Popular Internship Fields</h2></div>',
      '    </div>',
      '    <div class="miami-city-field-grid">',
      '      <div><i class="fa-solid fa-chart-line" aria-hidden="true"></i><span>Finance, Banking &amp; FinTech</span></div>',
      '      <div><i class="fa-solid fa-bell-concierge" aria-hidden="true"></i><span>Tourism, Hospitality &amp; Events</span></div>',
      '      <div><i class="fa-solid fa-ship" aria-hidden="true"></i><span>International Trade &amp; Logistics</span></div>',
      '      <div><i class="fa-solid fa-laptop-code" aria-hidden="true"></i><span>IT &amp; Tech Startups</span></div>',
      '      <div><i class="fa-solid fa-building" aria-hidden="true"></i><span>Real Estate &amp; Construction</span></div>',
      '      <div><i class="fa-solid fa-heart-pulse" aria-hidden="true"></i><span>Healthcare &amp; Life Sciences</span></div>',
      '      <div><i class="fa-solid fa-bullhorn" aria-hidden="true"></i><span>Media, Marketing &amp; Entertainment</span></div>',
      '      <div><i class="fa-solid fa-plane" aria-hidden="true"></i><span>Aviation &amp; Aerospace</span></div>',
      '    </div>',
      '  </article>',
      '  <div class="miami-city-info-grid">',
      '    <article class="miami-city-info-card">',
      '      <span class="miami-city-card-icon"><i class="fa-solid fa-rocket" aria-hidden="true"></i></span>',
      '      <h2>Future Job Opportunities</h2>',
      '      <p>Miami provides strong career opportunities in international finance, hospitality management, global trade, healthcare and technology.</p>',
      '      <p class="miami-city-highlight-line"><i class="fa-solid fa-language" aria-hidden="true"></i> English and Spanish skills are especially valuable for multinational firms serving the Americas.</p>',
      '    </article>',
      '    <article class="miami-city-info-card">',
      '      <span class="miami-city-card-icon"><i class="fa-solid fa-utensils" aria-hidden="true"></i></span>',
      '      <h2>Food &amp; Lifestyle</h2>',
      '      <p>Enjoy Cuban sandwiches, empanadas, ceviche, Cuban coffee and fresh coastal seafood. Explore beaches, waterfront promenades, art districts and tropical weather.</p>',
      '      <div class="miami-city-areas" aria-label="Popular Miami areas">',
      '        <span>Brickell</span><span>Downtown Miami</span><span>Wynwood</span><span>Miami Beach</span><span>Coral Gables</span>',
      '      </div>',
      '    </article>',
      '    <article class="miami-city-info-card miami-city-why-card">',
      '      <span class="miami-city-card-icon"><i class="fa-solid fa-award" aria-hidden="true"></i></span>',
      '      <h2>Why Choose Miami?</h2>',
      '      <p>A great destination for students interested in international finance, luxury hospitality, global trade, tech hubs and vibrant coastal city life.</p>',
      '      <a href="apply.html?country=USA&amp;city=Miami">Start your Miami journey <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>',
      '    </article>',
      '  </div>',
      '</div>'
    ].join('');
    var resultsSection = elements.view.querySelector('.city-results-section');
    elements.view.insertBefore(miamiOverview, resultsSection);
  }

  if (city.slug === 'toronto') {
    var torontoOverview = document.createElement('section');
    torontoOverview.className = 'section toronto-city-overview';
    torontoOverview.setAttribute('aria-labelledby', 'toronto-overview-title');
    torontoOverview.innerHTML = [
      '<div class="container toronto-city-overview-grid">',
      '  <article class="toronto-city-overview-hero">',
      '    <div class="toronto-city-overview-kicker"><i class="fa-solid fa-location-dot" aria-hidden="true"></i> Toronto overview</div>',
      '    <h2 id="toronto-overview-title">',
      '      <span class="overview-triangle-line">Experience</span>',
      '      <span class="overview-triangle-line">North American Finance, AI</span>',
      '      <span class="overview-triangle-line">Innovation, Media and Corporate Headquarters</span>',
      '    </h2>',
      '    <p>Toronto is Canada’s largest city and its primary financial, commercial and media capital. Home to major banks, the Toronto Stock Exchange, leading AI research hubs and global corporate offices, it offers an energetic, multicultural environment for high-impact corporate and tech internships.</p>',
      '    <div class="toronto-city-overview-facts" aria-label="Toronto highlights">',
      '      <span><i class="fa-solid fa-building-columns" aria-hidden="true"></i> North American finance</span>',
      '      <span><i class="fa-solid fa-brain" aria-hidden="true"></i> AI innovation</span>',
      '      <span><i class="fa-solid fa-tower-observation" aria-hidden="true"></i> Corporate headquarters</span>',
      '    </div>',
      '  </article>',
      '  <article class="toronto-city-fields-card">',
      '    <div class="toronto-city-section-heading">',
      '      <span class="toronto-city-heading-icon"><i class="fa-solid fa-briefcase" aria-hidden="true"></i></span>',
      '      <div><p>Explore your path</p><h2>Popular Internship Fields</h2></div>',
      '    </div>',
      '    <div class="toronto-city-field-grid">',
      '      <div><i class="fa-solid fa-building-columns" aria-hidden="true"></i><span>Banking, Finance &amp; FinTech</span></div>',
      '      <div><i class="fa-solid fa-brain" aria-hidden="true"></i><span>IT, AI &amp; Software Engineering</span></div>',
      '      <div><i class="fa-solid fa-chart-pie" aria-hidden="true"></i><span>Management Consulting &amp; Strategy</span></div>',
      '      <div><i class="fa-solid fa-clapperboard" aria-hidden="true"></i><span>Media, Entertainment &amp; Publishing</span></div>',
      '      <div><i class="fa-solid fa-palette" aria-hidden="true"></i><span>Marketing, Design &amp; Communications</span></div>',
      '      <div><i class="fa-solid fa-trowel-bricks" aria-hidden="true"></i><span>Engineering &amp; Infrastructure</span></div>',
      '      <div><i class="fa-solid fa-heart-pulse" aria-hidden="true"></i><span>Healthcare &amp; Biomedical Research</span></div>',
      '      <div><i class="fa-solid fa-truck-fast" aria-hidden="true"></i><span>Supply Chain, Retail &amp; Hospitality</span></div>',
      '    </div>',
      '  </article>',
      '  <div class="toronto-city-info-grid">',
      '    <article class="toronto-city-info-card">',
      '      <span class="toronto-city-card-icon"><i class="fa-solid fa-rocket" aria-hidden="true"></i></span>',
      '      <h2>Future Job Opportunities</h2>',
      '      <p>Toronto offers strong demand in software development, AI, finance, consulting and healthcare across corporate headquarters and tech companies.</p>',
      '      <p class="toronto-city-highlight-line"><i class="fa-solid fa-user-graduate" aria-hidden="true"></i> Technical degrees, analytical skills and prior internship experience support full-time opportunities.</p>',
      '    </article>',
      '    <article class="toronto-city-info-card">',
      '      <span class="toronto-city-card-icon"><i class="fa-solid fa-utensils" aria-hidden="true"></i></span>',
      '      <h2>Food &amp; Lifestyle</h2>',
      '      <p>Enjoy global street food at Kensington and St. Lawrence markets, plus Indian, Chinese and Caribbean neighborhoods and waterfront dining.</p>',
      '      <div class="toronto-city-areas" aria-label="Popular Toronto areas">',
      '        <span>Financial District</span><span>Downtown Core</span><span>King West</span><span>Yorkville</span><span>North York</span>',
      '      </div>',
      '    </article>',
      '    <article class="toronto-city-info-card toronto-city-why-card">',
      '      <span class="toronto-city-card-icon"><i class="fa-solid fa-award" aria-hidden="true"></i></span>',
      '      <h2>Why Choose Toronto?</h2>',
      '      <p>An ideal destination for students interested in global banking, AI and tech startups, consulting, media and a diverse metropolitan lifestyle.</p>',
      '      <a href="apply.html?country=Canada&amp;city=Toronto">Start your Toronto journey <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>',
      '    </article>',
      '  </div>',
      '</div>'
    ].join('');
    var resultsSection = elements.view.querySelector('.city-results-section');
    elements.view.insertBefore(torontoOverview, resultsSection);
  }

  if (city.slug === 'doha') {
    var dohaOverview = document.createElement('section');
    dohaOverview.className = 'section doha-city-overview';
    dohaOverview.setAttribute('aria-labelledby', 'doha-overview-title');
    dohaOverview.innerHTML = [
      '<div class="container doha-city-overview-grid">',
      '  <article class="doha-city-overview-hero">',
      '    <div class="doha-city-overview-kicker"><i class="fa-solid fa-location-dot" aria-hidden="true"></i> Doha overview</div>',
      '    <h2 id="doha-overview-title">',
      '      <span class="overview-triangle-line">Explore</span>',
      '      <span class="overview-triangle-line">Energy, Global Finance,</span>',
      '      <span class="overview-triangle-line">Aviation and Digital Transformation</span>',
      '    </h2>',
      '    <p>Doha is the capital and economic heart of Qatar, combining a world-leading liquefied natural gas industry with rapid diversification into finance, technology, aviation and hospitality under Qatar National Vision 2030. It offers a structured, modern workplace for students seeking regional and global business exposure.</p>',
      '    <div class="doha-city-overview-facts" aria-label="Doha highlights">',
      '      <span><i class="fa-solid fa-fire-flame-simple" aria-hidden="true"></i> LNG &amp; energy</span>',
      '      <span><i class="fa-solid fa-plane" aria-hidden="true"></i> Aviation hub</span>',
      '      <span><i class="fa-solid fa-laptop-code" aria-hidden="true"></i> Digital transformation</span>',
      '    </div>',
      '  </article>',
      '  <article class="doha-city-fields-card">',
      '    <div class="doha-city-section-heading">',
      '      <span class="doha-city-heading-icon"><i class="fa-solid fa-briefcase" aria-hidden="true"></i></span>',
      '      <div><p>Explore your path</p><h2>Popular Internship Fields</h2></div>',
      '    </div>',
      '    <div class="doha-city-field-grid">',
      '      <div><i class="fa-solid fa-fire-flame-simple" aria-hidden="true"></i><span>Oil, Gas &amp; LNG</span></div>',
      '      <div><i class="fa-solid fa-chart-line" aria-hidden="true"></i><span>Finance, Banking &amp; FinTech</span></div>',
      '      <div><i class="fa-solid fa-plane-departure" aria-hidden="true"></i><span>Aviation &amp; Logistics</span></div>',
      '      <div><i class="fa-solid fa-shield-halved" aria-hidden="true"></i><span>IT, AI &amp; Cybersecurity</span></div>',
      '      <div><i class="fa-solid fa-building" aria-hidden="true"></i><span>Construction &amp; Architecture</span></div>',
      '      <div><i class="fa-solid fa-bell-concierge" aria-hidden="true"></i><span>Tourism, Hospitality &amp; Events</span></div>',
      '      <div><i class="fa-solid fa-heart-pulse" aria-hidden="true"></i><span>Healthcare &amp; HealthTech</span></div>',
      '      <div><i class="fa-solid fa-solar-panel" aria-hidden="true"></i><span>Renewable Energy &amp; Sustainability</span></div>',
      '      <div><i class="fa-solid fa-scale-balanced" aria-hidden="true"></i><span>Business, Legal &amp; Compliance</span></div>',
      '    </div>',
      '  </article>',
      '  <div class="doha-city-info-grid">',
      '    <article class="doha-city-info-card">',
      '      <span class="doha-city-card-icon"><i class="fa-solid fa-rocket" aria-hidden="true"></i></span>',
      '      <h2>Future Job Opportunities</h2>',
      '      <p>Doha offers strong career prospects across energy, digital transformation, financial services, healthcare, construction and hospitality.</p>',
      '      <p class="doha-city-highlight-line"><i class="fa-solid fa-passport" aria-hidden="true"></i> Opportunities depend on employer sponsorship and Qatari work visa regulations.</p>',
      '    </article>',
      '    <article class="doha-city-info-card">',
      '      <span class="doha-city-card-icon"><i class="fa-solid fa-utensils" aria-hidden="true"></i></span>',
      '      <h2>Food &amp; Lifestyle</h2>',
      '      <p>Savor Machboos, Harees and international dining. Explore Souq Waqif, the Doha Corniche, world-class museums, shopping malls and the Doha Metro.</p>',
      '      <div class="doha-city-areas" aria-label="Popular Doha areas">',
      '        <span>West Bay</span><span>Lusail</span><span>Msheireb Downtown</span><span>The Pearl-Qatar</span><span>Education City</span>',
      '      </div>',
      '    </article>',
      '    <article class="doha-city-info-card doha-city-why-card">',
      '      <span class="doha-city-card-icon"><i class="fa-solid fa-award" aria-hidden="true"></i></span>',
      '      <h2>Why Choose Doha?</h2>',
      '      <p>An ideal destination for students interested in energy engineering, corporate finance, aviation, digital transformation and international hospitality.</p>',
      '      <a href="apply.html?country=Qatar&amp;city=Doha">Start your Doha journey <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>',
      '    </article>',
      '  </div>',
      '</div>'
    ].join('');
    var resultsSection = elements.view.querySelector('.city-results-section');
    elements.view.insertBefore(dohaOverview, resultsSection);
  }

  if (window.InternAbroadTriangleHeaders && typeof window.InternAbroadTriangleHeaders.apply === 'function') {
    window.InternAbroadTriangleHeaders.apply(elements.view);
  }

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
  elements.department.add(new Option('Remote', 'Remote'));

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

  var budgetCurrency = '₹';
  var budgetLabels = [
    'Registration Fee',
    'Shared Accommodation & Food',
    'Visa, Flights & Insurance',
    'Total Estimated Budget'
  ];

  function formatRupees(amount) {
    return budgetCurrency + new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(Number(amount) || 0);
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
      createBudgetRow(budgetLabels[0], formatRupees(budget.registrationFee)),
      createBudgetRow(budgetLabels[1], formatRange(budget.accommodationAndFood)),
      createBudgetRow(budgetLabels[2], formatRange(budget.visaFlightsInsurance)),
      createBudgetRow(budgetLabels[3], formatRange(budget.total), true)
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

  if (window.CMS && window.CMS.ready) {
    window.CMS.ready.then(function (data) {
      var cmsBudgets = data && data.settings && data.settings.city_budgets;
      if (!cmsBudgets) return;
      if (cmsBudgets.currencySymbol) budgetCurrency = cmsBudgets.currencySymbol;
      if (Array.isArray(cmsBudgets.columns)) {
        if (cmsBudgets.columns[1]) budgetLabels[0] = cmsBudgets.columns[1];
        if (cmsBudgets.columns[2]) budgetLabels[1] = cmsBudgets.columns[2];
        if (cmsBudgets.columns[3]) budgetLabels[2] = cmsBudgets.columns[3].replace(/\*+$/, '');
        if (cmsBudgets.columns[4]) budgetLabels[3] = cmsBudgets.columns[4];
      }
      var entry = cmsBudgets.cities && cmsBudgets.cities[city.slug];
      var list = entry && Array.isArray(entry.budgets) ? entry.budgets : cityBudget;
      if (list && list.length) {
        elements.budget.hidden = false;
        elements.budgetCity.textContent = city.name;
        elements.budgetCountry.textContent = city.country;
        renderBudget(list);
      }
    });
  }

  function createListingCard(listing) {
    return window.InternAbroadListingCards.create(listing);
  }

  function render() {
    var query = elements.search.value.trim().toLocaleLowerCase();
    var selectedDepartment = elements.department.value.toLocaleLowerCase();
    var matches = cityListings.filter(function (listing) {
      var departmentMatches = !selectedDepartment
        || String(listing.department || '').toLocaleLowerCase() === selectedDepartment
        || (selectedDepartment === 'remote' && [listing.city, listing.country, listing.title].some(function (v) {
          return String(v || '').toLocaleLowerCase().includes('remote');
        }));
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

  // Add published vacancies from the CMS to this city's built-in listings
  function normalise(value) {
    return String(value || '').trim().toLocaleLowerCase();
  }

  function toListing(row) {
    var listing = {};
    Object.keys(row).forEach(function (key) {
      if (row[key] !== null) {
        listing[key] = row[key];
      }
    });
    listing.isDemo = row.demo === true;
    listing.applyLink = row.apply_link || '';
    listing.vacanciesUpdated = row.vacancies_updated || '';
    listing.keywords = row.keywords || [];
    listing.responsibilities = row.responsibilities || [];
    listing.closed = String(row.status || '').toLowerCase() === 'closed';
    listing.closedMessage = row.closed_message || 'No live vacancies';
    return listing;
  }

  if (window.CMS && window.CMS.ready) {
    window.CMS.ready.then(function (data) {
      var added = (data.internships || []).filter(function (row) {
        return normalise(row.city) === normalise(city.name);
      }).map(toListing);
      // A CMS entry replaces the built-in listing with the same title, city and department
      var keyOf = function (listing) {
        return [listing.title, listing.city, listing.department].map(normalise).join('|');
      };
      var replaced = {};
      added.forEach(function (listing) { replaced[keyOf(listing)] = true; });
      if (window.CMS.cmsOnly && window.CMS.cmsOnly(data)) {
        cityListings = added;
      } else {
        cityListings = added.concat(cityListings.filter(function (listing) {
          return !replaced[keyOf(listing)];
        }));
      }

      elements.demoNotice.hidden = !cityListings.some(function (listing) {
        return listing.isDemo === true;
      });
      render();
    });
  }
})();