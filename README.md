# Albion Coachways — UK Bus & Coach Rental Platform (GUI)

A client-side React + Vite + Tailwind CSS v4 user interface for a UK bus and coach rental platform serving customers across the United Kingdom, Europe, and the United States.

## Key Capabilities

- **Homepage (`/`)**: Hero booking search bar, fleet overview, featured services, popular UK destinations, process walkthrough, FAQs, and SEO footer.
- **Bus Rental Services (`/services` & `/services/:slug`)**: 10 dedicated service pages (`coach-hire`, `minibus-hire`, `bus-hire`, `airport-transfers`, `corporate-transport`, `school-trips`, `wedding-transport`, `private-group-tours`, `sightseeing-tours`, `event-transportation`).
- **UK Destinations (`/destinations` & `/destinations/:slug`)**: 15 UK city landing pages (London, Manchester, Birmingham, Liverpool, Leeds, Bristol, Edinburgh, Glasgow, Oxford, Cambridge, Brighton, Nottingham, Newcastle, Cardiff, York) with attractions, popular routes, FAQs, and Google Maps city pins.
- **Interactive Quotation & Booking GUI (`/book`)**: Multi-step itinerary form with Google Places Autocomplete (New), live Google Routes API map + distance/duration preview, Zod client-side validation, duplicate-submission prevention, local reference generation (`ACW-YYYY-XXXXX`), and status lookup.
- **About (`/about`), Contact (`/contact`), FAQ (`/faq`)**: Company overview, interactive enquiry form, and searchable FAQ directory.
- **Operations GUI Console (`/admin`)**: Browser-persisted interface (`localStorage`) to inspect and update booking requests, customer enquiries, destinations, services, FAQs, and site copy.

---

## Local Development & Vercel Deployment

### Scripts

```bash
# Install dependencies
bun install

# Start Vite dev server on port 3000
bun run dev

# Validate React JS/JSX syntax
bun run lint

# Build production static bundle into ./dist
bun run build
```

### Deploying to Vercel

- **Framework Preset**: Vite
- **Build Command**: `bun run build`
- **Output Directory**: `dist`
- **Node.js Version**: `22.x`
- **Environment Variable (Optional)**: Set `VITE_GOOGLE_MAPS_API_KEY` for interactive Maps, Places Autocomplete, and Route previews. Restrict the key to your Vercel HTTP referrers and enable Maps JavaScript API, Places API (New), and Routes API.
- `vercel.json` is preconfigured with SPA rewrites so all routes resolve cleanly.
