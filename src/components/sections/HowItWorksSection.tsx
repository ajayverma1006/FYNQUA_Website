import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Store,
  TrendingUp,
  User,
  Wallet,
} from "lucide-react";
import { ONBOARDING_STEPS, type OnboardingStep } from "../../data/landingData";
import { SectionEyebrow } from "../common/SectionEyebrow";

const StepIcon: React.FC<{ icon: OnboardingStep["icon"] }> = ({ icon }) => {
  switch (icon) {
    case "user":
      return <User className="h-4 w-4" strokeWidth={1.9} />;
    case "wallet":
      return <Wallet className="h-4 w-4" strokeWidth={1.9} />;
    case "store":
      return <Store className="h-4 w-4" strokeWidth={1.9} />;
    case "trending":
      return <TrendingUp className="h-4 w-4" strokeWidth={1.9} />;
  }
};

export const HowItWorksSection: React.FC = () => {
  return (
    <section
      id="how-it-works"
      className="bg-navy-grid-dense py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Column */}
          <div className="lg:col-span-5">
            <SectionEyebrow variant="white">HOW IT WORKS</SectionEyebrow>
            <h2 className="mt-4 font-display text-[36px] leading-[1.1] font-extrabold tracking-[-0.025em] text-white sm:text-[44px]">
              Getting started
              <br />
              is simple.
            </h2>
            <p className="mt-5 max-w-[360px] text-[15px] leading-relaxed text-blue-100/70">
              Start offering financial services to your customers through a
              straightforward onboarding journey.
            </p>

            {/* Desktop CTA */}
            <div className="mt-8 hidden lg:block">
              <Link
                to="/get-started"
                className="inline-flex h-12 items-center gap-3 rounded-full bg-white px-7 text-[14px] font-semibold text-[#00206D] transition-all hover:-translate-y-0.5 hover:bg-blue-50"
              >
                <span>Start your journey</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </Link>
            </div>
          </div>

          {/* Right Vertical Timeline */}
          <div className="relative lg:col-span-7">
            <div className="relative space-y-0">
              {ONBOARDING_STEPS.map((step, index) => {
                const isLast = index === ONBOARDING_STEPS.length - 1;
                return (
                  <div
                    key={step.number}
                    className={`relative flex items-start gap-6 py-6 ${
                      !isLast ? "border-b border-white/10" : ""
                    }`}
                  >
                    {/* Vertical connector line */}
                    {!isLast && (
                      <div
                        aria-hidden="true"
                        className="absolute top-[62px] bottom-[-22px] left-[22px] w-[1.5px] bg-white/15"
                      />
                    )}

                    {/* Number + Icon Circle */}
                    <div className="relative z-10 flex flex-col items-start">
                      <span className="mb-1.5 text-[10px] font-semibold tracking-wider text-blue-200/50">
                        {step.number}
                      </span>
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#116BF2] text-white shadow-md shadow-[#116BF2]/30">
                        <StepIcon icon={step.icon} />
                      </div>
                    </div>

                    {/* Text */}
                    <div className="pt-5">
                      <h3 className="font-display text-[20px] font-bold text-white">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-blue-100/70">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Mobile CTA */}
            <div className="mt-8 lg:hidden">
              <Link
                to="/auth/login"
                className="inline-flex h-12 items-center gap-3 rounded-full bg-white px-7 text-[14px] font-semibold text-[#00206D]"
              >
                <span>Start your journey</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
