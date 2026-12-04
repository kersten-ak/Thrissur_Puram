# Thrissur Pooram

Website about **Thrissur Pooram**, Kerala's grandest temple festival held at the Vadakkunnathan Temple, Thrissur. The site is a static site (plain HTML/CSS/JS, no build step) published with GitHub Pages.

**Live site:** https://kersten-ak.github.io/Thrissur_Puram/

## Status

A placeholder page is live. Site content is still to be built.

## Project structure

```
index.html            Home page (placeholder for now)
assets/               Images, icons and other static files
.nojekyll             Serve files as-is (no Jekyll processing)
.github/workflows/    GitHub Pages deployment
```

## Run locally

No tooling needed. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deployment

Every push to `main` runs `.github/workflows/pages.yml`, which publishes the site to GitHub Pages.
If Pages is not yet enabled: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
