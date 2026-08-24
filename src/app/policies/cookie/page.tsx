import { PolicyPage } from "@/components/policies/PolicyPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How we use cookies and similar technologies on our website.",
};

export default function CookiePage() {
  return (
    <PolicyPage
      title="Cookie Policy"
      sections={[
        {
          heading: "What Are Cookies",
          content: [
            "Cookies are small text files stored on your device when you visit a website. They help the site remember your preferences and improve your browsing experience.",
          ],
        },
        {
          heading: "Types of Cookies We Use",
          content: [
            "Essential Cookies: Required for the website to function properly. These include shopping cart and checkout functionality.",
            "Analytics Cookies: Help us understand how visitors use our site so we can improve it.",
            "Preference Cookies: Remember your settings such as language and currency.",
          ],
        },
        {
          heading: "Third-Party Cookies",
          content: [
            "We may use third-party services (e.g., payment processors, analytics providers) that set their own cookies. These third parties have their own privacy policies governing cookie use.",
          ],
        },
        {
          heading: "Managing Cookies",
          content: [
            "You can disable cookies through your browser settings. Note that disabling essential cookies may prevent key features like checkout from functioning.",
            "To opt out of analytics cookies, use the browser's Do Not Track feature or privacy extension.",
          ],
        },
      ]}
    />
  );
}
