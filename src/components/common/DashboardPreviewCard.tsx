import React from "react";
import { ArrowLeftRight, FileText, LayoutGrid, User } from "lucide-react";
import { ServiceIcon } from "./ServiceIcon";

interface DashboardPreviewCardProps {
  variant?: "floating" | "phone";
  className?: string;
}

const QUICK_SERVICES = [
  { label: "AEPS", icon: "fingerprint" as const },
  { label: "Money Transfer", icon: "transfer" as const },
  { label: "Recharge", icon: "smartphone" as const },
  { label: "Bill Payments", icon: "receipt" as const },
];

/**
 * Reusable mobile dashboard UI preview card shared between the Hero composite
 * and the "Your Fynqua Dashboard" phone mockup section.
 */
export const DashboardPreviewCard: React.FC<DashboardPreviewCardProps> = ({
  variant = "floating",
  className = "",
}) => {
  const isPhone = variant === "phone";

  return (
    <div
      className={`bg-white text-[#0F172A] ${
        isPhone
          ? "rounded-[24px] px-4 pt-5 pb-3"
          : "rounded-xl border border-slate-200/80 p-4 shadow-[0_24px_60px_-12px_rgba(0,16,64,0.45)]"
      } ${className}`}
    >
      {/* Greeting header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] font-medium text-slate-400">Good morning</p>
          <p className="font-display text-[13px] font-bold text-[#00206D]">
            Rajesh Kumar
          </p>
        </div>
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#00206D] text-[10px] font-bold text-white">
          RK
        </div>
      </div>

      {/* Balance card */}
      <div className="relative mt-3 overflow-hidden rounded-xl bg-gradient-to-br from-[#002274] to-[#001752] p-3.5 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-5 -right-5 h-20 w-20 rounded-full border-[10px] border-white/10"
        />
        <p className="text-[10px] font-medium text-blue-200/80">
          Available balance
        </p>
        <p className="mt-1 font-display text-[20px] font-bold tracking-tight">
          ₹24,850.00
        </p>
        <p className="mt-2 text-[9px] text-blue-200/60">Illustrative sample</p>
      </div>

      {/* Quick services */}
      <div className="mt-3.5">
        <p className="text-[10px] font-semibold text-[#00206D]">
          Quick services
        </p>
        <div className="mt-2 grid grid-cols-4 gap-2">
          {QUICK_SERVICES.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center gap-1.5 text-center"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F4F7FA] text-[#00206D]">
                <ServiceIcon name={item.icon} className="h-4 w-4" />
              </div>
              <span className="text-[8.5px] leading-tight font-medium text-slate-500">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent activity */}
      <div className="mt-3.5">
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-semibold text-[#00206D]">
            Recent activity
          </p>
          <span className="text-[9.5px] font-semibold text-[#116BF2]">
            View all
          </span>
        </div>
        <div className="mt-2 flex items-center justify-between rounded-lg bg-[#F4F7FA] px-2.5 py-2">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-white text-[#00206D] shadow-2xs">
              <ArrowLeftRight className="h-3.5 w-3.5" strokeWidth={1.8} />
            </div>
            <div>
              <p className="text-[10px] font-semibold text-[#0F172A]">
                Money Transfer
              </p>
              <p className="text-[8.5px] text-slate-400">Today · 10:42 AM</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold text-[#00206D]">₹2,500</p>
            <p className="text-[8.5px] font-medium text-[#116BF2]">Completed</p>
          </div>
        </div>
      </div>

      {/* Bottom tab bar inside phone variant */}
      {isPhone && (
        <div className="mt-4 flex items-center justify-around border-t border-slate-100 pt-2.5 text-slate-400">
          <LayoutGrid className="h-4 w-4 text-[#00206D]" strokeWidth={1.9} />
          <ArrowLeftRight className="h-4 w-4" strokeWidth={1.7} />
          <FileText className="h-4 w-4" strokeWidth={1.7} />
          <User className="h-4 w-4" strokeWidth={1.7} />
        </div>
      )}
    </div>
  );
};
