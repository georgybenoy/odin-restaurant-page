/**
 * Create a DOM element with optional classes, attributes, dataset, event listeners, and children.
 * Keeps all page rendering 100% DOM-API driven without raw HTML string injection.
 */
export function createElement(tag, options = {}, ...children) {
  const element = document.createElement(tag);

  if (options.className) {
    element.className = options.className;
  }

  if (options.text !== undefined) {
    element.textContent = options.text;
  }

  if (options.attrs) {
    Object.entries(options.attrs).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== false) {
        element.setAttribute(key, value === true ? '' : String(value));
      }
    });
  }

  if (options.dataset) {
    Object.entries(options.dataset).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        element.dataset[key] = String(value);
      }
    });
  }

  if (options.on) {
    Object.entries(options.on).forEach(([eventName, handler]) => {
      element.addEventListener(eventName, handler);
    });
  }

  children.flat(Infinity).forEach((child) => {
    if (child === null || child === undefined || child === false) return;
    element.append(
      typeof child === 'string' || typeof child === 'number'
        ? document.createTextNode(String(child))
        : child
    );
  });

  return element;
}

/**
 * Create the shared editorial site footer dynamically via DOM methods.
 */
export function createFooter(onNavigate) {
  const navLinks = [
    { label: 'Home', tab: 'home' },
    { label: 'Seasonal Menu', tab: 'menu' },
    { label: 'Reservations & Contact', tab: 'contact' },
  ].map((item) =>
    createElement(
      'li',
      {},
      createElement('button', {
        type: 'button',
        className: 'footer-link-btn',
        text: item.label,
        attrs: { type: 'button' },
        on: {
          click: () => {
            if (typeof onNavigate === 'function') {
              onNavigate(item.tab);
            }
          },
        },
      })
    )
  );

  return createElement(
    'footer',
    { className: 'site-footer' },
    createElement(
      'div',
      { className: 'container footer-grid' },
      createElement(
        'div',
        { className: 'footer-brand' },
        createElement('p', { className: 'footer-wordmark', text: 'Alder' }),
        createElement('p', {
          className: 'footer-tagline',
          text: 'Wood-fired coastal kitchen in Port Townsend. Cooking over red alder, Strait of Juan de Fuca seafood, and Olympic Peninsula produce.',
        })
      ),
      createElement(
        'div',
        { className: 'footer-col' },
        createElement('h3', { className: 'footer-heading', text: 'Visit' }),
        createElement('p', { className: 'footer-copy', text: '214 Water Street' }),
        createElement('p', { className: 'footer-copy', text: 'Port Townsend, WA 98368' }),
        createElement('p', { className: 'footer-copy', text: '(360) 555-0148' })
      ),
      createElement(
        'div',
        { className: 'footer-col' },
        createElement('h3', { className: 'footer-heading', text: 'Hours' }),
        createElement('p', { className: 'footer-copy', text: 'Wed – Thu: 5:00 – 9:30 pm' }),
        createElement('p', { className: 'footer-copy', text: 'Fri – Sat: 5:00 – 10:30 pm' }),
        createElement('p', { className: 'footer-copy', text: 'Sun: 4:30 – 8:30 pm' })
      ),
      createElement(
        'div',
        { className: 'footer-col' },
        createElement('h3', { className: 'footer-heading', text: 'Explore' }),
        createElement('ul', { className: 'footer-nav-list' }, ...navLinks)
      )
    ),
    createElement(
      'div',
      { className: 'container footer-bottom' },
      createElement('p', {
        text: '© 2026 Alder Kitchen, Port Townsend. Seasonal menus change weekly with local tides.',
      })
    )
  );
}
