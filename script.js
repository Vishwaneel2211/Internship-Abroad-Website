/* InternAbroad website scripts: vanilla JS, no dependencies */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const config = window.InternAbroadConfig || {};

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

  // TODO: Replace these placeholder figures with verified real figures before publishing.
  const STATS = [
    { label: 'Students Supported', value: 120, suffix: '+' },
    { label: 'Destination Countries', value: 4, suffix: '' },
    { label: 'Internship Domains', value: 8, suffix: '' },
    { label: 'Partner Employers', value: 50, suffix: '+' }
  ];

  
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

  // TODO: Confirm listing and detailed program information with program owners before publishing.
  const PROGRAM_CARD_DATA = [
    {
      id: 'business-management',
      title: 'Business Management',
      field: 'business',
      category: 'business',
      categoryLabel: 'Business',
      description: 'Support day-to-day operations, strategy projects and administrative work.',
      duration: '3-6 months',
      intakeMonths: 'Jan / May / Sept',
      eligibility: 'Students and graduates; relevant background to be confirmed.',
      applyDomain: 'Business Management',
      destinations: ['germany', 'uae', 'singapore', 'gcc'],
      level: 'Students / Graduates',
      image: 'assets/images/program-cards/business-team.webp',
      imageAlt: 'Colleagues reviewing charts and documents during a business meeting',
      imageSource: 'https://www.pexels.com/photo/businesspeople-brainstorming-in-a-meeting-7693692/',
      overview: 'Explore a potential business placement supporting operational and project work. Specific responsibilities depend on the host organization and are placeholders pending confirmation.',
      activities: ['Assist with day-to-day operational tasks.', 'Organize information for internal projects.', 'Support basic market or competitor research.', 'Prepare notes and summaries for team discussions.'],
      skills: ['Business communication', 'Research and information organization', 'Team collaboration'],
      included: ['Program orientation (placeholder)', 'Application preparation guidance (placeholder)', 'Pre-departure support (placeholder)'],
      related: ['finance-accounting', 'digital-marketing', 'human-resources']
    },
    {
      id: 'finance-accounting',
      title: 'Finance & Accounting',
      field: 'business',
      category: 'finance',
      categoryLabel: 'Finance',
      description: 'Assist with reporting, financial analysis and day-to-day bookkeeping.',
      duration: '3-6 months',
      intakeMonths: 'Jan / May / Sept',
      eligibility: 'Graduates; relevant background and role requirements to be confirmed.',
      applyDomain: 'Finance & Accounting',
      destinations: ['germany', 'uae', 'singapore', 'gcc'],
      level: 'Graduates',
      image: 'assets/images/program-cards/finance-accounting.webp',
      imageAlt: 'Accountant using a calculator beside financial documents and a laptop',
      imageSource: 'https://www.pexels.com/photo/a-man-sitting-at-the-table-7821716/',
      overview: 'Explore potential finance and accounting support work in a host organization. Tasks, systems access and supervision arrangements must be confirmed for each opening.',
      activities: ['Organize source documents and basic records.', 'Assist with spreadsheet updates under supervision.', 'Support preparation of routine reports.', 'Summarize publicly available financial or market information.'],
      skills: ['Spreadsheet and data handling', 'Attention to detail', 'Business reporting'],
      included: ['Program orientation (placeholder)', 'Application preparation guidance (placeholder)', 'Pre-departure support (placeholder)'],
      related: ['business-management', 'human-resources', 'digital-marketing']
    },
    {
      id: 'information-technology',
      title: 'Information Technology',
      field: 'technology',
      category: 'technology',
      categoryLabel: 'Technology',
      description: 'Support systems, networks, data tools and technical service requests.',
      duration: '3-6 months',
      intakeMonths: 'Jan / May / Sept',
      eligibility: 'Students and graduates; role-specific criteria to be confirmed.',
      applyDomain: 'Information Technology',
      destinations: ['germany', 'uae', 'singapore', 'gcc'],
      level: 'Students / Graduates',
      image: 'assets/images/program-cards/technology-it.webp',
      imageAlt: 'Developer typing code at a computer workstation',
      imageSource: 'https://www.pexels.com/photo/office-worker-using-a-computer-in-an-office-12902862/',
      overview: 'Explore potential IT support and systems-related work. The exact tools, level of access and project scope depend on the host organization.',
      activities: ['Help document basic technical support requests.', 'Assist with quality checks for internal systems.', 'Organize technical documentation and knowledge-base content.', 'Observe supervised troubleshooting workflows.'],
      skills: ['Technical documentation', 'Structured problem-solving', 'IT service communication'],
      included: ['Program orientation (placeholder)', 'Application preparation guidance (placeholder)', 'Pre-departure support (placeholder)'],
      related: ['software-development', 'engineering', 'business-management']
    },
    {
      id: 'software-development',
      title: 'Software Development',
      field: 'technology',
      category: 'technology',
      categoryLabel: 'Technology',
      description: 'Contribute to building, testing and maintaining real-world software.',
      duration: '3-6 months',
      intakeMonths: 'Jan / May / Sept',
      eligibility: 'Students; technical background and role-specific criteria to be confirmed.',
      applyDomain: 'Software Development',
      destinations: ['germany', 'uae', 'singapore', 'gcc'],
      level: 'Students',
      image: 'assets/images/program-cards/technology-software.webp',
      imageAlt: 'Software developer working at a computer in a modern office',
      imageSource: 'https://www.pexels.com/photo/employee-working-in-html-editor-6804610/',
      overview: 'Explore a potential software development placement involving supervised implementation, testing or documentation tasks. Languages and project requirements vary by employer.',
      activities: ['Assist with small, well-scoped development tasks.', 'Write or update tests as directed by a supervisor.', 'Review and document code changes.', 'Participate in team planning and code-review discussions.'],
      skills: ['Programming practice', 'Software testing fundamentals', 'Version-control workflows'],
      included: ['Program orientation (placeholder)', 'Application preparation guidance (placeholder)', 'Pre-departure support (placeholder)'],
      related: ['information-technology', 'engineering', 'digital-marketing']
    },
    {
      id: 'digital-marketing',
      title: 'Digital Marketing',
      field: 'creative',
      category: 'marketing',
      categoryLabel: 'Marketing',
      description: 'Help create social content, SEO improvements and campaign materials.',
      duration: '4-8 weeks',
      intakeMonths: 'Jan / May / Sept',
      eligibility: 'Students; relevant experience and language requirements to be confirmed.',
      applyDomain: 'Digital Marketing',
      destinations: ['germany', 'uae', 'singapore', 'gcc'],
      level: 'Students',
      image: 'assets/images/program-cards/marketing-team.webp',
      imageAlt: 'Marketing teammates collaborating around campaign materials and a computer',
      imageSource: 'https://www.pexels.com/photo/people-sitting-at-the-table-6476785/',
      overview: 'Explore potential digital marketing work supporting content, audience research or campaign reporting. Channels and responsibilities depend on the host organization.',
      activities: ['Research audiences and relevant industry topics.', 'Assist with drafting or organizing content.', 'Support campaign calendars and asset coordination.', 'Review basic engagement metrics with the team.'],
      skills: ['Content planning', 'Digital audience research', 'Marketing analytics fundamentals'],
      included: ['Program orientation (placeholder)', 'Application preparation guidance (placeholder)', 'Pre-departure support (placeholder)'],
      related: ['human-resources', 'business-management', 'hospitality-tourism']
    },
    {
      id: 'human-resources',
      title: 'Human Resources',
      field: 'people',
      category: 'people',
      categoryLabel: 'People & Careers',
      description: 'Support recruitment, onboarding and employee experience initiatives.',
      duration: '3-6 months',
      intakeMonths: 'Jan / May / Sept',
      eligibility: 'Graduates; relevant background and role-specific criteria to be confirmed.',
      applyDomain: 'Human Resources',
      destinations: ['germany', 'uae', 'singapore', 'gcc'],
      level: 'Graduates',
      image: 'assets/images/program-cards/human-resources.webp',
      imageAlt: 'Candidate meeting with an interviewer across an office desk',
      imageSource: 'https://www.pexels.com/photo/candidate-having-an-interview-5439152/',
      overview: 'Explore potential people-operations work supporting recruitment, onboarding or employee experience. Access to personal information and duties vary by employer.',
      activities: ['Help organize recruitment materials and schedules.', 'Assist with onboarding document preparation.', 'Support employee engagement activities.', 'Summarize anonymized feedback for internal review.'],
      skills: ['Professional communication', 'Organization and coordination', 'People-operations fundamentals'],
      included: ['Program orientation (placeholder)', 'Application preparation guidance (placeholder)', 'Pre-departure support (placeholder)'],
      related: ['business-management', 'digital-marketing', 'finance-accounting']
    },
    {
      id: 'engineering',
      title: 'Engineering',
      field: 'technical',
      category: 'engineering',
      categoryLabel: 'Engineering',
      description: 'Contribute to technical design, planning and practical project work.',
      duration: '6-12 months',
      intakeMonths: 'Jan / May / Sept',
      eligibility: 'Students and graduates; technical background and safety requirements to be confirmed.',
      applyDomain: 'Engineering',
      destinations: ['germany', 'uae', 'singapore', 'gcc'],
      level: 'Students / Graduates',
      image: 'assets/images/program-cards/engineering-site.webp',
      imageAlt: 'Engineers in safety helmets reviewing plans at a construction site',
      imageSource: 'https://www.pexels.com/photo/a-man-and-woman-wearing-safety-helmets-8961146/',
      overview: 'Explore potential engineering project support in a supervised workplace. Discipline, site access, safety training and technical requirements must be confirmed for each role.',
      activities: ['Assist with organizing project documentation.', 'Support basic measurements or data collection as directed.', 'Review drawings and technical specifications with a supervisor.', 'Observe workplace safety and project coordination practices.'],
      skills: ['Technical documentation', 'Engineering problem-solving', 'Workplace safety awareness'],
      included: ['Program orientation (placeholder)', 'Application preparation guidance (placeholder)', 'Pre-departure support (placeholder)'],
      related: ['information-technology', 'software-development', 'hospitality-tourism']
    },
    {
      id: 'healthcare-life-sciences',
      title: 'Healthcare & Life Sciences',
      field: 'healthcare',
      category: 'healthcare',
      categoryLabel: 'Healthcare',
      description: 'Explore supervised clinical, research and healthcare operations placements.',
      duration: '3-6 months',
      intakeMonths: 'Jan / May / Sept',
      eligibility: 'Students and graduates; qualifications, clearances and role limits to be confirmed.',
      applyDomain: 'Healthcare & Life Sciences',
      destinations: ['germany', 'uae', 'singapore', 'gcc'],
      level: 'Students / Graduates',
      image: 'assets/images/program-cards/healthcare-clinical.webp',
      imageAlt: "Doctor discussing a patient's health records during a clinical consultation",
      imageSource: 'https://www.pexels.com/photo/male-doctor-talking-to-a-patient-6129444/',
      overview: 'Potential placements may involve supervised research or non-clinical healthcare support. Duties, patient contact, qualifications and local requirements must be confirmed before a placement is offered.',
      activities: ['Assist with non-clinical administrative tasks where permitted.', 'Support supervised research or information review.', 'Help organize approved educational materials.', 'Follow privacy, safety and supervision requirements at all times.'],
      skills: ['Research and information handling', 'Professional communication', 'Privacy and safety awareness'],
      included: ['Program orientation (placeholder)', 'Application preparation guidance (placeholder)', 'Pre-departure support (placeholder)'],
      related: ['information-technology', 'human-resources', 'engineering']
    },
    {
      id: 'hospitality-tourism',
      title: 'Hospitality & Tourism',
      field: 'technical',
      category: 'hospitality',
      categoryLabel: 'Hospitality',
      description: 'Build guest-service skills across hospitality, tourism and travel.',
      duration: '4-8 weeks',
      intakeMonths: 'Jan / May / Sept',
      eligibility: 'Students and graduates; language and role requirements to be confirmed.',
      applyDomain: 'Hospitality & Tourism',
      destinations: ['germany', 'uae', 'singapore', 'gcc'],
      level: 'Students / Graduates',
      image: 'assets/images/program-cards/hospitality-service.webp',
      imageAlt: 'Restaurant server presenting drinks to guests during table service',
      imageSource: 'https://www.pexels.com/photo/couple-sitting-at-the-table-6816376/',
      overview: 'Explore potential guest-service or tourism support work in a supervised setting. Tasks, shift patterns, language needs and location vary by host organization.',
      activities: ['Observe guest-service standards and team workflows.', 'Assist with approved front-desk or service support tasks.', 'Help organize reservation or visitor information.', 'Participate in service briefings and team handovers.'],
      skills: ['Guest communication', 'Service operations', 'Cross-cultural teamwork'],
      included: ['Program orientation (placeholder)', 'Application preparation guidance (placeholder)', 'Pre-departure support (placeholder)'],
      related: ['digital-marketing', 'business-management', 'engineering']
    }
  ];

  const PROGRAM_FIELD_SECTIONS = [
    {
      id: 'business',
      title: 'Business',
      icon: 'fa-solid fa-briefcase',
      intro: 'Build commercial awareness through work in operations, strategy, finance and global markets.'
    },
    {
      id: 'technology',
      title: 'Technology',
      icon: 'fa-solid fa-laptop-code',
      intro: 'Turn technical study into practical experience across infrastructure, applications and digital systems.'
    },
    {
      id: 'creative',
      title: 'Creative & Marketing',
      icon: 'fa-solid fa-bullhorn',
      intro: 'Develop campaign, content and audience skills in fast-moving international workplaces.'
    },
    {
      id: 'people',
      title: 'People & Careers',
      icon: 'fa-solid fa-users',
      intro: 'Gain experience supporting teams, recruitment and professional development.'
    },
    {
      id: 'technical',
      title: 'Engineering & Hospitality',
      icon: 'fa-solid fa-gears',
      intro: 'Explore hands-on technical projects and international guest-service environments.'
    },
    {
      id: 'healthcare',
      title: 'Healthcare & Life Sciences',
      icon: 'fa-solid fa-user-doctor',
      intro: 'Explore potential supervised clinical, research and healthcare operations placements.'
    }
  ];

  /* ---- General destination information: confirm details for each placement ---- */
  const DESTINATION_DETAILS = {
    germany: {
      name: 'Germany',
      fields: ['Engineering and manufacturing', 'Information technology', 'Business and finance'],
      languages: 'English is used in some international teams. German may be needed or helpful depending on the role and workplace.',
      visa: 'The appropriate permission and application process depend on your circumstances and current rules. Confirm requirements with the relevant authorities before making plans.',
      duration: 'Internships commonly run for a few months; the role, employer and applicable requirements determine the available length.',
      why: 'Explore a wide range of established industries and structured professional environments. Build experience working with international teams in a major European economy.',
      href: 'destination-germany.html'
    },
    uae: {
      name: 'UAE',
      fields: ['Business and finance', 'Hospitality and tourism', 'Information technology and marketing'],
      languages: 'English is commonly used in many international workplaces. Language expectations can vary by employer, role and client base.',
      visa: 'The appropriate permission and application process depend on your circumstances and current rules. Confirm requirements with the relevant authorities before making plans.',
      duration: 'Internships commonly run for a few months; the role, employer and applicable requirements determine the available length.',
      why: 'Gain exposure to a diverse, internationally connected business hub. Explore opportunities across a broad mix of sectors and professional teams.',
      href: 'destination-uae.html'
    },
    singapore: {
      name: 'Singapore',
      fields: ['Finance and professional services', 'Technology and data', 'Business and trade'],
      languages: 'English is widely used in professional settings. Additional language skills may be useful for some roles and teams.',
      visa: 'The appropriate permission and application process depend on your circumstances and current rules. Confirm requirements with the relevant authorities before making plans.',
      duration: 'Internships commonly run for a few months; the role, employer and applicable requirements determine the available length.',
      why: 'Experience a globally connected centre for business, technology and trade. Work alongside teams shaped by a mix of regional and international perspectives.',
      href: 'destination-singapore.html'
    },
    gcc: {
      name: 'GCC Countries',
      fields: ['Business and finance', 'Engineering and energy', 'Hospitality and tourism'],
      languages: 'English is used in many international workplaces; Arabic or other language skills may be helpful depending on the country, employer and role.',
      visa: 'Processes vary across GCC countries and depend on your circumstances and current rules. Confirm requirements with the relevant authorities for the specific destination.',
      duration: 'Internships commonly run for a few months; the country, role, employer and applicable requirements determine the available length.',
      why: 'Explore fast-developing markets and a range of regional industries. Build cross-cultural experience in workplaces connected to international business.',
      href: 'destination-gcc.html'
    }
  };

  const DESTINATION_CARD_DATA = [
    {
      id: 'germany',
      name: 'Germany',
      flags: [{ image: 'assets/images/flags/germany.svg', alt: 'Flag of Germany' }],
      description: 'Gain exposure to the European professional environment.',
      tags: ['IT', 'Business', 'Engineering'],
      image: 'assets/images/destinations/germany-berlin-tv-tower.webp',
      imageAlt: 'Berlin TV Tower rising above the city beneath a bright blue sky',
      photoSource: 'https://www.pexels.com/photo/a-tower-in-berlin-24838630/',
      theme: 'd-de'
    },
    {
      id: 'uae',
      name: 'UAE',
      flags: [{ image: 'assets/images/flags/uae.svg', alt: 'Flag of the United Arab Emirates' }],
      description: 'Explore opportunities in a dynamic international business hub.',
      tags: ['Business', 'Hospitality', 'Finance'],
      image: 'assets/images/destinations/uae-dubai-burj-khalifa.webp',
      imageAlt: "Burj Khalifa towering above downtown Dubai's modern skyline",
      photoSource: 'https://www.pexels.com/photo/stunning-view-of-burj-khalifa-in-dubai-skyline-35705174/',
      theme: 'd-ae'
    },
    {
      id: 'singapore',
      name: 'Singapore',
      flags: [{ image: 'assets/images/flags/singapore.svg', alt: 'Flag of Singapore' }],
      description: 'Experience a globally connected business environment.',
      tags: ['IT', 'Finance', 'Trade'],
      image: 'assets/images/destinations/singapore-skyline.webp',
      imageAlt: 'Singapore skyline and Singapore Flyer beside the waterfront',
      photoSource: 'https://www.pexels.com/photo/downtown-with-singapore-flyer-16132156/',
      theme: 'd-sg'
    },
    {
      id: 'gcc',
      name: 'GCC Countries',
      flags: [
        { image: 'assets/images/flags/saudi-arabia.svg', alt: 'Flag of Saudi Arabia' },
        { image: 'assets/images/flags/uae.svg', alt: 'Flag of the United Arab Emirates' },
        { image: 'assets/images/flags/qatar.svg', alt: 'Flag of Qatar' },
        { image: 'assets/images/flags/kuwait.svg', alt: 'Flag of Kuwait' }
      ],
      moreFlags: 2,
      description: 'Explore career exposure across Gulf Cooperation Council markets.',
      tags: ['Engineering', 'Hospitality', 'Business'],
      image: 'assets/images/destinations/gcc-riyadh-kingdom-centre.webp',
      imageAlt: "Riyadh's illuminated Kingdom Centre tower rises above the surrounding city at night",
      photoSource: 'https://www.pexels.com/photo/view-of-illuminated-kingdom-centre-riyadh-saudi-arabia-35761/',
      theme: 'd-gcc'
    }
  ];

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
      if (destination.moreFlags) {
        flags.classList.add('destination-card-flags-region');
        const moreFlags = document.createElement('span');
        moreFlags.className = 'destination-card-more-flags';
        moreFlags.textContent = `+${destination.moreFlags}`;
        moreFlags.setAttribute('aria-label', `${destination.moreFlags} more GCC member flags`);
        flags.append(moreFlags);
      }
      const title = document.createElement('h3');
      if (destination.moreFlags) {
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
      const tags = document.createElement('div');
      tags.className = 'destination-card-tags';
      tags.setAttribute('aria-label', 'Featured fields');
      destination.tags.forEach(tagText => {
        const tag = document.createElement('span');
        tag.className = 'destination-card-tag';
        tag.textContent = tagText;
        tags.append(tag);
      });
      const description = document.createElement('p');
      description.textContent = destination.description;
      const button = document.createElement('button');
      button.className = 'btn btn-gold sm destination-open';
      button.type = 'button';
      button.dataset.destination = destination.id;
      button.textContent = 'Explore Opportunities';
      copy.append(heading, tags, description);
      content.append(copy, button);
      card.append(image, content);
      return card;
    }));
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
        <a class="btn btn-gold internship-apply" href="apply.html">Apply Now</a>
      </article>
    `).join('');
  }

  const statsGrid = $('#stats-grid');
  if (statsGrid) {
    statsGrid.innerHTML = STATS.map(stat => `
      <div><b class="count" data-count="${stat.value}" data-suffix="${stat.suffix}">0</b><span>${stat.label}</span></div>
    `).join('');
  }

  const programResults = $('#program-results');
  if (programResults) {
    const categoryButtons = $$('.program-category');
    const destinationFilter = $('#program-destination');
    const durationFilter = $('#program-duration');
    const searchFilter = $('#program-search');
    const resultCount = $('#program-results-count');
    const emptyState = $('#program-empty-state');
    const resetFilters = $('#reset-program-filters');
    const destinationNames = {
      germany: 'Germany',
      uae: 'UAE',
      singapore: 'Singapore',
      gcc: 'GCC Countries'
    };
    const programDurations = [...new Set(PROGRAM_CARD_DATA.map(program => program.duration))];
    const programCards = PROGRAM_CARD_DATA.map(program => {
      const card = document.createElement('article');
      card.className = 'program-card';
      card.dataset.field = program.field;
      card.dataset.category = program.category;
      card.dataset.destinations = program.destinations.join(' ');
      card.dataset.duration = program.duration;
      card.innerHTML = `
        <div class="program-card-image">
          <img src="${program.image}" alt="${program.imageAlt}" loading="lazy">
          <span class="program-category-tag">${program.categoryLabel}</span>
        </div>
        <div class="program-card-copy">
          <h3>${program.title}</h3>
          <p>${program.description}</p>
          <div class="program-card-meta" aria-label="Program details">
            <div class="program-card-meta-item">
              <i class="fa-regular fa-clock" aria-hidden="true"></i>
              <div><span>Duration</span><strong>${program.duration}</strong></div>
            </div>
            <div class="program-card-meta-item">
              <i class="fa-solid fa-location-dot" aria-hidden="true"></i>
              <div><span>Destinations</span><strong>${program.destinations.map(name => destinationNames[name] || name).join(', ')}</strong></div>
            </div>
            <div class="program-card-meta-item">
              <i class="fa-solid fa-user-graduate" aria-hidden="true"></i>
              <div><span>Level</span><strong>${program.level}</strong></div>
            </div>
          </div>
          <div class="program-card-footer">
            <a class="program-card-details" href="program-details.html?program=${encodeURIComponent(program.id)}">View details <span aria-hidden="true">→</span></a>
            <a class="program-card-apply" href="apply.html?domain=${encodeURIComponent(program.applyDomain)}">Apply</a>
          </div>
        </div>
      `;
      return card;
    });
    const programSections = PROGRAM_FIELD_SECTIONS.map(field => {
      const section = document.createElement('section');
      const fieldCards = programCards.filter(card => card.dataset.field === field.id);
      section.className = 'program-section';
      section.id = `field-${field.id}`;
      section.innerHTML = `
        <div class="container">
          <div class="program-section-heading">
            <div class="program-section-copy">
              <p class="program-field-label"><i class="${field.icon}" aria-hidden="true"></i> Career field</p>
              <div class="program-section-title-row">
                <h2>${field.title}</h2>
                <span class="program-field-count">${fieldCards.length} ${fieldCards.length === 1 ? 'program' : 'programs'}</span>
              </div>
              <p class="program-section-intro">${field.intro}</p>
            </div>
            <a class="program-view-all" href="#field-${field.id}-programs">
              View all ${field.title} programs <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
          <div class="program-card-grid" id="field-${field.id}-programs"></div>
        </div>
      `;
      section.querySelector('.program-card-grid').append(...fieldCards);
      return section;
    });
    let activeCategory = 'all';

    programResults.replaceChildren(...programSections);
    programDurations.forEach(duration => {
      const option = document.createElement('option');
      option.value = duration;
      option.textContent = duration;
      durationFilter.append(option);
    });

    const updateProgramResults = () => {
      const query = searchFilter.value.trim().toLowerCase();
      const destination = destinationFilter.value;
      const duration = durationFilter.value;
      let visibleCount = 0;

      programCards.forEach(card => {
        const destinations = card.dataset.destinations.split(/\s+/);
        const searchableText = `${card.textContent} ${destinations.map(name => destinationNames[name] || name).join(' ')}`.toLowerCase();
        const matches = (activeCategory === 'all' || card.dataset.category === activeCategory)
          && (!destination || destinations.includes(destination))
          && (!duration || card.dataset.duration === duration)
          && (!query || searchableText.includes(query));

        card.hidden = !matches;
        if (matches) visibleCount++;
      });

      let visibleSectionIndex = 0;
      programSections.forEach(section => {
        const visibleFieldCount = section.querySelectorAll('.program-card:not([hidden])').length;
        section.hidden = visibleFieldCount === 0;
        section.classList.toggle('is-alt', !section.hidden && visibleSectionIndex % 2 === 1);
        if (!section.hidden) visibleSectionIndex++;
        section.querySelector('.program-field-count').textContent = `${visibleFieldCount} ${visibleFieldCount === 1 ? 'program' : 'programs'}`;
      });
      resultCount.textContent = `${visibleCount} ${visibleCount === 1 ? 'program' : 'programs'} found`;
      emptyState.hidden = visibleCount > 0;
    };

    categoryButtons.forEach(button => button.addEventListener('click', () => {
      activeCategory = button.dataset.category;
      categoryButtons.forEach(categoryButton => {
        const isActive = categoryButton === button;
        categoryButton.classList.toggle('is-active', isActive);
        categoryButton.setAttribute('aria-pressed', String(isActive));
      });
      updateProgramResults();
    }));
    destinationFilter.addEventListener('change', updateProgramResults);
    durationFilter.addEventListener('change', updateProgramResults);
    searchFilter.addEventListener('input', updateProgramResults);
    resetFilters.addEventListener('click', () => {
      activeCategory = 'all';
      categoryButtons.forEach(button => {
        const isActive = button.dataset.category === 'all';
        button.classList.toggle('is-active', isActive);
        button.setAttribute('aria-pressed', String(isActive));
      });
      destinationFilter.value = '';
      durationFilter.value = '';
      searchFilter.value = '';
      updateProgramResults();
    });
    updateProgramResults();
  }

  const programDetailView = $('#program-detail-view');
  if (programDetailView) {
    const programDetailNotFound = $('#program-detail-not-found');
    const requestedProgram = new URLSearchParams(location.search).get('program');
    const program = PROGRAM_CARD_DATA.find(item => item.id === requestedProgram);

    if (!program) {
      programDetailNotFound.hidden = false;
    } else {
      const destinationNames = {
        germany: 'Germany',
        uae: 'UAE',
        singapore: 'Singapore',
        gcc: 'GCC Countries'
      };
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

      document.title = `${program.title} Internship Program | InternAbroad`;
      const metaDescription = $('meta[name="description"]');
      if (metaDescription) metaDescription.content = program.description;
      const ogTitle = $('meta[property="og:title"]');
      if (ogTitle) ogTitle.content = document.title;
      const ogDescription = $('meta[property="og:description"]');
      if (ogDescription) ogDescription.content = program.description;

      setText('#program-detail-category', program.categoryLabel);
      setText('#program-detail-breadcrumb', program.title);
      setText('#program-detail-title', program.title);
      setText('#program-detail-summary', program.description);
      setText('#program-detail-duration', program.duration);
      setText('#program-detail-intakes', program.intakeMonths);
      setText('#program-detail-destinations', program.destinations.map(name => destinationNames[name] || name).join(', '));
      setText('#program-detail-eligibility', program.eligibility);
      setText('#program-detail-overview', program.overview);
      const image = $('#program-detail-image');
      image.src = program.image;
      image.alt = program.imageAlt;
      const applicationHref = `apply.html?domain=${encodeURIComponent(program.applyDomain)}`;
      $('#program-detail-apply').href = applicationHref;
      $('#program-detail-consult').href = applicationHref;
      const enquiryHref = `https://wa.me/0000000000?text=${encodeURIComponent(`Hi, I'm interested in the ${program.title} internship program. Could you share more details?`)}`;
      $('#program-detail-whatsapp').href = enquiryHref;
      $('#program-detail-whatsapp-cta').href = enquiryHref;
      fillList('#program-detail-activities', program.activities);
      fillList('#program-detail-skills', program.skills);
      fillList('#program-detail-included', program.included);

      const relatedPrograms = program.related
        .map(id => PROGRAM_CARD_DATA.find(item => item.id === id))
        .filter(item => item && item.id !== program.id);
      const relatedGrid = $('#program-detail-related');
      relatedGrid.replaceChildren(...relatedPrograms.map(relatedProgram => {
        const card = document.createElement('article');
        card.className = 'program-related-card';
        const link = document.createElement('a');
        link.href = `program-details.html?program=${encodeURIComponent(relatedProgram.id)}`;
        const relatedImage = document.createElement('img');
        relatedImage.src = relatedProgram.image;
        relatedImage.alt = relatedProgram.imageAlt;
        relatedImage.loading = 'lazy';
        const category = document.createElement('span');
        category.textContent = relatedProgram.categoryLabel;
        const title = document.createElement('h3');
        title.textContent = relatedProgram.title;
        const action = document.createElement('span');
        action.className = 'program-related-action';
        action.textContent = 'View details →';
        link.append(relatedImage, category, title, action);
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
  $$('[data-whatsapp]').forEach(el => el.href = el.href.replace('0000000000', config.whatsappNumber || ''));
  $$('[data-wa]').forEach(a => {
    a.href = a.href.includes('wa.me/')
      ? a.href.replace(/wa\.me\/[^?]+/, 'wa.me/' + (config.whatsappNumber || ''))
      : a.href;
  });

  /* ---- Reference-style announcement bar and header ---- */
  if (!$('.announcement')) {
    const applyLink = document.querySelector('.menu a[href="apply.html"]');
    const announcement = document.createElement('div');
    announcement.className = 'announcement';
    announcement.innerHTML = '<a href="' + (applyLink ? applyLink.getAttribute('href') : 'apply.html') + '">Plan your 2027 internship - Apply today! <i class="fa-solid fa-chevron-right" aria-hidden="true"></i></a>';
    document.body.prepend(announcement);
  }

  const navIn = $('.nav-in');
  if (navIn && !$('.nav-tools')) {
    const tools = document.createElement('div');
    tools.className = 'nav-tools';
    tools.innerHTML = '<a href="destinations.html" aria-label="Search destinations"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i></a><a href="programs.html" aria-label="Saved internship programs"><i class="fa-regular fa-heart" aria-hidden="true"></i></a>';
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
  const setMenu = open => {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (open) nav.classList.add('scrolled'); else onScroll();
  };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  $$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* ---- Scroll reveal ---- */
  const revealEls = $$('.card, .dest, .steps li, .faq details, .form, .slider, .timeline-step, #about .about-image');
  revealEls.forEach((el, i) => { el.classList.add('rv'); el.style.setProperty('--i', i % 4); });
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); setTimeout(() => e.target.classList.remove('rv', 'in'), 1300); }
  }), { threshold: .12 });
  revealEls.forEach(el => io.observe(el));

  /* ---- Counters: animate placeholder figures when they enter the viewport ---- */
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
    if (opt) sel.value = opt.value;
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
      },
      year: v => (+v >= 2015 && +v <= 2035) || 'Enter a graduation year between 2015 and 2035.'
    };

    function check(field) {
      const value = field.type === 'checkbox' ? field.checked : field.value.trim();
      let message = '';
      if (field.required && !value) {
        message = field.type === 'checkbox' ? 'Please provide consent to submit your application.' : 'This field is required.';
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
      field.setAttribute('aria-invalid', message ? 'true' : 'false');
      const errorId = `${field.name}-error`;
      let error = field.parentElement.querySelector(`#${errorId}`);
      const describedBy = (field.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean);
      if (message) {
        if (!error) {
          error = document.createElement('span');
          error.id = errorId;
          error.className = 'err';
          error.setAttribute('role', 'alert');
          field.after(error);
        }
        error.textContent = message;
        if (!describedBy.includes(errorId)) describedBy.push(errorId);
      } else {
        if (error) error.remove();
        const remaining = describedBy.filter(id => id !== errorId);
        if (remaining.length) field.setAttribute('aria-describedby', remaining.join(' '));
        else field.removeAttribute('aria-describedby');
      }
      if (message) field.setAttribute('aria-describedby', describedBy.join(' '));
      return !message;
    }

    const formFields = $$('input, select, textarea', form).filter(field => field.name !== 'botcheck');
    formFields.forEach(field => {
      field.addEventListener('blur', () => check(field));
      field.addEventListener(field.type === 'checkbox' || field.type === 'file' || field.tagName === 'SELECT' ? 'change' : 'input', () => check(field));
    });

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
    const domainAliases = {
      'Finance and Accounting': 'Finance & Accounting',
      'Hospitality and Tourism': 'Hospitality & Tourism'
    };
    const pick = (select, wanted) => {
      if (!select || !wanted) return;
      const option = [...select.options].find(item => item.value === wanted || item.text === wanted || item.text.startsWith(wanted));
      if (option) select.value = option.value;
    };
    pick($('#country'), params.get('country'));
    const requestedDomain = params.get('domain');
    pick($('[name=domain]'), domainAliases[requestedDomain] || requestedDomain);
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
})();
