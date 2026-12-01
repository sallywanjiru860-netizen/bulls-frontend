# Boutique storefront

React, TypeScript, and Vite frontend for the boutique API.

Tailwind CSS v4 is integrated through the Vite plugin. Prefer utility classes for reusable layout and responsive styling; keep `Src/Index.css` for the storefront's bespoke visual treatments and animations.

## Run locally

```powershell
cd frontend
npm install
npm run dev
```

Run the API from `backend` in a separate terminal with `npm run dev`. During development, Vite proxies `/api` requests to `http://localhost:4000`. In production, set `VITE_API_BASE_URL` to the backend origin when the API is hosted separately; otherwise the frontend uses its own origin.

## What is connected

- Storefront details, active categories, featured products, search, product detail, cart, and stock-aware checkout.
- Pay-on-delivery, optional M-Pesa prompts when configured, WhatsApp ordering, and order tracking in the checkout browser session.
- Customer order access tokens are kept in `sessionStorage` for tracking in the same browser session.
- Customer pages: Home, Shop, Categories, Cart, Checkout, Track Order, About, Contact, FAQ, Delivery & Returns, Privacy, Terms, and a not-found page.

## Frontend source layout

- `Src/Assets`: reusable brand artwork and local visual fallbacks.
- `Src/Config`: environment-specific API configuration.
- `Src/Api`: shared HTTP client, storefront/catalog/order services, and customer order-session access.
- `Src/Context`: cart persistence and storefront settings state.
- `Src/Types`: shared product, storefront, cart, and customer-order types.
- `Src/Routes`: customer-facing route table.
- `Src/Utils`: shared formatting helpers.
- `Src/Components` and `Src/Pages`: reusable storefront UI and customer routes.

Branding, homepage content, informational page copy, and site imagery are loaded from the backend settings and managed in the separate `admin` app. Product photos can be supplied as HTTPS URLs or uploaded to the backend, where files are stored in MongoDB GridFS.

The boutique should provide and approve its final delivery, returns, privacy, and legal terms before launch.
