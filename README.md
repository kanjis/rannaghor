# Rannaghor Restaurant Website

A cost-effective restaurant website with online ordering, CMS for non-technical staff, and SEO optimization.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Setup (One-Time)

### 1. Sanity CMS (for menu, hours, photos)

1. Go to [sanity.io/manage](https://sanity.io/manage) and create a project
2. Copy your **Project ID**
3. Create `.env.local`:
   ```
   NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
   NEXT_PUBLIC_SANITY_DATASET=production
   ```
4. Visit [http://localhost:3000/studio](http://localhost:3000/studio) to add content
5. Create documents: **Site Settings**, **Business Hours**, **Menu Item**, **Gallery Image**

### 2. Deploy to Vercel (free)

1. Push to GitHub
2. Import at [vercel.com](https://vercel.com)
3. Add env vars: `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`
4. Connect your domain

### 3. Google Business Profile (for Maps & Search)

1. Claim your listing at [business.google.com](https://business.google.com)
2. Use the exact same Name, Address, Phone on your website
3. Add your website URL and ordering link
4. Post weekly updates and respond to reviews

## Staff Guide: Updating Content

- **Menu**: Go to `/studio` → Menu Item → Add/Edit items, prices, images
- **Hours**: `/studio` → Business Hours → Update daily
- **Photos**: `/studio` → Gallery Image → Upload new images
- **Announcements**: `/studio` → Site Settings → Edit "Announcement" for daily specials

## Project Structure

```
src/
├── app/           # Pages (home, menu, contact, order, studio)
├── sanity/       # Sanity client, queries, types
├── lib/          # Utilities (image URL builder)
sanity/
└── schemaTypes/  # CMS schema (menuItem, hours, siteSettings, gallery)
```

## Tech Stack

- **Next.js 16** – React framework
- **Sanity** – Headless CMS (free tier)
- **Tailwind CSS** – Styling
- **Vercel** – Hosting (free tier)

## Online Ordering & Payments

- **Cart**: Add items from `/order`, view cart at `/order/cart`
- **Checkout**: Stripe Checkout (add `STRIPE_SECRET_KEY` to env)
- **Order emails**: Resend sends new orders to `ORDER_NOTIFICATION_EMAIL`

### Stripe Webhook

1. Install Stripe CLI: `brew install stripe/stripe-cli/stripe`
2. Login: `stripe login`
3. Forward webhooks: `stripe listen --forward-to localhost:3000/api/webhooks/stripe`
4. Copy the webhook signing secret to `STRIPE_WEBHOOK_SECRET`

### Google Business Profile

See [docs/GOOGLE_BUSINESS_SETUP.md](docs/GOOGLE_BUSINESS_SETUP.md) for local SEO setup.
