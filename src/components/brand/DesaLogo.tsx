import React from "react";
import { useDesaData } from "../../context/DesaDataContext";

interface LogoProps {
  variant?: "light" | "dark";
  subtitle?: string;
  size?: "sm" | "md" | "lg";
  namaDesa?: string;
  logoUrl?: string;
}

export const DesaLogo: React.FC<LogoProps> = ({
  variant = "dark",
  subtitle,
  size = "md",
  namaDesa,
  logoUrl,
}) => {
  const { desaSettings } = useDesaData();
  const resolvedNama = namaDesa ?? desaSettings.namaDesa;
  const resolvedSubtitle = subtitle ?? `${desaSettings.kecamatan} • ${desaSettings.kabupaten}`;
  const resolvedLogoUrl = logoUrl ?? desaSettings.logoUrl;
  const isLight = variant === "light";

  const boxSizeClass =
    size === "lg" ? "w-12 h-12 rounded-xl" : size === "sm" ? "w-8 h-8 rounded-lg" : "w-9 h-9 rounded-lg";
  const titleSizeClass =
    size === "lg" ? "text-lg" : size === "sm" ? "text-sm" : "text-base";

  return (
    <div className="flex items-center gap-2.5 sm:gap-3 select-none min-w-0">
      <div
        className={`${boxSizeClass} flex items-center justify-center shrink-0 overflow-hidden ${
          isLight
            ? "bg-white/15 border border-white/25 text-white"
            : "bg-desa-blue text-white shadow-xs"
        }`}
      >
        {resolvedLogoUrl ? (
          <img src={resolvedLogoUrl} alt={`Logo ${resolvedNama}`} className="w-full h-full object-contain p-1" />
        ) : (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className={size === "lg" ? "w-7 h-7" : "w-5 h-5"}
            aria-hidden="true"
          >
            <path
              d="M12 2.5L4.5 5.5V11.5C4.5 16.4 7.7 20.8 12 22C16.3 20.8 19.5 16.4 19.5 11.5V5.5L12 2.5Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M8.5 13L12 9.5L15.5 13M10 13V16.5H14V13"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>

      <div className="leading-tight min-w-0">
        <span
          className={`block font-heading font-bold tracking-tight [overflow-wrap:anywhere] ${titleSizeClass} ${
            isLight ? "text-white" : "text-desa-dark"
          }`}
        >
          {resolvedNama}
        </span>
        <span
          className={`${size === "sm" ? "hidden sm:block" : "block"} text-caption [overflow-wrap:anywhere] ${
            isLight ? "text-white/90" : "text-slate-500"
          }`}
        >
          {resolvedSubtitle}
        </span>
      </div>
    </div>
  );
};
