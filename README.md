# GrooveFit

GrooveFit’s dance, fitness, and wellness website, maintained by Novus NYC. Built with Next.js App Router, React, and TypeScript.

## Development

Requires Node.js 22.13 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:4173. Development and production preview servers bind to 127.0.0.1. Use `npm run dev -- --port 4174` for a different port.

## Checks and production

```sh
npm run typecheck
npm run lint
npm run build
npm start
```

`npm test` runs the type, lint, and production build checks. Deploy as a Next.js application. Set `SITE_URL` to the public site origin for social image URLs, or use Vercel’s production-domain environment variable. Build output and local environment files are not tracked.

## Structure

```text
app/
  page.tsx
  layout.tsx
  globals.css
  data.ts
  components/
  classes/page.tsx
  organizations/page.tsx
  our-people/page.tsx
  community/page.tsx
  contact/page.tsx
public/
  assets/
  favicon.svg
next.config.ts
```

Page content and layout render on the server. The mobile menu, scroll reveals, community gallery, and inquiry form use small client components. Fraunces and Instrument Sans are downloaded at build time through Next’s font loader and served with the application.

## Contact behavior

The inquiry form prepares an email to `jannelle@groovefit.com` in the visitor’s email app, with a copy fallback. The visitor reviews and sends the message. There is no email backend, payment processing, or booking inventory.

Photographs and branding originate from GrooveFit’s existing website; no general reuse license is granted here. Confirm current schedules, pricing, instructor details, and certification claims with the client before public launch.
