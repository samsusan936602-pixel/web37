"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, User, Eye, EyeOff, Check } from "lucide-react";
import { useAuthStore, useToastStore } from "@/lib/store";

export function RegisterContent() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ password?: string; confirm?: string }>({});
  const router = useRouter();
  const register = useAuthStore((s) => s.register);
  const showToast = useToastStore((s) => s.showToast);

  const validate = () => {
    const newErrors: { password?: string; confirm?: string } = {};
    if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters.";
    }
    if (password !== confirmPassword) {
      newErrors.confirm = "Passwords do not match.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);

    const result = await register({ name, email, password });
    if (result.ok) {
      showToast("Account created successfully!");
      router.push("/account");
    } else {
      showToast(result.error);
    }
    setLoading(false);
  };

  return (
    <div className="bg-[#F4F1EC] min-h-[80vh] flex items-center justify-center py-12">
      <div className="w-full max-w-md px-4">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <div className="flex h-12 w-12 mx-auto items-center justify-center rounded-xl bg-[#FFB627] mb-4">
              <User size={24} className="text-[#0D3B3B]" />
            </div>
            <h1 className="font-display font-bold text-2xl text-[#0D3B3B]">
              Create Account
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Join FixCraft for exclusive deals and faster checkout
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="register-name" className="block text-sm font-medium text-[#0D3B3B] mb-1">
                Full Name
              </label>
              <div className="relative">
                <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  id="register-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-[#FFB627]"
                  placeholder="John Doe"
                />
              </div>
            </div>

            <div>
              <label htmlFor="register-email" className="block text-sm font-medium text-[#0D3B3B] mb-1">
                Email
              </label>
              <div className="relative">
                <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  id="register-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-[#FFB627]"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="register-password" className="block text-sm font-medium text-[#0D3B3B] mb-1">
                Password
              </label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  id="register-password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`w-full pl-10 pr-10 py-2.5 rounded-lg border focus:outline-none ${
                    errors.password ? "border-[#E85D04]" : "border-gray-200 focus:border-[#FFB627]"
                  }`}
                  placeholder="At least 8 characters"
                  aria-describedby={errors.password ? "local-browser-note register-password-error" : "local-browser-note"}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#0D3B3B]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && (
                <p id="register-password-error" role="alert" className="text-xs text-[#E85D04] mt-1">{errors.password}</p>
              )}
              {password.length >= 8 && !errors.password && (
                <p className="text-xs text-[#0D3B3B] flex items-center gap-1 mt-1">
                  <Check size={12} /> Password strength: Good
                </p>
              )}
            </div>

            <div>
              <label htmlFor="register-confirm-password" className="block text-sm font-medium text-[#0D3B3B] mb-1">
                Confirm Password
              </label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  id="register-confirm-password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className={`w-full pl-10 pr-10 py-2.5 rounded-lg border focus:outline-none ${
                    errors.confirm ? "border-[#E85D04]" : "border-gray-200 focus:border-[#FFB627]"
                  }`}
                  placeholder="Re-enter your password"
                  aria-describedby={errors.confirm ? "local-browser-note register-confirm-password-error" : "local-browser-note"}
                />
              </div>
              {errors.confirm && (
                <p id="register-confirm-password-error" role="alert" className="text-xs text-[#E85D04] mt-1">{errors.confirm}</p>
              )}
            {confirmPassword && confirmPassword === password && !errors.confirm && (
                <p className="text-xs text-[#0D3B3B] flex items-center gap-1 mt-1">
                  <Check size={12} /> Passwords match
                </p>
            )}

            <p id="local-browser-note" className="rounded-lg bg-[#F4F1EC] p-3 text-xs leading-5 text-gray-600">
              This sign-in is stored only in this browser. Do not use a real or reused password.
            </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full disabled:opacity-50"
            >
              {loading ? "Creating account..." : "Create Account"}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{" "}
            <Link href="/auth/login" className="text-[#0D3B3B] font-medium hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
