# Frontend implementation guide

## Requirements

- Node.js compatible with Next.js 15
- npm
- Git

## Local setup

```bash
git clone https://github.com/Tajudeeen/grubs-and-giggles.git
cd grubs-and-giggles
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Commands

```bash
npm run dev      # local development
npm run lint     # ESLint
npm run build    # production compilation
npm run start    # serve a completed production build
```

Run lint and build before merging or deploying changes.

## Where to make changes

| Task | File or directory |
| --- | --- |
| Homepage sections | `src/app/page.tsx` |
| Menu products, prices, categories, images | `src/lib/menu-items.ts` |
| Menu catalogue and category filters | `src/app/menu/page.tsx` |
| Menu item detail template | `src/app/menu/[slug]/page.tsx` |
| Cart persistence and validation | `src/lib/cart.ts` |
| Cart interface | `src/app/cart/page.tsx` |
| Checkout preview | `src/app/checkout/page.tsx` |
| Header and mobile navigation | `src/components/site-header.tsx` |
| Footer and external contact links | `src/components/site-footer.tsx` |
| Shared page wrapper | `src/components/inner-page.tsx` |
| Intro animation | `src/components/intro-screen.tsx` |
| Global design tokens and styles | `src/app/globals.css` |
| Metadata | `src/app/layout.tsx` |
| Remote image host allowlist | `next.config.ts` |

## Adding or editing a menu product

Add or edit an entry in `src/lib/menu-items.ts`. Use a unique, URL-safe slug. Keep the category within the existing union: Brunch, Mains, Sides, Desserts, or Drinks.

Example shape:

```ts
{
  slug: "example-dish",
  name: "Example dish",
  category: "Mains",
  description: "Owner-approved description.",
  price: 5000,
  image: "/images/menu/example-dish.webp"
}
```

The menu list and detail route both read from this array. Use a local image under `public/images/` for stable production assets. If adding a remote image host, update `images.remotePatterns` in `next.config.ts` and verify that the host allows the image to be embedded.

Do not publish placeholder prices, ingredients, allergen information, or availability as confirmed facts.

## Cart behavior

The cart item type is declared in `src/lib/cart.ts`:

- `slug`
- `name`
- `price`
- `image`
- `quantity`

The browser storage key is `gg-cart`. `readCart()` parses and validates stored entries. `writeCart()` returns false if local storage cannot be written. `clearCart()` removes the stored cart.

The cart subtotal is the sum of `price * quantity` for all items. There is no tax, delivery charge, discount, or payment calculation in the current preview.

## Navigation and accessibility

- The header uses Next.js links for internal navigation.
- The mobile menu is controlled by React state and Framer Motion.
- The menu toggle exposes `aria-expanded`, `aria-controls`, and a changing accessible label.
- Icon-only links should keep an accessible label.
- Keyboard focus styles are defined globally in `src/app/globals.css`.
- Preserve semantic headings, form labels, and useful image alt text.

## Motion

Framer Motion powers the intro, reveal effects, and homepage gallery. The gallery in `src/components/scroll-story.tsx` pins a full-screen viewport while the visitor scrolls through three full-width food and event scenes. Vertical scroll progress drives the horizontal movement of the scene track and progress line, creating a product-shelf-style browsing rhythm adapted from the Plastic reference. When reduced motion is enabled, the same content appears as a static three-column gallery. Keep motion smooth, preserve access to all content, and honor the reduced-motion preference.

## Image handling

Next.js Image is used for responsive image rendering. Remote hosts must be allowlisted in `next.config.ts`. The current project uses Unsplash and Instagram CDN image URLs.

Before launch:
1. Confirm image ownership or permission.
2. Replace expiring social CDN URLs with approved local files.
3. Use meaningful alt text.
4. Check portrait and landscape crops at phone and desktop widths.
5. Avoid using one image as if it represents a different actual dish.

## QA checklist

- [ ] Homepage loads without runtime errors.
- [ ] All internal routes open from navigation or footer.
- [ ] All menu category filters return the expected entries.
- [ ] Menu item details match the central data.
- [ ] Add-to-cart saves the expected quantity.
- [ ] Cart quantity changes and removal work.
- [ ] Subtotal updates correctly.
- [ ] Empty cart and checkout states are clear.
- [ ] WhatsApp and email links open the correct destination.
- [ ] Social links point to the confirmed business profiles.
- [ ] Images load without broken-image placeholders.
- [ ] No horizontal overflow at 360px and 390px widths.
- [ ] Tablet and desktop layouts remain balanced.
- [ ] Mobile navigation opens, closes, and navigates.
- [ ] Keyboard focus is visible.
- [ ] Reduced-motion behavior is respected.
- [ ] `npm run lint` passes.
- [ ] `npm run build` passes.

Record actual test results and date in the release notes. Do not mark an item as passed without testing it.
