import type { Metadata } from "next";
import { AccountContent } from "@/components/auth/AccountContent";

export const metadata: Metadata = {
  title: "My Account",
  description: "Manage your local FixCraft account.",
  robots: { index: false, follow: false },
};

export default function AccountPage() {
  return <AccountContent />;
}
