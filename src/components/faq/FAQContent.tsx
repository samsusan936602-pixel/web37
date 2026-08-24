"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How long does shipping take?",
    a: "Standard shipping takes 3-7 business days. Expedited (2-3 days) and overnight (1 day) options are also available at checkout. Orders are processed within 1-2 business days business days.",
  },
  {
    q: "What is your return policy?",
    a: "We offer a 7-day return window from the date of delivery. Items must be unused and in original packaging. A 10% restocking fee applies. See our Returns Policy for full details.",
  },
  {
    q: "Do you ship internationally?",
    a: "Currently, we ship to all 50 U.S. states only. International shipping is not available at this time.",
  },
  {
    q: "How do I track my order?",
    a: "Once your order ships, you will receive an email with tracking information. You can also contact support@fixcraft.com for status updates.",
  },
  {
    q: "What warranty do you offer?",
    a: "Electronic products are covered for 1 year. Non-electronic products are covered for 90 days. See our Warranty Policy for full details.",
  },
  {
    q: "Are your products safe?",
    a: "All products are tested for quality and safety. Some products may contain trace chemicals — see our Prop 65 Warning for details. Always wash hands after handling tools.",
  },
  {
    q: "How do I contact customer support?",
    a: "Email us at support@fixcraft.com or call +1 (302) 555-0147. We respond within 1-2 business days.",
  },
];

export function FAQContent() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="bg-[#F4F1EC] min-h-screen">
      <div className="bg-[#0D3B3B] py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-white">
            Frequently Asked Questions
          </h1>
          <p className="text-white/70 mt-2">
            Everything you need to know about shopping at FixCraft.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-xl overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left"
              >
                <span className="font-medium text-[#0D3B3B]">{faq.q}</span>
                <ChevronDown
                  size={20}
                  className={`text-gray-400 transition-transform ${openIndex === i ? "rotate-180" : ""}`}
                />
              </button>
              {openIndex === i && (
                <div className="px-6 pb-4">
                  <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
