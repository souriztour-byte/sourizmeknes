# Sourizmeknes

Website for Sourizmeknes, private tours from Meknes, Morocco. The homepage is one continuous scroll story: a vintage 4x4 leaves Bab Mansour, drives through the medina, past the tours, along the olive-hill road and arrives at Volubilis.

Built with Next.js (App Router, TypeScript), CSS Modules, GSAP + ScrollTrigger and Lenis.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000 (redirects to /en, /fr or /ar)
npm run build && npm start
npm run lint
```

## Edit your details

Everything business-specific is in **`src/site.config.ts`**:

- `whatsapp`: number in international format, digits only (e.g. `212612345678`). While it is empty, the "Book on WhatsApp" buttons scroll to the booking form.
- `email`: contact email for the form.
- `url`: the real domain (used for SEO, sitemap and share images). Currently a placeholder.
- `images`: put photos in `public/images/` and set their paths here (`/images/volubilis.jpg`). Empty paths keep the drawn placeholders.

Texts in all three languages live in `src/dictionaries/en.ts`, `fr.ts` and `ar.ts`. Tour durations, prices and the "Why us" texts are **placeholders** and are labelled as such on the page.

## How the story works

- `src/components/Story.tsx`: the markup for all six scenes, booking and footer.
- `src/lib/storyMotion.ts`: the scroll animation.
  - **Desktop** (900px and wider): one pinned stage, a single scrubbed GSAP timeline, Lenis smooth scrolling. The 4x4 follows a route function, including the same S-curve that draws the road (`src/components/art/Road.tsx`). Only transform, opacity, clip-path and filter are animated.
  - **Phones**: scenes are stacked with native scrolling, light scroll effects, and a bottom trip bar where the 4x4 drives along as you read.
  - **Reduced motion**: every scene is shown as a still, nothing animates.
- `src/components/art/`: the 4x4, Bab Mansour, the medina, the road and hills, and Volubilis, all drawn as SVG.

## SEO

Per-language titles and descriptions, hreflang alternates, Open Graph and Twitter cards, a generated share image (`src/app/[lang]/opengraph-image.tsx`), `robots.txt`, `sitemap.xml`, and TravelAgency + TouristTrip structured data (no prices are published until real ones are set).

## Screenshots

See `docs/screenshots/` for every scene on desktop (EN, FR, AR) and phone (EN, AR).
