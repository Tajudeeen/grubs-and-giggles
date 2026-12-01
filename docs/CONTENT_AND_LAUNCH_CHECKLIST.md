# Content approval and launch checklist

This checklist separates what is currently present in the preview from what must be confirmed by the business before public launch as an operational website.

## 1. Business identity

- [ ] Confirm the official business name and capitalization.
- [ ] Confirm the business address and service area.
- [ ] Confirm opening days and hours.
- [ ] Confirm the correct phone and WhatsApp number.
- [ ] Confirm the public email address.
- [ ] Confirm Instagram and Facebook profile ownership.
- [ ] Supply approved logo files, brand colors, and any usage rules.
- [ ] Supply the founder-approved brand story and business description.

## 2. Menu approval

There are 15 current preview entries across five categories. Every entry needs owner review.

- [ ] Confirm each dish name.
- [ ] Confirm whether each dish is currently sold.
- [ ] Confirm the current price and currency.
- [ ] Confirm portion sizes and available variations.
- [ ] Confirm ingredients and descriptions.
- [ ] Confirm allergens and cross-contamination notes.
- [ ] Confirm dietary labels, if any.
- [ ] Confirm add-ons and substitutions.
- [ ] Confirm the category and display order.
- [ ] Confirm whether an item can be ordered online or is enquiry-only.

Two dishes were referenced from public Instagram posts: Steamed rice, shredded beef sauce & plantain, and Grubs Loaded Fries. Their listed prices are historical public-post references, not a guarantee of current pricing or availability. Obtain owner confirmation.

All other current dish names, descriptions, ingredients, and prices are preview concepts.

## 3. Photography and media

- [ ] Obtain permission to use all business-owned food and event photographs.
- [ ] Collect original, high-resolution files from the business.
- [ ] Confirm which image belongs to each dish.
- [ ] Confirm permission for event attendees' likenesses where required.
- [ ] Replace temporary stock images with approved brand assets.
- [ ] Download approved social images and store them under `public/images/`.
- [ ] Replace direct Instagram CDN links with stable local image paths.
- [ ] Add descriptive alt text.
- [ ] Check image crop, sharpness, and loading on mobile and desktop.

Direct Instagram CDN image links can expire or become inaccessible. A successful preview render does not guarantee long-term availability.

## 4. Catering

- [ ] Confirm catering services and event types.
- [ ] Confirm minimum and maximum guest counts.
- [ ] Confirm service locations and travel charges.
- [ ] Confirm packages, menu choices, and prices.
- [ ] Confirm lead time and booking process.
- [ ] Confirm deposit and cancellation terms.
- [ ] Confirm how enquiries should reach the team.

## 5. Ordering and delivery decisions

The current website does not submit orders. Before building a real ordering workflow, agree on:

- [ ] Order fulfilment model: pickup, delivery, or both.
- [ ] Delivery zones and fees.
- [ ] Minimum order value.
- [ ] Order lead time and cut-off time.
- [ ] Operating hours for order acceptance.
- [ ] How unavailable items are handled.
- [ ] Whether customers can request special instructions.
- [ ] Order confirmation channel.
- [ ] Staff workflow for accepting, rejecting, and updating orders.

## 6. Payments and refunds

No payment gateway is connected. Before implementation:

- [ ] Select the payment provider.
- [ ] Confirm supported payment methods.
- [ ] Confirm settlement account ownership.
- [ ] Define payment confirmation and reconciliation.
- [ ] Define refunds, cancellations, and failed-payment handling.
- [ ] Define receipt and invoice requirements.
- [ ] Approve payment security and webhook handling requirements.

Never collect card details directly in the frontend.

## 7. Contact form and privacy

The current contact form is a visual preview and does not submit or store data.

- [ ] Confirm the destination inbox or CRM.
- [ ] Confirm the fields that are genuinely needed.
- [ ] Add server-side validation and spam protection when backend work is approved.
- [ ] Publish a privacy notice before collecting personal data.
- [ ] Define data retention and deletion rules.
- [ ] Confirm who can access enquiries.

## 8. Final technical release

- [ ] Run `npm run lint`.
- [ ] Run `npm run build`.
- [ ] Test all routes on the production deployment.
- [ ] Test mobile widths, tablet, and desktop.
- [ ] Test menu filters, item details, cart, and checkout states.
- [ ] Test WhatsApp, email, Instagram, and Facebook links.
- [ ] Check image failures and remote-host restrictions.
- [ ] Check page titles, metadata, and social preview.
- [ ] Check 404 behavior.
- [ ] Confirm HTTPS and public access.
- [ ] Confirm Vercel deployment status is Ready.
- [ ] Share the preview with the owner for written approval.

## 9. Launch boundary

The website should not be presented as accepting real online orders until the business approves the content and a secure backend, order workflow, and payment process have been implemented and tested. Keep the preview disclaimers visible until those capabilities genuinely exist.
