import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const paymentIcons = readFileSync(
  new URL("../src/components/payment/PaymentIcons.tsx", import.meta.url),
  "utf8",
);
const hero = readFileSync(
  new URL("../src/components/home/Hero.tsx", import.meta.url),
  "utf8",
);
const brandStory = readFileSync(
  new URL("../src/components/home/BrandStory.tsx", import.meta.url),
  "utf8",
);
const finalAudit = readFileSync(
  new URL("../scripts/final-audit.mjs", import.meta.url),
  "utf8",
);

test("payment badges use accessible SVG brand marks without SVG text", () => {
  for (const label of [
    "Visa",
    "Mastercard",
    "American Express",
    "PayPal",
    "Apple Pay",
    "Google Pay",
    "Discover",
  ]) {
    assert.match(paymentIcons, new RegExp(label));
  }

  assert.match(paymentIcons, /role="img"/);
  assert.doesNotMatch(paymentIcons, /<text[\s>]/);
  assert.match(paymentIcons, /rounded-md/);
  assert.doesNotMatch(paymentIcons, /shadow-sm/);
});

test("homepage campaign visuals remain local and preserve the 7-day return promise", () => {
  assert.match(hero, /fixcraft-hero-planning\.png/);
  assert.match(hero, /7-Day Returns/);
  assert.doesNotMatch(hero, /hero-main\.jpg/);
  assert.match(brandStory, /fixcraft-story-organization\.png/);
  assert.match(brandStory, /fixcraft-story-home-repair\.png/);
  assert.match(finalAudit, /fixcraft-hero-planning\.png/);
  assert.match(finalAudit, /fixcraft-story-organization\.png/);
  assert.match(finalAudit, /fixcraft-story-home-repair\.png/);
});
