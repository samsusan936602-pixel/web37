import type { Metadata } from "next";
import { FAQContent } from "@/components/faq/FAQContent";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about FixCraft products, shipping, returns, and more.",
};

export default function FAQPage() {
  return <FAQContent />;
}
