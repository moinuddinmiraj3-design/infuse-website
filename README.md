# Infuse Fragrance website

Next.js (App Router) + TypeScript + Tailwind CSS, deployed on Vercel.

## Run locally

    npm install
    npm run dev

Then open http://localhost:3000.

## Folders

- `src/app/` pages (home is `page.tsx`, shared layout is `layout.tsx`)
- `src/components/layout/` header, footer
- `src/components/sections/home/` one file per home page section
- `src/components/ui/` buttons and other small reusable pieces
- `src/config/site.ts` brand name, WhatsApp number, links
- `src/data/products.ts` product catalogue
- `src/lib/` helpers
- `public/images/`, `public/products/` site and product images
