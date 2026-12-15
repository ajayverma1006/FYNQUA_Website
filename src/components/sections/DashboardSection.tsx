import React from "react";
import { CheckCircle2, TrendingUp, User } from "lucide-react";
import { SectionEyebrow } from "../common/SectionEyebrow";
import { DashboardPreviewCard } from "../common/DashboardPreviewCard";

const HIGHLIGHTS = [
  "Simple service access",
  "Clear transaction status",
  "Earnings at a glance",
];

export const DashboardSection: React.FC = () => {
  return (
    <section className="bg-[#F4F7FA] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content */}
          <div className="lg:col-span-5">
            <SectionEyebrow variant="blue">YOUR FYNQUA DASHBOARD</SectionEyebrow>
            <h2 className="mt-4 font-display text-[36px] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#00206D] sm:text-[44px]">
              Your business,
              <br />
              managed from
              <br />
              one place.
            </h2>

            <p className="mt-5 max-w-[380px] text-[15px] leading-relaxed text-slate-500">
              Access your essential services and transaction information through
              one convenient platform.
            </p>

            <ul className="mt-7 space-y-3.5">
              {HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-[14px] font-medium text-[#0F172A]"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-slate-500"
                    strokeWidth={1.8}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-7 text-[11px] text-slate-400">
              Product interface shown with illustrative sample data.
            </p>
          </div>

          {/* Right Smartphone Mockup */}
          <div className="relative flex justify-center lg:col-span-7">
            <div className="relative flex items-center justify-center py-6 sm:px-12">
              {/* Faint concentric decorative rings */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[370px] w-[370px] rounded-full border border-[#00206D]/8 sm:h-[460px] sm:w-[460px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[290px] w-[290px] rounded-full border border-[#00206D]/6 sm:h-[360px] sm:w-[360px]"
              />

              {/* Smartphone Frame */}
              <div className="relative z-10 w-[275px] rounded-[36px] border-[6px] border-[#00206D] bg-white p-1.5 shadow-[0_30px_70px_-15px_rgba(0,32,109,0.28)] sm:w-[295px]">
                {/* Top speaker notch */}
                <div
                  aria-hidden="true"
                  className="mx-auto mt-1.5 h-1 w-12 rounded-full bg-[#00206D]"
                />
                <DashboardPreviewCard variant="phone" />
              </div>

              {/* Floating Top-Right Earnings Card */}
              <div className="absolute top-14 -right-2 z-20 rounded-xl bg-white px-4 py-3 shadow-xl sm:right-2 sm:top-16">
                <p className="text-[9.5px] font-medium text-slate-400">
                  This month
                </p>
                <p className="mt-0.5 font-display text-[20px] font-extrabold text-[#00206D]">
                  ₹1,840
                </p>
                <div className="mt-1 flex items-center gap-1 text-[9.5px] font-semibold text-[#116BF2]">
                  <TrendingUp className="h-3 w-3" strokeWidth={2.2} />
                  <span>Earnings summary</span>
                </div>
              </div>

              {/* Floating Bottom-Left Customers Card */}
              <div className="absolute bottom-12 -left-2 z-20 flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-xl sm:bottom-14 sm:left-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#00206D] text-white">
                  <User className="h-4 w-4" strokeWidth={2} />
                </div>
                <div>
                  <p className="font-display text-[15px] font-extrabold text-[#00206D]">
                    248
                  </p>
                  <p className="text-[9.5px] font-medium text-slate-400">
                    Customers served
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
