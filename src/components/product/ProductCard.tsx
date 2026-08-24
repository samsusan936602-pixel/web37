"use client";

import Link from "next/link";
import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import type { Product } from "@/lib/types";
import { useCartStore, useToastStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const [hovered, setHovered] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const showToast = useToastStore((s) => s.showToast);

  const availableVariant =
    product.variants.find((v) => v.available) || product.variants[0];

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (availableVariant) {
      addItem(product, availableVariant, 1);
      showToast(`${product.title} added to cart`);
    }
  };

  return (
    <Link
      href={`/product/${product.slug}`}
      className="group block h-full"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative flex h-full flex-col overflow-hidden rounded-xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-[#F4F1EC]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.images[0]}
            alt={product.title}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
              hovered && product.images[1] ? "opacity-0" : "opacity-100"
            }`}
          />
          {product.images[1] && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={product.images[1]}
              alt={product.title}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                hovered ? "opacity-100" : "opacity-0"
              }`}
            />
          )}
          {product.compareAtPrice && (
            <span className="absolute top-3 left-3 bg-[#E85D04] text-white text-xs font-bold px-2 py-1 rounded">
              Sale
            </span>
          )}
          {/* Quick Add */}
          <div
            className={`absolute bottom-3 left-3 right-3 transition-all duration-300 ${
              hovered
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-2"
            }`}
          >
            <button
              onClick={handleAddToCart}
              className="w-full bg-[#FFB627] text-[#0D3B3B] font-bold py-2.5 rounded-lg flex items-center justify-center gap-2 hover:bg-[#E0A01F] transition-colors"
            >
              <ShoppingBag size={16} />
              Quick Add
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-1 flex-col p-4">
          <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
            {product.category.replace(/-/g, " ")}
          </p>
          <h3 className="min-h-10 font-medium text-sm text-[#1A1A1A] line-clamp-2 mb-2">
            {product.title}
          </h3>
          <div className="mt-auto flex items-center gap-2">
            <span className="font-display font-bold text-lg text-[#0D3B3B]">
              {formatPrice(product.price)}
            </span>
            {product.compareAtPrice && (
              <span className="text-sm text-gray-400 line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
