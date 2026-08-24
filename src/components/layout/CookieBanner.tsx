"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";

const cookieDismissalKey = "fixcraft-cookie-dismissed";

function subscribeToCookieDismissal(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  return () => window.removeEventListener("storage", onStoreChange);
}

function getCookieDismissalSnapshot() {
  return localStorage.getItem(cookieDismissalKey) === "true";
}

function getCookieDismissalServerSnapshot() {
  return false;
}

export function CookieBanner() {
  const [dismissedInSession, setDismissedInSession] = useState(false);
  const isPersistentlyDismissed = useSyncExternalStore(
    subscribeToCookieDismissal,
    getCookieDismissalSnapshot,
    getCookieDismissalServerSnapshot,
  );

  const handleDismiss = () => {
    localStorage.setItem(cookieDismissalKey, "true");
    setDismissedInSession(true);
  };

  if (dismissedInSession || isPersistentlyDismissed) return null;

  return (
    <div className="relative z-40 animate-fade-in-up border-b border-white/10 bg-[#0D3B3B]">
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="text-sm text-white/90 flex-1">
            We use cookies to improve your experience. By continuing to browse,
            you agree to our{" "}
            <Link
              href="/policies/cookie"
              className="text-[#FFB627] hover:underline"
            >
              Cookie Policy
            </Link>
            .
          </p>
          <button
            onClick={handleDismiss}
            className="btn-primary text-sm whitespace-nowrap"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
