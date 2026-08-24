import type { Metadata } from "next";
import { ContactContent } from "@/components/contact/ContactContent";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the FixCraft team for support, questions, or feedback.",
};

export default function ContactPage() {
  return <ContactContent />;
}
