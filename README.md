# Orbit — GitHub Pages showcase

This folder is a **standalone static marketing site** for the Orbit source kit. It has no build step and no external dependencies, so it can be published directly with GitHub Pages.

## What's inside

- `index.html` — hero, features, product tour, six-screenshot gallery, tech stack, quick start, FAQ and buy CTA
- `demo.html` — dependency-free interactive demo: tier gating, mock checkout, PPV unlocks, polls, comments and a white-label switcher
- `styles.css` / `demo.css` — bespoke dark/coral theme plus the demo app styles, responsive down to small phones
- `script.js` / `demo.js` — mobile nav, lightbox, copy-to-clipboard, reveal-on-scroll and all demo interactions
- `assets/` — the six 1600×900 marketing screenshots + OG image
- `.nojekyll` — required so GitHub Pages serves the files as-is

## Publish with GitHub Actions (recommended)

The workflow is already included at `.github/workflows/pages.yml`.

1. Push this repository to GitHub (default branch `main`).
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Source: GitHub Actions**.
4. Push a change under `site/` (or run the workflow manually).

The site will be available at:

`https://<username>.github.io/<repository>/`

All asset paths are relative, so the project-page subpath works without configuration.

## Publish from a separate public repo

If the source kit is sold privately, keep this repository private and copy **only the `site/` folder** into a new public repo (for example `orbit-showcase`). Push it with the included workflow and enable Pages.

## Custom domain

Add a `CNAME` file in this folder containing your domain, for example:

```
orbit.yourdomain.com
```

Then configure the DNS record recommended by GitHub under **Settings → Pages**.

## Before publishing

- Update the marketplace URL in `index.html` (`https://sellmycode.com` placeholder).
- Replace the screenshot assets if you rebrand (`npm run screenshots` from the repo root).
- Update the footer/legal copy if needed.
- Keep the demo credentials in the quick start section only if you ship the same seed data.

## Local preview

```bash
npx serve site
# or
python -m http.server 8080 --directory site
```

Then open http://localhost:8080.

## Interactive demo

`demo.html` is a self-contained, client-side recreation of the member experience. It shares the site nav and brand, and includes:

- Tier gating for Free / Supporter / VIP posts, with instant unlock after joining
- A mock checkout with order summary, card fields, processing state and receipt
- A separate pay-per-view unlock flow, comments, likes, polls, tips and (VIP) messages
- A white-label switcher that rebrands the app name, URL and accent colours live
- A reset button and toasts; no network requests, accounts or payments

All demo state lives in memory, so a page reload returns to the free-member view.
