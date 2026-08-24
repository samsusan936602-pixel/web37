import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import {
  authenticateLocalUser,
  registerLocalUser,
  toAccount,
} from "../src/lib/auth";

const storeSource = readFileSync(
  new URL("../src/lib/store.ts", import.meta.url),
  "utf8",
);
const loginSource = readFileSync(
  new URL("../src/components/auth/LoginContent.tsx", import.meta.url),
  "utf8",
);
const registerSource = readFileSync(
  new URL("../src/components/auth/RegisterContent.tsx", import.meta.url),
  "utf8",
);
const headerSource = readFileSync(
  new URL("../src/components/layout/Header.tsx", import.meta.url),
  "utf8",
);
const accountSource = readFileSync(
  new URL("../src/components/auth/AccountContent.tsx", import.meta.url),
  "utf8",
);

test("registerLocalUser normalizes a new email, returns a public account, and never stores the password", async () => {
  const result = await registerLocalUser([], {
    name: "  Sam Fixer  ",
    email: " SAM@Example.com ",
    password: "workbench88",
  });

  assert.equal(result.ok, true);
  if (!result.ok) return;

  assert.equal(result.user.name, "Sam Fixer");
  assert.equal(result.user.email, "sam@example.com");
  assert.notEqual(result.user.passwordHash, "workbench88");
  assert.equal("password" in result.user, false);
  assert.deepEqual(toAccount(result.user), {
    id: result.user.id,
    name: "Sam Fixer",
    email: "sam@example.com",
  });
});

test("registerLocalUser rejects an email already registered locally", async () => {
  const existingResult = await registerLocalUser([], {
    name: "Alex Builder",
    email: "alex@example.com",
    password: "toolbox88",
  });
  assert.equal(existingResult.ok, true);
  if (!existingResult.ok) return;
  const result = await registerLocalUser([existingResult.user], {
    name: "Another Alex",
    email: "ALEX@example.com",
    password: "workbench88",
  });

  assert.deepEqual(result, { ok: false, error: "An account already exists for this email." });
});

test("authenticateLocalUser rejects an incorrect password", async () => {
  const existingResult = await registerLocalUser([], {
    name: "Alex Builder",
    email: "alex@example.com",
    password: "toolbox88",
  });
  assert.equal(existingResult.ok, true);
  if (!existingResult.ok) return;
  const result = await authenticateLocalUser([existingResult.user], {
    email: "alex@example.com",
    password: "incorrect-password",
  });

  assert.deepEqual(result, { ok: false, error: "Invalid email or password." });
});

test("authenticateLocalUser accepts the password created for a local account", async () => {
  const registration = await registerLocalUser([], {
    name: "Alex Builder",
    email: "alex@example.com",
    password: "toolbox88",
  });
  assert.equal(registration.ok, true);
  if (!registration.ok) return;

  const result = await authenticateLocalUser([registration.user], {
    email: "ALEX@example.com",
    password: "toolbox88",
  });

  assert.equal(result.ok, true);
});

test("auth store persists local users, the current account, and session actions", () => {
  assert.match(storeSource, /export const useAuthStore/);
  assert.match(storeSource, /name:\s*"fixcraft-auth"/);
  assert.match(storeSource, /register:\s*async/);
  assert.match(storeSource, /login:\s*async/);
  assert.match(storeSource, /logout:\s*\(/);
});

test("auth forms use the local store and Header exposes both account states", () => {
  assert.doesNotMatch(loginSource, /fetch\("\/api\/auth\/login"/);
  assert.doesNotMatch(registerSource, /fetch\("\/api\/auth\/register"/);
  assert.match(loginSource, /useAuthStore/);
  assert.match(registerSource, /useAuthStore/);
  assert.match(loginSource, /This sign-in is stored only in this browser\. Do not use a real or reused password\./);
  assert.match(registerSource, /This sign-in is stored only in this browser\. Do not use a real or reused password\./);
  assert.match(loginSource, /htmlFor="login-email"/);
  assert.match(registerSource, /htmlFor="register-password"/);
  assert.match(accountSource, /useSyncExternalStore/);
  assert.match(headerSource, /Login/);
  assert.match(headerSource, /My Account/);
  assert.match(headerSource, /href=\{isSignedIn \? "\/account" : "\/auth\/login"\}/);
  assert.equal(
    existsSync(new URL("../src/app/account/page.tsx", import.meta.url)),
    true,
  );
});
