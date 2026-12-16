(() => {
  'use strict';
  const $ = (selector, context = document) => context.querySelector(selector);
  const mk = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text != null) element.textContent = text;
    return element;
  };
  const isSafeLink = value => /^(https?:|mailto:|tel:)/i.test(value || '');
  const flag = code => /^[A-Za-z]{2}$/.test(code || '')
    ? [...code.toUpperCase()].map(character => String.fromCodePoint(0x1F1E6 + character.charCodeAt(0) - 65)).join('')
    : '';
  const LOCAL_FLAGS = { ae: 'uae', de: 'germany', sg: 'singapore', sa: 'saudi-arabia', qa: 'qatar', kw: 'kuwait' };
  const officeList = $('footer .footer-offices .footer-office-list');
  const footerGrid = $('footer .container.grid, footer .container');
  if (!officeList || !footerGrid) return;

  const setupCarousel = list => {
    if (list.querySelector('.footer-office-track')) return;
    const cards = [...list.children].filter(card => card.matches('.footer-office, .footer-office-cms-card'));
    const officesColumn = list.closest('.footer-offices');
    const existingPagination = officesColumn.querySelector('.footer-office-pagination');
    if (existingPagination) existingPagination.remove();
    if (cards.length <= 3) return;

    const track = mk('div', 'footer-office-track');
    track.setAttribute('aria-label', 'Our offices');
    const pages = [];
    for (let index = 0; index < cards.length; index += 3) {
      const page = mk('div', 'footer-office-page');
      page.setAttribute('role', 'group');
      page.setAttribute('aria-label', `Offices ${index + 1} to ${Math.min(index + 3, cards.length)} of ${cards.length}`);
      page.append(...cards.slice(index, index + 3));
      pages.push(page);
      track.append(page);
    }

    list.classList.add('is-carousel');
    list.replaceChildren(track);
    const pagination = mk('div', 'footer-office-pagination');
    const previous = mk('button', 'footer-office-page-button', '←');
    previous.type = 'button';
    previous.setAttribute('aria-label', 'Show previous offices');
    previous.hidden = true;
    const next = mk('button', 'footer-office-page-button', '→');
    next.type = 'button';
    next.setAttribute('aria-label', 'Show next offices');
    pagination.append(previous, next);
    list.after(pagination);

    let currentPage = 0;
    const showPage = pageIndex => {
      const direction = pageIndex >= currentPage ? 'forward' : 'backward';
      currentPage = pageIndex;
      track.style.transform = `translateX(-${currentPage * 100}%)`;
      pages.forEach((page, index) => {
        const isCurrentPage = index === currentPage;
        page.setAttribute('aria-hidden', String(!isCurrentPage));
        page.inert = !isCurrentPage;
        page.classList.toggle('is-current', isCurrentPage);
        page.classList.toggle('is-forward', isCurrentPage && direction === 'forward');
        page.classList.toggle('is-backward', isCurrentPage && direction === 'backward');
      });
      previous.hidden = currentPage === 0;
      next.hidden = currentPage === pages.length - 1;
    };
    previous.addEventListener('click', () => showPage(currentPage - 1));
    next.addEventListener('click', () => showPage(currentPage + 1));
    showPage(0);
  };

  const createOfficeCard = row => {
    const card = mk('div', 'footer-office-cms-card');
    const country = mk('strong', 'footer-office-cms-country', (row.label || row.country || '').toUpperCase());
    const code = /^[A-Za-z]{2}$/.test(row.country_code || '') ? row.country_code.toLowerCase() : '';
    if (code) {
      // Country chosen in the CMS dropdown: use your own flag file when you have one, otherwise a standard flag image
      const image = mk('img', 'footer-office-flag');
      const remote = `https://flagcdn.com/w40/${code}.png`;
      image.alt = '';
      image.setAttribute('aria-hidden', 'true');
      if (LOCAL_FLAGS[code]) {
        image.src = `assets/images/flags/${LOCAL_FLAGS[code]}.svg`;
        image.onerror = () => { image.onerror = null; image.src = remote; };
      } else image.src = remote;
      country.prepend(image);
    } else if (row.flag && /^[a-z0-9-]+$/i.test(row.flag)) {
      const image = mk('img', 'footer-office-flag');
      image.src = `assets/images/flags/${row.flag}.svg`;
      image.alt = '';
      image.setAttribute('aria-hidden', 'true');
      country.prepend(image);
    }
    card.append(country);

    const company = row.company_name || row.company;
    if (company) card.append(mk('div', 'footer-office-cms-company', company));
    const addLine = (label, value, href) => {
      const line = mk('p', 'footer-office-cms-detail');
      line.append(mk('strong', '', label + ': '));
      if (href && isSafeLink(href)) {
        const link = mk('a', '', value);
        link.href = href;
        line.append(link);
      } else line.append(document.createTextNode(value));
      card.append(line);
    };
    if (row.address) {
      addLine('Address', row.address);
      const map = mk('a', 'footer-office-map-link', 'View on map');
      map.href = isSafeLink(row.map_link)
        ? row.map_link
        : 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(row.address);
      map.target = '_blank';
      map.rel = 'noopener';
      card.append(map);
    }
    if (row.phone) addLine('Phone', row.phone, 'tel:' + row.phone.replace(/[^+\d]/g, ''));
    if (row.email) addLine('Email', row.email, 'mailto:' + row.email.trim());
    return card;
  };

  const pageReady = new Promise(resolve => {
    const later = () => setTimeout(resolve, 0);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', later);
    else later();
  });
  const cmsReady = window.CMS && window.CMS.ready;
  if (!cmsReady) {
    pageReady.then(() => setupCarousel(officeList));
    return;
  }
  Promise.all([cmsReady, pageReady]).then(([data]) => {
    const officeCards = [...footerGrid.children].filter(card => card.classList.contains('footer-office'));
    if (Array.isArray(data.offices) && data.offices.length) {
      officeCards.forEach(card => card.remove());
      officeList.replaceChildren(...data.offices.map(createOfficeCard));
    } else if (officeCards.length) officeList.replaceChildren(...officeCards);
    setupCarousel(officeList);
  });
})();