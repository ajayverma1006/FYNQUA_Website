import React from "react";
import { Link } from "react-router-dom";
import { FynquaLogo } from "../common/FynquaLogo";
import { FOOTER_COLUMNS } from "../../data/landingData";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#001D64] text-white">
      <div className="mx-auto max-w-[1200px] px-5 pt-16 pb-10 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand column */}
          <div className="md:col-span-5">
            <Link to="/" aria-label="Fynqua Home">
              <FynquaLogo variant="dark" />
            </Link>
            <p className="mt-5 max-w-[290px] text-[13px] leading-relaxed text-blue-100/70">
              A unified financial services platform built to help everyday
              retailers serve more and grow more.
            </p>
            <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.16em] text-white/85">
              OWN THE COUNTER.{" "}
              <span className="font-semibold text-blue-200/70">
                OWN THE INCOME.
              </span>
            </p>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-3 gap-6 md:col-span-7 md:gap-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-white">
                  {col.heading}
                </h3>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="text-[13px] text-blue-100/75 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-[11.5px] text-blue-100/55 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} NEXBRITES PRIVATE LIMITED. All rights reserved </p>
          <p>Made for the businesses that move India forward.</p>
        </div>
      </div>
    </footer>
  );
};
