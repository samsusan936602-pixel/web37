import { CartPageContent } from "@/components/cart/CartPageContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shopping Cart",
  description: "Review your cart and proceed to checkout.",
};

export default function CartPage() {
  return <CartPageContent />;
}
