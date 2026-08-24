"use client";

import { motion } from "framer-motion";
import { Truck, RefreshCw, Lock, Award } from "lucide-react";

const items = [
  { icon: Truck, title: "Free Shipping $50+", desc: "On all US orders" },
  { icon: RefreshCw, title: "7-Day Returns", desc: "Hassle-free policy" },
  { icon: Lock, title: "Secure Checkout", desc: "SSL encrypted" },
  { icon: Award, title: "Quality Guaranteed", desc: "Premium materials" },
];

export function TrustBar() {
  return (
    <section className="bg-white border-b border-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex items-center gap-3"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F4F1EC] flex-shrink-0">
                <item.icon size={22} className="text-[#0D3B3B]" />
              </div>
              <div>
                <p className="font-display font-semibold text-sm text-[#0D3B3B]">
                  {item.title}
                </p>
                <p className="text-xs text-gray-500">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
