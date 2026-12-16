# KwaVonza Hospital Management System

KwaVonza is a static HTML, CSS, and JavaScript prototype for a hospital management system. It keeps one dashboard: the admin overview, where the admin can review patient and appointment records, search them, add linked records, and remove records.

## Project structure

```text
.
├── backend/                         # Empty; no backend is included
├── frontend/
│   ├── public/
│   │   ├── html/                    # Public information and account pages
│   │   └── script/
│   │       └── scripts.js           # Public-page interaction handlers
│   └── dashboard/
│       ├── admin/
│       │   └── overview.html        # The single admin dashboard
│       └── scripts/
│           └── dashboard.js         # Admin dashboard interactions
└── README.md
```

The public hospital pages and account screens remain separate from the dashboard. Existing navigation links have not been changed.

## Dashboard features

- Summary cards for patients, appointments, services, and pending requests.
- Searchable patient and appointment tables.
- A single form for adding a patient and a linked appointment.
- Confirmation dialogs for removing records.
- Responsive layout using Tailwind CSS, Lucide icons, and the Montserrat font, loaded from external CDNs.

## Current implementation status

This is a front-end demonstration only. Dashboard changes are held in the browser page and do not persist. There is no PHP application, MySQL database, authentication, or server-side validation in the repository.

## Running the frontend

Open `frontend/public/html/index.html` or `frontend/dashboard/admin/overview.html` in a browser. For local development, serve the project through a web server rather than relying on `file://` URLs.
