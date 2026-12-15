import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { SectionEyebrow } from "../components/common/SectionEyebrow";

interface PlaceholderPageProps {
  eyebrow: string;
  title: string;
  description: string;
  sourcePathHint: string;
}

/**
 * Branded route stub for upcoming pages so every navigation and footer link
 * resolves cleanly until full page designs are added.
 */
export const PlaceholderPage: React.FC<PlaceholderPageProps> = ({
  eyebrow,
  title,
  description,
  sourcePathHint,
}) => {
  return (
    <section className="bg-[#F4F7FA] py-20 sm:py-28">
      <div className="mx-auto max-w-[820px] px-5 sm:px-8">
        <div className="rounded-sm border border-slate-200 bg-white p-8 shadow-xs sm:p-12">
          <SectionEyebrow variant="blue">{eyebrow}</SectionEyebrow>
          <h1 className="mt-4 font-display text-[32px] leading-[1.15] font-extrabold tracking-tight text-[#00206D] sm:text-[42px]">
            {title}
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
            {description}
          </p>

          <div className="mt-8 rounded-md bg-[#F4F7FA] p-4 text-[13px] text-slate-600">
            <span className="font-semibold text-[#00206D]">
              Developer note:
            </span>{" "}
            Replace this stub by creating{" "}
            <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[12px] text-[#00206D]">
              {sourcePathHint}
            </code>{" "}
            and wiring it in{" "}
            <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[12px] text-[#00206D]">
              src/App.tsx
            </code>
            .
          </div>

          <div className="mt-8">
            <Link
              to="/"
              className="inline-flex h-11 items-center gap-2.5 rounded-full bg-[#00206D] px-6 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#032B86]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={2} />
              <span>Back to Landing Page</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
