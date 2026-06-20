# Shree Brhm Corporation — Website

React + Vite + Tailwind CSS + Framer Motion. Single-page marketing site for
the roller manufacturing & maintenance business, built from the content in
`Website (2).docx` and the workshop's own product photos.

## Run it

```bash
npm install
npm run dev       # local dev server, http://localhost:5173
npm run build     # production build -> dist/
npm run preview   # serve the production build locally
```

Requires Node 18+.

## Stack

- **React 18 + Vite** — build tooling
- **Tailwind CSS** — utility styling, custom theme in `tailwind.config.js`
- **Framer Motion** — scroll reveals, page-load sequence, count-up stats,
  the draggable gallery, tab/accordion transitions
- **Lenis** — smooth-scroll
- **lucide-react** — icons

No backend. The enquiry form (`src/components/EnquiryForm.jsx`) currently
simulates a submit — wire the `submit()` function up to your form endpoint
of choice (Formspree, a serverless function, your own API, etc.) before
going live.

## Editing content

Almost all copy, product/service/industry lists, stats and contact details
live in **`src/data/content.js`**. Edit that file and the whole site updates
— you generally won't need to touch component files just to change text.

## Editing design

Color, type and motion tokens are in `tailwind.config.js` (`ink`, `surface`,
`paper`, `rust`, `steel`, `chrome` colors; `display`/`body`/`mono` fonts).
The recurring "dimension line" blueprint motif (the tick-marked rule with a
centered mono label used as section eyebrows throughout) lives in
`src/components/DimensionLine.jsx` and `src/index.css` — it's pulled
straight from the AutoCAD roller drawing in the workshop photos
(`public/images/cad-press-section-roll.webp`), shown in the "Shop capacity"
section.

## Images

All photos are the workshop's own (from the uploaded WhatsApp images),
resized, compressed to WebP, and with camera-watermark corners cleaned up,
in `public/images/`. Swap any file in there (keep the same filename, or
update the path in `content.js` / the relevant component) to replace a
photo.

## Deploying

Static output — `npm run build` produces `dist/`, deployable as-is to
Vercel, Netlify, GitHub Pages, S3/CloudFront, or any static host.
