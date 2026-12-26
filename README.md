# Alder — Wood-Fired Coastal Kitchen

A responsive restaurant website built with HTML5, CSS3, vanilla JavaScript (ES6 modules), and Webpack 5 for [The Odin Project](https://www.theodinproject.com/) **Restaurant Page** curriculum.

All page content across the Home, Menu, and Contact tabs is dynamically created with JavaScript DOM APIs inside `<div id="content">` rather than hardcoded into `src/index.html`.

![Alder restaurant website home preview](screenshots/home-preview.png)

## Features

- **Dynamic Tabbed Navigation**: Instant client-side switching between **Home**, **Menu**, and **Contact** views with active tab indicators (`aria-current="page"`), smooth reveal animations, and clean DOM clearing (`replaceChildren()`).
- **Home Page (`src/modules/home.js`)**: Editorial hero showcase, featured signature dishes with local photography, restaurant story section, and reservation/menu calls to action.
- **Menu Page (`src/modules/menu.js`)**: Four seasonal courses (*Raw & Chilled*, *Small Plates & Hearth Bread*, *From the Alder Hearth*, *Pastry & Cellar Pairings*) with interactive course filter pills, dietary notes, and pricing.
- **Contact & Reservations (`src/modules/contact.js`)**: Waterfront address, click-to-call/email details, opening hours, private dining details, and a reservation enquiry form with inline client-side validation and confirmation summary.
- **Responsive Design**: Custom CSS design tokens (`Fraunces` + `Instrument Sans`), accessible focus states, `prefers-reduced-motion` support, and mobile-to-desktop grid layouts.

<details>
<summary>Additional Screenshots (Menu &amp; Contact)</summary>

![Alder menu page preview](screenshots/menu-preview.png)

![Alder contact and reservations page preview](screenshots/contact-preview.png)

</details>

## Project Structure

```text
├── .github/workflows/
│   └── deploy.yml          # GitHub Actions workflow for GitHub Pages
├── screenshots/            # README preview screenshots
├── src/
│   ├── index.html          # Minimal HTML skeleton, header navigation, and #content mount
│   ├── index.js            # Entry point, module imports, and tab-switching controller
│   ├── style.css           # Editorial styling, palette tokens, and responsive breakpoints
│   ├── modules/
│   │   ├── dom.js          # Reusable DOM creation helpers and dynamic footer
│   │   ├── home.js         # Hero, featured signature plates, story, and CTA
│   │   ├── menu.js         # Filterable seasonal menu categories with dish cards
│   │   └── contact.js      # Location, hours, and validated reservation enquiry form
│   └── assets/             # Local photography bundled by Webpack asset/resource
├── dist/                   # Production Webpack bundle (gitignored)
├── webpack.config.js       # Webpack configuration (JS, CSS, images, HtmlWebpackPlugin)
├── package.json
└── .gitignore
```

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the Webpack dev server with live reload:
   ```bash
   npm start
   ```
3. Build the optimized production bundle into `dist/`:
   ```bash
   npm run build
   ```

## Deploying to GitHub Pages

`webpack.config.js` sets `output.publicPath: ''` and emits hashed assets under `dist/assets/`, so relative paths resolve cleanly both at a custom domain root and at `https://<username>.github.io/<repo-name>/`.

### Option 1: Automated GitHub Actions Deployment

1. In your GitHub repository **Settings → Pages**, set **Source** to **GitHub Actions**.
2. Push to `main` — [.github/workflows/deploy.yml](.github/workflows/deploy.yml) installs dependencies, runs `npm run build`, and publishes `./dist`.

### Option 2: Push `dist/` to `gh-pages` branch

```bash
npm run build
git add dist -f
git commit -m "Build production bundle for GitHub Pages"
git subtree push --prefix dist origin gh-pages
```

Then set **Settings → Pages** source branch to `gh-pages` (`/` root).
