import Link from "next/link";
import { CheckCircle2, Package, Mail } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Order Confirmed",
  description: "Your order has been placed successfully.",
  robots: { index: false, follow: false },
};

export default function ConfirmationPage() {
  const orderNumber = `FC-${Date.now().toString(36).toUpperCase().slice(-8)}`;

  return (
    <div className="bg-[#F4F1EC] min-h-[80vh] flex items-center justify-center">
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="flex h-20 w-20 mx-auto items-center justify-center rounded-full bg-[#0D3B3B] mb-6">
          <CheckCircle2 size={40} className="text-[#FFB627]" />
        </div>

        <h1 className="font-display font-bold text-3xl text-[#0D3B3B] mb-3">
          Order Confirmed!
        </h1>
        <p className="text-gray-600 mb-6">
          Thank you for your purchase. Your order has been received and is being
          processed.
        </p>

        <div className="bg-white rounded-2xl p-6 mb-6 text-left">
          <div className="flex items-center gap-3 mb-4">
            <Package size={20} className="text-[#0D3B3B]" />
            <div>
              <p className="text-xs text-gray-500">Order Number</p>
              <p className="font-display font-bold text-[#0D3B3B]">{orderNumber}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Mail size={20} className="text-[#0D3B3B]" />
            <div>
              <p className="text-xs text-gray-500">Confirmation</p>
              <p className="text-sm text-[#1A1A1A]">
                A confirmation email has been sent to your registered email
                address.
              </p>
            </div>
          </div>
        </div>

        <p className="text-sm text-gray-500 mb-6">
          Processing time: 1-2 business days. Delivery: 3-7 business days.
        </p>

        <div className="flex gap-4 justify-center">
          <Link href="/shop" className="btn-primary">Continue Shopping</Link>
          <Link href="/" className="btn-secondary">Back to Home</Link>
        </div>
      </div>
    </div>
  );
}
