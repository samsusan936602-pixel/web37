"use client";

import { useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Check, Lock, CreditCard } from "lucide-react";
import { useCartStore, useToastStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { PaymentIcons } from "@/components/payment/PaymentIcons";

type Step = 1 | 2 | 3;

const subscribeToCartHydration = (onStoreChange: () => void) =>
  useCartStore.persist.onFinishHydration(onStoreChange);

const getCartHydrationSnapshot = () => useCartStore.persist.hasHydrated();
const getCartHydrationServerSnapshot = () => false;

export function CheckoutContent() {
  const [step, setStep] = useState<Step>(1);
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    apartment: "",
    city: "",
    state: "",
    zip: "",
    phone: "",
  });
  const [paymentData, setPaymentData] = useState({
    cardholderName: "",
    cardNumber: "",
    expiry: "",
    cvc: "",
    billingZip: "",
  });
  const router = useRouter();
  const { items, getSubtotal, clearCart } = useCartStore();
  const showToast = useToastStore((s) => s.showToast);
  const isCartHydrated = useSyncExternalStore(
    subscribeToCartHydration,
    getCartHydrationSnapshot,
    getCartHydrationServerSnapshot,
  );

  if (!isCartHydrated) return null;

  const subtotal = getSubtotal();
  const shipping = subtotal >= siteConfig.shipping.freeShippingThreshold ? 0 : 5.99;
  const tax = subtotal * 0.07;
  const total = subtotal + shipping + tax;

  if (items.length === 0 && step !== 3) {
    return (
      <div className="bg-[#F4F1EC] min-h-[70vh] flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Your cart is empty.</p>
          <Link href="/shop" className="btn-primary inline-block">Browse Products</Link>
        </div>
      </div>
    );
  }

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep((step + 1) as Step);
    } else {
      // Final step: simulate order
      setPaymentData({
        cardholderName: "",
        cardNumber: "",
        expiry: "",
        cvc: "",
        billingZip: "",
      });
      clearCart();
      showToast("Order placed successfully!");
      router.push("/checkout/confirmation");
    }
  };

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const updatePaymentField = (field: keyof typeof paymentData, value: string) => {
    setPaymentData((prev) => ({ ...prev, [field]: value }));
  };

  const steps = [
    { num: 1, label: "Contact" },
    { num: 2, label: "Address" },
    { num: 3, label: "Review" },
  ];

  return (
    <div className="bg-[#F4F1EC] min-h-screen">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="font-display font-bold text-3xl text-[#0D3B3B] mb-8">
          Checkout
        </h1>

        {/* Steps */}
        <div className="flex items-center gap-2 mb-8">
          {steps.map((s, i) => (
            <div key={s.num} className="flex items-center gap-2">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                  step >= s.num ? "bg-[#0D3B3B] text-white" : "bg-white text-gray-400"
                }`}
              >
                {step > s.num ? <Check size={16} /> : s.num}
              </div>
              <span className={`text-sm font-medium ${step >= s.num ? "text-[#0D3B3B]" : "text-gray-400"}`}>
                {s.label}
              </span>
              {i < steps.length - 1 && (
                <div className={`w-12 h-0.5 ${step > s.num ? "bg-[#0D3B3B]" : "bg-gray-200"}`} />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleNext} className="bg-white rounded-2xl p-6">
              {step === 1 && (
                <div className="space-y-4">
                  <h2 className="font-display font-bold text-lg text-[#0D3B3B] mb-4">
                    Contact Information
                  </h2>
                  <div>
                    <label className="block text-sm font-medium text-[#0D3B3B] mb-1">Email</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-[#FFB627]"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#0D3B3B] mb-1">First Name</label>
                      <input
                        type="text"
                        required
                        value={formData.firstName}
                        onChange={(e) => updateField("firstName", e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-[#FFB627]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#0D3B3B] mb-1">Last Name</label>
                      <input
                        type="text"
                        required
                        value={formData.lastName}
                        onChange={(e) => updateField("lastName", e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-[#FFB627]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#0D3B3B] mb-1">Phone</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-[#FFB627]"
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full">Continue to Shipping</button>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <h2 className="font-display font-bold text-lg text-[#0D3B3B] mb-4">
                    Shipping Address
                  </h2>
                  <div>
                    <label className="block text-sm font-medium text-[#0D3B3B] mb-1">Address</label>
                    <input
                      type="text"
                      required
                      value={formData.address}
                      onChange={(e) => updateField("address", e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-[#FFB627]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#0D3B3B] mb-1">Apartment, suite, etc. (optional)</label>
                    <input
                      type="text"
                      value={formData.apartment}
                      onChange={(e) => updateField("apartment", e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-[#FFB627]"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#0D3B3B] mb-1">City</label>
                      <input
                        type="text"
                        required
                        value={formData.city}
                        onChange={(e) => updateField("city", e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-[#FFB627]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#0D3B3B] mb-1">State</label>
                      <input
                        type="text"
                        required
                        value={formData.state}
                        onChange={(e) => updateField("state", e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-[#FFB627]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#0D3B3B] mb-1">ZIP</label>
                      <input
                        type="text"
                        required
                        value={formData.zip}
                        onChange={(e) => updateField("zip", e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-[#FFB627]"
                      />
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button type="button" onClick={() => setStep(1)} className="btn-secondary">Back</button>
                    <button type="submit" className="btn-primary flex-1">Continue to Review</button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <h2 className="font-display font-bold text-lg text-[#0D3B3B] mb-4">
                    Review Your Order
                  </h2>

                  <div className="space-y-3 mb-4">
                    {items.map((item) => (
                      <div key={`${item.product.id}-${item.variant.id}`} className="flex gap-3 items-center">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.product.images[0]}
                          alt={item.product.title}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-[#1A1A1A] line-clamp-1">{item.product.title}</p>
                          <p className="text-xs text-gray-500">{item.variant.title} x {item.quantity}</p>
                        </div>
                        <span className="font-bold text-[#0D3B3B]">{formatPrice(item.variant.price * item.quantity)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-lg border border-gray-200 p-4">
                    <div className="mb-4 flex items-center gap-2 text-sm text-[#0D3B3B]">
                      <CreditCard size={16} />
                      <span className="font-semibold">Payment Details</span>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label htmlFor="cardholder-name" className="mb-1 block text-sm font-medium text-[#0D3B3B]">Name on Card</label>
                        <input
                          id="cardholder-name"
                          name="cardholder-name"
                          type="text"
                          required
                          autoComplete="cc-name"
                          value={paymentData.cardholderName}
                          onChange={(e) => updatePaymentField("cardholderName", e.target.value)}
                          className="w-full rounded-lg border border-gray-200 px-4 py-2.5 focus:border-[#FFB627] focus:outline-none"
                          placeholder="Name as shown on card"
                        />
                      </div>
                      <div>
                        <label htmlFor="card-number" className="mb-1 block text-sm font-medium text-[#0D3B3B]">Card Number</label>
                        <input
                          id="card-number"
                          name="card-number"
                          type="text"
                          required
                          inputMode="numeric"
                          autoComplete="cc-number"
                          pattern="[0-9 ]{15,23}"
                          value={paymentData.cardNumber}
                          onChange={(e) => updatePaymentField("cardNumber", e.target.value.replace(/[^0-9 ]/g, ""))}
                          className="w-full rounded-lg border border-gray-200 px-4 py-2.5 focus:border-[#FFB627] focus:outline-none"
                          placeholder="1234 5678 9012 3456"
                        />
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <label htmlFor="card-expiry" className="mb-1 block text-sm font-medium text-[#0D3B3B]">Expiry</label>
                          <input
                            id="card-expiry"
                            name="card-expiry"
                            type="text"
                            required
                            inputMode="numeric"
                            autoComplete="cc-exp"
                            pattern="(0[1-9]|1[0-2])/[0-9]{2}"
                            value={paymentData.expiry}
                            onChange={(e) => updatePaymentField("expiry", e.target.value.replace(/[^0-9/]/g, ""))}
                            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 focus:border-[#FFB627] focus:outline-none"
                            placeholder="MM/YY"
                          />
                        </div>
                        <div>
                          <label htmlFor="card-cvc" className="mb-1 block text-sm font-medium text-[#0D3B3B]">CVC</label>
                          <input
                            id="card-cvc"
                            name="card-cvc"
                            type="text"
                            required
                            inputMode="numeric"
                            autoComplete="cc-csc"
                            pattern="[0-9]{3,4}"
                            value={paymentData.cvc}
                            onChange={(e) => updatePaymentField("cvc", e.target.value.replace(/\D/g, ""))}
                            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 focus:border-[#FFB627] focus:outline-none"
                            placeholder="123"
                          />
                        </div>
                        <div>
                          <label htmlFor="billing-zip" className="mb-1 block text-sm font-medium text-[#0D3B3B]">Billing ZIP</label>
                          <input
                            id="billing-zip"
                            name="billing-zip"
                            type="text"
                            required
                            inputMode="numeric"
                            autoComplete="postal-code"
                            value={paymentData.billingZip}
                            onChange={(e) => updatePaymentField("billingZip", e.target.value)}
                            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 focus:border-[#FFB627] focus:outline-none"
                            placeholder="10001"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#F4F1EC] rounded-lg p-4 mb-4">
                    <div className="flex items-center gap-2 text-sm text-[#0D3B3B] mb-2">
                      <CreditCard size={16} />
                      <span className="font-semibold">Payment Method</span>
                    </div>
                    <p className="text-xs text-gray-500 mb-2">This checkout does not process or store payment details.</p>
                    <PaymentIcons />
                  </div>

                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
                    <Lock size={14} />
                    <span>Your information is encrypted and secure.</span>
                  </div>

                  <div className="flex gap-3">
                    <button type="button" onClick={() => setStep(2)} className="btn-secondary">Back</button>
                    <button type="submit" className="btn-primary flex-1">Place Order — {formatPrice(total)}</button>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Summary */}
          <div>
            <div className="bg-white rounded-2xl p-6 sticky top-24">
              <h2 className="font-display font-bold text-lg text-[#0D3B3B] mb-4">
                Order Summary
              </h2>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal ({items.length} items)</span>
                  <span className="font-medium">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-medium">{shipping === 0 ? "FREE" : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Tax (7%)</span>
                  <span className="font-medium">{formatPrice(tax)}</span>
                </div>
              </div>
              <div className="border-t border-gray-100 pt-4">
                <div className="flex justify-between items-baseline">
                  <span className="font-display font-bold text-lg text-[#0D3B3B]">Total</span>
                  <span className="font-display font-bold text-xl text-[#0D3B3B]">{formatPrice(total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
