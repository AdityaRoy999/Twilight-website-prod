import React, { forwardRef } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export const Section = forwardRef<HTMLElement, SectionProps>(({ children, className, id, ...props }, ref) => {
  return (
    <section ref={ref} id={id} className={cn('py-24 relative', className)} {...props}>
      <div className="container mx-auto px-6">
        {children}
      </div>
    </section>
  );
});

Section.displayName = 'Section';
