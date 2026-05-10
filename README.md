# Urban Yogi

Headless Shopify storefront for **Urban Yogi** — wellness gear for the city (yoga, recovery, mindfulness, athleisure).

**Status:** Functional scaffold. Visual design is in progress via [claude.ai/design](https://claude.ai/design) and will replace placeholder components when ready.

## Stack

- **Next.js 16** (App Router, React 19, React Compiler)
- **Tailwind CSS v4**
- **TypeScript**
- **Shopify Storefront API** (2026-04) — products, cart, checkout
- **Vercel** — hosting + DNS

Forked from `cucryptos/posted-hawaii` and rebranded.

## Local development

```bash
npm install
cp .env.example .env.local
# fill in NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN + NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN
npm run dev
```

Open http://localhost:3000.

## Environment variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN` | Shopify shop subdomain — e.g. `farzab-yd.myshopify.com` |
| `NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN` | Storefront API public access token |
| `NEXT_PUBLIC_SITE_URL` | Production URL — e.g. `https://urbanyogi.co` |

## Architecture

- **Header** (`components/layout/Navbar.tsx`) — Shop / Journal / About + cart count
- **Cart** (`components/cart/CartProvider.tsx`) — context + localStorage persistence, Shopify Storefront API
- **Shop** (`app/shop/page.tsx`) — server-rendered grid pulled from Storefront API
- **PDP** (`app/shop/[slug]/page.tsx`) — product detail with size/color selectors
- **Cart page** (`app/cart/page.tsx`) — line items + checkout button (redirects to `cart.checkoutUrl`)
- **Journal** (`app/journal/`) — placeholder editorial

## What's placeholder vs real

**Real:**
- Shopify product catalog ingestion (empty until SKUs are published)
- Cart create/add/update/remove via Storefront API
- Checkout redirect to Shopify-hosted checkout
- DNS / SSL

**Placeholder (replaced by design output):**
- Hero copy, photography, type, motion, color palette
- Logo lockup
- Lifestyle imagery (still shows reference shots from posted-hawaii fork)
- Empty/error/loading states

## Adding products

Managed in Shopify Admin (`admin.shopify.com/store/farzab-yd`). 10 starter wellness SKUs were seeded via `~/Dropship-Master/scripts/seed_urban_yogi_catalog.py`. Set status to ACTIVE for Storefront API to surface them.

## License

Private. © 2026 Urban Yogi.
