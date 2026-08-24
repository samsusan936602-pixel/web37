# FixCraft Homepage Visuals Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace FixCraft's generic homepage imagery with locally stored, premium campaign visuals and refine the payment-mark presentation.

**Architecture:** Keep homepage copy and interaction in React, while placing the approved full-bleed campaign image behind the hero through a responsive image/overlay layer. Store every generated marketing image under `public/images/hero/`; product media remains untouched. Retain the shared `PaymentIcons` component and adjust only its layout tokens so all existing usages inherit the improved presentation.

**Tech Stack:** Next.js 16.3 App Router, TypeScript, Tailwind CSS v4, Framer Motion, react-icons, Node test runner.

---

### Task 1: Persist campaign imagery locally

**Files:**
- Create: `public/images/hero/fixcraft-hero-planning.png`
- Create: `public/images/hero/fixcraft-story-organization.png`
- Create: `public/images/hero/fixcraft-story-home-repair.png`

- [x] **Step 1: Generate the organization story image**

Use Image Gen to produce a vertical editorial lifestyle image of a neat walnut home-workshop wall with labelled-free storage trays, brass screws, a compact hand tool roll, deep teal shadows, and amber practical lighting. Require no people, no logos, no readable text, and no product labels.

- [x] **Step 2: Generate the home-repair story image**

Use Image Gen to produce a vertical editorial lifestyle image of adult hands repairing a small interior cabinet or drawer with a manual screwdriver, a tidy magnetic screw tray, oak surfaces, deep teal shadows, and amber daylight. Require no faces, no logos, no readable text, and no product labels.

- [x] **Step 3: Save all campaign imagery in the public hero directory**

Copy the selected planning-workbench source and both new story sources into the three paths above. Confirm they are non-empty local files and that no application code references a generated-image cache path.

### Task 2: Define failing regression coverage

**Files:**
- Modify: `tests/payment-icons.test.mjs`
- Test: `tests/payment-icons.test.mjs`

- [x] **Step 1: Add a failing homepage-visual test**

Append a source-level test that reads `Hero.tsx` and `BrandStory.tsx` and asserts the new local asset paths, the retained `7-Day Returns` string, and the absence of `hero-main.jpg`. In the existing payment test, assert `rounded-md` is present and `shadow-sm` is absent.

```js
assert.match(hero, /fixcraft-hero-planning\.png/);
assert.match(hero, /7-Day Returns/);
assert.doesNotMatch(hero, /hero-main\.jpg/);
assert.match(brandStory, /fixcraft-story-organization\.png/);
assert.match(brandStory, /fixcraft-story-home-repair\.png/);
assert.match(paymentIcons, /rounded-md/);
assert.doesNotMatch(paymentIcons, /shadow-sm/);
```

- [x] **Step 2: Run the test to verify red**

Run: `node --test tests/payment-icons.test.mjs`

Expected: failure because the components still reference the old image paths and payment badges still use `rounded` and `shadow-sm`.

### Task 3: Implement the hero and supporting-story presentation

**Files:**
- Modify: `src/components/home/Hero.tsx`
- Modify: `src/components/home/BrandStory.tsx`

- [x] **Step 1: Add the full-bleed hero image layer**

Place an absolute `<img>` pointing to `/images/hero/fixcraft-hero-planning.png` behind the hero content, with `object-cover`, responsive focal positioning to the right, and descriptive campaign-image alt text. Add an absolute left-to-right deep teal overlay so the editable hero copy remains legible on every breakpoint.

- [x] **Step 2: Preserve hero conversion content**

Keep the existing heading, description, CTA destinations, animation timings, 7-day returns message, and quality message. Remove the desktop-only two-column visual wrapper and its floating statistic cards so the campaign photo is the background rather than a separate product tile.

- [x] **Step 3: Replace Brand Story image references**

Change the two story image sources to `/images/hero/fixcraft-story-organization.png` and `/images/hero/fixcraft-story-home-repair.png`. Update their alt text to describe the generated lifestyle scenes without calling them products.

### Task 4: Refine shared payment badges

**Files:**
- Modify: `src/components/payment/PaymentIcons.tsx`

- [x] **Step 1: Apply the compact badge treatment**

Replace the current `rounded` and `shadow-sm` treatment with a `rounded-md`, softly bordered, no-shadow badge; retain each local SVG mark, accessible label, exact seven-method list, and non-textual visual treatment.

- [x] **Step 2: Verify green**

Run: `node --test tests/payment-icons.test.mjs`

Expected: both homepage-visual and payment-mark tests pass.

### Task 5: Verify the integrated change

**Files:**
- Verify: `src/components/home/Hero.tsx`
- Verify: `src/components/home/BrandStory.tsx`
- Verify: `src/components/payment/PaymentIcons.tsx`

- [x] **Step 1: Run focused lint**

Run: `npx eslint src/components/home/Hero.tsx src/components/home/BrandStory.tsx src/components/payment/PaymentIcons.tsx`

Expected: exit code 0.

- [x] **Step 2: Run the compliance audit**

Run: `node scripts/final-audit.mjs`

Expected: `49 passed, 0 failed`.

- [x] **Step 3: Run the production build**

Run: `npm run build`

Expected: successful compilation, TypeScript validation, and generation of 100 static pages.
