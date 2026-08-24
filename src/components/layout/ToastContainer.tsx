"use client";

import { useToastStore } from "@/lib/store";
import { CheckCircle2 } from "lucide-react";

export function ToastContainer() {
  const { message, isVisible } = useToastStore();

  if (!isVisible) return null;

  return (
    <div className="fixed top-20 right-4 z-[80] animate-fade-in-up">
      <div className="bg-white rounded-xl shadow-2xl p-4 flex items-center gap-3 border-l-4 border-[#FFB627]">
        <CheckCircle2 className="text-[#0D3B3B]" size={20} />
        <p className="text-sm font-medium text-[#1A1A1A]">{message}</p>
      </div>
    </div>
  );
}
