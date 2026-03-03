import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    const variants = {
      primary: 'bg-white text-midnight font-semibold shadow-[0_4px_14px_0_rgba(255,255,255,0.2)] hover:shadow-[0_6px_20px_rgba(255,255,255,0.23)] hover:-translate-y-0.5 border-0',
      secondary: 'bg-white/5 hover:bg-white/10 text-white backdrop-blur-2xl border border-white/10 hover:border-white/20 shadow-[0_0_0_1px_rgba(255,255,255,0.05)_inset]',
      outline: 'bg-transparent border border-white/20 text-white hover:bg-white/5 hover:border-white/40',
      ghost: 'bg-transparent hover:bg-white/5 text-white/80 hover:text-white',
    };

    const sizes = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-3 text-sm md:text-base',
      lg: 'px-8 py-4 text-base md:text-lg',
    };

    return (
      <button
        ref={ref}
        className={cn(
          'rounded-full transition-all duration-400 ease-[cubic-bezier(0.19,1,0.22,1)] flex items-center justify-center gap-2 cursor-pointer active:scale-95 group',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        <div className="relative z-10 flex items-center gap-2">
          {children}
        </div>
      </button>
    );
  }
);

Button.displayName = 'Button';
