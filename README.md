# Alder — Wood-Fired Coastal Kitchen

A responsive restaurant website built with HTML5, CSS3, vanilla JavaScript (ES6 modules), and Webpack 5 for [The Odin Project](https://www.theodinproject.com/) Restaurant Page curriculum.

Every section of the Home, Menu, and Contact pages is generated dynamically via JavaScript DOM APIs inside `<div id="content">` rather than hardcoded into `src/index.html`.

## Project Structure

```text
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

### Option 1: Push `dist/` to `gh-pages` branch

1. Ensure `dist/` is built and committed on a deployment commit (or temporarily staged if `dist/` is gitignored):
   ```bash
   npm run build
   git add dist -f
   git commit -m "Build production bundle for GitHub Pages"
   git subtree push --prefix dist origin gh-pages
   ```
2. In your GitHub repository **Settings → Pages**, set the source branch to `gh-pages` (`/` root).

### Option 2: Automated GitHub Actions Deployment

You can also deploy automatically on push to `main` using GitHub Actions (`.github/workflows/deploy.yml` included in this repository):
1. In GitHub **Settings → Pages**, set **Source** to **GitHub Actions**.
2. Push to `main` — the workflow installs dependencies, runs `npm run build`, and publishes `./dist`.
