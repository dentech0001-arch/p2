import React, { useState } from "react";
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
  const [failedLogo, setFailedLogo] = useState<string>();
  const isLight = variant === "light";

  const boxSizeClass = size === "lg" ? "w-12 h-14" : size === "sm" ? "w-8 h-10" : "w-10 h-12";
  const titleSizeClass = size === "lg" ? "text-lg" : size === "sm" ? "text-sm" : "text-base";

  return (
    <div className="flex items-center gap-2.5 sm:gap-3 select-none min-w-0">
      <img
        src={resolvedLogoUrl && failedLogo !== resolvedLogoUrl ? resolvedLogoUrl : "/lambang.svg"}
        onError={() => setFailedLogo(resolvedLogoUrl)}
        alt=""
        className={`${boxSizeClass} object-contain shrink-0`}
      />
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
