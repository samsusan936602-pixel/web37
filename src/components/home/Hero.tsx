"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Wrench, Zap } from "lucide-react";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[90vh] items-center overflow-hidden bg-[#0D3B3B]">
      <Image
        src="/images/hero/fixcraft-hero-planning.png"
        alt="Organized home repair planning workspace"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[68%_center]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#061F1F] via-[#0D3B3B]/90 to-[#0D3B3B]/15" />
      <div className="absolute inset-0 bg-grid opacity-20" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#FFB627]/20 px-4 py-1.5"
          >
            <Zap size={14} className="text-[#FFB627]" />
            <span className="text-xs font-medium text-[#FFB627]">
              Trusted by 10,000+ DIYers
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl font-bold leading-[1.05] text-white sm:text-5xl lg:text-6xl"
          >
            Fix Anything.
            <br />
            <span className="text-gradient">Craft Everything.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 max-w-lg text-lg text-white/75"
          >
            Premium home repair accessories built for precision and durability.
            From measuring to magnetic trays — everything you need for a perfect
            repair.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-lg bg-[#FFB627] px-6 py-3 font-bold text-[#0D3B3B] transition-all hover:-translate-y-0.5 hover:bg-[#E0A01F] hover:shadow-xl"
            >
              Shop Now
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-lg border-2 border-white/30 px-6 py-3 font-bold text-white transition-all hover:bg-white/10"
            >
              Our Story
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 flex items-center gap-6"
          >
            <div className="flex items-center gap-2 text-white/70">
              <Shield size={16} className="text-[#FFB627]" />
              <span className="text-sm">7-Day Returns</span>
            </div>
            <div className="flex items-center gap-2 text-white/70">
              <Wrench size={16} className="text-[#FFB627]" />
              <span className="text-sm">Quality Guaranteed</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
