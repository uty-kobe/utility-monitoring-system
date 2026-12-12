# Utility Monitoring System - Stage 3.6

## Objective
Refine the existing Overview UI while keeping the current visual identity and Supabase connection. Code is separated into correlated modules.

## Structure
- `assets/js/app.js`: application entry point and orchestration.
- `assets/js/core/navigation.js`: sidebar and page navigation.
- `assets/js/core/date-filter.js`: date filter defaults and Today action.
- `assets/js/services/supabase-client.js`: shared Supabase client and data access service.
- `assets/js/modules/overview.js`: Overview KPI behavior.
- `assets/js/config/supabase-config.js`: public URL and publishable key configuration.
- `assets/css/style.css`: existing base stylesheet.
- `assets/css/overview.css`: Overview refinement layer.

## Deployment
Upload the contents of this package to the repository root, preserving the directory structure. Do not upload the outer ZIP folder as a nested folder.

## Important
1. `index.html` now loads `assets/js/app.js` as an ES module.
2. `index.html` loads `assets/css/overview.css` after `style.css`.
3. The public Publishable Key is intended for frontend use. Never place a `service_role` or secret key in this repository.
4. Overview currently reads only the active asset count from `master_aset`. Other KPI values remain placeholders until their source tables and calculation rules are verified.
5. The public RLS policy must only expose fields/data approved for public viewing. Keep RLS enabled.
