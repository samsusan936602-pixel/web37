"use client";

import Link from "next/link";
import { useState, useEffect, useSyncExternalStore } from "react";
import { Menu, X, ShoppingBag, Search, UserRound } from "lucide-react";
import { useAuthStore, useCartStore } from "@/lib/store";
import { siteConfig, productCategories } from "@/config/site";

const subscribeToHydration = () => () => {};
const getHydrationSnapshot = () => true;
const getHydrationServerSnapshot = () => false;

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHydrated = useSyncExternalStore(
    subscribeToHydration,
    getHydrationSnapshot,
    getHydrationServerSnapshot,
  );
  const getTotalItems = useCartStore((s) => s.getTotalItems);
  const openCart = useCartStore((s) => s.openCart);
  const currentUser = useAuthStore((s) => s.currentUser);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const cartCount = isHydrated ? getTotalItems() : 0;
  const isSignedIn = isHydrated && currentUser !== null;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0D3B3B]/95 backdrop-blur-md shadow-lg"
          : "bg-[#0D3B3B]"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFB627] transition-transform group-hover:scale-110">
              <span className="font-display font-bold text-[#0D3B3B] text-lg">
                F
              </span>
            </div>
            <span className="font-display font-bold text-xl text-white">
              {siteConfig.name}
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {siteConfig.navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-white/90 hover:text-[#FFB627] transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="group relative">
              <button className="text-sm font-medium text-white/90 hover:text-[#FFB627] transition-colors">
                Categories
              </button>
              <div className="absolute left-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="w-64 rounded-xl bg-white shadow-2xl p-2 border border-gray-100">
                  {productCategories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/shop?category=${cat.slug}`}
                      className="block px-4 py-2 rounded-lg text-sm text-[#1A1A1A] hover:bg-[#F4F1EC] hover:text-[#0D3B3B] transition-colors"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Link
              href="/shop"
              className="hidden sm:block text-white/90 hover:text-[#FFB627] transition-colors"
              aria-label="Search"
            >
              <Search size={20} />
            </Link>
            <Link
              href={isSignedIn ? "/account" : "/auth/login"}
              className="hidden md:inline-flex items-center gap-2 text-sm font-medium text-white/90 hover:text-[#FFB627] transition-colors"
            >
              <UserRound size={19} />
              {isSignedIn ? "My Account" : "Login"}
            </Link>
            <button
              onClick={openCart}
              className="relative text-white/90 hover:text-[#FFB627] transition-colors"
              aria-label="Open cart"
            >
              <ShoppingBag size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#FFB627] text-xs font-bold text-[#0D3B3B]">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden text-white"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0D3B3B]">
          <nav className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-3">
            {siteConfig.navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-white/90 hover:text-[#FFB627] py-2"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={isSignedIn ? "/account" : "/auth/login"}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 py-2 text-sm font-medium text-white/90 hover:text-[#FFB627]"
            >
              <UserRound size={18} />
              {isSignedIn ? "My Account" : "Login"}
            </Link>
            <div className="border-t border-white/10 pt-3 mt-2">
              <p className="text-xs uppercase tracking-wider text-white/50 mb-2">
                Categories
              </p>
              {productCategories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/shop?category=${cat.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="block text-sm text-white/90 hover:text-[#FFB627] py-1.5"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
