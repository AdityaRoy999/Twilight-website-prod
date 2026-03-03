import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "bento-grid grid md:auto-rows-[22rem] grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto ",
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  header,
  icon,
  ...props
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  icon?: React.ReactNode;
} & React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={cn(
        "bento-item row-span-1 rounded-[32px] group/bento transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02] p-2 bg-midnight/40 backdrop-blur-3xl shadow-[0_4px_24px_rgba(0,0,0,0.4),inset_0_1px_1px_rgba(255,255,255,0.1)] border border-white/[0.08] hover:border-white/[0.15] justify-between flex flex-col overflow-hidden relative",
        className
      )}
      {...props}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent opacity-0 group-hover/bento:opacity-100 transition-opacity duration-700 pointer-events-none" />
      
      {/* Header Area gets rounded crop */}
      <div className="flex-1 w-full min-h-[160px] rounded-[24px] overflow-hidden bg-white/[0.02] border border-white/[0.03] relative group-hover/bento:bg-white/[0.04] transition-colors duration-500">
        {header}
      </div>

      <div className="px-6 pb-6 pt-4 group-hover/bento:-translate-y-1 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] relative z-10 flex flex-col justify-end">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-white/[0.05] to-white/[0.02] border border-white/[0.1] flex items-center justify-center mb-4 shadow-inner group-hover/bento:shadow-[0_0_20px_rgba(255,255,255,0.05)] transition-all duration-500">
          {icon}
        </div>
        <div className="font-display font-semibold text-white tracking-wide text-xl mb-2 leading-tight group-hover/bento:text-white/90 transition-colors">
          {title}
        </div>
        <div className="font-sans font-light text-white/50 text-sm leading-relaxed tracking-wide">
          {description}
        </div>
      </div>
    </div>
  );
};
