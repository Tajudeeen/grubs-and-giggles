# Grubs & Giggles

A responsive, frontend-first website for Grubs & Giggles, a food and catering brand based in Gwarinpa, Abuja, Nigeria.

**Live preview:** https://grubs-and-giggles-deeencodes.vercel.app  
**Repository:** https://github.com/Tajudeeen/grubs-and-giggles

> This repository currently contains a frontend preview. The cart is stored in the visitor's browser. Checkout and contact forms are demonstrations only. No order, message, or payment is submitted or processed.

## What is included

- Animated homepage and branded intro screen.
- Responsive desktop and mobile navigation.
- Menu catalogue with five categories and 15 preview entries.
- Category filtering and individual menu item pages.
- Browser-local cart with quantity controls, item removal, and subtotal calculation.
- Checkout preview with a clear no-order/no-payment notice.
- Catering, about, contact, and FAQ pages.
- WhatsApp, email, Instagram, and Facebook contact links.
- Motion effects with reduced-motion handling, including a scroll-linked editorial food story inspired by the Duo Case reference.
- A sticky scroll sequence with layered food/event photography, crossfading story beats, gentle image movement, and a progress indicator.
- SEO metadata and social Open Graph metadata.

## Technology

- Next.js 15 App Router
- React 19
- TypeScript 5
- Tailwind CSS 4
- Framer Motion 12
- Lucide React icons
- Vercel deployment

There is currently no database, authentication provider, payment gateway, order API, or messaging backend configured.

## Getting started

### Requirements

- Node.js compatible with the installed Next.js 15 release
- npm

### Install and run

```bash
git clone https://github.com/Tajudeeen/grubs-and-giggles.git
cd grubs-and-giggles
npm install
npm run dev
```

Open http://localhost:3000.

### Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Run ESLint |

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Homepage and brand introduction |
| `/menu` | Filterable menu catalogue |
| `/menu/[slug]` | Individual menu item details |
| `/cart` | Browser-local shopping cart |
| `/checkout` | Checkout demonstration only |
| `/catering` | Catering information and enquiry CTA |
| `/about` | Brand story preview |
| `/contact` | Contact details, social links, and form preview |
| `/faq` | Frequently asked questions |

## Project structure

```text
src/
  app/
    about/
    cart/
    catering/
    checkout/
    contact/
    faq/
    menu/
      [slug]/
    globals.css
    layout.tsx
    page.tsx
  components/
    inner-page.tsx
    intro-screen.tsx
    scroll-story.tsx
    menu-item-actions.tsx
    site-footer.tsx
    site-header.tsx
  lib/
    cart.ts
    menu-items.ts
docs/
  CONTENT_AND_LAUNCH_CHECKLIST.md
  FRONTEND_GUIDE.md
  PROJECT_OVERVIEW.md
```

## Content accuracy and approval

The menu currently contains 15 sample entries across Brunch, Mains, Sides, Desserts, and Drinks. Public social posts were used as references for two dishes and their listed prices: Steamed rice, shredded beef sauce & plantain, and Grubs Loaded Fries. Those listings still need owner confirmation for current availability and pricing. Other dishes, descriptions, ingredients, and prices are illustrative preview content.

The site also uses temporary food and event photography for the design preview. Direct Instagram CDN image links can expire or be restricted. Confirm that all imagery is approved for reuse and replace unstable links with locally managed, approved assets before launch.

The about-page story, catering information, FAQs, and other brand copy are preview content where indicated. The owner must approve business claims, menu content, allergen details, operating hours, service areas, and contact information before the site is treated as a live ordering channel.

## Contact details currently displayed

- WhatsApp / phone: +234 916 591 3158
- Email: grubsandgiggles@gmail.com
- Instagram: https://www.instagram.com/grubs_andgiggles/
- Facebook: https://www.facebook.com/p/Grubs-giggles-61591986261587/
- Location reference: Gwarinpa, Abuja, Nigeria

These details were collected from public business listings and profiles for the preview. The business owner should verify them before launch.

## Documentation

- [Frontend implementation guide](docs/FRONTEND_GUIDE.md)
- [Project overview and architecture](docs/PROJECT_OVERVIEW.md)
- [Content approval and launch checklist](docs/CONTENT_AND_LAUNCH_CHECKLIST.md)
- [Frontend QA report](docs/QA_REPORT.md)

## Current limitations

- Cart state is local to one browser and device.
- Cart contents are not sent to the business.
- Checkout does not place orders or collect payment.
- Contact form does not send or store messages.
- No admin dashboard or content management system is included.
- No inventory, delivery fee, tax, order status, or customer account system is implemented.
- No analytics or marketing pixels are configured.
- Menu prices and availability are not authoritative until confirmed.

## Deployment

The project is connected to Vercel and the production alias is:

https://grubs-and-giggles-deeencodes.vercel.app

Changes pushed to the connected production branch can trigger a Vercel deployment. Confirm the deployment is ready and smoke-test the public URL after each release.

## License

No open-source license has been added. Unless a license is added by the repository owner, the source remains under the default all-rights-reserved position.
