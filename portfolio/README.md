# Wonjin Park — FDE-oriented portfolio

A statically generated, trilingual portfolio for a cloud engineer building toward Forward Deployed Engineering. Japanese is the default language, with Korean and English versions available.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`; the root redirects to `/ja`.

## Quality checks

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
```

The content validator rejects missing translations, duplicate slugs, invalid external links, and accidental source links for private or sanitized projects.

## Deployment

Set the Vercel project root directory to `portfolio` and define `NEXT_PUBLIC_SITE_URL` with the production origin so canonical, Open Graph, sitemap, and `hreflang` URLs point to the live site.

The public resume is a metadata-scrubbed PDF. Professional and private work is intentionally described with sanitized architecture and no internal identifiers, screenshots, or source links.
