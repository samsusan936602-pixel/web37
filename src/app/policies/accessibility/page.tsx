import { PolicyPage } from "@/components/policies/PolicyPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description: "Our commitment to web accessibility and WCAG 2.1 AA compliance.",
};

export default function AccessibilityPage() {
  return (
    <PolicyPage
      title="Accessibility Statement"
      sections={[
        {
          heading: "Our Commitment",
          content: [
            "FixCraft LLC is committed to making our website accessible to all users, including those with disabilities. We strive to comply with the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA as established by the World Wide Web Consortium (W3C).",
          ],
        },
        {
          heading: "Accessibility Features",
          content: [
            "Semantic HTML structure for screen reader compatibility.",
            "Keyboard navigation support throughout the site.",
            "Sufficient color contrast between text and background.",
            "Alt text for all meaningful images.",
            "Responsive design for various screen sizes and zoom levels.",
          ],
        },
        {
          heading: "Ongoing Efforts",
          content: [
            "We continuously audit and improve our website for accessibility compliance. We work with automated testing tools and manual reviews to identify and address accessibility issues.",
          ],
        },
        {
          heading: "Contact Us",
          content: [
            "If you encounter an accessibility barrier on our site, please contact us at support@fixcraft.com. We will work to provide the information you need in an accessible format.",
          ],
        },
      ]}
    />
  );
}
