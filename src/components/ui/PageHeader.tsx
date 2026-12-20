import React from "react";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  badge?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, badge }) => {
  return (
    <div className="bg-gradient-to-r from-desa-blueLight to-white p-6 rounded-lg border border-desa-blueSky border-l-4 border-l-desa-blue space-y-1.5">
      {badge && (
        <p className="text-caption font-bold uppercase tracking-wider text-desa-blueDeep">
          {badge}
        </p>
      )}
      <h1 className="font-heading text-2xl sm:text-3xl leading-tight font-bold text-desa-dark">
        {title}
      </h1>
      {subtitle && <p className="text-sm sm:text-[15px] text-slate-600 max-w-2xl">{subtitle}</p>}
    </div>
  );
};
