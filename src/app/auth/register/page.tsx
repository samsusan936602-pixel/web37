import { RegisterContent } from "@/components/auth/RegisterContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Register",
  description: "Create your account.",
  robots: { index: false, follow: false },
};

export default function RegisterPage() {
  return <RegisterContent />;
}
