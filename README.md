# Data & BI Portfolio

Static, responsive portfolio for GitHub Pages, built with semantic HTML, modern CSS and vanilla JavaScript.

## Architecture

```text
.
├── index.html              # Portfolio landing page
├── case-study.html         # Belgian Railway Performance Analytics case study
├── styles.css              # Shared design system and responsive layout
├── script.js               # Navigation, personal details, gallery and accessibility helpers
├── favicon.svg             # Lightweight original favicon
└── assets/
    ├── DECISION_BRIEF.pdf
    └── screenshots/        # Public portfolio screenshots from the railway project
```

The site has no build step, framework, backend, analytics tracker or secret. It can be served directly by GitHub Pages.

## Run locally

From the repository root, use any static server, for example:

```powershell
py -m http.server 8000
```

Then open `http://localhost:8000/`. Opening `index.html` directly also works for the core experience, but a local server is recommended for the most accurate browser test.

## Add a project

1. Add a project card in the `Featured Projects` section of `index.html` using the existing `.project-card` pattern.
2. Keep the project content evidence-based and link only to public sources.
3. Add any public image under `assets/` and provide meaningful alternative text.

## Publish on GitHub Pages

1. Review the local site and run the checks below.
2. Commit the changes locally after validation.
3. Push the branch to `thanquet-data/thanquet-data.github.io`.
4. In GitHub, open **Settings → Pages**, choose **Deploy from a branch**, select `main` and the `/ (root)` folder, then save.

Suggested commands (run only after your validation):

```powershell
git add .
git commit -m "Build professional Data and BI portfolio"
git push origin main
```

## Validation checklist

- Check the landing page and case study at desktop and mobile widths.
- Confirm the navigation, image lightbox, PDF link and GitHub links work.
- Confirm no personal/private files, raw data, caches or secrets are added.
- Check the browser console for JavaScript errors.
