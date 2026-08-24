import { PolicyPage } from "@/components/policies/PolicyPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shipping Policy",
  description: "Learn about our shipping methods, processing times, and delivery options.",
};

export default function ShippingPage() {
  return (
    <PolicyPage
      title="Shipping Policy"
      sections={[
        {
          heading: "Order Processing",
          content: [
            "All orders are processed within 1-2 business days after payment confirmation. Orders placed on weekends or holidays will be processed on the next business day.",
            "You will receive a confirmation email with tracking information once your order ships.",
          ],
        },
        {
          heading: "Shipping Methods & Delivery Times",
          content: [
            "Standard Shipping (3-7 business days): FREE on orders over $50. Otherwise $5.99.",
            "Expedited Shipping (2-3 business days): $14.99.",
            "Overnight Shipping (1 business day): $29.99. Orders must be placed before 12:00 PM EST.",
          ],
        },
        {
          heading: "Shipping Destinations",
          content: [
            "We currently ship to all 50 U.S. states, including Alaska and Hawaii. We do not ship to P.O. Boxes or APO/FPO addresses for expedited shipping.",
            "International shipping is not available at this time.",
          ],
        },
        {
          heading: "Shipping Delays",
          content: [
            "FixCraft LLC is not responsible for shipping delays caused by carrier issues, weather events, or incorrect shipping addresses provided at checkout.",
            "If your package is delayed beyond the estimated delivery window, please contact us at support@fixcraft.com.",
          ],
        },
      ]}
    />
  );
}
