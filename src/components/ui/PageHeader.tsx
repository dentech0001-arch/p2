import React from "react";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  badge?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, badge }) => {
  return (
    <div className="space-y-2">
      {badge && (
        <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-desa-blueDeep">
          <span className="w-6 h-[3px] bg-desa-orange" /> {badge}
        </p>
      )}
      <h1 className="font-display text-3xl sm:text-4xl leading-tight font-semibold text-desa-dark">
        {title}
      </h1>
      {subtitle && <p className="text-[15px] sm:text-base text-slate-600 max-w-2xl">{subtitle}</p>}
    </div>
  );
};
