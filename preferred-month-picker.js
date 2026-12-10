(() => {
  'use strict';

  const display = document.getElementById('preferredStartMonth');
  const calendar = document.getElementById('preferred-start-month-calendar');
  const yearInput = document.getElementById('preferredStartYear');
  const monthsContainer = calendar && calendar.querySelector('.preferred-month-picker-months');
  if (!display || !calendar || !yearInput || !monthsContainer) {
    throw new Error('Preferred start month picker markup is incomplete.');
  }

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const currentYear = new Date().getFullYear();
  const monthButtons = monthNames.map((month, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'preferred-month-picker-month';
    button.textContent = month;
    button.setAttribute('aria-pressed', 'false');
    button.addEventListener('click', () => {
      const year = Number(yearInput.value);
      if (!isValidYear()) return;
      display.value = `${month} ${year}`;
      display.dispatchEvent(new Event('input', { bubbles: true }));
      display.dispatchEvent(new Event('change', { bubbles: true }));
      close();
      display.focus();
    });
    button.dataset.month = String(index);
    monthsContainer.append(button);
    return button;
  });

  const isValidYear = () => /^\d{4}$/.test(yearInput.value)
    && Number(yearInput.value) >= 1900
    && Number(yearInput.value) <= 9999;

  const updateSelectedMonth = () => {
    const match = display.value.match(/^([A-Za-z]+) ([0-9]{4})$/);
    const selectedMonth = match && match[2] === yearInput.value
      ? monthNames.findIndex(month => month.toLowerCase() === match[1].toLowerCase())
      : -1;
    monthButtons.forEach((button, index) => {
      button.setAttribute('aria-pressed', String(index === selectedMonth));
      button.disabled = !isValidYear();
    });
  };

  const open = () => {
    const match = display.value.match(/^([A-Za-z]+) ([0-9]{4})$/);
    const selectedYear = match ? Number(match[2]) : currentYear;
    yearInput.value = String(selectedYear);
    calendar.hidden = false;
    display.setAttribute('aria-expanded', 'true');
    updateSelectedMonth();
    yearInput.focus();
    yearInput.select();
  };

  const close = () => {
    calendar.hidden = true;
    display.setAttribute('aria-expanded', 'false');
  };

  display.addEventListener('click', open);
  display.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      open();
    } else if (event.key === 'Escape' && !calendar.hidden) {
      close();
    }
  });
  yearInput.addEventListener('input', updateSelectedMonth);
  yearInput.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      close();
      display.focus();
    }
  });
  document.addEventListener('mousedown', event => {
    if (!calendar.hidden && !calendar.parentElement.contains(event.target) && event.target !== display) {
      close();
    }
  });
  display.form.addEventListener('reset', () => {
    setTimeout(() => {
      close();
      yearInput.value = String(currentYear);
      updateSelectedMonth();
    }, 0);
  });
})();
