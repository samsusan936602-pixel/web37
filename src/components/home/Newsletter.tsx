"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { useToastStore } from "@/lib/store";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const showToast = useToastStore((s) => s.showToast);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      showToast("Thanks for subscribing! Check your inbox.");
      setEmail("");
    }
  };

  return (
    <section className="py-20 bg-[#F4F1EC]">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-[#0D3B3B] rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-40 h-40 bg-[#FFB627]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#E85D04]/10 rounded-full blur-3xl" />

          <div className="relative">
            <div className="flex h-14 w-14 mx-auto items-center justify-center rounded-xl bg-[#FFB627] mb-5">
              <Mail size={26} className="text-[#0D3B3B]" />
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white mb-3">
              Get 10% Off Your First Order
            </h2>
            <p className="text-white/70 mb-6">
              Join our newsletter for exclusive deals, repair tips, and new
              product alerts.
            </p>
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-[#FFB627]"
              />
              <button
                type="submit"
                className="bg-[#FFB627] text-[#0D3B3B] font-bold px-6 py-3 rounded-lg hover:bg-[#E0A01F] transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
