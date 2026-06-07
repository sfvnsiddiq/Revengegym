import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  suffix?: string;
}

export function Input({ label, suffix, className = '', ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-xs text-revenge-gray uppercase tracking-wider font-medium">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          className={`
            w-full bg-black/50 border border-revenge-border rounded-lg
            px-3 py-2.5 text-white text-sm
            focus:outline-none focus:border-revenge-red/50 focus:ring-1 focus:ring-revenge-red/30
            transition-colors placeholder:text-revenge-gray/50
            ${suffix ? 'pr-10' : ''}
            ${className}
          `}
          {...props}
        />
        {suffix && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-revenge-gray text-xs">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}
