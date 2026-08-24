"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingBag, Check, Truck, RefreshCw, Shield, ChevronRight } from "lucide-react";
import type { Product } from "@/lib/types";
import { useCartStore, useToastStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";

export function ProductDetail({ product }: { product: Product }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants.find((v) => v.available) || product.variants[0],
  );
  const addItem = useCartStore((s) => s.addItem);
  const showToast = useToastStore((s) => s.showToast);

  const handleAddToCart = () => {
    addItem(product, selectedVariant, 1);
    showToast(`${product.title} added to cart`);
  };

  return (
    <div className="bg-white">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
        <nav className="flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-[#0D3B3B]">Home</Link>
          <ChevronRight size={14} />
          <Link href="/shop" className="hover:text-[#0D3B3B]">Shop</Link>
          <ChevronRight size={14} />
          <Link href={`/shop?category=${product.category}`} className="hover:text-[#0D3B3B] capitalize">
            {product.category.replace(/-/g, " ")}
          </Link>
          <ChevronRight size={14} />
          <span className="text-[#0D3B3B] truncate">{product.title}</span>
        </nav>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Gallery */}
          <div>
            <motion.div
              key={selectedImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="relative aspect-square rounded-2xl overflow-hidden bg-[#F4F1EC] mb-4"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.images[selectedImage]}
                alt={product.title}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </motion.div>
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`relative w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                      selectedImage === i ? "border-[#FFB627]" : "border-transparent"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <p className="text-sm text-[#E85D04] font-semibold uppercase tracking-wider mb-2 capitalize">
              {product.category.replace(/-/g, " ")}
            </p>
            <h1 className="font-display font-bold text-3xl text-[#0D3B3B] mb-4">
              {product.title}
            </h1>
            <div className="flex items-center gap-3 mb-6">
              <span className="font-display font-bold text-3xl text-[#0D3B3B]">
                {formatPrice(selectedVariant.price)}
              </span>
              {product.compareAtPrice && (
                <span className="text-lg text-gray-400 line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
            </div>

            <p className="text-gray-600 leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Variants */}
            <div className="mb-6">
              <p className="text-sm font-semibold text-[#0D3B3B] mb-3">
                Select Option:
              </p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => (
                  <button
                    key={variant.id}
                    onClick={() => setSelectedVariant(variant)}
                    disabled={!variant.available}
                    className={`relative px-4 py-2.5 rounded-lg border-2 text-sm font-medium transition-all ${
                      selectedVariant.id === variant.id
                        ? "border-[#0D3B3B] bg-[#0D3B3B] text-white"
                        : variant.available
                          ? "border-gray-200 text-[#0D3B3B] hover:border-[#0D3B3B]"
                          : "border-gray-100 text-gray-300 cursor-not-allowed line-through"
                    }`}
                  >
                    {variant.title}
                    {!variant.available && (
                      <span className="ml-2 text-xs">(Sold Out)</span>
                    )}
                    {selectedVariant.id === variant.id && (
                      <Check size={14} className="inline ml-1" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              disabled={!selectedVariant.available}
              className="w-full bg-[#FFB627] text-[#0D3B3B] font-bold py-4 rounded-lg flex items-center justify-center gap-2 hover:bg-[#E0A01F] transition-all disabled:opacity-50 disabled:cursor-not-allowed mb-6"
            >
              <ShoppingBag size={20} />
              {selectedVariant.available ? "Add to Cart" : "Sold Out"}
            </button>

            {/* Features */}
            <div className="bg-[#F4F1EC] rounded-xl p-5 mb-6">
              <h3 className="font-display font-semibold text-sm text-[#0D3B3B] mb-3">
                Key Features
              </h3>
              <ul className="space-y-2">
                {product.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                    <Check size={16} className="text-[#0D3B3B] mt-0.5 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Trust icons */}
            <div className="grid grid-cols-3 gap-4">
              <div className="flex flex-col items-center text-center gap-2">
                <Truck size={20} className="text-[#0D3B3B]" />
                <span className="text-xs text-gray-600">Free Shipping $50+</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <RefreshCw size={20} className="text-[#0D3B3B]" />
                <span className="text-xs text-gray-600">7-Day Returns</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <Shield size={20} className="text-[#0D3B3B]" />
                <span className="text-xs text-gray-600">90-Day Warranty</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
