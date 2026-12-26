import { createElement, createFooter } from './dom';
import crudoImg from '../assets/dish-crudo.jpg';
import scallopImg from '../assets/dish-scallop.jpg';
import fishImg from '../assets/dish-fish.jpg';
import steakImg from '../assets/dish-steak.jpg';
import dessertImg from '../assets/dish-dessert.jpg';

const MENU_CATEGORIES = [
  {
    id: 'raw',
    title: 'Raw & Chilled',
    description:
      'Cold-water shellfish and line-caught crudo dressed with coastal vinegars, cultured oils, and sea herbs.',
    featuredImage: crudoImg,
    featuredAlt: 'Chilled Pacific halibut crudo garnished with Kaluga caviar and citrus',
    items: [
      {
        name: 'Wild Halibut & Kaluga Crudo',
        price: '$24',
        description:
          'Strait of Juan de Fuca halibut, preserved mandarin, fermented chili threads, and sustainably farmed caviar.',
        tag: 'Raw bar · Dairy-free',
      },
      {
        name: 'Marrowstone Oysters (Half Dozen)',
        price: '$22',
        description:
          'Chilled Pacific oysters served with smoked shallot mignonette and charred lemon.',
        tag: 'Gluten-free · Dairy-free',
      },
      {
        name: 'Dungeness Crab & Fennel Salad',
        price: '$25',
        description:
          'Hand-picked sweet crab tossed with pickled green apple, tarragon emulsion, and crisp sea lettuce.',
        tag: 'Gluten-free',
      },
      {
        name: 'Smoked Trout Roe & Potato Waffle',
        price: '$19',
        description:
          'Warm buckwheat-potato crisp topped with cultured crème fraîche, wild trout roe, and chives.',
        tag: 'Vegetarian option available',
      },
    ],
  },
  {
    id: 'small-plates',
    title: 'Small Plates & Hearth Bread',
    description:
      'Warm starters built on long-fermented Red Fife wheat, roasted roots, and coastal broths.',
    items: [
      {
        name: 'Charred Sourdough & Kelp Butter',
        price: '$11',
        description:
          'Hearth-baked country loaf served warm with whipped Jersey butter folded with toasted bull kelp and sea salt.',
        tag: 'Vegetarian',
      },
      {
        name: 'Weathervane Scallop & Hazelnut',
        price: '$26',
        description:
          'Pan-seared Alaskan scallop in smoked kelp dashi with shaved green kohlrabi and roasted Willamette hazelnuts.',
        tag: 'Gluten-free',
        thumb: scallopImg,
        thumbAlt: 'Seared Pacific scallop with hazelnut crumble on white porcelain',
      },
      {
        name: 'Ember-Roasted Honeynut Squash',
        price: '$17',
        description:
          'Glazed in aged miso and birch syrup, finished with toasted pepitas and crispy sage.',
        tag: 'Plant-based · Gluten-free',
      },
      {
        name: 'Steamed Manila Clams & Cider',
        price: '$21',
        description:
          'Olympic Peninsula dry orchard cider, smoked pork belly lardons, garlic confit, and grilled levain.',
        tag: 'Local harvest',
      },
    ],
  },
  {
    id: 'hearth',
    title: 'From the Alder Hearth',
    description:
      'Larger plates finished directly over seasoned red alder embers and hardwood charcoal.',
    items: [
      {
        name: 'Alder-Roasted Sablefish',
        price: '$39',
        description:
          'Blistered black cod over carnaroli herb risotto with spring haricots verts and charred Meyer lemon.',
        tag: 'Gluten-free',
        thumb: fishImg,
        thumbAlt: 'Alder-roasted sablefish on herb risotto with charred Meyer lemon',
      },
      {
        name: 'Dry-Aged Strip Loin & Jus',
        price: '$48',
        description:
          '40-day grass-fed Washington beef with crisp potato fondant, purple cauliflower puree, and marrow jus.',
        tag: 'Pasture-raised',
        thumb: steakImg,
        thumbAlt: 'Sliced dry-aged beef with potato fondant and rich reduction jus poured tableside',
      },
      {
        name: 'Wood-Fired Half Pastured Chicken',
        price: '$34',
        description:
          'Brined in Douglas fir needles and roasted crisp over coals with braised chicories and pan drippings.',
        tag: 'Gluten-free · Dairy-free',
      },
      {
        name: 'Charred Maitake & Black Garlic',
        price: '$31',
        description:
          'Whole cluster maitake mushroom glazed with roasted yeast tare, grilled scallions, and creamy farro.',
        tag: 'Plant-based',
      },
    ],
  },
  {
    id: 'pastry',
    title: 'Pastry & Cellar Pairings',
    description:
      'Measured finishes from the pastry bench paired with small-lot wines and botanical zero-proof pours.',
    featuredImage: dessertImg,
    featuredAlt: 'Dark chocolate and hazelnut crisp tartlet garnished with grapes and edible blossoms',
    items: [
      {
        name: 'Roasted Hazelnut & Dark Chocolate Tart',
        price: '$15',
        description:
          'Crisp buckwheat shell filled with 70% single-origin ganache, Concord grape compote, and flaky sea salt.',
        tag: 'Pastry signature',
      },
      {
        name: 'Douglas Fir Ice Cream & Honey Crisp',
        price: '$14',
        description:
          'Churned young fir-tip cream served beside warm caramelized oat tuile and preserved blackberries.',
        tag: 'Vegetarian',
      },
      {
        name: 'Spruce & Smoked Pear Shrub (Zero-Proof)',
        price: '$13',
        description:
          'Hearth-charred Hood River pear, wild spruce tip vinegar, and crisp mineral tonic.',
        tag: 'Non-alcoholic',
      },
      {
        name: 'Columbia Gorge Pinot Noir (Glass)',
        price: '$18',
        description:
          'Unfiltered organic Pinot Noir with bright wild strawberry, cedar spice, and mineral length.',
        tag: 'Cellar pour',
      },
    ],
  },
];

