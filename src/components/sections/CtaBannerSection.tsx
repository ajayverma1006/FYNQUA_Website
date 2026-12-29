import React from "react";
import { Link } from "react-router-dom";
import { SectionEyebrow } from "../common/SectionEyebrow";

export const CtaBannerSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-[#116BF2] py-16 text-white sm:py-20">
      {/* Decorative translucent geometric rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full border-[36px] border-white/8"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-20 h-80 w-80 rounded-full border-[40px] border-white/8"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-[580px]">
            <SectionEyebrow variant="white">READY TO GROW?</SectionEyebrow>
            <h2 className="mt-4 font-display text-[34px] leading-[1.12] font-extrabold tracking-[-0.02em] text-white sm:text-[42px]">
              Aapki dukaan, ab ek banking point.
            </h2>
            <p className="mt-4 text-[14.5px] leading-relaxed text-blue-100/85">
              Join Fynqua and explore new ways to serve your customers and grow
              your business.
            </p>
          </div>

          <Link
            to="/get-started"
            className="inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-white px-8 text-[14px] font-semibold text-[#116BF2] shadow-lg shadow-[#00206D]/15 transition-all hover:-translate-y-0.5 hover:bg-blue-50"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
};
