# Utility Monitoring System — Stage 3.2

UI/UX refinement based on the supplied CI Dashboard reference.

## Design changes
- Fixed translucent topbar with hamburger menu.
- Off-canvas dark sidebar with grouped navigation.
- Indigo primary color and soft neutral background.
- Date range filter bar and Today reset control.
- Section title accent, KPI cards, status table, chart placeholders.
- Responsive layout for tablet and mobile.

## Files
- `index.html`
- `assets/css/style.css`
- `assets/js/app.js`

## Run locally
Open `index.html` in a browser.

## GitHub update
Upload the extracted contents to the root of the existing repository and replace the prior `index.html`, `README.md`, and `assets/css/style.css`, `assets/js/app.js`.

## Current limitations
- Date inputs are UI controls only; they do not filter database records yet.
- No Supabase connection is included.
- KPI values and chart data remain placeholders until verified data integration.
- Navigation is scaffolded; detailed module pages are implemented in later stages.
