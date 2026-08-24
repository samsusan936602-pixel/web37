import { PolicyPage } from "@/components/policies/PolicyPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "Understand our refund process, timelines, and conditions.",
};

export default function RefundPage() {
  return (
    <PolicyPage
      title="Refund Policy"
      sections={[
        {
          heading: "Refund Eligibility",
          content: [
            "Refunds are issued for items returned within the 7-day return window that meet the condition requirements outlined in our Returns Policy.",
            "Refunds are credited to the original payment method used at checkout.",
          ],
        },
        {
          heading: "Refund Timeline",
          content: [
            "Once we receive and inspect your returned item, a refund will be processed within 5-10 business days.",
            "Depending on your bank or credit card issuer, it may take an additional 3-5 business days for the refund to appear on your statement.",
          ],
        },
        {
          heading: "Partial Refunds",
          content: [
            "Items returned with missing components or showing signs of use may receive a partial refund at FixCraft's discretion.",
            "A 10% restocking fee is deducted from all approved refunds.",
          ],
        },
        {
          heading: "Defective or Incorrect Items",
          content: [
            "If you received a defective or incorrect item, contact support@fixcraft.com within 7 days of delivery. We will arrange a replacement or full refund, including return shipping at no cost to you.",
          ],
        },
      ]}
    />
  );
}
