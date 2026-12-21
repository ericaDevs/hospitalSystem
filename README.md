# KwaVonza Cottage Hospital Limited Management System

This is a hospital management system with public pages, an admin overview, PHP API endpoints, and a MySQL database.

## Project structure

```text
.
├── admin/
│   ├── html/overview.html           # Admin overview
│   └── scripts/dashboard.js         # Admin interactions
|   |___php/                         # Admin endpoints
├── api/                             # PHP API endpoints
├── config/database.php              # Database connection
├── database/hospital.sql            # Database schema
├── images/                          # Shared images
└── public/
    ├── html/                        # Public information and account pages
    └── script/                      # Public-page interaction handlers
```

Public pages and account screens are separate from the admin overview. Database connection values can be supplied through `DB_HOST`, `DB_NAME`, `DB_USER`, and `DB_PASSWORD` environment variables.

For an existing database, run `database/migrations/20261220_fix_patient_status_enum.sql` once to correct the patient status enum and convert legacy `impatient` records to `inpatient`.

For user management, run `database/migrations/20261220_add_user_management.sql` on an existing database. It adjusts the account fields needed by registration and removes the role column if it was added previously.

## Assignment login model

For this educational assignment, anyone can register an account, and any registered account can sign in and access the dashboard and its modules. This intentionally allows the lecturer to create an account and review the database-backed dashboard; it is not a secure production-hospital access policy. The Users API requires a signed-in account, but there are no admin/patient roles or approval checks in this assignment version.

In a real hospital deployment, patient registrations should remain pending until an administrator approves them, and only approved users should be able to sign in to the dashboard, since the separate dashboard for patients will be implemented. Administrators should be able to add and manage other administrator accounts through the dashboard. That approval and administrator-management workflow is not implemented here.

## Dashboard features

- Summary cards for patients, appointments, services, and pending requests.
- Searchable patient and appointment tables.
- A single form for adding a patient and a linked appointment.
- Confirmation dialogs for removing records.
- Responsive layout using Tailwind CSS, Lucide icons, and the Montserrat font, loaded from external CDNs.

## Current implementation status

The admin overview is a browser-side demonstration; its displayed changes do not persist. The admin Users module and public account and appointment endpoints use PHP and MySQL.

## Running the frontend

Serve the project through a PHP-enabled web server (such as XAMPP) and open `public/html/index.html` or `admin/html/overview.html`. Configure the database environment variables for the API endpoints. Opening pages through `file://` is not supported.
