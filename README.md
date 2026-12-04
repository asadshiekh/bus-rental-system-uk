# Albion Coachways — UK Bus & Coach Rental Platform

A full-stack, SEO-oriented bus and coach charter quotation platform serving customers across the United Kingdom, Europe, and the United States.

## Key Capabilities

- **Public Pages & Dynamic SEO Architecture**
  - **Homepage (`/`)**: Hero booking search bar, fleet overview, featured services, popular UK destinations, process walkthrough, transparent placeholder client reviews notice, FAQs, and SEO footer.
  - **Bus Rental Services (`/services` & `/services/:slug`)**: 10 dedicated service pages (`coach-hire`, `minibus-hire`, `bus-hire`, `airport-transfers`, `corporate-transport`, `school-trips`, `wedding-transport`, `private-group-tours`, `sightseeing-tours`, `event-transportation`), each with highlights, FAQs, JSON-LD metadata, and internal links.
  - **UK Destinations (`/destinations` & `/destinations/:slug`)**: 15 dynamic UK city landing pages (London, Manchester, Birmingham, Liverpool, Leeds, Bristol, Edinburgh, Glasgow, Oxford, Cambridge, Brighton, Nottingham, Newcastle, Cardiff, York) featuring city guides, popular routes, interactive Google Maps markers, and FAQs.
  - **Quotation & Booking System (`/book`)**: Comprehensive quotation request workflow with international phone country code selection, journey types (`One-way`, `Return`, `Multi-stop`), stops, luggage/accessibility requirements, Google Places Autocomplete (New), live Google Routes API map + distance/duration estimate, duplicate-submission prevention, honeypot & timing anti-spam checks, unique booking reference generation (`ACW-XXXXXX`), and secure POST booking status lookup.
  - **About (`/about`), Contact (`/contact`), FAQ (`/faq`)**: Company overview, enquiry submission persisted in SQLite, and searchable FAQ directory.
  - **Technical SEO**: Server-side route metadata injection in `server.ts`, `<title>`, OpenGraph/Twitter tags, canonical links, JSON-LD structured data, `/sitemap.xml`, and `/robots.txt`.
- **Operations & Admin Dashboard (`/admin`)**
  - Protected by authenticated Bearer sessions held in memory (`scrypt` salted password hashing + HMAC-SHA256 signed tokens).
  - Manage booking quotation requests (`Pending`, `Under Review`, `Quotation Sent`, `Confirmed`, `Cancelled`, `Completed`) and internal dispatch notes.
  - Manage customer contact enquiries, UK destinations, bus rental services, FAQs, and homepage copy.

---

## Architecture & Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4, `react-router-dom`, `lucide-react`, `@vis.gl/react-google-maps`
- **Backend**: Node.js (`v22+`), Express (`server.ts`), Zod validation
- **Database**: Relational SQLite via Node's built-in `node:sqlite` (`DatabaseSync` with WAL mode & foreign keys)
- **Email Notifications (Optional)**: Resend REST API when `RESEND_API_KEY` is configured

---

## Database Schema Overview

Initialized automatically on server startup in `src/server/db.ts`:

- `bookings`: Quotation requests, contact info, pickup/destination, vehicle type, stops, luggage/special requirements, route distance/duration, status workflow, admin notes, and `submission_hash` for duplicate detection.
- `enquiries`: Contact form submissions (`New`, `Replied`, `Archived`).
- `services`: 10 seeded coach/bus service definitions and SEO metadata.
- `destinations`: 15 seeded UK city landing pages with attractions, routes, coordinates, FAQs, and SEO metadata.
- `faqs`: Structured FAQ entries grouped by category.
- `site_content`: Editable hero/headline/phone/email copy rendered across the storefront.
- `admin_accounts`: Hashed admin credentials (`scrypt`) for `/admin` authentication.

To reset or migrate the SQLite database during development, stop the server and remove `./data/albion_coachways.db*` (or point `DATABASE_PATH` to a fresh file). Schema creation and catalog seeding run idempotently on startup.

---

## Environment Variables

Copy `.env.example` or configure these variables in your runtime secrets panel:

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_GOOGLE_MAPS_API_KEY` | Recommended | Browser API key for Google Maps JavaScript API, Places API (New), and Routes API. Restrict to HTTP referrers and required APIs in production. |
| `APP_URL` | Recommended | Canonical public URL of the deployed application (used for canonical tags and `/sitemap.xml`). |
| `DATABASE_PATH` | Optional | SQLite file path (defaults to `./data/albion_coachways.db`). |
| `ADMIN_PASSCODE` | Optional | Server-side passcode enabling direct Admin login at `/admin`. If omitted, `/admin` presents a one-time setup form on first visit to claim the initial administrator email & password. |
| `ADMIN_TOKEN_SECRET` | Optional | Secret key used to sign HMAC-SHA256 admin session tokens (defaults to an ephemeral per-process secret if unset; set a persistent secret in production). |
| `RESEND_API_KEY` | Optional | Resend API key for customer confirmation and operations alert emails. |
| `RESEND_FROM_EMAIL` | Optional | Sender address when `RESEND_API_KEY` is configured. |
| `ADMIN_NOTIFICATION_EMAIL` | Optional | Dispatch inbox notified on new quotation requests and enquiries. |

---

## Local Development & Production Deployment

### Prerequisites

- Node.js `v22.13+` (for built-in `node:sqlite` and `--experimental-strip-types`)

### Scripts

```bash
# Install dependencies
npm install

# Run full-stack development server (Express + Vite middleware on port 3000)
npm run dev

# Type-check with TypeScript
npm run lint

# Build client production bundle into ./dist
npm run build

# Run production server (serves ./dist + Express APIs on port 3000)
npm start
```

### Deployment Checklist

1. Set `NODE_ENV=production`, `APP_URL`, `ADMIN_TOKEN_SECRET`, and (optionally) `ADMIN_PASSCODE` / `RESEND_API_KEY`.
2. Configure HTTP referrer and API restrictions on `VITE_GOOGLE_MAPS_API_KEY` in Google Cloud Console (Maps JavaScript API, Places API (New), Routes API).
3. Mount persistent storage at `./data` (or configure `DATABASE_PATH`) so SQLite bookings, enquiries, and admin accounts survive container restarts.
4. Run `npm run build` followed by `npm start`.
