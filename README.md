# Aerodrone Website

Static website pages are in the project root. Shared styles and browser scripts are also kept there.

## Project layout

```text
.
├── assets/
│   ├── images/
│   │   ├── brand/       # Logos and brand artwork
│   │   ├── drones/      # Drone photos and posters
│   │   ├── equipment/   # Controller and accessory photos
│   │   ├── reference/   # Original uploads and unused reference photos
│   │   └── site/        # Service and company photos
│   ├── models/          # 3D GLB files
│   └── videos/
│       ├── drones/      # T50, T70, and T100 clips
│       └── field-footage/ # Other original video clips
├── index.html
├── drones.html
├── services.html
├── contact.html
├── styles.css
└── server.js
```

The original `assets/videos/field-footage/field-footage-01.mov` is kept locally but excluded from Git because it is over GitHub's standard 100 MB per-file limit. It is not used by the website.

## Run locally

From this folder, run `node server.js`, then open <http://localhost:8000/>. Keep the server terminal running while viewing the site.

GitHub Pages deployment is configured in `.github/workflows/deploy-pages.yml`. After pushing to the repository's `main` or `master` branch, set the repository's Pages publishing source to **GitHub Actions**.
