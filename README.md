# KwaVonza Hospital Management System

KwaVonza is a hospital management system project. The repository contains a static HTML/CSS/JavaScript frontend for public hospital information, patient access, and administration. The backend is built by PHP and MySQL.

## Project structure

```text
.
├── backend/                         # Empty; PHP API and MySQL integration are planned
├── frontend/
│   ├── public/
│   │   ├── html/
│   │   │   ├── index.html           # Public landing page
│   │   │   ├── services.html        # Hospital services and service search/filter UI
│   │   │   ├── contacts.html        # Contact information and contact form UI
│   │   │   ├── login.html           # Patient/admin login UI
│   │   │   └── register.html        # Patient registration UI
│   │   └── script/
│   │       └── scripts.js           # Public-page interaction handlers
│   └── dashboard/
│       ├── admin/
│       │   ├── overview.html        # Admin overview, patients and appointments UI
│       │   ├── appointments.html    # Empty placeholder
│       │   ├── patients.html        # Empty placeholder
│       │   ├── services.html        # Empty placeholder
│       │   └── layout.html          # Empty placeholder
│       ├── patients/
│       │   ├── overview.html        # Patient booking and appointment-history UI
│       │   └── layout.html          # Empty placeholder
│       └── scripts/
│           └── dashboard.js         # Dashboard interaction handlers
└── README.md
```

## Frontend features

- Public landing page with hospital information and featured departments.
- Services page with service cards, search, and category filters.
- Contact page with a client-side form confirmation.
- Patient registration and login screens, including a patient/admin role selector.
- Patient dashboard UI for booking and viewing appointments.
- Admin dashboard UI for searching patient and appointment records, adding entries, and removing rows.
- Responsive layouts styled with Tailwind CSS; icons use Lucide and the interface uses the Montserrat font.

Tailwind CSS, Lucide, and Montserrat are currently loaded from external CDNs, so an internet connection is needed to load those assets.

## Current implementation status

The frontend is a prototype and does not persist data. Forms and dashboard actions are currently client-side demonstrations; there are no PHP endpoints, database connection, MySQL schema, authentication, or server-side validation in the repository. The JavaScript files under `frontend/public/script/` and `frontend/dashboard/scripts/` are not currently referenced by the HTML pages, so their interactions will not run until the pages load the appropriate scripts.

Some navigation links also reference older `kwavonza-*` paths that do not match the current file structure. Update those links when wiring the pages together.

## Running the current frontend

You can open `frontend/public/html/index.html` in a browser to inspect the static landing page. For development, serve the project through a local web server rather than relying on `file://` URLs. The PHP backend is not yet runnable because no PHP application or database setup has been added.

## Planned backend

The intended backend stack is:

- PHP for server-side application logic and HTTP endpoints.
- MySQL for persistent storage.
- A PHP database driver such as PDO with prepared statements for database access.

Backend responsibilities will include user registration and login, authorization for patient and administrator roles, service data, appointment booking and management, and contact-form submissions. A database schema, API contract, PHP version, and local setup instructions still need to be defined as backend development begins. Store database credentials outside version control and validate and authorize all requests on the server.

## Suggested next steps

1. Define the MySQL schema and the PHP API routes for users, services, appointments, and contact submissions.
2. Implement secure authentication and role-based authorization.
3. Connect the existing forms and dashboard actions to the API, and load the local JavaScript files from their pages.
4. Fix page links to use the current frontend paths.
5. Add backend configuration and setup instructions once the PHP application and database schema exist.
