import { createElement, createFooter } from './dom';

const HOURS = [
  { day: 'Wednesday – Thursday', time: '5:00 pm – 9:30 pm' },
  { day: 'Friday – Saturday', time: '5:00 pm – 10:30 pm' },
  { day: 'Sunday Supper', time: '4:30 pm – 8:30 pm' },
  { day: 'Monday – Tuesday', time: 'Closed (foraging & cellar prep)' },
];

function getTodayIso() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function renderContact(container, { onNavigate } = {}) {
  const navigate = (tab) => {
    if (typeof onNavigate === 'function') {
      onNavigate(tab);
    }
  };

  const banner = createElement(
    'section',
    { className: 'page-banner', attrs: { 'aria-labelledby': 'contact-heading' } },
    createElement(
      'div',
      { className: 'container' },
      createElement('h1', {
        className: 'page-banner-title',
        attrs: { id: 'contact-heading' },
        text: 'Reservations & Contact',
      }),
      createElement('p', {
        className: 'page-banner-lead',
        text: 'Find us along the Port Townsend waterfront. Submit a table request below or call our host desk Wednesday through Sunday after 1:00 pm.',
      })
    )
  );

  const addressCard = createElement(
    'div',
    { className: 'info-card' },
    createElement('h2', { className: 'info-card-title', text: 'Location & Host Desk' }),
    createElement(
      'dl',
      { className: 'contact-detail-list' },
      createElement(
        'div',
        { className: 'contact-detail-item' },
        createElement('dt', { className: 'contact-detail-label', text: 'Address' }),
        createElement('dd', {
          className: 'contact-detail-value',
          attrs: { style: 'margin: 0;' },
          text: '214 Water Street, Port Townsend, WA 98368',
        })
      ),
      createElement(
        'div',
        { className: 'contact-detail-item' },
        createElement('dt', { className: 'contact-detail-label', text: 'Telephone' }),
        createElement(
          'dd',
          { attrs: { style: 'margin: 0;' } },
          createElement('a', {
            className: 'contact-detail-value',
            attrs: { href: 'tel:+13605550148' },
            text: '(360) 555-0148',
          })
        )
      ),
      createElement(
        'div',
        { className: 'contact-detail-item' },
        createElement('dt', { className: 'contact-detail-label', text: 'Email' }),
        createElement(
          'dd',
          { attrs: { style: 'margin: 0;' } },
          createElement('a', {
            className: 'contact-detail-value',
            attrs: { href: 'mailto:reservations@alderkitchen.com' },
            text: 'reservations@alderkitchen.com',
          })
        )
      ),
      createElement(
        'div',
        { className: 'contact-detail-item' },
        createElement('dt', { className: 'contact-detail-label', text: 'Arrival & Parking' }),
        createElement('dd', {
          className: 'contact-detail-value',
          attrs: { style: 'margin: 0;' },
          text: 'Step-free waterfront entrance off Madison Street; bike racks and public lot two blocks east.',
        })
      )
    )
  );

  const hoursCard = createElement(
    'div',
    { className: 'info-card' },
    createElement('h2', { className: 'info-card-title', text: 'Opening Hours' }),
    createElement(
      'ul',
      { className: 'hours-list' },
      ...HOURS.map((row) =>
        createElement(
          'li',
          { className: 'hours-row' },
          createElement('span', { className: 'hours-day', text: row.day }),
          createElement('span', { className: 'hours-time', text: row.time })
        )
      )
    )
  );

  const privateDiningCard = createElement(
    'div',
    { className: 'info-card' },
    createElement('h2', { className: 'info-card-title', text: 'Private Cedar Room' }),
    createElement('p', {
      className: 'menu-item-desc',
      text: 'Our glass-enclosed timber room seats up to 14 guests for family-style coastal feasts and paired cellar tastings. Select “Private Cedar Room” in the enquiry form for availability.',
    })
  );

  // Build Reservation Enquiry Form with validation
  const fieldRefs = {};
  const errorRefs = {};

  function buildField({ id, label, type = 'text', attrs = {}, options = null }) {
    const errorEl = createElement('span', {
      className: 'field-error',
      attrs: { id: `${id}-error`, 'aria-live': 'polite' },
    });

    let inputEl;
    if (type === 'select') {
      inputEl = createElement(
        'select',
        {
          className: 'form-select',
          attrs: { id, name: id, 'aria-describedby': `${id}-error`, ...attrs },
        },
        ...options.map((opt) =>
          createElement('option', {
            text: opt.label,
            attrs: { value: opt.value },
          })
        )
      );
    } else if (type === 'textarea') {
      inputEl = createElement('textarea', {
        className: 'form-textarea',
        attrs: { id, name: id, rows: 3, 'aria-describedby': `${id}-error`, ...attrs },
      });
    } else {
      inputEl = createElement('input', {
        className: 'form-input',
        attrs: { id, name: id, type, 'aria-describedby': `${id}-error`, ...attrs },
      });
    }

    inputEl.addEventListener('input', () => {
      if (inputEl.getAttribute('aria-invalid') === 'true') {
        validateField(id);
      }
    });

    fieldRefs[id] = inputEl;
    errorRefs[id] = errorEl;

    return createElement(
      'div',
      { className: 'form-field' },
      createElement('label', { className: 'form-label', attrs: { for: id }, text: label }),
      inputEl,
      errorEl
    );
  }

  function setFieldError(id, message) {
    const input = fieldRefs[id];
    const errorEl = errorRefs[id];
    if (!input || !errorEl) return;

    if (message) {
      input.setAttribute('aria-invalid', 'true');
      errorEl.textContent = message;
    } else {
      input.removeAttribute('aria-invalid');
      errorEl.textContent = '';
    }
  }

  function validateField(id) {
    const input = fieldRefs[id];
    if (!input) return true;
    const value = input.value.trim();

    if (id === 'guest-name') {
      if (value.length < 2) {
        setFieldError(id, 'Enter your full name (at least 2 characters).');
        return false;
      }
    }

    if (id === 'guest-email') {
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      if (!emailOk) {
        setFieldError(id, 'Enter a valid email address so we can confirm.');
        return false;
      }
    }

    if (id === 'guest-phone') {
      const digits = value.replace(/\D/g, '');
      if (digits.length < 7) {
        setFieldError(id, 'Enter a telephone number with at least 7 digits.');
        return false;
      }
    }

    if (id === 'res-date') {
      if (!value) {
        setFieldError(id, 'Choose a preferred dinner date.');
        return false;
      }
      const chosen = new Date(`${value}T00:00:00`);
      const today = new Date(`${getTodayIso()}T00:00:00`);
      if (chosen < today) {
        setFieldError(id, 'Choose today or a future date.');
        return false;
      }
      const weekday = chosen.getDay();
      if (weekday === 1 || weekday === 2) {
        setFieldError(id, 'Alder is closed Mondays and Tuesdays. Choose Wed–Sun.');
        return false;
      }
    }

    setFieldError(id, '');
    return true;
  }

  const statusBanner = createElement('div', {
    className: 'form-status',
    attrs: { role: 'status', 'aria-live': 'polite', hidden: true },
  });

  const formEl = createElement(
    'form',
    {
      className: 'reservation-form',
      attrs: { novalidate: true },
      on: {
        submit: (event) => {
          event.preventDefault();

          const requiredIds = ['guest-name', 'guest-email', 'guest-phone', 'res-date'];
          const results = requiredIds.map((id) => validateField(id));
          const firstInvalidIndex = results.findIndex((valid) => !valid);

          if (firstInvalidIndex !== -1) {
            statusBanner.hidden = false;
            statusBanner.className = 'form-status is-error';
            statusBanner.textContent =
              'Please review the highlighted fields before sending your request.';
            fieldRefs[requiredIds[firstInvalidIndex]].focus();
            return;
          }

          const guestName = fieldRefs['guest-name'].value.trim();
          const partySize = fieldRefs['party-size'].value;
          const dateVal = fieldRefs['res-date'].value;
          const timeVal = fieldRefs['res-time'].value;
          const seatingVal = fieldRefs['seating-area'].value;

          statusBanner.hidden = false;
          statusBanner.className = 'form-status is-success';
          statusBanner.textContent = `Reservation enquiry received for ${guestName} — ${partySize} on ${dateVal} at ${timeVal} (${seatingVal}). Our host desk will confirm by email within two hours.`;

          formEl.reset();
          requiredIds.forEach((id) => setFieldError(id, ''));
          fieldRefs['res-date'].value = '';
        },
      },
    },
    createElement(
      'div',
      { className: 'form-row-two' },
      buildField({
        id: 'guest-name',
        label: 'Full name',
        attrs: { placeholder: 'Elena Vance', required: true, autocomplete: 'name' },
      }),
      buildField({
        id: 'guest-email',
        label: 'Email address',
        type: 'email',
        attrs: { placeholder: 'elena@example.com', required: true, autocomplete: 'email' },
      })
    ),
    createElement(
      'div',
      { className: 'form-row-two' },
      buildField({
        id: 'guest-phone',
        label: 'Phone number',
        type: 'tel',
        attrs: { placeholder: '(360) 555-0192', required: true, autocomplete: 'tel' },
      }),
      buildField({
        id: 'party-size',
        label: 'Party size',
        type: 'select',
        options: [
          { value: '2 guests', label: '2 guests' },
          { value: '1 guest', label: '1 guest' },
          { value: '3 guests', label: '3 guests' },
          { value: '4 guests', label: '4 guests' },
          { value: '5 guests', label: '5 guests' },
          { value: '6 guests', label: '6 guests' },
          { value: '7–14 guests (Private dining)', label: '7–14 guests (Private dining)' },
        ],
      })
    ),
    createElement(
      'div',
      { className: 'form-row-two' },
      buildField({
        id: 'res-date',
        label: 'Preferred date (Wed–Sun)',
        type: 'date',
        attrs: { min: getTodayIso(), required: true },
      }),
      buildField({
        id: 'res-time',
        label: 'Seating time',
        type: 'select',
        options: [
          { value: '5:30 pm', label: '5:30 pm' },
          { value: '6:30 pm', label: '6:30 pm' },
          { value: '7:30 pm', label: '7:30 pm' },
          { value: '8:30 pm', label: '8:30 pm' },
        ],
      })
    ),
    buildField({
      id: 'seating-area',
      label: 'Seating preference',
      type: 'select',
      options: [
        { value: 'Main Dining Room', label: 'Main Dining Room' },
        { value: 'Hearth Counter', label: 'Hearth Counter (chef view)' },
        { value: 'Oyster Bar', label: 'Oyster Bar' },
        { value: 'Private Cedar Room', label: 'Private Cedar Room' },
      ],
    }),
    buildField({
      id: 'guest-notes',
      label: 'Dietary notes or occasion (optional)',
      type: 'textarea',
      attrs: {
        placeholder: 'Allergies, tasting menu interest, or anniversary note…',
      },
    }),
    statusBanner,
    createElement('button', {
      className: 'btn btn-primary',
      text: 'Send reservation enquiry',
      attrs: { type: 'submit' },
    })
  );

  const formCard = createElement(
    'div',
    { className: 'form-card' },
    createElement('h2', {
      className: 'form-card-title',
      text: 'Request a table',
    }),
    createElement('p', {
      className: 'form-card-sub',
      text: 'We hold twenty percent of seats each night for walk-in guests at the oyster bar.',
    }),
    formEl
  );

  const contactMain = createElement(
    'section',
    { className: 'section-pad' },
    createElement(
      'div',
      { className: 'container contact-layout' },
      createElement('div', { className: 'info-stack' }, addressCard, hoursCard, privateDiningCard),
      formCard
    )
  );

  const page = createElement(
    'div',
    { className: 'page-view' },
    createElement('main', {}, banner, contactMain),
    createFooter(navigate)
  );

  container.append(page);
}
