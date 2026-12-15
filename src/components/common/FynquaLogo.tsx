import React from "react";
interface FynquaLogoProps {
  variant?: "dark" | "light";
  className?: string;
}

/**
 * Fynqua brand mark and wordmark.
 * Use `dark` on light backgrounds (navbar) and `light` on dark navy backgrounds (footer).
 */
export const FynquaLogo: React.FC<FynquaLogoProps> = ({
  variant = "dark",
  className = "",
}) => {

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <img
        src={variant === "light" ? "/images/fynqua_logo_light.png" : "/images/fynqua_logo.png"}
        alt="Fynqua Logo"
        width={60}
        height={60}
      />
    </span>
  );
};
