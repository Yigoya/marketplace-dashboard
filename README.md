# Marketplace Business Dashboard

Modern React + Vite + Tailwind dashboard wired to your Marketplace backend.

Features

- Auth (Login/Register) using /auth endpoints
- Business selector and editor (verify action)
- Dashboard analytics (product performance, inquiry analytics, profile views)
- Products CRUD (multipart create/update, delete, filters)
- Inquiries (list and quick respond)
- Orders (list and update status)
- Bulk products upload via JSON

Setup

1. Copy .env.local.example to .env.local and adjust:
   - VITE_API_BASE_URL=http://localhost:5000
2. Install deps and run dev server.

Try it

```sh
npm i
npm run dev
```

Notes

- Set your Business ID in the Business page to load analytics and data.
- Token is stored in localStorage; logout clears it.

Auth quick start

- Login credentials provided in the task are prefilled on the login page.

UI theme

- Primary brand color: `#2b78ac`.
- Global CSS helpers are available in `src/index.css`:
   - Buttons: `btn`, `btn-primary`, `btn-outline`, `btn-outline-primary`, `btn-secondary`, `btn-danger`
   - Inputs: `input`, `select`, `label`
   - Surfaces: `card`, tables use `table` styles
- Prefer these helpers for consistent contrast and accessibility (focus rings, disabled states included).
# marketplace-dashboard
