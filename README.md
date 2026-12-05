# Sireesha Penki — Portfolio

A responsive React and Vite portfolio. Content for services and portfolio previews is kept in `src/data/`; portfolio items are explicitly marked as concept placeholders and should be replaced before presenting the site as a real-work portfolio.

## Run locally

1. Install Node.js 18 or later.
2. From this folder, run `npm install`.
3. Run `npm run dev`, then open the local URL printed by Vite.
4. Run `npm run build` to create the production site in `dist/`; `npm run preview` serves that build locally.

## Personalise

- Sireesha's portrait is in `public/images/sireesha-portrait.jpg` and is used in the hero and About sections. Replace that file to update both portrait placements.
- Replace concept cards and edit categories in `src/data/projects.js`. Use each item's `previewUrl` for an optional local or hosted video preview.
- Edit service cards in `src/data/services.js`.
- The Instagram icon links to `@digital_earn_with_siri`; add YouTube and Facebook profile URLs in `src/App.jsx` when available.
- The enquiry form validates in the browser and opens a prefilled email draft. It does not submit to a backend. A serverless form endpoint or other form backend must be configured for direct submission.
- Workspace and service imagery currently use remote Unsplash image URLs and require an internet connection.

## Deploy to GitHub Pages

This repository is configured for `https://gowrisankararao.github.io/sireesha2001/`. A GitHub Actions workflow builds and deploys `dist/` whenever changes are pushed to `main`.

1. Push the project to the `main` branch on GitHub.
2. Open the repository's **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Open the **Actions** tab and wait for **Deploy to GitHub Pages** to complete.
5. Visit `https://gowrisankararao.github.io/sireesha2001/`.

The first deployment can take a few minutes. The contact form opens a prefilled email draft and does not submit to a backend.