const FILTER_OPTIONS = [
  { id: 'all', label: 'All Courses' },
  { id: 'raw', label: 'Raw & Chilled' },
  { id: 'small-plates', label: 'Small Plates' },
  { id: 'hearth', label: 'From the Hearth' },
  { id: 'pastry', label: 'Pastry & Cellar' },
];

export function renderMenu(container, { onNavigate } = {}) {
  let activeFilter = 'all';

  const navigate = (tab) => {
    if (typeof onNavigate === 'function') {
      onNavigate(tab);
    }
  };

  const banner = createElement(
    'section',
    { className: 'page-banner', attrs: { 'aria-labelledby': 'menu-heading' } },
    createElement(
      'div',
      { className: 'container' },
      createElement('h1', {
        className: 'page-banner-title',
        attrs: { id: 'menu-heading' },
        text: 'Late Autumn Hearth Menu',
      }),
      createElement('p', {
        className: 'page-banner-lead',
        text: 'Printed daily from Port Townsend landings and Olympic Peninsula farms. Please let our team know of any allergies before ordering.',
      })
    )
  );

  const categoriesContainer = createElement('div', {
    className: 'menu-categories-wrap',
  });

  const filterButtons = [];

  function renderCategoryList() {
    categoriesContainer.replaceChildren();

    const visibleCategories =
      activeFilter === 'all'
        ? MENU_CATEGORIES
        : MENU_CATEGORIES.filter((cat) => cat.id === activeFilter);

    visibleCategories.forEach((category) => {
      const hasFeaturedImage = Boolean(category.featuredImage);

      const categoryHeader = createElement(
        'div',
        {
          className: `menu-category-head${hasFeaturedImage ? '' : ' is-text-only'}`,
        },
        createElement(
          'div',
          {},
          createElement('h2', {
            className: 'menu-category-title',
            text: category.title,
          }),
          createElement('p', {
            className: 'menu-category-desc',
            text: category.description,
          })
        ),
        hasFeaturedImage
          ? createElement(
              'div',
              { className: 'menu-category-photo' },
              createElement('img', {
                attrs: {
                  src: category.featuredImage,
                  alt: category.featuredAlt,
                  loading: 'lazy',
                },
              })
            )
          : null
      );

      const itemNodes = category.items.map((item) => {
        const hasThumb = Boolean(item.thumb);

        return createElement(
          'article',
          { className: `menu-item${hasThumb ? ' has-thumb' : ''}` },
          hasThumb
            ? createElement(
                'div',
                { className: 'menu-item-thumb' },
                createElement('img', {
                  attrs: {
                    src: item.thumb,
                    alt: item.thumbAlt,
                    loading: 'lazy',
                  },
                })
              )
            : null,
          createElement(
            'div',
            { className: 'menu-item-content' },
            createElement(
              'div',
              { className: 'menu-item-row' },
              createElement('h3', { className: 'menu-item-name', text: item.name }),
              createElement('span', { className: 'menu-item-price', text: item.price })
            ),
            createElement('p', { className: 'menu-item-desc', text: item.description }),
            item.tag
              ? createElement('span', { className: 'menu-item-tag', text: item.tag })
              : null
          )
        );
      });

      categoriesContainer.append(
        createElement(
          'section',
          {
            className: 'menu-category-block',
            attrs: { 'aria-label': category.title },
          },
          categoryHeader,
          createElement('div', { className: 'menu-items-grid' }, ...itemNodes)
        )
      );
    });
  }

  FILTER_OPTIONS.forEach((opt) => {
    const btn = createElement('button', {
      className: `filter-pill${opt.id === activeFilter ? ' is-selected' : ''}`,
      text: opt.label,
      attrs: {
        type: 'button',
        'aria-pressed': opt.id === activeFilter ? 'true' : 'false',
      },
      on: {
        click: () => {
          activeFilter = opt.id;
          filterButtons.forEach((otherBtn, index) => {
            const isSelected = FILTER_OPTIONS[index].id === activeFilter;
            otherBtn.classList.toggle('is-selected', isSelected);
            otherBtn.setAttribute('aria-pressed', String(isSelected));
          });
          renderCategoryList();
        },
      },
    });
    filterButtons.push(btn);
  });

  const controlsBar = createElement(
    'div',
    { className: 'menu-controls-bar' },
    createElement(
      'div',
      { className: 'container menu-filter-group' },
      createElement(
        'div',
        { className: 'filter-pills', attrs: { role: 'group', 'aria-label': 'Filter menu courses' } },
        ...filterButtons
      ),
      createElement('p', {
        className: 'menu-note',
        text: 'Six-course hearth tasting menu available nightly · $95 per guest',
      })
    )
  );

  renderCategoryList();

  const menuMain = createElement(
    'section',
    { className: 'section-pad' },
    createElement('div', { className: 'container' }, categoriesContainer)
  );

  const bottomCta = createElement(
    'section',
    { className: 'section-pad', attrs: { style: 'padding-top: 0;' } },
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
            text: 'Joining us with dietary requirements?',
          }),
          createElement('p', {
            className: 'visit-strip-copy',
            text: 'Note allergies or celebratory requests in your reservation enquiry and our kitchen will tailor courses in advance.',
          })
        ),
        createElement('button', {
          className: 'btn btn-primary',
          text: 'Book a table',
          attrs: { type: 'button' },
          on: { click: () => navigate('contact') },
        })
      )
    )
  );

  const page = createElement(
    'div',
    { className: 'page-view' },
    createElement('main', {}, banner, controlsBar, menuMain, bottomCta),
    createFooter(navigate)
  );

  container.append(page);
}
