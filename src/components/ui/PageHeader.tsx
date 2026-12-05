import React from "react";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  badge?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, badge }) => {
  return (
    <div className="bg-white p-6 rounded-card border border-slate-200 border-l-4 border-l-desa-blue space-y-1.5 shadow-xs">
      {badge && (
        <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-desa-orange bg-desa-orangeSoft px-2.5 py-0.5 rounded">
          {badge}
        </span>
      )}
      <h1 className="font-heading text-2xl sm:text-3xl leading-tight font-bold text-desa-dark">
        {title}
      </h1>
      {subtitle && <p className="text-sm sm:text-[15px] text-slate-600 max-w-2xl">{subtitle}</p>}
    </div>
  );
};
