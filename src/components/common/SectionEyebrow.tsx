import React from "react";

interface SectionEyebrowProps {
  children: React.ReactNode;
  variant?: "navy" | "white" | "blue";
  align?: "left" | "center";
  className?: string;
}

/**
 * Uppercase tracked section label preceded by a short horizontal rule.
 */
export const SectionEyebrow: React.FC<SectionEyebrowProps> = ({
  children,
  variant = "navy",
  align = "left",
  className = "",
}) => {
  const styles = {
    navy: {
      line: "bg-[#00206D]",
      text: "text-[#0F172A]",
    },
    white: {
      line: "bg-white/75",
      text: "text-white/80",
    },
    blue: {
      line: "bg-[#116BF2]",
      text: "text-[#0F172A]",
    },
  }[variant];

  return (
    <div
      className={`inline-flex items-center gap-3 ${
        align === "center" ? "justify-center" : "justify-start"
      } ${className}`}
    >
      <span className={`h-[1.5px] w-5 shrink-0 ${styles.line}`} />
      <span
        className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${styles.text}`}
      >
        {children}
      </span>
    </div>
  );
};
