# FixCraft Local Auth Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement a browser-only account simulation and expose it through Header account actions.

**Architecture:** Keep validation and credential matching as pure helpers in `src/lib/auth.ts`. Persist local users and the current account in a new Zustand store; client form components call that store rather than nonexistent API routes. A protected-looking account page is a client view that either displays the local profile or an explicit sign-in CTA.

**Tech Stack:** Next.js App Router, TypeScript, Zustand persist, Tailwind CSS v4, lucide-react, Node test runner with `tsx`.

---

### Task 1: Local auth domain helpers

**Files:**
- Create: `src/lib/auth.ts`
- Create: `tests/local-auth.test.ts`

- [ ] Write tests for normalizing email, rejecting duplicate emails, and rejecting an incorrect password.
- [ ] Run `npx --yes tsx --test tests/local-auth.test.ts` and confirm it fails because `src/lib/auth.ts` is absent.
- [ ] Implement `registerLocalUser`, `authenticateLocalUser`, and `toAccount` with typed result objects.
- [ ] Re-run the test and confirm all auth helper cases pass.

### Task 2: Persisted local session store

**Files:**
- Modify: `src/lib/store.ts`
- Modify: `tests/local-auth.test.ts`

- [ ] Extend tests to assert the auth store exports local register, login, and logout actions.
- [ ] Run the test and confirm it fails before the store exists.
- [ ] Add a `fixcraft-auth` Zustand persisted store containing local users and the current account.
- [ ] Re-run the test and confirm it passes.

### Task 3: Form, account page, and Header integration

**Files:**
- Modify: `src/components/auth/LoginContent.tsx`
- Modify: `src/components/auth/RegisterContent.tsx`
- Create: `src/components/auth/AccountContent.tsx`
- Create: `src/app/account/page.tsx`
- Modify: `src/components/layout/Header.tsx`
- Modify: `tests/local-auth.test.ts`

- [ ] Extend tests to assert forms no longer fetch `/api/auth/*`, Header has both auth states, and `/account` is backed by an account component.
- [ ] Run the test and confirm it fails.
- [ ] Wire forms to the store, add autocompletion metadata, add the account page, and add desktop/mobile Header account links.
- [ ] Re-run the tests and lint the modified TypeScript files.

### Task 4: Production verification

**Files:**
- Test: `tests/local-auth.test.ts`
- Test: `tests/layout-regression.test.mjs`

- [ ] Run all focused tests, `node scripts/final-audit.mjs`, and `npm run build`.
- [ ] In the production browser, register a unique local test user, verify Header reads “My Account”, refresh, log out, and verify Header returns to “Login”.
