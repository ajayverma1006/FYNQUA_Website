import React from "react";
import {
  CheckCircle2,
  Eye,
  FileText,
  Headset,
  ReceiptText,
  User,
} from "lucide-react";
import { CLARITY_ITEMS, type ClarityItem } from "../../data/landingData";
import { SectionEyebrow } from "../common/SectionEyebrow";

const ClarityIcon: React.FC<{ icon: ClarityItem["icon"] }> = ({ icon }) => {
  const cls = "h-4 w-4 text-[#00206D]";
  switch (icon) {
    case "file":
      return <FileText className={cls} strokeWidth={1.8} />;
    case "checkCircle":
      return <CheckCircle2 className={cls} strokeWidth={1.8} />;
    case "eye":
      return <Eye className={cls} strokeWidth={1.8} />;
    case "user":
      return <User className={cls} strokeWidth={1.8} />;
    case "receipt":
      return <ReceiptText className={cls} strokeWidth={1.8} />;
    case "headset":
      return <Headset className={cls} strokeWidth={1.8} />;
  }
};

export const ClaritySection: React.FC = () => {
  return (
    <section id="security" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-[600px] text-center">
          <SectionEyebrow variant="navy" align="center">
            CLARITY AT EVERY STEP
          </SectionEyebrow>
          <h2 className="mt-4 font-display text-[32px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#00206D] sm:text-[40px]">
            Your business deserves clarity and confidence.
          </h2>
        </div>

        {/* Architectural 3x2 Hairline Grid */}
        <div className="mt-14 overflow-hidden border border-slate-200 bg-white">
          <div className="grid grid-cols-1 divide-y divide-slate-200 md:grid-cols-2 md:divide-y-0 lg:grid-cols-3">
            {CLARITY_ITEMS.map((item, idx) => {
              const isTopRowDesktop = idx < 3;
              const isNotLastColDesktop = (idx + 1) % 3 !== 0;
              const isNotLastColTablet = (idx + 1) % 2 !== 0;
              const isTopRowsTablet = idx < 4;

              return (
                <div
                  key={item.title}
                  className={`p-8 sm:p-10 ${
                    isNotLastColTablet ? "md:border-r md:border-slate-200" : ""
                  } ${
                    isTopRowsTablet ? "md:border-b md:border-slate-200" : ""
                  } ${
                    isNotLastColDesktop
                      ? "lg:border-r lg:border-slate-200"
                      : "lg:border-r-0"
                  } ${
                    isTopRowDesktop
                      ? "lg:border-b lg:border-slate-200"
                      : "lg:border-b-0"
                  }`}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F4F7FA]">
                    <ClarityIcon icon={item.icon} />
                  </div>
                  <h3 className="mt-5 font-display text-[16px] font-bold text-[#00206D]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
