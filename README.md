# chadharmer.com

Chad Harmer's professional site: product strategy, business transformation and
applied AI, shown through five product experiences and their case studies.

## Stack

- Next.js 16 (App Router, React 19), fully static
- Plain CSS design system in `src/app/globals.css` (no CSS framework)
- Schibsted Grotesk and Source Serif 4 through `next/font/google`
- Vercel Analytics

## Structure

```
src/
  app/
    layout.tsx            Fonts, metadata, header and footer
    page.tsx              Homepage
    work/page.tsx         Work index
    work/[slug]/page.tsx  Case studies (statically generated)
    opengraph-image.png   Social image (and twitter-image.png)
    sitemap.ts, robots.ts
  components/
    Home.tsx              Homepage sections
    CaseStudy.tsx         Case study template
    Diagrams.tsx          VeraTeach, Ryger and Grocery Sidekick diagrams
    Shot.tsx              Framed, optimized product screenshot
  lib/
    site.ts               Homepage and site copy
    case-studies.ts       Case study copy
    images.ts             Every product image, with size and alt text
public/work/              Product screenshots (demo or seeded data only)
```

Copy lives in `src/lib`; edit it there without touching layout or styling.
Figures are traced in a private claims reference kept outside this repository.
Change a number only alongside that reference.

## Develop

```bash
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
npm run lint
```

## Deploy

Vercel, through the connected Git repository. Branches get preview deployments;
`main` deploys to production.
