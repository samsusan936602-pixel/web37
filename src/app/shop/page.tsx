import { Suspense } from "react";
import { ShopContent } from "@/components/product/ShopContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop All Products",
  description: "Browse our full catalog of premium home repair accessories and DIY tools.",
};

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh] flex items-center justify-center"><div className="skeleton h-8 w-8 rounded-full" /></div>}>
      <ShopContent />
    </Suspense>
  );
}
