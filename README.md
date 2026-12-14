# Pure Crafted SDN BHD

Luxury wine, beverage and curated-products storefront for retail customers and trade partners.

## Stack
- Next.js App Router
- React
- TypeScript
- Custom responsive CSS
- Prepared for Supabase authentication/database and Stripe Checkout integration

## First release
- Luxury responsive homepage
- Collection previews and featured selections
- Enquiry bag prototype
- Trade partner enquiry pathway
- Contact section

The enquiry bag and contact form are currently front-end prototypes. They do not yet submit orders, send emails, reserve stock or process payments.

## Run locally
```bash
npm install
npm run dev
```

## Planned integrations
- Supabase: product catalogue, customer accounts, trade accounts and order records
- Stripe: secure payment checkout
- Email provider: contact and trade enquiry notifications

Add credentials only when each integration is configured:
```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
STRIPE_SECRET_KEY=
NEXT_PUBLIC_SITE_URL=
```

Deploy through Vercel after importing this GitHub repository.
