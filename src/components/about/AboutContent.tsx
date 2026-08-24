"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Wrench, Shield, Users, Target } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";

const values = [
  { icon: Wrench, title: "Quality First", desc: "Every product is tested in real repair scenarios before it reaches your door." },
  { icon: Shield, title: "Customer Trust", desc: "7-day returns, honest pricing, and transparent policies." },
  { icon: Users, title: "Community Driven", desc: "We listen to DIYers and professionals alike to build better products." },
  { icon: Target, title: "Precision Focus", desc: "From measuring to organizing — we sweat the details so you don't have to." },
];

export function AboutContent() {
  return (
    <div className="bg-[#F4F1EC]">
      {/* Hero */}
      <section className="bg-[#0D3B3B] py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-display font-bold text-4xl sm:text-5xl text-white mb-6"
          >
            About FixCraft
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-white/70 max-w-2xl mx-auto"
          >
            We build premium home repair accessories for people who take pride in fixing things themselves.
          </motion.p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="font-display font-bold text-3xl text-[#0D3B3B] mb-6">Our Story</h2>
            <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
              <p>
                FixCraft started with a simple frustration: the right tool was never within reach. Our founder, a lifelong DIYer, spent more time searching for screws than fixing things.
              </p>
              <p>
                So we built a brand around organization, precision, and quality. Every product is tested in real repair scenarios before it reaches your door. From measuring tools that ensure a perfect fit to magnetic trays that keep every screw in place — we obsess over the details.
              </p>
              <p>
                Today, FixCraft serves over 10,000 DIYers across all 50 states. We remain committed to the same principle that started it all: the right tool, in the right place, at the right time.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-3xl text-[#0D3B3B] mb-3">Our Values</h2>
            <p className="text-gray-500">The principles that guide everything we do.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-[#F4F1EC] rounded-2xl p-6 text-center"
              >
                <div className="flex h-14 w-14 mx-auto items-center justify-center rounded-xl bg-[#FFB627] mb-4">
                  <value.icon size={26} className="text-[#0D3B3B]" />
                </div>
                <h3 className="font-display font-semibold text-lg text-[#0D3B3B] mb-2">{value.title}</h3>
                <p className="text-sm text-gray-600">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <div className="bg-[#0D3B3B] rounded-3xl p-12">
              <h2 className="font-display font-bold text-2xl text-white mb-4">
                Ready to tackle your next repair?
              </h2>
              <Link href="/shop" className="btn-primary inline-block">Browse Products</Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
