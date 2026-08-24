"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Minus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { PaymentIcons } from "@/components/payment/PaymentIcons";

export function CartPageContent() {
  const [mounted, setMounted] = useState(false);
  const { items, removeItem, updateQuantity, getSubtotal } = useCartStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const subtotal = getSubtotal();
  const remaining = Math.max(0, siteConfig.shipping.freeShippingThreshold - subtotal);
  const shipping = subtotal >= siteConfig.shipping.freeShippingThreshold ? 0 : 5.99;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="bg-[#F4F1EC] min-h-[70vh] flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag size={64} className="text-gray-300 mx-auto mb-6" />
          <h1 className="font-display font-bold text-2xl text-[#0D3B3B] mb-2">
            Your cart is empty
          </h1>
          <p className="text-gray-500 mb-6">
            Start shopping to find the perfect tools for your next repair.
          </p>
          <Link href="/shop" className="btn-primary inline-block">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F4F1EC] min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="font-display font-bold text-3xl text-[#0D3B3B] mb-8">
          Shopping Cart
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-6">
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.variant.id}`}
                  className="flex gap-4 py-4 border-b border-gray-100 last:border-0"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.product.images[0]}
                    alt={item.product.title}
                    className="w-24 h-24 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/product/${item.product.slug}`}
                      className="font-medium text-[#1A1A1A] hover:text-[#0D3B3B] line-clamp-1"
                    >
                      {item.product.title}
                    </Link>
                    <p className="text-sm text-gray-500 mb-2">
                      {item.variant.title}
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.variant.id, item.quantity - 1)}
                          className="w-7 h-7 rounded flex items-center justify-center hover:bg-gray-100"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="font-medium w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.variant.id, item.quantity + 1)}
                          className="w-7 h-7 rounded flex items-center justify-center hover:bg-gray-100"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.product.id, item.variant.id)}
                        className="text-gray-400 hover:text-[#E85D04] transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-display font-bold text-[#0D3B3B]">
                      {formatPrice(item.variant.price * item.quantity)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div>
            <div className="bg-white rounded-2xl p-6 sticky top-24">
              <h2 className="font-display font-bold text-lg text-[#0D3B3B] mb-4">
                Order Summary
              </h2>

              {remaining > 0 && (
                <div className="bg-[#F4F1EC] rounded-lg p-3 mb-4">
                  <p className="text-xs text-[#1A1A1A]">
                    Add <span className="font-bold text-[#E85D04]">{formatPrice(remaining)}</span> for FREE shipping
                  </p>
                </div>
              )}

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-medium">
                    {shipping === 0 ? "FREE" : formatPrice(shipping)}
                  </span>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-4 mb-4">
                <div className="flex justify-between items-baseline">
                  <span className="font-display font-bold text-lg text-[#0D3B3B]">Total</span>
                  <span className="font-display font-bold text-xl text-[#0D3B3B]">
                    {formatPrice(total)}
                  </span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="btn-primary w-full text-center block flex items-center justify-center gap-2"
              >
                Checkout
                <ArrowRight size={18} />
              </Link>

              <div className="mt-4">
                <PaymentIcons />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
