import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SERVICE_OFFER_ITEMS } from "../../data/landingData";
import { SectionEyebrow } from "../common/SectionEyebrow";
import { ServiceIcon } from "../common/ServiceIcon";

export const ServicesOfferSection: React.FC = () => {
  return (
    <section id="services" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-[600px] text-center">
          <SectionEyebrow variant="navy" align="center">
            WHAT YOU CAN OFFER
          </SectionEyebrow>
          <h2 className="mt-4 font-display text-[32px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#00206D] sm:text-[40px]">
            Everything your customers ask for, in one place.
          </h2>
        </div>

        {/* Service Cards Grid */}
        <div className="mt-14 grid gap-5 grid-cols-2 lg:grid-cols-4">
          {SERVICE_OFFER_ITEMS.map((service) => (
            <div
              key={service.id}
              className="group flex flex-col justify-between rounded-sm bg-[#F4F7FA] p-7 transition-all duration-200 hover:-translate-y-1 hover:bg-[#EBF1F8]"
            >
              <div>
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl rounded-tr-[4px] bg-[#116BF2] text-white shadow-sm">
                    <ServiceIcon name={service.icon} className="h-5 w-5" />
                  </div>
                  <span className="text-[11px] font-semibold tracking-wider text-slate-400">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-8 font-display text-[20px] font-bold tracking-tight text-[#0F172A]">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-slate-500">
                  {service.description}
                </p>
              </div>

              <div className="mt-8">
                <Link
                  to={service.href}
                  aria-label={`Learn more about ${service.title}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-[#00206D] transition-colors group-hover:border-[#00206D] group-hover:bg-[#00206D] group-hover:text-white"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
