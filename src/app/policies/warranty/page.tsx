import { PolicyPage } from "@/components/policies/PolicyPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Warranty Policy",
  description: "Our warranty coverage for electronic and non-electronic products.",
};

export default function WarrantyPage() {
  return (
    <PolicyPage
      title="Warranty Policy"
      sections={[
        {
          heading: "Warranty Coverage",
          content: [
            "FixCraft products are backed by warranty coverage against defects in materials and workmanship under normal use.",
            "Electronic products (e.g., laser levels, digital measuring tools) are covered for 1 year from the date of purchase.",
            "Non-electronic products (e.g., hand tools, organizers, mats) are covered for 90 days from the date of purchase.",
          ],
        },
        {
          heading: "What Is Covered",
          content: [
            "Manufacturing defects in materials or workmanship.",
            "Functional failures under normal and intended use.",
          ],
        },
        {
          heading: "What Is Not Covered",
          content: [
            "Damage from misuse, abuse, accidents, or improper maintenance.",
            "Normal wear and tear, including scratches and cosmetic deterioration.",
            "Modifications or repairs performed by unauthorized parties.",
            "Products purchased from unauthorized sellers.",
          ],
        },
        {
          heading: "How to File a Warranty Claim",
          content: [
            "Email support@fixcraft.com with your order number, product name, description of the defect, and photos.",
            "Approved warranty claims will result in a replacement product or store credit at FixCraft's discretion.",
            "Customers are responsible for shipping the defective product back to FixCraft LLC.",
          ],
        },
      ]}
    />
  );
}
