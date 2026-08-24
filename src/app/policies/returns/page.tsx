import { PolicyPage } from "@/components/policies/PolicyPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Returns Policy",
  description: "Our 7-day return policy and guidelines for returning items.",
};

export default function ReturnsPage() {
  return (
    <PolicyPage
      title="Returns Policy"
      sections={[
        {
          heading: "7-Day Return Window",
          content: [
            "You may return most items within 7 days of delivery for a full refund, minus any restocking fees. The 7-day period begins on the date your order is marked as delivered.",
            "To initiate a return, email support@fixcraft.com with your order number and the item(s) you wish to return.",
          ],
        },
        {
          heading: "Condition Requirements",
          content: [
            "Items must be unused, in their original packaging, and in the same condition as received.",
            "All accessories, manuals, and free gifts included with the order must be returned together.",
          ],
        },
        {
          heading: "Non-Returnable Items",
          content: [
            "Clearance or final-sale items.",
            "Opened or used repair kits and bundles.",
            "Items damaged due to misuse, improper care, or normal wear and tear.",
            "Custom or personalized products.",
          ],
        },
        {
          heading: "Return Shipping",
          content: [
            "Customers are responsible for return shipping costs unless the return is due to a FixCraft error or defective product.",
            "We recommend using a trackable shipping method for your return.",
          ],
        },
        {
          heading: "Restocking Fee",
          content: [
            "A 10% restocking fee applies to all approved returns. This fee covers inspection, repackaging, and restocking.",
          ],
        },
      ]}
    />
  );
}
