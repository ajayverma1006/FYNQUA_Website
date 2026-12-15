import React from "react";
import { Link } from "react-router-dom";
import { SERVICE_STRIP_ITEMS } from "../../data/landingData";
import { ServiceIcon } from "../common/ServiceIcon";

export const ServiceStrip: React.FC = () => {
  return (
    <section
      aria-label="Core platform services"
      className="hidden lg:block md:bg-[#116BF2] md:py-4 md:text-white"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col items-center justify-between  lg:flex-row">
          <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-blue-100/80">
            ONE PLATFORM FOR
          </span>

          <div className="grid w-full sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:justify-center sm:gap-10 lg:gap-5">
            {SERVICE_STRIP_ITEMS.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="group flex items-center justify-center gap-0.5 text-[8px] font-semibold text-white transition-opacity hover:opacity-85"
              >
                <ServiceIcon
                  name={item.icon}
                  className="h-4 w-4 text-blue-100 transition-transform group-hover:scale-110"
                />
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
