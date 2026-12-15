import React from "react";
import { TrendingUp } from "lucide-react";
import { SectionEyebrow } from "../common/SectionEyebrow";
import { ServiceIcon } from "../common/ServiceIcon";

const BENTO_SERVICES = [
  { label: "AEPS", icon: "fingerprint" as const },
  { label: "Money Transfer", icon: "transfer" as const },
  { label: "Mobile Recharge", icon: "smartphone" as const },
  { label: "Bill Payments", icon: "receipt" as const },
  { label: "Prabhu Money Transfer ", icon: "pmt" as const },
  { label: "International Money Express ", icon: "ime" as const },
  { label: "PAN Card Application", icon: "pan" as const },
  { label: "Insurance Services", icon: "insurance" as const },
  
];

const BAR_HEIGHTS = [24, 34, 48, 66, 56, 78, 92];

const QUICK_STEPS = [
  { number: "1", label: "Register", active: false },
  { number: "2", label: "Verify", active: false },
  { number: "3", label: "Start serving", active: true },
];

export const PossibilitiesSection: React.FC = () => {
  return (
    <section className="bg-[#F4F7FA] py-20 sm:py-24 lg:py-28" id="possibilities">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-[640px] text-center">
          <SectionEyebrow variant="navy" align="center">
            BUILT FOR EVERYDAY BUSINESS
          </SectionEyebrow>
          <h2 className="mt-4 font-display text-[32px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#00206D] sm:text-[40px]">
            One platform. More possibilities for your business.
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Card 01: Dark Navy */}
          <div className="relative overflow-hidden rounded-sm bg-[#001F6B] p-8 text-white sm:p-10 lg:col-span-6">
            <span className="text-[11px] font-semibold tracking-wider text-blue-200/50">
              01
            </span>

            <div className="mt-10 grid grid-cols-1 items-end gap-8 sm:grid-cols-12">
              <div className="sm:col-span-5">
                <h3 className="font-display text-[24px] leading-[1.2] font-bold tracking-tight">
                  One
                  <br />
                  Dashboard.
                  <br />
                  Every Service.
                </h3>
                <p className="mt-4 text-[13px] leading-relaxed text-blue-100/70">
                  Access essential financial services through a unified
                  platform.
                </p>
              </div>

              {/* Peeking Services Card */}
              <div className="sm:col-span-7 sm:-mr-10 sm:-mb-10">
                <div className="rounded-tl-xl rounded-tr-xl bg-white p-5 text-[#0F172A] shadow-xl sm:rounded-tr-none">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-[#00206D]">
                      Services
                    </span>
                    <span className="text-[10px] font-semibold text-[#116BF2]">
                      View all
                    </span>
                  </div>
                  <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                    {BENTO_SERVICES.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center gap-2 rounded-md bg-[#F4F7FA] px-2.5 py-2.5"
                      >
                        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-[#00206D]/10 text-[#00206D]">
                          <ServiceIcon name={item.icon} className="h-3.5 w-3.5" />
                        </div>
                        <span className="truncate text-[10px] font-semibold text-[#0F172A]">
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 02: Earnings */}
          <div className="flex flex-col justify-between rounded-sm bg-white p-8 sm:p-10 lg:col-span-6">
            <div>
              <span className="text-[11px] font-semibold tracking-wider text-slate-400">
                02
              </span>

              {/* Visual Row: Ring Gauge + Bar Chart */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-6">
                {/* Circular Ring */}
                <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full border-[10px] border-[#C5DAF8] bg-white text-center">
                  <TrendingUp
                    className="h-4 w-4 text-[#00206D]"
                    strokeWidth={2.2}
                  />
                  <span className="mt-0.5 text-[9px] font-medium text-slate-400">
                    Earnings
                  </span>
                  <span className="font-display text-[13px] font-extrabold text-[#00206D]">
                    +18.4%
                  </span>
                </div>

                {/* Bar Chart */}
                <div
                  className="flex h-28 items-end gap-2.5 pr-2"
                  aria-hidden="true"
                >
                  {BAR_HEIGHTS.map((height, idx) => {
                    const isLast = idx === BAR_HEIGHTS.length - 1;
                    return (
                      <div
                        key={idx}
                        style={{ height: `${height}%` }}
                        className={`w-3.5 rounded-t-[2px] ${
                          isLast ? "bg-[#00206D]" : "bg-[#DCE4F0]"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="font-display text-[22px] font-bold tracking-tight text-[#00206D]">
                Earn on Every Transaction.
              </h3>
              <p className="mt-2.5 max-w-[420px] text-[13.5px] leading-relaxed text-slate-500">
                Serve your customers with everyday financial services while
                creating an additional income opportunity.
              </p>
            </div>
          </div>

          {/* Card 03: Start Light (Full Width) */}
          <div className="rounded-sm bg-white p-8 sm:p-10 lg:col-span-12">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-[440px]">
                <span className="text-[11px] font-semibold tracking-wider text-slate-400">
                  03
                </span>
                <h3 className="mt-4 font-display text-[22px] leading-[1.25] font-bold tracking-tight text-[#00206D] sm:text-[24px]">
                  Start Light.
                  <br />
                  Kam Setup, Jaldi Shuruaat.
                </h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-slate-500">
                  Get started with a straightforward onboarding experience,
                  subject to the approved registration process.
                </p>
              </div>

              {/* 3-Step Horizontal Stepper */}
              <div className="flex items-center justify-between gap-3 sm:justify-start sm:gap-6 lg:pr-8">
                {QUICK_STEPS.map((step, index) => (
                  <React.Fragment key={step.number}>
                    <div className="flex flex-col items-center gap-2.5 text-center">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-full text-[13px] font-bold text-white shadow-sm ${
                          step.active ? "bg-[#116BF2]" : "bg-[#00206D]"
                        }`}
                      >
                        {step.number}
                      </div>
                      <span className="text-[11.5px] font-semibold text-[#0F172A]">
                        {step.label}
                      </span>
                    </div>
                    {index < QUICK_STEPS.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="-mt-6 h-[1px] w-10 border-t border-dashed border-slate-300 sm:w-20"
                      />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
