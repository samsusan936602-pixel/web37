"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Ruler,
  Drill,
  Boxes,
  Briefcase,
  Magnet,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { productCategories } from "@/config/site";
import { SectionTitle } from "@/components/ui/SectionTitle";

const iconMap: Record<string, LucideIcon> = {
  Ruler,
  Drill,
  Boxes,
  Briefcase,
  Magnet,
  Wrench,
};

export function CategoryTiles() {
  return (
    <section className="py-20 bg-[#F4F1EC]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Browse"
          title="Shop by Category"
          subtitle="Find the right tool for every repair job, organized by function."
          center
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {productCategories.map((cat, i) => {
            const Icon = iconMap[cat.icon] || Wrench;
            return (
              <motion.div
                key={cat.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <Link
                  href={`/shop?category=${cat.slug}`}
                  className="group block bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="flex h-14 w-14 mx-auto items-center justify-center rounded-xl bg-[#0D3B3B] group-hover:bg-[#FFB627] transition-colors mb-4">
                    <Icon size={26} className="text-white group-hover:text-[#0D3B3B] transition-colors" />
                  </div>
                  <h3 className="font-display font-semibold text-sm text-[#0D3B3B] mb-1">
                    {cat.shortName}
                  </h3>
                  <p className="text-xs text-gray-500 line-clamp-2">
                    {cat.description}
                  </p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
