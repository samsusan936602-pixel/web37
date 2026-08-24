# FixCraft Homepage Visuals Design

## Goal

Replace the generic homepage imagery with a cohesive, premium home-DIY campaign while preserving product-media integrity and all existing compliance requirements.

## Approved Visual Direction

Use the selected planning-workbench composition as a full-bleed hero background. The image has a dark teal, copy-safe left field and an organized repair-planning scene on the right. The hero headline, calls to action, 7-day returns message, and brand palette remain editable HTML content over the image.

## Scope

### Hero

- Save the approved 2048 x 1152 campaign image locally as `public/images/hero/fixcraft-hero-planning.png`.
- Update the hero from a two-column layout to a full-width background composition.
- Keep the existing headline, body copy, CTA destinations, animation intent, 7-day returns statement, and quality message.
- Apply a deep teal gradient overlay that guarantees readable white and amber copy across responsive breakpoints.
- Remove the existing unbranded drill photo and decorative floating statistic cards.

### Brand Story imagery

- Generate two new local lifestyle images, not catalog/product images, with the same premium teal, amber, walnut, and brass art direction.
- Replace the existing stock-style workshop and construction photos in the Brand Story section.
- Retain the existing story copy, link, responsive two-image layout, and alt-text intent.

### Payment marks

- Keep exactly seven payment methods: Visa, Mastercard, American Express, PayPal, Apple Pay, Google Pay, and Discover.
- Continue using locally bundled SVG marks supplied by `react-icons`; do not add remote image/CDN dependencies or visible payment-method text.
- Restyle the marks as a balanced, compact badge row with consistent dimensions, subtle borders, and no heavy shadow.
- Preserve per-mark accessible `role="img"` and label semantics.

## Constraints

- Never alter catalog product photography with generated content.
- All new generated promotional images must be committed to `public/images/hero/` and referenced locally.
- Do not add social media buttons.
- Retain the 7-day returns policy and all existing policy/compliance content.
- Keep the page performant and responsive on mobile and desktop.

## Verification

- Add source-level regression coverage confirming local promotional-image references, the retained 7-day return label, all seven accessible payment SVG labels, and no SVG `<text>` nodes.
- Run the focused test, `node scripts/final-audit.mjs`, `npm run build`, and scoped ESLint for the changed components.
- Full-project lint is known to have unrelated existing violations; do not modify unrelated files as part of this change.
