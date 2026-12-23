# Itzfizz Scroll Animation

A responsive digital-studio landing page built with React, Vite, GSAP, and Tailwind CSS. It includes scroll-triggered reveals, a scroll-responsive hero, project previews, services, and a mobile navigation menu.

## Requirements

- Node.js 18 or newer
- npm

## Getting started

1. Clone the repository and move into the project directory:

   ```bash
   git clone <repository-url>
   cd itzfizz-scroll-animation
   ```

2. Install the dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL printed by Vite in your browser (usually `http://localhost:5173`).

The development server supports hot reloading. Stop it with `Ctrl+C`.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server, listening on the network. |
| `npm run build` | Create an optimized production build in `dist/`. |
| `npm run preview` | Serve the production build locally for verification. Run `npm run build` first. |
| `npm run deploy` | Publish the contents of `dist/` to the `gh-pages` branch. Run `npm run build` first. |

To preview the production build on a specific port:

```bash
npm run preview -- --port 4173
```

Then visit `http://localhost:4173`.

## Deployment to GitHub Pages

1. Configure the repository's Git remote and ensure you have permission to push.
2. Build the site:

   ```bash
   npm run build
   ```

3. Deploy the generated `dist/` directory:

   ```bash
   npm run deploy
   ```

The Vite configuration uses a relative base path (`./`) for the generated assets. Configure GitHub Pages to serve from the `gh-pages` branch after deployment.

## Project structure

```text
index.html           Vite HTML entry point
src/
  main.jsx           React application entry point
  App.jsx            Page content and GSAP scroll animations
  styles.css         Global styles and responsive layout
vite.config.js       Vite configuration
tailwind.config.js   Tailwind CSS configuration
postcss.config.js    PostCSS and Tailwind plugins
```

## Customization

- Edit page content, project cards, and animation setup in `src/App.jsx`.
- Update layout, colors, and responsive styles in `src/styles.css`.
- Change document title and metadata in `index.html`.
