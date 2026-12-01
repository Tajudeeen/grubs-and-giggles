# Project overview

## Purpose

Grubs & Giggles is a customer-facing website preview for a food and catering business in Gwarinpa, Abuja, Nigeria. The current delivery prioritizes the customer-facing experience and keeps all server-side business operations out of scope.

## Experience map

1. A branded intro screen introduces the site on the first visit in a browser session.
2. The homepage introduces the brand and directs visitors to the menu, catering, and contact routes.
3. A sticky scroll-linked editorial story transitions through three food and event moments. Scroll progress drives the image crossfades, gentle scale/position movement, text transitions, and progress indicator. A static three-column layout is used when reduced motion is enabled.
4. The menu lets visitors browse 15 preview products across five categories.
5. A menu detail page shows an individual item and lets a visitor choose a quantity.
6. The cart stores selected items in browser local storage and calculates the subtotal.
7. Checkout is a demonstration screen. It does not send an order or take payment.
8. Catering, about, contact, and FAQ pages provide supporting information.

## Route inventory

| Route | Responsibility |
| --- | --- |
| `/` | Brand landing page |
| `/menu` | Catalogue, category filters, menu cards |
| `/menu/[slug]` | Dynamic menu item detail |
| `/cart` | Local cart review and quantity changes |
| `/checkout` | Non-transactional checkout preview |
| `/catering` | Catering introduction and contact CTA |
| `/about` | Temporary brand story |
| `/contact` | Contact channels and non-submitting form preview |
| `/faq` | Website and business information FAQs |

## Application architecture

### App Router

The route tree lives under `src/app`. Shared document metadata and global styles are configured in `src/app/layout.tsx` and `src/app/globals.css`.

### Shared components

- `SiteHeader`: primary navigation, cart shortcut, contact CTA, responsive mobile menu.
- `SiteFooter`: site navigation and business contact/social links.
- `IntroScreen`: session-scoped branded intro animation.
- `InnerPage`: shared shell for interior content pages.
- `MenuItemActions`: quantity selection and add-to-cart behavior.

### Menu data

`src/lib/menu-items.ts` is the single source of truth for menu preview entries. Each entry has a slug, name, category, description, price, and image. The detail route uses `generateStaticParams` to create the known item paths and calls `notFound()` for unknown slugs.

### Cart data

`src/lib/cart.ts` defines the cart item shape and local storage operations. The storage key is `gg-cart`. Reads are validated before use. Writes return a boolean so the UI can show a storage error. The cart is not shared across browsers or devices.

## Visual system

- Primary background: warm cream `#fff9f1`
- Primary ink: dark brown `#211c18`
- Accent: orange `#e97832`
- Supporting type: DM Sans and Playfair Display
- Motion: Framer Motion
- Icons: Lucide React

The visual direction uses warm food photography, editorial serif headlines, restrained borders, image hover zoom, entrance reveals, and a dark footer. Animation should remain purposeful and should respect reduced-motion preferences.

## Data and trust boundaries

The website is currently a frontend-only preview.

| Capability | Current implementation |
| --- | --- |
| Menu catalogue | Static TypeScript data |
| Cart | Browser local storage |
| Checkout | UI demonstration, no order submission |
| Payment | Not implemented |
| Contact form | UI demonstration, no message submission |
| Customer accounts | Not implemented |
| Database | Not configured |
| Inventory | Not implemented |
| Admin/content editor | Not implemented |
| Notifications | Not implemented |

Do not describe the current cart as an order system. Do not imply that checkout completed a purchase. Do not tell customers that a contact form message was sent.

## External services and assets

- Vercel hosts the production preview.
- Unsplash provides temporary stock photography.
- Instagram CDN URLs are used for selected public business images.
- WhatsApp, email, Instagram, and Facebook are external contact destinations.

Instagram CDN URLs may expire, be geo-restricted, or reject hotlinking. Prefer owner-approved image files stored in the repository's `public/` directory for a stable launch.

## Configuration

No runtime environment variable is required for the current static frontend. `NEXT_PUBLIC_SITE_URL` is optional and is used to set the metadata base URL. The default metadata base is the Vercel site URL.

## Maintenance principles

- Keep menu data centralized in `src/lib/menu-items.ts`.
- Keep cart validation and storage behavior in `src/lib/cart.ts`.
- Preserve accessible labels on icon-only controls.
- Test keyboard focus and mobile navigation after header changes.
- Keep demo disclaimers until real backend behavior exists.
- Confirm all business facts with the owner before launch.
