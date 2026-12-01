# Frontend QA report

**Target:** https://grubs-and-giggles-deeencodes.vercel.app  
**QA date:** 2026-12-02  
**Scope:** Frontend only. No real order, payment, or message was submitted.

## Route and interaction coverage

The browser QA pass visited all primary routes:

| Route | Result |
| --- | --- |
| `/` | Loaded |
| `/menu` | Loaded, filters exercised |
| `/menu/sunny-brunch-board` | Loaded |
| `/menu/morning-egg-toast` | Loaded |
| `/cart` | Loaded |
| `/checkout` | Loaded |
| `/catering` | Loaded |
| `/about` | Loaded |
| `/contact` | Loaded |
| `/faq` | Loaded |

The automated pass reported no runtime or console errors, broken internal navigation, or broken images during that session.

## Menu filters

The current menu source contains 15 entries:

| Category | Entries |
| --- | ---: |
| Brunch | 3 |
| Mains | 2 |
| Sides | 4 |
| Desserts | 3 |
| Drinks | 3 |
| **Total** | **15** |

The menu UI derives the visible item count from the filtered array, so the count changes when a category is selected.

## Cart flow

The browser test performed the following actions:

1. Added Morning egg toast to the cart at ₦6,500.
2. Increased quantity from 1 to 2.
3. Confirmed subtotal changed from ₦6,500 to ₦13,000.
4. Removed the item.
5. Confirmed the empty-cart state returned.
6. Opened checkout with an empty cart and confirmed the ₦0 state.

This verifies the browser-local cart demonstration. It does not verify order submission or payment processing, because neither exists in this frontend.

## External links

The browser test checked these destinations:

| Channel | Destination |
| --- | --- |
| WhatsApp | `https://wa.me/2349165913158` |
| Email | `mailto:grubsandgiggles@gmail.com` |
| Instagram | `https://www.instagram.com/grubs_andgiggles/` |
| Facebook | `https://www.facebook.com/p/Grubs-giggles-61591986261587/` |

These are public profile/contact destinations and still require owner confirmation before launch.

## Responsive testing

A separate viewport test inspected desktop, tablet, and phone widths down to 320px. It reported:

- No clipped text.
- No overlapping buttons.
- Footer and contact form stacked without clipping.
- Cart and checkout layouts adapted to narrow screens.
- No horizontal overflow at 390px and below.
- A possible horizontal overflow around 800px.
- Touch targets at 320px deserve a manual review.

The 800px finding conflicts with the broader route test, which reported no overflow. The likely pressure point is the header: desktop navigation, cart, and contact CTA were all visible at the tablet width. The header breakpoint has therefore been adjusted so the desktop navigation and contact CTA appear at `lg` widths, while the collapsible menu is used below that breakpoint.

**Important:** The responsive fix has been committed, but a post-fix automated viewport rerun is still required before marking the 800px issue fully resolved. The mobile drawer exists in the source. An earlier automated report failed to detect it, so that specific report item is not treated as authoritative.

## Known preview limitations

- Menu dishes, ingredients, and prices remain illustrative except for two public-post references that still need owner confirmation.
- Brand story and catering details include temporary preview copy.
- Allergen information has not been supplied.
- Contact and catering forms are frontend demonstrations and do not transmit data.
- Checkout does not create an order or collect payment.
- Instagram CDN assets may expire or be restricted. Approved local image assets are recommended before launch.

## Scroll-linked homepage story\n\nA scroll-driven editorial story was added after the initial QA pass, inspired by the reference at https://www.duocase.lol/. The implementation adapts the reference's scroll-controlled sequence to three Grubs & Giggles story beats. As the visitor scrolls through a sticky viewport, the background photography crossfades, the image gently scales and shifts, the headline/copy transitions, and a progress line advances. A static layout is rendered when reduced motion is requested. This new interaction requires a post-deployment desktop/mobile visual check.\n\n## Follow-up before release

- [ ] Repeat viewport tests around 768px, 800px, 900px, and 1024px after the header breakpoint change.
- [ ] Confirm the mobile menu opens, closes, and navigates at 390px and 360px.
- [ ] Manually review touch target sizes at 320px.
- [ ] Confirm all business details, menu data, and imagery with the owner.
- [ ] Run `npm run lint` and `npm run build` on the final source.
- [ ] Confirm the latest Vercel production deployment is Ready.
