# Hein's Kitchen — Website

Website for **Hein's Kitchen**, a South African family fudge business making handmade traditional fudge and ribboned gift collections since 1997.

Built with **React 19 + Vite + TypeScript**, using `react-router-dom` for clean URLs, `lucide-react` for icons, and hand-written CSS (no UI framework).

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

```bash
npm run build     # type-check + production build into dist/
npm run preview   # preview the production build
npm run lint      # ESLint
```

## Pages

| Route | Description |
| --- | --- |
| `/` | Home — hero, trust bar, best sellers, family tradition band, FAQ |
| `/shop` | Full product catalogue with category sidebar filters and sorting (`?filter=`, `?sort=`) |
| `/product/:slug` | Product detail — size switcher for fudge boxes, jam/rusk choices for the Homemade Collection, quantity, Add to Cart / Buy Now |
| `/our-story` | Brand story, values and call to action |
| `/contact` | Contact details, WhatsApp link and message form |
| `/search` | Full search page (`?q=`) with category chips |
| `/cart` | Cart page with quantities, delivery progress and totals |
| `/checkout` | Delivery-details form and order summary |
| `*` | Friendly 404 page |

## How ordering works today

There is **no payment gateway yet** and no customer accounts, database or login. Checkout validates the delivery details, prepares a complete order summary, opens WhatsApp (`wa.me/27824093020`) with the order pre-filled and offers a "Send on WhatsApp" / "Send by Email" panel. The team then confirms stock, payment and delivery personally.

The contact form works the same way: it validates, opens the visitor's email app addressed to the shop, and offers a WhatsApp fallback.

When online card payments are added later, the checkout's "prepare order" step can be swapped for the payment provider's flow.

## Products & pricing

All product names, prices and "includes" copy come from the supplied design reference:

- **Fudge Boxes** (sizes are switchable on the product page): 10 Packet Box — R230, 20 Packet Box — R440, 30 Packet Box — R625
- **Gift Boxes**: The Cookie Collection — R325, The Homemade Collection — R375, The Sweet-Treat Collection — R345
- **Delivery**: flat R65 courier fee; free on orders of R750 or more (`DELIVERY_FEE` and `FREE_DELIVERY_THRESHOLD` in `src/data/products.ts`)

Contact details: `heinskitchen@gmail.com`, Hein `+27 (0) 82 409 3020`, Tanya `+27 (0) 72 621 4748`, Mon–Fri 8:00–18:00.

## Project structure

```
src/
  App.tsx               Routes
  main.tsx              Entry point (imports styles)
  data/products.ts      Catalogue, option groups, pricing, search helpers
  lib/                  Formatting/contact helpers and hooks
  context/              Cart (localStorage) and UI (drawers/overlays) state
  components/           Header, Footer, CartDrawer, SearchOverlay, cards, etc.
  pages/                One component per route
  styles/
    tokens.css          Design tokens, reset, buttons, chips, form fields
    layout.css          Header, navigation, footer, breadcrumbs, banner, overlays
    components.css      Section headings, trust bar, product card, stepper, empty state
    pages.css           Page-specific layouts and responsive rules
public/
  images/               Logo, hero, product, story and decorative assets
  _redirects            SPA fallback for static hosting (Netlify-style)
  robots.txt
```

## Notes for going live

- `public/_redirects` provides the SPA fallback (`/* /index.html 200`) for static hosts that support it. On other hosts, configure an equivalent rewrite so `/shop`, `/product/...`, etc. resolve to `index.html`.
- The contact email uses `heinskitchen@gmail.com` (the design preview had a typo). Update `src/lib/format.ts` if the real address differs.
- Cart contents persist in `localStorage` under `heins-kitchen-cart-v1`.
- Fonts (Playfair Display, Source Sans 3, Dancing Script) load from Google Fonts via `index.html`.
- The project is versioned on GitHub at `benjaminvantonder/heins-kitchen`. No live hosting/deployment has been set up yet.
