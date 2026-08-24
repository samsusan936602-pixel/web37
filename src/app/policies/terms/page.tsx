import { PolicyPage } from "@/components/policies/PolicyPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms and conditions governing your use of FixCraft.",
};

export default function TermsPage() {
  return (
    <PolicyPage
      title="Terms of Service"
      sections={[
        {
          heading: "Acceptance of Terms",
          content: [
            "By accessing and using fixcraft.com, you accept and agree to be bound by these Terms of Service. If you do not agree, please do not use our website.",
          ],
        },
        {
          heading: "Use of Website",
          content: [
            "You may use this website for lawful purposes only. You agree not to use the site in any way that could damage, disable, or impair the website or interfere with another user's use.",
            "Account holders are responsible for maintaining the confidentiality of their login credentials.",
          ],
        },
        {
          heading: "Products & Pricing",
          content: [
            "We strive for accuracy in product descriptions and pricing. However, errors may occur. We reserve the right to correct errors and modify prices without prior notice.",
            "Product images are for illustration purposes. Actual products may vary slightly.",
          ],
        },
        {
          heading: "Limitation of Liability",
          content: [
            "FixCraft LLC shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our products or website.",
            "Our total liability for any claim shall not exceed the amount you paid for the product giving rise to the claim.",
          ],
        },
        {
          heading: "Dispute Resolution — Arbitration & Class Action Waiver",
          content: [
            "Any dispute arising from these Terms or your use of our website shall be resolved through binding arbitration administered by JAMS (Judicial Arbitration and Mediation Services) under its Streamlined Arbitration Rules.",
            "You waive your right to participate in a class action lawsuit or class-wide arbitration.",
            "The arbitrator's award shall be final and judgment may be entered in any court with jurisdiction.",
          ],
        },
        {
          heading: "Governing Law",
          content: [
            "These Terms shall be governed by and construed in accordance with the laws of the State of Delaware, without regard to its conflict of law principles.",
            "Any arbitration shall take place in Wilmington, Delaware.",
          ],
        },
        {
          heading: "Changes to Terms",
          content: [
            "We reserve the right to update these Terms at any time. Continued use of the website after changes constitutes acceptance of the revised Terms.",
          ],
        },
      ]}
    />
  );
}
