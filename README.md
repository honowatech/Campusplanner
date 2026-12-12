# CampusTrack Planner

Web application for school schedule planning (timetables, teachers, classes, rooms and
academic resources). CampusTrack Planner is being built as a **multi-tenant SaaS** — one
database, with subscription packs, per-school SMS and payments, and a persistent demo
tenant.

The project is split into two independent Git repositories:

| Repository | Path | Stack | Deployed at |
|---|---|---|---|
| **API** | [`planner-api.campustrack.cm`](planner-api.campustrack.cm) | Laravel 12 + Sanctum 4 (PHP 8.2) | `https://planner-api.campustrack.cm` |
| **Frontend** | [`planner.campustrack.cm`](planner.campustrack.cm) | React 19 + Vite 6 (Node 20) | `https://planner.campustrack.cm` |

---

## Features

- Academic resources: departments, courses, teachers, classes, students and rooms.
- Schedule planning (emploi du temps) with room and teacher blocking/unavailability.
- Role-based access control (`super-admin`, `administrateur`, `responsable-departement`,
  `personnel-administratif`, `professeur`, `etudiant`).
- Admin dashboard with cached statistics.
- **Self-service school onboarding** — any school creates its space at `/signup`
  (school + admin account, signed in immediately, free trial), picks a plan, pays by mobile
  money and gets the plan activated automatically: no super-admin action at any step.
- Individual account registration (staff or student of an existing school) with approval
  workflow: the applicant enters the **school code** (the school's slug, shown to its
  administrators on the *Users* page) and the account is attached to that school only.
- Strict isolation between schools: every account other than the super-admin belongs to a
  school; `exists` and `unique` validation rules only see the current school's records
  (codes such as `INFO` or `A101` can be reused by every school).
- **Password reset** for every account (super-admin and school users): *Forgot password?* on
  the sign-in page, link sent by email to the SPA (`FRONTEND_URL`), valid 60 minutes, other
  sessions closed after the change. The super-admin sets the sending account (SMTP server,
  sender address, default `admin@focusrent.cm`) in *Admin console → Emails* and tests it from
  there (connection + test email).
- AI-assisted scheduling via a server-side Gemini proxy (the API key never reaches the browser).
- Multi-tenancy, subscription packs, Nexah SMS and MamoniPay (PayMe) payments. The amount and
  the billing period always come from the chosen plan (server side); a PayMe confirmation for
  a lower amount never activates the plan.
- Public demo tenant (`/api/demo-login`): visitors can explore and edit teaching resources,
  but cannot delete, change accounts, roles, permissions or settings, nor use paid services
  (AI, SMS).
- **PayMe (MamoniPay) payments** — aligned on the real Partner API contract
  ([docs/FEUILLE_DE_ROUTE_PAYME.md](docs/FEUILLE_DE_ROUTE_PAYME.md) §§ 1–5): active
  verification (the billing page polls, the scheduler reconciles every minute), expiry,
  cancellation, recovery of late validations, connection test in the super-admin console.
  The `payme:doctor` command (§ 6) is not implemented yet. Audit:
  [docs/AUDIT_PAYME_2026-10-14.md](docs/AUDIT_PAYME_2026-10-14.md).

---

## Tech stack

**API** — Laravel 12, PHP 8.2 (production) / 8.3 (CI, dev tools), Laravel Sanctum (SPA session cookies),
`spatie/laravel-permission`, `nwidart/laravel-modules` (module `Planning`), MySQL 8.

**Frontend** — React 19, TypeScript, Vite 6, TanStack Router + Query, axios, Tailwind CSS 4,
shadcn/ui (Radix UI), Recharts.

---

## Repository structure

```
campustrack planner/
├── planner-api.campustrack.cm/   # Laravel API (planner-api.campustrack.cm)
│   ├── Modules/Planning/         # nwidart module for scheduling
│   ├── app/                      # controllers, models, middleware
│   ├── routes/                   # api.php + web.php
│   └── docs/ + api-docs.md       # API reference
├── planner.campustrack.cm/       # React frontend (planner.campustrack.cm)
│   └── src/                      # routes, components, services, hooks
├── docs/                         # PayMe roadmap and audit
└── README.md
```

---

## Prerequisites

| Tool | Version |
|---|---|
| Node.js | 20 |
| npm | 10+ |
| PHP | 8.2+ (`mbstring`, `openssl`, `pdo`, `pdo_mysql`/`pdo_sqlite`, `intl`, `fileinfo`) |
| Composer | 2.x |
| Database | MySQL 8 (production) or SQLite (local trial) |

---

## Local development

### 1. API

```bash
cd planner-api.campustrack.cm

composer install
cp .env.example .env
php artisan key:generate

# SQLite by default. For MySQL, set the DB_* values in .env first.
touch database/database.sqlite

php artisan migrate
php artisan module:migrate
php artisan db:seed          # departments, roles/permissions, demo data
php artisan module:seed Planning

php artisan serve            # http://127.0.0.1:8000
```

