"use client";

import Link from "next/link";
import { LogOut, UserRound } from "lucide-react";
import { useRouter } from "next/navigation";
import { useSyncExternalStore } from "react";
import { useAuthStore, useToastStore } from "@/lib/store";

const subscribeToAuthHydration = (onStoreChange: () => void) =>
  useAuthStore.persist.onFinishHydration(onStoreChange);

const getAuthHydrationSnapshot = () => useAuthStore.persist.hasHydrated();
const getAuthHydrationServerSnapshot = () => false;

export function AccountContent() {
  const currentUser = useAuthStore((s) => s.currentUser);
  const logout = useAuthStore((s) => s.logout);
  const showToast = useToastStore((s) => s.showToast);
  const router = useRouter();
  const isAuthHydrated = useSyncExternalStore(
    subscribeToAuthHydration,
    getAuthHydrationSnapshot,
    getAuthHydrationServerSnapshot,
  );

  const handleLogout = () => {
    logout();
    showToast("You have been logged out.");
    router.push("/");
  };

  if (!isAuthHydrated) {
    return <section className="min-h-[60vh] bg-[#F4F1EC]" aria-busy="true" />;
  }

  if (!currentUser) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center bg-[#F4F1EC] px-4 py-12">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-xl">
          <UserRound className="mx-auto mb-4 text-[#0D3B3B]" size={36} />
          <h1 className="font-display text-2xl font-bold text-[#0D3B3B]">Your Account</h1>
          <p className="mt-3 text-sm text-gray-600">Sign in to view your local FixCraft account.</p>
          <Link href="/auth/login" className="btn-primary mt-6 inline-flex">Login</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-[#F4F1EC] px-4 py-12">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#FFB627]">
          <UserRound className="text-[#0D3B3B]" size={28} />
        </div>
        <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-[#E85D04]">My Account</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#0D3B3B]">{currentUser.name}</h1>
        <p className="mt-2 text-gray-600">{currentUser.email}</p>
        <p className="mt-6 rounded-lg bg-[#F4F1EC] p-4 text-sm text-gray-600">
          This account is stored only in this browser and is not connected to a server.
        </p>
        <button onClick={handleLogout} className="btn-secondary mt-6 inline-flex items-center gap-2">
          <LogOut size={18} />
          Log out
        </button>
      </div>
    </section>
  );
}
