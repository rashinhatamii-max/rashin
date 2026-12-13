# ASTACO — Inspection & Assurance website

Marketing site for ASTACO, an independent industrial inspection, testing and
technical services company. Built as a Vite + React single-page app with React
Router; no backend or database.

## Stack

- Vite 6 + React 18
- React Router 6 (client-side routes, dev server provides SPA fallback)
- Plain CSS design system in `src/styles/` (`base.css` tokens and primitives,
  `layout.css` header/footer/page hero, `components.css` section components)
- Self-hosted webfonts (Inter, Instrument Sans) in `public/fonts`, declared in
  `src/styles/fonts.css` — no external font CDN

## Local development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production bundle in dist/
```

## Sandbox / preview

`docker-compose.base44.yml` runs the Vite dev server from the mounted source on
host port 3000 (`3000:5173`), with dependencies installed at container start and
`node_modules` on a named volume. Start it with:

```bash
docker compose -f docker-compose.base44.yml up -d --build
```

Source edits hot-reload; file watching uses polling because the source is a bind
mount.

### Preview-only overrides

`vite.config.js` extends the dev-server host allowlist with
`.${BASE44_SANDBOX_HOST_DOMAIN}` **only when `BASE44_PREVIEW_MODE === '1'`**, and
the compose file passes `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS` through for
Vite's own allowlist handling. With the flag unset (normal local development),
Vite's default host check applies and nothing is loosened. No application
behaviour, authentication or data handling is gated on the flag.

## Content

- `src/data/services.js` — service library (title, category, summary, scope,
  standards, methods, equipment, industries, image). Drives the home carousel,
  the services filters and the service detail pages.
- `src/data/content.js` — navigation, hero stats, pillars, testimonials, process
  steps, certifications, training courses, laboratory tests, offices, contact
  details.
- `src/data/` changes are plain data edits; no code changes needed to add a
  service (filters and detail routes derive from the list).

Images live in `public/images` and are referenced by absolute path. Photography
is AI-generated for this project except the container terminal photograph used on
the services hero, the home "why" panel and the marine survey card: Trougnouf,
CC BY 4.0, via Wikimedia Commons (credited in the footer).

## Contact form

The contact form validates required fields and shows a confirmation, but it does
**not** submit anywhere — there is no backend. To deliver enquiries, point the
`onSubmit` handler in `src/pages/Contact.jsx` at a form endpoint or email service.

## Verified behaviour

- All routes render: `/`, `/about`, `/services`, `/services/:slug`, `/laboratory`,
  `/certificates`, `/training`, `/contact`, plus a 404 page.
- Service search and every filter combination, sort order and reset.
- Featured carousel: arrow buttons and keyboard arrows scroll the track.
- Sticky filter bar sits directly beneath the fixed header; header turns to a
  frosted ivory bar after scrolling.
- Mobile: hamburger menu, collapsed filter panel, no horizontal overflow at
  mobile, tablet or desktop widths.
