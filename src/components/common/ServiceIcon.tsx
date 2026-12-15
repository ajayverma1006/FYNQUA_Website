import React from "react";
import {
  ArrowLeftRight,
  Fingerprint,
  ReceiptText,
  Smartphone,
  CircleDollarSign,
  HandCoins,
  Dock,
  HeartHandshake

} from "lucide-react";

/**
 * Shared service icon resolver used across service strip, cards, and dashboard mockups.
 */
export const ServiceIcon: React.FC<{
  name: "fingerprint" | "transfer" | "smartphone" | "receipt" | "ime" | "pmt" | "pan" | "insurance";
  className?: string;
}> = ({ name, className = "h-4 w-4" }) => {
  switch (name) {
    case "fingerprint":
      return <Fingerprint className={className} strokeWidth={1.8} />;
    case "transfer":
      return <ArrowLeftRight className={className} strokeWidth={1.8} />;
    case "smartphone":
      return <Smartphone className={className} strokeWidth={1.8} />;
    case "receipt":
      return <ReceiptText className={className} strokeWidth={1.8} />;
    case "ime":
      return <CircleDollarSign className={className} strokeWidth={1.8} />;
    case "pmt":
      return <HandCoins className={className} strokeWidth={1.8} />;
    case "pan":
      return <Dock className={className} strokeWidth={1.8} />;
    case "insurance":
      return <HeartHandshake className={className} strokeWidth={1.8} />;
    default:
      return null;
  }
};
