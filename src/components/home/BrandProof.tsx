"use client";

import { motion } from "framer-motion";
import { PaymentIcons } from "@/components/payment/PaymentIcons";

const stats = [
  { value: "10K+", label: "Happy DIYers" },
  { value: "76+", label: "Products" },
  { value: "4.9/5", label: "Customer Rating" },
  { value: "50", label: "States Shipped" },
];

export function BrandProof() {
  return (
    <section className="py-16 bg-white border-y border-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="text-center"
            >
              <p className="font-display font-bold text-3xl sm:text-4xl text-[#0D3B3B]">
                {stat.value}
              </p>
              <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4">
            Secure Payment Options
          </p>
          <div className="flex justify-center">
            <PaymentIcons />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
