import { createElement, createFooter } from './dom';
import diningRoomImg from '../assets/dining-room.jpg';
import wineHallImg from '../assets/wine-hall.jpg';
import scallopImg from '../assets/dish-scallop.jpg';
import fishImg from '../assets/dish-fish.jpg';
import crudoImg from '../assets/dish-crudo.jpg';

const SIGNATURE_DISHES = [
  {
    name: 'Weathervane Scallop & Hazelnut',
    price: '$26',
    image: scallopImg,
    alt: 'Seared Pacific weathervane scallop with roasted hazelnut crumble and shaved radish on white porcelain',
    description:
      'Pan-seared Alaskan weathervane scallop over smoked kelp dashi, shaved green kohlrabi, and toasted Willamette hazelnuts.',
    note: 'Line-caught · Gluten-free',
  },
  {
    name: 'Alder-Roasted Sablefish',
    price: '$39',
    image: fishImg,
    alt: 'Alder-roasted sablefish fillet resting on herb risotto with charred Meyer lemon and green beans',
    description:
      'Crispy-skinned black cod finished over glowing red alder embers, served with carnaroli herb risotto and charred Meyer lemon.',
    note: 'Hearth signature',
  },
  {
    name: 'Wild Halibut & Kaluga Crudo',
    price: '$24',
    image: crudoImg,
    alt: 'Chilled Pacific halibut crudo garnished with Kaluga caviar and bright citrus in a matte charcoal bowl',
    description:
      'Day-boat halibut cured briefly in sea salt with preserved mandarin, fermented chili threads, and sustainably farmed Kaluga caviar.',
    note: 'Raw bar · Dairy-free',
  },
];

