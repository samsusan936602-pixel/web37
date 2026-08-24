import type { IconType } from "react-icons";
import {
  FaApplePay,
  FaCcAmex,
  FaCcDiscover,
  FaCcMastercard,
  FaCcPaypal,
  FaCcVisa,
  FaGooglePay,
} from "react-icons/fa";

type PaymentMethod = {
  label: string;
  Icon: IconType;
  className: string;
};

const paymentMethods: PaymentMethod[] = [
  { label: "Visa", Icon: FaCcVisa, className: "text-[#1A1F71]" },
  { label: "Mastercard", Icon: FaCcMastercard, className: "text-[#EB001B]" },
  { label: "American Express", Icon: FaCcAmex, className: "text-[#2E77BC]" },
  { label: "PayPal", Icon: FaCcPaypal, className: "text-[#003087]" },
  { label: "Apple Pay", Icon: FaApplePay, className: "text-black" },
  { label: "Google Pay", Icon: FaGooglePay, className: "text-[#4285F4]" },
  { label: "Discover", Icon: FaCcDiscover, className: "text-[#E86C18]" },
];

export function PaymentIcons() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {paymentMethods.map(({ label, Icon, className }) => (
        <div
          key={label}
          className="flex h-8 w-[3.15rem] items-center justify-center rounded-md border border-slate-200 bg-white/95 px-1.5"
        >
          <Icon
            aria-label={label}
            className={`h-5 w-auto ${className}`}
            role="img"
          />
        </div>
      ))}
    </div>
  );
}
