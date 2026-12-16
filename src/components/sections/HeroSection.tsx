import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Store } from "lucide-react";
import { SectionEyebrow } from "../common/SectionEyebrow";
import { DashboardPreviewCard } from "../common/DashboardPreviewCard";

export const HeroSection: React.FC = () => {
  return (
    <section className="bg-navy-grid relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="lg:col-span-6">
            {/* <SectionEyebrow variant="white">
              FOR RETAILERS &amp; DISTRIBUTORS
            </SectionEyebrow> */}
            <div className="[&_*]:!text-[10px] lg:[&_*]:!text-[14px]">
              <SectionEyebrow variant="white">
                FOR RETAILERS &amp; DISTRIBUTORS
              </SectionEyebrow>
            </div>

            {/* <h1 className="mt-5 font-display text-[72px] leading-[1.06] font-extrabold tracking-[-0.025em] text-white sm:text-[52px] lg:text-[58px]"> */}
            <h1 className="mt-5 font-display text-[54px] leading-[56.45px] font-black tracking-normal text-white lg:text-[72px] lg:leading-[1.06] lg:font-extrabold lg:tracking-[-0.025em]">
              Turn your shop
              <br />
              into a banking
              <br />
              point.
            </h1>

            {/* <p className="mt-6 max-w-[430px] text-[15.5px] leading-[1.65] text-blue-100/75 sm:text-[16px]"> */}
            <p className="mt-6 max-w-[430px] text-[14px] leading-[1.65] text-blue-100/75 lg:text-[20.28px]">
              Banking, payments aur recharge, ek hi dashboard se, apni dukaan
              par. Har transaction par kamai.
            </p>

            <div className="mt-8">
              <Link
                to="/auth/login"
                // className="inline-flex h-12 items-center gap-3 rounded-full bg-white px-7 text-[14px] font-semibold text-[#00206D] shadow-lg shadow-[#001242]/30 transition-all hover:-translate-y-0.5 hover:bg-blue-50"
                className="inline-flex h-12 items-center gap-3 rounded-full bg-white px-7 text-[11.52px] lg:text-[16.9px] font-semibold text-[#00206D] shadow-lg shadow-[#001242]/30 transition-all hover:-translate-y-0.5 hover:bg-blue-50"
              >
                <span>Become a Fynqua Partner</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </Link>
            </div>

            {/* <p className="mt-8 text-[10.5px] font-bold uppercase tracking-[0.18em] text-white/90"> */}
            <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.18em] text-white/90 lg:text-[12.39px]">
              OWN THE COUNTER.{" "}
              <span className="font-semibold text-blue-200/60">
                OWN THE INCOME.
              </span>
            </p>
          </div>

          {/* Right Composite Visual Column */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-[520px] pb-10 sm:pl-14 sm:pb-12">
              {/* Photo Container with arch top-left corner */}
              <div className="relative overflow-hidden rounded-tl-[96px] rounded-tr-2xl rounded-b-2xl bg-[#001752] shadow-2xl">
                <img
                  src="/images/hero-retailer.png"
                  alt="Indian shopkeeper standing behind his retail store counter"
                  className="aspect-[4/4.2] w-full object-cover object-center sm:aspect-[4/3.8]"
                />
                {/* Subtle navy tint for cohesive visual blend */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#001B5E]/55 via-transparent to-[#001B5E]/15"
                />

                {/* Top-right floating badge */}
                {/* <div className="absolute top-4 right-4 flex items-center gap-2.5 rounded-xl bg-white px-3.5 py-2.5 shadow-lg sm:top-5 sm:right-5"> */}
                <div className="absolute top-4 right-3 flex origin-top-right scale-[0.80] items-center gap-2.5 rounded-xl bg-white px-3.5 py-2.5 shadow-lg sm:top-5 sm:right-5 sm:scale-100">  
                  <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#00206D] text-white">
                    <Store className="h-3.5 w-3.5" strokeWidth={2} />
                  </div>
                  {/* <span className="text-[11.5px] font-semibold text-[#0F172A]"> */}
                  <span className="text-[9.26px] font-semibold text-[#0F172A] sm:text-[7.41px] lg:text-[12.39px]">
                    Your shop. More services.
                  </span>
                </div>
              </div>

              {/* Overlapping Mobile Dashboard Card (Bottom-left) */}
              {/* <div className="relative z-10 -mt-28 w-[245px] sm:absolute sm:bottom-0 sm:left-0 sm:mt-0 sm:w-[258px]">
                <DashboardPreviewCard variant="floating" />
              </div> */}
              <div className="absolute left-0 top-[52%] z-10 w-[245px] origin-top-left scale-100 sm:bottom-0 sm:left-0 sm:top-auto sm:w-[258px] sm:scale-100">
                <DashboardPreviewCard
                  variant="floating"
                  className="border-[6px] border-[#FFFFFF40] max-w-[200px]"
                />
              </div>

              {/* Bottom-right Transaction Successful Toast */}
              {/* <div className="absolute right-0 bottom-3 z-20 flex items-center gap-2.5 rounded-xl bg-white px-3.5 py-2.5 shadow-xl sm:-right-2 sm:bottom-6"> */}
              <div className="absolute right-0 bottom-3 z-20 flex origin-bottom-right scale-[0.80] items-center gap-2.5 rounded-xl bg-white px-3.5 py-2.5 shadow-xl sm:-right-2 sm:bottom-6 sm:scale-100">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#00206D]/10 text-[#00206D]">
                  <CheckCircle2 className="h-4 w-4" strokeWidth={2.2} />
                </div>
                <div>
                  <p className="text-[9.5px] font-medium text-slate-400">
                    Transaction
                  </p>
                  <p className="text-[12px] font-bold text-[#00206D]">
                    Successful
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
