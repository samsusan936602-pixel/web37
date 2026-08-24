import { PolicyPage } from "@/components/policies/PolicyPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How we collect, use, and protect your personal information. CCPA compliant.",
};

export default function PrivacyPage() {
  return (
    <PolicyPage
      title="Privacy Policy"
      sections={[
        {
          heading: "Information We Collect",
          content: [
            "We collect information you provide directly: name, email, phone number, shipping address, and payment information when you create an account or place an order.",
            "We automatically collect browsing data including IP address, browser type, pages visited, and time spent on our site through cookies and similar technologies.",
          ],
        },
        {
          heading: "How We Use Your Information",
          content: [
            "To process and fulfill your orders, communicate about your purchases, provide customer support, and send promotional emails (if opted in).",
            "To improve our website, products, and services through analytics and user behavior analysis.",
          ],
        },
        {
          heading: "Information Sharing",
          content: [
            "We do not sell your personal information. We share data only with service providers who help us operate our business (payment processors, shipping carriers, email providers) under strict confidentiality agreements.",
            "We may disclose information when required by law, court order, or to protect our legal rights.",
          ],
        },
        {
          heading: "California Consumer Privacy Act (CCPA)",
          content: [
            "California residents have the right to know what personal information is collected, request deletion of their data, and opt out of the sale of their information.",
            "To exercise these rights, email support@fixcraft.com with the subject line 'CCPA Request'. We will respond within 45 days.",
            "Click here to exercise your right under: Do Not Sell My Info.",
          ],
        },
        {
          heading: "Data Security",
          content: [
            "We implement reasonable security measures including SSL encryption, secure payment processing, and restricted access to personal data.",
            "However, no method of transmission over the internet is 100% secure.",
          ],
        },
        {
          heading: "Contact Us",
          content: [
            "For privacy questions, contact us at support@fixcraft.com or FixCraft LLC, 1201 Orange Street, Suite 600, Wilmington, DE 19801.",
          ],
        },
      ]}
    />
  );
}