export function renderHome(container, { onNavigate } = {}) {
  const navigate = (tab) => {
    if (typeof onNavigate === 'function') {
      onNavigate(tab);
    }
  };

  const heroSection = createElement(
    'section',
    { className: 'hero-section', attrs: { 'aria-labelledby': 'hero-heading' } },
    createElement(
      'div',
      { className: 'container hero-layout' },
      createElement(
        'div',
        { className: 'hero-copy' },
        createElement('p', {
          className: 'hero-location',
          text: 'Port Townsend Waterfront · 214 Water Street',
        }),
        createElement('h1', {
          className: 'hero-title',
          attrs: { id: 'hero-heading' },
          text: 'Coastal hearth, kelp smoke, and quiet evening tides.',
        }),
        createElement('p', {
          className: 'hero-desc',
          text: 'Alder pairs day-boat seafood from the Strait of Juan de Fuca with Olympic Peninsula produce cooked slowly over seasoned red alder wood.',
        }),
        createElement(
          'div',
          { className: 'hero-actions' },
          createElement('button', {
            className: 'btn btn-primary',
            text: 'Explore the menu',
            attrs: { type: 'button' },
            on: { click: () => navigate('menu') },
          }),
          createElement('button', {
            className: 'btn btn-outline-light',
            text: 'Reserve a table',
            attrs: { type: 'button' },
            on: { click: () => navigate('contact') },
          })
        ),
        createElement(
          'div',
          { className: 'hero-meta' },
          createElement(
            'div',
            {},
            createElement('span', { className: 'hero-meta-label', text: 'Dinner service' }),
            createElement('span', {
              className: 'hero-meta-value',
              text: 'Wednesday – Sunday, from 5:00 pm',
            })
          ),
          createElement(
            'div',
            {},
            createElement('span', { className: 'hero-meta-label', text: 'Kitchen format' }),
            createElement('span', {
              className: 'hero-meta-value',
              text: 'À la carte & six-course hearth tasting',
            })
          )
        )
      ),
      createElement(
        'figure',
        { className: 'hero-media' },
        createElement('img', {
          attrs: {
            src: diningRoomImg,
            alt: 'Alder dining room with dark timber tables, pendant lamps, and soft natural evening light',
          },
        }),
        createElement('figcaption', {
          className: 'hero-caption',
          text: 'Main dining room overlooking Admiralty Inlet at dusk.',
        })
      )
    )
  );

  const signatureCards = SIGNATURE_DISHES.map((dish) =>
    createElement(
      'article',
      { className: 'dish-card' },
      createElement(
        'div',
        { className: 'dish-card-media' },
        createElement('img', {
          attrs: {
            src: dish.image,
            alt: dish.alt,
            loading: 'lazy',
          },
        })
      ),
      createElement(
        'div',
        { className: 'dish-card-body' },
        createElement(
          'div',
          { className: 'dish-card-top' },
          createElement('h3', { className: 'dish-card-title', text: dish.name }),
          createElement('span', { className: 'dish-card-price', text: dish.price })
        ),
        createElement('p', { className: 'dish-card-desc', text: dish.description }),
        createElement('span', { className: 'dish-card-note', text: dish.note })
      )
    )
  );

  const signaturesSection = createElement(
    'section',
    { className: 'section-pad', attrs: { 'aria-labelledby': 'signatures-heading' } },
    createElement(
      'div',
      { className: 'container' },
      createElement(
        'div',
        { className: 'signatures-header' },
        createElement(
          'div',
          {},
          createElement('h2', {
            className: 'section-heading',
            attrs: { id: 'signatures-heading' },
            text: 'From tonight’s hearth',
          }),
          createElement('p', {
            className: 'section-lead',
            text: 'Our menu shifts with morning landings and harvest crates. These three dishes anchor the current season.',
          })
        ),
        createElement('button', {
          className: 'btn btn-outline-dark',
          text: 'View full menu',
          attrs: { type: 'button' },
          on: { click: () => navigate('menu') },
        })
      ),
      createElement('div', { className: 'signatures-grid' }, ...signatureCards)
    )
  );

  const storySection = createElement(
    'section',
    {
      className: 'section-pad story-section',
      attrs: { 'aria-labelledby': 'story-heading' },
    },
    createElement(
      'div',
      { className: 'container story-grid' },
      createElement(
        'div',
        { className: 'story-media' },
        createElement('img', {
          attrs: {
            src: wineHallImg,
            alt: 'Warm timber booths, wine cellar wall, and oak tables inside Alder',
            loading: 'lazy',
          },
        })
      ),
      createElement(
        'div',
        { className: 'story-content' },
        createElement('h2', {
          className: 'section-heading',
          attrs: { id: 'story-heading' },
          text: 'Built around local fire and cold water',
        }),
        createElement('p', {
          text: 'Chef Mara Lindqvist and pastry lead Kenji Takahashi opened Alder in a restored 1892 boatwright warehouse on Water Street. Every service starts at noon by lighting seasoned red alder split along the Chimacum Valley.',
        }),
        createElement('p', {
          text: 'Rather than heavy sauces, our kitchen relies on slow lacto-ferments, cold-pressed hazelnut oils, and kelp broths simmered down to concentrate the mineral character of Puget Sound.',
        }),
        createElement(
          'div',
          { className: 'story-pillars' },
          createElement(
            'div',
            {},
            createElement('h3', { className: 'pillar-title', text: 'Tide-led sourcing' }),
            createElement('p', {
              className: 'pillar-copy',
              text: 'Shellfish from Marrowstone Island and line-caught rockfish landed daily.',
            })
          ),
          createElement(
            'div',
            {},
            createElement('h3', { className: 'pillar-title', text: 'Cellar & botanicals' }),
            createElement('p', {
              className: 'pillar-copy',
              text: 'Low-intervention Pacific Northwest wines alongside house fir-tip infusions.',
            })
          )
        ),
        createElement('button', {
          className: 'btn btn-primary',
          text: 'Plan your evening',
          attrs: { type: 'button' },
          on: { click: () => navigate('contact') },
        })
      )
    )
  );

  const ctaSection = createElement(
    'section',
    { className: 'section-pad', attrs: { 'aria-label': 'Reservation call to action' } },
    createElement(
      'div',
      { className: 'container' },
      createElement(
        'div',
        { className: 'visit-strip' },
        createElement(
          'div',
          {},
          createElement('h2', {
            className: 'visit-strip-title',
            text: 'Pull up a chair by the hearth counter',
          }),
          createElement('p', {
            className: 'visit-strip-copy',
            text: 'Tables open thirty days in advance. Walk-in guests are always welcome at our eight-seat oyster bar.',
          })
        ),
        createElement('button', {
          className: 'btn btn-primary',
          text: 'Request a reservation',
          attrs: { type: 'button' },
          on: { click: () => navigate('contact') },
        })
      )
    )
  );

  const page = createElement(
    'div',
    { className: 'page-view' },
    createElement('main', {}, heroSection, signaturesSection, storySection, ctaSection),
    createFooter(navigate)
  );

  container.append(page);
}
