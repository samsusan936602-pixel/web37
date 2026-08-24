"use client";

import { motion } from "framer-motion";
import { BookOpen, Settings, Lightbulb } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";

const guides = [
  {
    icon: BookOpen,
    title: "DIY Repair Basics",
    desc: "Learn the fundamentals of home repair — from measuring to drilling, we cover the essential skills every homeowner should know.",
    tag: "Beginner Guide",
  },
  {
    icon: Settings,
    title: "Tool Maintenance Tips",
    desc: "Keep your tools in top shape with our expert maintenance guides. Proper care extends tool life and ensures precise results.",
    tag: "Maintenance",
  },
  {
    icon: Lightbulb,
    title: "Project Planning",
    desc: "Plan your repair projects like a pro. Our checklists and templates help you stay organized from start to finish.",
    tag: "Planning",
  },
];

export function ContentGuide() {
  return (
    <section className="py-20 bg-[#F4F1EC]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Learn"
          title="DIY Repair Guides"
          subtitle="Expert tips and step-by-step guides to help you tackle any repair."
          center
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {guides.map((guide, i) => (
            <motion.div
              key={guide.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-shadow group cursor-pointer"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#FFB627] mb-5 group-hover:scale-110 transition-transform">
                <guide.icon size={26} className="text-[#0D3B3B]" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#E85D04]">
                {guide.tag}
              </span>
              <h3 className="font-display font-bold text-xl text-[#0D3B3B] mt-2 mb-3">
                {guide.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {guide.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
