# Pure Crafted SDN BHD

Luxury wine, beverage and curated-products storefront for retail customers and trade partners.

## Stack
- Next.js App Router
- TypeScript
- Tailwind CSS
- Prepared for Supabase authentication/database and Stripe Checkout integration

## Run locally
```bash
npm install
npm run dev
```

## Environment variables (add when integrations are configured)
```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
STRIPE_SECRET_KEY=
NEXT_PUBLIC_SITE_URL=
```

The first release includes a responsive brand homepage, curated collection browsing, product cards, trade enquiry pathway and a cart interaction prototype. Payment and account features must be connected to live services before accepting real orders.