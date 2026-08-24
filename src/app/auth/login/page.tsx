import { LoginContent } from "@/components/auth/LoginContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login",
  description: "Sign in to your account.",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return <LoginContent />;
}
