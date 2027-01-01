# Creator Studio

Mobile-first personal Instagram creator workspace, optimized for iPhone and iPad.

## Included in the free MVP

- Home dashboard
- Instagram metrics and engagement-rate calculator
- Reels editing brief builder
- Carousel outline builder and preview
- Trial Reels hook comparison
- Script library
- Comment-response drafts
- Content calendar
- Footage catalogue
- Brand voice and content guidelines
- Editing-style library
- JSON backup and restore
- Progressive Web App manifest and offline cache

## Data and privacy

Version 1.0 stores workspace data in the browser's local storage on the device. It does not send data to a backend. Use the export/import controls to move a backup between devices. Cloud sync is not included in this MVP.

The app does not connect to Instagram or publish content automatically. Instagram API integration, automated editing, transcription, and cross-device sync are not included.

## Deploy

The repository includes a GitHub Actions workflow at `.github/workflows/pages.yml`. In repository Settings → Pages, set Build and deployment → Source to GitHub Actions. A push to `main` then builds and deploys the static app.

## Run locally

Open `index.html` through a local static web server. Service-worker offline caching requires HTTPS or localhost.