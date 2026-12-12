window.InternAbroadConfig = Object.freeze({
  brandName: 'InternAbroad',
  announcementText: 'Plan your 2027 International Internship - Apply today!',
  email: 'info@internabroads.com',
  phone: '+91 85919 13634',
  whatsappNumber: '918591913634',
  address: 'Office address here',
  defaultOgImage: 'https://www.internabroads.com/assets/images/og-share.jpg',
  registrationFee: {
    label: 'Registration Fee',
    amount: 30000,
    currencySymbol: '₹',
    unpaidText: 'These internships are unpaid.',
    summaryUnpaidText: 'Internships are unpaid',
    summaryPlacementText: 'Placement is not guaranteed',
    acknowledgementTemplate: 'I understand the internships are unpaid and that the {feeLabel} is {amount}.',
    covers: [
      'TODO: Confirm whether profile review is included.',
      'TODO: Confirm whether CV support is included.',
      'TODO: Confirm whether placement assistance is included.',
      'TODO: Confirm whether orientation is included.',
      'TODO: Confirm whether ongoing support is included.'
    ],
    notIncluded: [
      'TODO: Confirm whether flights are excluded.',
      'TODO: Confirm whether visa fees are excluded.',
      'TODO: Confirm whether accommodation is excluded.',
      'TODO: Confirm whether living costs are excluded.',
      'TODO: Confirm whether insurance is excluded.'
    ],
    otherCosts: 'TODO - tell me if there are any further fees after registration.',
    paymentDetails: 'TODO: Confirm accepted payment methods and whether payment is due before or after profile review.'
  },
  domains: [
    {
      id: 'information-technology',
      name: 'Information Technology',
      icon: 'fa-solid fa-laptop-code',
      description: 'Help maintain the systems, devices, and digital tools that keep an office working.',
      responsibilities: ['Log and help resolve staff IT requests.', 'Set up and check workplace devices.', 'Update internal help articles and asset records.', 'Assist with routine software and access checks.'],
      image: 'assets/images/program-cards/technology-it.webp',
      imageAlt: 'Office professional working at a computer workstation'
    },
    {
      id: 'operations',
      name: 'Operations',
      icon: 'fa-solid fa-gears',
      description: 'Coordinate everyday workflows and help teams deliver work consistently.',
      responsibilities: ['Track routine tasks, timelines, and handovers.', 'Document and improve repeatable workflows.', 'Compile operational updates for team meetings.', 'Coordinate resources across internal teams.'],
      image: 'assets/images/program-cards/business-team.webp',
      imageAlt: 'Colleagues reviewing business documents during a meeting'
    },
    {
      id: 'sales',
      name: 'Sales',
      icon: 'fa-solid fa-handshake',
      description: 'Support customer conversations and the processes that turn prospects into clients.',
      responsibilities: ['Research prospective customers and organizations.', 'Prepare meeting notes, quotes, and presentation materials.', 'Update customer records and sales trackers.', 'Coordinate follow-ups with account representatives.'],
      image: 'assets/images/program-cards/marketing-team.webp',
      imageAlt: 'Business team collaborating around campaign and client materials'
    },
    {
      id: 'marketing-digital-media',
      name: 'Marketing and Digital Media',
      icon: 'fa-solid fa-bullhorn',
      description: 'Help plan clear, consistent communications across digital channels.',
      responsibilities: ['Draft and schedule social media content.', 'Research audiences, competitors, and market trends.', 'Organize campaign assets and editorial calendars.', 'Summarize engagement and campaign metrics.'],
      image: 'assets/images/program-cards/marketing-team.webp',
      imageAlt: 'Marketing colleagues planning campaign materials together'
    },
    {
      id: 'legal-advisory',
      name: 'Legal Advisory',
      icon: 'fa-solid fa-scale-balanced',
      description: 'Assist legal professionals with organized research and administrative case support.',
      responsibilities: ['Organize contracts and matter files.', 'Research legislation and case references under supervision.', 'Prepare meeting notes and document checklists.', 'Track review dates and requested approvals.'],
      image: 'assets/images/program-cards/business-team.webp',
      imageAlt: 'Colleagues reviewing business documents during a meeting'
    },
    {
      id: 'accounts-finance',
      name: 'Accounts and Finance',
      icon: 'fa-solid fa-calculator',
      description: 'Support accurate financial records, routine reporting, and finance administration.',
      responsibilities: ['Sort and verify invoices and supporting documents.', 'Update supervised expense and payment trackers.', 'Assist with reconciliations and routine report preparation.', 'Maintain organized digital finance records.'],
      image: 'assets/images/program-cards/finance-accounting.webp',
      imageAlt: 'Finance professional reviewing reports beside a laptop'
    },
    {
      id: 'human-resources',
      name: 'Human Resources',
      icon: 'fa-solid fa-users',
      description: 'Help coordinate recruitment, onboarding, and day-to-day employee support.',
      responsibilities: ['Schedule interviews and maintain recruitment records.', 'Prepare onboarding checklists and welcome materials.', 'Organize staff training and engagement activities.', 'Update personnel documents under privacy guidance.'],
      image: 'assets/images/program-cards/human-resources.webp',
      imageAlt: 'Candidate speaking with an interviewer in an office'
    },
    {
      id: 'administration-office-management',
      name: 'Administration and Office Management',
      icon: 'fa-solid fa-building',
      description: 'Keep office services, calendars, records, and shared spaces organized.',
      responsibilities: ['Coordinate calendars, meetings, and visitor arrangements.', 'Maintain office supply and equipment inventories.', 'Prepare correspondence, forms, and meeting materials.', 'Organize shared files and routine office records.'],
      image: 'assets/images/apply-team-office.webp',
      imageAlt: 'Office team collaborating around a table'
    },
    {
      id: 'customer-support',
      name: 'Customer Support',
      icon: 'fa-solid fa-headset',
      description: 'Help customers get timely answers and a helpful experience with the organization.',
      responsibilities: ['Respond to routine enquiries using approved guidance.', 'Record and route customer requests to the right team.', 'Follow up on open cases and service timelines.', 'Summarize recurring questions for internal knowledge articles.'],
      image: 'assets/images/apply-team-office.webp',
      imageAlt: 'Office team working together in a professional setting'
    },
    {
      id: 'business-development',
      name: 'Business Development',
      icon: 'fa-solid fa-chart-line',
      description: 'Research new markets and help build relationships that support sustainable growth.',
      responsibilities: ['Research potential markets, partners, and opportunities.', 'Prepare background notes for partnership meetings.', 'Maintain outreach and relationship trackers.', 'Assist with proposals and business presentations.'],
      image: 'assets/images/program-cards/business-team.webp',
      imageAlt: 'Business colleagues discussing plans around a table'
    },
    {
      id: 'procurement-logistics',
      name: 'Procurement and Logistics',
      icon: 'fa-solid fa-truck-fast',
      description: 'Help coordinate purchasing, supplier information, and the movement of goods.',
      responsibilities: ['Compare supplier quotes and maintain vendor records.', 'Track purchase requests, orders, and delivery dates.', 'Organize shipping and inventory documentation.', 'Escalate delays or discrepancies to the responsible team.'],
      image: 'assets/images/program-cards/business-team.webp',
      imageAlt: 'Colleagues coordinating business information during a meeting'
    },
    {
      id: 'compliance-documentation',
      name: 'Compliance and Documentation',
      icon: 'fa-solid fa-file-circle-check',
      description: 'Support accurate records and routine checks against internal policies.',
      responsibilities: ['Maintain document registers and review dates.', 'Check files for required forms and approvals.', 'Organize audit evidence and policy acknowledgements.', 'Escalate missing or inconsistent records for review.'],
      image: 'assets/images/program-cards/finance-accounting.webp',
      imageAlt: 'Professional reviewing organized records and reports'
    }
  ],
  destinations: [
    {
      id: 'germany',
      name: 'Germany',
      formCountry: 'Germany',
      href: 'destination-germany.html',
      theme: 'd-de',
      flags: [{ image: 'assets/images/flags/germany.svg', alt: 'Flag of Germany' }],
      description: 'Explore a diverse European economy with opportunities in technology, business, and engineering.',
      fields: ['Engineering and manufacturing', 'Information technology', 'Business and finance'],
      languages: 'English is used in some international teams. German may be needed or helpful depending on the role and workplace.',
      visa: 'The appropriate permission and application process depend on your circumstances and current rules. Confirm requirements with the relevant authorities before making plans.',
      duration: 'Internships commonly run for a few months; the role, employer and applicable requirements determine the available length.',
      why: 'Explore a wide range of established industries and structured professional environments. Build experience working with international teams in a major European economy.',
      image: 'assets/images/opportunities/germany-header.png',
      imageAlt: 'Colleagues collaborating in a German office overlooking the city',
      opportunityImage: 'assets/images/opportunities/germany-header.png',
      opportunityImageAlt: 'Colleagues collaborating in a German office overlooking the city',
      cities: [
        {
          name: 'Berlin',
          image: 'assets/images/opportunities/berlin-header.png',
          imageAlt: 'Colleagues working in a Berlin office overlooking Brandenburg Gate',
          description: 'Startups, creative studios, and technology firms sit alongside public-sector and research organizations.'
        },
        {
          name: 'Hamburg',
          image: 'assets/images/opportunities/hamburg-header.png',
          imageAlt: 'Colleagues working in a Hamburg office overlooking the harbor',
          description: 'Shipping, logistics, aviation, and media companies make the city a strong base for international business.'
        }
      ]
    },
    {
      id: 'greece',
      name: 'Greece',
      formCountry: 'Greece',
      href: 'destination-greece.html',
      theme: 'd-gr',
      flags: [{ image: 'assets/images/flags/greece.svg', alt: 'Flag of Greece' }],
      description: 'Explore potential internship options in Greece and confirm current city, role, and eligibility details with our team.',
      fields: ['Operations and administration', 'Customer support', 'Business development'],
      languages: 'Greek is the official language. English may be used in some international workplaces; expectations vary by employer and role.',
      visa: 'The appropriate permission and application process depend on your circumstances and current rules. Confirm requirements with the relevant authorities before making plans.',
      duration: 'Internships commonly run for a few months; the role, employer and applicable requirements determine the available length.',
      why: 'Explore a varied professional landscape with activity across tourism, shipping, technology, and professional services.',
      image: 'assets/images/opportunities/greece-header.png',
      imageAlt: 'Professional working in an office overlooking the Acropolis in Athens',
      opportunityImage: 'assets/images/opportunities/greece-header.png',
      opportunityImageAlt: 'Professional working in an office overlooking the Acropolis in Athens',
      cities: [
        {
          name: 'Athens',
          image: 'assets/images/opportunities/greece-header.png',
          imageAlt: 'Professional working in an office overlooking the Acropolis in Athens',
          description: 'Tourism, shipping, technology, and professional services shape a varied business environment in Greece’s capital.'
        }
      ]
    },
    {
      id: 'turkey',
      name: 'Turkey',
      formCountry: 'Turkey',
      href: 'destination-turkey.html',
      theme: 'd-tr',
      flags: [{ image: 'assets/images/flags/turkey.svg', alt: 'Flag of Turkey' }],
      description: 'Explore potential internship options in Turkey and confirm current city, role, and eligibility details with our team.',
      fields: ['Information technology', 'Sales and business development', 'Hospitality and tourism'],
      languages: 'Turkish is the official language. English may be used in some international workplaces; expectations vary by employer and role.',
      visa: 'The appropriate permission and application process depend on your circumstances and current rules. Confirm requirements with the relevant authorities before making plans.',
      duration: 'Internships commonly run for a few months; the role, employer and applicable requirements determine the available length.',
      why: 'Explore a diverse business environment connecting European and Asian markets, with activity across trade, technology, tourism, and services.',
      image: 'assets/images/opportunities/turkey-header.png',
      imageAlt: 'Professionals working in an Istanbul office overlooking the Bosphorus',
      opportunityImage: 'assets/images/opportunities/turkey-header.png',
      opportunityImageAlt: 'Professionals working in an Istanbul office overlooking the Bosphorus',
      cities: [
        {
          name: 'Istanbul',
          image: 'assets/images/opportunities/turkey-header.png',
          imageAlt: 'Professionals working in an Istanbul office overlooking the Bosphorus',
          description: 'Trade, logistics, technology, tourism, and services contribute to Istanbul’s international business environment.'
        }
      ]
    },
    {
      id: 'uae',
      name: 'UAE',
      formCountry: 'UAE',
      href: 'destination-uae.html',
      theme: 'd-ae',
      flags: [{ image: 'assets/images/flags/uae.svg', alt: 'Flag of the United Arab Emirates' }],
      description: 'Discover a global business hub where technology, finance, and hospitality meet.',
      fields: ['Business and finance', 'Hospitality and tourism', 'Information technology and marketing'],
      languages: 'English is commonly used in many international workplaces. Language expectations can vary by employer, role and client base.',
      visa: 'The appropriate permission and application process depend on your circumstances and current rules. Confirm requirements with the relevant authorities before making plans.',
      duration: 'Internships commonly run for a few months; the role, employer and applicable requirements determine the available length.',
      why: 'Gain exposure to a diverse, internationally connected business hub. Explore opportunities across a broad mix of sectors and professional teams.',
      image: 'assets/images/opportunities/uae-header.png',
      imageAlt: 'Professionals collaborating in a Dubai office with the UAE flag and skyline',
      opportunityImage: 'assets/images/opportunities/uae-header.png',
      opportunityImageAlt: 'Professionals collaborating in a Dubai office with the UAE flag and skyline',
      photoSource: 'https://www.pexels.com/photo/vibrant-dubai-marina-skyline-at-night-30554306/',
      cities: [
        {
          name: 'Dubai',
          image: 'assets/images/opportunities/uae-header.png',
          imageAlt: 'Professionals collaborating in a Dubai office with the UAE flag and skyline',
          description: 'Regional headquarters, finance, technology, hospitality, and trade support a broad mix of business roles.'
        },
        {
          name: 'Abu Dhabi',
          image: 'assets/images/opportunities/abudhabi-header.png',
          imageAlt: 'Professionals working in an Abu Dhabi office overlooking the waterfront',
          description: 'Energy, finance, government-linked enterprise, and cultural organizations shape its professional landscape.'
        },
        {
          name: 'Sharjah',
          image: 'assets/images/opportunities/sharjah-header.png',
          imageAlt: 'Professionals collaborating in a Sharjah office overlooking the waterfront',
          description: 'Education, publishing, manufacturing, and logistics offer exposure across established and emerging sectors.'
        },
        {
          name: 'Ajman',
          image: 'assets/images/opportunities/ajman-header.png',
          imageAlt: 'Professionals collaborating in an Ajman office overlooking the waterfront',
          description: 'Growing companies in trade, manufacturing, logistics, and services create practical business exposure.'
        }
      ]
    },
    {
      id: 'singapore',
      name: 'Singapore',
      formCountry: 'Singapore',
      href: 'destination-singapore.html',
      theme: 'd-sg',
      flags: [{ image: 'assets/images/flags/singapore.svg', alt: 'Flag of Singapore' }],
      description: 'Explore a connected Asia-Pacific hub for technology, finance, and international trade.',
      fields: ['Finance and professional services', 'Technology and data', 'Business and trade'],
      languages: 'English is widely used in professional settings. Additional language skills may be useful for some roles and teams.',
      visa: 'The appropriate permission and application process depend on your circumstances and current rules. Confirm requirements with the relevant authorities before making plans.',
      duration: 'Internships commonly run for a few months; the role, employer and applicable requirements determine the available length.',
      why: 'Experience a globally connected centre for business, technology and trade. Work alongside teams shaped by a mix of regional and international perspectives.',
      image: 'assets/images/opportunities/singapore-header.png',
      imageAlt: 'Professional working on a laptop overlooking Singapore’s skyline and flag',
      opportunityImage: 'assets/images/opportunities/singapore-header.png',
      opportunityImageAlt: 'Professional working on a laptop overlooking Singapore’s skyline and flag',
      cities: []
    },
    {
      id: 'malaysia',
      name: 'Malaysia',
      formCountry: 'Malaysia',
      href: 'destination-malaysia.html',
      theme: 'd-my',
      flags: [{ image: 'assets/images/flags/malaysia.svg', alt: 'Flag of Malaysia' }],
      description: 'Explore potential internship options in Malaysia and confirm current city, role, and eligibility details with our team.',
      fields: ['Administration and office management', 'Accounts and finance', 'Information technology'],
      languages: 'Malay is the national language, and English is used in many business settings; expectations vary by employer and role.',
      visa: 'The appropriate permission and application process depend on your circumstances and current rules. Confirm requirements with the relevant authorities before making plans.',
      duration: 'Internships commonly run for a few months; the role, employer and applicable requirements determine the available length.',
      why: 'Explore a regional business hub with activity across finance, technology, hospitality, and professional services.',
      image: 'assets/images/opportunities/malaysia-header.png',
      imageAlt: 'Malaysian intern working with Kuala Lumpur and the Malaysian flag in the background',
      cities: [
        {
          name: 'Kuala Lumpur',
          image: 'assets/images/opportunities/malaysia-header.png',
          imageAlt: 'Malaysian intern working with Kuala Lumpur and the Malaysian flag in the background',
          description: 'Regional business, finance, technology, hospitality, and professional services create a varied business landscape.'
        }
      ]
    },
    {
      id: 'gcc',
      name: 'GCC Countries',
      formCountry: 'GCC Countries',
      href: 'destination-gcc.html',
      theme: 'd-gcc',
      flags: [
        { image: 'assets/images/flags/oman.svg', alt: 'Flag of Oman' },
        { image: 'assets/images/flags/qatar.svg', alt: 'Flag of Qatar' },
        { image: 'assets/images/flags/kuwait.svg', alt: 'Flag of Kuwait' }
      ],
      description: 'Explore business, energy, engineering, and hospitality across three Gulf markets.',
      fields: ['Business and finance', 'Engineering and energy', 'Hospitality and tourism'],
      languages: 'English is used in many international workplaces; Arabic or other language skills may be helpful depending on the country, employer and role.',
      visa: 'Processes vary across GCC countries and depend on your circumstances and current rules. Confirm requirements with the relevant authorities for the specific destination.',
      duration: 'Internships commonly run for a few months; the country, role, employer and applicable requirements determine the available length.',
      why: 'Explore fast-developing markets and a range of regional industries. Build cross-cultural experience in workplaces connected to international business.',
      image: 'assets/images/destinations/gcc-doha.webp',
      imageAlt: 'Doha skyline stretching along the waterfront at dusk',
      opportunityImage: 'assets/images/opportunities/gcc.webp',
      opportunityImageAlt: 'Professionals collaborating around a laptop in a Gulf office with a GCC flag in the background',
      photoSource: 'https://www.pexels.com/photo/doha-downtown-at-waterfront-19748320/',
      countries: [
        {
          name: 'Oman',
          flag: 'assets/images/flags/oman.svg',
          cities: [
            {
              name: 'Muscat',
              image: 'assets/images/opportunities/muscat-header.png',
              imageAlt: 'Professionals working in an Oman office overlooking Muscat',
              description: 'Energy, logistics, tourism, and professional services offer experience across a growing regional economy.'
            }
          ]
        },
        {
          name: 'Qatar',
          flag: 'assets/images/flags/qatar.svg',
          cities: [
            {
              name: 'Doha',
              image: 'assets/images/destinations/gcc-doha.webp',
              imageAlt: 'Doha skyline stretching along the waterfront at dusk',
              description: 'Finance, energy, construction, aviation, and hospitality support a varied mix of international employers.'
            }
          ]
        },
        {
          name: 'Kuwait',
          flag: 'assets/images/flags/kuwait.svg',
          cities: []
        }
      ]
    },
    {
      id: 'saudi-arabia',
      name: 'Saudi Arabia',
      formCountry: 'Saudi Arabia',
      href: 'destination-saudi-arabia.html',
      theme: 'd-sa',
      flags: [{ image: 'assets/images/flags/saudi-arabia.svg', alt: 'Flag of Saudi Arabia' }],
      description: 'Build experience across Saudi Arabia’s energy, logistics, and business sectors.',
      fields: ['Energy and engineering', 'Logistics and operations', 'Business and technology'],
      languages: 'Arabic is the official language. English is used in many international workplaces; language needs vary by employer and role.',
      visa: 'The appropriate permission and application process depend on your circumstances and current rules. Confirm requirements with the relevant authorities before making plans.',
      duration: 'Internships commonly run for a few months; the role, employer and applicable requirements determine the available length.',
      why: 'Explore opportunities in a changing regional economy and gain exposure to professional teams in Saudi Arabia’s Eastern Province.',
      image: 'assets/images/opportunities/dammam-header.png',
      imageAlt: 'Professionals working in a Dammam office with the Saudi flag and waterfront',
      opportunityImage: 'assets/images/opportunities/dammam-header.png',
      opportunityImageAlt: 'Professionals working in a Dammam office with the Saudi flag and waterfront',
      photoSource: 'https://www.pexels.com/photo/view-of-illuminated-kingdom-centre-riyadh-saudi-arabia-35761/',
      cities: [
        {
          name: 'Dammam',
          image: 'assets/images/opportunities/dammam-header.png',
          imageAlt: 'Professionals working in a Dammam office with the Saudi flag and waterfront',
          description: 'Energy, logistics, manufacturing, and industrial services anchor business activity in the Eastern Province.'
        }
      ]
    },
    {
      id: 'usa',
      name: 'USA',
      formCountry: 'USA',
      href: 'destination-usa.html',
      theme: 'd-us',
      flags: [{ image: 'assets/images/flags/usa.svg', alt: 'Flag of the United States' }],
      description: 'Explore potential internship options in the United States and confirm current city, role, and eligibility details with our team.',
      fields: ['Information technology', 'Business development', 'Hospitality and tourism'],
      languages: 'English is widely used in professional settings. Language expectations vary by employer and role.',
      visa: 'The appropriate permission and application process depend on your circumstances and current rules. Confirm requirements with the relevant authorities before making plans.',
      duration: 'Internships commonly run for a few months; the role, employer and applicable requirements determine the available length.',
      why: 'Explore professional environments across technology, business, hospitality, and other sectors.',
      image: 'assets/images/opportunities/miami-header.png',
      imageAlt: 'Professionals collaborating in a Miami office overlooking the waterfront',
      opportunityImage: 'assets/images/opportunities/miami-header.png',
      opportunityImageAlt: 'Professionals collaborating in a Miami office overlooking the waterfront',
      cities: [
        {
          name: 'Miami',
          image: 'assets/images/opportunities/miami-header.png',
          imageAlt: 'Professionals collaborating in a Miami office overlooking the waterfront',
          description: 'International trade, tourism, finance, and technology contribute to Miami’s diverse business landscape.'
        }
      ]
    },
    {
      id: 'canada',
      name: 'Canada',
      formCountry: 'Canada',
      href: 'destination-canada.html',
      theme: 'd-ca',
      flags: [{ image: 'assets/images/flags/canada.svg', alt: 'Flag of Canada' }],
      description: 'Explore potential internship options in Canada and confirm current city, role, and eligibility details with our team.',
      fields: ['Information technology', 'Business and finance', 'Marketing and digital media'],
      languages: 'English and French are official languages. Language expectations vary by employer, location, and role.',
      visa: 'The appropriate permission and application process depend on your circumstances and current rules. Confirm requirements with the relevant authorities before making plans.',
      duration: 'Internships commonly run for a few months; the role, employer and applicable requirements determine the available length.',
      why: 'Explore professional environments across technology, finance, media, and other sectors.',
      image: 'assets/images/opportunities/toronto-header.png',
      imageAlt: 'Colleagues working in a Toronto office overlooking the CN Tower',
      opportunityImage: 'assets/images/opportunities/toronto-header.png',
      opportunityImageAlt: 'Colleagues working in a Toronto office overlooking the CN Tower',
      cities: [
        {
          name: 'Toronto',
          image: 'assets/images/opportunities/toronto-header.png',
          imageAlt: 'Colleagues working in a Toronto office overlooking the CN Tower',
          description: 'Finance, technology, media, and professional services contribute to Toronto’s diverse business environment.'
        }
      ]
    }
  ]
});
