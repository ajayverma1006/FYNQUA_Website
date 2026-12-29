import React, { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import {
  SERVICES_DETAIL_LIST,
  type ServiceDetailData,
  type ServiceSlug,
} from "../data/servicesData";

function resolveSlug(
  paramSlug: string | undefined,
  hash: string,
  search: string
): ServiceSlug {
  const fromQuery = new URLSearchParams(search).get("service");
  const candidate = (
    paramSlug ||
    fromQuery ||
    hash.replace(/^#/, "")
  ).toLowerCase();
  const match = SERVICES_DETAIL_LIST.find((s) => s.slug === candidate);
  return match ? match.slug : "aeps";
}

export const ServicesPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const location = useLocation();

  const activeSlug = resolveSlug(slug, location.hash, location.search);
  const [activeHighlightId, setActiveHighlightId] =
    useState<string>("cash-withdrawal");

  const activeService: ServiceDetailData =
    SERVICES_DETAIL_LIST.find((s) => s.slug === activeSlug) ??
    SERVICES_DETAIL_LIST[0];

  useEffect(() => {
    if (activeService.highlights && activeService.highlights.length > 0) {
      setActiveHighlightId(activeService.highlights[0].id);
    }
  }, [activeService]);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = `${activeService.tabLabel} — Fynqua Services`;
    return () => {
      document.title = prevTitle;
    };
  }, [activeService.tabLabel]);

  const activeHighlight =
    activeService.highlights?.find((h) => h.id === activeHighlightId) ??
    activeService.highlights?.[0];

  return (
    <div className="bg-white">
      {/* 1. Service Hero (Mobile-first) */}
      <section className="bg-light-grid relative overflow-hidden pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
        {/* Faint concentric arc background accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-8 left-1/2 h-[300px] w-[300px] -translate-x-1/2 rounded-full border border-[#00206D]/5 sm:h-[460px] sm:w-[460px]"
        />

        <div className="relative z-10 mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="mx-auto max-w-[660px] text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#00206D] sm:text-[12px] sm:normal-case sm:tracking-normal">
              {activeService.eyebrow}
            </p>

            <h1 className="mt-3 font-display text-[32px] leading-[1.08] font-extrabold tracking-[-0.025em] text-[#00206D] sm:mt-4 sm:text-[46px] lg:text-[54px]">
              {activeService.heroTitle}
            </h1>

            <p className="mx-auto mt-4 max-w-[500px] text-[13.5px] leading-relaxed text-slate-600 sm:mt-5 sm:text-[15.5px]">
              {activeService.heroDescription}
            </p>

            <div className="mt-6 sm:mt-7">
              <Link
                to="/get-started"
                className="inline-flex h-11 items-center justify-center rounded-full bg-[#00206D] px-7 text-[13px] font-semibold text-white shadow-sm transition-colors hover:bg-[#032B86] sm:px-8 sm:text-[13.5px]"
              >
                Get Started
              </Link>
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl bg-[#EBF1F8] shadow-sm sm:mt-12">
            <img
              src={activeService.heroImage}
              alt={activeService.heroImageAlt}
              className="aspect-[16/10] w-full object-cover object-center sm:aspect-[16/8.2] lg:aspect-[16/6.8]"
            />
          </div>
        </div>
      </section>

      {/* 2. Story / Feature Highlight Section (Mobile-first) */}
      <section className="bg-[#F4F7FA] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1040px] px-5 sm:px-8">
          <h2 className="mx-auto max-w-[560px] text-center font-display text-[26px] leading-[1.16] font-extrabold tracking-[-0.02em] text-[#00206D] sm:text-[36px] lg:text-[40px]">
            {activeService.storyTitle}
          </h2>

          {activeService.storyLayout === "highlights" &&
          activeService.highlights ? (
            <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-14 lg:grid-cols-12 lg:items-center lg:gap-x-14 lg:gap-y-8">
              {/* Interactive Sub-Feature Items */}
              <div className="order-1 flex flex-col items-center gap-2 text-center lg:order-none lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:items-start lg:gap-2.5 lg:text-left">
                {activeService.highlights.map((item) => {
                  const isTabActive = item.id === activeHighlight?.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveHighlightId(item.id)}
                      className={`font-display text-[20px] leading-snug font-extrabold tracking-tight transition-colors sm:text-[24px] lg:text-[28px] ${
                        isTabActive
                          ? "text-[#00206D]"
                          : "text-[#B8C2D6] hover:text-[#00206D]/70"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              {/* Portrait Image */}
              <div className="order-2 mx-auto w-full max-w-[340px] overflow-hidden rounded-2xl bg-white shadow-sm sm:max-w-[380px] lg:order-none lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:max-w-none">
                <img
                  src={activeService.storyImage}
                  alt={activeService.storyImageAlt}
                  className="aspect-[4/4.6] w-full object-cover object-top sm:aspect-[4/4.3]"
                />
              </div>

              {/* Active Description */}
              <p className="order-3 text-center text-[13.5px] leading-[1.7] text-slate-600 sm:text-[14.5px] lg:order-none lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:self-end lg:text-left">
                {activeHighlight?.description}
              </p>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:mt-14 lg:grid-cols-12 lg:gap-14">
              {/* Portrait Image (Top on Mobile, Left on Desktop) */}
              <div className="mx-auto w-full max-w-[340px] overflow-hidden rounded-2xl bg-white shadow-sm sm:max-w-[380px] lg:col-span-5 lg:max-w-none">
                <img
                  src={activeService.storyImage}
                  alt={activeService.storyImageAlt}
                  className="aspect-[4/4.6] w-full object-cover object-center sm:aspect-[4/4.4]"
                />
              </div>

              {/* Narrative Paragraph */}
              <div className="lg:col-span-7">
                <p className="text-center text-[13.5px] leading-[1.75] text-slate-600 sm:text-[15px] lg:text-left whitespace-pre-line">
                  {activeService.narrativeText}
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. Three Simple Steps Section (Mobile-first) */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="text-center">
            <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#00206D]">
              {activeService.stepsEyebrow}
            </p>
            <h2 className="mt-3 font-display text-[26px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#00206D] sm:text-[36px]">
              {activeService.stepsHeading}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:mt-14 md:grid-cols-3 md:gap-6">
            {activeService.steps.map((step) => (
              <div
                key={step.number}
                className="flex flex-col justify-between rounded-sm bg-[#F4F7FA] p-6 sm:p-8"
              >
                <span className="text-right text-[11px] font-semibold tracking-wider text-[#00206D]">
                  {step.number}
                </span>

                <div className="mt-4">
                  <h3 className="font-display text-[17px] font-bold text-[#00206D] sm:text-[18px]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-slate-600 sm:text-[13.5px]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Service CTA Banner (Mobile-first) */}
      <section className="relative overflow-hidden bg-[#116BF2] py-14 text-white sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -left-20 h-60 w-60 rounded-full border-[32px] border-white/8"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -bottom-24 h-72 w-72 rounded-full border-[36px] border-white/8"
        />

        <div className="relative z-10 mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
            <div className="max-w-[540px]">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-white">
                {activeService.ctaEyebrow}
              </p>
              <h2 className="mt-3.5 font-display text-[28px] leading-[1.15] font-extrabold tracking-[-0.02em] text-white sm:text-[36px]">
                {activeService.ctaHeading}
              </h2>
              <p className="mt-3 text-[13.5px] leading-relaxed text-blue-100/85 sm:text-[14.5px]">
                {activeService.ctaDescription}
              </p>
            </div>

            <div className="flex flex-col items-start gap-2.5 md:items-end">
              <Link
                to="/partner"
                className="inline-flex h-11 items-center justify-center rounded-full bg-white px-7 text-[13px] font-semibold text-[#116BF2] shadow-md transition-all hover:-translate-y-0.5 hover:bg-blue-50 sm:h-12 sm:px-8 sm:text-[13.5px]"
              >
                {activeService.ctaButtonText}
              </Link>
              <p className="hidden md:block max-w-[265px] text-[10.5px] leading-snug px-8">
                {activeService.ctaDisclaimer}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
