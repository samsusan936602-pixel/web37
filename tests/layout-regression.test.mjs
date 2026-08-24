import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const globals = readFileSync(
  new URL("../src/app/globals.css", import.meta.url),
  "utf8",
);
const rootLayout = readFileSync(
  new URL("../src/app/layout.tsx", import.meta.url),
  "utf8",
);
const cookieBanner = readFileSync(
  new URL("../src/components/layout/CookieBanner.tsx", import.meta.url),
  "utf8",
);

test("global reset remains in Tailwind's base layer so utility spacing can win", () => {
  assert.match(
    globals,
    /@layer base\s*\{[\s\S]*?\*\s*\{[\s\S]*?margin:\s*0;[\s\S]*?padding:\s*0;/,
  );
});

test("custom button classes remain in Tailwind's components layer", () => {
  assert.match(
    globals,
    /@layer components\s*\{[\s\S]*?\.btn-primary\s*\{[\s\S]*?padding:/,
  );
});

test("cookie notice is in normal layout flow directly below the header", () => {
  assert.doesNotMatch(cookieBanner, /\bfixed\b/);
  assert.match(
    rootLayout,
    /<Header\s*\/>\s*<CookieBanner\s*\/>\s*<main/,
  );
});

test("cookie notice reads client storage without a synchronous state update effect", () => {
  assert.match(cookieBanner, /useSyncExternalStore/);
  assert.doesNotMatch(cookieBanner, /useEffect/);
  assert.match(cookieBanner, /localStorage\.setItem\(cookieDismissalKey, "true"\)/);
  assert.match(
    cookieBanner,
    /function getCookieDismissalServerSnapshot\(\)\s*\{\s*return false;/,
  );
});
