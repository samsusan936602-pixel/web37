"use client";

import Link from "next/link";
import { siteConfig, productCategories } from "@/config/site";
import { PaymentIcons } from "@/components/payment/PaymentIcons";

export function Footer() {
  return (
    <footer className="bg-[#0A2A2A] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFB627]">
                <span className="font-display font-bold text-[#0D3B3B] text-lg">
                  F
                </span>
              </div>
              <span className="font-display font-bold text-xl">
                {siteConfig.name}
              </span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed mb-4">
              {siteConfig.tagline}. Premium home repair accessories for DIYers
              and professionals.
            </p>
            <PaymentIcons />
          </div>

          {/* Shop */}
          <div>
            <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-[#FFB627] mb-4">
              Shop
            </h3>
            <ul className="space-y-2">
              {productCategories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/shop?category=${cat.slug}`}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-[#FFB627] mb-4">
              Policies
            </h3>
            <ul className="space-y-2">
              {siteConfig.policyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-[#FFB627] mb-4">
              Company
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-sm text-white/70 hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-white/70 hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-sm text-white/70 hover:text-white transition-colors"
                >
                  FAQ
                </Link>
              </li>
            </ul>
            <div className="mt-4 text-sm text-white/60">
              <p>{siteConfig.company.legalName}</p>
              <p>{siteConfig.company.addressLine1}</p>
              <p>
                {siteConfig.company.city}, {siteConfig.company.state}{" "}
                {siteConfig.company.zip}
              </p>
              <p>{siteConfig.company.country}</p>
              <p className="mt-2">
                <a
                  href={`mailto:${siteConfig.company.email}`}
                  className="hover:text-white transition-colors"
                >
                  {siteConfig.company.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-white/50">
              (c) {new Date().getFullYear()} {siteConfig.company.legalName}. All
              rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              {siteConfig.footerExtraLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-xs text-white/50 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
