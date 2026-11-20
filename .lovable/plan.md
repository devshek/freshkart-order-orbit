# FreshKart delivery platform

## Build
- Replace the template home page with a polished, mobile-first FreshKart storefront, using a forest-green and lime palette, curated food photography, product categories, and realistic sample products.
- Add working product browsing, cart, guest checkout, confirmation, and order tracking. Persist cart and locally placed demo orders in browser storage.
- Add distinct admin and delivery sign-in screens and responsive mock dashboards, with separate demo access and frontend-only role gates.
- Keep mock data and API-ready service interfaces separate from page presentation; do not add Cloud, a database, or a separate backend.
- Add separate routes, app-specific page metadata, and focused tests for cart/order behavior; validate the main guest purchase and dashboard access flows.

## Technical details
- Preserve TanStack Start file-based routing and existing shadcn controls; define the visual system in `src/styles.css`.
- Use localStorage only for the requested frontend prototype (cart, demo orders, and demo portal session); keep mock services swappable for a future REST API.
- Record the initial app structure in `AGENTS.md` and maintain a lean root `roadmap.md` until implementation is complete.
