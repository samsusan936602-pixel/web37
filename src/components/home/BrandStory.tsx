"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function BrandStory() {
  return (
    <section className="py-20 bg-[#0A2A2A] relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm font-semibold uppercase tracking-wider text-[#FFB627] mb-3">
              Our Story
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-6">
              Born in a garage,
              <br />
              built for every home.
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-4">
              FixCraft started with a simple frustration: the right tool was
              never within reach. Our founder, a lifelong DIYer, spent more time
              searching for screws than fixing things.
            </p>
            <p className="text-white/70 text-lg leading-relaxed mb-8">
              So we built a brand around organization, precision, and quality.
              Every product is tested in real repair scenarios before it reaches
              your door.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-[#FFB627] font-bold hover:gap-3 transition-all"
            >
              Read More
              <ArrowRight size={18} />
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero/fixcraft-story-organization.png"
                alt="Organized home workshop with hand tools and parts trays"
                className="rounded-2xl shadow-2xl w-full h-full object-cover"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero/fixcraft-story-home-repair.png"
                alt="Hands repairing an oak drawer with carefully organized hardware"
                className="rounded-2xl shadow-2xl w-full h-full object-cover mt-8"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
