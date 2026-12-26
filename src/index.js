import './style.css';
import { renderHome } from './modules/home';
import { renderMenu } from './modules/menu';
import { renderContact } from './modules/contact';

const TAB_ROUTES = {
  home: {
    title: 'Alder — Wood-Fired Coastal Kitchen',
    render: renderHome,
  },
  menu: {
    title: 'Menu — Alder Kitchen',
    render: renderMenu,
  },
  contact: {
    title: 'Reservations & Contact — Alder Kitchen',
    render: renderContact,
  },
};

function initRestaurantApp() {
  const contentContainer = document.getElementById('content');
  const navButtons = Array.from(document.querySelectorAll('.nav-btn'));
  const tabTriggers = Array.from(document.querySelectorAll('[data-tab]'));

  if (!contentContainer) return;

  let currentTab = null;

  function switchTab(tabKey, { scrollTop = true } = {}) {
    const route = TAB_ROUTES[tabKey] || TAB_ROUTES.home;
    const normalizedKey = TAB_ROUTES[tabKey] ? tabKey : 'home';

    if (currentTab === normalizedKey) {
      if (scrollTop) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    currentTab = normalizedKey;

    // Clear existing content before rendering the selected tab
    contentContainer.replaceChildren();

    // Update active tab indicator and accessible state
    navButtons.forEach((btn) => {
      const isMatch = btn.dataset.tab === normalizedKey;
      btn.classList.toggle('is-active', isMatch);
      if (isMatch) {
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.removeAttribute('aria-current');
      }
    });

    document.title = route.title;
    route.render(contentContainer, {
      onNavigate: (nextTab) => switchTab(nextTab, { scrollTop: true }),
    });

    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  tabTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      switchTab(trigger.dataset.tab, { scrollTop: true });
    });
  });

  switchTab('home', { scrollTop: false });
}

document.addEventListener('DOMContentLoaded', initRestaurantApp);
