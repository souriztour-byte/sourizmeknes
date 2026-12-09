# Souriz Meknès

Website for Souriz Meknès, parcel transport between Morocco, France and Spain (both directions, agency drop-off and pick-up). The homepage is one continuous scroll story: a truck leaves the Meknès agency, crosses Tanger Med at night, passes the agencies, drives through Spain and arrives at an agency in France.

Built with Next.js (App Router, TypeScript), CSS Modules, GSAP + ScrollTrigger and Lenis.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000 (redirects to /fr, /en or /ar)
npm run build && npm start
npm run lint
```

## Edit your details

Everything business-specific is in **`src/site.config.ts`**:

- `whatsapp`: number in international format, digits only (e.g. `212612345678`). The quote form (departure, destination, weight) opens WhatsApp with a prefilled message. While it is empty, the buttons scroll to the form and it says the number is coming soon.
- `email`: contact email for the form.
- `url`: the real domain (used for SEO, sitemap and share images). Currently a placeholder.
- `images`: put photos in `public/images/` and set their paths here (`/images/volubilis.jpg`). Empty paths keep the drawn placeholders.

Texts in all three languages live in `src/dictionaries/fr.ts`, `en.ts` and `ar.ts`, including the agency cities. The agency cities, addresses and photos are **placeholders** and are labelled as such on the page.

## How the story works

- `src/components/Story.tsx`: the markup for all six scenes, booking and footer.
- `src/lib/storyMotion.ts`: the scroll animation.
  - **Desktop** (900px and wider): one pinned stage, a single scrubbed GSAP timeline, Lenis smooth scrolling. The truck follows a route function, including the same S-curve that draws the road (`src/components/art/Road.tsx`). Only transform, opacity, clip-path and filter are animated.
  - **Phones**: scenes are stacked with native scrolling, light scroll effects, and a bottom trip bar where the truck drives along as you read.
  - **Reduced motion**: every scene is shown as a still, nothing animates.
- `src/components/art/`: the truck, the Meknès depot, Tanger Med port, the road through Spain, and the arrival street in France, all drawn as SVG.

## SEO

Per-language titles and descriptions, hreflang alternates, Open Graph and Twitter cards, a generated share image (`src/app/[lang]/opengraph-image.tsx`), `robots.txt`, `sitemap.xml`, and LocalBusiness + Service structured data.

## Screenshots

See `docs/screenshots/` for every scene on desktop (FR, AR) and phone (FR).
