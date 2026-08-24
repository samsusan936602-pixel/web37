import { PolicyPage } from "@/components/policies/PolicyPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Proposition 65 Warning",
  description: "California Proposition 65 warning regarding chemicals.",
};

export default function Prop65Page() {
  return (
    <PolicyPage
      title="Proposition 65 Warning"
      sections={[
        {
          heading: "California Proposition 65 Warning",
          content: [
            "WARNING: Some products sold by FixCraft LLC may contain chemicals known to the State of California to cause cancer, birth defects, or other reproductive harm.",
            "For more information, visit www.P65Warnings.ca.gov.",
          ],
        },
        {
          heading: "Listed Chemicals",
          content: [
            "Some tool components, battery-powered products, and plastic materials may contain trace amounts of listed chemicals including but not limited to: lead, phthalates (DEHP, DBP, BBP, DINP), cadmium, and bisphenol A (BPA).",
            "Exposure to these chemicals may occur through handling, contact, or ingestion.",
          ],
        },
        {
          heading: "Safety Precautions",
          content: [
            "Wash hands after handling tools and accessories.",
            "Keep products away from children and pets.",
            "Use products only for their intended purpose.",
          ],
        },
        {
          heading: "California Residents' Rights",
          content: [
            "California residents have the right to know about potential exposure to listed chemicals. For questions, contact FixCraft LLC at support@fixcraft.com or 1201 Orange Street, Suite 600, Wilmington, DE 19801.",
          ],
        },
      ]}
    />
  );
}
