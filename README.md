# mkrishna-gs.github.io

Personal portfolio site for Murali Krishna Ganesa Subramanian, served via GitHub Pages at
[mkrishna-gs.github.io](https://mkrishna-gs.github.io).

A single-page, dark/light-aware site built with plain HTML, CSS, and vanilla JavaScript —
no build step, no frameworks, no dependencies.

## Structure

```
.
├── index.html            # All page content and markup
├── assets/
│   ├── css/style.css     # Design system + styles (CSS custom properties, no preprocessor)
│   ├── js/main.js        # Theme toggle, mobile nav, scrollspy, reveal-on-scroll, typewriter
│   └── img/
│       ├── favicon.svg   # Primary favicon (gradient "MK" monogram)
│       ├── favicon/      # PNG favicon fallbacks (favicon-32x32.png, apple-icon-180x180.png)
│       └── og-cover.png  # Open Graph / social share preview image
└── README.md
```

## Local development

No build step is required — open `index.html` directly, or serve the directory locally:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Editing content

All content lives directly in `index.html` (experience, skills, projects, education, contact).
Update the corresponding section and commit — GitHub Pages redeploys automatically on push to
`main`.

To regenerate the favicon or Open Graph image from the SVG source, use a headless browser
(e.g. Playwright) to screenshot `assets/img/favicon.svg` at the required sizes.

## Deployment

This repository is a GitHub Pages user site — anything pushed to `main` is served directly at
`https://mkrishna-gs.github.io`.
