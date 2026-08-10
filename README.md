# ATLAS

Premium game-ready 3D model marketplace.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- React Three Fiber + Three.js
- Motion
- Lucide React
- Stripe Checkout (optional)

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checkout

Without Stripe keys, **Checkout** runs in demo mode and still unlocks downloads.

To accept real payments:

1. Add `STRIPE_SECRET_KEY` (and optionally `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`) to `.env.local`
2. Set `NEXT_PUBLIC_SITE_URL` to your deployed URL
3. Restart the dev server

After payment, buyers land on `/checkout/success` with per-asset download links.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm start` — production server
- `npm run lint` — ESLint
