import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const checkout = readFileSync(
  new URL("../src/components/checkout/CheckoutContent.tsx", import.meta.url),
  "utf8",
);

test("review step collects card details in memory and never sends or persists them", () => {
  assert.match(checkout, /Payment Details/);
  assert.match(checkout, /id="cardholder-name"/);
  assert.match(checkout, /id="card-number"/);
  assert.match(checkout, /id="card-expiry"/);
  assert.match(checkout, /id="card-cvc"/);
  assert.match(checkout, /id="billing-zip"/);
  assert.match(checkout, /autoComplete="cc-name"/);
  assert.match(checkout, /autoComplete="cc-number"/);
  assert.match(checkout, /autoComplete="cc-exp"/);
  assert.match(checkout, /autoComplete="cc-csc"/);
  assert.doesNotMatch(checkout, /fetch\(/);
  assert.doesNotMatch(checkout, /localStorage/);
});

test("checkout waits for cart hydration without a synchronous effect state update", () => {
  assert.match(checkout, /useSyncExternalStore/);
  assert.match(checkout, /useCartStore\.persist\.hasHydrated/);
  assert.doesNotMatch(checkout, /useEffect/);
});
