import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const productCard = readFileSync(
  new URL("../src/components/product/ProductCard.tsx", import.meta.url),
  "utf8",
);

test("product cards reserve two title lines and pin prices to a shared baseline", () => {
  assert.match(productCard, /className="group block h-full"/);
  assert.match(productCard, /relative flex h-full flex-col overflow-hidden/);
  assert.match(productCard, /flex flex-1 flex-col p-4/);
  assert.match(productCard, /min-h-10[^\"]*line-clamp-2[^\"]*mb-2/);
  assert.match(productCard, /className="mt-auto flex items-center gap-2"/);
});