### 2. Frontend

```bash
cd planner.campustrack.cm
npm ci
```

Create `.env.local` (git-ignored):

```dotenv
VITE_API_BASE_URL=http://localhost:8000
VITE_APP_NAME="Campus Planner"
```

```bash
npm run dev                  # http://localhost:3000
```

### Demo accounts (after `db:seed`)

| Account | Password | Role |
|---|---|---|
| `admin@focusrent.cm` | `password` | super-admin |
| `admin.<code>@campustrack.com` | `password` | administrateur |
| `prof.<code>@campustrack.com` | `password` | professeur |

`<code>` is a department code: `INFO`, `MATH`, `PHYS`, `LANG`, `ECO`.
These accounts are **local/demo only**. In production, `php artisan db:seed --force` installs
only roles/permissions, the super-admin (password taken from `SUPER_ADMIN_PASSWORD`, otherwise
random and printed once) and the plan catalogue; demo data is skipped unless `SEED_DEMO_DATA=1`.

---

## Authentication

Authentication uses a Laravel Sanctum **`httpOnly` session cookie** — no bearer token is
stored in the browser. This means the frontend and the API must be same-site:

- Locally, use `http://localhost:3000` + `http://localhost:8000`. Mixing `localhost` and
  `127.0.0.1` breaks the cookie.
- In production, both live on subdomains of `campustrack.cm`, and the API sets
  `SESSION_DOMAIN=.campustrack.cm`.

`GET /api/csrf-cookie` is called automatically before the first write; a 419 (expired CSRF
token) is retried once. See
[`planner.campustrack.cm/BUILD_INSTRUCTIONS.md`](planner.campustrack.cm/BUILD_INSTRUCTIONS.md)
for the full session/cookie rules.

---

## Deployment

The frontend is a static bundle and needs the API URL **at build time**
(`VITE_API_BASE_URL`). Deploy the API first, then build the frontend with the final URL.

```bash
# API
cd planner-api.campustrack.cm
composer install --no-dev --optimize-autoloader --no-interaction
php artisan migrate --force
php artisan module:migrate --force
php artisan config:cache && php artisan route:cache && php artisan view:cache

# Frontend
cd planner.campustrack.cm
npm ci
VITE_API_BASE_URL=https://planner-api.campustrack.cm VITE_APP_NAME="Campus Planner" npm run build
```

**Required once for self-service payments:**

1. Cron entry running the Laravel scheduler every minute (PayMe sends no notification:
   pending payments are reconciled by the scheduler, subscriptions expire hourly). No queue
   worker is needed for payments.

   ```
   * * * * * cd /path/to/planner-api.campustrack.cm && php artisan schedule:run >> /dev/null 2>&1
   ```

2. Super-admin console → *PayMe* tab: enter the merchant credentials (API address defaults to
   `https://console-v2.mamonipay.me/api`), save, then **Test the connection**.
3. `php artisan packs:seed` (plans and features) if the catalogue is empty.
4. `FRONTEND_URL` in the API `.env` (e.g. `https://planner.campustrack.cm`): password reset
   links point to it. Then Admin console → *Emails*: SMTP account, save, **Test the connection**.
   The super-admin account is `admin@focusrent.cm` (the migration renames the existing one).

**Production `.env` checklist (API):** `APP_ENV=production`, `APP_DEBUG=false`,
`APP_URL=https://planner-api.campustrack.cm`, `FRONTEND_URL=https://planner.campustrack.cm`,
`SESSION_DOMAIN=.campustrack.cm`, `SESSION_SECURE_COOKIE=true`,
`SANCTUM_STATEFUL_DOMAINS=planner.campustrack.cm`,
`CORS_ALLOWED_ORIGINS=https://planner.campustrack.cm`, `LOG_LEVEL=warning`, MySQL `DB_*`.
On the frontend host, `config.js` must set `apiBaseUrl` to the API address.

**Migration `2026_12_12_000000_scope_unique_codes_per_tenant`** replaces the global unique
indexes on department/room/class/course codes and student/teacher emails and matricules by
per-school indexes (`tenant_id` + column). It is safe to run on existing data; rolling it back
fails if two schools already share a code (the old schema cannot hold that data).

Serve `dist/` as a static SPA (fallback to `index.html`, HTTPS mandatory). Full details,
including environment variables, CORS and background jobs, are in
[`planner.campustrack.cm/BUILD_INSTRUCTIONS.md`](planner.campustrack.cm/BUILD_INSTRUCTIONS.md).

---

## Quality gates (same as CI)

**API**

```bash
vendor/bin/pint --test
php artisan test
```

**Frontend**

```bash
npm run lint
npm run format:check
npx tsc --noEmit
npm run build
```

---
