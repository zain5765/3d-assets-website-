# ATLAS

Premium game-ready 3D model marketplace.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- React Three Fiber + Three.js
- Motion
- Lucide React
- Polar Checkout

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checkout

**Buy now** sends that product straight to Polar. The cart still batches multiple items.

Without Polar keys, local and preview checkouts can run in **demo mode** if `CHECKOUT_DEMO_SECRET` is set in `.env.local`. Demo checkout is blocked in production.

To accept real payments:

1. Add `POLAR_ACCESS_TOKEN` and `POLAR_WEBHOOK_SECRET` to `.env.local` and to the Vercel project
2. Set `NEXT_PUBLIC_SITE_URL` to `https://3d-assets-unique.vercel.app`
3. In Polar, set the webhook URL to `https://3d-assets-unique.vercel.app/api/webhooks/polar` (format: Raw, event: `order.paid`)
4. Redeploy

After payment, buyers land on `/checkout/success` with per-asset download links.

Paid packs (GLB, FBX, OBJ, BLEND) live in `private/catalog/<slug>/`, not in `public/`. They are not served as static URLs. `/api/download` streams a format only after a verified purchase.

Preview GLBs in `public/models` and compressed listings in `public/models/previews` are publicly fetchable (the 3D viewer needs them). Paid source packs stay in `private/catalog`. Do not put paid source packs in `public/`.

The Desktop “Emerald Whisker Mage” files are copied locally into `private/catalog/emerald-whisker-mage/`. Those binaries are gitignored (the `.blend` is over GitHub’s 100MB limit). Keep them on the machine that runs the shop.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm start` — production server
- `npm run lint` — ESLint
