# KwaVonza Hospital Management System

KwaVonza is a hospital management system with public pages, an admin overview, PHP API endpoints, and a MySQL database.

## Project structure

```text
.
├── admin/
│   ├── html/overview.html           # Admin overview
│   └── scripts/dashboard.js         # Admin interactions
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

## Dashboard features

- Summary cards for patients, appointments, services, and pending requests.
- Searchable patient and appointment tables.
- A single form for adding a patient and a linked appointment.
- Confirmation dialogs for removing records.
- Responsive layout using Tailwind CSS, Lucide icons, and the Montserrat font, loaded from external CDNs.

## Current implementation status

The admin overview is a browser-side demonstration; its displayed changes do not persist. The API endpoints use PHP and MySQL for public account and appointment operations.

## Running the frontend

Serve the project through a PHP-enabled web server (such as XAMPP) and open `public/html/index.html` or `admin/html/overview.html`. Configure the database environment variables for the API endpoints. Opening pages through `file://` is not supported.
